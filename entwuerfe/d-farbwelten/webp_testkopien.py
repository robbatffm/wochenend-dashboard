"""Erzeugt die WebP-Kopien der vier Beispielbilder des Entwurfs D (Originalgröße, Qualitätsstufe 82).

Aufruf im Projektordner:  python entwuerfe/d-farbwelten/webp_testkopien.py
Die Originale werden nur gelesen. Die Kopien liegen in test-webp/3168-q82/ (nicht in Git).
Nur für den Entwurf - nicht das spätere Umwandlungsprogramm für den ganzen Bestand.
"""
from pathlib import Path

from PIL import Image

ORDNER = Path(__file__).resolve().parent
ORIGINALE = ORDNER.parents[1] / "Bilder-Original"
ZIEL = ORDNER / "test-webp" / "3168-q82"
QUALITAET = 82  # gewählt am 05.12.2026 nach Sichtvergleich

BILDER = [
    "Musik/Klassische-Konzerte/Musik_Klassische-Konzerte_01.png",
    "Buehne/Theater/Buehne_Theater_01.png",
    "Feste/Weihnachtsmaerkte/Feste_Weihnachtsmaerkte_01.png",
    "Ausstellung/Ausstellung_01.png",
]


def main():
    ZIEL.mkdir(parents=True, exist_ok=True)
    for pfad in BILDER:
        quelle = ORIGINALE / pfad
        ziel = ZIEL / (quelle.stem + ".webp")
        with Image.open(quelle) as bild:
            farbprofil = bild.info.get("icc_profile")
            kopie = bild.convert("RGB")
        zusatz = {"icc_profile": farbprofil} if farbprofil else {}
        kopie.save(ziel, "WEBP", quality=QUALITAET, method=6, **zusatz)
        print(f"{ziel.name} {kopie.width}x{kopie.height}: {quelle.stat().st_size} -> {ziel.stat().st_size} Bytes")


if __name__ == "__main__":
    main()
