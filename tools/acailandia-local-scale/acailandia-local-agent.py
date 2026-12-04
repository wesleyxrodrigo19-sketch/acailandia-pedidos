"""Agente da Prix 3 Fit para Acailandia PE, adaptado do Bacana enviado pelo usuario."""
import json
import logging
import queue
import re
import sys
import threading
import time
import urllib.error
import urllib.request
import uuid
from datetime import datetime, timezone
from pathlib import Path

import serial

ROOT = Path(__file__).resolve().parent
CONFIG = json.loads((ROOT / "config.json").read_text(encoding="utf-8-sig"))
PORT = CONFIG.get("port", "COM10").upper()
BAUD = int(CONFIG.get("baud", 4800))
KEY = CONFIG["scale_key"]
URL = "https://acailandia.wpnz.com.br/api/scale/weight"
LOCAL = "http://127.0.0.1:8765/reading"
FRAME = re.compile(rb"\x02([0-9]{2})\.([0-9]{3})\r")
SESSION = uuid.uuid4().hex
LOCAL_PENDING = queue.Queue(maxsize=1)
REMOTE_PENDING = queue.Queue(maxsize=1)

logging.basicConfig(
    filename=str(ROOT / "acailandia-balanca.log"), level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s", encoding="utf-8",
)


def post(url, reading, local=False):
    payload = json.dumps(reading).encode("utf-8")
    headers = {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    }
    if not local:
        headers["x-scale-key"] = KEY
    request = urllib.request.Request(url, payload, headers, method="POST")
    try:
        with urllib.request.urlopen(request, timeout=0.5 if local else 2) as response:
            return response.status == 200
    except urllib.error.HTTPError as exc:
        detail = exc.read(300).decode("utf-8", errors="replace")
        logging.warning("Falha %s: HTTP %s; resposta=%s; cf-ray=%s", "local" if local else "PDV", exc.code, detail, exc.headers.get("CF-Ray", "-"))
        return False
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        logging.warning("Falha %s: %s", "local" if local else "PDV", exc)
        return False


def publisher(destination, pending, local):
    while True:
        reading = pending.get()
        if reading is None:
            return
        try:
            delivered = post(destination, reading, local=local)
        except Exception:
            logging.exception("Falha inesperada no envio; mantendo publicador ativo")
            delivered = False
        if delivered:
            logging.info("Peso %d g enviado para %s", reading["grams"], "ponte local" if local else "PDV")


def enqueue(pending, reading):
    try:
        # A ponte local mostra a leitura antes do Worker recebê-la. Não
        # descarte IDs pendentes de envio: o caixa precisa confirmar o mesmo
        # ID ao adicionar o produto ao pedido.
        pending.put_nowait(reading)
    except queue.Full:
        try:
            pending.get_nowait()
        except queue.Empty:
            pass
        pending.put_nowait(reading)


def publish(reading):
    enqueue(LOCAL_PENDING, reading)
    enqueue(REMOTE_PENDING, reading)


def readings(port):
    buffer = b""
    last_data = last_frame = time.monotonic()
    last_query = last_debug = 0.0
    total_bytes = 0
    while True:
        now = time.monotonic()
        if now - last_data >= 2 and now - last_query >= 0.8:
            port.write(bytes([5]))
            last_query = now
            if now - last_debug >= 5:
                logging.warning("Sem bytes recentes; consulta ENQ enviada. Bytes totais: %d", total_bytes)
                last_debug = now
        if now - last_frame >= 20:
            raise serial.SerialException("Sem quadro valido por 20 segundos; reabrindo a porta")
        data = port.read(port.in_waiting or 1)
        if not data:
            continue
        last_data = time.monotonic()
        total_bytes += len(data)
        buffer = (buffer + data)[-256:]
        matches = list(FRAME.finditer(buffer))
        if not matches:
            if now - last_debug >= 5:
                logging.warning("Bytes sem quadro reconhecido: %s", buffer[-48:].hex(" "))
                last_debug = now
            continue
        last_frame = time.monotonic()
        for match in matches:
            grams = int(match.group(1)) * 1000 + int(match.group(2))
            yield grams
        buffer = buffer[matches[-1].end():]


def main():
    if not KEY or not re.fullmatch(r"COM\d+", PORT) or BAUD != 4800:
        raise ValueError("config.json precisa conter chave, porta COM valida e 4800 bps")
    threading.Thread(target=publisher, args=(LOCAL, LOCAL_PENDING, True), daemon=True).start()
    threading.Thread(target=publisher, args=(URL, REMOTE_PENDING, False), daemon=True).start()
    sequence = 0
    last_raw = None
    same_count = 0
    last_stable = None
    last_sent_at = 0.0
    reading_id = ""
    while True:
        try:
            with serial.Serial(PORT, BAUD, timeout=0.02, write_timeout=0.5, xonxoff=False, rtscts=False, dsrdtr=False) as port:
                logging.info("Balanca conectada em %s / %d / 8N1", PORT, BAUD)
                for grams in readings(port):
                    if grams == last_raw:
                        same_count += 1
                    else:
                        last_raw, same_count = grams, 1
                    if same_count < 1:
                        continue
                    now = time.monotonic()
                    changed = grams != last_stable
                    if changed:
                        last_stable = grams
                        reading_id = uuid.uuid4().hex
                    if not changed and now - last_sent_at < 0.1:
                        continue
                    sequence += 1
                    last_sent_at = now
                    publish({
                        "grams": grams, "session_id": SESSION, "sequence": sequence,
                        "reading_id": reading_id,
                        "captured_at": datetime.now(timezone.utc).isoformat(),
                    })
        except (serial.SerialException, OSError) as exc:
            logging.warning("Porta %s indisponivel: %s; tentando novamente", PORT, exc)
        time.sleep(0.25)


if __name__ == "__main__":
    try:
        main()
    except Exception:
        logging.exception("Agente encerrado por erro inesperado")
        raise


