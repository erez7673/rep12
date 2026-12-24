# Local test server for docs/ (python tools/devserver.py [port]).
# Like `python -m http.server`, but tells browsers never to keep copies, so a phone on the home
# network always gets the newest files (with the plain server it kept running yesterday's JS).
# It also answers range requests (parts of a file): iPhones play video only that way, and jumping within a clip needs it.
import io
import os
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class NoCache(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, must-revalidate')
        super().end_headers()

    def send_head(self):
        # never answer "304 Not Modified": always send the file itself
        for h in ('If-Modified-Since', 'If-None-Match'):
            if h in self.headers:
                del self.headers[h]
        m = re.fullmatch(r'bytes=(\d+)-(\d*)', self.headers.get('Range', ''))
        path = self.translate_path(self.path)
        if not m or not os.path.isfile(path):
            return super().send_head()
        size = os.path.getsize(path)
        start, end = int(m[1]), min(int(m[2] or size - 1), size - 1)
        if start > end:
            self.send_error(416)
            return None
        with open(path, 'rb') as f:
            f.seek(start)
            part = f.read(end - start + 1)
        self.send_response(206)
        self.send_header('Content-Type', self.guess_type(path))
        self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(len(part)))
        self.end_headers()
        return io.BytesIO(part)


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
root = Path(__file__).resolve().parent.parent / 'docs'
ThreadingHTTPServer(('', port), partial(NoCache, directory=str(root))).serve_forever()
