"""Erzeugt paletten.js aus den drei Palettendateien in bauplan/.

Aufruf im Projektordner:  python entwuerfe/d-farbwelten/paletten_erzeugen.py
Die HEX-Werte werden unverändert übernommen. Die Palettendateien werden nur gelesen.
"""
import json
import re
from pathlib import Path

ORDNER = Path(__file__).resolve().parent
BAUPLAN = ORDNER.parents[1] / "bauplan"

# Kurzname (für ?palette=), Datei, erwartete Anzahl Welten, Farben je Welt
DATEIEN = [
    ("basis", "COLOR_PALETTES.md", 40, 6),
    ("wada", "COLOR_PALETTES_WADA_EXTENDED.md", 40, 6),
    ("wada108", "COLOR_PALETTES_WADA_ORIGINAL_108.md", 108, 4),
]


def lesen(datei, anzahl, farben_je_welt):
    welten = []
    for zeile in (BAUPLAN / datei).read_text(encoding="utf-8").splitlines():
        if not zeile.startswith("|"):
            continue
        zellen = [z.strip() for z in zeile.strip("|").split("|")]
        farben = re.findall(r"#[0-9A-Fa-f]{6}", zeile)
        if len(farben) != farben_je_welt:
            continue
        # Die 4-Farben-Datei hat keine Namensspalte
        name = "" if zellen[1].startswith(("#", "`")) else zellen[1]
        welten.append({"id": zellen[0], "name": name, "farben": farben})
    ids = {w["id"] for w in welten}
    if len(welten) != anzahl or len(ids) != anzahl:
        raise SystemExit(f"{datei}: {len(welten)} Welten gelesen, erwartet {anzahl}. Nichts geschrieben.")
    return welten


def main():
    paletten = {}
    for kurz, datei, anzahl, farben in DATEIEN:
        paletten[kurz] = {"datei": datei, "welten": lesen(datei, anzahl, farben)}
        print(f"{datei}: {anzahl} Welten")
    text = (
        "/* Automatisch erzeugt von paletten_erzeugen.py - nicht von Hand ändern. */\n"
        "window.WOCHEND_PALETTEN = " + json.dumps(paletten, ensure_ascii=False, indent=1) + ";\n"
    )
    (ORDNER / "paletten.js").write_text(text, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
