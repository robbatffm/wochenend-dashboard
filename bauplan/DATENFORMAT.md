# DATENFORMAT – Aufbau der Ergebnisdaten

Stand: 16.12.2026 (Obergrenze `buehne_sonstiges` 10) · 08.12.2026 (Bildfelder entfallen; neue Dateien `daten/gestaltung.js` und `daten/auslosung.json`; Feld `palette` in `steuerung.json`) · 05.12.2026 (höchstens 4 Tipps) · Format-Version 1 · 11.12.2026: `stand` gilt auch für den Ergänzungslauf; Anzeige „Stand vom …“ und „nicht aktuell“ neu

## Datei `daten/wochenende.js`

Die Datei ist JavaScript, damit das Dashboard auch lokal per Doppelklick läuft. Sie enthält **genau eine Zuweisung**; der Teil hinter `=` ist gültiges JSON (doppelte Anführungszeichen, keine Kommentare, keine Kommas am Ende), danach ein Semikolon.

```js
window.WOCHENEND_DATEN = { ... };
```

Zeichenkodierung UTF-8. Datum immer `JJJJ-MM-TT`, Uhrzeit `HH:MM` (24 Stunden), Zeitzone Europe/Berlin. Texte sind reiner Text ohne HTML.

## Oberste Ebene

| Feld | Typ | Bedeutung |
|---|---|---|
| `version` | Zahl | `1` |
| `stand` | Text | Zeitpunkt des letzten **Laufs** (Hauptlauf oder Ergänzungslauf, `RECHERCHE.md`), z. B. `2026-12-16T02:41:00+01:00` („Stand vom …“); `null` nur, solange es noch keinen gab |
| `pause` | Objekt | `{ "aktiv": false, "bis": null }`; `aktiv: true` zeigt den Pausenhinweis. `bis` = Datum oder `null` |
| `hinweise` | Liste | allgemeine Hinweise `{ "art": "...", "text": "..." }`; bisher nur Art `kaes_liste_endet` |
| `wochenenden` | Liste | 1 Eintrag in Stufe 1, 3 in Stufe 2 |
| `eintraege` | Liste | alle Veranstaltungen aller Wochenenden |

## Je Wochenende

| Feld | Typ | Bedeutung |
|---|---|---|
| `id` | Datum | **Wochenend-Kennung = Datum des Freitags** |
| `von`, `bis` | Datum | Freitag und Sonntag |
| `stand` | Text | wann dieses Wochenende zuletzt recherchiert oder ergänzt wurde |
| `vollstaendig` | wahr/falsch | `false`, solange der Lauf noch schreibt oder abgebrochen ist |
| `auszug` | Liste | Rubrik-Kennungen, bei denen es mehr Treffer als die Obergrenze gab |
| `quellen_fehler` | Liste | `{ "id", "name", "grund" }`; `grund`: `nicht_erreichbar`, `unvollstaendig` (nur teilweise lesbar) oder `ausgelassen` (Bedingung nicht erfüllt) |
| `offene_rubriken` | Liste | Rubriken, die noch nicht bearbeitet wurden (bei Abbruch); sonst leer |

## Je Eintrag

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `id` | ja | eindeutig: `<wochenende>-<quellen-id>-<kurzname>` |
| `wochenende` | ja | Kennung (Freitagsdatum) |
| `rubrik` | ja | Kennung, siehe unten |
| `titel` | ja | Name der Veranstaltung |
| `termine` | entweder … | Liste `{ "datum", "uhrzeit" }`, nur Tage dieses Wochenendes; `uhrzeit` darf `null` sein |
| `zeitraum` | … oder | `{ "von", "bis" }` für Mehrtägiges und Laufendes; `von` oder `bis` darf `null` sein (`bis` gesetzt → „läuft bis …“) |
| `ort` | ja | Spielstätte oder Ort in Frankfurt |
| `link` | ja | Adresse mit `https://` oder `http://`; Veranstalter bevorzugt |
| `beschreibung` | ja | eigene Worte, höchstens 160 Zeichen; `""`, wenn nichts Belegtes bekannt ist |
| `quellen` | ja, mind. 1 | Liste `{ "id", "name", "link" }`; `id` aus `QUELLEN.md`, bei Festen `feste` |
| `draussen` | ja | `true` nur, wenn aus Ort oder Angaben klar ersichtlich. Das Dashboard zeigt es nicht an (`LAYOUT.md` Abschnitt 5); das Feld bleibt für später (Entscheidung 08.12.2026) |
| `tipp` | ja | `true` für die 3–4 Tipps, höchstens 4 (seit 05.12.2026; die früheren Testdaten haben noch 5) |

**Regeln:**

- Genau eines von `termine` und `zeitraum` ist vorhanden.
- **Ein Eintrag je Veranstaltung und Wochenende:** Wird dasselbe Stück am Wochenende mehrmals gespielt (am selben Ort), kommen alle Termine in `termine`. Es zählt einmal für die Obergrenze.
- **Wochentage werden nicht gespeichert.** Das Dashboard berechnet sie aus dem Datum.
- **Tipps sind keine Kopien:** Der Eintrag steht in seiner Rubrik und wird wegen `tipp: true` zusätzlich oben gezeigt.
- Jeder hr-Eintrag hat in `quellen` den Namen **`hr-Sinfonieorchester`** mit Link; das Dashboard zeigt die Quelle sichtbar an.
- Jeder Eintrag mit Angaben aus `museumsufer` hat in `quellen` den Namen **`Museumsufer Frankfurt`** mit Link; das Dashboard zeigt die Quelle bei jedem solchen Eintrag sichtbar als anklickbaren Link an (Entscheidung 29.11.2026).
- Keine Felder für Preise, „kostenlos“, Restkarten oder „letzter Tag“.
- **Keine Bildfelder** (Entscheidung 08.12.2026): Die früher reservierten Felder `bild_url` und `bild_quelle` entfallen, weil keine Bilder der Veranstalter verwendet werden (01.12.). Ältere Testdaten enthalten sie noch mit `null`; das Dashboard beachtet sie nicht.

## Rubrik-Kennungen und Obergrenzen (je Wochenende)

| Kennung | Anzeige | Oberrubrik | Obergrenze |
|---|---|---|---|
| (`tipp: true`) | Tipps zum Wochenende | Tipps | 3–4 |
| `klassik` | Klassische Musik | Musik | 20 |
| `oper` | Oper | Musik | 10 |
| `konzerte` | Sonstige Konzerte | Musik | 10 |
| `theater` | Theater | Bühne | 20 |
| `kabarett` | Kabarett und Comedy | Bühne | 15 |
| `buehne_sonstiges` | Sonstiges | Bühne | 10 (bis 16.12.2026: 5; erhöht, weil die Rubrik Unklares von Volksbühne, Neuem Theater, Stalburg, Gallus und Alter Oper aufnimmt; in der Testphase beobachten) |
| `feste` | Feste, Märkte, Kulinarik | Sonstige Veranstaltungen | 10 |
| `ausstellungen` | Ausstellungen | Gerade laufen | keine |

Bei `ausstellungen` gibt es keine Obergrenze und nie „Auszug“. Sie sind nach `zeitraum.bis` sortiert (zuerst endende oben, `null` zuletzt); das Dashboard behält diese Reihenfolge bei.

## Anzeigeregeln, die das Dashboard selbst ableitet

- **„Stand vom …“** mit Wochentag: „Stand vom Mi 16.12.2026, 02:41 Uhr“ aus `stand`. Nach dem Hauptlauf steht dort der Mittwoch, nach dem Ergänzungslauf der Freitag (Projektinhaber, 11.12.2026).
- **Nicht aktuell:** Liegt `bis` des gezeigten Wochenendes vor dem heutigen Datum (also montags und dienstags nach einem Wochenende), steht im Kopf: „Nicht aktuell – nächste Aktualisierung geplant für Mi 16.12.“ (Projektinhaber, 11.12.2026). Genannt wird der **nächste Mittwoch oder Freitag nach dem heutigen Tag**; montags und dienstags ist das der Mittwoch. Ist die Seite mittwochs oder donnerstags noch nicht aktuell (Hauptlauf ausgefallen), nennt sie den Freitag, weil der Ergänzungslauf dann einen vollständigen Lauf macht (Ergänzung von Claude, nicht ausdrücklich bestätigt).
- Bei `vorschau_wochenenden` 1 nur das früheste nicht vergangene Wochenende zeigen. Dafür genügt es, dass der Lauf nur die gewünschten Wochenenden schreibt. Die Live-Version (08.12.2026) zeigt immer das früheste Wochenende, dessen Sonntag noch nicht vorbei ist (Datum des Geräts); sind alle vorbei, das letzte mit dem Hinweis „nicht aktuell“.
- `vollstaendig: false` oder `offene_rubriken` nicht leer: Hinweis „Recherche unvollständig“.

## Erfundenes Beispiel

Alle Namen, Daten und Adressen sind **frei erfunden**.

```js
window.WOCHENEND_DATEN = {
  "version": 1,
  "stand": "2030-05-03T02:40:00+02:00",
  "pause": { "aktiv": false, "bis": null },
  "hinweise": [
    { "art": "kaes_liste_endet", "text": "Die gespeicherte Käs-Liste endet am 24.05.2030. Neues Programmheft einlesen." }
  ],
  "wochenenden": [
    {
      "id": "2030-05-03",
      "von": "2030-05-03",
      "bis": "2030-05-05",
      "stand": "2030-05-03T02:40:00+02:00",
      "vollstaendig": true,
      "auszug": ["theater"],
      "quellen_fehler": [
        { "id": "beispielquelle", "name": "Beispielquelle", "grund": "nicht_erreichbar" }
      ],
      "offene_rubriken": []
    }
  ],
  "eintraege": [
    {
      "id": "2030-05-03-beispielquelle-erfundenes-quartett",
      "wochenende": "2030-05-03",
      "rubrik": "klassik",
      "titel": "Erfundenes Quartett",
      "termine": [ { "datum": "2030-05-04", "uhrzeit": "20:00" } ],
      "ort": "Beispielsaal",
      "link": "https://example.org/quartett",
      "beschreibung": "Kammermusikabend mit Streichquartett.",
      "quellen": [ { "id": "beispielquelle", "name": "Beispielquelle", "link": "https://example.org/" } ],
      "draussen": false,
      "tipp": true
    },
    {
      "id": "2030-05-03-beispielquelle-erfundene-schau",
      "wochenende": "2030-05-03",
      "rubrik": "ausstellungen",
      "titel": "Erfundene Schau",
      "zeitraum": { "von": null, "bis": "2030-06-30" },
      "ort": "Beispielmuseum",
      "link": "https://example.org/schau",
      "beschreibung": "",
      "quellen": [ { "id": "beispielquelle", "name": "Beispielquelle", "link": "https://example.org/" } ],
      "draussen": false,
      "tipp": false
    }
  ]
};
```

## Datei `daten/feste_termine.json`

Bestätigte Festtermine, damit sie nicht jede Woche neu gesucht werden. Reines JSON, UTF-8. Anlegen, sobald es einen bestätigten Termin gibt.

| Feld | Bedeutung |
|---|---|
| `version` | `1` |
| `termine` | Liste, ein Eintrag je Fest und Jahr |
| `termine[].fest`, `.jahr` | Name wie in `FESTE.md` (bei Namensvarianten der dortige), Jahr |
| `termine[].von`, `.bis` | erster und letzter Tag; `bis` = `null`, wenn kein Ende belegt ist |
| `termine[].zeiten` | Liste `{ "datum", "uhrzeit" }` mit belegten Beginnzeiten, sonst `[]` |
| `termine[].ort` | belegter Ort, sonst `"Frankfurt am Main"` |
| `termine[].beleg` | `{ "name", "art", "link" }`; `art`: `stadt`, `veranstalter`, `stadtteilverein`, `regionalpresse` |
| `termine[].geprueft_am` | Datum der Bestätigung |

Gespeicherte Termine zeigen spätere Absagen oder Änderungen nicht.

## Datei `daten/protokoll.md`

Eine Tabellenzeile je Lauf, neue Zeilen unten anhängen:

```
| Lauf (Datum, Uhrzeit) | Ergebnis | Wochenende(n) | klassik | oper | konzerte | theater | kabarett | buehne_sonstiges | feste | ausstellungen | Quellenfehler | Hinweise |
```

`Ergebnis`: `ok`, `unvollstaendig` oder `pausiert`. Beim Ergänzungslauf steht in der ersten Spalte zusätzlich „(Ergänzungslauf)“, und die Rubrikspalten zählen nur neu aufgenommene Einträge (`RECHERCHE.md` Abschnitt 11). Unter „Hinweise“ stehen z. B. „Termin nicht bestätigt: …“ oder „Käs-Liste endet am …“.

## Feld `palette` in `steuerung.json`

Seit 08.12.2026: Dateiname der gültigen Palettendatei in `bauplan/`, zurzeit `"COLOR_PALETTES_WADA_EXTENDED.md"` (`LAYOUT.md` Abschnitt 10). Nur das Auslosungsprogramm liest das Feld. Möglich sind Palettendateien mit 6 oder 4 Farben je Farbwelt. Ein Wechsel gilt ab der nächsten Auslosung; die Liste der Farbwelten beginnt dann von vorn.

## Datei `daten/gestaltung.js`

Ergebnis der wöchentlichen Auslosung (`LAYOUT.md` Abschnitt 12), geschrieben nur von `werkzeuge/auslosung.py`, **nie von Hand**. JavaScript mit genau einer Zuweisung, der Teil hinter `=` ist gültiges JSON (wie `wochenende.js`).

| Feld | Bedeutung |
|---|---|
| `version` | `1` |
| `wochenende` | Wochenend-Kennung, für die gelost wurde |
| `gelost_am` | Zeitpunkt der Auslosung |
| `palette_datei` | verwendete Palettendatei |
| `bereiche` | je Bereich `tipps`, `musik`, `buehne`, `feste`, `ausstellungen` ein Objekt (unten) |

Je Bereich:

| Feld | Bedeutung |
|---|---|
| `welt`, `name` | Kennung und Name der Farbwelt (`name` bei der 108er-Datei leer) |
| `farben` | alle Farben der Welt, unverändert aus der Palettendatei (für die Wahl der Schriftfarbe) |
| `hintergrund` | Bereichshintergrund: bei 6 Farben Farbe 6, bei 4 Farben eine zufällig gezogene |
| `kacheln` | Kachelfarben: bei 6 Farben Farben 1–5, bei 4 Farben die übrigen 3 |
| `bild` | nur bei `musik`, `buehne`, `feste`, `ausstellungen`: `datei` (Pfad ab Hauptordner, z. B. `Bilder-webp/Musik/Oper/Musik_Oper_13.webp`), `name`, `mitte`, `stellen`, `helligkeit` (unverändert aus `Bilder-webp/bilderliste.json`, Aufbau in `BILDER.md` Abschnitt 7) |

Kachelfarben je Kachel, Plätze der Bildkacheln und Zuordnung der Bildstellen stehen **nicht** in der Datei; die rechnet der Browser mit dem Startwert = Wochenend-Kennung.

## Datei `daten/auslosung.json`

Abhakliste und Verlauf der Auslosung, reines JSON, UTF-8, geschrieben nur von `werkzeuge/auslosung.py`. Geht sie verloren, beginnen die Listen von vorn; sonst passiert nichts.

| Feld | Bedeutung |
|---|---|
| `version` | `1` |
| `palette` | Palettendatei, zu der `welten_verwendet` gehört |
| `welten_verwendet` | Kennungen der Farbwelten, die in der laufenden Runde schon gezogen wurden |
| `bilder_verwendet` | je Bereich die Bilddateien (Pfad ab `Bilder-webp/`), die in der laufenden Runde schon gezogen wurden |
| `verlauf` | ein Eintrag je Wochenende, nach Kennung sortiert: `wochenende`, `gelost_am`, `palette`, `welten` (je Bereich), `hintergrund` (je Bereich), `bilder` (je Bildbereich) |

Der Verlauf sorgt dafür, dass ein zweiter Aufruf für dasselbe Wochenende dasselbe Ergebnis liefert und nichts zusätzlich abhakt.
