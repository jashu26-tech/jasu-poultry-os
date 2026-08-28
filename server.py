import http.server
import socketserver
import os
import sys

PORT = 8000

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

def run():
    web_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(web_dir)
    
    port = PORT
    for attempt in range(10):
        try:
            with socketserver.TCPServer(("", port), Handler) as httpd:
                print(f"PoultryOS Enterprise Server running at http://localhost:{port}/")
                print(f"Press Ctrl+C to stop the server.")
                sys.stdout.flush()
                httpd.serve_forever()
        except OSError:
            port += 1

if __name__ == '__main__':
    run()
