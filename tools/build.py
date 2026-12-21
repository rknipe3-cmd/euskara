#!/usr/bin/env python3
"""Builds index.html from src/ (one self-contained file, as GitHub Pages serves it).

    python3 tools/build.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

shell = (SRC / "shell.html").read_text("utf-8")
data = "\n".join((SRC / f).read_text("utf-8") for f in ["data_course.js", "data_drills.js", "data_parse.js", "data_sayings.js"])
html = (shell
        .replace("/*FONTS*/", (SRC / "fonts.css").read_text("utf-8"))
        .replace("/*STYLE*/", (SRC / "style.css").read_text("utf-8"))
        .replace("/*DATA*/", data + "\n// ==DATA-END==")
        .replace("/*APP*/", (SRC / "app.js").read_text("utf-8")))
(ROOT / "index.html").write_text(html, "utf-8")
print(f"Wrote index.html ({len(html) // 1024} KB)")
