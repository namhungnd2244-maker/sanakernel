import contextlib
import io
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from sana_kernel.iam import IAMAuthenticationError, IAMSettings
from sana_kernel.visual_cli import main


class ProtectedCliAuthenticationOrderingTests(unittest.TestCase):
    def test_missing_iam_configuration_does_not_create_registry_database(self):
        with tempfile.TemporaryDirectory() as directory:
            database = Path(directory) / "must-not-be-created.sqlite3"
            stderr = io.StringIO()
            with patch("sana_kernel.visual_cli.IAMSettings.from_env",
                       side_effect=IAMAuthenticationError("missing IAM config")), \
                 contextlib.redirect_stderr(stderr):
                result = main(["--store", str(database), "stats"])
            self.assertEqual(result, 2)
            self.assertFalse(database.exists())
            self.assertIn("missing IAM config", stderr.getvalue())

    def test_invalid_access_token_does_not_open_or_initialize_registry(self):
        settings = IAMSettings(
            issuer="https://id.example.test/realms/sana",
            audience="sana-kernel",
            client_id="sana-kernel",
        )

        class RejectingAuthenticator:
            def __init__(self, _settings):
                pass

            def verify_access_token(self, _token):
                raise IAMAuthenticationError("invalid test access token")

        with tempfile.TemporaryDirectory() as directory:
            database = Path(directory) / "must-not-be-created.sqlite3"
            stderr = io.StringIO()
            with patch.dict("os.environ", {"SANA_IAM_ACCESS_TOKEN": "invalid-token"}), \
                 patch("sana_kernel.visual_cli.IAMSettings.from_env", return_value=settings), \
                 patch("sana_kernel.visual_cli.OIDCAuthenticator", RejectingAuthenticator), \
                 patch("sana_kernel.visual_cli.VisualSQLiteStore") as store_factory, \
                 contextlib.redirect_stderr(stderr):
                result = main(["--store", str(database), "stats"])
            self.assertEqual(result, 2)
            store_factory.assert_not_called()
            self.assertFalse(database.exists())
            self.assertIn("invalid test access token", stderr.getvalue())


if __name__ == "__main__":
    unittest.main()
