"""Opens the whole SANA Kernel in its current version, in the browser.

Local helper for this laptop, kept outside the repository. Each start:
1. shows the program that is already open, if there is one;
2. brings the copy in sanakernel-full up to date (skipped when offline): `main` once it holds the
   combined program, and the combined branch until then;
3. starts the workbench on its own port, with its own data folder beside this file.
The older "SANA Kernel" shortcut, its files and its data are not used.
"""
import ctypes
import http.client
import json
import os
from pathlib import Path
import socket
import subprocess
import sys
import tempfile
import time
import webbrowser

HERE = Path(__file__).resolve().parent
REPO = HERE.parent / "sanakernel-full"
DATA = Path(os.environ.get("SANA_FULL_DATA") or HERE / "data")
REFUSED = DATA / "refused-version.txt"  # A version that failed with the reader's own data.
TRYING = DATA / "version-before-trial.txt"  # There only while a new version is on trial.
BRANCH, MARKER = "integrate/full-app", "web/timelines.js"
FIRST_PORT = 17272  # The older shortcut uses 17262 to 17271.
ENV = {**os.environ, "GIT_TERMINAL_PROMPT": "0", "GCM_INTERACTIVE": "never"}


def git(*args, timeout=25):
    # Files, not pipes: a helper that git leaves behind would hold a pipe open past the time limit.
    with tempfile.TemporaryFile() as out, tempfile.TemporaryFile() as err:
        process = subprocess.Popen(["git", "-C", str(REPO), *args], stdout=out, stderr=err, env=ENV, stdin=subprocess.DEVNULL)
        try:
            code = process.wait(timeout)
        except subprocess.TimeoutExpired:
            stop(process)
            raise RuntimeError(f"git {args[0]} took too long") from None
        out.seek(0)
        err.seek(0)
        if code:
            raise RuntimeError(f"git {args[0]}: {err.read().decode('utf-8', 'replace').strip()[-200:]}")
        return out.read().decode("utf-8", "replace").strip()


def has(target, path):
    try:
        git("cat-file", "-e", f"{target}:{path}")
        return True
    except RuntimeError:
        return False


def works(limit=45):
    """Start the version on trial: spare port, empty data folder, none of the reader's settings."""
    with socket.socket() as spare:
        spare.bind(("127.0.0.1", 0))
        port = spare.getsockname()[1]
    folder = DATA / "trial"  # Small, and used again each time.
    folder.mkdir(parents=True, exist_ok=True)
    code = "import sys; sys.path.insert(0, sys.argv.pop(1)); from sana_kernel import web_server; sys.exit(web_server.main(sys.argv[1:]))"
    trial = subprocess.Popen(
        [sys.executable, "-B", "-c", code, str(REPO), "--port", str(port), "--web-root", str(REPO / "web"), "--store", f"{folder}/k.sqlite3",
         "--inbox", f"{folder}/c.sqlite3", "--shelf", f"{folder}/shelf", "--no-pdf-download", "--no-channels", "--no-browser"],
        stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, env={**ENV, "USERPROFILE": str(folder), "HOME": str(folder)})
    try:
        end = time.monotonic() + limit
        while time.monotonic() < end and trial.poll() is None:
            if in_use(port) and ours(port):
                return page_opens(port)
            time.sleep(0.3)
        return False
    finally:
        if trial.poll() is None:
            stop(trial)


def page_opens(port):
    connection = http.client.HTTPConnection("127.0.0.1", port, timeout=5)
    try:
        connection.request("GET", "/")
        answer = connection.getresponse()
        return answer.status == 200 and b"app.js" in answer.read()
    except (OSError, http.client.HTTPException):
        return False
    finally:
        connection.close()


def stop(process):
    subprocess.run(["taskkill", "/F", "/T", "/PID", str(process.pid)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        process.wait(10)
    except subprocess.TimeoutExpired:
        pass


def move(before, after):
    """Go to a version, with a note of the way back should the window be closed before it is proven."""
    TRYING.write_text(before, encoding="utf-8")
    git("checkout", "--quiet", "--detach", after)


def go_back():
    """Return to the version noted, if a trial did not end well or did not end at all."""
    if not TRYING.is_file():
        return
    before = TRYING.read_text(encoding="utf-8").strip()
    if before:  # An empty note means that the window closed before anything was moved.
        git("checkout", "--quiet", "--detach", before)
    TRYING.unlink()


def update():
    """Move this copy to the newest version. Returns the one before, when it moved."""
    before = git("rev-parse", "HEAD")
    if git("status", "--porcelain", "--untracked-files=no"):
        raise RuntimeError("files in sanakernel-full were changed by hand")
    git("fetch", "--quiet", "origin")
    target = "origin/main" if has("origin/main", MARKER) else f"origin/{BRANCH}"
    after = git("rev-parse", target)
    if after == before:
        return ""
    if REFUSED.is_file() and REFUSED.read_text(encoding="utf-8").strip() == after:
        raise RuntimeError("the newest version failed here before, so the previous one is used")
    move(before, after)
    if not works():
        go_back()
        raise RuntimeError("the newest version does not start here, so the previous one is used")
    TRYING.unlink()
    return before


def in_use(port):
    with socket.socket() as probe:
        probe.settimeout(1)
        return probe.connect_ex(("127.0.0.1", port)) == 0


def ours(port):
    connection = http.client.HTTPConnection("127.0.0.1", port, timeout=3)
    try:
        connection.request("GET", "/api/status", headers={"X-SANA-Request": "1"})
        return isinstance(json.loads(connection.getresponse().read()).get("ready"), bool)
    except (OSError, ValueError, AttributeError, http.client.HTTPException):
        return False
    finally:
        connection.close()


def main():
    browser = "--no-browser" not in sys.argv
    print("Đang mở SANA Kernel. Opening SANA Kernel.", flush=True)
    port = FIRST_PORT
    while port < FIRST_PORT + 10 and in_use(port):
        if ours(port):
            print("SANA Kernel đang mở sẵn. It is already open.")
            if browser:
                webbrowser.open(f"http://127.0.0.1:{port}/#overview")
            return 0
        port += 1
    DATA.mkdir(parents=True, exist_ok=True)
    go_back()
    before = ""
    if "--no-update" not in sys.argv:
        try:
            before = update()
            print("Đã có bản mới nhất. This is the newest version.")
        except Exception as exc:  # offline, slow network: start what is here
            print(f"Chưa cập nhật được, dùng bản đang có trên máy. Not updated, using the copy on this computer. ({exc})")
    try:
        code = serve(port, browser)
    except Exception as exc:
        if not before:
            raise
        print(f"{type(exc).__name__}: {exc}")
        code = 1
    if not code or not before:
        return code
    # It started on trial but not with the reader's own data: go back, once, in a fresh process.
    print("Bản mới không chạy được, đang quay lại bản trước. The new version failed; going back to the one before.", flush=True)
    TRYING.write_text(before, encoding="utf-8")
    REFUSED.write_text(git("rev-parse", "HEAD"), encoding="utf-8")
    go_back()
    return subprocess.run([sys.executable, str(Path(__file__).resolve()), *sys.argv[1:], "--no-update"]).returncode


def serve(port, browser):
    sys.path.insert(0, str(REPO))
    from sana_kernel import web_server
    if REPO not in Path(web_server.__file__).resolve().parents:
        raise RuntimeError("the program was not loaded from sanakernel-full")
    print(f"Phiên bản / version: {git('log', '-1', '--format=%h, %cd', '--date=format:%d/%m/%Y %H:%M')}")
    print("Giữ cửa sổ này mở; đóng cửa sổ là tắt chương trình. Keep this window open; closing it stops the program.\n", flush=True)
    DATA.mkdir(parents=True, exist_ok=True)
    return web_server.main([
        "--port", str(port), "--web-root", str(REPO / "web"), "--store", str(DATA / "knowledge.sqlite3"),
        "--inbox", str(DATA / "community.sqlite3"), "--shelf", str(DATA / "shelf"), "--no-pdf-download",
        *([] if browser else ["--no-browser"]), *(["--no-channels"] if "--no-channels" in sys.argv else [])])


if __name__ == "__main__":
    if os.name == "nt":
        ctypes.windll.kernel32.SetConsoleOutputCP(65001)
        ctypes.windll.kernel32.SetConsoleTitleW("SANA Kernel - toàn bộ")
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    sys.dont_write_bytecode = True
    try:
        result = main()
    except Exception as error:
        print(f"{type(error).__name__}: {error}")
        result = 1
    if result and "--no-update" not in sys.argv:
        print("\nKhông mở được. It did not open.")
        if sys.stdin.isatty():
            input("Bấm Enter để đóng. Press Enter to close.")
    raise SystemExit(result)
