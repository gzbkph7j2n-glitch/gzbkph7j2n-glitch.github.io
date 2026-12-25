"""Local Foldfall and phone launcher. Uses only the Python standard library."""
import http.server, pathlib, socketserver, webbrowser, sys, threading, functools
root=pathlib.Path(__file__).resolve().parent
class Files(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript','.js':'text/javascript','.glb':'model/gltf-binary','.woff2':'font/woff2'}
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
handler=functools.partial(Files,directory=str(root))
with http.server.ThreadingHTTPServer(('127.0.0.1',8765),handler) as server:
    base='http://127.0.0.1:8765/'
    print('Adventure    '+base+'foldfall/')
    print('Phone        '+base)
    print('Gallery      '+base+'foldfall/gallery/')
    print('Ctrl+C to stop',flush=True)
    if '--no-browser' not in sys.argv:
        threading.Timer(.45,webbrowser.open,args=(base+('foldfall/' if '--game' in sys.argv else ''),)).start()
    try: server.serve_forever()
    except KeyboardInterrupt: pass
