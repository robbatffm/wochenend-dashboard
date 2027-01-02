# STATUS – Wochenend-Dashboard Frankfurt

Stand: 02.01.2027

Aufbau: oben der aktuelle Überblick (Stand, letzter und nächster Schritt, offene Fragen), darunter alle Entscheidungen, danach der Verlauf (neueste Einträge zuerst). Der Verlauf beschreibt den Stand am jeweiligen Tag; wo er dem Überblick widerspricht, gilt der Überblick.

## Aktueller Stand

**Das Dashboard ist online (08.12.2026): https://robbatffm.github.io/wochenend-dashboard/** – Live-Version nach Entwurf D „Farbwelten“, auf dem iPhone geprüft. Sie zeigt die Testrecherche für den 11.–13.12. (Stand 3.12., am 9.12. um zwei Alte-Oper-Konzerte ergänzt) mit der ersten echten Auslosung; ab Mo 14.12. „nicht aktuell“, bis neue Daten kommen. **Seit 12.12. laufen zwei geplante Cloud-Aufgaben** (Schritt 7 erledigt): Hauptlauf jeden Mittwoch 02:30, Ergänzungslauf jeden Freitag 02:30, mit Commit und Push ohne Rückfrage; erster planmäßiger Hauptlauf am Mi 16.12. erfolgreich (02:31–02:36). Erster planmäßiger Ergänzungslauf am Fr 18.12. ebenfalls erfolgreich. Hauptlauf Mi 23.12. und Ergänzungslauf Fr 25.12. ebenfalls erfolgreich. Hauptlauf Mi 30.12. pünktlich, aber mit drei ausgefallenen Quellen (`hr`, `mousonturm`, `museumsufer`); die Seite zeigt den 1.–3.1.2027. Ergänzungslauf Fr 1.1. pünktlich, Nachholen von `hr` und `mousonturm` ohne Erfolg. Einrichtung: `EINRICHTUNG.md` Abschnitt 4.

| Schritt (Briefing Abschnitt 12) | Stand |
|---|---|
| 1–4 Repo, Prüfungen, Bauplan-Dateien, Testrecherche | erledigt |
| 5 Dashboard gestalten und auswählen | erledigt (08.12.) |
| 6 GitHub Pages einrichten | erledigt (08.12.) |
| 7 Geplante Aufgabe, `EINRICHTUNG.md` | erledigt (12.12.) |
| 8 Testphase (3–4 Läufe) | läuft: Hauptläufe 16.12., 23.12. und 30.12., Ergänzungsläufe 18.12., 25.12. und 1.1.2027 ausgewertet; als Nächstes Hauptlauf 6.1.2027 |
| 9 Entscheidung über Stufe 2 (3 Wochenenden) | offen |

**Festgelegt für das Layout** (Einzelheiten in `LAYOUT.md`):

- Schrift TeX Gyre Adventor; Farbpalette `COLOR_PALETTES_WADA_EXTENDED.md`; Icon „ffm / WE“ (Pink `#FF408C`, Schrift `#111314`).
- Eigene KI-Bilder: 209 WebP-Dateien in `Bilder-webp/` (Originalgröße, Stufe 82) mit `bilderliste.json` (Mittelpunkt, Bildstellen, Helligkeitsraster).
- 3–4 Tipps; Dreieck-Knöpfe zum Auf- und Zuklappen; Knopf „nach oben“; oberste Zeile „Am Wochenende in Frankfurt“.

**Was vorhanden ist:**

- **Live-Version** im Hauptordner: `index.html`, `css/`, `js/`, `schrift/`, `icons/` (`LAYOUT.md` Abschnitt 16). Lokal ansehen per Doppelklick auf `index.html` oder über den Vorschau-Server `live` (Port 8766, nur dieser Rechner).
- Entwurf D in `entwuerfe/d-farbwelten/`, mit gelbem Testband (Palette, Woche) und nachgestellter wöchentlicher Auslosung. Übersicht: `entwuerfe/index.html`; die Entwürfe A–C sind überholt, aber noch vorhanden.
- Programme: `werkzeuge/bilder_umwandeln.py`, **`werkzeuge/auslosung.py`** (wöchentliche Auslosung, seit 08.12.; erster echter Aufruf für den 11.–13.12.); im Entwurfsordner `paletten_erzeugen.py`, `bilder_erzeugen.py`, `icons_erzeugen.py`.
- Bauplan: `BRIEFING.md`, `STATUS.md`, `LAYOUT.md`, `BILDER.md`, `RECHERCHE.md`, `QUELLEN.md`, `FESTE.md`, `DATENFORMAT.md`, `KAES_PROGRAMM.md`, `PRUEFUNGEN.md`, drei Palettendateien. Wo neuere Dateien vom Briefing abweichen, gelten die neueren; das Briefing bleibt unverändert.
- Daten: `daten/wochenende.js` = Testrecherche 11.–13.12. (seit 08.12., Kopie von `wochenende_2026-12-11.js`); `daten/gestaltung.js` und `daten/auslosung.json` aus der ersten Auslosung. Weitere Testdaten: `wochenende_2026-11-27.js` (bis 08.12. die Datei `wochenende.js`), `wochenende_2026-12-04.js` (mit Nachlauf). Ein Klassik-Test für den 11.–13.12. liegt nur lokal in `_backup/`.
- Öffentliches Repo `robbatffm/wochenend-dashboard`; Git-Autor nur für dieses Projekt (`robbatffm`, noreply-Adresse). Push-Stand zeigt `git status -sb`.

**Bei Claude eingerichtet (12.12.):** Cloud-Umgebung „Wochenend-Dashboard“ (nur Quellen-Domains), Aufgaben „Hauptlauf“, „Ergaenzungslauf“ und „Probe“ (für Tests von Hand), GitHub-App für dieses Repo. Einzelheiten: `EINRICHTUNG.md` Abschnitt 4.

## Letzter abgeschlossener Schritt

**02.01.2027: Ergänzungslauf vom 1.1. ausgewertet**, drei Regeln (Verlauf 02.01.2027). Davor **30.12.2026: Hauptlauf vom 30.12. ausgewertet**, fünf Regeln, Ausstellungen von Hand ergänzt (Verlauf 30.12.). Davor **25.12.2026: Ergänzungslauf vom 25.12. ausgewertet**, Zusatz zum Nachlesen bei `hr` (Verlauf 25.12.). Davor **23.12.2026: Hauptlauf vom 23.12. ausgewertet**, Satz bei leeren Bereichen, drei Regeln (Verlauf 23.12.). Davor **22.12.2026: Ergänzungslauf vom 18.12. ausgewertet**, vier Regeln für die Feiertage (Verlauf 22.12.). Davor **16.12.2026: Hauptlauf vom 16.12. ausgewertet** (Schritt 8, erster planmäßiger Lauf); Regeln zur Einordnung ergänzt (Verlauf 16.12.). Davor **12.12.2026: Schritt 7 abgeschlossen** – GitHub-Verbindung und Cloud-Umgebung, zwei Proben, zwei Hauptläufe und ein Ergänzungslauf von Hand, Gegenprobe, Regeländerungen, beide Zeitpläne angelegt (Verlauf 12.12.). Davor (11.12.): zwei Laufarten beschlossen; Nachtest Alte Oper abgeschlossen (Messpunkte 9.12. und 11.12.). Davor: GitHub Pages (Schritt 6, 08.12.), Live-Version, Auslosungsprogramm, Layout (Schritt 5).

## Nächster Schritt

1. ~~Anzeige im Dashboard umstellen~~ erledigt 11.12.
2. ~~Schritt 7~~ erledigt 12.12.
3. **Schritt 8, Testphase:** Hauptlauf Mi 16.12. und Ergänzungslauf Fr 18.12. ausgewertet (Verlauf 16.12. und 22.12.). Hauptlauf Mi 23.12. ausgewertet (Verlauf 23.12.). Ergänzungslauf Fr 25.12. ausgewertet (Verlauf 25.12.). Hauptlauf Mi 30.12. ausgewertet (Verlauf 30.12.). Ergänzungslauf Fr 1.1.2027 ausgewertet (Verlauf 02.01.2027). Regeländerungen für den 6.1. bis Di 5.1. abends pushen. **Als Nächstes: Hauptlauf Mi 6.1.2027 auswerten** (8.–10.1.: `museumsufer` wieder lesbar?, `mousonturm` über die Ersatzadresse, `hr`, „Der Glöckner von Notre Dame“), danach Ergänzungslauf Fr 8.1. Ursprünglicher Auftrag: die ersten planmäßigen Läufe auswerten – Hauptlauf Mi 16.12. und Ergänzungslauf Fr 18.12. (Protokoll der Cloud-Sitzung, `daten/protokoll.md`, Seite auf dem Handy, Kontingent). Bewerten nach Briefing Abschnitt 12 Punkt 8; besonders: lief er pünktlich und ohne Rückfrage, Quellenfehler (Volksbühne, Wiederholungsregel), strukturierte Listen, hr, Alte-Oper-Abgleich am Freitag, Suchen nach Festen. Danach weitere Läufe (3–4 insgesamt), dann Entscheidung über Stufe 2 (Schritt 9).

Vor jedem Punkt Plan vorstellen und Freigabe abwarten.

**Für das Projekt, vorgeschlagene Reihenfolge** (von Claude, noch nicht freigegeben; vor jedem Punkt Plan vorstellen):

1. ~~Auslosungsprogramm~~ erledigt 08.12.
2. ~~Live-Version~~ erledigt 08.12. Ursprünglicher Plan: mit `css/` und `js/` aus Entwurf D: ohne gelbes Band, Testschalter und die nicht gewählten Paletten und Schriften; liest `daten/wochenende.js` und `daten/gestaltung.js`; wählt das früheste nicht vergangene Wochenende (der Entwurf nimmt einfach das erste); „nicht aktuell“ nach Datum; `noindex`; Quellenlink bei jedem Eintrag; Icons und Manifest übernehmen, `start_url`/`scope` prüfen; Startwert = Wochenend-Kennung; fehlt `gestaltung.js`, feste Ersatzfarben ohne Bilder. Entwurf D bleibt unverändert. Prüfung mit Kopien der Daten in einem Testordner. Vor Schritt 6 (beschlossen 08.12.): `wochenende_2026-12-11.js` als `daten/wochenende.js` übernehmen und die Auslosung dafür einmal aufrufen.
3. ~~GitHub Pages~~ erledigt 08.12.
4. ~~Geplante Aufgaben~~ erledigt 12.12.
5. **Testphase** (Schritt 8, als Nächstes), danach Entscheidung über Stufe 2 (Schritt 9).

## Offene Fragen und bekannte Probleme

**Vom Projektinhaber zu entscheiden:** zurzeit nichts. (Startzeitpunkt und Commit/Push ohne Rückfrage am 11.12. entschieden, Tabelle Entscheidungen.)

**Zu den zwei Läufen:**

- Der Ergänzungslauf prüft Ausverkauftes nur bei der Alten Oper; bei allen anderen Quellen bleibt der Stand vom Mittwoch.
- Auch freitags kann die Alte-Oper-Liste an vollen Wochenenden vor Sonntagabend enden (4.12.: bis So 18:30); das steht dann im Protokoll.
- Planmäßig gelaufen, ohne Rückfrage: drei Hauptläufe (16., 23., 30.12.) und drei Ergänzungsläufe (18., 25.12., 1.1.2027). Alte-Oper-Einordnung mit Detailseite einmal erprobt (18.12., Gattung aus dem Beschreibungstext gemeldet); ob diese Seiten Ausverkauftes kennzeichnen, ist offen. „Im Zweifel `buehne_sonstiges`“, Spielpause und Weihnachtsmarkt-Regel am 23.12. erprobt; Januar-Seiten, Wiederholungsregel und „keine Beschreibung aus alten Daten“ am 30.12. Unerprobt: Gastspiel-Regel, bekannte Stücke, „Liste endet vor dem Wochenende“, hr-Nachlesen, „Vorwoche behalten“ im Lauf, die drei Regeln vom 02.01.2027, Zusammenführen mit vorhandenen Einträgen. Am 1.1. erprobt: Sperren nicht nachholen, Systemuhr, Nachholen (Ablauf richtig, aber ohne Erfolg).
- `hr`: Januarseite aus der Cloud am 30.12. und 1.1. je dreimal HTTP 500, im Browser am 2.1. lesbar; Ursache offen, Klärung nötig vor dem Lauf vom 20.1. (Verlauf 02.01.2027).
- `museumsufer`: Abruf am 30.12. mit HTTP 403 abgelehnt, Grund unbekannt; am 6.1. beobachten. `mousonturm`: Monatsadressen 2027 fehlen, auch im Browser (Verlauf 30.12.).
- Volksbühne: im zweiten Testlauf zweimal HTTP 429, danach zweimal (12.12. abends, 16.12.) ohne Fehler; Seite öffnet sich auch im Browser oft langsam. Fällt sie öfter aus: kleinere Ansicht prüfen (Liste reicht bis Ende 2027; Prüfabrufe nur mit Freigabe).

**Layout und Technik:**

- Auf dem iPhone geprüft (08.12., alles in Ordnung); **Android nicht geprüft**, schwaches Netz nicht geprüft.
- Offen laut `LAYOUT.md` Abschnitt 15: Anzeige mehrerer Wochenenden.
- Auslosung: in der Cloud geprüft (12.12., Python 3.13, Rückgabewert 0). Mit 10 Weihnachtsmarktbildern wiederholen sich in jeder Weihnachtszeit (rund 13 Wochenenden) etwa 3 Bilder im Bereich Feste.
- Die Originalbilder (`Bilder-Original/`) und Word-Dateien liegen nicht auf GitHub und müssen separat gesichert werden.

**Recherche und Wochenlauf:**

- Museumsufer: Ob „sonstige Inhalte“ im Impressum auch die Ausstellungsangaben erfasst, ist rechtlich nicht geprüft. Restrisiko am 29.11. bewusst in Kauf genommen.
- Museumsufer: Zwei Enddaten weichen von den Angaben der Häuser ab (`QUELLEN.md`); welche stimmen, ist offen. Die Testdaten sind unverändert.
- Das Dashboard muss den Quellenlink bei `museumsufer`-Einträgen sichtbar anzeigen (`DATENFORMAT.md`); in den Entwürfen erfüllt.
- Die Käs: Hefte zeigen keine späteren Absagen oder Zusatztermine; `/aktuelles/` nannte am 27.11. nur Verschiebungen. Einzel-Links nicht bekannt. Impressum schränkt die Übernahme eigener Texte und Bilder ein. Einige Termine `unklar` oder „nur Übersicht“.
- `FESTE.md`: seit 15.12. Termine 2027 von der Festliste der Stadt (von Hand übernommen, jährlich im Dezember erneuern); übrige Zeiträume aus Vorwissen. Gespeicherte Festtermine zeigen spätere Absagen nicht.
- Feste: Die Suche liefert Titel, Adressen und eine gemeinsame Zusammenfassung; die Zuordnung zu einem Treffer gelingt oft nur über den Titel.
- Klassik: am ersten Testwochenende (27.–29.11., ohne die neuen Anbieter) nur 1 Eintrag; im Klassik-Test für den 11.–13.12. 4 Einträge. Ein einzelnes Adventswochenende sagt wenig über andere Wochen.
- `proarte`: Am 29.11. nannte die Liste bei einem Termin den Ort in der Programmzeile („in der Alten Oper“, beim ausverkauften Konzert am 12.12.). Die Regel (Ort nur über den Abgleich) ist unverändert; im Nachtest darauf achten.
- `drhochs`: „Song meets Scene“ ließ sich erst auf der Detailseite als Kurs erkennen (kostet eine Detailseite).
- `hr`: Regel mit `offset` eingebaut, Dauerhaftigkeit in der Testphase prüfen; an den Dezember-Wochenenden nur etwa ein Frankfurter Konzert. Bedingungen auf `hr.de` nicht geprüft.
- `hr`-Programmprüfung (seit 04.12., seit 12.12. mit `-w`): Nennt eine spätere Programmversion `claudebot` als eigenes Wort, auch in einem bloßen Hilfetext, wird `hr` ausgelassen und muss von Hand angesehen werden. Ab 2.1.345 gab es einen Zufallstreffer ohne `-w` (Verlauf 12.12.). In der Cloud ist die neue Prüfung noch nicht gelaufen.
- Die geänderten Regeln wurden am 03.12. erstmals in einem ganzen Lauf von Hand angewendet; in der Cloud bisher nur Proben (12.12.).
- Abrufe: In der Cloud gibt es den direkten Abruf (`WebFetch`). Bei einer reinen Faktenfrage lieferte er eine Zusammenfassung (Probe 12.12.); ob er auf ausdrückliche Anfrage wörtlich liefert, zeigt der volle Testlauf. Nur freigegebene Domains erreichbar: neue Quellen auch in der Cloud-Umgebung freigeben.
- Cloud-Commits haben als Autor „Claude“ (noreply-Adresse von Anthropic) statt `robbatffm` und enthalten einen Link zur Cloud-Sitzung (nur für den Kontoinhaber zu öffnen). Keine persönlichen Angaben.
- „Sonstige Konzerte“ hat ohne PRINZ nur noch eine eigene Quelle.
- Alte Oper: ohne Eventim keine Ergänzung; Abdeckung in Schritt 8 prüfen. Die Programmseite lädt weitere Termine erst beim Scrollen nach, der Weg dorthin ist per robots.txt gesperrt (Verlauf 25.12.). Mit Stufe 2 zu besprechen, bei Lücken früher: von Hand kopierte Terminliste (etwa monatlich) oder Anfrage bei der Alten Oper.
- Vor Schritt 7 die Hinweise zur Messung in `_backup/verbrauch.md` lesen.
- Das Repo ist öffentlich: Vor jedem Commit darauf achten, dass keine persönlichen Angaben oder Zugangsdaten enthalten sind. Die Pages-Voraussetzung wird in Schritt 6 überprüft.
- GitHub-Kommandozeilenwerkzeug `gh` ist nicht installiert; bisher nicht nötig.

## Entscheidungen

| Datum | Entscheidung | Begründung |
|---|---|---|
| 27.11.2026 | Schritt 1 zuerst nur lokal; GitHub mit eigener Freigabe | Nichts hochladen ohne Zustimmung |
| 27.11.2026 | Git-E-Mail = GitHub-noreply-Adresse, nur im Projekt, vor dem ersten Commit | Persönliche Adresse soll nicht in der Versionsgeschichte stehen |
| 27.11.2026 | Git-Autorenname = `robbatffm`, nur im Projekt | Klarname soll nicht in der Versionsgeschichte stehen |
| 27.11.2026 | Repo ist öffentlich | Nach Vorwissen Voraussetzung für kostenloses GitHub Pages; Mitlesen aller eingecheckten Dateien wird in Kauf genommen |
| 27.11.2026 | `git push` immer erst nach Rückfrage (weicht von Briefing Abschnitt 11 Regel 4 ab) | Eigene Grundregel für alle Projekte |
| 27.11.2026 | Weitere Dateien und Ordner erst anlegen, wenn sie Inhalt haben | Keine leeren Platzhalter |
| 27.11.2026 | hr wird genutzt, unter Bedingungen (User-Agent nicht `ClaudeBot`; Quellenangabe mit Link; nur Fakten, eigene Worte) | robots.txt sperrt `claudebot` und nimmt RAG/Grounding mit Quellenangabe vom Vorbehalt aus; User-Agent geprüft |
| 27.11.2026 | Alle Quellen: nur Titel, Datum, Uhrzeit, Ort, Link; Kurzbeschreibung in eigenen Worten | Kein kopierter Text; Dashboard sortiert nach Uhrzeit |
| 27.11.2026 | Reservix ist nicht nutzbar | Abruf mit HTTP 403 abgelehnt |
| 27.11.2026 | PRINZ gestrichen | Bedingungen schränken Veröffentlichung ein; war nur Ergänzung |
| 27.11.2026 | Eventim wird nicht verwendet | Nicht prüfbar (Zeitüberschreitung) |
| 27.11.2026 | Käs-Programmhefte nur temporär laden, nicht ins Repo | Repo ist öffentlich |
| 27.11.2026 | `FESTE.md`: Vorwissen plus Prüfung bei visitfrankfurt; Unbelegtes als „ungeprüft“ | Keine freie Websuche nötig |
| 27.11.2026 | Käs-Faktenliste mit beiden Heften vollständig in `bauplan/` | Teil des Backups; Cloud-Aufgabe muss sie lesen können. Folge: Liste ist öffentlich; Datenbankrechte nicht rechtlich geprüft |
| 27.11.2026 | Käs-Abgleich mit `/aktuelles/` bei jedem Lauf | Verschiebungen fehlen in den Heften |
| 27.11.2026 | Käs-Hinweis erst, wenn die gespeicherte Liste in weniger als 4 Wochen endet und kein Folgeheft eingelesen ist | Kein Fehlalarm, wenn das nächste Heft schon erfasst ist |
| 27.11.2026 | In Schritt 3 nach jeder Datei Status und lokaler Commit; Push erst am Ende nach Rückfrage | Nach Sitzungsabbruch an derselben Stelle weitermachen |
| 04.12.2026 | `hr`: Programmprüfung vor jedem Lauf statt Freigabe je Programmversion; Ergebnis ins Protokoll | `hr` soll nach Updates nicht ausfallen; die `robots.txt` des `hr` unterscheidet nur Namen, keine Versionen |
| 04.12.2026 | Layout nach dem Konzept des Projektinhabers; Einzelheiten in `bauplan/LAYOUT.md` | Jede Woche anderes Aussehen bei gleicher Struktur; Grundlage für die Entwurfs-Sitzung |
| 04.12.2026 | Layout-Entscheidungen gehen den Anweisungen der Palettendateien vor; Schrift notfalls fast Schwarz/Weiß | Palettendateien sind allgemein gehalten; Lesbarkeit hat Vorrang |
| 04.12.2026 | Palettendateien kommen ins Repo | Werden jetzt für das Layout gebraucht; Sonderstatus nicht mehr nötig |
| 04.12.2026 | Schrift: TeX Gyre Adventor | Kommt der gewünschten Century Gothic am nächsten; frei lizenziert |
| 05.12.2026 | Bilder als WebP in Originalgröße, Stufe 82; Ordner `Bilder-webp/` im Repo | Sichtvergleich: 2400 px war unschärfer |
| 05.12.2026 | 3–4 Tipps statt 3–5 | Am PC soll keine einzelne Kachel umbrechen |
| 05.12.2026 | Wochenauslosung mit Abhaklisten für Farbwelten und Bilder (im Entwurf nachgestellt) | Nichts wiederholt sich, bis alles an der Reihe war |
| 06.12.2026 | Knopf „nach oben“ mit Bereichsfarben, über Bildern nur Linien in Weiß oder Schwarz | Gut sichtbar ohne Farbfeld auf den Bildern |
| 08.12.2026 | Farbpalette des Dashboards: `COLOR_PALETTES_WADA_EXTENDED.md` | Wahl des Projektinhabers nach Ansehen der drei Dateien in Entwurf D |
| 08.12.2026 | Icon „ffm / WE“, `#FF408C` mit `#111314` | Edler als Neongelb/Blau, ausreichender Kontrast |
| 08.12.2026 | **Layout beschlossen: Entwurf D** | Projektinhaber nach Ausprobieren |
| 08.12.2026 | Palettendatei wird in `steuerung.json` eingestellt (Feld `palette`) | Eine Stelle, auch auf GitHub änderbar |
| 08.12.2026 | `bild_url`/`bild_quelle` entfallen; `draussen` bleibt in den Daten, wird nicht angezeigt | Keine Veranstalterbilder; `draussen` kostet nichts und bleibt für später |
| 08.12.2026 | Bereich Feste: vom ersten November- bis zum letzten Januarwochenende nur Weihnachtsmarktbilder, sonst nie | Wunsch des Projektinhabers; vorher wurden sie im Advent nur selten gezogen |
| 11.12.2026 | **Zwei Läufe:** Hauptlauf Nacht Di → Mi 02:30 (voll), Ergänzungslauf Nacht Do → Fr 02:30 (nur Alte Oper, `proarte` nur bei Bedarf, kein Jazzkeller; ergänzt, baut nichts neu) | Ab Mittwoch das Wochenende planen; der Freitag schließt die Lücke der Alte-Oper-Liste (Nachtest) |
| 11.12.2026 | Anzeige: „Stand vom Mi …“ bzw. „Stand vom Fr …“; montags und dienstags „Nicht aktuell – nächste Aktualisierung geplant für Mi …“ | Klarer, wann die Daten kommen |
| 12.12.2026 | Cloud-Läufe: Modell Sonnet 5.5; keine Verbindungen zu anderen Diensten des Kontos | Briefing Abschnitt 10; nichts nötig, was über das Repo hinausgeht |
| 12.12.2026 | Eigene Cloud-Umgebung „Wochenend-Dashboard“ mit Netzzugang „Eingeschränkt“: nur die Quellen-Domains (49 Einträge) und Paketmanager | Erzwingt „nur Quellen aus `QUELLEN.md`“ technisch; „Default“ bleibt unverändert |
| 12.12.2026 | `RECHERCHE.md`: Nennt der Auftrag ein Wochenende, gilt dieses | Testläufe am Wochenende für das folgende Wochenende |
| 12.12.2026 | hr-Prüfung zählt `claudebot` nur als ganzes Wort (`-w`); hr in der Cloud erlaubt, wenn die Prüfungen bestehen | Zufallstreffer ab 2.1.345 („Claude“ + „bot_protected…“); Cloud-Kennung in der Probe geprüft |
| 12.12.2026 | Listen beim Abruf Eintrag für Eintrag wörtlich anfordern | Probe: Faktenfrage ergab Zusammenfassung |
| 12.12.2026 | Bei Zeitüberschreitung, 5xx und HTTP 429: Quelle zurückstellen, bis zu drei Versuche mit mindestens 2 Minuten Abstand, erst dann `nicht_erreichbar` | Volksbühne zweimal 429 im zweiten Testlauf; Projektinhaber sieht die Seite auch im Browser oft langsam |
| 12.12.2026 | **Strukturiert gelieferte Listen sind verwendbar** (je Eintrag einzeln, Titel genau, Vollständigkeit mit Zahl, erstem und letztem Eintrag bestätigt); gilt auch für `hr` | Cloud-Werkzeug zitiert höchstens 125 Zeichen; Gegenprobe Oper, Schauspiel, hr deckungsgleich |
| 11.12.2026 | **Commit und Push ohne Rückfrage für die beiden geplanten Läufe**, nur `daten/`; in Sitzungen weiter nach Rückfrage | Sonst laufen sie nicht unbeaufsichtigt; eingetragen in `CLAUDE.md`, `RECHERCHE.md` 0.7, `EINRICHTUNG.md` |
| 08.12.2026 | GitHub Pages aus `main`, Hauptordner; `.nojekyll` im Repo; Pages vom Projektinhaber selbst eingeschaltet | Dateien unverändert ausliefern; Kontoeinstellung bleibt beim Projektinhaber |
| 08.12.2026 | Live-Version: Ersatzfarben WADA-01 bis -05 ohne Bilder, wenn `gestaltung.js` fehlt; Datentausch und erste Auslosung schon mit der Live-Version | Seite bleibt bedienbar; Live-Seite gleich mit dem richtigen Wochenende prüfbar |
| 08.12.2026 | Vor Schritt 6 die Daten vom 11.–13.12. als `daten/wochenende.js` übernehmen | Die Seite soll beim Handytest echte, nicht schon vergangene Daten zeigen |
| 08.12.2026 | Wenige Kacheln mittig; Tablet-Kacheln niedriger; Knopftext 2 px tiefer; kein Rand am Knopf „nach oben“; Bildhöhe am PC bleibt 80 % | Vergleichsbilder „jetzt / Vorschlag“, Empfehlungen übernommen |
| 16.12.2026 | Volksbühne, Neues Theater, Stalburg, Gallus: Rubrik im Zweifel `buehne_sonstiges` statt weglassen (Lesung, Film, Kinder u. Ä. weiter weg); „Auf den Flügeln der Musik“ → `klassik` | Wichtige Quellen; jede Woche fielen Veranstaltungen nur wegen fehlender Gattung weg |
| 16.12.2026 | Alte Oper ohne Anbieter: Einordnung in drei Stufen (Stichworte der Liste, Detailseite, Rückfall `buehne_sonstiges`); kein Vorwissen; Detailseiten auch im Ergänzungslauf (höchstens 3); Wochenend-Termine (Fr–So) von der Detailseite übernehmen, andere Tage nie | Gastspiele wie „Romeo & Julia“ ohne Gattung in der Liste; Detailseite im Test gut lesbar und mit allen Terminen; Dashboard zeigt nur Fr–So |
| 16.12.2026 | Obergrenze `buehne_sonstiges` 10 statt 5 | Überlauf für Volksbühne und Alte Oper; bei zu vielen Einträgen wieder senken |
| 16.12.2026 | Standup Republic gestrichen; Comedy Club Frankfurt vorläufig ausgeschlossen (neu prüfen nur mit schriftlicher Erlaubnis); keine Erinnerungszeile im Dashboard | Nutzungsrichtlinie von Standup Republic verbietet automatisches Auslesen; Club-Seite ohne Betreiber im Impressum, Daten vermutlich von Standup Republic (Umweg) |
| 16.12.2026 | Geplante Läufe lesen `STATUS.md` nicht (`RECHERCHE.md`, `CLAUDE.md`) | Enthält überholte Entscheidungen; alles Nötige steht in den Laufdateien |
| 16.12.2026 | „evtl. Restkarten an der Abendkasse“ bei als ausverkauft gekennzeichneten Terminen: weglassen wie bisher; erfolglose Fest-Suchen weiter jede Woche | Projektinhaber: passt so |
| 22.12.2026 | Monat und Jahr der abgerufenen Seiten richten sich nach dem Wochenende, nicht nach dem Tag des Laufs | Der Lauf am 30.12. recherchiert schon Januar 2027 |
| 22.12.2026 | Lesbare Seite ohne Termine am Wochenende (Spielpause) ist kein Quellenfehler | Viele Häuser schließen an den Feiertagen |
| 22.12.2026 | Alte Oper: Detailseite auch für mehrtägige Gastspiele, wenn die Liste vor Sonntagabend endet | Sonst fehlen Termine bis zum Freitag; Höchstzahlen unverändert |
| 22.12.2026 | Weihnachtsmärkte nach dem 22.12. nicht mehr suchen | Spart zwei aussichtslose Suchen |
| 23.12.2026 | Bereich am ganzen Wochenende leer: Satz schon zugeklappt unter den Filterknöpfen; Seitenende: „Es gab mehr Veranstaltungen, als angezeigt werden.“ | Bisher erst nach dem Aufklappen zu lesen (Projektinhaber) |
| 23.12.2026 | Bekannte Stücke: „Misery“ und „Goethes Urfaust“ → `theater`, „CAVEWOMAN“ → `kabarett`; „Zurück nach Uskow“ bleibt im Zweifel `buehne_sonstiges` | Passendere Rubrik als der Rückfall |
| 23.12.2026 | Kurzbeschreibung nie aus alten Daten übernehmen | Der Lauf vom 23.12. kopierte eine Beschreibung der Vorwoche |
| 23.12.2026 | Liste endet ohne Anzeichen einer Kürzung vor dem Wochenende: „keine Termine“, Listenende ins Protokoll | Mousonturm am 23.12. war nicht eindeutig geregelt |
| 23.12.2026 | Alte Oper: Nachladen beim Scrollen nicht nachbauen, vorerst bei etwa 10 Terminen bleiben | robots.txt sperrt `/de/api/*` und Adressen mit „?“; andere Wege (Liste von Hand, Anfrage) mit Stufe 2 besprechen, bei Lücken früher |
| 25.12.2026 | `hr`: Liefert der Abruf mit `offset=79814` keinen Inhalt, einmal mit `offset=60000` | Eine kürzere Januarseite war nicht geregelt |
| 30.12.2026 | Fällt eine Museumsquelle aus, ihre noch laufenden Ausstellungen aus der Vorwoche behalten, Vermerk im Protokoll, höchstens 28 Tage | `museumsufer` lehnte den Abruf ab (HTTP 403); Laufzeiten ändern sich selten (Projektinhaber) |
| 30.12.2026 | `mousonturm`: bei HTTP 404 auf der Monatsseite einmal die allgemeine Spielplan-Adresse | Monatsadressen 2027 fehlen, auch im Browser (Projektinhaber) |
| 30.12.2026 | Fehlermeldungen im Wortlaut ins Protokoll | Beim 403 vom 30.12. fehlten Einzelheiten (Projektinhaber); den Inhalt der Antwort liefert das Werkzeug nicht |
| 30.12.2026 | Gesperrte Quellen (z. B. HTTP 403) im Ergänzungslauf nicht nachholen, erst wieder im nächsten Hauptlauf | Sonst Widerspruch zu Regel 0.3 |
| 30.12.2026 | `stand` von der Systemuhr ablesen | War am 23., 25. und 30.12. geschätzt |
| 02.01.2027 | `mousonturm`, Ersatzadresse: nur Wochenende und ersten Termin danach abfragen | Ganze Liste (69 Einträge) kam am 1.1. nur als Zusammenfassung |
| 02.01.2027 | Feste Schreibweise für Fehlermeldungen (Adresse, Uhrzeit von der Systemuhr, Wortlaut) | Am 1.1. fehlten die Adressen, Uhrzeiten waren ungenau |
| 02.01.2027 | Alte Oper: Musicals und Shows nicht wegen Familienhinweis oder Altersempfehlung weglassen, nur ausdrückliche Kinderangebote | „Der Glöckner von Notre Dame“ soll erscheinen (Projektinhaber) |

**Von Claude in Schritt 3 vorgeschlagen, am 27.11.2026 alle bestätigt** (Einzelheiten in `DATENFORMAT.md` und `RECHERCHE.md`):

- Wochenend-Kennung = Datum des Freitags; ein Eintrag je Veranstaltung und Wochenende mit Terminliste.
- Pause gilt einschließlich des Tages in `pausiert_bis`.
- Wochenlauf ändert nur Dateien in `daten/`; höchstens 6 Fest-Suchen und 5 Detailseiten je Lauf. (Detailseiten am 27.11. auf 8 erhöht.)
- hr in der Cloud gesperrt, bis die Kennung dort geprüft ist; vor jedem hr-Abruf robots.txt lesen.
- „Auszug“ bei mehr Treffern als der Obergrenze (Briefing Abschnitt 6).

**Weitere Entscheidungen vom 27.11.2026:**

- visitfrankfurt gestrichen (Impressum beschränkt die Nutzung).
- Museumsufer bleibt: „rein private Zwecke“ nennt Texte und Bilder (außerdem „sonstige Inhalte“, Layout, Design); übernommen werden nur Fakten und eigene Worte.
- hr im Testlauf prüfen; notfalls kleinere hr-Konzertseite suchen (höchstens 2 Abrufe).
- Temporäre Käs-PDFs und Textauszüge in den Papierkorb.
- Empfehlung von Claude zur Messung: Schritt 4 in einer neuen Sitzung starten; Nutzungsanzeige davor (vor der ersten Nachricht) und nach dem Testlauf ablesen.

**Entscheidungen nach dem Testlauf (27.11.2026):**

- Kurzbeschreibung darf eine Inhaltsangabe der Liste sinngemäß nutzen: sachlich, eigene Worte, keine Werbesprüche (auch nicht umformuliert).
- Komödie: Detailseite immer abrufen; Rückfall „läuft bis …“.
- Feste: Suchtreffer von Stadt, Veranstalter, Stadtteilverein oder Regionalpresse mit eindeutigem Datum und Jahr reichen. Bestätigte Termine in `daten/feste_termine.json` speichern und wiederverwenden.
- Ausverkauftes (so gekennzeichnet) weglassen; bei mehreren Terminen nur die ausverkauften.
- Ausstellungen: keine Obergrenze, alle Frankfurter, sortiert nach Enddatum.
- Unklare Fälle (z. B. Gallus, Laufzeit ohne Jahr) weglassen und im Protokoll vermerken.
- Museumsufer vorerst behalten, nur Fakten.
- hr-Saisonseite testen (höchstens 2 Abrufe) – erledigt, ohne Erfolg.

**Rückmeldungen und Prioritäten (27.11.2026, nach dem Commit zu Schritt 4):**

- Le roi Arthus: Zeiten per Sichtprüfung bestätigt, so übernehmen.
- Suchtreffer von `frankfurt.de` zählen als Fest-Beleg (die Seite wird nicht abgerufen).
- Zuordnungsregel für Suchtreffer: einverstanden. `preungesheim.net`: in Ordnung.
- Weihnachtsmarkt: Fundstelle abgerufen, Zeitraum 23.11. bis 22.12.2026 gespeichert (Radio Frankfurt, laut Artikel KI-unterstützt und redaktionell geprüft; als Quellen nennt er `frankfurt.de` und eine Hotelseite).
- Priorität: 1. `hr`, 2. Klassikquellen, 3. Layout später, 4. Museumsufer-Ersatz nach der Klassik.

**Von Claude ergänzt, nicht ausdrücklich bestätigt:** Wochenlauf ruft `hr` vorerst nicht ab (wird mit der `hr`-Entscheidung neu gefasst); neue Regeln auf die Testdaten angewendet; Einordnung `radiofrankfurt.de` als Regionalpresse.

**Weitere Entscheidungen (27.11.2026, abends):**

- hr-Regel mit `offset` einbauen.
- Klassikquellen Stufe 1 (Sichtung) freigegeben: höchstens 5 Suchen und 15 Abrufe. Stufe 2 erst nach neuer Freigabe.
- Verbrauchswerte und Kontoangaben nicht ins Repo, nur lokal unter `_backup/`. Versionsgeschichte wird nicht umgeschrieben (bisherige Angaben als unkritisch eingestuft).

**Offen zu den Testdaten:** Die neuen Klassikquellen sind nicht in `daten/wochenende.js` (27.–29.11.) eingearbeitet.

## Verlauf (neueste zuerst)

### 02.01.2027: Schritt 8 – dritter planmäßiger Ergänzungslauf (1.1.) ausgewertet, Nachholen ohne Erfolg, drei Regeln

- **Lauf:** Start Fr 1.1. 02:34:19, Commit 02:39:54 (`3f26150`), 332 s (davon 4 Minuten Wartezeit für `hr`), keine Rückfrage, nur `daten/` geändert, `STATUS.md` laut Laufprotokoll nicht gelesen, kein Rückfall auf einen Hauptlauf. 7 Abrufe (Alte Oper 1, `mousonturm` 2, `hr` mit robots.txt 4), keine Detailseite, `proarte` nicht nötig.
- **Vergleich mit `d9fd6cd`:** alle 49 Einträge identisch (44 Ausstellungen, 4 Tipps); nur `stand` und Protokollzeile neu; Formatprüfung ohne Befund; Auslosung „schon gelost“, Rückgabewert 0.
- **Alte Oper:** 10 Termine bis So 10.1., abgedeckt: „Romeo & Julia“ mit den vier bekannten Terminen, danach „Der Glöckner von Notre Dame“ ab 6.1.; keine Hinweise auf Ausverkauft.
- **Nachholen, erster Ernstfall:** `hr`: Prüfung bestanden (2.1.358, 1, 0), robots.txt gelesen, Monatsseite dreimal HTTP 500. `mousonturm`: 404, dann einmal die Ersatzadresse; erreichbar, aber nur Zusammenfassung (69 Einträge, Beginn 10.1.), nach Regel nicht verwendet. `museumsufer`: nicht abgerufen, als gesperrt vermerkt. Alle drei Quellenfehler blieben stehen.
- **`hr` im Browser** (Projektinhaber, 2.1., Bildschirmfoto): Januarseite normal lesbar. Termine: 1.1. Wiesbaden, 17.1. Alsfeld, 20.1. (Mi) Alte Oper, dazu 21., 22., 23., 29. und 30.1.; am 8.–10.1. keiner. Der HTTP 500 war ein echter Abruffehler, kein „keine Termine“: Das Werkzeug meldete, dass kein Seiteninhalt geliefert wurde. Ursache offen; die genaue Adresse steht weder im Protokoll noch im gekürzten Laufprotokoll. Gebraucht wird `hr` ab dem Lauf vom 20.1. (Wochenende 22.–24.1.).
- **Uhrzeit:** `stand` 02:39:39+01:00 von der Systemuhr, passt zum Commit; Zeitzonendaten in der Cloud vorhanden.
- **Fehlermeldungen nur teilweise nach Regel:** Adressen fehlten, Wortlaut gekürzt, `hr`-Uhrzeiten ungenau (02:36, 02:38, 02:40 statt 02:35:22, 02:37:27, 02:39:33).
- **Anzeige** (Projektinhaber, Handy, 1.1.): korrekt.
- **Drei Regeln eingetragen** (Projektinhaber: „Alle drei Vorschläge eintragen“): Abfrage der Ersatzadresse `mousonturm`, feste Schreibweise für Fehlermeldungen, Musicals und Shows der Alten Oper trotz Familienhinweis (`RECHERCHE.md` Abschnitte 4 und 7). Entscheidungstabelle 02.01.2027.
- **Ausblick 8.–10.1.:** Alte-Oper-Liste dürfte am 6.1. das Wochenende abdecken, die Gastspiel-Regel greift dann nicht. `museumsufer`: bei erneutem 403 blieben 42 von 43 Ausstellungen; Übernahme möglich bis einschließlich Lauf vom 20.1. (28 Tage ab 23.12.). Käs: Bernd Gieseking 9.1. 20:00 und 10.1. 18:00.
- **Zwischenbilanz:** unverändert, Entscheidung über Stufe 2 frühestens nach den Läufen vom 20. und 22.1.
- Sicherungen lokal: `_backup/2027-01-02_vor_auswertung/`.

### 30.12.: Schritt 8 – dritter planmäßiger Hauptlauf ausgewertet, drei Quellen ausgefallen, fünf Regeln

- **Lauf:** Start Mi 30.12. 02:31:44, Push 02:38:09 (`ee334e9`), 385 s (davon gut 2 Minuten Wartezeit für `hr`), keine Rückfrage, nur `daten/` geändert, `STATUS.md` nicht gelesen. 28 Abrufe einschließlich Wiederholungen (1 Detailseite: Komödie), 0 Suchen.
- **Ergebnis 1.–3.1.2027:** klassik 0, oper 2, konzerte 0, theater 1, kabarett 0, buehne_sonstiges 2, feste 0, ausstellungen 9, 4 Tipps; Formatprüfung lokal ohne Befund. Ausverkauft weggelassen: vier Schauspiel-Stücke, Flavio (Oper).
- **Quellenfehler, erstmals in einem planmäßigen Lauf:** `hr` dreimal HTTP 500 (Prüfung bestanden: 2.1.358, Claude-User 1, claudebot 0); `mousonturm` HTTP 404 auf der Januarseite; `museumsufer` HTTP 403. Dadurch fehlen 35 Ausstellungen, die am 23.12. gelistet waren und laut Enddatum noch laufen. Zum 403 steht im Protokoll nur die Statusmeldung, der Inhalt der Antwort wurde nicht geliefert.
- **Von Hand geprüft (Projektinhaber, Browser):** alle drei Seiten erreichbar. `hr`: kein Frankfurter Konzert am 1.–3.1. (1.1. Wiesbaden), das nächste in Frankfurt am 22.1.2027 in der Alten Oper, Regelbetrieb erst ab Februar. `mousonturm`: Adressen mit Monat (`/2027/01`) und mit Jahr (`/2027`) auch im Browser mit Fehlermeldung, nur `/de/programm/spielplan/` zeigt Termine, der erste am 10.1. (Flohmarkt). Am 1.–3.1. fehlt dort also nichts.
- **Januar-Seiten:** Jahr überall richtig, keine Dezemberseite gefunden; im gekürzten Protokoll sind nicht alle Adressen sichtbar. **Alte Oper:** Liste bis Fr 8.1.2027 19:30, abgedeckt; „Romeo & Julia“ wie erwartet mit vier Terminen, Rubrik aus dem früheren Lauf. Gastspiel-Regel nicht ausgelöst.
- **Regeln vom 23.12.:** keine Beschreibung aus der Vorwoche kopiert; bekannte Stücke und „Liste endet vor dem Wochenende“ kamen nicht vor. **Wiederholungsregel** erstmals im Ernstfall, richtig angewendet. Offen: `offset` und Nachlesen auf der hr-Januarseite, Kennzeichnung von Ausverkauftem auf Alte-Oper-Detailseiten.
- **Auslosung:** neu gelost, Rückgabewert 0, Feste mit Weihnachtsmarktbild. **Auffällig:** `stand` wieder geschätzt (02:49 statt etwa 02:38).
- **Anzeige** (Projektinhaber): am 28. und 29.12. „nicht aktuell, nächste Aktualisierung Mi 30.12.“ richtig.
- **Regel eingetragen** (Projektinhaber: wenn nicht abrufbar, Angaben der Vorwoche übernehmen und im Protokoll vermerken): `RECHERCHE.md` Abschnitte 2, 7, 8, 10. Vergleich der gespeicherten Daten: Vom 27.11. bis 23.12. kamen 9 Ausstellungen dazu, 4 wurden verlängert; deshalb wird die Liste weiter wöchentlich gelesen, wenn sie erreichbar ist. Einzelheiten der Umsetzung (28 Tage, Zusammenführen) von Claude.
- **Vier weitere Regeln eingetragen** (Projektinhaber: „Alles eintragen“): Ersatzadresse `mousonturm` und HTTP 404, Fehlermeldung im Wortlaut, Sperren nicht nachholen, Uhrzeit von der Systemuhr (`RECHERCHE.md` Abschnitte 4, 10, 11; `QUELLEN.md`). Entscheidungstabelle 30.12.
- **Ausstellungen von Hand ergänzt** (Freigabe Projektinhaber): Liste vom 23.12. aus `30e4327` nach der Regel „Vorwoche behalten“ eingesetzt, jetzt 44 statt 9; `stand` und Quellenfehler unverändert, eigene Protokollzeile. Damit hat der Hauptlauf vom 6.1. eine Grundlage, falls `museumsufer` gesperrt bleibt.
- **Prüfpunkte für den 1.1.:** `museumsufer` nicht abgerufen? `mousonturm` über die Ersatzadresse gelesen (erwartet: keine Termine, erster am 10.1.)? `hr` nachgeholt (erwartet: kein Frankfurter Konzert, Wiesbaden aussortiert)? Uhrzeit richtig? 44 Ausstellungen unverändert?
- **Ausblick:** Ergänzungslauf Fr 1.1. ist der erste Ernstfall für das Nachholen. Hauptlauf Mi 6.1. und Ergänzungslauf Fr 8.1. (8.–10.1.): „Der Glöckner von Notre Dame“ läuft in der Alten Oper, Gastspiel-Regel möglich; Käs am 9. und 10.1. Klassik bleibt voraussichtlich dünn: `drhochs` ab 14.1., `museumsgesellschaft` ab 21.1., `hr` in Frankfurt ab 22.1., `proarte` ab 23.1., `buergerstiftung` ab 25.1., `bachkonzerte` ab 28.1.
- **Zwischenbilanz (23.12.), Änderung:** Der 8.–10.1. ist für Klassik kein normales Wochenende; dafür eignet sich frühestens der 22.–24.1. (Läufe vom 20. und 22.1.). Einschätzung von Claude: Entscheidung über Stufe 2 erst danach.
- Sicherungen lokal: `_backup/2026-12-30_vor_auswertung/`.

### 25.12.: Schritt 8 – zweiter planmäßiger Ergänzungslauf ausgewertet, Zusatz zu `hr`

- **Lauf:** Start Fr 25.12. 02:34:13, nach rund 50 s fertig, Commit `154cdcc`, keine Rückfrage, keine Fehler oder Sperren, nur `daten/` geändert, `STATUS.md` nicht gelesen. 1 Abruf (Alte-Oper-Liste); keine Detailseite, `proarte` nicht nötig, keine Suchen.
- **Vergleich mit `57c53a2`:** alle 52 Einträge identisch; nur `stand` (Fr 25.12. 02:36, geschätzt) und Protokollzeile neu; Formatprüfung lokal ohne Befund; Auslosung unverändert („schon gelost“).
- **Alte Oper:** 10 Termine, alle „Romeo & Julia“, bis Sa 2.1.2027 14:30; Wochenende abgedeckt. Laut Laufprotokoll keine Hinweise auf Ausverkauft.
- **Offen geblieben:** ob Detailseiten Ausverkauftes kennzeichnen (keine abgerufen); Zusammenführen und Nachholen kamen nicht vor (am 23.12. keine Quellenfehler).
- **Anzeige** (Projektinhaber, Handy): alles wie erwartet, passt.
- **Nachtrag vom 23.12., Programmseite der Alten Oper:** zeigt zuerst 10 Termine und lädt erst beim Scrollen je 10 weitere. Im Browser getestet: nach gut 8 Sekunden Warten weiter 10, nach zwei Nachladungen 30 Termine bis So 17.1.2027. Nachgeladen wird über `/de/api/events/?page=2`; robots.txt sperrt `/de/api/*` und alle Adressen mit „?“. Nicht nutzen, Scrollen nicht nachbauen (Entscheidungstabelle 23.12.).
- **Vorausschau 1.–3.1.2027:** Beide Zeitpläne aktiv (Mi 30.12. und Fr 1.1., gegen 02:30). Die Alte-Oper-Liste dürfte am 30.12. das Wochenende abdecken, falls nichts dazukommt: „Romeo & Julia“ Sa 2.1. und So 3.1. je 14:30 und 19:30; am 1.1. kein Termin gelistet. Die Käs und `feste_termine.json` ohne Termine an diesem Wochenende.
- **Regel ergänzt** (Projektinhaber: „Befunde und hr-Satz eintragen“): `RECHERCHE.md` Abschnitt 4, hr, Nachlesen. Aus dem Lauf vom 25.12. ergab sich sonst kein Änderungsbedarf.
- **Zwischenbilanz (23.12.) fortgeschrieben:** jetzt zwei Hauptläufe und zwei Ergänzungsläufe stabil und pünktlich; die dort genannten offenen Punkte und die Einschätzung (Stufe 2 frühestens nach den Läufen vom 6. und 8.1.2027) gelten weiter.
- Sicherungen lokal: `_backup/2026-12-25_vor_auswertung/`.

### 23.12.: Schritt 8 – zweiter planmäßiger Hauptlauf ausgewertet, Satz bei leeren Bereichen, drei Regeln

- **Lauf:** Start Mi 23.12. 02:31:40, Push 02:34:59 (`57c53a2`), 173 s, keine Rückfrage, nur `daten/` geändert, `STATUS.md` nicht gelesen. 27 Seitenabrufe (2 Detailseiten: Komödie, Alte Oper), 0 Suchen; keine Sperren, kein HTTP 429 (auch Volksbühne), keine Quellenfehler. Wiederholungsregel weiter unerprobt.
- **Ergebnis:** klassik 0, oper 0, konzerte 0, theater 3, kabarett 1, buehne_sonstiges 4, feste 0, ausstellungen 44, 4 Tipps; Formatprüfung lokal ohne Befund. Alle vier Opernvorstellungen, vier Schauspiel-Stücke und der Jazzkeller-Termin waren ausverkauft; hr und die Klassik-Anbieter ohne Termine.
- **„Im Zweifel `buehne_sonstiges`“** erstmals benutzt: Misery, Zurück nach Uskow (Stalburg), CAVEWOMAN (Neues Theater). Obergrenze 10 weit entfernt.
- **Alte Oper:** Liste bis Do 31.12. 19:30, erstmals mittwochs das ganze Wochenende abgedeckt; alle 10 Termine „Romeo & Julia“ (Stufe 2, Musical), davon 5 am Wochenende. Gastspiel-Regel deshalb nicht ausgelöst.
- **hr:** Prüfung bestanden (2.1.356, Claude-User 1, claudebot 0), 1 Abruf mit `offset=79814`, 8 Konzerte. **Feste:** keine Suche, Weihnachtsmarkt nicht mehr in den Daten.
- **Auffällig:** Mousonturm-Liste endete am 22.12., Vollständigkeit vom Werkzeug nicht bestätigt, als Spielpause verbucht (plausibel, nicht belegt). Beschreibung von „Goethes Urfaust“ wörtlich aus den Daten der Vorwoche. `stand` geschätzt (02:50 statt etwa 02:35).
- **Anzeige** (Projektinhaber, Handy): Stand wird gut angezeigt; der Satz bei leeren Bereichen war erst nach dem Aufklappen zu lesen. Geändert in `js/app.js` und `index.html` (Commit `0256946`, `LAYOUT.md` Abschnitte 3 und 4). Lokal geprüft: leerer Bereich zu und auf, Tages- und Unterfilter, „Noch nicht bearbeitet.“; keine Skriptfehler.
- **Drei Regeln eingetragen** (Projektinhaber: „Alles übernehmen“): `RECHERCHE.md` Abschnitte 4, 7, 8; `QUELLEN.md`. Entscheidungstabelle 23.12.
- **Vorausschau 1.–3.1.2027:** Auslosung für den 1.1.2027 in einer Kopie fehlerfrei; die Käs ohne Termine; hr-Januarseite mit `offset` ungetestet (Nachlesen geregelt).
- **Zwischenbilanz:** zwei Hauptläufe und ein Ergänzungslauf stabil und pünktlich. Vor der Entscheidung über Stufe 2 fehlen: ein normales Wochenende ohne Feiertage (Klassik), Zusammenführen, Nachholen und Wiederholungsregel im Ernstfall, eine Verbrauchsmessung bei einem planmäßigen Lauf, das Urteil des Projektinhabers zum Nutzen; für 3 Wochenenden außerdem Anzeige, Höchstzahl der Detailseiten und die kurze Alte-Oper-Liste. Einschätzung von Claude: frühestens nach den Läufen vom 6. und 8.1.2027 entscheiden.
- Sicherungen lokal: `_backup/2026-12-23_vor_auswertung/`.

### 22.12.: Schritt 8 – erster planmäßiger Ergänzungslauf ausgewertet, Regeln für die Feiertage

- **Lauf:** Start Fr 18.12. 02:33:35, 52 s, Commit `f6c40be`, keine Rückfrage, keine Fehler oder Sperren. 2 Abrufe (Alte-Oper-Liste, 1 Detailseite). Neue Regeln vom 16.12. benutzt, `STATUS.md` nicht gelesen.
- **Alte Oper:** 10 Termine bis So 20.12. 19:30; nach der Regel „nicht abgedeckt“, praktisch bis Sonntagabend erfasst. „Romeo & Julia – Liebe ist alles“ als `buehne_sonstiges` aufgenommen (Stufe 2, „Musical“ aus dem Beschreibungstext), 5 Termine Fr–So. Weggelassen: Hans Sigl (ausverkauft), zwei Kinderangebote. `proarte` nicht abgerufen (kein neues klassisches Konzert); nichts nachzuholen.
- **Vergleich mit `aaabd05`:** nur der neue Eintrag, `stand` und Protokollzeile; Einträge des Hauptlaufs unverändert; Formatprüfung ohne Befund. Klassik 3, Oper 3, Konzerte 2, Theater 5, Kabarett 4, Bühne Sonstiges 2, Feste 1, Ausstellungen 43; 4 Tipps. Auslosung „schon gelost“.
- **Offen geblieben:** ob Detailseiten Ausverkauftes kennzeichnen (Cloud-Protokoll gibt die Antwort nur gekürzt wieder); Zusammenführen und Nachholen kamen nicht vor.
- **Anzeige** (Projektinhaber): am Wochenende „Stand vom Fr 18.12.2026, 02:35 Uhr“, am Di 22.12. „Nicht aktuell – nächste Aktualisierung geplant für Mi 23.12.“; beides richtig. Verbrauch im Wochenwert nicht sichtbar.
- **Vorausschau:** 25.–27.12. und 1.–3.1. geprüft. Der 1.1. ist ein Freitag, das Wochenende liegt also ganz im Januar (eine Monatsseite, nicht zwei). Die Käs hat an beiden Wochenenden keine Termine. Leere Rubriken zeigt die Seite mit Hinweistext. `offset` auf der hr-Januarseite ungetestet; Feiertags-Öffnungszeiten der Museen werden nicht geprüft.
- **Vier Regeln eingetragen** (Projektinhaber: „Alle vier eintragen“): `RECHERCHE.md` Abschnitte 2, 4, 6, 11; `FESTE.md`; `QUELLEN.md`. Entscheidungstabelle 22.12. **Von Claude ergänzt, nicht ausdrücklich bestätigt:** Grenze „Sonntag 18:00 Uhr“ und Ausschluss von Kinderangeboten und Anbieterkonzerten bei den Gastspielen; „laufendes Jahr“ bei Festen = Jahr des Wochenendes.
- Sicherungen lokal: `_backup/2026-12-22_vor_feiertagsregeln/`.

### 16.12.: Comedy-Quellen geprüft (Standup Republic, Comedy Club Frankfurt)

- Hinweis des Projektinhabers auf `comedyclubfrankfurt.de` und `standup-republic.de/cities/Frankfurt` (Stand-up fehlt bisher in den Quellen). Mit Freigabe 9 Abrufe über den Helfer `web-fetch` in drei Schritten; keine Sperre.
- **Standup Republic:** robots.txt ohne KI-Sperre, Frankfurt-Liste gut lesbar (Titel, Datum, Uhrzeit, Link), aber ohne Spielstätte. **Nutzungsrichtlinie** (gilt für alle Nutzer) verbietet ausdrücklich automatisiertes Auslesen durch Bots oder Skripte. **Gestrichen** (Projektinhaber: „trage es so ein mit dem Verbot“).
- **Comedy Club Frankfurt:** Startseite listet Termine ohne Uhrzeit (sehr lang); Show-Seiten nennen Uhrzeit und Ort (Weißfrauenstraße 2-8). robots.txt erlaubt `Claude-User`, sperrt ClaudeBot. Keine eigenen Nutzungsbedingungen, Impressum ohne Betreiber; gleiche Show-Nummern wie Standup Republic, Erstattungen dort. Einschätzung von Claude: vermutlich derselbe Betreiber, Abruf wäre ein Umweg um dessen Verbot; dazu 4–5 Show-Seiten je Woche. **Vorläufig ausgeschlossen** (Projektinhaber); neu prüfen nur mit schriftlicher Erlaubnis (Anfrage durch den Projektinhaber, z. B. beim Club).
- Vom Projektinhaber genannt: Spielstätte der Reihen „Comedy Nation“ u. a. ist immer der Comedy Club Frankfurt. Eine feste Erinnerungszeile unter „Kabarett und Comedy“ ist nicht gewünscht.
- Eingetragen in `QUELLEN.md` unter „Ausgeschlossen“. Für die Läufe ändert sich nichts.

### 16.12.: Schritt 8 – erster planmäßiger Hauptlauf ausgewertet, Regeln zur Einordnung

- **Lauf:** Start Mi 16.12. 02:31:55, Push 02:35:47 (`aaabd05`), 223 s, 44 Schritte, keine Rückfrage. 28 Seitenabrufe (3 Detailseiten: `drhochs` 2, Komödie 1), 2 Suchen; keine Sperren, kein HTTP 429, keine Wiederholung (Wiederholungsregel weiter unerprobt). Alle Listen strukturiert, keine wörtlich oder unvollständig, keine Quellenfehler.
- **hr:** Prüfung bestanden (2.1.348, Claude-User 1, claudebot 0), `robots.txt` unverändert, 1 Abruf mit `offset=79814`, „Kosmos Bach 2.0“ aufgenommen. **Alte Oper:** Liste bis Fr 18.12. 19:30, Wochenende nicht abgedeckt (erwartet).
- **Ergebnis:** klassik 3, oper 3, konzerte 2, theater 5, kabarett 4, buehne_sonstiges 1, feste 1, ausstellungen 43, 4 Tipps. Nachprüfung nach Abschnitt 10 lokal ohne Befund. Gegenüber Test 12.12.: „Die Nacht vor Weihnachten“ neu (Restkarten), zwei Schauspiel-Termine inzwischen ausverkauft, Komödie jetzt mit allen drei Tagen.
- **Feste:** Weihnachtsmarkt und Schwedischer Markt aus `feste_termine.json`; gesucht nur Rosa Weihnacht und Finnischer Basar (ohne Beleg). 2 Suchen sind im Dezember regelgerecht; die 0 im zweiten Testlauf war der Ausreißer.
- **Beobachtungen:** Der Lauf las `STATUS.md` (wegen `CLAUDE.md`, Punkt 1 „Arbeitsweise“); jetzt ausgeschlossen. Er setzte die Einträge aus der alten Datei desselben Wochenendes zusammen (nur möglich, weil der Test vom 12.12. dasselbe Wochenende hatte; im Normalbetrieb keine Vorlage). `stand` geschätzt (02:40), laut Projektinhaber unwichtig. 6 Limit-Statusmeldungen im Cloud-Protokoll ohne Bedeutung; Wochenwert laut Projektinhaber nicht deutlich gestiegen.
- **Grenzfälle:** „Auf den Flügeln der Musik“ (Volksbühne) zum zweiten Mal weggelassen; „Romeo & Julia – Liebe ist alles“ (Alte Oper) mangels Gattung weggelassen; außerdem weggelassen: DansCirque, Robert Kreis, Les Brünettes, Das Mixtape. Daraus die Regeln unten.
- **Test Alte-Oper-Detailseite** (Freigabe Projektinhaber, 1 Abruf über den Helfer, lokal): „Romeo & Julia“ HTTP 200, ca. 17.900 Zeichen, vollständig; Gattung nur im Beschreibungstext (Musical, Show); 22 Termine 16.12.–3.1. mit Uhrzeit und Saal, darunter Sa und So je 14:30 und 19:30.
- **Regeln geändert** (Projektinhaber): `RECHERCHE.md` Abschnitte 4, 7, 11 und „Lies vor dem Start“; `QUELLEN.md` (Volksbühne, `drhochs` Song meets Scene aus diesem Verlauf übertragen, Alte Oper Detailseiten); `DATENFORMAT.md` Obergrenze; `CLAUDE.md` Abschnitt „Wöchentlicher Lauf“. Entscheidungstabelle 16.12. **Von Claude ergänzt, nicht ausdrücklich bestätigt:** Stichwortlisten der Stufe 1 im Einzelnen; Fall e in der Reihenfolge nach b und c.
- Sicherungen lokal: `_backup/2026-12-16_vor_regeln_einordnung/`.

### 15.12.: Kulturportal der Stadt (`kultur-frankfurt.de`) geprüft

- Hinweis des Projektinhabers. Mit Freigabe 14 Abrufe über den Helfer (robots.txt, Startseite, Impressum; Rubriken Musik und Bühne mit Unterseiten; 4 davon 404, weil der Helfer die Rubrik-Adressen zuerst falsch zusammengesetzt hatte). Keine Sperre, kein 429.
- **Ergebnis: kein Veranstaltungskalender.** Nur redaktionelle Hinweise und eine Premierenliste; das Portal verweist für Termine auf das Journal Frankfurt (ausgeschlossen). Bedingungen wie bei `museumsufer` („rein private Zwecke“).
- **Entscheidung** (Projektinhaber: „eintragen“): nicht als Quelle; in `QUELLEN.md` unter „Ausgeschlossen“ mit Prüfstand; fünf gefundene Spielstätten/Reihen als ungeprüfte Kandidaten vorgemerkt (Frankfurt LAB, Landungsbrücken, Bahnhofsviertel Classics, Physikalischer Verein, Theaterhaus). Für die Läufe ändert sich nichts.
- Sicherungen lokal: `_backup/2026-12-15_vor_kulturportal/`.

### 15.12.: Festliste der Stadt Frankfurt übernommen

- Anlass: Frage des Projektinhabers, warum `frankfurt.de` ausgeschlossen ist (Ergebnis: technische Ablehnung mit 403 am 27.11., keine inhaltliche Sperre), und Hinweis auf die Seite „Frankfurter Feste“ mit Terminen 2027.
- Mit Freigabe 3 Abrufe über den Helfer: robots.txt gelesen (`Claude-User` nicht gesperrt; Trainings-Crawler gesperrt; Inhaltssignal wie bei `museumsufer`); Festseite, Impressum und Nutzungsbedingungen mit **403** abgelehnt (Cloudflare-Schutz). Nicht erneut versucht.
- Nutzungsbedingungen vom Projektinhaber im Browser gelesen (privat erlaubt, sonst Genehmigung; nichts zu KI). **Entscheidung:** nur Fakten übernehmen; Seitentext vom Projektinhaber kopiert. Restrisiko wie bei `museumsufer` (Einzelheiten `QUELLEN.md`). Hinweis von Claude: PRINZ wurde am 27.11. bei ähnlicher Klausel gestrichen.
- **Eingetragen** (Projektinhaber: „wie vorgeschlagen“): 19 Festtermine 2027 in `daten/feste_termine.json` (Beleg-Art `stadt`, Link zur Festseite der Stadt); `FESTE.md` neu gefasst (Grundlage Stadtliste, 8 neue Feste, Namen wie bei der Stadt, Suchfenster Grüne Soße April–Mai, Osthafen-Festival erst 2028, jährliche Pflege im Dezember); `QUELLEN.md` Prüfstand frankfurt.de. Nacht der Museen und Jazz zum Dritten unter `feste`. Keine Erinnerung im Lauf.
- Die Stadt bestätigt den gespeicherten Weihnachtsmarkt-Zeitraum 23.11.–22.12.2026. Rosentage, Schweizer Straßenfest und Sachsenhäuser Brunnenfest standen nur mit Terminen 2026 auf der Seite: im Frühjahr nachtragen oder vom Lauf suchen lassen.
- Sicherungen lokal: `_backup/2026-12-15_vor_festliste_stadt/`.

### 12.12.: Schritt 7 – dritter Hauptlauf in der Cloud (letzte Probe, alle neuen Regeln)

- Auf Wunsch des Projektinhabers; Start 17:52, Ende ca. 18:00, Commit `6d52aba`. Verbrauch 7 % → 11 % (neues 5-Stunden-Fenster), also wieder rund 4 Prozentpunkte.
- 26 Seitenabrufe, 2 Suchen; keine Fehler, keine Sperren, kein HTTP 429, keine Wiederholung nötig (Wiederholungsregel damit weiter unerprobt). Alle Listen strukturiert, keine unvollständig; hr aufgenommen.
- **Volksbühne wieder erreichbar:** „Zauberdufft und Wonnegraus – Goethes Urfaust“ (Fr und Sa 19:30) aufgenommen; „Auf den Flügeln der Musik“ (So 17:00) diesmal als „Rubrik nicht erkennbar“ weggelassen.
- **Für Schritt 8 beobachten (Unterschiede zwischen den drei Testläufen):** „Auf den Flügeln der Musik“ im ersten Lauf als `klassik` aufgenommen, im dritten weggelassen; Detailseiten erst 3 (`drhochs` 2, Komödie 1), jetzt 1; Fest-Suchen 2, 0, 2. Die Einordnung schwankt also von Lauf zu Lauf.

### 12.12.: Schritt 7 – Zeitpläne angelegt, Nachholen im Ergänzungslauf

- **Regel ergänzt** (Projektinhaber, nach der Frage zur Volksbühne): Der Ergänzungslauf holt Quellen mit `nicht_erreichbar` einmal nach (mit Wiederholungsregel), nimmt ihre Einträge auf und entfernt den Quellenfehler (`RECHERCHE.md` Abschnitt 11, Punkte 4 und 5d, Protokoll in Punkt 7). Nicht bei `ausgelassen`/`unvollstaendig`; `hr` nur nach bestandener Prüfung. Die vom Projektinhaber genannte Adresse `volksbuehne.net/termine` ist dieselbe Seite wie die genutzte (`www.`), also kein Ersatz.
- **Zeitpläne angelegt** (Projektinhaber: „beide anlegen“): „Wochenend-Dashboard – Hauptlauf“ (`CRON_TZ=Europe/Berlin 30 2 * * 3`, erster Lauf Mi 16.12.) und „Wochenend-Dashboard – Ergaenzungslauf“ (`… * * 5`, erster Lauf Fr 18.12.), beide Sonnet 5.5, Umgebung „Wochenend-Dashboard“, keine Verbindungen, Auftrag mit „Keine Push-Benachrichtigung senden“. Die Probe-Aufgabe bleibt für Tests von Hand (ohne Zeitplan).
- `EINRICHTUNG.md` Abschnitt 4 vollständig (GitHub-Verbindung, Umgebung mit Domains, Aufgaben, Prüfergebnisse; keine Zugangsdaten).
- Sicherungen lokal: `_backup/2026-12-12_vor_zeitplaenen/`.

### 12.12.: Schritt 7 – Ergänzungslauf in der Cloud (Test)

- Auftrag mit „Wochenende 2026-12-18“, Start 15:35, Dauer 52 s, Commit `dd0894b`. Verbrauch 34 % → 35 % des 5-Stunden-Fensters.
- Richtige Laufart (kein Rückfall auf den Hauptlauf, weil das Wochenende vollständig in den Daten stand); 1 Abruf (Alte Oper, 10 Termine bis Mi 16.12. 17:00, Wochenende nicht abgedeckt); `proarte` richtig nicht abgerufen; Einträge unverändert, nur `stand` neu gesetzt und Protokollzeile; Auslosung „schon gelost“.
- Aussagekraft begrenzt: Sechs Tage vor dem Wochenende kann die Alte-Oper-Liste nichts ergänzen. Der Abgleich mit neuen Terminen ist damit weiter unerprobt (erster echter Lauf Fr 18.12.).

### 12.12.: Schritt 7 – zweiter Hauptlauf in der Cloud (neue Regel)

- Start 15:07, Dauer 164 s, 27 Seitenabrufe (3 Detailseiten), 0 Suchen, Commit `6781d60`. Verbrauch 27 % → 31 % des 5-Stunden-Fensters.
- **Neue Regel angewendet:** alle Listen strukturiert geliefert und je Quelle protokolliert; keine Liste wörtlich. `buergerstiftung` meldete selbst „nicht vollständig erfasst“, die Liste ist aber nach Datum sortiert und reicht über das Wochenende hinaus: verwendet.
- **hr aufgenommen:** Prüfung bestanden, ein Abruf mit `offset=79814`, alle Bedingungen erfüllt; „Kosmos Bach 2.0“ (So 20.12. 18:00) jetzt in den Daten.
- **Volksbühne ausgefallen:** zweimal HTTP 429 („zu viele Anfragen“), rund 25 Sekunden auseinander; Quellenfehler `nicht_erreichbar`, ihre Einträge (Urfaust, Weihnachtskonzert) fehlen. Beobachtung des Projektinhabers: Die Seite öffnet sich auch im Browser zurzeit oft sehr langsam.
- **Regel geändert** (Projektinhaber: „so eintragen“): `RECHERCHE.md` Abschnitt 4 „Ausfall und Wiederholung“, Abschnitt 3 Ausnahme ergänzt. **Von Claude ergänzt, nicht ausdrücklich bestätigt:** Ablauf im Ergänzungslauf (jeweils `sleep 120`). Sicherungen lokal: `_backup/2026-12-12_vor_wiederholungsregel/`.
- Unterschied zum ersten Lauf: diesmal keine Suchen nach Rosa Weihnacht und Finnischem Weihnachtsbasar (im ersten Lauf 2 Suchen, beide unbestätigt). In der Testphase beobachten.

### 12.12.: Gegenprobe lokal (Oper, Schauspiel, hr)

- Auftrag des Projektinhabers; 4 Abrufe über den Helfer `web-fetch` (lokal, Programmversion 2.1.345; hr-Prüfung vorher bestanden: Claude-User 1, claudebot 0 mit `-w`), alle HTTP 200, lokal **wörtlich** und ungekürzt geliefert (Oper 16.708 Zeichen, Schauspiel 46.262 Zeichen, hr ab `offset=79814` bis zum Seitenende). Keine Aufforderungen an KI.
- **Vergleich mit dem Cloud-Lauf (strukturiert geliefert): deckungsgleich.**
  - Oper: 7 Termine am Wochenende, in der Cloud ebenfalls 7. Aufgenommen in beiden: Kammermusik „Concert à deux“ (So 11:00, Holzfoyer), Un ballo in maschera (Sa 19:00), Hänsel und Gretel (So 15:30, Restkarten). Weggelassen in beiden: Die Nacht vor Weihnachten und Flavio (ausverkauft), Opera Next Level, Kinderbetreuung. Links gleich.
  - Schauspiel: 5 aufgenommene Vorstellungen mit gleichem Datum, Uhrzeit, Spielstätte und Link; Führung und Die kleine Hexe (ausverkauft, Kinder) in beiden weggelassen.
  - hr: Dezember 8 Konzerte, in der Cloud ebenfalls 8 gemeldet. „Kosmos Bach 2.0“ (So 20.12. 18:00, hr-Sendesaal) stand richtig in der Cloud-Fassung, fehlt nur wegen der strengen Regel. `robots.txt` unverändert (claudebot gesperrt, Ausnahme für RAG/Grounding mit Quellenangabe).
- **Folgerung (Einschätzung von Claude):** Der Grund für „nicht wörtlich“ ist in der Cloud eine Zitatgrenze des Werkzeugs, nicht ein ungelesener Seitenteil wie am 27.11. lokal. Die strukturiert gelieferten Listen waren in dieser Stichprobe vollständig und richtig. Kleine Stichprobe (3 Quellen, ein Tag).

### 12.12.: Schritt 7 – voller Hauptlauf in der Cloud (Test, Wochenende 18.–20.12.)

- Über die Probe-Aufgabe, Start 13:45, Dauer 249 s (rund 4 Minuten), 28 Seitenabrufe (davon 3 Detailseiten), 2 Suchen, keine Sperren, keine Abruffehler, keine Rückfragen. Commit und Push auf `main`: `19d5367`. Die Seite zeigt seitdem den 18.–20.12.
- **Verbrauch:** 15 % → 19 % des 5-Stunden-Fensters (rund 4 Prozentpunkte; lokal geschätzt waren 5–6).
- **Ergebnis:** klassik 3, oper 2, konzerte 2, theater 7, kabarett 4, buehne_sonstiges 1, feste 1, ausstellungen 43; 4 Tipps; Auslosung Rückgabewert 0 (neu gelost für den 18.12.). Alte-Oper-Liste bis Mi 16.12., Wochenende nicht abgedeckt.
- **hr-Prüfung in der Cloud bestanden** (2.1.346, Claude-User 1, claudebot 0 mit `-w`); `robots.txt` in Ordnung. Die Monatsseite kam aber nur sinngemäß, deshalb `hr: unvollstaendig` (fehlt: „Kosmos Bach 2.0“, So 20.12.).
- **Hauptbefund:** Das Abrufwerkzeug in der Cloud gibt Listen wegen einer eigenen Zitatgrenze (125 Zeichen) meist **nicht wörtlich** wieder, auch auf ausdrückliche Anfrage. Wörtlich nach eigener Angabe nur `drhochs`, `gallus`, `schmiere`, `museumsufer`. **Der Lauf hat die übrigen Listen trotzdem verwendet**, entgegen `RECHERCHE.md` Abschnitt 4 („Gekürzte Seiten“), und die strenge Regel nur bei `hr` angewendet. Entscheidung über die Regel: siehe Gegenprobe und Entscheidungstabelle (strukturierte Listen erlaubt).

### 12.12.: Schritt 7, Teil 1 – GitHub-Verbindung, Cloud-Umgebung, Proben

- **Einrichtung bei Claude geklärt** (Werkzeug für geplante Cloud-Aufgaben): Modell je Aufgabe wählbar; Zeit in Berliner Zeit angebbar (`CRON_TZ=Europe/Berlin`, Sommerzeit automatisch); erlaubte Werkzeuge je Aufgabe (Bash, Lesen, Schreiben, Bearbeiten, Dateisuche, `WebFetch`, `WebSearch`) laufen ohne Rückfrage; Verbindungen zu anderen Diensten ausdrücklich abgeschaltet. Entscheidungen: Sonnet 5.5, keine Verbindungen.
- **GitHub mit der Cloud verbunden** (Projektinhaber, mit Anleitung): GitHub-Konto verbunden, Claude GitHub App nur für `wochenend-dashboard` installiert („Only select repositories“); Seite zeigt: Cloud-Sitzungen haben Zugriff.
- **Probe 1** (Umgebung „Default“, 12:51, 49 s): Repo geladen; Python 3.13.18 (`python` und `python3`); Auslosung Rückgabewert 0; **Push auf `main` ohne Rückfrage** (`d653188`); keine Genehmigung verlangt. Beide Abrufe scheiterten (`ENOTFOUND`, Domain nicht freigegeben). hr-Prüfung: Version 2.1.346, Claude-User 1, claudebot 1, nicht bestanden. Zusatzprogramme des Kontos (Paket „small-business“) versuchten zu starten und wurden abgewiesen (403). Verbrauch: 7 % → 8 % des 5-Stunden-Fensters.
- **hr-Prüfung lokal zum Vergleich** (nur lesend): Version 2.1.345, ebenfalls 1 / 1. Fundstelle: „…to Claude“ am Ende eines Hilfetexts direkt vor einem internen Namen „bot_protected…“; als ganzes Wort 0, „ClaudeBot/“ 0. Gesendete Kennung weiter `Claude-User (claude-code/2.1.345; …)`.
- **Cloud-Umgebung „Wochenend-Dashboard“** (Projektinhaber, mit Anleitung): Netzzugang „Eingeschränkt“, 49 Domains (Quellen mit und ohne `www.`, dazu `robbatffm.github.io`; nicht `frankfurt.de`), Paketmanager erlaubt; keine Secrets, kein Setup-Skript, keine Variablen.
- **Probe 2** (neue Umgebung, 13:26, 28 s): Alte Oper und eigene Seite erreichbar; Alte Oper 10 Termine bis Mi 16.12. 17:00, aber **zusammengefasst geliefert**; Push auf `main` (`8d08e2f`). `github.com` muss nicht freigegeben werden.
- **Regeln geändert** (Projektinhaber: „alle drei“): `RECHERCHE.md` Abschnitt 2 (Wochenende im Auftrag), Abschnitt 4 (wörtlich anfordern; hr-Prüfung mit `-w`; Tabelle Cloud: ja, wenn bestanden); `QUELLEN.md` hr-Bedingung 1. **Von Claude ergänzt, nicht ausdrücklich bestätigt:** Hinweis in Abschnitt 4 zu gesperrten Domains (nicht erneut versuchen, `nicht_erreichbar`, bei Festen bleibt der Suchtreffer).
- Sicherungen lokal: `_backup/2026-12-12_vor_cloud_regeln/`.

### 11.12.: Zwei Laufarten beschlossen

- Vorschlag aus einer anderen Sitzung, von Claude eingeschätzt (Mehrheit der Quellen ist mittwochs vollständig, Lücke nur bei der Alten Oper, Ergänzungslauf kostet 1–2 Abrufe) und vom Projektinhaber beschlossen (Tabelle Entscheidungen).
- **Eingetragen:** `RECHERCHE.md` (Laufarten am Anfang, Regel 0.7, neuer Abschnitt 11 „Ergänzungslauf“ mit Rückfall auf den Hauptlauf, wenn das Wochenende fehlt oder unvollständig ist); `DATENFORMAT.md` (`stand` gilt für beide Läufe, Anzeigeregeln „Stand vom …“ und „nicht aktuell“, Protokoll); `LAYOUT.md` (Abschnitte 3 und 16); `EINRICHTUNG.md` (Abschnitt 4: Zeiten, Auftragstexte, Erlaubnis); `QUELLEN.md` (`alteoper`); `CLAUDE.md` (Ausnahme für Commit und Push).
- **Von Claude ergänzt, nicht ausdrücklich bestätigt:** Ist die Seite mittwochs oder donnerstags noch nicht aktuell, nennt „nicht aktuell“ den Freitag; im Ergänzungslauf dürfen bei vorhandenen Alte-Oper-Einträgen fehlende Uhrzeit oder Saal ergänzt werden; fällt ein Tipp wegen „ausverkauft“ weg, darf ein Ersatz gewählt werden; der Ergänzungslauf ruft auch die Auslosung auf (für den Fall, dass der Hauptlauf ausfiel).
- **Anzeige umgesetzt** (`js/app.js`, auf Wunsch des Projektinhabers): „Stand vom Do 03.12.2026, 15:30 Uhr“ mit Wochentag; bei vergangenem Wochenende „Nicht aktuell – nächste Aktualisierung geplant für Mi 16.12.“ (nächster Mittwoch oder Freitag nach heute). Geprüft: Regel für Sa 13.12. bis Mo 21.12. und über den Jahreswechsel (Node); im Vorschau-Browser mit Testkopien (Wochenende vorbei, zwei Wochenenden, Hinweise), 375 px ohne seitliches Scrollen; ein doppelter Punkt am Satzende gefunden und behoben. Sicherung: `_backup/2026-12-11_vor_anzeige/`.
- Frage des Projektinhabers, ob Schritt 7 in einer neuen Sitzung beginnen soll: **Empfehlung von Claude: ja** (diese Sitzung ist sehr lang; alles Nötige steht im Bauplan). Briefing für die neue Sitzung im Chat übergeben.
- Sicherungen lokal: `_backup/2026-12-11_vor_zwei_laeufe/`.

### 11.12.: Nachtest Alte Oper, Messpunkt 2 (Freitag)

- Auftrag des Projektinhabers am 11.12.; 2 Abrufe über den Helfer `web-fetch` (Alte-Oper-Programmseite, `proarte`-Liste), beide HTTP 200, laut Helfer vollständig wörtlich, keine Aufforderungen an KI.
- **Alte Oper: 10 Termine, Fr 11.12. 19:30 bis Mi 16.12. 10:30. Wochenende abgedeckt: ja.** Am Mittwoch (9.12.) endete die Liste noch So 16:00.
- **Abgleich mit `daten/wochenende.js` – alles stimmig, nichts geändert:** Vesselin Stanev (Fr 19:30) und Mediterrane Brückenschläge (Sa 20:00) weiter ohne Ausverkauft; Mahler 2 (Fr 20:00, Großer Saal); 4. Sinfoniekonzert = „Tanzende Märchen“ (So 11:00, Frankfurter Opern- und Museumsorchester, Großer Saal; Wiederholung Mo 14.12. 19:30, außerhalb des Wochenendes); Weihnachts-Chorkonzert = „Weihnachtschorkonzert“ (So 19:30, Händel, Messias, Großer Saal). Familienweihnachtskonzert (So 16:00) bleibt als Familienkonzert weg. Neu ausverkauft: nur „Die Schneekönigin – Schulkonzert“ (Mi 16.12., außerhalb).
- **`proarte`:** 16 Konzerte, ohne Jahr, unsortiert (30.11. am Ende). Am Wochenende nur Gregory Porter & Band (Sa 12.12. 20:00), **ausverkauft** und laut Programmzeile „in der Alten Oper“; deckt sich mit dem ausverkauften Termin der Alten Oper, bleibt weggelassen. Sonst nennt nur ein Link-Name einen Ort. Die Regel „Ort nur über den Abgleich“ bleibt unverändert.
- **Folgerung (Einschätzung von Claude):** Ein Lauf in der Nacht zum Freitag erreicht das Wochenende deutlich besser als einer in der Nacht zum Mittwoch, aber nicht immer ganz (4.12.: bis So 18:30). Mittwochs würde die Alte Oper den Sonntag in der Adventszeit regelmäßig nicht erreichen. Empfehlung: Nacht Do → Fr.
- Messpunkt in `QUELLEN.md` ergänzt. `daten/` und Live-Seite unverändert.
- Sicherungen lokal: `_backup/2026-12-11_vor_nachtest2/`.

### 09.12.: Nachtest Alte Oper, Messpunkt 1 (Mittwoch)

- Mit Freigabe 1 Abruf der Programmseite über den Helfer `web-fetch`: HTTP 200, rund 8.150 Zeichen, laut Helfer vollständig wörtlich, kein „mehr laden“. Keine Aufforderungen an KI auf der Seite.
- **10 Termine, Mi 9.12. 20:00 bis So 13.12. 16:00. Wochenende 11.–13.12. nach der Regel nicht abgedeckt** (letzter Termin nicht nach dem Sonntag). Ein Lauf in der Nacht zum Mittwoch hätte den Sonntag ab etwa 16 Uhr nicht gesehen, z. B. das Weihnachts-Chorkonzert (So 19:30).
- **Abgleich mit den Daten vom 3.12.:** Mahler 2 (hr, Fr 11.12. 20:00) stimmt überein; Saal laut Alter Oper: Großer Saal. Das 4. Sinfoniekonzert (So 13.12. 11:00) heißt bei der Alten Oper „Tanzende Märchen“, Frankfurter Opern- und Museumsorchester, Großer Saal: zuordenbar über Datum, Uhrzeit und Orchester (`RECHERCHE.md` Abschnitt 4, Hauptmitwirkende), nicht über den Titel. Weihnachts-Chorkonzert nicht prüfbar (außerhalb der Liste).
- **Neu gegenüber den Daten vom 3.12.** (damals reichte die Liste nur bis 6.12.): Vesselin Stanev, Klavier (Fr 11.12. 19:30, Mozart Saal; wäre `klassik`); „Mediterrane Brückenschläge“ (Sa 12.12. 20:00, Mozart Saal, Musiken der Welt; wäre `konzerte`). Gregory Porter & Band (Sa 12.12. 20:00) **ausverkauft**, wäre weggelassen; vermutlich das ausverkaufte `proarte`-Jazzkonzert vom 12.12. (am Freitag prüfen). Familienweihnachtskonzert (So 16:00) wäre als Familienkonzert weggelassen. Ein Veranstalter steht nicht als eigenes Feld auf der Seite.
- Messpunkt in `QUELLEN.md` (Zeile `alteoper`) ergänzt.
- **Auf Wunsch des Projektinhabers nachgetragen** in `daten/wochenende.js` (nicht in `wochenende_2026-12-11.js`): die beiden neuen Konzerte mit Quelle „Alte Oper“, Ort „Alte Oper, Mozart Saal“, Beschreibung in eigenen Worten nur aus den abgerufenen Angaben. `stand` unverändert (3.12.); Zeile in `daten/protokoll.md`. Lokal geprüft: Musik jetzt 15 Einträge (Klassik 6, Konzerte 6), beide richtig einsortiert. Mahler 2 und das 4. Sinfoniekonzert nicht zusammengeführt (nicht beauftragt).
- Sicherungen lokal: `_backup/2026-12-09_vor_nachtest1/`, `_backup/2026-12-09_vor_nachtrag_alteoper/`.

### 08.12.: GitHub Pages (Schritt 6)

- Plan vom Projektinhaber freigegeben (alle Empfehlungen), Punkte einzeln nacheinander abgearbeitet.
- `.nojekyll` angelegt, committet und gepusht (`d00bb35`). Danach hat der Projektinhaber Pages eingeschaltet (Settings → Pages → Deploy from a branch, `main`, `/ (root)`). Kein Kosten- oder Upgrade-Hinweis; „Visibility“ (Enterprise) nicht genutzt.
- **Adresse: https://robbatffm.github.io/wochenend-dashboard/**
- **Online geprüft durch Claude** (2 Abrufe der eigenen Seite im Browser der App, mit Freigabe): HTTPS, `noindex`, alle 11 Dateien der Seite und Manifest mit 6 Icon-Dateien mit Status 200, Startadresse und Bereich des Manifests richtig; 35 Kacheln, 41 Ausstellungen, 4 Bilder. Erster Aufruf rund 3,2 MB (Bilder 0,5–1 MB je Bild, Schrift 0,2 MB), am PC 1,4 s. Zwischenspeicher `max-age=600`.
- **Handytest des Projektinhabers** (iPhone, 5G ohne WLAN): Seite gefühlt sofort komplett da; Schwarz-Weiß-Bilder bleiben beim Scrollen stehen; Tages- und Unterfilter funktionieren; Knopf „nach oben“ funktioniert; Installation auf dem Home-Bildschirm hat funktioniert. Nicht geprüft: Android.
- Neue Datei `bauplan/EINRICHTUNG.md` (Repo, Pages; geplante Aufgabe folgt). `LAYOUT.md` Abschnitte 15 und 16 ergänzt.
- Sicherungen lokal: `_backup/2026-12-08_vor_pages_doku/`.

### 08.12.: Live-Version

- Plan vom Projektinhaber freigegeben („wie empfohlen“, Entscheidungen in der Tabelle). Einzelheiten zu Dateien, Unterschieden zum Entwurf und Prüfung: **`LAYOUT.md` Abschnitt 16**.
- Neu im Hauptordner: `index.html`, `css/stil.css`, `js/app.js`, `js/farben.js`, `schrift/` (Adventor mit Lizenz), `icons/` (Kopie). Entwurf D unverändert; `entwuerfe/index.html` verlinkt die Live-Version.
- **Daten umgestellt:** `daten/wochenende.js` (27.–29.11.) als `daten/wochenende_2026-11-27.js` behalten; `wochenende_2026-12-11.js` nach `daten/wochenende.js` kopiert. Die Entwürfe A–C zeigen dadurch jetzt das Wochenende 11.–13.12. (um 14 Tage verschoben).
- **Erste echte Auslosung** (`python werkzeuge/auslosung.py`): 11.–13.12. mit Tipps WADA-21, Musik WADA-11, Bühne WADA-09, Feste WADA-28, Ausstellungen WADA-06; Bilder Musik_Oper_13, Buehne_Theater_15, Feste_Weihnachtsmaerkte_02, Ausstellung_54.
- **Fehler beim Prüfen gefunden und behoben:** im neuen Startteil wieder der falsche Variablenname (`WOCHEND_DATEN`); die Seite meldete „keine Daten“.
- **Geprüft:** Vorschau-Browser bei 375, 768, 1200, 1600 px (kein seitliches Scrollen, alle Tagesfilter, Zahlen gleich wie Entwurf D); `file://` in Edge ohne Fenster; 8 Sonderfälle in einer Testkopie im temporären Ordner; Icons und Manifest. **Nicht geprüft:** echte Handys, Safari, Installation als App (nach Schritt 6).
- Lokal: Vorschau-Server `live` (Port 8766) und `livetest` (Port 8767, zeigt in den temporären Testordner) in `.claude/launch.json` ergänzt (nicht im Repo).
- Sicherungen lokal: `_backup/2026-12-08_vor_live/`.

### 08.12.: Auslosungsprogramm

- Einschätzung des Projektinhabers zum Stand geprüft und Plan für Auslosung und Live-Version vorgelegt; **freigegeben „wie empfohlen“** (drei Entscheidungen in der Tabelle, 08.12.).
- Neues Programm **`werkzeuge/auslosung.py`** (nur Standardbibliothek): liest `steuerung.json` (neues Feld `palette`), die Palettendatei, `Bilder-webp/bilderliste.json` und das Wochenende aus `daten/wochenende.js`; schreibt `daten/gestaltung.js` und `daten/auslosung.json`. Regeln nach `LAYOUT.md` Abschnitt 12; **von Claude ergänzt, nicht ausdrücklich bestätigt:** je Wochenende nur einmal losen, nach dem Zurücksetzen die Vorwoche meiden, Palettenwechsel setzt die Welten zurück, fehlende Bilddateien werden übersprungen.
- `gestaltung.js` enthält nur die 5 Farbwelten und 4 Bilder der Woche (rund 9 kB statt `paletten.js` 29 kB und `bilder.js` 263 kB im Entwurf).
- **Geprüft** in einer Testkopie im temporären Ordner (Platzhalter statt Bilddateien): 120 Wochen nacheinander, jede 8-Wochen-Runde mit allen 40 Welten genau einmal, nie Welt oder Bild der Vorwoche, Bilder je Ordner bis zum Zurücksetzen verschieden, zweiter Aufruf bytegleich, Fehlerfälle (kein Freitag, kein Datum, Palette fehlt oder mit Pfad) schreiben nichts, 108er-Datei mit gelostem Hintergrund, fehlende Bilddateien werden nicht gezogen. Am echten Projektordner nur ein Aufruf, der absichtlich vor dem Schreiben abbricht. **`daten/` ist unverändert**; die echte Abhakliste entsteht erst beim ersten Aufruf.
- **Regel nachträglich geändert (Projektinhaber):** Im Bereich Feste vom ersten November- bis zum letzten Januarwochenende nur und ausschließlich Weihnachtsmarktbilder, sonst nie. Maßgeblich ist der Monat des Freitags (von Claude festgelegt). Weihnachtsmarktbilder und übrige Feste-Bilder haben je eine eigene Abhakliste. Nachtest mit 120 Wochen bestanden (34 Weihnachtswochen, 86 übrige; je Gruppe keine Wiederholung innerhalb einer Runde). Sicherung: `_backup/2026-12-08_vor_weihnachtsregel/`. Der Entwurf D (nachgestellte Auslosung) folgt noch der alten Regel und bleibt unverändert.
- Zwei Fehler beim Testen gefunden und behoben: falscher Name der Datenvariablen (`WOCHENEND_DATEN`); Umlaute in der Ausgabe unter Windows (Ausgabe jetzt fest UTF-8).
- Bauplan nachgezogen: `LAYOUT.md` (10, 12, 15), `DATENFORMAT.md` (Bildfelder gestrichen, `draussen` erläutert, neue Abschnitte zu `palette`, `gestaltung.js`, `auslosung.json`), `RECHERCHE.md` (Regel 0.5, Aufruf in Abschnitt 3, Abschnitte 8 und 10). `.gitignore` um `__pycache__/` ergänzt.
- Nicht geprüft: in der Cloud (Python vorhanden?); Darstellung im Dashboard (kommt mit der Live-Version).
- Sicherungen lokal: `_backup/2026-12-08_vor_auslosung/`.

### 08.12.: Layout abgeschlossen – fünf letzte Punkte

- Zu jedem Punkt ein Vergleichsbild; Projektinhaber: „Wie empfohlen“.
- **Umgesetzt:** (1) weniger Kacheln als eine Reihe stehen mittig, in allen Kachelbereichen, auch nach dem Filtern; (2) zwischen ca. 600 und 900 px Kachelformat 1,2 statt 1,6; (3) Text in Filterknöpfen und „Zum Termin“ 2 px tiefer, Knopfgröße unverändert.
- **Unverändert gelassen:** (4) kein Rand in Gegenfarbe am Knopf „nach oben“; (5) feststehende Bilder am PC bleiben bei 80 % der Fensterhöhe.
- Geprüft im Vorschau-Browser bei 375, 600, 768, 1000, 1200 und 1600 px mit allen Tages- und Unterfiltern (je 39 Fälle): mittig bzw. linksbündig wie vorgesehen, gleiche Kachelbreite, kein Überlauf, kein seitliches Scrollen. Bei 600 px wachsen einzelne Kacheln wegen ihres Inhalts über 1,2 hinaus.
- Nicht geprüft: echtes Gerät; die Bildausschnitte im neuen Tablet-Format wurden nicht eigens durchgesehen.
- Sicherungen lokal: `_backup/2026-12-08_vor_layoutabschluss/`.

### 08.12.: Icon „ffm / WE“

- Vier Farbvarianten nach Vorgabe des Projektinhabers gezeigt. **Gewählt: Variante 3** (`#FF408C` Hintergrund, `#111314` Schrift): edler als Variante 4 (Neongelb/Blau, „zu sportlich“ für Kultur); 1 und 2 gefielen auch, hatten aber zu wenig Kontrast.
- Erzeugt mit `entwuerfe/d-farbwelten/icons_erzeugen.py` nach `icons/` (6 Bilddateien und `manifest.webmanifest`), in Entwurf D eingebunden. Einzelheiten in `LAYOUT.md` Abschnitt 11.
- **Von Claude festgelegt, nicht ausdrücklich bestätigt:** Name unter dem Icon „ffm WE“; Web-App öffnet ohne Browserleisten (`display: standalone`); im Browser-Reiter ist der Schriftblock größer (82 statt 70 % der Breite) und die Ecken leicht rund; Android-Zuschnittfassung mit 52 %; keine Farbe der Statusleiste festgelegt (die Seitenfarben wechseln wöchentlich).
- Geprüft im Vorschau-Browser: alle Icon-Dateien und das Manifest werden geladen; Kreis-Zuschnitt auf einem Kontrollbild nachgestellt. **Nicht geprüft:** echtes Handy und Installation als App; das geht erst, wenn die Seite online ist (GitHub Pages, Schritt 6). Beim Doppelklick (`file://`) kann der Browser das Manifest nicht laden; das Reiter-Icon ist davon unabhängig (so nicht eigens geprüft).
- Offline funktioniert die Seite dadurch nicht (kein Service Worker).
- Sicherungen lokal: `_backup/2026-12-08_vor_icons/`.

### 08.12.: Farbpalette entschieden

- **Entscheidung des Projektinhabers: Für das Layout des Dashboards gilt `bauplan/COLOR_PALETTES_WADA_EXTENDED.md`** (40 Farbwelten mit je 6 Farben; Signalfarbe 6 = Bereichshintergrund, Farben 1–5 = Kacheln). Damit sind Schrift (Adventor, 04.12.) und Palette entschieden.
- Eingetragen in `LAYOUT.md` (Abschnitte 10, 12, 14, 15), in dieser Datei und in der Entwurfs-Übersicht `entwuerfe/index.html`. Die beiden anderen Palettendateien bleiben im Repo und in Entwurf D zum Vergleich umschaltbar; `wada` war dort schon Standard, am Programm wurde nichts geändert. `steuerung.json` unverändert: wo die Wahl technisch eingestellt wird, ist noch offen.
- Sicherungen lokal: `_backup/2026-12-08_vor_palettenwahl/`.

### 06.12.: Ausschnitte mit angeschnittenen Köpfen – alle 209 Bilder durchgesehen

- Probe (Abschnitt darunter) vom Projektinhaber freigegeben: „passen alle so“. Ein angeschnittenes Gesicht ist in Ordnung, solange ein Teil davon zu sehen ist (z. B. der singende Mund); störend ist ein Schnitt am Hals.
- Danach alle übrigen 199 Bilder auf 100 Arbeitsblättern durchgesehen (Sichtprüfung durch Claude, kein Programm zur Gesichtserkennung). **Ergebnis zusammen mit der Probe: 527 Bildstellen in 172 Bildern verschoben** (Musik 53, Bühne 47, Feste 23, Ausstellung 49 Bilder; bei Ausstellungen auch Köpfe von Statuen). Meist einige Prozentpunkte nach oben. 35 Verschiebungen über 12 Punkte wurden ein zweites Mal angesehen, 8 davon nachgebessert.
- Kein Fall blieb so unsicher, dass er dem Projektinhaber vorgelegt werden musste; deshalb keine Entscheidungsseite. Bewusst anders als nur „ein wenig verschoben“: Buehne_Comedy-Kabarett_04 Ausschnitt 1 zeigt jetzt den lachenden Zuschauer statt des Comedian-Oberkörpers (dessen Gesicht zeigt schon Ausschnitt 4).
- Eingetragen in `Bilder-webp/bilderliste.json`: nur `stellen` geändert und bei den 172 Bildern `von_hand: true` (ein späterer Lauf überschreibt sie nicht). Mittelpunkt und Helligkeit unverändert. Die übrigen 37 Bilder sind ebenfalls geprüft, aber unverändert und weiter `von_hand: false`.
- Geprüft: Umwandlungsprogramm danach erneut aufgerufen, 209 übersprungen, Liste bytegleich; Prüfseite neu erzeugt (zeigt die neuen Werte); `entwuerfe/d-farbwelten/bilder.js` mit `bilder_erzeugen.py` neu erzeugt und gegen die Liste abgeglichen (0 Abweichungen); Entwurf D lädt im Vorschau-Browser ohne Fehler. Nicht im Entwurf jede Bildkachel angesehen.
- Grenzen: Sichtprüfung auf verkleinerten Arbeitsblättern; bei kleinen Köpfen in Menschenmengen (Stadtfeste) wurde nicht jeder Rand-Anschnitt korrigiert. Die Hilfsprogramme für die Arbeitsblätter lagen nur im temporären Ordner.
- Sicherungen lokal: `_backup/2026-12-06_vor_ausschnitt_korrektur/` (Bilderliste, `bilder.js`, `.gitignore`, `BILDER.md`, STATUS-Stände).

### 06.12.: Ausschnitte mit angeschnittenen Köpfen – Probe an 10 Bildern

- Auftrag des Projektinhabers: Bildstellen, bei denen ein Kopf oder Gesicht gerade so abgeschnitten ist, ein wenig verschieben; nur Körperteile im Ausschnitt sind in Ordnung. Einmalig von Claude per Sichtprüfung, **kein Gesichtserkennungsprogramm** (es kommen voraussichtlich keine weiteren Bilder hinzu). Unsichere Fälle entscheidet der Projektinhaber über eine eigene Seite.
- Vorgehen: Arbeitsblätter je Bild (Hilfsprogramm nur lokal) zeigen jeden Ausschnitt in der größten (Handy, 2-fach, quadratisch) und kleinsten Fassung (2,8-fach, hochkant), dazu die Prüfseiten-Fassung. Ziel: der Kopf liegt auch in der kleinsten Fassung im Bild.
- **Probe an den 10 gemeldeten Bildern: 35 Ausschnitte verschoben** (die 14 gemeldeten und 21 weitere), meist 3–12 Prozentpunkte nach oben. Vergleichsseite alt/neu: `werkzeuge/probe_ausschnitte.html` (nicht im Repo; `.gitignore` ergänzt, auch für die spätere Entscheidungsseite). **Die Bilderliste ist noch unverändert.**
- Nicht verschoben (Einschätzung Claude): Köpfe, die nur in der breiten Handy-Fassung am Rand angeschnitten sind (z. B. Musik_Oper_08 Ausschnitt 2, Musik_Oper_13 Ausschnitt 8); bei dicht stehenden Personen bleibt ein Nachbar am Rand oft halb im Bild.
- Sicherungen lokal: `_backup/2026-12-06_vor_ausschnitt_korrektur/`.

### 06.12.: Linienfarbe des Knopfes „nach oben“ über Bildern (Variante B)

- Auftrag des Projektinhabers: Der Knopf gefiel mit wechselnden Bereichsfarben; **über den Schwarz-Weiß-Bildern ohne Füllfeld**, Linien weiß oder schwarz je nach Helligkeit des Bildes. Gewählt: **B**, die Helligkeit beim Umwandeln messen und in die Bilderliste schreiben.
- `werkzeuge/bilder_umwandeln.py` erweitert: neues Feld `helligkeit` je Bild (Raster 48 × 20, Leuchtdichte, 36 Stufen), `helligkeit_version` 1 in `einstellungen`; Aufbau in `BILDER.md` Abschnitt 7. Lauf über alle **209 Bilder**: 0 Fehler, 98 s; Gegenprobe (zweiter Aufruf) übersprang alle 209. Es wurde nichts umgewandelt: Prüfsummen aller 209 WebP-Dateien vor und nach dem Lauf gleich, alle bisherigen Felder (Mittelpunkt, Bildstellen usw.) unverändert. Eine Stichprobe von 6 Feldern stimmt mit den echten Bildpunkten überein (Abweichung höchstens 0,013). `bilderliste.json` wuchs von 120 auf 345 kB.
- Der Hilfsteil „Werte von Hand“ im Programm (liest `bilder.js`) wurde tolerant gemacht, weil `bilder.js` seit 05.12. aus der Liste erzeugt wird und diese Werte nicht mehr enthält; die Prüfseite zeigt sie daher nicht mehr.
- Entwurf D: `bilder_erzeugen.py` schreibt die Helligkeit in `bilder.js` (jetzt 263 kB); der Knopf ist über Bildern **ohne Füllung** und wählt Weiß oder Schwarz nach der **mittleren Leuchtdichte unter dem Knopf** (gewichtet nach Überdeckung, mit 10 px Rand). Der erste Ansatz (hellstes/dunkelstes Feld) war bei gemischten Stellen zu streng und wurde ersetzt.
- **Geprüft** in einem echten Edge-Lauf ohne Fenster gegen die echten Bildpunkte (60 Fälle: 4 Fenstergrößen von 375 bis 1920 px, 5 Wochen, Bühne, Feste, Ausstellungen; Musik entfällt, dort ist der Knopf noch nicht sichtbar): nie eine Füllung; mittlerer Kontrast der gewählten Farbe in allen 60 Fällen mindestens 3:1, in 58 mindestens 4,5:1; in 43 der 60 Fälle erreichen mindestens 90 % der Bildpunkte unter dem Knopf 3:1, in 8 Fällen aber unter 70 % und in einem unter 50 % (gemischt helle und dunkle Stellen, meist Feste und Ausstellungen); in 3 Fällen wäre die andere Farbe um mehr als 10 Prozentpunkte besser gewesen. **Eine feine Gegenfarbe als Rand (Schatten) würde diese Fälle entschärfen; nicht eingebaut, nur vorgeschlagen.**
- Rechnerisch (Bilderliste, alle 209 Bilder, 5 Fenstergrößen): Die Wahl schwankt je Größe und Bild (am PC überwiegend Weiß, auf dem Handy öfter Schwarz).
- Nicht geprüft: echtes Handy, Safari; Übergang halb über zwei Flächen (gewählt wird nach der Knopfmitte); die Prüfseite nach der Programmänderung.
- Der Vorschau-Browser ist in dieser Sitzung verdeckt: dort laufen keine Animationsbilder, deshalb wurde mit Edge ohne Fenster geprüft. Testseite nur lokal in `_backup/2026-12-06_testseite_knopf.html`.
- Sicherungen lokal: `_backup/2026-12-06_vor_helligkeit/`.

### 06.12.: Knopf „nach oben“ in Entwurf D (Versuch mit wechselnden Farben)

- Auftrag des Projektinhabers: Knopf unten rechts, der ganz nach oben bringt; Aussehen wie die Aufklapp-Knöpfe, darin zwei Winkel nach oben. **Variante A** gewählt: Er erscheint, sobald der Anfang von Musik (Titel mit Filtern) oben aus dem Fenster ist, und verschwindet beim Zurückscrollen wieder.
- **Farbvariante 1, zum Ansehen:** Der Knopf trägt die Farben des Bereichs, über dem er schwebt (ein Bild gehört zum Bereich danach). Möglich bleibt Variante 2, feste Farben des Kopfbereichs; der Projektinhaber entscheidet nach dem Ansehen.
- Klick: sanftes Hochscrollen (bei „Bewegung reduzieren“ sofort), Fokus auf die Zeitraum-Überschrift. Beschriftung „Nach oben“.
- Geprüft im Vorschau-Browser: unsichtbar am Anfang und vor der Grenze, sichtbar danach; Farben je Bereich; Klick bringt auf Position 0; 1200 und 375 px ohne seitliches Scrollen. Nicht geprüft: echtes Handy, „Bewegung reduzieren“, Öffnen per `file://` nach diesem Umbau.
- Noch nicht in `LAYOUT.md` übernommen, solange es ein Versuch ist.
- Sicherungen lokal: `_backup/2026-12-06_vor_nach_oben/`.

### 05.12.: Entwurf D lost je Woche Farbwelten und Bilder

- Auftrag des Projektinhabers: Bei Änderung der Wochenzahl sollen auch Bilder und Bildkacheln wechseln. Gewählt: **Variante B**, Auslosung wie im Betrieb (Abhakliste).
- `woche=` ist jetzt eine **Wochennummer ab 1** (leer oder ungültig = 1), kein freier Startwert mehr. Dieselbe Zahl zeigt deshalb andere Farben als vorher; die Farbwelt-Nummern im Band bleiben gültig.
- Abhakliste nachgestellt in `farben.js` (`abhakliste`), ohne gespeicherte Datei: 5 Farbwelten je Woche (Runde: `basis`/`wada` 8 Wochen, `wada108` 21 Wochen), je Ordner 1 Bild (Runde: Musik 56, Bühne 48, Feste 47, Ausstellung 58 Wochen). Nach dem Zurücksetzen kann etwas aus der Vorwoche wiederkommen.
- Weihnachtsmarktbilder nur November bis Januar, nach dem Monat des gezeigten Testwochenendes (die Wochennummer verschiebt den Monat nicht).
- Bilder kommen aus `Bilder-webp/`; Mittelpunkt und Bildstellen aus `bilderliste.json` (automatisch gemessen; die Werte von Hand für die 4 Beispielbilder gelten nicht mehr). `bilder.js` wird mit `bilder_erzeugen.py` erzeugt; nach Änderungen an der Liste neu aufrufen. Das gelbe Band nennt die gezogenen Bildnamen.
- `webp_testkopien.py` und `test-webp/` werden nicht mehr gebraucht; nichts gelöscht.
- Geprüft: Abhaklisten rechnerisch (keine Wiederholung innerhalb einer Runde), Wochen 1, 2, 3, 60 und ungültige Eingabe im Vorschau-Browser, Weihnachtsfilter mit nachgestelltem Juni-Datum (1 Fall), 375 px, defektes Bild; Wochen 2 und 5 per `file://` in Edge. Nicht jedes der 209 Bilder im Entwurf angesehen; die Qualität der automatischen Ausschnitte beurteilt der Projektinhaber.
- **Offen:** auffällige Ausschnitte melden (Bildname aus dem Band), dann Eintrag in `bilderliste.json` mit `von_hand: true`. Das echte Auslosungsprogramm mit gespeicherten Checklisten und `daten/gestaltung.js` steht weiter aus.
- Sicherungen lokal: `_backup/2026-12-05_vor_wochenauslosung/`.
- Nachtrag auf Wunsch des Projektinhabers: oberste Zeile im Kopf heißt jetzt „Am Wochenende in Frankfurt“ (zuerst mit Auslassungspunkten, die der Projektinhaber wieder streichen ließ) (`LAYOUT.md` Abschnitt 3; der Titel im Browser-Reiter ist unverändert). Sicherung: `_backup/2026-12-05_vor_kopfzeile/`.

### 05.12.: höchstens 4 Tipps

- **Entscheidung des Projektinhabers:** 3–4 Tipps statt 3–5, weil bei 5 am PC eine einzelne Kachel auf eine neue Zeile rutschte. Geändert: `RECHERCHE.md` (Abschnitte 9 und 10), `DATENFORMAT.md`, `LAYOUT.md` (Abschnitte 3 und 6). `BRIEFING.md` bleibt unverändert und nennt noch 3–5.
- Entwurf D: Tipps-Kacheln so breit wie in den anderen Bereichen, Reihe mittig. 4 Tipps: ab ca. 1150 px eine Reihe, darunter bis 600 px 2 × 2; 3 Tipps: ab ca. 900 px eine Reihe, am Tablet 2 + 1 mittig; Handy untereinander. Auch bei aktivem Tagesfilter mittig.
- Die Testdaten haben weiter 5 Tipps (`daten/` nicht verändert). Der Entwurf zeigt 4. **Auswahlregel von Claude, nicht ausdrücklich bestätigt:** Es fällt eine doppelt vertretene Rubrik am am stärksten besetzten Tag weg, bei Gleichstand der spätere Eintrag. 11.–13.12.: oben fehlt „Das Deutschlandherz“; 4.–6.12.: „Die 12 Cellisten“. Beide stehen weiter in ihrer Rubrik.
- Geprüft im Vorschau-Browser: beide Testwochen bei 375, 768, 1000, 1200 und 1600 px mit allen Tagesfiltern; der Fall mit 3 Tipps nur nachgestellt (eine Kachel ausgeblendet). Nicht per `file://` und nicht auf einem echten Handy geprüft. Entwürfe A–C unverändert.
- Beim Start dieses Schritts waren die Commits bis `5c49aeb` auf GitHub (`main` gleich `origin/main`); die „Offen: Commit“-Angabe im Abschnitt darunter ist damit erledigt.
- Sicherungen lokal: `_backup/2026-12-05_vor_tipps/`.

### 05.12.: Bildumwandlung abgeschlossen – alle 209 Bilder in `Bilder-webp/`

- **Voller Lauf** nach Durchsicht der Test-Prüfseite und Freigabe des Projektinhabers: 194 umgewandelt, 15 übersprungen (Testlauf), **0 Fehler**, 293 s. **Gesamtgröße 149,7 MB (156.929.626 Bytes)**, je Bild 249 bis 1.084 kB; alle 3168 × 1344. Die 2 JPG-Bilder (Buehne_Theater_16, Musik_Sonstige-Konzerte_04) ohne Auffälligkeiten.
- Bildstellen: 208 Bilder mit 8, eines mit 7 (Musik_Oper_02: großes leeres Bühnenbild; 2 der 7 Ausschnitte zeigen überwiegend Wand). Keines unter 6. 10 Bilder mit `weihnachten: true`.
- Gegenprobe: zweiter voller Aufruf überspringt alle 209 (2 s), Bilderliste bytegleich.
- Prüfseite mit allen 209 Bildern erzeugt; Stichproben durch Claude (Oper_02, JPG-Bilder). Eine Durchsicht aller 209 durch den Projektinhaber steht frei; gewünschte Änderungen trägt Claude mit `von_hand: true` ein.
- **Offen:** Commit (Vorschlag gemacht), Push nach Rückfrage (ca. 150 MB). Danach: Auslosungsprogramm und `daten/gestaltung.js`; Entwurf D auf `Bilder-webp/` umstellen (Vorschlag, nicht Teil dieser Aufgabe).

### 05.12.: Bildumwandlung – Programm geschrieben, Testlauf mit 15 Bildern

- Plan nach `BILDER.md` vom Projektinhaber freigegeben. Neues Programm **`werkzeuge/bilder_umwandeln.py`** (Umwandlung, Analyse, Bilderliste, Prüfseite); `.gitignore` um `werkzeuge/pruefseite_bilder.html` ergänzt.
- **Testlauf `--test`** (4 Beispielbilder + je Ordner 1 weiteres = 15): keine Fehler, alle mit 8 Bildstellen, zusammen 10,6 MB (11.076.362 Bytes), 21 s. Die WebP-Datei von Musik_Klassische-Konzerte_01 ist bytegleich mit der gewählten Testkopie.
- **Analyse angepasst:** Bei höchstens halber Überdeckung lagen Stellen oft dicht beieinander (zweimal Celli, zweimal Pianistin). Jetzt höchstens ein Viertel (Analyseversion 2). Der Neulauf rechnete nur die Stellen neu (2 s, keine neue Umwandlung).
- **Abweichung von `BILDER.md`, mit dem Plan freigegeben:** Feld `analyse_version` statt eines eigenen Schalters (in `BILDER.md` Abschnitt 7 nachgetragen). Der Testlauf schreibt direkt nach `Bilder-webp/`; der volle Lauf überspringt diese 15.
- Gegenprobe: zweiter Aufruf überspringt alle 15, Bilderliste bytegleich.
- Prüfseite im Browser der App angesehen (Vorschau-Server, Port 8765, Adresse `/werkzeuge/pruefseite_bilder.html`): Ausschnitte zeigen Menschen, Instrumente, Buden, Vitrinen; einzelne Stellen auf hellen Projektionswänden (Buehne_Theater_01). Beurteilung durch Claude, Durchsicht des Projektinhabers steht aus.
- Noch **nichts committet**. Sicherungen lokal: `_backup/2026-12-05_vor_bilder_umwandeln/`.
- Test-Prüfseite vom Projektinhaber durchgesehen: „passt soweit“; voller Lauf freigegeben (Abschnitt darüber).

### 05.12.: Briefing für die Bildumwandlung geschrieben

- Neue Datei **`bauplan/BILDER.md`**: Auftrag für eine eigene Sitzung. Ein Programm `werkzeuge/bilder_umwandeln.py` wandelt alle 209 Originale in WebP um (Originalgröße, Stufe 82, Verfahren 6, Farbprofil), analysiert jedes Bild (Mittelpunkt und 6–8 Bildstellen nach Detail und Kontrast) und schreibt `Bilder-webp/bilderliste.json`.
- **Vom Projektinhaber bestätigt (05.12.):** Ordner `Bilder-webp/` mit derselben Struktur wie `Bilder-Original/`, kommt ins Repo; nur neue oder geänderte Bilder umwandeln; nichts automatisch löschen; vom Programm erzeugte Prüfseite (nicht im Repo), erst nach deren Durchsicht committen; die 4 Bilder mit Werten von Hand dienen als Vergleich.
- Hinweis zur Größe: hochgerechnet ca. 150 MB im Repo. Ein späterer Lauf in der Cloud lädt das Repo zu Beginn herunter; das kostet Zeit, aber nach Kenntnisstand von Claude kein Kontingent, weil Claude die Bilder dabei nicht liest (in Schritt 7 zu prüfen).
- Davor committet: offene Änderungen der Entwurfs-Sitzung zur WebP-Entscheidung (`c0f6548`).
- Sicherungen lokal: `_backup/2026-12-05_vor_bilder_briefing/`.

### 05.12.: Bildformat entschieden – WebP in Originalgröße, Stufe 82

- **Entscheidung des Projektinhabers:** WebP in Originalgröße (3168 × 1344) mit Qualitätsstufe 82 „passt am besten“. Eingetragen in `LAYOUT.md` Abschnitt 13; ersetzt 2400 × 1018. Alle 209 Originale haben 3168 × 1344 (207 PNG, 2 JPG; nur Maße gelesen).
- Auf Wunsch den Bildumschalter wieder entfernt (Knopf, Tasten B und 1–4, `ansicht=`, Größenzeile im Band). Palette und Woche bleiben.
- Entwurf D zeigt jetzt die gewählte Fassung aus `test-webp/3168-q82/`; fehlt sie, das Original. `webp_testkopien.py` erzeugt nur noch diese Fassung. Nicht in Git.
- Die übrigen Testkopien (`test-webp/` oberste Ebene = 2400, `3168-q90/`) liegen noch lokal, werden nicht mehr gebraucht und wurden nicht gelöscht.
- Die zwei Abschnitte darunter beschreiben den Vergleich; der Umschalter darin besteht nicht mehr.
- Geprüft im Vorschau-Browser: alle 4 Bilder und die Bildkacheln laden die WebP-Fassung; fehlt eine Kopie, erscheint das Original; fehlt beides, verschwinden Bild und Bildkacheln. Nach diesem Umbau nicht per `file://` geprüft.
- Sicherungen lokal: `_backup/2026-12-05_vor_webp_entscheidung/`.

### 05.12.: WebP-Vergleich um Originalgröße erweitert

- Sichtprüfung des Projektinhabers: WebP 2400 ist etwas unschärfer als das Original. Auftrag: zusätzlich die 4 Bilder in Originalgröße 3168 × 1344 mit Stufe 82 und 90.
- Vier Ansichten in Entwurf D, Schaltreihenfolge seit 05.12. auf Wunsch: Original (ohne Zusatz), `ansicht=webp90`, `webp82`, `webp2400`. Knopf im gelben Band und Taste B schalten reihum, Tasten 1–4 direkt (Tasten 1–4 nicht verlangt, Zusatz von Claude). Neue Kopien in `test-webp/3168-q82/` und `test-webp/3168-q90/` (nicht in Git).
- Gemessen, 4 Bilder zusammen: Original 32.067.294 Bytes; 2400/82: 1.531.250; 3168/82: 2.809.448; 3168/90: 4.408.988. Hochgerechnet auf 209 Bilder (grob, aus nur 4): etwa 80, 150 und 230 MB.
- Geprüft: Vorschau-Browser (alle Ansichten laden die richtige Datei und Pixelgröße, gleicher Ausschnitt, Formular behält die Ansicht, 375 px) und per `file://` in Edge ohne Fenster. Schärfe nicht von Claude beurteilt.
- Sicherungen lokal: `_backup/2026-12-05_vor_webp_varianten/`.
- **Offen:** Wahl der Variante. Weicht sie von 2400 × 1018 ab, `LAYOUT.md` Abschnitt 13 ändern.

### 05.12.: WebP-Vergleich in Entwurf D

- Auftrag des Projektinhabers: Kopien der 4 Beispielbilder in WebP 2400 × 1018 als zweite Ansicht, umschaltbar im gelben Band, zur Sichtprüfung **vor** einer allgemeinen Umwandlung.
- `entwuerfe/d-farbwelten/webp_testkopien.py` erzeugt die Kopien in `test-webp/` (Pillow, Qualität 82, Verfahren 6, LANCZOS); Originale nur gelesen. `test-webp/` steht in `.gitignore`, die Kopien sind **nicht committet** (weicht auf Wunsch von „keine Kopie“ in `LAYOUT.md` Abschnitt 14 ab). Auf einem anderen Rechner erst das Programm ausführen.
- Gemessen: Originale zusammen 32.067.294 Bytes, Kopien 1.531.250 Bytes. Je Bild: Musik 346.972, Bühne 373.900, Feste 582.594, Ausstellung 227.784 Bytes.
- Umschalten per Knopf im gelben Band oder Taste B, ohne Neuladen (Scrollstelle und aufgeklappte Bereiche bleiben); `ansicht=webp` in der Adresszeile. Das Band zeigt die tatsächlich geladene Pixelgröße. Taste B war nicht verlangt (Zusatz von Claude).
- Geprüft: Vorschau-Browser (Wechsel, gleicher Ausschnitt, Formular behält die Ansicht, 375 px ohne seitliches Scrollen) und per `file://` in Edge ohne Fenster. Die Bildschärfe beurteilt der Projektinhaber.
- Sicherungen lokal: `_backup/2026-12-05_vor_webp_ansicht/`.
- **Offen:** Sichtprüfung; danach Qualität, Größe und ob eine Handy-Version nötig ist; dann das eigentliche Umwandlungsprogramm.

### 04.12.: Dreieck-Knopf zum Auf- und Zuklappen (zum Ausprobieren)

- Anlass (Projektinhaber): Beim zugeklappten Bereich ist nicht klar, dass man auf Filter oder Plus tippen soll; das Plus kann wie Schmuck wirken.
- Eingebaut in Entwurf D: Knopf mit Dreieck links neben „Alle“; Spitze unten = aufklappen, Spitze oben = zuklappen. Verhält sich wie der Titel (Unterfilter springt beim Zuklappen auf „Alle“). Das Plus/Minus am Titel bleibt.
- **Von Claude ergänzt, nicht ausdrücklich bestätigt:** derselbe Knopf auch bei den Bereichen ohne Filter (links neben dem Untertitel) und bei den Tipps (unter dem Titel).
- Noch nicht in `LAYOUT.md` übernommen, solange es ein Versuch ist.
- Geprüft im Vorschau-Browser: alle fünf Bereiche, Klick und Eingabetaste, 375 und 1200 px.
- Sicherungen lokal: `_backup/2026-12-04_vor_dreieckknopf/`.

### 04.12.: Auswahlfeld im gelben Band von Entwurf D

- Auftrag des Projektinhabers: drei Knöpfe für die Palettendatei (`basis`, `wada`, `wada108`), Zahlenfeld „Woche“ und Knopf „Anzeigen“. Nur Testhilfe, nicht für die Live-Version.
- Die Wahl steht danach in der Adresszeile; `daten`, `zustand`, `schrift` bleiben erhalten, `welten` wird entfernt. Leeres Feld = Startwert aus der Wochenend-Kennung. Das gelbe Band nutzt jetzt ebenfalls die gewählte Schrift.
- Geprüft: Bedienung per Klick im Vorschau-Browser; per `file://` in Edge ohne Fenster (Formular ausgelöst); 375 px ohne seitliches Scrollen.
- Sicherungen lokal: `_backup/2026-12-04_vor_testauswahl/`.

### 04.12.: drei Schrift-Kandidaten in Entwurf D

- **Entscheidung des Projektinhabers (04.12.): Schrift ist TeX Gyre Adventor.** Im Entwurf ist sie Standard; die anderen Kandidaten bleiben dort vorerst umschaltbar. Die Palettendatei ist noch offen. (Entschieden am 08.12.: WADA Extended.)

- Mit Zustimmung: 31 Seitenabrufe zu Lizenzen, Schnitten und Größen (Helfer `web-fetch`; GUST, CTAN und Spiegelserver, GitHub), danach Download von 7 Dateien (zusammen 582.584 Bytes; Größen wie angekündigt).
- Abgelegt in `entwuerfe/d-farbwelten/schrift/` mit Lizenzdateien und `HERKUNFT.md`; Schriftdateien unverändert. TeX Gyre Adventor 2.609 (GUST Font License, nur Normal und Fett aus dem Paket), Jost (OFL 1.1, variable Datei von Google Fonts), Outfit (OFL 1.1; Projekt seit 02/2025 archiviert). Die Lizenzdateien wurden gelesen; kein geschützter Schriftname (Reserved Font Name) bei den OFL-Schriften.
- Umschalter `schrift=adventor` (Standard), `jost`, `outfit`, `geraet` (installierte Century Gothic, nur zum Vergleich); Regeln in `schriften.css`.
- **Geprüft:** alle 110 verschiedenen Zeichen aus beiden Testdateien und die Sonderzeichen in Normal und Fett vorhanden (alle drei, Vorschau-Browser); 375, 768, 1200 px ohne seitliches Scrollen und ohne übergelaufene Texte; per `file://` in Edge ohne Fenster sichtbar verschiedene Schriften.
- **Beobachtungen (Sichtung durch Claude):** Adventor kommt Century Gothic am nächsten; bei kleiner Schrift unter Windows etwas ungleiche Buchstabenabstände, Knopftext sitzt leicht hoch. Jost wirkt kräftiger. Outfit läuft am schmalsten. Dateigrößen: Adventor 355 kB (2 Dateien), Jost 135 kB, Outfit 57 kB.
- **Noch offen:** Wahl der Palettendatei (erledigt am 08.12.: WADA Extended); Feinschliff bei Adventor (Knopftext sitzt leicht hoch).
- Sicherungen lokal: `_backup/2026-12-04_vor_schriften/`.

### 04.12.: Entwurf D „Farbwelten“ gebaut (ohne Schriftauswahl)

- Plan freigegeben vom Projektinhaber; Schritte 1–4 umgesetzt in `entwuerfe/d-farbwelten/`. Link und Erklärung der Testschalter in `entwuerfe/index.html`.
- Dateien: `index.html`, `stil.css`, `app.js` (Anzeige, Filter), `farben.js` (Zufall, Auslosung, Kontrast), `bilder.js` (4 Beispielbilder mit Mittelpunkt und je 8 Bildstellen, von Hand), `paletten.js` (erzeugt mit `paletten_erzeugen.py` aus den drei Palettendateien).
- Testschalter: `palette=basis|wada|wada108` (Standard `wada`), `woche=`, `welten=`, `daten=11|04`, `zustand=`, dazu `bilder=kaputt`. `schrift=` fehlt noch.
- Schrift vorläufig: die auf dem Rechner installierte Century Gothic (nicht mitgeliefert), sonst Ersatz des Geräts.
- **Mit dem Plan freigegeben (in `LAYOUT.md` nicht geregelt):** Jeder Bereich mit Bildkacheln hat mindestens eine, sobald es eine Veranstaltung gibt. Sonst eine je 4 Veranstaltungen, zufällig im Viererblock.
- **Von Claude festgelegt, nicht ausdrücklich bestätigt:** neutrale Schrift `#050505` / `#FFFFFF` (weichere Töne verfehlen bei mittelhellen Flächen 4,5 : 1); große Schrift (Überschriften, Datum, Titel) darf farbig bleiben ab 3 : 1; Titel in Großbuchstaben wie Vorlage 2; Seitenende in den Farben des letzten Bereichs; auch „Tipps“ lässt sich zuklappen; Testband oben nennt Palette, Startwert und Farbwelten.
- **Geprüft** (Vorschau-Browser): Breiten 375, 768, 1200 px ohne seitliches Scrollen; Raster 1 / 2 / 4 Spalten; für das Wochenende 11.–13.12. Zahlen und Trefferzahlen für alle Tages- und Unterfilter gegen die Daten (keine Abweichung); keine zwei Bildkacheln nacheinander; keine gleichen Nachbarfarben bei „Alle“; Zuklappen setzt den Unterfilter zurück; Zustände per Adresszeile; defektes Bild entfernt Trennbild und Bildkacheln; Kontrast aller Flächen aller drei Paletten rechnerisch mindestens AA. Per `file://` in Edge ohne Fenster: Inhalte und Bildkacheln werden erzeugt (Aussehen dort nicht angesehen).
- **Neutrale Ausnahme bei normaler Schrift** (rechnerisch, alle Farben als Fläche): `basis` 161 von 240, `wada` 103 von 240, `wada108` 266 von 432. Die Konsole listet die in der Auslosung verwendeten Fälle.
- **Nicht geprüft:** echtes Handy, iPhone/Safari (feststehende Bilder), andere Breiten dazwischen von Hand, Vorlesehilfe, vollständige Tastaturbedienung (nur Tagesfilter), „Bewegung reduzieren“.
- **Beobachtungen zum Entscheiden:** „Sonstige Veranstaltungen“ mit nur einem Eintrag steht am PC links mit viel freier Fläche; bei `wada108` (3 Kachelfarben) liegen am PC öfter gleiche Farben übereinander; bei 2 Spalten haben die Kacheln viel Luft; einzelne Ausschnitte zeigen wenig (Bühnenbild).
- Sicherungen lokal: `_backup/STATUS_vor_entwurf_d.md`, `_backup/entwuerfe_index_vor_entwurf_d.html`.

### 04.12.: Layoutkonzept besprochen, Layout-Briefing geschrieben

- Grundlage: Layout-Konzept des Projektinhabers (Word, v01, gespeichert 04.12. 12:09, bleibt lokal). Alle Entscheidungen dazu stehen in **`bauplan/LAYOUT.md`**; sie ergänzt Briefing Abschnitt 9 und geht bei Abweichungen vor.
- Wix-Vorlagen 1875 und 2334 („Info“) im Browser der App angesehen (PC- und Handy-Ansicht, Cookies abgelehnt); Beschreibung in `LAYOUT.md` Abschnitt 2.
- **Kernpunkte (alle vom Projektinhaber bestätigt):** fünf Bereiche (Kopf mit Tipps, Musik, Bühne, Sonstige Veranstaltungen, Gerade laufen) mit je eigener, wöchentlich ausgeloster Farbwelt; Signalfarbe als Bereichshintergrund; davor je ein feststehendes Schwarz-Weiß-Bild mit KI-Zeichen; Veranstaltungen als gleich große Kacheln ohne Fugen (Handy 1 Spalte, sonst hochkant); ca. 20 % Bildkacheln mit Ausschnitten in Originalfarbe, jeweils an die Veranstaltung davor gebunden; Unterfilter nur bei Musik und Bühne; Ausstellungen als Liste; Rubrik als kleine Zeile; Quelle bei jeder Veranstaltung; kein „draußen“.
- **Weitere Entscheidungen:** Schriftfarbe automatisch nach Kontrast, notfalls fast Schwarz/Weiß; Layout-Entscheidungen gehen den Anweisungen der Palettendateien vor; freie, Century-Gothic-ähnliche Schrift im Repo (2–3 Kandidaten zum Vergleich); Bilder als WebP 2400 × 1018 in einer Größe; Bildstellen werden einmal beim Umwandeln gemessen und in einer Bilderliste gespeichert; Weihnachtsmarktbilder nur November bis Januar; Auslosung durch ein kleines Programm, Ergebnis in `daten/gestaltung.js`.
- **Palettendateien freigegeben:** Alle drei (`COLOR_PALETTES.md`, `COLOR_PALETTES_WADA_EXTENDED.md`, `COLOR_PALETTES_WADA_ORIGINAL_108.md`) kommen ins Repo (Entscheidung des Projektinhabers). Eintrag in `.git/info/exclude` auskommentiert (Sicherung `_backup/exclude_vor_paletten_freigabe`).
- Sicherung der vorherigen STATUS-Datei: `_backup/STATUS_vor_layoutbriefing.md`.

### 04.12.: Word-Dateien bleiben lokal

- **Entscheidung des Projektinhabers:** Word-Dateien kommen nicht ins Repo. Das gilt auch für das Layout-Konzept.
- Eingetragen in `.gitignore` (`*.doc`, `*.docx`, dazu Sperr- und Zwischendateien `~$*`, `~WRL*.tmp`). Am 04.12. war keine solche Datei im Repo oder in dessen Geschichte.
- Folge: Word-Dateien sind nicht über GitHub gesichert.

### 04.12.: Bilder – WebP entschieden, Umwandlungsprogramm vorgemerkt

- **Entscheidung des Projektinhabers:** Für das Web wird das Format **WebP** verwendet.
- **Aufgabe (noch nicht begonnen):** ein kleines Programm schreiben, das die Ordner mit den Originalbildern in `Bilder-Original/` spiegelt und die Bilder dabei in WebP umwandelt.
- **Genaue Formate und Größen werden besprochen, wenn das Layout geklärt ist.** Erst danach den ganzen Bestand umwandeln. (Seit 04.12.: 2400 × 1018 in einer Größe, Bilderliste mit Bildstellen; siehe `LAYOUT.md` Abschnitt 13.)
- **Entscheidung des Projektinhabers:** zuerst ein fester Bildervorrat; später soll ein wöchentlicher Lauf über den MCP-Konnektor von Magnific neue Bilder liefern. Der Konnektor ist vorher auszuprobieren.
- Technik (lokal geprüft am 04.12.): Python 3.14.3 mit Pillow 12.1.1 und WebP-Unterstützung vorhanden; Cloud ungeprüft.
- **Noch nicht beschlossen (aus der Besprechung):** Zielordner `Bilder-webp/` (kommt auf GitHub, erst nach Sichtprüfung committen); nur neue oder geänderte Bilder umwandeln; nichts automatisch löschen; Bilderliste miterzeugen, weil das Dashboard keine Ordner auslesen kann.
- **Layout-Idee des Projektinhabers (am 04.12. besprochen, umgesetzt als feststehende Bilder und Bildkacheln in `LAYOUT.md`):** ein Header-Bild über die ganze Breite und an anderen Stellen Ausschnitte daraus. Einschätzung von Claude: machbar; Positionen besser in Prozent, je Bild eigene Ausschnittpunkte oder fester Bildaufbau; für starke Vergrößerungen eventuell die volle Originalbreite nötig.

### 04.12.: Nachlauf für das Wochenende 4.–6.12. (Frage nach einem Zeitfenster)

- Auftrag des Projektinhabers: Recherche rund 20 Stunden nach dem Lauf vom 3.12. wiederholen und Unterschiede zeigen. Anlass: Überlegung, den Wochenlauf schon in der Nacht zum Mittwoch zu starten.
- Neue Datei `daten/wochenende_2026-12-04_nachlauf.js` (71 Einträge mit `hr`-Nachtrag, 5 Tipps, Format geprüft, keine Quellenfehler). Der Stand vom 3.12. ist unverändert.
- Anzahl (3.12. → 4.12.): Klassik 4 → 4, Oper 2 → 2, Sonstige Konzerte 1 → 3, Theater 10 → 9, Kabarett und Comedy 8 → 7, Bühne Sonstiges 4 → 4, Feste 1 → 1, Ausstellungen 41 → 41.
- Unterschiede: neu am So 6.12. „Drei Haselnüsse für Aschenbrödel“ (15:00, 18:30) und „German Gents“ (15:00), beide Alte Oper. Jetzt ausverkauft: „Andere Leute“ (Fr), „Christian Ehring“ (Sa).
- **Befund Alte Oper: kein 72-Stunden-Fenster, sondern eine Liste mit nur etwa den nächsten 10 Terminen.** An beiden Tagen genau 10; die 3 Termine vom Donnerstag fielen weg, 3 Sonntagstermine rückten nach. Frühere Messpunkte (letzter Tag der Liste): Fr 27.11. → 3.12.; Mo 30.11. → 5.12.; Do 3.12. → So 6.12. 12:00; Fr 4.12. → So 6.12. 18:30. Blättern und Filtern sperrt die robots.txt.
- Folgerung für einen Lauf in der Nacht zum Mittwoch (**Einschätzung, nicht erprobt**): Die Alte-Oper-Liste würde das Wochenende vor allem im Advent wahrscheinlich nur teilweise oder gar nicht erreichen; damit fehlt auch der Abgleich für `proarte` und `museumsgesellschaft`. Die meisten anderen Quellen zeigen Monate oder Spielzeiten. Komödie-Detailseite: am 3.12. Termine bis 9.12., am 4.12. bis 10.12. (nur zwei Messpunkte). Ausverkauft-Stände ändern sich kurzfristig.
- **Vorschlag von Claude, nicht beschlossen:** Hauptlauf Mittwoch, dazu am Freitag ein kurzes Update (Alte Oper und Ausverkauft-Stände).
- **`hr` nachgeholt:** Zuerst ausgelassen, weil Programmversion 2.1.334 nicht freigegeben war. Nur-Lese-Prüfung der Programmdatei: `Claude-User` vorhanden (2 Fundstellen), `ClaudeBot` in keiner Schreibweise; keine Messung im Netz. Der Projektinhaber hat am 04.12. freigegeben; `RECHERCHE.md` (Tabelle) und `QUELLEN.md` (hr-Bedingung 1) ergänzt. Danach `robots.txt` und Monatsliste (`offset=79814`) abgerufen; „Winterträume“ unverändert.
- Zur Kennung: Laut Programmcode lautet sie `Claude-User (claude-code/<Version>; +https://support.anthropic.com/)`; die Version setzt das Programm selbst. Die `robots.txt` des `hr` (Stand dort 19.05.2026) nennt nur Namen ohne Versionsnummern: `claudebot` ist gesperrt, `Claude-User` hat keinen eigenen Eintrag. Die Versionsliste ist eine eigene Vorsichtsregel des Projekts.
- **Regel geändert (Entscheidung des Projektinhabers, 04.12.):** Statt der Versionsliste wird vor jedem `hr`-Lauf das Programm geprüft (`Claude-User` vorhanden, `claudebot` nicht); Version und Ergebnis kommen ins Protokoll (`RECHERCHE.md` Abschnitt 4, `QUELLEN.md` hr-Bedingung 1). Befehle am 04.12. ausgeführt: bestanden (2 / 0). Gegenprobe: Eine nicht vorhandene Datei ergibt ebenfalls 0, deshalb muss die erste Zahl mindestens 1 sein. Die Cloud bleibt für `hr` gesperrt, bis Schritt 7 sie prüft.
- Zusammen 28 Seitenabrufe, 2 Suchen, keine Ablehnung, 1 Seite mit 404; 3 Detailseiten. `daten/feste_termine.json` unverändert.
- Sicherungen der vorherigen Dateien lokal: `_backup/` mit Zusätzen `_vor_nachlauf_protokoll`, `_vor_hr_2.1.334` und `_vor_hr_regel`.

### 03.12.: dritter Testlauf für das Wochenende 11.–13.12.

- Auftrag des Projektinhabers: Ergebnisse für den 11.–13.12. zeigen, sonst recherchieren. Vorhanden war nur der Klassik-Test vom 29.11.; die Entwürfe zeigen unter diesem Datum die verschobenen Daten vom 27.–29.11.
- Neue Datei `daten/wochenende_2026-12-11.js` (72 Einträge, 5 Tipps). Die anderen Datendateien sind unverändert.
- Anzahl: Klassik 5, Oper 3, Sonstige Konzerte 5, Theater 10, Kabarett und Comedy 5, Bühne Sonstiges 2, Feste 1, Ausstellungen 41. Kein „Auszug“, keine Quellenfehler.
- Nur 2 neue Seitenabrufe (Detailseiten), keine Suchen. Alles Übrige aus den am selben Tag für den 4.–6.12. gelesenen Seiten.
- Gegenüber dem Klassik-Test: Klassik 4 → 5 (neu: Konzert in der Volksbühne), Oper 2 → 3 („Die Nacht vor Weihnachten“ jetzt mit Restkarten).
- **Einschränkungen:** Lauf 8 Tage vor dem Wochenende; Alte-Oper-Liste nur bis 6.12.; Komödie nur als Laufzeit; Angaben nicht am Original geprüft.
- Der terminierte Nachtest des Abgleichs mit der Alten Oper (ca. 9.–11.12.) steht weiter aus.

### 03.12.: zweiter Testlauf für das Wochenende 4.–6.12.

- Auftrag des Projektinhabers: Testdaten eines weiteren Wochenendes, zum Beispiel für Layoutentwürfe.
- Neue Datei `daten/wochenende_2026-12-04.js` (gleiches Format, 71 Einträge, 5 Tipps). `daten/wochenende.js` (27.–29.11.) ist unverändert; Protokollzeile in `daten/protokoll.md`; `daten/feste_termine.json` unverändert.
- Anzahl: Klassik 4, Oper 2, Sonstige Konzerte 1, Theater 10, Kabarett und Comedy 8, Bühne Sonstiges 4, Feste 1, Ausstellungen 41. Kein „Auszug“, keine Quellenfehler.
- Verbrauch an Abrufen: 28 Seitenabrufe (über den Helfer `web-fetch`, Programmversion 2.1.330), 2 Suchen, keine Ablehnung, 1 Seite mit 404; 3 Detailseiten.
- Erstmals in einem ganzen Lauf angewendet: Abgleich mit der Alten Oper (1 Zusammenführung), die neuen Klassikquellen, English Theatre, Museen als Ergänzung.
- **Befunde (Regeln nicht geändert):**
  - Die Alte-Oper-Liste reichte am Do 3.12. nur bis So 6.12., 12:00; das Wochenende galt als nicht abgedeckt. Spätere Sonntagstermine dort können fehlen.
  - „Sonstige Konzerte“ nur 1 Eintrag; beide Jazzkeller-Termine waren ausverkauft.
  - Die Liste von `neuestheater` nannte keine Gattung; zwei Einträge wurden nach Vorwissen als `kabarett` eingeordnet. Dafür gibt es keine ausdrückliche Regel.
  - Komödie: „Kalter weißer Mann“ weggelassen (Laufzeit ohne Jahr, Detailseite 404).
  - Die Ticketseite des English Theatre (ca. 45.500 Zeichen) kam laut Helfer vollständig.
- Nicht geprüft: Angaben am Original (keine Stichproben); Darstellung in den Entwürfen. Die Entwürfe laden weiterhin nur `daten/wochenende.js`; für die neuen Daten wäre eine Umstellung in `entwuerfe/` nötig (`testdaten.js` verschiebt Daten um 14 Tage).
- Sicherung der vorherigen Dateien lokal: `_backup/` mit Zusatz `_vor_testlauf_1204`.

### 01.12.: Originalbilder umbenannt und von Git ausgeschlossen

- 209 Bilder in `Bilder-Original/` (207 PNG, 2 JPG, ca. 1,6 GB) umbenannt nach Ordner_Unterordner_Nummer, z. B. `Buehne_Theater_01.png`; Nummern je Ordner ab 01. Geprüft: Anzahl, Namensschema, lückenlose Nummern, unveränderte Inhalte (Prüfsummen). Die Bilder wurden nicht angesehen.
- Sicherung mit alten Namen und Zuordnungsliste `umbenennung.csv` nur lokal: `_backup/2026-12-01_172330_vor_bilder_umbenennen/`.
- **Entscheidung des Projektinhabers:** `Bilder-Original/` bleibt lokal (in `.gitignore`). Für das Web werden später verkleinerte Kopien in einem eigenen Ordner erstellt, der auf GitHub kommt. Format seit 04.12.: WebP (oben); Ordnername und Bildgrößen sind noch offen.
- Die Originale sind damit nicht über GitHub gesichert.

### 01.12.: English Theatre aufgenommen

- Neue Quelle `englishtheatre` (`QUELLEN.md`, Regeln in `RECHERCHE.md` Abschnitte 3, 4 und 7). **Die Regel ist noch in keinem Lauf erprobt.**
- Prüfung: 9 von höchstens 10 Abrufen, 1 von 2 Suchen, keine Ablehnung. Termine als Tabelle lesbar. Impressum verlangt Zustimmung für Texte, Textteile und Bildmaterial; Termindaten nennt es nicht.
- **Entscheidung des Projektinhabers:** aufnehmen, nur Fakten, eigene Worte. **Keine Bilder** ohne vorherige Zustimmung des Theaters.
- Testdaten: „Kinky Boots“ in `buehne_sonstiges` (Musical) nur als Laufzeit bis 21.03.2027. Einzelne Vorstellungen am 27.–29.11. sind nicht belegt (Terminliste begann am 1.12.). Damit 67 Einträge.
- Die Layoutarbeit unten ist davon nicht berührt; die Zahlen zum Tagesfilter vom 30.11. gelten für den Stand mit 66 Einträgen.

### 01.12.: Bildregeln von vier Häusern geprüft

- Klarstellung des Projektinhabers zu den Bildern: einzelne Veranstalterbilder **beim jeweiligen Termin** im Inhaltsblock (nicht als Schmuck des Layouts), möglichst 1–2 Quellen je Block (Musik, Theater, Feste, Ausstellungen).
- 16 von höchstens 18 Abrufen, keine Suchen. **Alte Oper und Volksbühne: nur mit Zustimmung** (Pressebilder nur für journalistische Berichterstattung). **Bürgerstiftung und Komödie: keine Regel gefunden** (das ist keine Erlaubnis). Einzelheiten in `QUELLEN.md`.
- Bei keiner Quelle ist eine Erlaubnis zur Bildnutzung dokumentiert.
- **Entscheidung:** keine Bilder der Veranstalter, keine Genehmigungs- oder Musteranfragen (zu aufwändig bei privater Nutzung). Angedacht sind selbst erstellte KI-Bilder; **das Konzept überlegt der Projektinhaber noch.**
- **Entscheidung:** `alteoper` und `volksbuehne` bleiben trotz der Klausel „Downloads und Kopien nur privat, nicht kommerziell“ Terminquellen: nur Termine, keine Kopien der Seiten; Restrisiko in Kauf genommen (nicht rechtlich geprüft).
- Einordnung zur Nutzung: Gedacht ist das Dashboard für den privaten Gebrauch in der Familie. Repo und spätere GitHub-Pages-Seite sind technisch trotzdem öffentlich abrufbar.

### 30.11.: Schritt 5, erster Teil – Bildtabelle und drei Entwürfe

**Schritt 5, erster Teil (30.11.): Bildtabelle und drei Entwürfe.**

- Bildprüfung: 21 von höchstens 21 Abrufen, alle HTTP 200. Bildadressen je Eintrag: ja bei 6 Quellen, nein bei 8 (darunter `hr` und `oper`), nicht feststellbar bei 6. Tabelle in `QUELLEN.md`. Keine Quelle mit dokumentierter Erlaubnis zur Bildnutzung.
- Nebenbefund: Die Alte-Oper-Liste reichte am Mo 30.11. laut Helfer bis 5.12.
- Entwürfe geprüft: Tagesfilter Fr/Sa/So (51/48/50 Einträge, stimmt mit den Daten überein, nach Uhrzeit sortiert), Bilder erst beim Aufklappen, defektes Bild verschwindet, Zustände Auszug, Quellenausfall, Pause, leer, unvollständig, nicht aktuell. In Edge per `file://` und in 375 und 1200 px Breite ohne Fehler und ohne seitliches Scrollen; die geprüften Farbpaare erfüllen die Mindestkontraste.
- Nicht geprüft: echtes Handy, andere Browser als Edge und Vorschau-Browser, Vorlesehilfe, Tastaturbedienung von Hand, echte fremde Bilder.
- Zum Ansehen im Browser der App: Vorschau-Server `entwuerfe` aus `.claude/launch.json` (nur auf diesem Rechner erreichbar, über `.git/info/exclude` ausgeschlossen).

### Früherer Schritt (29.11.)

**Vier Museen als Ergänzung zu `museumsufer` aufgenommen** am 29.11. (nach der Prüfung, Ergebnis unten): `staedel`, `schirn`, `liebieghaus`, `historischesmuseum`. Nur die Regeln sind eingebaut; nichts davon ist erprobt, die Testdaten sind unverändert. Davor am selben Tag: Test des Klassik-Blocks. Push-Stand zeigt `git status -sb`.

### Plan Schritt 5 (freigegeben am 30.11.2026)

- Drei Varianten in `entwuerfe/` mit gemeinsamer Datenlogik, orientiert an drei Wix-Vorlagen des Projektinhabers (nur Stil, keine Bilder, Grafiken oder Texte von dort): A „Programm“ (`.../view/html/1875`), B „Kacheln“ (`.../2334`), C „Nachtliste“ (`.../wh-1276`), jeweils unter `https://de.wix.com/website-template/view/html/`.
- Für alle: Reihenfolge nach Briefing Abschnitt 9, Tipps offen, Rubriken zunächst zu, Handy zuerst (375 px), Tagesfilter zum Ausprobieren, höchstens 5 beschriftete Platzhalter statt fremder Bilder, `noindex`, Doppelklick, keine fremden Schriften oder Programme.
- Testdaten: Stand 27.–29.11.; nur in der Anzeige um 14 Tage verschoben (alle Datumsfelder), durch ein Testskript in `entwuerfe/`, das nicht in die Live-Version kommt. `daten/` bleibt unverändert. Kennzeichnung „Testdaten, Daten verschoben“. Der Klassik-Stand 11.–13.12. wird nicht verwendet.
- Zustände, die live vorkommen (Auszug, Quellenausfall, Pause, leere Rubrik), nur über einen Zusatz in der Adresszeile auslösen, kein sichtbarer Knopf.
- `bauplan/COLOR_PALETTES.md` noch nicht verwenden; Farben nah an den Vorlagen. Diese Datei und das Layout-Word-Dokument bleiben lokal (ausgeschlossen über `.git/info/exclude`, gilt nur für diese Kopie). **Überholt am 04.12.:** Die Palettendateien kommen ins Repo; Word-Dateien bleiben lokal über `.gitignore`.
- Danach gemeinsam wählen, dann Tagesfilter und Bilder entscheiden.

### Prüfung Museumsufer-Ersatz (29.11.2026)

Freigegeben: höchstens 22 Seitenabrufe und 3 Suchen, Schirn als Ausnahme von „Ausgeschlossen“. Verbraucht: 22 Abrufe, 2 Suchen, keine Ablehnung (403). Danach 1 weiterer freigegebener Abruf (deutsche Liste Historisches Museum), zusammen 23. Abrufe über den Helfer `web-fetch`, Programmversion 2.1.330. Einzelheiten je Haus in `QUELLEN.md`.

| Punkt | Ergebnis |
|---|---|
| Lesbar | Städel, Schirn (über die Startseite), Liebieghaus, Historisches Museum (deutsche Liste nachgeprüft: lesbar, 15 Einträge; „Damals 1410“ fehlte darin) |
| Nicht lesbar | MMK |
| Ersatz | **Nein:** höchstens 7 von 37 Ausstellungen der Testdaten abgedeckt |
| Abweichungen | zwei Enddaten anders als bei `museumsufer` |
| Ablauf-Abweichung | Beim Historischen Museum wurde das Impressum ohne `www` gelesen, bevor die robots.txt dieser Variante geprüft war (nachgeholt: keine vorhanden) |

**Entscheidung des Projektinhabers (29.11.):** `museumsufer` wird genutzt, Restrisiko bewusst in Kauf genommen; nur Angaben zu Ausstellungen Dritter, keine eigenen Inhalte des Anbieters; Quellenlink an der jeweiligen Stelle. Begründung und Einschränkungen in `QUELLEN.md`. Eingebaut in `QUELLEN.md`, `RECHERCHE.md` (Abschnitt 8) und `DATENFORMAT.md`. In den Testdaten haben alle 37 Ausstellungen schon einen Quellenlink.

**Weitere Entscheidungen (29.11.):**

- Aus `museumsufer` werden nur die Ausstellungsdaten der Liste übernommen. Die kurze Inhaltsangabe schreibt Claude selbst; kein Text von dort.
- Städel, Schirn, Liebieghaus und Historisches Museum ergänzen `museumsufer`. Im Wochenlauf damit 5 statt 1 Listenabruf in Block F.

**Von Claude ergänzt, am 30.11.2026 alle vom Projektinhaber bestätigt** (`RECHERCHE.md` Abschnitte 7 und 8):

- Auch Inhaltsstichworte aus der Liste von `museumsufer` dienen nicht als Grundlage der Kurzbeschreibung, und es wird kein Vorwissen verwendet. (Dass die Beschreibung ohne vorhandene Information leer bleiben kann, hat der Projektinhaber am 29.11. bestätigt: Der Titel ist oft aussagekräftig genug.)
- Zusammenführen: gleiches Haus und Titel; Link zum Museum; bei Abweichung gilt das Haus; Fehlendes aus `museumsufer`.
- Einträge, die nur bei `museumsufer` stehen, bleiben. Dauerausstellungen aus den Hauslisten werden nicht aufgenommen. Ohne Ortsangabe gilt der Hausname als Standard-Ort.

**Offen zu den Testdaten:** Die 37 Kurzbeschreibungen vom 27.11. stammen aus dem Lauf vor dieser Regel und sind nicht daraufhin geprüft.

### Ergebnis Klassik-Test (29.11.2026)

13 von höchstens 17 Seitenabrufen, keine Suchen, keine Ablehnung; 4 Detailseiten. Abrufe über den Helfer `web-fetch`. Programmversion laut Umgebung der Sitzung 2.1.330. (`claude --version` im Terminal nennt 2.1.138: eine andere Installation, mit der die Sitzung nicht läuft.)

| Punkt | Ergebnis |
|---|---|
| Klassik | **4:** Preisträgerkonzert (`drhochs`, Fr 17:00), Mahler 2 (`hr`, Fr 20:00), 4. Sinfoniekonzert (So 11:00) und Weihnachts-Chorkonzert (So 19:30), beide Alte Oper. Samstag: keiner |
| Oper | 2: Le roi Arthus (Sa), Un ballo in maschera (So) |
| Alte Oper | Liste (10 Termine) nur bis 3.12., Wochenende nicht abgedeckt; **Abgleich nicht prüfbar** |
| Prüfsteine | 1–3 und 5 erfüllt; 4 (Gregory Porter fehlt) erfüllt, aber wenig aussagekräftig; 6 erfüllt, soweit ohne Abgleich prüfbar; 7: vier Treffer |
| `hr` | robots.txt unverändert günstig; ein Abruf mit `offset=79814` genügte. Dezember: 8 Konzerte gezählt (am 27.11. 9 notiert, Ursache unklar); jeder Tages-Link hat einen Eintrag |
| Stichproben | Der Projektinhaber hat die Seiten zum 4. Sinfoniekonzert und zum Preisträgerkonzert gesichtet: Angaben stimmen überein. Übrige Einträge nicht am Original geprüft |

**Beschlossen am 29.11. (alle fünf Vorschläge, eingebaut in `RECHERCHE.md`):**

1. `drhochs`: Preisträgerkonzerte von Wettbewerben für klassische Instrumente → `klassik`, sofern die Seite keine andere Gattung nennt (bewusste Annahme).
2. Sinfoniekonzerte: Uhrzeit nach der Alten Oper zuerst aus dem `oper`-Spielplan, erst dann Detailseite.
3. Familienkonzerte als Kinderangebot weglassen und protokollieren. Das ersetzt bei Auslegung 1 (unten) den Teil, nach dem ein Familienkonzert mit Ortsbeleg möglich wäre.
4. Streams weglassen und protokollieren.
5. `hr`: als Titel nur den Konzerttitel, ohne Reihenzeile.

### hr-Prüfung (27.11.2026, 8 Abrufe, alle freigegeben und verbraucht)

| Weg | Ergebnis |
|---|---|
| Saison-Übersicht | vollständig lesbar, **keine Konzertliste** |
| `indexsitemap.nc.xml` → `sitemap.nc.xml` | 642.539 Zeichen, ca. 40.000 wörtlich. Einträge nur mit Adresse und `lastmod`, kein Datumsfeld für Konzerte. Bei den 5 geprüften Detailseiten entsprach `lastmod` dem ersten Konzerttermin (Beobachtung, nicht dokumentiert) |
| RSS / iCal | auf keiner gelesenen Seite ein Link gefunden; Angaben im Seitenkopf zeigt der Abruf nicht, daher nicht ausgeschlossen |
| Detailseiten (5 geprüft) | **Konzertdaten vollständig im wörtlichen Teil**: Datum mit Jahr, Uhrzeit, Spielstätte mit Adresse, Programm; gleicher Aufbau. Der zusammengefasste Rest war nachweislich unzuverlässig |
| Wochenende 27.–29.11. | in Frankfurt: Fr 27.11. 20:00 „Coriolan“, hr-Sendesaal; So 29.11. Wiesbaden (zählt nicht). Vollständigkeit durch den offset-Test belegt (soweit die Monatsseite alles führt) |

#### offset-Test (27.11.2026, 3 von höchstens 5 Abrufen)

Der Web-Abruf hat die Eingabe `offset` (Zeichenposition zum Weiterlesen, im Programmcode 2.1.330 belegt). Die frühere Annahme, ein Versatz sei nicht vorgesehen, war falsch.

| Abruf | Ergebnis |
|---|---|
| November, `offset=39907` | wörtlich 39.907–79.814: nur Navigation; Rest zusammengefasst |
| November, `offset=79814` | wörtlich bis Seitenende (ca. 47.900 Zeichen), **14 Konzerte** mit Datum, Uhrzeit, Ort, Link; passt 1:1 zu den 14 Tages-Links der Seite |
| Dezember, `offset=79814` | wörtlich bis Seitenende, **9 Konzerte** |

- Prüfstein bestanden: Coriolan, Fr 27.11., 20:00, hr-Sendesaal (in Testdaten, auch als Tipp).
- Jahr steht nicht in den Einträgen (ergibt sich aus der Monatsadresse); ein Eintrag je Termin; Vergangenes bleibt stehen; nach Datum sortiert; auch Konzerte außerhalb Frankfurts; Verschobenes als „Konzert Verschoben!“.
- Genaue Anfangsposition der Liste und damit der Spielraum **nicht gemessen**. Warum hier mehr als ca. 40.000 Zeichen ungekürzt kamen, ist unklar. Nur an einem Tag getestet; Cloud ungeprüft.

#### hr-Regel

**Beschlossen und eingebaut** am 27.11.2026 (`RECHERCHE.md` Abschnitt 4, `QUELLEN.md`). Nachlese-Rückfälle und Cloud ungetestet.

### Klassik Stufe 1 – Sichtung (27.11.2026, 5 Suchen, 15 Abrufe, verbraucht)

robots.txt: bei allen vier für die genutzten Seiten keine Sperre; keine Klausel für Claude-Kennungen, kein Inhaltssignal. Rechtsseiten **nicht** geöffnet.

| Kandidat | Liste | Lücken | Klassik in Frankfurt, Fr–So: 4.–6. / 11.–13. / 18.–20.12. |
|---|---|---|---|
| PRO ARTE (`proarte-frankfurt.de/konzerte/`) | 1 Seite, 18 Konzerte, vollständig; 11 davon Fr–So | in der Liste kein Jahr und kein Ort, auch auf der geprüften Detailseite kein Ort; nicht ganz sortiert; zeigt „Ausverkauft“ | 1 (5.12., 12 Cellisten) / 0 (12.12. Jazz, ausverkauft) / 0 |
| Dr. Hoch's (`dr-hochs.de/en/veranstaltungen/JJJJMM`) | Monatsseiten, vollständig | in der Liste kein Ort; Detailseite nur Saalname, keine Adresse, „öffentlich“ nicht genannt; viele Studierenden-Veranstaltungen, Gattung oft unklar | 0 sicher (4.12. unklar, 5.12. Wettbewerb) / 1 (11.12. Preisträgerkonzert) / 0–2 (Klassenabend, ein unklarer Abend) |
| Frankfurter Bachkonzerte (Startseite) | 1 Seite, 11 Konzerte mit Jahr, Uhrzeit, Spielstätte, Link | Saison: nur 3 von 11 an Fr–So (April/Mai) | 0 / 0 / 0 |
| Ensemble Modern (`ensemble-modern.com/en/calendar/JJJJ-MM`) | Monatsseiten, vollständig, mit Ort und Stadt | an den Wochenenden meist auswärts | 0 (6.12. nur Probenbesuch) / 0 / 0 |

„Frankfurter Konzertdirektion“: Die Fußzeile von PRO ARTE nennt „Pro Arte / Frankfurter Konzertdirektion / GmbH & Co. KG“ (Sitz Oestrich-Winkel); eine zweite Firma war nicht zu sehen. Endgültig klärt das das Impressum.

**Vergleich vorhandene Quellen** (bereits gelesene Seiten): `hr` je 1 (4.12., 11.12., 20.12.); `museumsgesellschaft` 0 / 2 (13.12., dazu ein Familienkonzert) / 0; `buergerstiftung` 0 / 0 / 0 (nur Listenansicht). `alteoper` und `oper` für diese Wochenenden **nicht** geprüft.

**Offen / Befunde:**

- Ob die PRO-ARTE-Konzerte ohnehin über `alteoper` kommen, ist ungeprüft (deren Liste reichte am 27.11. nur bis 3.12.). Dann wäre der Zusatznutzen klein.
- Lücke in den Regeln: Die Liste der `museumsgesellschaft` nennt weder Uhrzeit noch Ort. `ort` ist Pflichtfeld, Detailseiten sind nur bei fehlendem Namen oder Link erlaubt.
- (Stand nach Stufe 1; Entscheidungen und Stufe 2 siehe nächster Abschnitt.)

### Klassik Stufe 2 und Regeln (27.11.2026, 8 Abrufe, verbraucht)

- Rechtsseiten: `proarte` und `bachkonzerte` mit der Klausel „Downloads und Kopien der Seite nur privat, nicht kommerziell“; `drhochs` (englisches Imprint) ohne Nutzungsklausel. Nirgends etwas zu automatischem Abruf oder KI. Ungelesen: deutsches Impressum und „Ordnungen und Richtlinien“ von Dr. Hoch's. Einzelheiten in `QUELLEN.md`.
- Dr. Hoch's: **kein Standard-Ort** möglich (Konzert in der Kirche St. Bernhard belegt).
- „Casals Forum“: auch auf der Detailseite ohne Stadt.

**Entscheidungen des Projektinhabers:**

- Alte Oper als Drehscheibe: Anbieter mit ihrem Programm abgleichen, Angaben gegenseitig ergänzen, beide Quellen nennen.
- `museumsgesellschaft`: große Orchesterkonzerte Standard-Ort „Alte Oper“; Uhrzeit zuerst aus dem Abgleich, sonst Detailseite; Kammermusik: Ort belegen.
- `proarte`: Stufe 2, Ort über den Abgleich.
- `drhochs`: aufnehmen, auch Studierenden-Konzerte; Rubrik nach Gattung.
- `bachkonzerte`: aufnehmen, ein Abruf je Lauf. Ensemble Modern zurückgestellt.
- Detailseiten: höchstens 8 je Lauf (vorher 5).

**Auslegungen, am 27.11.2026 alle bestätigt:**

1. Standard-Ort nur für **Sinfoniekonzerte**; z. B. Weihnachts-Chorkonzert und Familienkonzert brauchen einen Beleg.
2. Zeigt die Alte-Oper-Liste einen Tag nicht, entfallen `proarte`-Konzerte ohne Ortsbeleg (mit Protokoll); `museumsgesellschaft` und `bachkonzerte` können die Lücke schließen.
3. „Casals Forum“ weglassen.
4. `proarte` und `bachkonzerte` bleiben trotz der Klausel aufgenommen. Begründung des Projektinhabers: Die Klausel betrifft Kopien der Seite, übernommen werden nur Fakten in eigenen Worten. (Nicht rechtlich geprüft.)
5. Von den 8 Detailseiten sind 2 für die Komödie reserviert.

**Für die Testphase (Schritt 8):** Deckt die Alte-Oper-Liste beim Freitagslauf (in der Cloud: Nacht Do auf Fr) das ganze Wochenende ab? Wird jeweils protokolliert.

### Ergebnis Schritt 4 (27.11.2026)

| Punkt | Ergebnis |
|---|---|
| Abrufweg | kein direktes Web-Abruf-Werkzeug in der Sitzung; Abrufe über den Helfer `web-fetch` (Kennung `Claude-User`, im Programmcode belegt) |
| robots.txt | genutzte Adressen für `Claude-User` nirgends gesperrt; `museumsufer` sperrt `ClaudeBot`, `anthropic-ai`, `Claude-Web` |
| Lesbarkeit | ca. 40.000 Zeichen wörtlich; `hr` im Testlauf nicht nutzbar; später mit `offset` gelöst (siehe „offset-Test“) |
| Abrufe | 33 Seitenabrufe und 4 Suchen insgesamt (Vorprüfungen 14, Testlauf 17, hr-Nachtest 2); 1 Ablehnung: `frankfurt.de` (403) |
| Stichproben von Hand | Zeiten von Le roi Arthus, Komödie und Schmiere, Varieté-Reihe und Enddatum einer Ausstellung bestätigt. Übrige Angaben nicht am Original geprüft |
| Erster Testlauf | 48 Einträge; nach den neuen Regeln 65 (ohne erneute Recherche) |

**Kontingent:** gemessen. Messwerte stehen nur lokal in `_backup/verbrauch.md` (nicht im Repo).

### Stand Schritt 3

| Aufgabe | Ergebnis |
|---|---|
| Käs `/aktuelles/` | Text, vollständig; nur „Verschiebungen“; keine Absagen oder Zusatztermine, kein Stand-Datum |
| `QUELLEN.md` | 16 Quellen mit Prüfstand |
| `FESTE.md` | 16 Feste; alle Zeiträume „ungeprüft“; visitfrankfurt gestrichen |
| `DATENFORMAT.md` | Format-Version 1; erfundenes Beispiel ist gültiges JSON |
| `KAES_PROGRAMM.md` | 199 Zeilen, abgedeckt bis 31.08.2027; Gegenprobe zu Daten und Uhrzeiten bestanden |
| `RECHERCHE.md` | vollständig, **noch nicht erprobt** |
| Gesamtprüfung | Quellen- und Rubrik-Kennungen stimmen überein; keine fehlenden Dateien; keine sensiblen Treffer |

Die temporären Käs-PDFs und der daraus ausgelesene Text wurden am 27.11.2026 in den Papierkorb verschoben.

### Vorgemerkte Aufgaben

Webabrufe vorher freigeben lassen. Einzelheiten in `QUELLEN.md` („Vorgemerkte Kandidaten“); die geprüften Kandidaten stehen bisher nur hier.

1. Klassikquellen: erledigt; Block A am 29.11. getestet. Der Nachtest des Abgleichs steht aus (siehe „Nächster Schritt“).
2. Städel, Schirn, Liebieghaus, MMK, Historisches Museum direkt prüfen: erledigt am 29.11.; vier Häuser als Ergänzung aufgenommen, MMK zurückgestellt.
