# DATENFORMAT – Aufbau der Ergebnisdaten

Stand: 05.12.2026 (höchstens 4 Tipps) · Format-Version 1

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
| `stand` | Text | Zeitpunkt des letzten **Recherche**-Laufs, z. B. `2026-12-04T02:41:00+01:00` („Stand vom …“); `null` nur, solange es noch keinen gab |
| `pause` | Objekt | `{ "aktiv": false, "bis": null }`; `aktiv: true` zeigt den Pausenhinweis. `bis` = Datum oder `null` |
| `hinweise` | Liste | allgemeine Hinweise `{ "art": "...", "text": "..." }`; bisher nur Art `kaes_liste_endet` |
| `wochenenden` | Liste | 1 Eintrag in Stufe 1, 3 in Stufe 2 |
| `eintraege` | Liste | alle Veranstaltungen aller Wochenenden |

## Je Wochenende

| Feld | Typ | Bedeutung |
|---|---|---|
| `id` | Datum | **Wochenend-Kennung = Datum des Freitags** |
| `von`, `bis` | Datum | Freitag und Sonntag |
| `stand` | Text | wann dieses Wochenende zuletzt recherchiert wurde |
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
| `draussen` | ja | `true` nur, wenn aus Ort oder Angaben klar ersichtlich |
| `tipp` | ja | `true` für die 3–4 Tipps, höchstens 4 (seit 05.12.2026; die früheren Testdaten haben noch 5) |
| `bild_url`, `bild_quelle` | nein | **reserviert, bis zur Entscheidung in Schritt 5 immer `null`** |

**Regeln:**

- Genau eines von `termine` und `zeitraum` ist vorhanden.
- **Ein Eintrag je Veranstaltung und Wochenende:** Wird dasselbe Stück am Wochenende mehrmals gespielt (am selben Ort), kommen alle Termine in `termine`. Es zählt einmal für die Obergrenze.
- **Wochentage werden nicht gespeichert.** Das Dashboard berechnet sie aus dem Datum.
- **Tipps sind keine Kopien:** Der Eintrag steht in seiner Rubrik und wird wegen `tipp: true` zusätzlich oben gezeigt.
- Jeder hr-Eintrag hat in `quellen` den Namen **`hr-Sinfonieorchester`** mit Link; das Dashboard zeigt die Quelle sichtbar an.
- Jeder Eintrag mit Angaben aus `museumsufer` hat in `quellen` den Namen **`Museumsufer Frankfurt`** mit Link; das Dashboard zeigt die Quelle bei jedem solchen Eintrag sichtbar als anklickbaren Link an (Entscheidung 29.11.2026).
- Keine Felder für Preise, „kostenlos“, Restkarten oder „letzter Tag“.

## Rubrik-Kennungen und Obergrenzen (je Wochenende)

| Kennung | Anzeige | Oberrubrik | Obergrenze |
|---|---|---|---|
| (`tipp: true`) | Tipps zum Wochenende | Tipps | 3–4 |
| `klassik` | Klassische Musik | Musik | 20 |
| `oper` | Oper | Musik | 10 |
| `konzerte` | Sonstige Konzerte | Musik | 10 |
| `theater` | Theater | Bühne | 20 |
| `kabarett` | Kabarett und Comedy | Bühne | 15 |
| `buehne_sonstiges` | Sonstiges | Bühne | 5 |
| `feste` | Feste, Märkte, Kulinarik | Sonstige Veranstaltungen | 10 |
| `ausstellungen` | Ausstellungen | Gerade laufen | keine |

Bei `ausstellungen` gibt es keine Obergrenze und nie „Auszug“. Sie sind nach `zeitraum.bis` sortiert (zuerst endende oben, `null` zuletzt); das Dashboard behält diese Reihenfolge bei.

## Anzeigeregeln, die das Dashboard selbst ableitet

- Liegt `bis` eines Wochenendes vor dem heutigen Datum: als „nicht aktuell“ kennzeichnen.
- Bei `vorschau_wochenenden` 1 nur das früheste nicht vergangene Wochenende zeigen. Dafür genügt es, dass der Lauf nur die gewünschten Wochenenden schreibt.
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
      "tipp": true,
      "bild_url": null,
      "bild_quelle": null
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
      "tipp": false,
      "bild_url": null,
      "bild_quelle": null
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

`Ergebnis`: `ok`, `unvollstaendig` oder `pausiert`. Unter „Hinweise“ stehen z. B. „Termin nicht bestätigt: …“ oder „Käs-Liste endet am …“.
