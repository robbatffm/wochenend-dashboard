"""Erzeugt bilder.js für den Entwurf D aus Bilder-webp/bilderliste.json.

Aufruf im Projektordner:  python entwuerfe/d-farbwelten/bilder_erzeugen.py
Der Browser kann bei Doppelklick keine JSON-Datei nachladen, deshalb diese Zwischendatei.
Die Bilderliste wird nur gelesen. Nach Änderungen an der Liste erneut aufrufen.
"""
import json
from pathlib import Path

ORDNER = Path(__file__).resolve().parent
PROJEKT = ORDNER.parents[1]
LISTE = PROJEKT / "Bilder-webp" / "bilderliste.json"
BEREICHE = ["musik", "buehne", "feste", "ausstellungen"]


def main():
    bilder = json.loads(LISTE.read_text(encoding="utf-8"))["bilder"]
    ergebnis = {bereich: [] for bereich in BEREICHE}
    for eintrag in sorted(bilder, key=lambda e: e["datei"]):
        if not (PROJEKT / "Bilder-webp" / eintrag["datei"]).is_file():
            raise SystemExit(f"Datei fehlt: {eintrag['datei']}. Nichts geschrieben.")
        ergebnis[eintrag["bereich"]].append({
            "name": Path(eintrag["datei"]).stem,
            "datei": "../../Bilder-webp/" + eintrag["datei"],
            "weihnachten": eintrag["weihnachten"],
            "mitte": eintrag["mitte"],
            "stellen": eintrag["stellen"],
            # Helligkeitsraster: Zeichenkette mit 1 Zeichen je Feld (36 Stufen), siehe bauplan/BILDER.md
            "helligkeit": {k: eintrag["helligkeit"][k] for k in ("spalten", "zeilen", "werte")},
        })
    leer = [bereich for bereich, liste in ergebnis.items() if not liste]
    if leer:
        raise SystemExit(f"Keine Bilder für: {', '.join(leer)}. Nichts geschrieben.")
    zeilen = ",\n".join(
        f'"{bereich}": [\n' + ",\n".join(json.dumps(b, ensure_ascii=False) for b in liste) + "\n]"
        for bereich, liste in ergebnis.items()
    )
    text = (
        "/* Automatisch erzeugt von bilder_erzeugen.py aus Bilder-webp/bilderliste.json - nicht von Hand ändern.\n"
        "   mitte und stellen in Prozent von Breite und Höhe; helligkeit = Raster der Leuchtdichte, Y = (stufe / 35) ** 2.2. */\n"
        "window.WOCHEND_BILDER = {\n" + zeilen + "\n};\n"
    )
    (ORDNER / "bilder.js").write_text(text, encoding="utf-8", newline="\n")
    print(", ".join(f"{bereich}: {len(liste)}" for bereich, liste in ergebnis.items()))


if __name__ == "__main__":
    main()
