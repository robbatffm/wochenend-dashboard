# STATUS – Wochenend-Dashboard Frankfurt

Stand: 27.11.2026

## Aktueller Stand

- Git-Archiv mit Hauptzweig `main`; öffentliches GitHub-Repo `robbatffm/wochenend-dashboard` als `origin` verbunden. GitHub Pages ist noch nicht eingerichtet (Schritt 6).
- Git-Autor nur für dieses Projekt gesetzt: Name `robbatffm`, E-Mail = GitHub-noreply-Adresse.
- Vorhanden: `CLAUDE.md`, `steuerung.json`, `.gitignore` und in `bauplan/`: `BRIEFING.md`, `STATUS.md`, `PRUEFUNGEN.md`, `QUELLEN.md`, `FESTE.md`, `DATENFORMAT.md`, `KAES_PROGRAMM.md`, `RECHERCHE.md`.
- Wo `PRUEFUNGEN.md`, `QUELLEN.md`, `RECHERCHE.md`, `DATENFORMAT.md` oder `FESTE.md` vom Briefing abweichen (Quellen, Regeln, Obergrenzen), gelten die neueren Dateien. Das Briefing bleibt unverändert.
- Testrecherche für den 27.–29.11.2026 vorhanden: `daten/wochenende.js` (66 Einträge, 5 Tipps), `daten/protokoll.md`, `daten/feste_termine.json`.

## Letzter abgeschlossener Schritt

**Schritt 4** (Testrecherche von Hand, Kontingent gemessen, Auswertung). Danach: Rückmeldungen umgesetzt und `hr`-Prüfung. Push-Stand zeigt `git status -sb`.

## Nächster Schritt

Reihenfolge laut Prioritäten vom 27.11.2026. **Vor jedem Punkt Plan vorstellen; Webabrufe neu freigeben lassen.**

1. **`hr`-Regel entscheiden:** Weg gefunden (unten), Regelvorschlag liegt vor. **`QUELLEN.md`/`RECHERCHE.md` erst nach Zustimmung ändern** (sie sagen noch „nicht abrufen“ und kennen `offset` nicht).
2. **Weitere Klassikquellen prüfen:** Ensemble Modern, Dr. Hoch's Konservatorium, Frankfurter Bachkonzerte, Konzertveranstalter in der Alten Oper (z. B. Pro Arte, Frankfurter Konzertdirektion). Ziel: an einem normalen Wochenende mehrere Klassik-Treffer. Je Quelle robots.txt, Rechtsseiten, Lesbarkeit.
3. **Museumsufer-Ersatz** (nach der Klassik).
4. **Schritt 5** (Dashboard-Entwürfe, Bilder, Tagesfilter) – **nicht am 27.11.**, später.

## hr-Prüfung (27.11.2026, 8 Abrufe, alle freigegeben und verbraucht)

| Weg | Ergebnis |
|---|---|
| Saison-Übersicht | vollständig lesbar, **keine Konzertliste** |
| `indexsitemap.nc.xml` → `sitemap.nc.xml` | 642.539 Zeichen, ca. 40.000 wörtlich. Einträge nur mit Adresse und `lastmod`, kein Datumsfeld für Konzerte. Bei den 5 geprüften Detailseiten entsprach `lastmod` dem ersten Konzerttermin (Beobachtung, nicht dokumentiert) |
| RSS / iCal | auf keiner gelesenen Seite ein Link gefunden; Angaben im Seitenkopf zeigt der Abruf nicht, daher nicht ausgeschlossen |
| Detailseiten (5 geprüft) | **Konzertdaten vollständig im wörtlichen Teil**: Datum mit Jahr, Uhrzeit, Spielstätte mit Adresse, Programm; gleicher Aufbau. Der zusammengefasste Rest war nachweislich unzuverlässig |
| Wochenende 27.–29.11. | in Frankfurt: Fr 27.11. 20:00 „Coriolan“, hr-Sendesaal; So 29.11. Wiesbaden (zählt nicht). Vollständigkeit durch den offset-Test belegt (soweit die Monatsseite alles führt) |

### offset-Test (27.11.2026, 3 von höchstens 5 Abrufen)

Der Web-Abruf hat die Eingabe `offset` (Zeichenposition zum Weiterlesen, im Programmcode 2.1.330 belegt). Die frühere Annahme, ein Versatz sei nicht vorgesehen, war falsch.

| Abruf | Ergebnis |
|---|---|
| November, `offset=39907` | wörtlich 39.907–79.814: nur Navigation; Rest zusammengefasst |
| November, `offset=79814` | wörtlich bis Seitenende (ca. 47.900 Zeichen), **14 Konzerte** mit Datum, Uhrzeit, Ort, Link; passt 1:1 zu den 14 Tages-Links der Seite |
| Dezember, `offset=79814` | wörtlich bis Seitenende, **9 Konzerte** |

- Prüfstein bestanden: Coriolan, Fr 27.11., 20:00, hr-Sendesaal (in Testdaten, auch als Tipp).
- Jahr steht nicht in den Einträgen (ergibt sich aus der Monatsadresse); ein Eintrag je Termin; Vergangenes bleibt stehen; nach Datum sortiert; auch Konzerte außerhalb Frankfurts; Verschobenes als „Konzert Verschoben!“.
- Genaue Anfangsposition der Liste und damit der Spielraum **nicht gemessen**. Warum hier mehr als ca. 40.000 Zeichen ungekürzt kamen, ist unklar. Nur an einem Tag getestet; Cloud ungeprüft.

### Regelvorschlag für hr (noch nicht beschlossen, noch nicht eingebaut)

1. Wie bisher: nur in freigegebener Umgebung, vorher `robots.txt` prüfen, hr-Bedingungen einhalten.
2. Monatsseite `veranstaltungen-110~_month-JJJJ-MM.html` einmal mit `offset=79814` abrufen; bei Monatswechsel beide Monate. Keine Detailseiten nötig.
3. Gültig nur, wenn: wörtlich geliefert; der Teil beginnt **vor** der Konzertliste; die Liste ist vor dem Ende des wörtlichen Teils abgeschlossen; alle Tages-Links des Monats (falls geliefert) haben einen Eintrag.
4. Beginnt der Teil mitten in der Liste: einmal mit `offset=60000`. Ist das Ende abgeschnitten: einmal mit dem vom Werkzeug genannten Wert weiterlesen. Höchstens 3 Abrufe je Monatsseite, sonst Quellenfehler `unvollstaendig`. Zusammengefasstes nie verwenden. (Diese Rückfälle sind ungetestet.)
5. Jahr aus der Monatsadresse; nur Frankfurt; „Verschoben“ nur mit neuem Termin; im Protokoll die Zahl der gelesenen Monatskonzerte vermerken.

Aufwand je Woche: `robots.txt` plus 1 Abruf, beim Monatswechsel plus 2.

## Ergebnis Schritt 4 (27.11.2026)

| Punkt | Ergebnis |
|---|---|
| Abrufweg | kein direktes Web-Abruf-Werkzeug in der Sitzung; Abrufe über den Helfer `web-fetch` (Kennung `Claude-User`, im Programmcode belegt) |
| robots.txt | genutzte Adressen für `Claude-User` nirgends gesperrt; `museumsufer` sperrt `ClaudeBot`, `anthropic-ai`, `Claude-Web` |
| Lesbarkeit | ca. 40.000 Zeichen wörtlich; `hr` nicht nutzbar (auch Saisonseite und Reihenseite zeigen kein vollständiges Wochenende) |
| Abrufe | 33 Seitenabrufe und 4 Suchen insgesamt (Vorprüfungen 14, Testlauf 17, hr-Nachtest 2); 1 Ablehnung: `frankfurt.de` (403) |
| Stichproben von Hand | Zeiten von Le roi Arthus, Komödie und Schmiere, Varieté-Reihe und Enddatum einer Ausstellung bestätigt. Übrige Angaben nicht am Original geprüft |
| Erster Testlauf | 48 Einträge; nach den neuen Regeln 65 (ohne erneute Recherche) |

**Kontingent (Pro-Abo, ganze Prozent):**

| Ablesung | 5-Stunden-Fenster | Woche |
|---|---|---|
| vor den Vorprüfungen | 38 % | 7 % |
| nach den Vorprüfungen | 39 % | 7 % |
| nach dem Testlauf | 43 % | 7 % |
| während der Auswertung (nach Datenanpassung, vor Status und Commit) | 47 % | 8 % |

Testlauf ca. 4 Prozentpunkte; ein ganzer Lauf grob geschätzt 5–6 % eines 5-Stunden-Fensters (`schauspiel` und ein Teil der Anweisungen lagen vor der Messung). Cloud-Lauf kann abweichen.

## Stand Schritt 3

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

**Von Claude in Schritt 3 vorgeschlagen, am 27.11.2026 alle bestätigt** (Einzelheiten in `DATENFORMAT.md` und `RECHERCHE.md`):

- Wochenend-Kennung = Datum des Freitags; ein Eintrag je Veranstaltung und Wochenende mit Terminliste.
- Pause gilt einschließlich des Tages in `pausiert_bis`.
- Wochenlauf ändert nur Dateien in `daten/`; höchstens 6 Fest-Suchen und 5 Detailseiten je Lauf.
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

## Vorgemerkte Aufgaben

Webabrufe vorher freigeben lassen. Einzelheiten in `QUELLEN.md` („Vorgemerkte Kandidaten“); die Konzertveranstalter in der Alten Oper stehen bisher nur hier.

1. Klassikquellen (siehe „Nächster Schritt“ Punkt 2) – Priorität 2.
2. Städel, Schirn, Liebieghaus, MMK, Historisches Museum direkt prüfen, als möglichen Ersatz für `museumsufer` – nach der Klassik.

## Offene Fragen und bekannte Probleme

- Museumsufer: Ob „sonstige Inhalte“ im Impressum auch die Ausstellungsangaben erfasst, ist rechtlich nicht geprüft.
- Die Käs: Hefte zeigen keine späteren Absagen oder Zusatztermine; `/aktuelles/` nannte am 27.11. nur Verschiebungen. Einzel-Links nicht bekannt. Impressum schränkt die Übernahme eigener Texte und Bilder ein. Einige Termine `unklar` oder „nur Übersicht“.
- `FESTE.md`: Zeiträume stammen aus Vorwissen. Gespeicherte Festtermine zeigen spätere Absagen nicht.
- Feste: Die Suche liefert Titel, Adressen und eine gemeinsame Zusammenfassung; die Zuordnung zu einem Treffer gelingt oft nur über den Titel.
- Klassik dünn: am Testwochenende nur 1 Eintrag (`hr`); das zweite Konzert war ausverkauft.
- `hr`: Weg über `offset` gefunden, Regel noch nicht beschlossen; `hr` liefert an den Dezember-Wochenenden nach der Monatsliste nur etwa ein Frankfurter Konzert.
- Die geänderten Regeln sind noch in keinem ganzen Lauf erprobt (auch Komödie-Detailseite nur einmal).
- Abrufe über den Helfer: Angaben gehen durch eine Zwischenstation; ob er in der Cloud verfügbar ist, ist offen.
- Im Konto ist Zusatznutzung aktiviert (Limit gesetzt); vor Schritt 7 bedenken, ob ein unbeaufsichtigter Lauf darauf zugreifen darf.
- „Sonstige Konzerte“ hat ohne PRINZ nur noch eine eigene Quelle.
- Alte Oper: ohne Eventim keine Ergänzung; Abdeckung in Schritt 8 prüfen.
- Bilder (Briefing Abschnitt 9): mit der Faktenregel noch nicht abgestimmt; in Schritt 5 besprechen.
- hr: Bedingungen auf `hr.de` nicht geprüft.
- Cloud-Lauf (Schritt 7): User-Agent und Erreichbarkeit der Quellen erneut prüfen.
- Wöchentlicher Lauf: Ausnahme von der Push-Rückfrage muss in Schritt 7 festgelegt werden.
- Das Repo ist öffentlich: Vor jedem Commit darauf achten, dass keine persönlichen Angaben oder Zugangsdaten enthalten sind. Die Pages-Voraussetzung wird in Schritt 6 überprüft.
- GitHub-Kommandozeilenwerkzeug `gh` ist nicht installiert; bisher nicht nötig.
