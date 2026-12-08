# BILDER – Umwandlung in WebP und Bilderliste

Stand: 05.12.2026 · Auftrag für eine eigene Sitzung. Grundlage: `LAYOUT.md` Abschnitte 7, 8, 12, 13 und die Besprechung am 05.12.2026.

## 1. Zweck und Arbeitsregeln

Ein **Python-Programm** soll alle Originalbilder **einmal** in WebP umwandeln, jedes Bild dabei **analysieren** und das Ergebnis in **einer Bilderliste** ablegen. Später liest das Auslosungsprogramm des Wochenlaufs diese Liste (eigene, spätere Aufgabe). Das Programm läuft selbstständig; Claude startet es und wertet das Ergebnis aus, muss aber nicht jedes Bild einzeln bearbeiten.

Für diese Sitzung gilt zusätzlich zu `CLAUDE.md`:

- Zu Beginn `bauplan/STATUS.md`, `bauplan/LAYOUT.md` und diese Datei lesen, dann einen kurzen Plan vorstellen und auf Freigabe warten.
- `Bilder-Original/` **nur lesen**, nie verändern, umbenennen oder löschen.
- Nicht verändern: `daten/`, die Entwürfe in `entwuerfe/`, die Palettendateien.
- Keine Pakete installieren, keine Downloads, keine Webseiten abrufen ohne Rückfrage. Vorhanden und ausreichend (geprüft 04./05.12.): Python 3.14.3, Pillow 12.1.1 mit WebP, numpy 2.4.2.
- Die WebP-Dateien erst committen, **nachdem der Projektinhaber die Prüfseite (Abschnitt 6) angesehen hat**. Kein `git push` ohne Rückfrage.
- Wenn etwas hier nicht umsetzbar oder widersprüchlich ist: nachfragen. Ergebnisse und Abweichungen in `STATUS.md` festhalten.

## 2. Ausgangslage

- `Bilder-Original/` (nur lokal, in `.gitignore`): **209 Bilder**, 207 PNG und 2 JPG, zusammen ca. 1,6 GB, **alle 3168 × 1344 px** (gemessen am 05.12.).
- Ordner: `Ausstellung/` (ohne Unterordner), `Buehne/{Boulevard-Theater, Comedy-Kabarett, Sonstige-Buehne, Theater}`, `Feste/{Marktfeste, Stadtfeste, Weihnachtsmaerkte}`, `Musik/{Klassische-Konzerte, Oper, Sonstige-Konzerte}`.
- Dateinamen: `Ordner_Unterordner_Nummer`, z. B. `Buehne_Theater_01.png`, `Ausstellung_01.png`.
- Die gewählte Umwandlung ist in `entwuerfe/d-farbwelten/webp_testkopien.py` erprobt (4 Beispielbilder, zusammen 2,8 MB statt 32 MB).
- Für diese 4 Bilder gibt es **Mittelpunkt und Bildstellen von Hand** in `entwuerfe/d-farbwelten/bilder.js` – als Vergleich für die automatische Analyse (Abschnitt 5).

## 3. Programm und Ordner

- Programm: **`werkzeuge/bilder_umwandeln.py`** (neuer Ordner `werkzeuge/`, kommt ins Repo). Kurze Erklärung oben in der Datei, Aufruf im Projektordner: `python werkzeuge/bilder_umwandeln.py`.
- Ziel: **`Bilder-webp/`** mit **derselben Ordnerstruktur** wie `Bilder-Original/`, gleicher Dateiname mit `.webp`. Dieser Ordner kommt **ins Repo** (nach der Prüfung).
- Bilderliste: **`Bilder-webp/bilderliste.json`** (kommt ins Repo).
- Prüfseite: `werkzeuge/pruefseite_bilder.html`, vom Programm erzeugt, **nicht ins Repo** (in `.gitignore` eintragen).
- Ein Testmodus für wenige Bilder, z. B. `--test` (die 4 Beispielbilder plus je Unterordner 1 weiteres Bild). Weitere Schalter nur, wenn nötig.

## 4. Umwandlung

- **Originalgröße 3168 × 1344**, keine Verkleinerung.
- **WebP, Qualität 82, Verfahren (`method`) 6**, wie in `webp_testkopien.py`: Bild nach RGB umwandeln, **Farbprofil (ICC) übernehmen**, sonst keine Metadaten.
- **Nur Neues oder Geändertes:** Ein Bild wird übersprungen, wenn die WebP-Datei existiert und das Original unverändert ist (Prüfsumme SHA-256 des Originals in der Liste vergleichen). Neue Bilder werden umgewandelt und in der Liste ergänzt.
- **Nichts automatisch löschen.** Fehlt ein Original, das in der Liste steht: Eintrag behalten, mit `"original_fehlt": true` markieren und am Ende melden.
- Ein fehlerhaftes Bild bricht den Lauf nicht ab; es wird am Ende mit Grund gemeldet.
- Am Ende eine Zusammenfassung: umgewandelt, übersprungen, Fehler, Größe aller WebP-Dateien zusammen.
- Laufzeit geschätzt (nicht gemessen) 10–30 Minuten für alle 209; den vollen Lauf im Hintergrund starten und Fortschritt ausgeben (z. B. „37/209“).

## 5. Analyse: Mittelpunkt und Bildstellen

Ziel: Ausschnitte, auf denen **etwas zu sehen ist** (Menschen, Instrumente, Lichter, Gegenstände) – keine leere Wand, kein einfarbiger Himmel, kein fast schwarzer Bereich. Nicht perfekt ist in Ordnung (Projektinhaber, 04.12.). Das Ergebnis muss **gleich bleiben**, wenn man dasselbe Bild noch einmal analysiert (kein Zufall).

**Welche Ausschnitte das Dashboard zeigt** (Entwurf D, `app.js`): Die Kachel wird zuerst ganz mit dem Bild gefüllt, dann **2- bis 2,8-fach vergrößert**. Bildkacheln sind am Handy quadratisch, sonst hochkant (5 : 8). Ein Ausschnitt deckt damit etwa **10–21 % der Bildbreite** und **36–50 % der Bildhöhe** ab. Die Bildstelle ist der **Mittelpunkt** dieses Ausschnitts; das Dashboard schiebt ihn am Rand selbst nach innen.

**Vorgehen (Vorschlag, darf verbessert werden):**

1. Für die Analyse eine verkleinerte Graustufen-Kopie verwenden (z. B. 1/8 der Größe).
2. Je Bildpunkt ein **Detailmaß** bilden, z. B. aus Kantenstärke und örtlicher Helligkeitsstreuung.
3. Ein Fenster von etwa **15 % Breite × 45 % Höhe** über das Bild schieben und je Lage den Mittelwert des Detailmaßes bilden. Fenster abwerten, die überwiegend sehr hell, sehr dunkel oder fast einfarbig sind.
4. **8 Bildstellen** auswählen: die besten Fensterlagen, aber mit **Mindestabstand** (Fenster sollen sich höchstens etwa zur Hälfte überdecken), damit die Kacheln Verschiedenes zeigen. **Umgesetzt (05.12.):** höchstens ein Viertel Überdeckung (Analyseversion 2); bei der Hälfte zeigten benachbarte Stellen im Testlauf oft fast dasselbe. Findet sich weniger Brauchbares, sind 6 genug; weniger als 6 im Ergebnis melden.
5. **Mittelpunkt** (für das große Schwarz-Weiß-Bild, vor allem den schmalen Handy-Ausschnitt): Schwerpunkt des Detailmaßes über das ganze Bild, waagerecht auf 20–80 %, senkrecht auf 30–70 % begrenzt.
6. Alle Werte als **ganze Prozent** `[x, y]` von Breite und Höhe (0 = links/oben).
7. Auch für die Ausstellungsbilder Bildstellen berechnen (dort zurzeit keine Bildkacheln, aber so ist die Liste vollständig).

**Vergleich:** Für die 4 Beispielbilder die automatischen Werte neben die Werte von Hand aus `bilder.js` stellen (auf der Prüfseite und als kurze Zahlenübersicht). Sie müssen nicht übereinstimmen; es geht um Plausibilität.

## 6. Prüfseite

Das Programm erzeugt `werkzeuge/pruefseite_bilder.html`, eine **einzige HTML-Datei mit eingebetteten Daten** (der Browser kann bei Doppelklick keine JSON-Datei nachladen).

- Gruppiert nach Ordner und Unterordner; je Bild: Dateiname, das Bild klein in Farbe mit **eingezeichnetem Mittelpunkt** und **nummerierten Rahmen der Ausschnitte**, daneben die **8 Ausschnitte als kleine Kacheln** (so ähnlich wie im Dashboard).
- Bilder mit `loading="lazy"` einbinden (zusammen ca. 150 MB).
- Bilder mit weniger als 6 Bildstellen oder Fehlern oben auflisten.
- Bei den 4 Beispielbildern zusätzlich die Werte von Hand anzeigen.

Der Projektinhaber sieht die Seite einmal durch. Wünscht er bei einzelnen Bildern andere Werte, trägt Claude sie in die Liste ein und setzt dort `"von_hand": true` (Abschnitt 7).

## 7. Bilderliste `Bilder-webp/bilderliste.json`

UTF-8, eingerückt, nach Pfad sortiert. Vorschlag (Feldnamen dürfen begründet abweichen, dann hier nachtragen):

```json
{
  "version": 1,
  "erzeugt": "2026-12-05T18:00:00+01:00",
  "einstellungen": { "format": "webp", "qualitaet": 82, "methode": 6 },
  "bilder": [
    {
      "datei": "Musik/Oper/Musik_Oper_01.webp",
      "original": "Musik/Oper/Musik_Oper_01.png",
      "bereich": "musik",
      "unterordner": "Oper",
      "weihnachten": false,
      "breite": 3168,
      "hoehe": 1344,
      "bytes": 512345,
      "original_pruefsumme": "sha256:…",
      "mitte": [48, 45],
      "stellen": [[46, 29], [55, 42], [37, 33], [25, 72], [18, 57], [53, 65], [90, 75], [80, 12]],
      "von_hand": false
    }
  ]
}
```

- `datei` und `original`: relativ zu `Bilder-webp/` bzw. `Bilder-Original/`.
- `bereich`: dieselben Kennungen wie in `LAYOUT.md` Abschnitt 12 – Ordner `Musik` → `musik`, `Buehne` → `buehne`, `Feste` → `feste`, `Ausstellung` → `ausstellungen`.
- `unterordner`: Name des Unterordners, bei `Ausstellung` `null`.
- `weihnachten`: `true` für den Unterordner `Weihnachtsmaerkte` (im Bereich Feste von November bis Januar ausschließlich diese, sonst nie; `LAYOUT.md` Abschnitt 12).
- `von_hand: true`: Mittelpunkt und Bildstellen wurden von Hand gesetzt; ein späterer Lauf **überschreibt sie nie**, auch wenn sich das Original ändert (dann nur melden).
  Stand 06.12.2026: 172 Bilder tragen `von_hand: true`, weil Claude dort Bildstellen mit knapp angeschnittenen Köpfen von Hand verschoben hat (Sichtprüfung aller 209 Bilder, Einzelheiten in `STATUS.md`). Ihr Mittelpunkt ist weiter der automatisch gemessene.
- `analyse_version` (je Bild und in `einstellungen`, ergänzt am 05.12.): Version des Analyseverfahrens. Ist sie kleiner als die des Programms, berechnet ein Lauf Mittelpunkt und Bildstellen neu, ohne die WebP-Datei neu umzuwandeln (außer bei `von_hand: true`).
- `helligkeit` (je Bild, ergänzt am 06.12.2026, Version 1): grobes Raster der **Leuchtdichte** (WCAG, 0 = schwarz, 1 = weiß), damit das Dashboard weiß, ob Linien über einer Bildstelle weiß oder schwarz sein müssen (Knopf „nach oben“ über den feststehenden Bildern, `LAYOUT.md` Abschnitt 4). Aufbau: `{"version": 1, "spalten": 48, "zeilen": 20, "werte": "<960 Zeichen>"}`. `werte` gibt Zeile für Zeile ein Zeichen je Feld an (`0`–`9`, `a`–`z` = 36 Stufen); Rückrechnung: `Y = (Stufe / 35) ** 2.2`, mit Stufe = Position des Zeichens in `0123456789abcdefghijklmnopqrstuvwxyz`. Das Feld ist der Mittelwert der Leuchtdichte im Feld. Gemessen am Original (nur lesen); gilt auch bei `von_hand: true`. In `einstellungen` steht `helligkeit_version`; ist sie kleiner als die des Programms, misst ein Lauf nach, ohne WebP neu umzuwandeln.
- Keine Angaben über Verwendung oder Checklisten in dieser Datei; die führt später das Auslosungsprogramm getrennt.

## 8. Ablauf in der Sitzung

1. Plan vorstellen, Freigabe abwarten.
2. Programm schreiben; `.gitignore` um die Prüfseite ergänzen (vorher sichern).
3. **Testlauf** mit `--test`, Prüfseite im Browser der App ansehen (Vorschau-Server oder `file://`), Vergleich mit den Werten von Hand. Ergebnis dem Projektinhaber zeigen; bei Bedarf das Analyseverfahren anpassen.
4. Nach Zustimmung: **voller Lauf** über alle 209 Bilder im Hintergrund.
5. Zusammenfassung melden (Anzahl, Fehler, Gesamtgröße), Prüfseite zur Durchsicht übergeben.
6. Nach der Durchsicht: `STATUS.md` aktualisieren, Commit vorschlagen (`werkzeuge/bilder_umwandeln.py`, `Bilder-webp/`, `.gitignore`, `bauplan/STATUS.md`; Dateien gezielt angeben). Push nur nach Rückfrage; bei ca. 150 MB dauert er eine Weile.
7. Ein zweiter Aufruf des Programms ohne Änderungen muss **alles überspringen** – das als Gegenprobe zeigen.

## 9. Größe auf GitHub

Hochgerechnet ca. 150 MB (aus nur 4 Bildern). Für GitHub und GitHub Pages zulässig (einzelne Dateien weit unter 100 MB). Jedes spätere neue oder geänderte Bild vergrößert die Versionsgeschichte dauerhaft. Die tatsächliche Größe nach dem vollen Lauf in `STATUS.md` eintragen.

## 10. Nicht Teil dieser Aufgabe

- Auslosungsprogramm, Checklisten und `daten/gestaltung.js` (`LAYOUT.md` Abschnitt 12).
- Umstellung von Entwurf D auf `Bilder-webp/` und die Bilderliste – höchstens am Ende als Vorschlag nennen.
- Kleinere Handy-Fassung der Bilder (erst, wenn die Ladezeit stört).
- Die alten Testkopien in `entwuerfe/d-farbwelten/test-webp/` (nicht löschen; ob sie weg können, entscheidet der Projektinhaber).
