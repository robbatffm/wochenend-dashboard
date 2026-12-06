"""Wandelt die Originalbilder in WebP um und schreibt die Bilderliste mit Mittelpunkt und Bildstellen.

Aufruf im Projektordner:
    python werkzeuge/bilder_umwandeln.py          alle Bilder
    python werkzeuge/bilder_umwandeln.py --test   nur 15 Testbilder (4 Beispielbilder + je Ordner 1 weiteres)

Was das Programm tut (Auftrag: bauplan/BILDER.md):
- liest Bilder-Original/ (nur lesen, nie ändern) und legt in Bilder-webp/ dieselbe Ordnerstruktur an,
- WebP in Originalgröße, Qualität 82, Verfahren 6, Farbprofil übernommen,
- überspringt Bilder, deren WebP-Datei existiert und deren Original unverändert ist (Prüfsumme SHA-256),
- sucht je Bild einen Mittelpunkt und bis zu 8 Bildstellen mit viel Detail (ohne Zufall),
- misst je Bild ein grobes Helligkeitsraster (48 x 20 Felder), damit das Dashboard weiß, ob Linien
  über einer Bildstelle weiß oder schwarz sein müssen (Version siehe HELLIGKEIT_VERSION),
- schreibt Bilder-webp/bilderliste.json und die Prüfseite werkzeuge/pruefseite_bilder.html (nicht im Repo),
- löscht nie etwas: Fehlt ein Original, wird sein Eintrag nur markiert.
"""
import argparse
import hashlib
import json
import os
import re
import sys
import time
from datetime import datetime
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

PROJEKT = Path(__file__).resolve().parents[1]
ORIGINALE = PROJEKT / "Bilder-Original"
ZIEL = PROJEKT / "Bilder-webp"
LISTE = ZIEL / "bilderliste.json"
PRUEFSEITE = PROJEKT / "werkzeuge" / "pruefseite_bilder.html"
HANDWERTE = PROJEKT / "entwuerfe" / "d-farbwelten" / "bilder.js"  # Werte von Hand, nur zum Vergleich

QUALITAET = 82  # Entscheidung 05.12.2026
METHODE = 6
# Wird erhöht, wenn sich das Analyseverfahren ändert: dann rechnet ein Lauf die Bildstellen neu,
# ohne die WebP-Dateien neu umzuwandeln. Werte mit "von_hand": true bleiben immer unverändert.
ANALYSE_VERSION = 2
# Wie ANALYSE_VERSION, aber für das Helligkeitsraster. Gilt auch bei "von_hand": true, denn es betrifft
# nur die Anzeige, nicht die Wahl der Bildstellen. Ein Lauf misst es nach, ohne WebP neu zu schreiben.
HELLIGKEIT_VERSION = 1
HELLIGKEIT_SPALTEN = 48
HELLIGKEIT_ZEILEN = 20
HELLIGKEIT_ZEICHEN = "0123456789abcdefghijklmnopqrstuvwxyz"  # 36 Stufen
HELLIGKEIT_GAMMA = 2.2   # gespeichert wird (mittlere Leuchtdichte) ** (1 / 2.2), Rückrechnung: (stufe / 35) ** 2.2

ENDUNGEN = {".png", ".jpg", ".jpeg"}
BEREICHE = {"Musik": "musik", "Buehne": "buehne", "Feste": "feste", "Ausstellung": "ausstellungen"}
WEIHNACHTSORDNER = "Weihnachtsmaerkte"

BEISPIELBILDER = [
    "Musik/Klassische-Konzerte/Musik_Klassische-Konzerte_01.png",
    "Buehne/Theater/Buehne_Theater_01.png",
    "Feste/Weihnachtsmaerkte/Feste_Weihnachtsmaerkte_01.png",
    "Ausstellung/Ausstellung_01.png",
]

# Analyse (Einzelheiten in analysieren())
VERKLEINERUNG = 8         # Analyse auf 1/8 der Größe
FENSTER_BREITE = 0.15     # Anteil der Bildbreite, ungefähr ein Ausschnitt im Dashboard
FENSTER_HOEHE = 0.45      # Anteil der Bildhöhe
MAX_STELLEN = 8
MIN_STELLEN = 6           # weniger wird gemeldet
MAX_UEBERDECKUNG = 0.25   # zwei Fenster dürfen sich höchstens zu einem Viertel überdecken (Version 2; vorher 0.5)
MIN_GUETE = 0.3           # brauchbar: mindestens 30 % der Güte des besten Fensters ...
MIN_ABZUG = 0.5           # ... und nicht überwiegend zu dunkel, zu hell oder einfarbig


# ---------- Hilfsfunktionen ----------

def pruefsumme(pfad):
    h = hashlib.sha256()
    with open(pfad, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return "sha256:" + h.hexdigest()


def fenster_mittel(a, h, w):
    """Mittelwert von a in jedem Fenster h x w (alle Lagen, über ein Summenbild)."""
    s = np.zeros((a.shape[0] + 1, a.shape[1] + 1), np.float64)
    s[1:, 1:] = a.cumsum(0).cumsum(1)
    return (s[h:, w:] - s[:-h, w:] - s[h:, :-w] + s[:-h, :-w]) / (h * w)


def oertliche_streuung(g, r):
    """Helligkeitsstreuung in der Umgebung (2r+1)² jedes Bildpunkts."""
    p = np.pad(g, r, mode="edge")
    m = fenster_mittel(p, 2 * r + 1, 2 * r + 1)
    m2 = fenster_mittel(p * p, 2 * r + 1, 2 * r + 1)
    return np.sqrt(np.maximum(m2 - m * m, 0))


def rampe(x, von, bis):
    """0 bei 'von', 1 bei 'bis', linear dazwischen (auch fallend möglich)."""
    return np.clip((x - von) / (bis - von), 0, 1)


def analysieren(rgb):
    """Liefert (mitte, stellen) als ganze Prozent [x, y]. Ohne Zufall: gleiches Bild, gleiches Ergebnis."""
    klein = rgb.convert("L").reduce(VERKLEINERUNG)
    g = np.asarray(klein, np.float64) / 255.0
    H, W = g.shape

    # Detailmaß je Bildpunkt: Kantenstärke + örtliche Streuung, je auf das Bild bezogen (99. Perzentil = 1)
    gy, gx = np.gradient(g)
    kante = np.hypot(gx, gy)
    streu = oertliche_streuung(g, 3)
    detail = (0.5 * kante / max(np.percentile(kante, 99), 1e-6)
              + 0.5 * streu / max(np.percentile(streu, 99), 1e-6))
    detail = np.clip(detail, 0, 1)

    # Fenster über das Bild schieben
    fh = max(1, round(FENSTER_HOEHE * H))
    fw = max(1, round(FENSTER_BREITE * W))
    md = fenster_mittel(detail, fh, fw)
    mb = fenster_mittel(g, fh, fw)
    sb = np.sqrt(np.maximum(fenster_mittel(g * g, fh, fw) - mb * mb, 0))
    # Abzug für fast schwarze, fast weiße oder fast einfarbige Fenster
    abzug = rampe(mb, 0.05, 0.20) * rampe(mb, 0.97, 0.85) * rampe(sb, 0.02, 0.08)
    guete = md * abzug

    # Beste Lagen mit Mindestabstand auswählen (stabile Sortierung: gleiches Ergebnis bei jedem Lauf)
    reihenfolge = np.argsort(-guete, axis=None, kind="stable")
    bestwert = guete.max()
    gewaehlt = []
    for idx in reihenfolge:
        y, x = divmod(int(idx), guete.shape[1])
        if guete[y, x] < MIN_GUETE * bestwert or bestwert <= 0:
            break  # ab hier ist nichts mehr brauchbar
        if abzug[y, x] < MIN_ABZUG:
            continue
        frei = True
        for (yy, xx) in gewaehlt:
            ueber = max(0, fw - abs(x - xx)) * max(0, fh - abs(y - yy)) / (fw * fh)
            if ueber > MAX_UEBERDECKUNG:
                frei = False
                break
        if frei:
            gewaehlt.append((y, x))
            if len(gewaehlt) == MAX_STELLEN:
                break
    stellen = [[round((x + fw / 2) / W * 100), round((y + fh / 2) / H * 100)] for (y, x) in gewaehlt]

    # Mittelpunkt: Schwerpunkt des Details (ohne fast schwarze/weiße Bildpunkte), begrenzt
    gewicht = detail * rampe(g, 0.03, 0.12) * rampe(g, 0.98, 0.90)
    summe = gewicht.sum()
    if summe > 0:
        mx = (gewicht.sum(0) * (np.arange(W) + 0.5)).sum() / summe / W * 100
        my = (gewicht.sum(1) * (np.arange(H) + 0.5)).sum() / summe / H * 100
    else:
        mx, my = 50, 50
    mitte = [int(round(min(80, max(20, mx)))), int(round(min(70, max(30, my))))]
    return mitte, stellen


def helligkeitsraster(rgb):
    """Mittlere Leuchtdichte (WCAG, 0 = schwarz, 1 = weiß) je Feld eines 48 x 20 Rasters.

    Ergebnis: Eintrag für die Bilderliste mit einer Zeichenkette (Zeile für Zeile, 1 Zeichen je Feld,
    36 Stufen). Für Kontrastrechnungen im Browser: Y = (stufe / 35) ** 2.2.
    """
    a = np.asarray(rgb, np.float64) / 255.0
    linear = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    y = (0.2126 * linear[..., 0] + 0.7152 * linear[..., 1] + 0.0722 * linear[..., 2]).astype(np.float32)
    felder = Image.fromarray(y, mode="F").resize((HELLIGKEIT_SPALTEN, HELLIGKEIT_ZEILEN), Image.BOX)
    stufen = np.rint(np.clip(np.asarray(felder, np.float64), 0, 1) ** (1 / HELLIGKEIT_GAMMA) * 35).astype(int)
    return {
        "version": HELLIGKEIT_VERSION,
        "spalten": HELLIGKEIT_SPALTEN,
        "zeilen": HELLIGKEIT_ZEILEN,
        "werte": "".join(HELLIGKEIT_ZEICHEN[v] for v in stufen.reshape(-1)),
    }


def liste_laden():
    if LISTE.exists():
        with open(LISTE, encoding="utf-8") as f:
            daten = json.load(f)
        return {e["original"]: e for e in daten.get("bilder", [])}
    return {}


def liste_text(eintraege):
    daten = {
        "version": 1,
        "erzeugt": datetime.now().astimezone().isoformat(timespec="seconds"),
        "einstellungen": {"format": "webp", "qualitaet": QUALITAET, "methode": METHODE,
                          "analyse_version": ANALYSE_VERSION, "helligkeit_version": HELLIGKEIT_VERSION},
        "bilder": sorted(eintraege.values(), key=lambda e: e["datei"]),
    }
    text = json.dumps(daten, ensure_ascii=False, indent=2)
    # Zahlenpaare und Listen von Paaren auf eine Zeile ziehen (lesbarer, kleinere Unterschiede in Git)
    text = re.sub(r"\[\s+(-?\d+),\s+(-?\d+)\s+\]", r"[\1, \2]", text)
    text = re.sub(r"\[\s+((?:\[-?\d+, -?\d+\],\s+)*\[-?\d+, -?\d+\])\s+\]",
                  lambda m: "[" + re.sub(r"\],\s+\[", "], [", m.group(1)) + "]", text)
    return text + "\n"


def sicher_schreiben(pfad, text):
    """Erst unter Zwischennamen schreiben, dann umbenennen: kein halber Stand bei Abbruch."""
    tmp = pfad.with_name(pfad.name + ".tmp")
    tmp.write_text(text, encoding="utf-8", newline="\n")
    os.replace(tmp, pfad)


def handwerte_laden():
    """Mittelpunkt und Bildstellen von Hand aus Entwurf D (nur lesen). Fehlt die Datei: kein Vergleich."""
    try:
        text = HANDWERTE.read_text(encoding="utf-8")
        daten = json.loads(text[text.index("{", text.index("=")):text.rindex("}") + 1])
    except (OSError, ValueError):
        return {}
    werte = {}
    for b in daten.values():
        if not isinstance(b, dict):  # seit 05.12.: bilder.js ist aus der Bilderliste erzeugt, ohne Werte von Hand
            return {}
        orig = b["datei"].split("Bilder-Original/", 1)[-1]
        werte[orig] = {"mitte": b.get("mitte"), "stellen": b.get("stellen", [])}
    return werte


def originale_finden():
    return sorted(
        (p.relative_to(ORIGINALE).as_posix() for p in ORIGINALE.rglob("*")
         if p.is_file() and p.suffix.lower() in ENDUNGEN),
        key=str.lower)


def testauswahl(alle):
    """4 Beispielbilder + je Ordner das erste andere Bild."""
    auswahl = [b for b in BEISPIELBILDER if b in alle]
    gesehen = set()
    for rel in alle:
        ordner = rel.rsplit("/", 1)[0]
        if ordner not in gesehen and rel not in BEISPIELBILDER:
            gesehen.add(ordner)
            auswahl.append(rel)
    return sorted(auswahl, key=str.lower)


def kb(n):
    return f"{n / 1024:,.0f} kB".replace(",", ".")


def mb(n):
    return f"{n / 1024 / 1024:,.1f} MB".replace(",", "X").replace(".", ",").replace("X", ".")


# ---------- Hauptlauf ----------

def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    except AttributeError:
        pass
    parser = argparse.ArgumentParser(description="Originalbilder in WebP umwandeln und Bilderliste schreiben.")
    parser.add_argument("--test", action="store_true", help="nur 15 Testbilder")
    args = parser.parse_args()

    alle = originale_finden()
    auswahl = testauswahl(alle) if args.test else alle
    eintraege = liste_laden()
    umgewandelt, neu_analysiert, uebersprungen, fehler, meldungen = [], [], [], [], []
    ziele = {}
    start = time.time()
    print(f"{len(auswahl)} Bilder {'(Testmodus)' if args.test else ''}".strip(), flush=True)

    for nr, rel in enumerate(auswahl, 1):
        quelle = ORIGINALE / rel
        datei = rel.rsplit(".", 1)[0] + ".webp"
        ziel = ZIEL / datei
        tmp = ziel.with_name(ziel.name + ".tmp")
        vorher = f"{nr}/{len(auswahl)} {rel}"
        try:
            if datei.lower() in ziele:
                raise ValueError(f"gleicher Zielname wie {ziele[datei.lower()]}")
            ziele[datei.lower()] = rel
            teile = rel.split("/")
            if teile[0] not in BEREICHE:
                raise ValueError(f"unbekannter Ordner {teile[0]}")

            summe = pruefsumme(quelle)
            alt = eintraege.get(rel)
            unveraendert = alt is not None and alt.get("original_pruefsumme") == summe and ziel.exists()
            von_hand = bool(alt and alt.get("von_hand"))
            analyse_noetig = not von_hand and (not unveraendert or alt.get("analyse_version") != ANALYSE_VERSION)
            helligkeit_noetig = not unveraendert or (alt.get("helligkeit") or {}).get("version") != HELLIGKEIT_VERSION
            if unveraendert and not analyse_noetig and not helligkeit_noetig:
                uebersprungen.append(rel)
                print(f"{vorher}: übersprungen", flush=True)
                continue

            with Image.open(quelle) as bild:
                farbprofil = bild.info.get("icc_profile")
                rgb = ImageOps.exif_transpose(bild).convert("RGB")

            if not unveraendert:
                ziel.parent.mkdir(parents=True, exist_ok=True)
                zusatz = {"icc_profile": farbprofil} if farbprofil else {}
                rgb.save(tmp, "WEBP", quality=QUALITAET, method=METHODE, **zusatz)
                os.replace(tmp, ziel)
                if von_hand:
                    meldungen.append(f"{rel}: Original geändert, Werte von Hand beibehalten – bitte prüfen")

            if analyse_noetig:
                mitte, stellen = analysieren(rgb)
            else:
                mitte, stellen = alt["mitte"], alt["stellen"]
            helligkeit = helligkeitsraster(rgb) if helligkeit_noetig else alt["helligkeit"]

            eintrag = {
                "datei": datei,
                "original": rel,
                "bereich": BEREICHE[teile[0]],
                "unterordner": teile[1] if len(teile) > 2 else None,
                "weihnachten": len(teile) > 2 and teile[1] == WEIHNACHTSORDNER,
                "breite": rgb.width,
                "hoehe": rgb.height,
                "bytes": ziel.stat().st_size,
                "original_pruefsumme": summe,
                "mitte": mitte,
                "stellen": stellen,
                "helligkeit": helligkeit,
                "von_hand": von_hand,
                "analyse_version": ANALYSE_VERSION if analyse_noetig else (alt or {}).get("analyse_version"),
            }
            eintraege[rel] = eintrag
            sicher_schreiben(LISTE, liste_text(eintraege))  # nach jedem Bild sichern
            if unveraendert:
                neu_analysiert.append(rel)
                print(f"{vorher}: neu gemessen/analysiert, {len(stellen)} Stellen", flush=True)
            else:
                umgewandelt.append(rel)
                print(f"{vorher}: {kb(quelle.stat().st_size)} -> {kb(eintrag['bytes'])}, "
                      f"{len(stellen)} Stellen", flush=True)
        except Exception as e:  # ein fehlerhaftes Bild bricht den Lauf nicht ab
            fehler.append((rel, f"{type(e).__name__}: {e}"))
            print(f"{vorher}: FEHLER {type(e).__name__}: {e}", flush=True)
        finally:
            if tmp.exists():
                tmp.unlink()  # nur die eigene Zwischendatei

    # Einträge, deren Original fehlt: nur markieren, nichts löschen
    fehlend = []
    geaendert = False
    for rel, e in eintraege.items():
        if not (ORIGINALE / rel).exists():
            fehlend.append(rel)
            if not e.get("original_fehlt"):
                e["original_fehlt"] = True
                geaendert = True
        elif e.pop("original_fehlt", None) is not None:
            geaendert = True
    if geaendert:
        sicher_schreiben(LISTE, liste_text(eintraege))

    wenige = [e["original"] for e in eintraege.values() if len(e["stellen"]) < MIN_STELLEN]
    gesamt = sum(e["bytes"] for e in eintraege.values() if (ZIEL / e["datei"]).exists())
    pruefseite_schreiben(eintraege, fehler, fehlend, meldungen, gesamt)

    dauer = time.time() - start
    print()
    print("Zusammenfassung")
    print(f"  umgewandelt:     {len(umgewandelt)}")
    print(f"  neu analysiert:  {len(neu_analysiert)}")
    print(f"  übersprungen:    {len(uebersprungen)}")
    print(f"  Fehler:          {len(fehler)}")
    for rel, grund in fehler:
        print(f"    {rel}: {grund}")
    print(f"  Bilder in der Liste: {len(eintraege)}, WebP zusammen {mb(gesamt)} ({gesamt} Bytes)")
    if wenige:
        print(f"  weniger als {MIN_STELLEN} Bildstellen: {len(wenige)}")
        for rel in wenige:
            print(f"    {rel}: {len(eintraege[rel]['stellen'])}")
    if fehlend:
        print(f"  Original fehlt (Eintrag behalten): {len(fehlend)}")
        for rel in fehlend:
            print(f"    {rel}")
    for m in meldungen:
        print(f"  Hinweis: {m}")
    print(f"  Dauer: {dauer:.0f} s")
    print(f"  Prüfseite: {PRUEFSEITE.relative_to(PROJEKT).as_posix()}")


# ---------- Prüfseite ----------

def pruefseite_schreiben(eintraege, fehler, fehlend, meldungen, gesamt):
    hand = handwerte_laden()
    bilder = []
    for e in sorted(eintraege.values(), key=lambda e: e["datei"]):
        b = {k: e[k] for k in ("datei", "original", "bereich", "unterordner", "breite", "hoehe",
                               "bytes", "mitte", "stellen", "von_hand")}
        b["original_fehlt"] = bool(e.get("original_fehlt"))
        if e["original"] in hand:
            b["hand"] = hand[e["original"]]
        bilder.append(b)
    daten = {
        "erzeugt": datetime.now().astimezone().strftime("%d.%m.%Y %H:%M"),
        "gesamt": mb(gesamt),
        "fenster": [FENSTER_BREITE * 100, FENSTER_HOEHE * 100],
        "min_stellen": MIN_STELLEN,
        "fehler": [{"original": r, "grund": g} for r, g in fehler],
        "fehlend": fehlend,
        "meldungen": meldungen,
        "bilder": bilder,
    }
    eingebettet = json.dumps(daten, ensure_ascii=False).replace("</", "<\\/")
    sicher_schreiben(PRUEFSEITE, SEITE.replace("/*DATEN*/null", eingebettet))


SEITE = r"""<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Prüfseite Bildumwandlung</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 0 auto; padding: 1rem; max-width: 1400px; background: #f4f4f4; color: #111; }
  h1 { margin: 0 0 .3rem; } h2 { margin-top: 2.5rem; border-bottom: 2px solid #333; }
  h3 { margin: 1.5rem 0 .5rem; }
  .meta, .klein { color: #555; font-size: .9rem; }
  .warn { background: #fff3cd; border: 1px solid #e0c060; padding: .6rem 1rem; margin: 1rem 0; }
  .ok { background: #e3f3e3; border: 1px solid #8c8; padding: .6rem 1rem; margin: 1rem 0; }
  table { border-collapse: collapse; font-size: .9rem; background: #fff; }
  td, th { border: 1px solid #ccc; padding: .25rem .5rem; text-align: left; vertical-align: top; }
  nav a { margin-right: .8rem; }
  .bild { background: #fff; padding: .8rem; margin: 0 0 1rem; border: 1px solid #ddd; }
  .bild h4 { margin: 0 0 .4rem; font-size: 1rem; }
  .zeile { display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-start; }
  .gross { position: relative; width: 640px; max-width: 100%; aspect-ratio: 3168 / 1344; background: #ccc; flex: none; }
  .gross img { width: 100%; height: 100%; display: block; }
  .rahmen { position: absolute; border: 2px solid #ff0; outline: 1px solid #000; box-sizing: border-box; }
  .rahmen span { position: absolute; left: 0; top: 0; background: #ff0; color: #000; font: bold 11px/1 sans-serif; padding: 1px 3px; }
  .punkt { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #f0f; border: 2px solid #fff; box-sizing: border-box; }
  .hand { position: absolute; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; border: 2px dashed #0ff; box-sizing: border-box; }
  .hand.mitte { width: 20px; height: 20px; margin: -10px 0 0 -10px; border-style: solid; }
  .hand span { position: absolute; left: 12px; top: -4px; color: #0ff; font: bold 11px/1 sans-serif; text-shadow: 0 0 2px #000; }
  .kacheln { display: flex; gap: 4px; flex-wrap: wrap; }
  .kachel { width: 75px; height: 120px; background-color: #ccc; background-repeat: no-repeat; position: relative; }
  .kachel span { position: absolute; left: 2px; top: 2px; background: #ff0; font: bold 11px/1 sans-serif; padding: 1px 3px; }
  .kachel.hk span { background: #0ff; }
  .legende span { display: inline-block; margin-right: 1rem; }
</style>
</head>
<body>
<h1>Prüfseite Bildumwandlung</h1>
<p class="meta" id="meta"></p>
<p class="klein legende">
  <span><b style="color:#c0c">&#9679;</b> Mittelpunkt (automatisch)</span>
  <span><b style="background:#ff0">&nbsp;1&nbsp;</b> Bildstelle mit Analysefenster (automatisch)</span>
  <span><b style="color:#0aa">&#9675;</b> Werte von Hand (nur Beispielbilder)</span>
  <span>Kacheln: Ausschnitt wie im Dashboard (hochkant, 2,4-fach)</span>
</p>
<div id="hinweise"></div>
<div id="vergleich"></div>
<nav id="inhalt"></nav>
<div id="liste"></div>
<script>
var D = /*DATEN*/null;
function el(tag, attr, text) {
  var e = document.createElement(tag);
  for (var k in (attr || {})) e.setAttribute(k, attr[k]);
  if (text != null) e.textContent = text;
  return e;
}
function paare(a) { return (a || []).map(function (p) { return "[" + p[0] + ", " + p[1] + "]"; }).join(" "); }
var src = function (b) { return "../Bilder-webp/" + b.datei.split("/").map(encodeURIComponent).join("/"); };

document.getElementById("meta").textContent = "Erzeugt " + D.erzeugt + " · " + D.bilder.length +
  " Bilder · WebP zusammen " + D.gesamt;

// Auffälliges oben
var h = document.getElementById("hinweise"), wenige = D.bilder.filter(function (b) { return b.stellen.length < D.min_stellen; });
var probleme = [];
D.fehler.forEach(function (f) { probleme.push("Fehler: " + f.original + " – " + f.grund); });
wenige.forEach(function (b) { probleme.push("Nur " + b.stellen.length + " Bildstellen: " + b.original); });
D.fehlend.forEach(function (o) { probleme.push("Original fehlt (Eintrag behalten): " + o); });
D.meldungen.forEach(function (m) { probleme.push(m); });
var box = el("div", { "class": probleme.length ? "warn" : "ok" });
if (probleme.length) {
  box.appendChild(el("b", null, "Auffällig (" + probleme.length + ")"));
  var ul = el("ul"); probleme.forEach(function (p) { ul.appendChild(el("li", null, p)); }); box.appendChild(ul);
} else box.textContent = "Keine Fehler, alle Bilder mit mindestens " + D.min_stellen + " Bildstellen.";
h.appendChild(box);

// Vergleich mit den Werten von Hand
var mitHand = D.bilder.filter(function (b) { return b.hand; });
if (mitHand.length) {
  var v = document.getElementById("vergleich");
  v.appendChild(el("h2", null, "Vergleich mit den Werten von Hand"));
  var t = el("table"), kopf = el("tr");
  ["Bild", "", "Mittelpunkt", "Bildstellen"].forEach(function (s) { kopf.appendChild(el("th", null, s)); });
  t.appendChild(kopf);
  mitHand.forEach(function (b) {
    [["automatisch", b.mitte, b.stellen], ["von Hand", b.hand.mitte, b.hand.stellen]].forEach(function (z, i) {
      var tr = el("tr");
      if (!i) { var td = el("td", { rowspan: 2 }); var a = el("a", { href: "#" + b.datei }, b.original); td.appendChild(a); tr.appendChild(td); }
      tr.appendChild(el("td", null, z[0])); tr.appendChild(el("td", null, paare([z[1]])));
      tr.appendChild(el("td", null, z[2] && z[2].length ? paare(z[2]) : "–"));
      t.appendChild(tr);
    });
  });
  v.appendChild(t);
}

// Ausschnitt wie im Dashboard (entwuerfe/d-farbwelten/app.js): Kachel füllen, vergrößern, nicht über den Rand
function ausschnitt(kachel, b, stelle, k) {
  var bw = 75, bh = 120;
  var f = Math.max(bw / b.breite, bh / b.hoehe) * k;
  var gw = b.breite * f, gh = b.hoehe * f;
  var x = Math.min(0, Math.max(bw - gw, bw / 2 - gw * stelle[0] / 100));
  var y = Math.min(0, Math.max(bh - gh, bh / 2 - gh * stelle[1] / 100));
  kachel.style.backgroundSize = gw + "px " + gh + "px";
  kachel.style.backgroundPosition = x + "px " + y + "px";
}

// Liste nach Bereich und Unterordner
var liste = document.getElementById("liste"), inhalt = document.getElementById("inhalt"), gruppe = null;
D.bilder.forEach(function (b) {
  var name = b.datei.split("/").slice(0, -1).join(" / ");
  if (name !== gruppe) {
    gruppe = name;
    var anzahl = D.bilder.filter(function (x) { return x.datei.split("/").slice(0, -1).join(" / ") === name; }).length;
    liste.appendChild(el("h3", { id: "g-" + name }, name + " (" + anzahl + ")"));
    var a = el("a", { href: "#g-" + name }, name + " (" + anzahl + ")"); inhalt.appendChild(a);
  }
  var kasten = el("div", { "class": "bild", id: b.datei });
  kasten.appendChild(el("h4", null, b.datei.split("/").pop()));
  kasten.appendChild(el("div", { "class": "klein" }, Math.round(b.bytes / 1024) + " kB · " + b.breite + " × " + b.hoehe +
    " · Mittelpunkt " + paare([b.mitte]) + " · " + b.stellen.length + " Stellen: " + paare(b.stellen) +
    (b.von_hand ? " · von Hand" : "") + (b.original_fehlt ? " · ORIGINAL FEHLT" : "")));
  var zeile = el("div", { "class": "zeile" }), gross = el("div", { "class": "gross" });
  var img = el("img", { loading: "lazy", alt: "", src: src(b) });
  gross.appendChild(img);
  b.stellen.forEach(function (s, i) {
    var w = D.fenster[0], hh = D.fenster[1];
    var l = Math.min(100 - w, Math.max(0, s[0] - w / 2)), o = Math.min(100 - hh, Math.max(0, s[1] - hh / 2));
    var r = el("div", { "class": "rahmen", style: "left:" + l + "%;top:" + o + "%;width:" + w + "%;height:" + hh + "%" });
    r.appendChild(el("span", null, i + 1)); gross.appendChild(r);
  });
  if (b.hand) {
    var hm = el("div", { "class": "hand mitte", style: "left:" + b.hand.mitte[0] + "%;top:" + b.hand.mitte[1] + "%" });
    gross.appendChild(hm);
    (b.hand.stellen || []).forEach(function (s, i) {
      var p = el("div", { "class": "hand", style: "left:" + s[0] + "%;top:" + s[1] + "%" });
      p.appendChild(el("span", null, "H" + (i + 1))); gross.appendChild(p);
    });
  }
  gross.appendChild(el("div", { "class": "punkt", style: "left:" + b.mitte[0] + "%;top:" + b.mitte[1] + "%" }));
  zeile.appendChild(gross);
  var spalte = el("div"), kacheln = el("div", { "class": "kacheln" }), alle = [];
  b.stellen.forEach(function (s, i) {
    var k = el("div", { "class": "kachel" }); k.appendChild(el("span", null, i + 1));
    ausschnitt(k, b, s, 2.4); kacheln.appendChild(k); alle.push(k);
  });
  spalte.appendChild(kacheln);
  if (b.hand && b.hand.stellen && b.hand.stellen.length) {
    spalte.appendChild(el("div", { "class": "klein" }, "Von Hand:"));
    var hk = el("div", { "class": "kacheln" });
    b.hand.stellen.forEach(function (s, i) {
      var k = el("div", { "class": "kachel hk" }); k.appendChild(el("span", null, "H" + (i + 1)));
      ausschnitt(k, b, s, 2.4); hk.appendChild(k); alle.push(k);
    });
    spalte.appendChild(hk);
  }
  zeile.appendChild(spalte);
  kasten.appendChild(zeile);
  // Kacheln erst laden, wenn das große Bild geladen ist (spart Speicher, nutzt den Browser-Zwischenspeicher)
  img.addEventListener("load", function () {
    alle.forEach(function (k) { k.style.backgroundImage = "url('" + src(b) + "')"; });
  });
  liste.appendChild(kasten);
});
</script>
</body>
</html>
"""


if __name__ == "__main__":
    main()
