from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import socket


class EMXHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".appcache": "text/cache-manifest",
        ".manifest": "text/cache-manifest",
        ".bin": "application/octet-stream",
        ".elf": "application/octet-stream",
        ".mjs": "text/javascript",
    }

    def end_headers(self):
        if self.path.endswith((".appcache", ".manifest")):
            self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()


def local_ip():
    probe = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        probe.connect(("8.8.8.8", 80))
        return probe.getsockname()[0]
    except OSError:
        return "YOUR-PC-IP"
    finally:
        probe.close()


if __name__ == "__main__":
    host, port = "0.0.0.0", 8080
    print("")
    print("EMX Tweaks PS4 Host is running.")
    print(f"Open this on the PS4: http://{local_ip()}:{port}/")
    print("Leave this window open. Press Ctrl+C to stop.")
    print("")
    ThreadingHTTPServer((host, port), EMXHandler).serve_forever()
