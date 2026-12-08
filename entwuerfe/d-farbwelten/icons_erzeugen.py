"""Erzeugt den Icon-Satz "ffm / WE" (Variante 3, gewählt am 08.12.2026) und das Web-App-Manifest.

Aufruf im Projektordner:  python entwuerfe/d-farbwelten/icons_erzeugen.py
Schrift: TeX Gyre Adventor Bold. Beide Zeilen sind gleich breit (Schriftgröße je Zeile angepasst).
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ORDNER = Path(__file__).resolve().parent
SCHRIFT = ORDNER / "schrift" / "adventor" / "texgyreadventor-bold.otf"
ZIEL = ORDNER / "icons"

HINTERGRUND = "#FF408C"
SCHRIFTFARBE = "#111314"
NAME = "ffm WE – Wochenende in Frankfurt"
KURZNAME = "ffm WE"          # steht unter dem Icon auf dem Home-Bildschirm

ZEICHENGROESSE = 2048        # groß zeichnen, dann verkleinern (glatte Kanten)
# Breite des Schriftblocks im Verhältnis zur Kantenlänge
BLOCK_NORMAL = 0.70          # Home-Bildschirm und App-Icons
BLOCK_KLEIN = 0.82           # Browser-Reiter: größer, damit bei 16-48 px mehr lesbar bleibt
BLOCK_ZUSCHNITT = 0.52       # Android "maskable": bleibt auch rund zugeschnitten vollständig sichtbar
ZEILENABSTAND = 0.055 / 0.70  # im Verhältnis zur Blockbreite


def schrift(groesse):
    return ImageFont.truetype(str(SCHRIFT), groesse, layout_engine=ImageFont.Layout.BASIC)


def passend(text, breite):
    """Größte Schriftgröße, bei der die sichtbare Breite des Textes in 'breite' passt."""
    unten, oben = 10, 4000
    while unten < oben:
        mitte = (unten + oben + 1) // 2
        links, _, rechts, _ = schrift(mitte).getbbox(text)
        if rechts - links <= breite:
            unten = mitte
        else:
            oben = mitte - 1
    gewaehlt = schrift(unten)
    return gewaehlt, gewaehlt.getbbox(text)


def zeichnen(block):
    g = ZEICHENGROESSE
    bild = Image.new("RGB", (g, g), HINTERGRUND)
    stift = ImageDraw.Draw(bild)
    zeilen = [(text,) + passend(text, block * g) for text in ("ffm", "WE")]
    abstand = ZEILENABSTAND * block * g
    hoehen = [kasten[3] - kasten[1] for _, _, kasten in zeilen]
    y = (g - sum(hoehen) - abstand) / 2
    for (text, font, (links, oben, rechts, _)), hoehe in zip(zeilen, hoehen):
        stift.text(((g - (rechts - links)) / 2 - links, y - oben), text, font=font, fill=SCHRIFTFARBE)
        y += hoehe + abstand
    return bild


def kleiner(bild, kante):
    return bild.resize((kante, kante), Image.LANCZOS)


def abgerundet(bild, anteil=0.12):
    """Leicht runde Ecken mit durchsichtigem Rand, nur für den Browser-Reiter."""
    maske = Image.new("L", (bild.width * 4, bild.height * 4), 0)
    ImageDraw.Draw(maske).rounded_rectangle([0, 0, maske.width - 1, maske.height - 1],
                                            radius=int(maske.width * anteil), fill=255)
    ergebnis = bild.convert("RGBA")
    ergebnis.putalpha(maske.resize(bild.size, Image.LANCZOS))
    return ergebnis


def main():
    ZIEL.mkdir(exist_ok=True)
    normal, klein, zuschnitt = zeichnen(BLOCK_NORMAL), zeichnen(BLOCK_KLEIN), zeichnen(BLOCK_ZUSCHNITT)

    abgerundet(kleiner(klein, 32)).save(ZIEL / "favicon-32.png")
    # .ico mit mehreren Größen für ältere Browser
    abgerundet(kleiner(klein, 256)).save(ZIEL / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    kleiner(normal, 180).save(ZIEL / "apple-touch-icon.png")        # iPhone rundet selbst ab
    kleiner(normal, 192).save(ZIEL / "icon-192.png")
    kleiner(normal, 512).save(ZIEL / "icon-512.png")
    kleiner(zuschnitt, 512).save(ZIEL / "icon-maskable-512.png")

    manifest = {
        "name": NAME,
        "short_name": KURZNAME,
        "lang": "de",
        "start_url": "../index.html",
        "scope": "../",
        "display": "standalone",
        "background_color": HINTERGRUND,
        "icons": [
            {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
    }
    (ZIEL / "manifest.webmanifest").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    for datei in sorted(ZIEL.iterdir()):
        print(f"{datei.name}: {datei.stat().st_size} Bytes")


if __name__ == "__main__":
    main()
