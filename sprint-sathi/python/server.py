#!/usr/bin/env python3
"""
Sprint Sathi — Local Web Server, Persistence API & Downloadable ZIP Packager
Language: Python 3 (zero external dependencies)

Run with:
    python3 python/server.py
Then open:
    http://localhost:8000
"""

import io
import json
import mimetypes
import os
import sys
import zipfile
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DB_FILE = BASE_DIR / "sprint_sathi_db.json"
HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8000"))

APP_SOURCE_FILES = [
    "index.html",
    "sw.js",
    "css/styles.css",
    "js/data.js",
    "js/app.js",
    "config/manifest.json",
    "assets/icon.svg",
    "python/server.py",
    "docs/README.md",
]

# Ensure consistent MIME types across operating systems
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("application/manifest+json", ".json")
mimetypes.add_type("image/svg+xml", ".svg")


class SprintSathiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        # Friendly headers for local dev & PWA freshness
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?", 1)[0]

        if path == "/api/health":
            self._send_json({"status": "ok", "app": "Sprint Sathi", "port": PORT})
            return

        if path == "/api/state":
            if DB_FILE.exists():
                try:
                    data = json.loads(DB_FILE.read_text(encoding="utf-8"))
                    self._send_json(data)
                    return
                except json.JSONDecodeError:
                    pass
            self._send_json({})
            return

        if path == "/api/download-zip":
            buf = io.BytesIO()
            with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
                for filename in APP_SOURCE_FILES:
                    file_path = BASE_DIR / filename
                    if file_path.exists():
                        zf.write(file_path, arcname=f"sprint-sathi/{filename}")
            zip_bytes = buf.getvalue()
            self.send_response(200)
            self.send_header("Content-Type", "application/zip")
            self.send_header("Content-Disposition", 'attachment; filename="sprint-sathi-source.zip"')
            self.send_header("Content-Length", str(len(zip_bytes)))
            self.end_headers()
            self.wfile.write(zip_bytes)
            return

        return super().do_GET()

    def do_POST(self):
        path = self.path.split("?", 1)[0]

        if path == "/api/state":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            try:
                data = json.loads(raw.decode("utf-8"))
            except (UnicodeDecodeError, json.JSONDecodeError):
                self._send_json({"error": "Invalid JSON payload"}, status=400)
                return

            DB_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")
            self._send_json({"ok": True, "saved": str(DB_FILE.name)})
            return

        self._send_json({"error": "Not found"}, status=404)

    def log_message(self, format_str, *args):
        sys.stderr.write(f"[Sprint Sathi] {format_str % args}\n")


def main():
    server = ThreadingHTTPServer((HOST, PORT), SprintSathiHandler)
    print(f"\n⚡ Sprint Sathi is running!")
    print(f"   Local URL:   http://localhost:{PORT}")
    print(f"   Source ZIP:  http://localhost:{PORT}/api/download-zip")
    print(f"   Data File:   {DB_FILE}")
    print("   Press Ctrl+C to stop.\n")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Sprint Sathi server.")
        server.server_close()


if __name__ == "__main__":
    main()
