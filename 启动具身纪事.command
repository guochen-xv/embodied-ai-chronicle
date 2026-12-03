#!/bin/sh
cd "$(dirname "$0")" || exit 1
exec python3 - <<'PY'
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser

with ThreadingHTTPServer(('127.0.0.1', 0), SimpleHTTPRequestHandler) as server:
    url = f'http://127.0.0.1:{server.server_port}/index.html?lang=zh'
    print(f'具身纪事  {url}\n浏览期间请保持窗口开启，按 Control+C 退出。', flush=True)
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
PY
