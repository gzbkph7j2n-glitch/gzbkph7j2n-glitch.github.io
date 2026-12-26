"""Build the self-contained phone app with Python 3 and the bundled assets."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def read(name):
    return (ROOT / name).read_text(encoding="utf-8")

def encode(name):
    return base64.b64encode((ROOT / "assets" / name).read_bytes()).decode("ascii")

def main():
    preset = json.loads(read("data/nianxia.nuopreset.json"))
    preset2 = json.loads(read("data/nianshang.nuopreset.json"))
    manifest = json.loads(read("src/app.json"))
    manifest["icon"] = "data:image/png;base64," + encode("app-icon.png")
    html = read("src/template.html")
    fields = {
        "__CSS__": read("src/style.css"),
        "__LOGIC__": read("src/logic.js"),
        "__DRAW__": read("src/draw.js"),
        "__FONT__": encode("sub.otf"),
        "__ATLAS__": encode("x.webp"),
        "__MAN__": json.dumps(manifest, ensure_ascii=False).replace("<", r"\u003C"),
        "__DATA__": json.dumps(preset, separators=(",", ":"), ensure_ascii=False).replace("<", r"\u003C"),
        "__DATA2__": json.dumps(preset2, separators=(",", ":"), ensure_ascii=False).replace("<", r"\u003C"),
    }
    for key, content in fields.items():
        if html.count(key) != 1:
            raise ValueError("Expected one template field " + key)
        html = html.replace(key, content)
    license_text = read("assets/Noto-CJK-LICENSE.txt").replace("--", "- -")
    html = html.replace("</head>", "<!-- " + license_text + " -->\n</head>", 1)
    payload = html.encode("utf-8")
    if len(payload) > 4 * 1024 * 1024:
        raise ValueError("The phone's single HTML import limit is 4 MB.")
    (ROOT / "index.html").write_bytes(payload)
    print(f"index.html  {len(payload):,} bytes")

if __name__ == "__main__":
    main()
