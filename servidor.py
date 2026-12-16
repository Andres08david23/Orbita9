"""Servidor de Órbita 9. Ejecutar con python servidor.py."""
import json
import os
import re
import sqlite3
import unicodedata
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
DB = Path(os.environ.get("ORBITA_DB", ROOT / "puntajes.sqlite3"))


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT / "dist"), **kwargs)

    def reply(self, status, value):
        data = json.dumps(value, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if urlsplit(self.path).path == "/api/pilotos":
            with sqlite3.connect(DB) as db:
                total = db.execute("SELECT COUNT(*) FROM pilotos").fetchone()[0]
            return self.reply(200, {"total": total})
        if urlsplit(self.path).path != "/api/ranking":
            return super().do_GET()
        with sqlite3.connect(DB) as db:
            rows = db.execute("SELECT nombre, puntos FROM ranking ORDER BY puntos DESC, clave").fetchall()
        self.reply(200, [{"nombre": n, "puntos": p} for n, p in rows])

    def do_POST(self):
        if self.path not in ("/api/pilotos", "/api/ranking"):
            return self.reply(404, {})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 1024:
                raise ValueError()
            data = json.loads(self.rfile.read(size))
            name = unicodedata.normalize("NFC", data["nombre"].strip())
            points = data["puntos"] if self.path == "/api/ranking" else 0
            if not re.fullmatch(r"[\w .-]{1,20}", name) or type(points) is not int or not 0 <= points <= 2147483647:
                raise ValueError()
        except (ValueError, TypeError, AttributeError, KeyError):
            return self.reply(400, {})
        with sqlite3.connect(DB) as db:
            if self.path == "/api/pilotos":
                db.execute("INSERT OR IGNORE INTO pilotos VALUES (?)", (name.casefold(),))
                total = db.execute("SELECT COUNT(*) FROM pilotos").fetchone()[0]
                db.commit()
                return self.reply(200, {"total": total})
            db.execute("""INSERT INTO ranking VALUES (?, ?, ?) ON CONFLICT(clave)
                          DO UPDATE SET puntos=excluded.puntos WHERE excluded.puntos > ranking.puntos""",
                       (name.casefold(), name, points))
        self.reply(200, {"guardado": True})


if __name__ == "__main__":
    with sqlite3.connect(DB) as db:
        db.execute("CREATE TABLE IF NOT EXISTS ranking (clave TEXT PRIMARY KEY, nombre TEXT, puntos INTEGER)")
        db.execute("CREATE TABLE IF NOT EXISTS pilotos (clave TEXT PRIMARY KEY)")
        db.execute("INSERT OR IGNORE INTO pilotos SELECT clave FROM ranking")
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), Handler)
    print(f"Órbita 9 disponible en http://localhost:{port}", flush=True)
    server.serve_forever()
