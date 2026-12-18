"""Server statico locale per il sito EBRIS.

Uguale a `python -m http.server`, ma aggiunge l'header `Cache-Control: no-store`
cosi il browser ricarica sempre i file aggiornati durante le modifiche.

Uso:  python server.py         (porta 8000)
      python server.py 8001    (porta diversa)
"""

import functools
import http.server
import sys


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def log_message(self, fmt, *args):
        # Log compatto: solo metodo, percorso e codice.
        sys.stdout.write("%s %s\n" % (self.requestline.split(" HTTP")[0], args[1] if len(args) > 1 else ""))
        sys.stdout.flush()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    handler = functools.partial(Handler, directory=".")
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer(("", port), handler) as httpd:
        print("EBRIS - server locale: http://localhost:%d" % port)
        print("Cache disattivata. Ctrl+C per fermare.")
        httpd.serve_forever()


if __name__ == "__main__":
    main()
