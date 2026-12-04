"""Local, read-only bridge for the Acailandia PE cashier scale UI.

The existing serial reader publishes readings here before forwarding them to
the Cloudflare Worker.  The web UI can therefore display the weight locally
without waiting for a D1 round trip.  This process never opens the COM port.
"""

from __future__ import annotations

import json
import threading
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

HOST = "127.0.0.1"
PORT = 8765
ALLOWED_ORIGINS = {
    "https://acailandia.wpnz.com.br",
    "http://localhost:8787",
    "http://127.0.0.1:8787",
}
STATE_LOCK = threading.Lock()
STATE = {
    "agent": True,
    "connected": False,
    "grams": 0,
    "raw_grams": 0,
    "reading_id": "",
    "sequence": 0,
    "session_id": "",
    "captured_at": "",
    "received_at": "",
    "consumed": False,
}


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def snapshot() -> dict:
    with STATE_LOCK:
        data = dict(STATE)
    received = data["received_at"]
    connected = False
    age_ms = None
    if received:
        try:
            age_ms = max(0, int((datetime.now(timezone.utc) - datetime.fromisoformat(received.replace("Z", "+00:00"))).total_seconds() * 1000))
            connected = age_ms <= 5000
        except (TypeError, ValueError):
            pass
    grams = int(data["raw_grams"])
    available = connected and grams >= 10 and not data["consumed"]
    data.update({
        "connected": connected,
        "status": "available" if available else ("waiting" if connected else "disconnected"),
        "grams": grams if available else 0,
        "age_ms": age_ms,
    })
    return data


class ScaleHandler(BaseHTTPRequestHandler):
    server_version = "AcailandiaScaleLocal/1.0"

    def log_message(self, *_args) -> None:
        return

    def _origin_allowed(self) -> bool:
        origin = self.headers.get("Origin", "")
        if origin and origin not in ALLOWED_ORIGINS:
            return False
        return True

    def _cors(self) -> None:
        origin = self.headers.get("Origin", "")
        self.send_header("Access-Control-Allow-Origin", origin or "null")
        self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        return True

    def _json(self, status: int, value: dict) -> None:
        if not self._origin_allowed():
            self.send_error(403, "Origin not allowed")
            return
        body = json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        self.send_response(status)
        self._cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self) -> None:
        if not self._origin_allowed():
            self.send_error(403, "Origin not allowed")
            return
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self) -> None:
        if urlparse(self.path).path != "/status":
            self._json(404, {"error": "Rota local desconhecida."})
            return
        self._json(200, snapshot())

    def do_POST(self) -> None:
        global STATE
        path = urlparse(self.path).path
        if path not in {"/reading", "/consume"}:
            self._json(404, {"error": "Rota local desconhecida."})
            return
        origin = self.headers.get("Origin", "")
        # Serial data may only be published by a local process, never by a web page.
        if path == "/reading" and origin:
            self._json(403, {"error": "Somente o agente local pode publicar leituras."})
            return
        if path == "/consume" and origin not in ALLOWED_ORIGINS:
            self._json(403, {"error": "Origem inválida para consumir a leitura."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length <= 0 or length > 4096:
                raise ValueError("invalid body length")
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except (ValueError, UnicodeDecodeError, json.JSONDecodeError):
            self._json(400, {"error": "Conteúdo JSON inválido."})
            return

        with STATE_LOCK:
            if path == "/reading":
                grams = body.get("grams")
                reading_id = str(body.get("reading_id", ""))[:100]
                sequence = body.get("sequence", 0)
                if not isinstance(grams, int) or grams < 0 or grams > 32000 or not reading_id or not isinstance(sequence, int):
                    self._json(400, {"error": "Leitura inválida."})
                    return
                if body.get("session_id", "") == STATE["session_id"] and sequence < int(STATE["sequence"]):
                    self._json(200, {"ok": True, "ignored": True})
                    return
                changed = reading_id != STATE["reading_id"]
                STATE.update({
                    "connected": True,
                    "raw_grams": grams,
                    "reading_id": reading_id,
                    "sequence": sequence,
                    "session_id": str(body.get("session_id", "")),
                    "captured_at": str(body.get("captured_at", ""))[:40] or utc_now(),
                    "received_at": utc_now(),
                    "consumed": False if changed else bool(STATE["consumed"]),
                })
                result = {"ok": True, "reading_id": reading_id, "grams": grams}
            else:
                reading_id = str(body.get("reading_id", ""))[:100]
                if not reading_id or reading_id != STATE["reading_id"]:
                    self._json(409, {"error": "A leitura local mudou. Pese novamente."})
                    return
                STATE["consumed"] = True
                result = {"ok": True, "reading_id": reading_id}
        self._json(200, result)


class LocalScaleServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = False


def create_server(host: str = HOST, port: int = PORT) -> LocalScaleServer:
    return LocalScaleServer((host, port), ScaleHandler)


def main() -> None:
    server = create_server()
    print(f"Ponte local Acailandia pronta em http://{HOST}:{PORT}/status")
    try:
        server.serve_forever(poll_interval=0.1)
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()

