#!/usr/bin/env python3
"""Kopeerib Astro ehitusväljundi (dist) selle repo juurkausta ja teeb
juurkaustast algavad lingid suhteliseks, et leht töötaks igal aadressil.

Kasutus (pärast käsku npm run build kaustas lahtekood/apps/web):
    python3 tools/port.py
"""
import os
import re
import shutil
import sys
from pathlib import Path

KEEP = {".git", ".nojekyll", "README.md", "CNAME", "tools", "lahtekood"}
SITE = "https://zuga.ee"
root = Path(__file__).resolve().parent.parent
dist = root / "lahtekood/apps/web/dist"
if not (dist / "et/index.html").is_file():
    sys.exit(f"Ei leia ehitatud lehte: {dist}")

for old in root.iterdir():
    if old.name not in KEEP:
        shutil.rmtree(old) if old.is_dir() else old.unlink()
shutil.copytree(dist, root, dirs_exist_ok=True)

for source in dist.rglob("*.html"):
    page = root / source.relative_to(dist)

    def rel(url):
        path, tail = re.match(r"([^?#]*)(.*)", url, re.S).groups()
        target = dist / path.lstrip("/")
        out = os.path.relpath(target, source.parent)
        if target.is_dir():
            out += "/"
        return out + tail

    html = source.read_text(encoding="utf-8")
    # Jagamispildid peavad olema täisaadressiga
    html = re.sub(r'(<meta[^>]*content=")(/(?!/)[^"]*)', lambda m: m[1] + SITE + m[2], html)
    html = re.sub(r'(\s(?:href|src|poster|data-[\w-]+)=")(/(?!/)[^"]*)', lambda m: m[1] + rel(m[2]), html)
    html = re.sub(r"(url\(')(/(?!/)[^']*)", lambda m: m[1] + rel(m[2]), html)
    # Galerii suurendusvaate pildid on lehe skriptis JSON-ina
    html = re.sub(r'("url":")(/(?!/)[^"]*)', lambda m: m[1] + rel(m[2]), html)
    html = re.sub(r'content="\d+;url=(/[^"]*)', lambda m: 'content="0;url=' + rel(m[1]), html)
    page.write_text(html, encoding="utf-8")

for source in dist.rglob("*.css"):
    base = source.parent
    css = source.read_text(encoding="utf-8")
    css = re.sub(r"""url\((["']?)/(?!/)([^)"']+)""", lambda m: f"url({m[1]}{os.path.relpath(dist / m[2], base)}", css)
    (root / source.relative_to(dist)).write_text(css, encoding="utf-8")
