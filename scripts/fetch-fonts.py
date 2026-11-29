#!/usr/bin/env python3
"""Unduh font Google untuk self-host (next/font/local).

Mengambil css2 dengan User-Agent Chrome (format woff2), memblok subset
`latin` saja (paritas dengan subsets:['latin'] yang dipakai aplikasi),
memvalidasi magic bytes wOF2, lalu menyimpan ke src/fonts/.

Google menyajikan Nunito & DM Sans sebagai font VARIABEL — satu berkas
woff2 per gaya (normal/italic) menjangkau seluruh rentang weight, jadi
cukup 5 berkas total untuk tiga keluarga font aplikasi.
"""
import pathlib
import re
import subprocess
import sys

UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/104.0.0.0 Safari/537.36")
OUT = pathlib.Path(__file__).resolve().parent.parent / "src" / "fonts"

# (param css2, nama berkas per gaya)
FAMILIES = [
    ("family=Nunito:ital,wght@0,200..1000;1,200..1000", "nunito-var"),
    ("family=DM+Sans:ital,wght@0,100..1000;1,100..1000", "dm-sans-var"),
    ("family=Geist+Mono:wght@100..900", "geist-mono-var"),
]

BLOCK_RE = re.compile(r"@font-face\s*\{([^}]+)\}", re.S)


def fetch_css(param: str) -> str:
    url = f"https://fonts.googleapis.com/css2?{param}&display=swap"
    for _ in range(6):
        r = subprocess.run(["curl", "-s", "--max-time", "20", "-A", UA, url],
                           capture_output=True, text=True)
        css = r.stdout
        if "/l/font?" not in css:  # hindari URL extensionless (bug next#99114)
            return css
        print("  ... respons flaky /l/font, coba lagi")
    raise RuntimeError(f"gagal mendapat css bersih untuk {param}")


def parse_blocks(css: str):
    out = []
    for m in BLOCK_RE.finditer(css):
        body = m.group(1)

        def grab(prop):
            mm = re.search(prop + r":\s*([^;]+);", body)
            return mm.group(1).strip() if mm else None

        src = grab("src") or ""
        um = re.search(r"url\((https://[^)]+\.woff2)\)", src)
        out.append({
            "style": grab("font-style") or "normal",
            "weight": grab("font-weight") or "400",
            "url": um.group(1) if um else None,
            "latin": "U+0000-00FF" in (grab("unicode-range") or ""),
        })
    return out


def download(url: str, dest: pathlib.Path, weight: str):
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["curl", "-s", "--max-time", "30", "-o", str(dest), url], check=True)
    magic = dest.read_bytes()[:4]
    if magic != b"wOF2":
        dest.unlink(missing_ok=True)
        raise RuntimeError(f"{dest.name}: bukan woff2 (magic={magic!r})")
    print(f"  OK {dest.name} ({dest.stat().st_size // 1024} KB) wght {weight}")


def main():
    dry = "--dry" in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    for param, base in FAMILIES:
        print(f"[{base}]")
        blocks = [b for b in parse_blocks(fetch_css(param)) if b["latin"]]
        if not blocks:
            raise RuntimeError(f"tidak ada blok latin untuk {base}")
        seen = set()
        for b in blocks:
            if not b["url"]:
                raise RuntimeError(f"URL woff2 tidak ketemu: {base} {b}")
            style = "italic" if "italic" in b["style"] else "normal"
            if style in seen:
                continue
            seen.add(style)
            name = f"{base}-{style}.woff2"
            print(f"  {b['style']} {b['weight']} -> {name}")
            if not dry:
                download(b["url"], OUT / name, b["weight"])
    print("selesai")


if __name__ == "__main__":
    main()
