import json
import os
import tempfile
import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch

from sana_kernel.rights_governance import RightsGovernanceStore
from sana_kernel.security_assurance import (
    SecurityAssuranceError,
    create_verified_backup,
    inspect_database,
    restore_verified_backup,
    _assess_windows_sddl,
    _sidecar_permissions,
    _windows_acl_report,
)
from sana_kernel.visual_models import VisualValidationError
from sana_kernel.visual_store import VisualSQLiteStore


class VerifiedBackupTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self._original_tempdir = tempfile.tempdir
        if os.name == "nt":
            account = subprocess.run(["whoami"], capture_output=True, text=True, check=True).stdout.strip()
            subprocess.run(
                ["icacls", str(self.root), "/inheritance:r", "/grant:r",
                 f"{account}:(OI)(CI)F", "*S-1-5-18:(OI)(CI)F",
                 "*S-1-5-32-544:(OI)(CI)F"],
                capture_output=True, text=True, check=True,
            )
            # Keep SQLite snapshots and restore staging under the same restricted test ACL.
            tempfile.tempdir = str(self.root)
        self.db_path = self.root / "live.sqlite3"
        self.store = VisualSQLiteStore(self.db_path)
        RightsGovernanceStore(self.db_path)
        if os.name != "nt":
            os.chmod(self.db_path, 0o600)
        self.key = b"test-only-hmac-key-material-32bytes-minimum"
        self.env = patch.dict(os.environ, {
            "SANA_BACKUP_HMAC_KEY_ID": "test-hmac-v1",
            "SANA_BACKUP_ENCRYPTION_KEY_ID": "test-aes-v1",
            "SANA_BACKUP_ENCRYPTION_KEY": (b"e" * 32).hex(),
        })
        self.env.start()

    def tearDown(self):
        self.env.stop()
        tempfile.tempdir = self._original_tempdir
        self.tmp.cleanup()

    def test_inspection_is_read_only_and_checks_immutability_guards(self):
        before = self.db_path.stat().st_mtime_ns
        report = inspect_database(self.db_path)
        after = self.db_path.stat().st_mtime_ns
        self.assertEqual(report["assessment"], "PASS", report)
        self.assertEqual(report["missing_immutable_triggers"], [])
        self.assertEqual(before, after)
        self.assertEqual(report["independent_review"], "NOT_PERFORMED")

    def test_missing_immutable_guard_is_reported_as_security_failure(self):
        tampered = self.root / "trigger-dropped.sqlite3"
        self.store.backup(tampered)
        import sqlite3
        db = sqlite3.connect(str(tampered))
        try:
            db.execute("DROP TRIGGER visual_audit_no_update")
            db.commit()
        finally:
            db.close()
        report = inspect_database(tampered)
        self.assertEqual(report["assessment"], "FAIL")
        self.assertIn("visual_audit_no_update", report["missing_immutable_triggers"])

    @unittest.skipIf(os.name == "nt", "symlink creation may require elevated Windows privileges")
    def test_backup_rejects_symlink_source(self):
        alias = self.root / "live-alias.sqlite3"
        alias.symlink_to(self.db_path)
        with self.assertRaisesRegex(SecurityAssuranceError, "existing regular non-symlink"):
            create_verified_backup(alias, self.root / "symlink-backup.sqlite3", key=self.key)

    @unittest.skipIf(os.name == "nt", "symlink creation may require elevated Windows privileges")
    def test_restore_rejects_symlink_backup_source(self):
        backup = self.root / "real-backup.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        alias = self.root / "backup-alias.sqlite3"
        alias.symlink_to(backup)
        with self.assertRaisesRegex(SecurityAssuranceError, "symbolic links"):
            restore_verified_backup(alias, self.root / "symlink-restore.sqlite3", key=self.key)

    @unittest.skipIf(os.name == "nt", "symlink creation may require elevated Windows privileges")
    def test_restore_rejects_symlink_manifest(self):
        backup = self.root / "manifest-symlink.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        manifest = Path(str(backup) + ".manifest.json")
        real_manifest = self.root / "real-manifest.json"
        manifest.rename(real_manifest)
        manifest.symlink_to(real_manifest)
        with self.assertRaisesRegex(SecurityAssuranceError, "symbolic links"):
            restore_verified_backup(backup, self.root / "manifest-symlink-restore.sqlite3", key=self.key)

    def test_restore_rejects_manifest_with_invalid_utf8(self):
        backup = self.root / "invalid-utf8-manifest.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        Path(str(backup) + ".manifest.json").write_bytes(b"\xff\xfe")
        with self.assertRaisesRegex(SecurityAssuranceError, "manifest is missing or invalid"):
            restore_verified_backup(backup, self.root / "invalid-utf8-target.sqlite3", key=self.key)

    def test_restore_rejects_excessively_nested_manifest(self):
        backup = self.root / "nested-manifest.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        # Python 3.14 parses 12000 levels; 32000 is close to the 65536-byte manifest limit.
        # Either refusal is correct: unparseable ("missing or invalid") or parsed but not an
        # object ("unsupported or malformed"), so a future Python cannot break this test.
        Path(str(backup) + ".manifest.json").write_text("[" * 32000 + "]" * 32000, encoding="utf-8")
        with self.assertRaisesRegex(SecurityAssuranceError,
                                    "manifest is missing or invalid|unsupported or malformed backup manifest"):
            restore_verified_backup(backup, self.root / "nested-manifest-target.sqlite3", key=self.key)

    def test_restore_rejects_oversized_manifest_before_parsing(self):
        backup = self.root / "oversized-manifest.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        Path(str(backup) + ".manifest.json").write_bytes(b" " * 65537)
        with self.assertRaisesRegex(SecurityAssuranceError, "exceeds the size limit"):
            restore_verified_backup(backup, self.root / "oversized-restore.sqlite3", key=self.key)

    @unittest.skipIf(os.name == "nt", "POSIX mode bits are not Windows ACL verification")
    def test_backup_rejects_insecure_live_database_permissions(self):
        os.chmod(self.db_path, 0o644)
        backup = self.root / "insecure-source-backup.sqlite3"
        with self.assertRaisesRegex(SecurityAssuranceError, "source database or SQLite sidecars"):
            create_verified_backup(self.db_path, backup, key=self.key)
        self.assertFalse(backup.exists())

    @unittest.skipIf(os.name == "nt", "symlink creation may require elevated Windows privileges")
    def test_sidecar_permission_assessment_rejects_symlink(self):
        target = self.root / "sidecar-target.bin"
        target.write_bytes(b"untrusted")
        wal = Path(str(self.db_path) + "-wal")
        wal.symlink_to(target)
        self.assertEqual(_sidecar_permissions(self.db_path)["-wal"], "NOT_VERIFIED")

    @unittest.skipIf(os.name == "nt", "POSIX mode bits are not Windows ACL verification")
    def test_sidecar_permission_assessment_rejects_world_readable_journal(self):
        journal = Path(str(self.db_path) + "-journal")
        journal.write_bytes(b"rollback journal contents")
        os.chmod(journal, 0o644)
        self.assertEqual(_sidecar_permissions(self.db_path)["-journal"], "NOT_VERIFIED")

    @unittest.skipIf(os.name == "nt", "POSIX mode bits are not Windows ACL verification")
    def test_database_inspection_detects_insecure_wal_sidecar(self):
        import sqlite3
        connection = sqlite3.connect(str(self.db_path))
        try:
            connection.execute("PRAGMA journal_mode=WAL")
            connection.execute("CREATE TABLE IF NOT EXISTS wal_permission_probe (value TEXT)")
            connection.execute("INSERT INTO wal_permission_probe(value) VALUES ('sensitive')")
            connection.commit()
            wal = Path(str(self.db_path) + "-wal")
            self.assertTrue(wal.exists())
            os.chmod(wal, 0o644)
            report = inspect_database(self.db_path)
            self.assertEqual(report["assessment"], "FAIL")
            self.assertEqual(report["sidecar_permissions"]["-wal"], "NOT_VERIFIED")
        finally:
            connection.close()

    @unittest.skipIf(os.name == "nt", "POSIX mode bits are not Windows ACL verification")
    def test_backup_rejects_insecure_wal_sidecar(self):
        import sqlite3
        connection = sqlite3.connect(str(self.db_path))
        try:
            connection.execute("PRAGMA journal_mode=WAL")
            connection.execute("CREATE TABLE IF NOT EXISTS wal_backup_probe (value TEXT)")
            connection.execute("INSERT INTO wal_backup_probe(value) VALUES ('sensitive')")
            connection.commit()
            wal = Path(str(self.db_path) + "-wal")
            self.assertTrue(wal.exists())
            os.chmod(wal, 0o644)
            with self.assertRaisesRegex(SecurityAssuranceError, "source database or SQLite sidecars"):
                create_verified_backup(self.db_path, self.root / "insecure-wal-backup.sqlite3", key=self.key)
        finally:
            connection.close()

    def test_backup_requires_existing_source_without_initializing_it(self):
        missing = self.root / "missing-registry.sqlite3"
        with self.assertRaisesRegex(SecurityAssuranceError, "existing regular non-symlink"):
            create_verified_backup(missing, self.root / "missing-backup.sqlite3", key=self.key)
        self.assertFalse(missing.exists())

    def test_verified_backup_does_not_mutate_source_database(self):
        before_bytes = self.db_path.read_bytes()
        before_mtime = self.db_path.stat().st_mtime_ns
        create_verified_backup(self.db_path, self.root / "readonly-backup.sqlite3", key=self.key)
        self.assertEqual(self.db_path.read_bytes(), before_bytes)
        self.assertEqual(self.db_path.stat().st_mtime_ns, before_mtime)

    def test_spoofed_immutable_trigger_on_wrong_table_is_rejected(self):
        tampered = self.root / "spoofed-trigger.sqlite3"
        self.store.backup(tampered)
        import sqlite3
        db = sqlite3.connect(str(tampered))
        try:
            db.execute("DROP TRIGGER visual_audit_no_update")
            db.execute("""
                CREATE TRIGGER visual_audit_no_update
                BEFORE UPDATE ON visual_assets BEGIN
                    SELECT RAISE(ABORT, 'visual audit events are immutable');
                END
            """)
            db.commit()
        finally:
            db.close()
        report = inspect_database(tampered)
        self.assertEqual(report["assessment"], "FAIL")
        self.assertIn("visual_audit_no_update", report["missing_immutable_triggers"])

    def test_conditionally_disabled_immutable_trigger_is_rejected(self):
        tampered = self.root / "conditional-trigger.sqlite3"
        self.store.backup(tampered)
        import sqlite3
        db = sqlite3.connect(str(tampered))
        try:
            db.execute("DROP TRIGGER visual_audit_no_update")
            db.execute("""
                CREATE TRIGGER visual_audit_no_update
                BEFORE UPDATE ON visual_audit WHEN 0 BEGIN
                    SELECT RAISE(ABORT, 'visual audit events are immutable');
                END
            """)
            db.commit()
        finally:
            db.close()
        report = inspect_database(tampered)
        self.assertEqual(report["assessment"], "FAIL")
        self.assertIn("visual_audit_no_update", report["missing_immutable_triggers"])

    def test_backup_fails_closed_when_publication_workspace_acl_is_broad(self):
        backup = self.root / "broad-publication-workspace.sqlite3"
        original = __import__("sana_kernel.security_assurance", fromlist=["_file_permissions_verified"])._file_permissions_verified

        def reject_publish_workspace(path):
            if path.name.startswith(".sana-vki-publish-"):
                return False
            return original(path)

        with patch("sana_kernel.security_assurance._file_permissions_verified", side_effect=reject_publish_workspace):
            with self.assertRaisesRegex(SecurityAssuranceError, "backup publication workspace permissions"):
                create_verified_backup(self.store, backup, key=self.key)
        self.assertFalse(backup.exists())

    def test_manifest_publish_failure_retains_encrypted_orphan_for_inspection(self):
        backup = self.root / "orphaned-encrypted-backup.sqlite3"
        original_publish = __import__("sana_kernel.security_assurance", fromlist=["_publish_exclusive"])._publish_exclusive
        calls = {"count": 0}

        def fail_manifest_publish(temp, target):
            calls["count"] += 1
            if calls["count"] == 1:
                return original_publish(temp, target)
            raise OSError("simulated manifest publication failure")

        with patch("sana_kernel.security_assurance._publish_exclusive", side_effect=fail_manifest_publish):
            with self.assertRaisesRegex(SecurityAssuranceError, "artifact was retained"):
                create_verified_backup(self.store, backup, key=self.key)
        self.assertTrue(backup.is_file())
        self.assertFalse(Path(str(backup) + ".manifest.json").exists())
        self.assertNotIn(b"SQLite format 3", backup.read_bytes()[:32])

    def test_backup_fails_closed_when_private_workspace_acl_is_broad(self):
        backup = self.root / "broad-workspace.sqlite3"
        original = __import__("sana_kernel.security_assurance", fromlist=["_file_permissions_verified"])._file_permissions_verified

        def reject_workspace(path):
            if path.name.startswith("sana-vki-backup-"):
                return False
            return original(path)

        with patch("sana_kernel.security_assurance._file_permissions_verified", side_effect=reject_workspace):
            with self.assertRaisesRegex(SecurityAssuranceError, "private backup workspace permissions"):
                create_verified_backup(self.store, backup, key=self.key)
        self.assertFalse(backup.exists())

    def test_restore_fails_closed_when_private_workspace_acl_is_broad(self):
        backup = self.root / "restore-broad-workspace.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        target = self.root / "restore-broad-workspace-target.sqlite3"
        original = __import__("sana_kernel.security_assurance", fromlist=["_file_permissions_verified"])._file_permissions_verified

        def reject_workspace(path):
            if path.name.startswith("sana-vki-restore-"):
                return False
            return original(path)

        with patch("sana_kernel.security_assurance._file_permissions_verified", side_effect=reject_workspace):
            with self.assertRaisesRegex(SecurityAssuranceError, "private restore workspace permissions"):
                restore_verified_backup(backup, target, key=self.key)
        self.assertFalse(target.exists())

    def test_restore_fails_closed_when_published_staging_acl_is_broad(self):
        backup = self.root / "restore-broad-staging.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        target = self.root / "restore-broad-staging-target.sqlite3"
        original = __import__("sana_kernel.security_assurance", fromlist=["_file_permissions_verified"])._file_permissions_verified

        def reject_staging(path):
            if path.name.endswith(".restore.tmp"):
                return False
            return original(path)

        with patch("sana_kernel.security_assurance._file_permissions_verified", side_effect=reject_staging):
            with self.assertRaisesRegex(VisualValidationError, "restore staging file permissions"):
                restore_verified_backup(backup, target, key=self.key)
        self.assertFalse(target.exists())

    def test_restore_fails_closed_when_plaintext_file_acl_is_broad(self):
        backup = self.root / "restore-broad-plaintext.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        target = self.root / "restore-broad-plaintext-target.sqlite3"
        original = __import__("sana_kernel.security_assurance", fromlist=["_file_permissions_verified"])._file_permissions_verified

        def reject_plaintext(path):
            if path.name == "verified.sqlite":
                return False
            return original(path)

        with patch("sana_kernel.security_assurance._file_permissions_verified", side_effect=reject_plaintext):
            with self.assertRaisesRegex(SecurityAssuranceError, "decrypted restore workspace file permissions"):
                restore_verified_backup(backup, target, key=self.key)
        self.assertFalse(target.exists())

    def test_published_backup_and_manifest_permissions_are_restricted(self):
        backup = self.root / "private-artifact.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        manifest = Path(str(backup) + ".manifest.json")
        if os.name == "nt":
            self.assertEqual(_windows_acl_report(backup)["status"], "VERIFIED")
            self.assertEqual(_windows_acl_report(manifest)["status"], "VERIFIED")
        else:
            self.assertEqual(os.stat(backup).st_mode & 0o777, 0o600)
            self.assertEqual(os.stat(manifest).st_mode & 0o777, 0o600)

    def test_backup_failure_never_deletes_competing_replacement_after_publish(self):
        backup = self.root / "publish-race.sqlite3"
        original_publish = __import__("sana_kernel.security_assurance", fromlist=["_publish_exclusive"])._publish_exclusive
        calls = {"count": 0}

        def replace_after_first_publish(temp, target):
            calls["count"] += 1
            if calls["count"] == 1:
                original_publish(temp, target)
                Path(target).unlink()
                Path(target).write_bytes(b"competing replacement")
                return
            raise OSError("simulated manifest publication failure")

        with patch("sana_kernel.security_assurance._publish_exclusive", side_effect=replace_after_first_publish):
            with self.assertRaisesRegex(SecurityAssuranceError, "retained for explicit inspection"):
                create_verified_backup(self.store, backup, key=self.key)
        self.assertEqual(backup.read_bytes(), b"competing replacement")

    def test_restore_failure_never_deletes_competing_replacement_after_publish(self):
        source = self.root / "restore-cleanup-source.sqlite3"
        self.store.backup(source)
        target = self.root / "restore-cleanup-target.sqlite3"

        def replace_after_publish():
            target.unlink()
            target.write_bytes(b"competing replacement")
            raise RuntimeError("simulated post-publication verification failure")

        with patch.object(VisualSQLiteStore, "_initialize", return_value=None), \
             patch.object(VisualSQLiteStore, "integrity_check", side_effect=replace_after_publish):
            with self.assertRaisesRegex(VisualValidationError, "was retained"):
                VisualSQLiteStore.restore(source, target)
        self.assertEqual(target.read_bytes(), b"competing replacement")

    def test_verified_restore_failure_never_deletes_competing_replacement(self):
        backup = self.root / "restore-verified-cleanup.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        target = self.root / "verified-cleanup-target.sqlite3"

        def replace_after_publish(_path):
            target.unlink()
            target.write_bytes(b"competing replacement")
            return {"pass": False, "table_counts": {}}

        with patch("sana_kernel.security_assurance.inspect_database", side_effect=replace_after_publish):
            with self.assertRaisesRegex(SecurityAssuranceError, "was retained"):
                restore_verified_backup(backup, target, key=self.key)
        self.assertEqual(target.read_bytes(), b"competing replacement")

    def test_restore_rejects_backup_replaced_after_manifest_verification(self):
        backup = self.root / "toctou-backup.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        original_decrypt = __import__(
            "sana_kernel.security_assurance", fromlist=["_decrypt_file"]
        )._decrypt_file

        def replace_after_manifest_check(source, destination, cipher_key, encryption, **kwargs):
            # This callback runs after _load_verified_manifest has authenticated
            # the manifest and hashed the original backup pathname.
            source.write_bytes(source.read_bytes() + b"attacker replacement")
            return original_decrypt(
                source, destination, cipher_key, encryption, **kwargs
            )

        target = self.root / "toctou-restored.sqlite3"
        with patch("sana_kernel.security_assurance._decrypt_file", side_effect=replace_after_manifest_check):
            with self.assertRaisesRegex(SecurityAssuranceError, "authentication/decryption failed|changed after manifest"):
                restore_verified_backup(backup, target, key=self.key)
        self.assertFalse(target.exists())

    @unittest.skipIf(os.name == "nt", "POSIX O_NOFOLLOW is not available on all Windows filesystems")
    def test_restore_rejects_backup_path_swapped_to_symlink_after_manifest_check(self):
        backup = self.root / "toctou-symlink-backup.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        outside = self.root / "outside-secret.bin"
        outside.write_bytes(b"not a backup")
        original_decrypt = __import__(
            "sana_kernel.security_assurance", fromlist=["_decrypt_file"]
        )._decrypt_file

        def swap_to_symlink(source, destination, cipher_key, encryption, **kwargs):
            source.unlink()
            source.symlink_to(outside)
            return original_decrypt(
                source, destination, cipher_key, encryption, **kwargs
            )

        target = self.root / "toctou-symlink-restored.sqlite3"
        with patch("sana_kernel.security_assurance._decrypt_file", side_effect=swap_to_symlink):
            with self.assertRaisesRegex(SecurityAssuranceError, "regular non-symlink"):
                restore_verified_backup(backup, target, key=self.key)
        self.assertFalse(target.exists())

    def test_restore_uses_pinned_verified_file_when_path_is_replaced_after_open(self):
        backup = self.root / "pinned-source.sqlite3"
        created = create_verified_backup(self.store, backup, key=self.key)
        module = __import__("sana_kernel.security_assurance", fromlist=["_open_regular_readonly"])
        original_open = module._open_regular_readonly

        def open_then_replace_path(source):
            fd = original_open(source)
            replacement = source.with_name(source.name + ".attacker")
            replacement.write_bytes(b"attacker-controlled replacement")
            source.unlink()
            replacement.rename(source)
            return fd

        target = self.root / "pinned-source-restored.sqlite3"
        with patch("sana_kernel.security_assurance._open_regular_readonly", side_effect=open_then_replace_path):
            restored = restore_verified_backup(backup, target, key=self.key)
        self.assertEqual(restored["status"], "RESTORE_VERIFIED")
        self.assertEqual(restored["table_counts"], created["table_counts"])

    def test_open_regular_readonly_rejects_windows_reparse_point(self):
        import sys
        if sys.platform != "win32":
            self.skipTest("Windows reparse-point handle validation")
        outside = self.root / "outside-reparse-target.bin"
        outside.write_bytes(b"must not be followed")
        alias = self.root / "reparse-alias.bin"
        try:
            alias.symlink_to(outside)
        except OSError as exc:
            self.skipTest(f"Windows runner does not permit symlink creation: {exc}")
        module = __import__("sana_kernel.security_assurance", fromlist=["_open_regular_readonly"])
        with self.assertRaisesRegex(SecurityAssuranceError, "reparse point"):
            module._open_regular_readonly(alias)

    def test_backup_aborts_if_source_path_is_replaced_after_pinning(self):
        import sana_kernel.security_assurance as assurance
        backup = self.root / "source-race-backup.sqlite3"
        original_report = assurance._database_report
        displaced = self.root / "live-original.sqlite3"
        replaced = {"done": False}

        def replace_after_pin(path):
            if path.name == "source.sqlite3" and not replaced["done"]:
                replaced["done"] = True
                self.db_path.rename(displaced)
                self.db_path.write_bytes(b"attacker replacement")
            return original_report(path)

        try:
            with patch("sana_kernel.security_assurance._database_report", side_effect=replace_after_pin):
                with self.assertRaisesRegex(SecurityAssuranceError, "source or SQLite sidecar identity changed"):
                    create_verified_backup(self.db_path, backup, key=self.key)
            self.assertFalse(backup.exists())
            self.assertFalse(Path(str(backup) + ".manifest.json").exists())
        finally:
            if self.db_path.exists():
                self.db_path.unlink()
            if displaced.exists():
                displaced.rename(self.db_path)

    def test_backup_detects_source_swap_between_open_and_hardlink(self):
        import sana_kernel.security_assurance as assurance
        backup = self.root / "source-pin-race.sqlite3"
        original_link = os.link
        displaced = self.root / "live-original-before-link.sqlite3"
        raced = {"done": False}

        def replace_before_link(source, destination, **kwargs):
            if Path(source) == self.db_path and not raced["done"]:
                raced["done"] = True
                self.db_path.rename(displaced)
                self.db_path.write_bytes(b"attacker replacement")
            return original_link(source, destination, **kwargs)

        try:
            with patch("sana_kernel.security_assurance.os.link", side_effect=replace_before_link):
                with self.assertRaisesRegex(SecurityAssuranceError, "identity changed while it was being pinned"):
                    create_verified_backup(self.db_path, backup, key=self.key)
            self.assertFalse(backup.exists())
        finally:
            if self.db_path.exists():
                self.db_path.unlink()
            if displaced.exists():
                displaced.rename(self.db_path)

    def test_signed_backup_restores_and_matches_row_counts(self):
        backup = self.root / "nightly.sqlite3"
        created = create_verified_backup(self.store, backup, key=self.key)
        self.assertEqual(created["status"], "BACKUP_CREATED")
        self.assertTrue(Path(str(backup) + ".manifest.json").is_file())
        restored_path = self.root / "restored.sqlite3"
        restored = restore_verified_backup(backup, restored_path, key=self.key)
        self.assertEqual(restored["status"], "RESTORE_VERIFIED")
        self.assertEqual(restored["assessment"], "PASS")
        self.assertEqual(restored["table_counts"], created["table_counts"])

    def test_hmac_and_encryption_keys_must_be_distinct(self):
        with self.assertRaisesRegex(SecurityAssuranceError, "must be different"):
            create_verified_backup(
                self.store, self.root / "same-key.sqlite3",
                key=b"s" * 32, encryption_key=b"s" * 32,
            )

    @unittest.skipIf(os.name == "nt", "POSIX mode bits are not Windows ACL verification")
    def test_insecure_database_file_permissions_fail_inspection(self):
        os.chmod(self.db_path, 0o644)
        report = inspect_database(self.db_path)
        self.assertEqual(report["assessment"], "FAIL")
        self.assertFalse(report["permissions_restricted"])

    def test_backup_cannot_overwrite_existing_artifacts(self):
        backup = self.root / "existing.sqlite3"
        backup.write_bytes(b"do not overwrite")
        with self.assertRaisesRegex(SecurityAssuranceError, "must both be new"):
            create_verified_backup(self.store, backup, key=self.key)
        self.assertEqual(backup.read_bytes(), b"do not overwrite")

    def test_database_byte_tampering_is_detected(self):
        backup = self.root / "tampered.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        with backup.open("ab") as stream:
            stream.write(b"tampered")
        with self.assertRaisesRegex(SecurityAssuranceError, "digest or size"):
            restore_verified_backup(backup, self.root / "bad-restore.sqlite3", key=self.key)

    def test_manifest_tampering_is_detected(self):
        backup = self.root / "manifest-tamper.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        manifest_path = Path(str(backup) + ".manifest.json")
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        manifest["hmac_key_id"] = "attacker-key"
        manifest_path.write_text(json.dumps(manifest), encoding="utf-8")
        with self.assertRaisesRegex(SecurityAssuranceError, "HMAC key ID"):
            restore_verified_backup(backup, self.root / "bad-restore.sqlite3", key=self.key)

    def test_wrong_hmac_key_is_rejected(self):
        backup = self.root / "wrong-key.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        with self.assertRaisesRegex(SecurityAssuranceError, "authentication failed"):
            restore_verified_backup(
                backup, self.root / "bad-restore.sqlite3",
                key=b"different-key-material-32-bytes-min",
            )

    def test_wrong_encryption_key_is_rejected(self):
        backup = self.root / "wrong-aes-key.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        with self.assertRaisesRegex(SecurityAssuranceError, "AES-GCM authentication/decryption failed"):
            restore_verified_backup(
                backup, self.root / "bad-aes-restore.sqlite3", key=self.key,
                encryption_key=b"x" * 32,
            )

    def test_restore_race_does_not_overwrite_or_delete_competing_file(self):
        source = self.root / "restore-source.sqlite3"
        self.store.backup(source)
        target = self.root / "raced-target.sqlite3"
        original_link = os.link

        def race_create_target(source_path, target_path):
            Path(target_path).write_bytes(b"competitor data")
            return original_link(source_path, target_path)

        with patch("sana_kernel.visual_store.os.link", side_effect=race_create_target):
            with self.assertRaisesRegex(VisualValidationError, "appeared during publication"):
                VisualSQLiteStore.restore(source, target)
        self.assertEqual(target.read_bytes(), b"competitor data")

    def test_restore_refuses_existing_destination(self):
        backup = self.root / "safe.sqlite3"
        create_verified_backup(self.store, backup, key=self.key)
        target = self.root / "existing-target.sqlite3"
        target.write_bytes(b"live data")
        with self.assertRaisesRegex(SecurityAssuranceError, "new, non-symlink"):
            restore_verified_backup(backup, target, key=self.key)
        self.assertEqual(target.read_bytes(), b"live data")


class WindowsAclAssessmentTests(unittest.TestCase):
    OWNER = "S-1-5-21-1000-2000-3000-1001"

    def test_restricted_owner_system_admin_dacl_is_verified(self):
        sddl = (
            f"O:{self.OWNER}G:{self.OWNER}D:"
            f"(A;;FA;;;{self.OWNER})(A;;FA;;;S-1-5-18)"
            "(A;;FA;;;S-1-5-32-544)"
        )
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "VERIFIED")

    def test_broad_builtin_users_grant_is_rejected(self):
        sddl = (
            f"O:{self.OWNER}G:{self.OWNER}D:"
            f"(A;;FA;;;{self.OWNER})(A;;FR;;;S-1-5-32-545)"
        )
        result = _assess_windows_sddl(sddl)
        self.assertEqual(result["status"], "NOT_VERIFIED")
        self.assertIn("untrusted principal", result["reason"])

    def test_owner_rights_alias_is_trusted(self):
        sddl = (
            f"O:{self.OWNER}D:(A;;FA;;;{self.OWNER})"
            "(A;;FR;;;OW)"
        )
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "VERIFIED")

    def test_owner_rights_entry_counts_as_owner_access(self):
        # The DACL that tempfile.mkdtemp leaves on Windows with Python 3.14.
        sddl = (
            f"O:{self.OWNER}D:P(A;OICI;FA;;;SY)"
            "(A;OICI;FA;;;BA)(A;OICI;FA;;;OW)"
        )
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "VERIFIED")

    def test_owner_rights_entry_does_not_excuse_an_untrusted_grant(self):
        for principal in ("BU", "WD", "AU", "S-1-5-32-545", "S-1-5-21-9-9-9-1002"):
            for entries in (f"(A;;FA;;;OW)(A;;FR;;;{principal})", f"(A;;FR;;;{principal})(A;;FA;;;OW)"):
                with self.subTest(entries=entries):
                    result = _assess_windows_sddl(f"O:{self.OWNER}D:P(A;;FA;;;SY){entries}")
                    self.assertEqual(result["status"], "NOT_VERIFIED")
                    self.assertIn("untrusted principal", result["reason"])

    def test_owner_rights_entry_must_allow_access_to_the_object_itself(self):
        for entry in ("(D;;FA;;;OW)", "(A;OICIIO;FA;;;OW)"):
            with self.subTest(entry=entry):
                result = _assess_windows_sddl(f"O:{self.OWNER}D:P(A;;FA;;;SY){entry}")
                self.assertEqual(result["status"], "NOT_VERIFIED")

    MKDTEMP_DACL = "D:P(A;OICI;FA;;;SY)(A;OICI;FA;;;BA)(A;OICI;FA;;;OW)"
    SHARED_OWNERS = (
        "WD", "S-1-1-0",  # Everyone
        "AU", "S-1-5-11",  # Authenticated Users
        "BU", "S-1-5-32-545",  # Users
        "BG", "S-1-5-32-546",  # Guests
        "IU", "NU", "AN", "S-1-5-7",  # Interactive, Network, Anonymous
        "DU", "DG", "DC",  # Domain Users, Domain Guests, Domain Computers
        "S-1-5-21-1000-2000-3000-513", "S-1-5-21-1000-2000-3000-514",
        "S-1-5-21-1000-2000-3000-515", "S-1-5-21-1000-2000-3000-501",
    )

    def test_folder_owned_by_a_shared_group_is_rejected(self):
        # OWNER RIGHTS would hand full access to every member of the owning group.
        for owner in self.SHARED_OWNERS:
            for dacl in ("D:P(A;;FA;;;OW)", self.MKDTEMP_DACL, f"D:P(A;;FA;;;{owner})(A;;FA;;;SY)"):
                with self.subTest(owner=owner, dacl=dacl):
                    result = _assess_windows_sddl(f"O:{owner}{dacl}")
                    self.assertEqual(result["status"], "NOT_VERIFIED")
                    self.assertIn("file owner is not a personal account", result["reason"])

    def test_review_probes_for_group_owners_fail_closed(self):
        for sddl in ("O:BUD:P(A;;FA;;;OW)", "O:WDD:P(A;;FA;;;OW)"):
            with self.subTest(sddl=sddl):
                self.assertEqual(_assess_windows_sddl(sddl)["status"], "NOT_VERIFIED")

    def test_personal_and_system_owners_still_pass(self):
        owners = (self.OWNER, "S-1-12-1-111-222-333-444", "SY", "S-1-5-18", "BA", "S-1-5-32-544", "LA",
                  "S-1-5-80-956008885-3418522649-1831038044-1853292631-2271478464")
        for owner in owners:
            with self.subTest(owner=owner):
                self.assertEqual(_assess_windows_sddl(f"O:{owner}{self.MKDTEMP_DACL}")["status"], "VERIFIED")

    def test_unrecognised_owner_fails_closed(self):
        for owner in ("S-1-3-4", "OW", "CO", "S-1-5-80-1-2-3-4-5", "NS", "LS", "S-1-5-21-1-2-3"):
            with self.subTest(owner=owner):
                self.assertEqual(_assess_windows_sddl(f"O:{owner}{self.MKDTEMP_DACL}")["status"], "NOT_VERIFIED")

    def test_builtin_local_administrator_alias_is_trusted(self):
        sddl = (
            f"O:{self.OWNER}D:(A;;FA;;;{self.OWNER})"
            "(A;;FA;;;LA)"
        )
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "VERIFIED")

    def test_missing_owner_access_is_rejected(self):
        sddl = f"O:{self.OWNER}G:{self.OWNER}D:(A;;FA;;;S-1-5-18)"
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "NOT_VERIFIED")

    def test_owner_and_dacl_are_verified_when_group_section_is_omitted(self):
        sddl = f"O:{self.OWNER}D:(A;;FA;;;{self.OWNER})(A;;FA;;;S-1-5-18)"
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "VERIFIED")

    def test_inherit_only_untrusted_ace_does_not_grant_access_to_current_file(self):
        sddl = (
            f"O:{self.OWNER}D:(A;;FA;;;{self.OWNER})"
            "(A;OICIIO;FA;;;S-1-3-0)"
        )
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "VERIFIED")

    def test_unknown_allow_ace_is_rejected_even_with_safe_owner_ace(self):
        sddl = (
            f"O:{self.OWNER}D:(A;;FA;;;{self.OWNER})"
            "(A;;GR;;;S-1-1-0)"
        )
        result = _assess_windows_sddl(sddl)
        self.assertEqual(result["status"], "NOT_VERIFIED")
        self.assertIn("untrusted principal", result["reason"])

    def test_malformed_ace_fails_closed(self):
        sddl = f"O:{self.OWNER}D:(A;;FA;;;{self.OWNER})(BROKEN)"
        self.assertEqual(_assess_windows_sddl(sddl)["status"], "NOT_VERIFIED")

    def test_missing_dacl_fails_closed(self):
        self.assertEqual(_assess_windows_sddl(f"O:{self.OWNER}")["status"], "NOT_VERIFIED")

    def test_null_dacl_is_rejected(self):
        self.assertEqual(_assess_windows_sddl("O:SYG:SYD:NO_ACCESS_CONTROL")["status"], "NOT_VERIFIED")


if __name__ == "__main__":
    unittest.main()
