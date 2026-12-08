"""Wöchentliche Auslosung von Farbwelten und Bildern (bauplan/LAYOUT.md Abschnitt 12).

Aufruf im Projektordner:  python werkzeuge/auslosung.py
Schalter:
  --wochenende JJJJ-MM-TT   Wochenend-Kennung (Freitag); ohne Angabe das früheste
                            Wochenende aus daten/wochenende.js
  --projekt PFAD            anderer Projektordner (nur für Tests mit einer Kopie)

Liest:     steuerung.json (Feld "palette"), bauplan/<Palettendatei>,
           Bilder-webp/bilderliste.json, daten/wochenende.js
Schreibt:  daten/auslosung.json  (Abhakliste und Verlauf, bauplan/DATENFORMAT.md)
           daten/gestaltung.js   (Ergebnis für das Dashboard, bauplan/DATENFORMAT.md)

Je Wochenende wird nur einmal gelost. Ein zweiter Aufruf für dasselbe Wochenende
schreibt dasselbe Ergebnis noch einmal und hakt nichts zusätzlich ab.
Nur Python-Standardbibliothek, keine Webabrufe.
"""
import argparse
import datetime
import json
import os
import random
import re
import sys
from pathlib import Path

BEREICHE = ["tipps", "musik", "buehne", "feste", "ausstellungen"]
BILD_BEREICHE = ["musik", "buehne", "feste", "ausstellungen"]
WEIHNACHTSMONATE = {11, 12, 1}  # Weihnachtszeit: Freitag des Wochenendes in diesen Monaten
HELLIGKEIT_FELDER = ("spalten", "zeilen", "werte")


class Abbruch(Exception):
    """Fehler, bei dem nichts geschrieben wird."""


# ---------- Lesen ----------

def palette_lesen(pfad):
    """Farbwelten aus einer Palettendatei: Tabellenzeilen mit 4 oder 6 HEX-Farben."""
    welten = []
    for zeile in pfad.read_text(encoding="utf-8").splitlines():
        if not zeile.startswith("|"):
            continue
        farben = [f.upper() for f in re.findall(r"#[0-9A-Fa-f]{6}", zeile)]
        if len(farben) < 4:
            continue
        zellen = [z.strip() for z in zeile.strip().strip("|").split("|")]
        # Die 4-Farben-Datei hat keine Namensspalte
        name = "" if zellen[1].startswith(("#", "`")) else zellen[1]
        welten.append({"id": zellen[0], "name": name, "farben": farben})
    anzahlen = {len(w["farben"]) for w in welten}
    if not welten or len(anzahlen) != 1 or anzahlen.pop() not in (4, 6):
        raise Abbruch(f"{pfad.name}: keine einheitliche Tabelle mit 4 oder 6 Farben je Welt gefunden.")
    if len({w["id"] for w in welten}) != len(welten):
        raise Abbruch(f"{pfad.name}: Kennungen der Farbwelten nicht eindeutig.")
    if len(welten) < len(BEREICHE):
        raise Abbruch(f"{pfad.name}: nur {len(welten)} Farbwelten, nötig sind {len(BEREICHE)}.")
    return welten


def js_daten_lesen(pfad, variable):
    """Liest eine Datei der Form 'window.NAME = {JSON};'."""
    text = pfad.read_text(encoding="utf-8").strip()
    anfang = f"window.{variable} ="
    if not text.startswith(anfang):
        raise Abbruch(f"{pfad.name}: beginnt nicht mit '{anfang}'.")
    return json.loads(text[len(anfang):].strip().rstrip(";"))


def wochenende_bestimmen(projekt, vorgabe):
    if vorgabe:
        kennung = vorgabe
    else:
        pfad = projekt / "daten" / "wochenende.js"
        if not pfad.is_file():
            raise Abbruch("daten/wochenende.js fehlt und kein --wochenende angegeben.")
        try:
            daten = js_daten_lesen(pfad, "WOCHENEND_DATEN")
            kennungen = [w["id"] for w in daten.get("wochenenden", [])]
        except (ValueError, KeyError, TypeError) as fehler:
            raise Abbruch(f"daten/wochenende.js nicht lesbar: {fehler}")
        if not kennungen:
            raise Abbruch("daten/wochenende.js enthält kein Wochenende.")
        # Bei mehreren Wochenenden (Stufe 2) gilt das früheste, das kommende
        kennung = min(kennungen)
    try:
        tag = datetime.date.fromisoformat(kennung)
    except (TypeError, ValueError):
        raise Abbruch(f"Wochenend-Kennung '{kennung}' ist kein Datum JJJJ-MM-TT.")
    if tag.weekday() != 4:
        raise Abbruch(f"Wochenend-Kennung {kennung} ist kein Freitag.")
    return kennung, tag


# ---------- Auslosen ----------

def welten_ziehen(welten, zustand, vorwoche, rng):
    """5 unbenutzte Farbwelten. Reichen sie nicht: Liste zurücksetzen und dabei die
    Welten der Vorwoche möglichst meiden (sonst könnten sie direkt wiederkommen)."""
    alle = [w["id"] for w in welten]
    verwendet = [k for k in zustand["welten_verwendet"] if k in alle]
    frei = [k for k in alle if k not in verwendet]
    zurueckgesetzt = False
    if len(frei) < len(BEREICHE):
        verwendet, zurueckgesetzt = [], True
        frei = [k for k in alle if k not in vorwoche]
        if len(frei) < len(BEREICHE):
            frei = alle
    gezogen = rng.sample(frei, len(BEREICHE))
    zustand["welten_verwendet"] = verwendet + gezogen
    return dict(zip(BEREICHE, gezogen)), zurueckgesetzt


def bild_ziehen(bereich, bilder, zustand, vorwoche_bild, monat, rng):
    """1 unbenutztes Bild des Ordners. Weihnachtszeit (Freitag im November bis Januar): Hat der
    Ordner Weihnachtsmarktbilder, kommen nur diese in Frage; sonst nie. Weihnachtsbilder und
    übrige Bilder haben je eine eigene Runde: zurückgesetzt wird nur die gerade erlaubte Gruppe."""
    ordner = [b for b in bilder if b["bereich"] == bereich]
    weihnachtszeit = monat in WEIHNACHTSMONATE and any(b["weihnachten"] for b in ordner)
    erlaubt = [b["datei"] for b in ordner if b["weihnachten"] == weihnachtszeit]
    if not erlaubt:
        raise Abbruch(f"Keine verwendbaren Bilder für den Bereich {bereich}.")
    verwendet = zustand["bilder_verwendet"].setdefault(bereich, [])
    frei = [d for d in erlaubt if d not in verwendet]
    zurueckgesetzt = False
    if not frei:
        # Nur die erlaubte Gruppe zurücksetzen; das Bild der Vorwoche möglichst meiden
        verwendet[:] = [d for d in verwendet if d not in erlaubt]
        zurueckgesetzt = True
        frei = [d for d in erlaubt if d != vorwoche_bild] or erlaubt
    datei = rng.choice(frei)
    verwendet.append(datei)
    return datei, zurueckgesetzt


def rollen(welt, rng, hintergrund=None):
    """6 Farben: Signalfarbe 6 = Hintergrund, 1-5 = Kacheln. 4 Farben: eine zufällig Hintergrund
    (schon gelost: als hintergrund übergeben), die übrigen 3 = Kacheln."""
    farben = welt["farben"]
    if len(farben) == 6:
        return farben[5], farben[:5]
    hintergrund = hintergrund or rng.choice(farben)
    return hintergrund, [f for f in farben if f != hintergrund]


# ---------- Schreiben ----------

def schreiben(pfad, text):
    """Erst in eine Zwischendatei, dann ersetzen: Nie bleibt eine halbe Datei zurück."""
    zwischen = pfad.with_name(pfad.name + ".neu")
    zwischen.write_text(text, encoding="utf-8", newline="\n")
    os.replace(zwischen, pfad)


def gestaltung_text(eintrag, welten_nach_id, bilder_nach_datei):
    bereiche = {}
    for bereich in BEREICHE:
        welt = welten_nach_id[eintrag["welten"][bereich]]
        hintergrund = eintrag["hintergrund"][bereich]
        bereiche[bereich] = {
            "welt": welt["id"],
            "name": welt["name"],
            "farben": welt["farben"],
            "hintergrund": hintergrund,
            "kacheln": rollen(welt, None, hintergrund)[1],
        }
        if bereich in eintrag["bilder"]:
            b = bilder_nach_datei[eintrag["bilder"][bereich]]
            bereiche[bereich]["bild"] = {
                "datei": "Bilder-webp/" + b["datei"],
                "name": Path(b["datei"]).stem,
                "mitte": b["mitte"],
                "stellen": b["stellen"],
                "helligkeit": {k: b["helligkeit"][k] for k in HELLIGKEIT_FELDER},
            }
    gestaltung = {
        "version": 1,
        "wochenende": eintrag["wochenende"],
        "gelost_am": eintrag["gelost_am"],
        "palette_datei": eintrag["palette"],
        "bereiche": bereiche,
    }
    return ("/* Automatisch erzeugt von werkzeuge/auslosung.py - nicht von Hand ändern.\n"
            "   Aufbau: bauplan/DATENFORMAT.md, Abschnitt \"Datei daten/gestaltung.js\". */\n"
            "window.WOCHEND_GESTALTUNG = " + json.dumps(gestaltung, ensure_ascii=False, indent=2) + ";\n")


# ---------- Ablauf ----------

def auslosen(projekt, vorgabe):
    steuerung = json.loads((projekt / "steuerung.json").read_text(encoding="utf-8"))
    palette_datei = steuerung.get("palette")
    if not palette_datei or "/" in palette_datei or "\\" in palette_datei:
        raise Abbruch("steuerung.json: Feld 'palette' fehlt oder ist kein Dateiname in bauplan/.")
    palette_pfad = projekt / "bauplan" / palette_datei
    if not palette_pfad.is_file():
        raise Abbruch(f"Palettendatei bauplan/{palette_datei} fehlt.")
    welten = palette_lesen(palette_pfad)
    welten_nach_id = {w["id"]: w for w in welten}

    liste = json.loads((projekt / "Bilder-webp" / "bilderliste.json").read_text(encoding="utf-8"))
    bilder, fehlend = [], []
    for b in liste["bilder"]:
        if not (projekt / "Bilder-webp" / b["datei"]).is_file():
            fehlend.append(b["datei"])
        else:
            bilder.append(b)
    bilder_nach_datei = {b["datei"]: b for b in bilder}

    kennung, freitag = wochenende_bestimmen(projekt, vorgabe)

    zustand_pfad = projekt / "daten" / "auslosung.json"
    if zustand_pfad.is_file():
        zustand = json.loads(zustand_pfad.read_text(encoding="utf-8"))
    else:
        zustand = {"version": 1, "palette": palette_datei, "welten_verwendet": [],
                   "bilder_verwendet": {}, "verlauf": []}
    meldungen = []
    if zustand.get("palette") != palette_datei:
        # Andere Palettendatei: deren Welten sind alle noch frei
        meldungen.append(f"Palette gewechselt ({zustand.get('palette')} -> {palette_datei}): Liste der Farbwelten zurückgesetzt.")
        zustand["palette"] = palette_datei
        zustand["welten_verwendet"] = []

    verlauf = zustand["verlauf"]
    alt = next((e for e in verlauf if e["wochenende"] == kennung), None)
    frueher = [e for e in verlauf if e["wochenende"] < kennung]
    vorwoche = max(frueher, key=lambda e: e["wochenende"]) if frueher else None

    rng = random.Random(f"{kennung}:{palette_datei}")
    neu_gelost = []

    if alt and alt["palette"] == palette_datei and all(k in welten_nach_id for k in alt["welten"].values()):
        eintrag = alt
        status = "schon gelost, Ergebnis übernommen"
    else:
        if alt:
            verlauf.remove(alt)
        vorwelten = set(vorwoche["welten"].values()) if vorwoche and vorwoche["palette"] == palette_datei else set()
        gezogen, zurueck = welten_ziehen(welten, zustand, vorwelten, rng)
        if zurueck:
            meldungen.append("Alle Farbwelten waren verwendet: Liste zurückgesetzt.")
        eintrag = {
            "wochenende": kennung,
            "gelost_am": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
            "palette": palette_datei,
            "welten": gezogen,
            "hintergrund": {bereich: rollen(welten_nach_id[gezogen[bereich]], rng)[0] for bereich in BEREICHE},
            "bilder": {},
        }
        verlauf.append(eintrag)
        neu_gelost.append("Farbwelten")
        status = "neu gelost"

    # Bilder: fehlt eines (neu gelost oder Datei inzwischen entfernt), nur dieses ziehen
    for bereich in BILD_BEREICHE:
        if eintrag["bilder"].get(bereich) in bilder_nach_datei:
            continue
        vorbild = vorwoche["bilder"].get(bereich) if vorwoche else None
        datei, zurueck = bild_ziehen(bereich, bilder, zustand, vorbild, freitag.month, rng)
        eintrag["bilder"][bereich] = datei
        neu_gelost.append(f"Bild {bereich}")
        if zurueck:
            meldungen.append(f"Alle Bilder im Bereich {bereich} waren verwendet: Liste zurückgesetzt.")

    verlauf.sort(key=lambda e: e["wochenende"])
    text = gestaltung_text(eintrag, welten_nach_id, bilder_nach_datei)
    if neu_gelost:
        schreiben(zustand_pfad, json.dumps(zustand, ensure_ascii=False, indent=2) + "\n")
    schreiben(projekt / "daten" / "gestaltung.js", text)

    print(f"Wochenende {kennung}: {status}" + (f" ({', '.join(neu_gelost)})" if neu_gelost and alt else ""))
    print("Farbwelten: " + ", ".join(f"{b} {eintrag['welten'][b]}" for b in BEREICHE))
    print("Bilder: " + ", ".join(f"{b} {Path(eintrag['bilder'][b]).stem}" for b in BILD_BEREICHE))
    for m in meldungen:
        print(m)
    if fehlend:
        print(f"Hinweis: {len(fehlend)} Bild(er) der Bilderliste fehlen als Datei und wurden nicht verwendet: "
              + ", ".join(fehlend[:5]) + (" ..." if len(fehlend) > 5 else ""))


def main():
    # Umlaute auch dann richtig ausgeben, wenn Windows die Ausgabe weiterleitet (sonst cp1252)
    for strom in (sys.stdout, sys.stderr):
        strom.reconfigure(encoding="utf-8")
    teile = argparse.ArgumentParser(description="Wöchentliche Auslosung von Farbwelten und Bildern.")
    teile.add_argument("--wochenende", help="Wochenend-Kennung JJJJ-MM-TT (Freitag)")
    teile.add_argument("--projekt", default=str(Path(__file__).resolve().parents[1]),
                       help="Projektordner (Standard: Ordner über werkzeuge/)")
    argumente = teile.parse_args()
    try:
        auslosen(Path(argumente.projekt), argumente.wochenende)
    except (Abbruch, OSError, ValueError, KeyError) as fehler:
        print(f"Auslosung abgebrochen, nichts geschrieben: {fehler}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
