# LAYOUT – Gestaltung des Wochenend-Dashboards

Stand: 23.12.2026 (Satz bei leeren Bereichen, Abschnitt 4; Text zu „Auszug“, Abschnitt 3) · 08.12.2026 (Auslosungsprogramm, Abschnitt 12; Live-Version, Abschnitt 16) · Grundlage: Layout-Konzept des Projektinhabers (Word, nur lokal) und Besprechung am 04.12.2026.

Diese Datei ergänzt `BRIEFING.md` Abschnitt 9. Wo sie abweicht, gilt diese Datei. Das Briefing bleibt unverändert.

**Das Layout ist abgeschlossen (Projektinhaber, 08.12.2026): Entwurf D** in `entwuerfe/d-farbwelten/`. Offen sind nur noch die Punkte in Abschnitt 15, die sich erst mit der Live-Version klären.

## 1. Zweck und Arbeitsregeln

Diese Datei ist der Auftrag für eine eigene Sitzung, die **Layout-Entwürfe** baut. Eine Live-Version entsteht erst, wenn der Projektinhaber eine Variante gewählt hat.

Für die Entwurfs-Sitzung gilt zusätzlich zu `CLAUDE.md`:

- Zu Beginn `bauplan/STATUS.md` und diese Datei lesen, dann einen kurzen Plan vorstellen und auf Freigabe warten.
- Nicht verändern: `daten/`, `Bilder-Original/`, die vorhandenen Entwürfe A, B, C in `entwuerfe/`, die Palettendateien.
- **Downloads** (z. B. Schriftdateien) nur nach Rückfrage: Dateiname, Quelle, Größe und Lizenz nennen.
- Keine Webseiten abrufen ohne Zustimmung. Kein `git push` ohne Rückfrage.
- Wenn etwas in dieser Datei nicht umsetzbar oder widersprüchlich ist: nachfragen, nicht still abweichen. Abweichungen und Ergebnisse in `STATUS.md` festhalten.

## 2. Vorlagen

Nur Stil übernehmen, keine Bilder, Grafiken oder Texte von dort.

**Vorlage 1 – Farbflächen und feststehende Bilder:** https://de.wix.com/website-template/view/html/1875 (direkt: `https://www.wix.com/templatesde/designuxmeetup-de`)

- Jeder Abschnitt ist eine einzige kräftige Vollfarbe (dort Blau, darunter Koralle).
- Zwischen den Abschnitten ein **schwarz-weißes Foto über die ganze Breite**, das stehen bleibt; man scrollt darüber hinweg.
- Große weiße Überschriften in einer geometrischen Schrift, viel Luft, eckige Knöpfe mit Rahmen („Details“).
- Unsere Entwurfsvariante A („Programm“) beruht schon auf dieser Vorlage; ihr Kopfbereich gefällt dem Projektinhaber.

**Vorlage 2 – Kachelmosaik:** https://de.wix.com/website-template/view/html/2334, Unterseite „Info“ (direkt: `https://www.wix.com/templatesde/new-years-party-de/info`)

- PC: **4 Spalten gleich großer Kacheln, hochkant** (etwa 5 : 8), **ohne Fugen**, die Kacheln stoßen direkt aneinander.
- Textkacheln in Vollfarben aus einer kleinen Palette; darin oben eine kleine Zeile („Highlight:“), darunter ein Titel in Großbuchstaben, dann kurzer Text, alles etwa mittig.
- Etwa jede dritte Kachel ist ein **Foto in Farbe**, das die ganze Kachel füllt.
- Das Mosaik steht vor einem dunklen Seitenhintergrund, der links und rechts schmal sichtbar bleibt.
- Handy: **eine Spalte**; Textkacheln so hoch wie ihr Inhalt, Bildkacheln groß und fast quadratisch.

Wix-Seiten bauen sich erst im Browser auf; ein reiner Textabruf liefert fast nichts. Die Beschreibung oben genügt für die Arbeit.

## 3. Seitenaufbau

Von oben nach unten. Die Seite hat **fünf Bereiche**, jeder in einer eigenen **Farbwelt** (Abschnitt 10).

| Nr. | Bereich | Titel | Unterbereiche (Rubrik-Kennungen) | Bild davor | Bildkacheln | Anfangszustand |
|---|---|---|---|---|---|---|
| 1 | Kopf und Tipps | Seitentitel, darunter „Tipps zum Wochenende“ | – (Einträge mit `tipp: true`) | nein | nein | aufgeklappt |
| 2 | Musik | „Musik“ | Klassische Musik (`klassik`), Oper (`oper`), Sonstige Konzerte (`konzerte`) | ja, Ordner `Musik` | ja | zugeklappt |
| 3 | Bühne | „Bühne“ | Theater (`theater`), Kabarett und Comedy (`kabarett`), Sonstiges (`buehne_sonstiges`) | ja, Ordner `Buehne` | ja | zugeklappt |
| 4 | Sonstige Veranstaltungen | „Sonstige Veranstaltungen“ | nur Untertitel „Feste, Märkte, Kulinarik“ (`feste`), **ohne Filter** | ja, Ordner `Feste` | ja | zugeklappt |
| 5 | Ausstellungen | „Gerade laufen“ | nur Untertitel „Ausstellungen“ (`ausstellungen`), **ohne Filter** | ja, Ordner `Ausstellung` | nein (Liste) | zugeklappt |

**Kopfbereich (Bereich 1):**

- Kleine Zeile „Am Wochenende in Frankfurt“ (Wortlaut seit 05.12.2026), darunter groß der Zeitraum („Fr 11. – So 13. Dezember 2026“), darunter „Stand vom …“ – Aufbau wie Entwurf A. **Seit 11.12.2026 mit Wochentag:** „Stand vom Mi 16.12.2026, 02:41 Uhr“ (Hauptlauf Mittwoch, Ergänzungslauf Freitag; `DATENFORMAT.md`, Anzeigeregeln).
- Darunter auffällig die wichtigen Hinweise: Pause, „Recherche unvollständig“, „nicht aktuell“, Hinweise aus `hinweise` (z. B. Käs-Liste endet). **„Nicht aktuell“ seit 11.12.2026:** „Nicht aktuell – nächste Aktualisierung geplant für Mi 16.12.“ (Regel in `DATENFORMAT.md`).
- Darunter der **Tagesfilter** „Alle / Fr / Sa / So“. Er bleibt beim Scrollen **oben am Fensterrand stehen** (in den Farben von Bereich 1).
- Darunter die Tipps als Kacheln: **3 bis 4, nie mehr** (Entscheidung des Projektinhabers vom 05.12.2026; ersetzt „3–5“ im Briefing). So steht am PC nie eine einzelne Kachel auf einer neuen Zeile. Anordnung siehe Abschnitt 6.

**Seitenende:** „Quelle X war nicht erreichbar“ dezent (aus `quellen_fehler`), dazu die Erklärung zu „Auszug“ und der Hinweis, dass die Seite keine vollständige Übersicht ist (Texte wie in den bisherigen Entwürfen). Wortlaut zu „Auszug“ seit 23.12.2026 (Projektinhaber): „Es gab mehr Veranstaltungen, als angezeigt werden.“

## 4. Filter, Auf- und Zuklappen

- **Tagesfilter** (oben) wirkt auf alle Bereiche, auch auf Tipps und Ausstellungen. Mehrtägige Einträge (`zeitraum`) erscheinen an jedem passenden Tag. Er ist dem Unterfilter **übergeordnet**: Fr + Oper zeigt nur die Oper am Freitag.
- **Unterfilter** je Bereich (nur Musik und Bühne): eine Zeile mit „Alle“ und den Unterbereichen, gestaltet wie der Tagesfilter. Hinter jedem die **Anzahl in Klammern**; die Zahlen richten sich nach dem aktiven Tagesfilter.
- Titel und Unterfilter-Zeile sind **auch im zugeklappten Zustand sichtbar**.
- Klick auf den **Bereichstitel** klappt auf und wieder zu (Zeichen + / −). Zusätzlich ein **Dreieck-Knopf** links neben „Alle“ bzw. dem Untertitel (bei den Tipps unter dem Titel): Spitze unten = aufklappen, Spitze oben = zuklappen (Entwurf D, 04.12.2026).
- **Knopf „nach oben“** (Projektinhaber, 06.12.2026): unten rechts fest, erscheint, sobald der Anfang von Musik (Titel mit Filtern) oben aus dem Fenster ist, und verschwindet beim Zurückscrollen. Aussehen wie die Aufklapp-Knöpfe, darin zwei Winkel nach oben. Klick: sanft ganz nach oben (bei „Bewegung reduzieren“ sofort). **Farben:** über einem Farbbereich dessen Farben (Hintergrund und Schrift), ein Bild gehört zum Bereich danach. **Über einem feststehenden Schwarz-Weiß-Bild ohne Füllung**, Rahmen und Winkel weiß oder schwarz: nach der mittleren Leuchtdichte unter dem Knopf (samt 10 px Rand), gerechnet aus dem Helligkeitsraster der Bilderliste (`BILDER.md` Abschnitt 7); Weiß unter Y = 0,179, sonst Schwarz (#050505). Bei gemischt hellen und dunklen Stellen kann das nicht überall genügen; ein zusätzlicher Rand in Gegenfarbe wurde verglichen und **nicht** übernommen (08.12.).
- **Text in Knöpfen** (Filter, „Zum Termin“) steht 2 px tiefer als mittig gerechnet, weil Adventor sonst leicht hoch sitzt (08.12.).
- Klick auf einen **Unterfilter** im zugeklappten Zustand klappt den Bereich auf und filtert.
- Beim Aufklappen ist „Alle“ aktiv. Beim Zuklappen springt der Unterfilter auf „Alle“ zurück.
- Bei Sonstige Veranstaltungen und Ausstellungen steht nur der Untertitel mit Anzahl in Klammern, ohne Filterfunktion.
- „**Auszug**“ steht beim Unterbereich hinter der Zahl, wenn die Rubrik-Kennung in `auszug` des Wochenendes steht.
- Ergibt ein Filter nichts: kurzer Satz statt Kacheln, z. B. „Am Samstag keine Oper.“
- **Bereich am ganzen Wochenende leer** (Projektinhaber, 23.12.2026): Unter den Filterknöpfen bzw. dem Untertitel steht **schon im zugeklappten Zustand** „Aus den festgelegten Quellen: Keine Veranstaltung im Bereich <Titel des Bereichs>“. Aufgeklappt kommt darunter nichts mehr (kein doppelter Satz). Ist eine Rubrik des Bereichs noch in `offene_rubriken`: „Noch nicht bearbeitet.“ Gilt nicht für die Tipps.

## 5. Veranstaltungskacheln

Inhalt von oben nach unten:

1. **Rubrik als kleine Zeile** (z. B. „Oper“) – bei den Tipps immer, in Musik und Bühne nur, wenn der Unterfilter „Alle“ aktiv ist.
2. **Tag, Datum, Uhrzeit** groß (z. B. „Sa 12.12. · 20:00“). Mehrere Termine untereinander; bei aktivem Tagesfilter nur die Termine dieses Tages. Mehrtägiges als Zeitspanne bzw. „läuft bis …“ (wie in den bisherigen Entwürfen).
3. **Titel**
4. **Ort**
5. **Kurzbeschreibung** (kann leer sein)
6. Knopf **„Zum Termin“** (`link`) und daneben/darunter **„Quelle: …“** als Link – **bei jeder Veranstaltung** (aus `quellen`, alle Quellen eines Eintrags).

Nicht anzeigen: „draußen“ (Entscheidung 04.12.; das Feld `draussen` bleibt vorerst in den Daten). Die ganze Kachel ist **nicht** als Ganzes anklickbar, nur Knopf und Quellenlinks.

## 6. Raster

- **Alle Kacheln gleich groß**, **ohne Fugen** (stoßen direkt aneinander, wie Vorlage 2).
- **Handy (bis ca. 600 px): eine Spalte**, Textkacheln so hoch wie ihr Inhalt, Bildkacheln etwa quadratisch.
- **Tablet: 2 Spalten**, **PC: 3–4 Spalten**, Kacheln **hochkant** (etwa 5 : 8). Langer Inhalt darf die Kachel nicht sprengen: Kachelhöhe so wählen, dass der übliche Inhalt passt; notfalls wächst die ganze Reihe gleichmäßig mit (Raster mit gleich hohen Reihen).
- **Tablet (ca. 600–900 px), seit 08.12.:** Kacheln weniger hochkant (etwa 5 : 6 statt 5 : 8), damit nicht so viel Luft bleibt.
- **Weniger Kacheln als eine Reihe (seit 08.12.),** z. B. nach dem Filtern oder bei nur einer Veranstaltung: Sie stehen **mittig**, in gleicher Breite. Ab einer vollen Reihe bleibt alles linksbündig.
- **Reihenfolge chronologisch** (Tag und Uhrzeit), von links nach rechts und von oben nach unten. Laufendes ohne Uhrzeit wie bisher einsortieren.
- Kachelfarben siehe Abschnitt 10.
- **Tipps (seit 05.12.):** Kacheln so breit wie in den anderen Bereichen, die Reihe steht **mittig** (auch wenn der Tagesfilter nur 1–2 Tipps übrig lässt). 4 Tipps: breiter PC eine Reihe, schmaler PC und Tablet 2 × 2. 3 Tipps: ab ca. 900 px eine Reihe, am Tablet 2 + 1 mittig. Handy untereinander. Stehen in den Daten mehr als 4, zeigt die Seite 4 und lässt zuerst eine doppelt vertretene Rubrik am am stärksten besetzten Tag weg.

## 7. Bildkacheln

- In den Bereichen Musik, Bühne und Sonstige Veranstaltungen ist **etwa jede fünfte Kachel eine Bildkachel** (ca. 20 %).
- **Jede Bildkachel gehört zur Veranstaltungskachel direkt davor** und wird mit ihr ein- und ausgeblendet (Tagesfilter und Unterfilter). Dadurch verteilen sich die Bildkacheln automatisch wie die Veranstaltungen, es stehen nie zwei Bildkacheln nacheinander und keine Bildkachel steht ohne Veranstaltung.
- Welche Veranstaltungskacheln eine Bildkachel bekommen, wird **zufällig, aber fest für die Woche** bestimmt (Startwert = Wochenend-Kennung, Abschnitt 12).
- Inhalt: ein **Ausschnitt aus dem Bild des Bereichs** in **Originalfarbe** (keine Einfärbung, kein Schwarz-Weiß). Jede Bildkachel zeigt eine andere Bildstelle.
- **Kein KI-Zeichen** auf den Bildkacheln.
- Technik: ein Ausschnitt ist eine **Bildstelle** (Mittelpunkt in Prozent von Breite und Höhe) plus eine **Vergrößerung** (ca. 2- bis 3-fach gegenüber „Bild füllt Kachel“). Umsetzung z. B. über `background-size` / `background-position`. Der Ausschnitt darf nicht über den Bildrand hinausragen; den Mittelpunkt dafür notfalls nach innen verschieben.
- Bildkacheln haben keinen Link und sind für Vorlesehilfen unsichtbar (reine Dekoration).
- Lädt das Bild nicht, verschwinden die Bildkacheln ganz (keine leeren Felder).

## 8. Feststehende Bilder zwischen den Bereichen

- Vor den Bereichen 2–5 je ein Bild über die ganze Breite, das stehen bleibt, während man darüber scrollt (wie Vorlage 1).
- **Schwarz-weiß** per CSS (`filter: grayscale(1)`), damit sich die Farbwelten klar trennen. Keine eigene Schwarz-Weiß-Datei.
- **KI-Zeichen** am Rand des Bildes: kleiner Kreis mit den Buchstaben „AI“, unaufdringlich, aber auffindbar. Für Vorlesehilfen: „KI-generiertes Bild“.
- Höhe: **Handy und Tablet ca. 60 %** der Fensterhöhe, **ab ca. 900 px Breite 80 %** (entschieden am 08.12.). Die Bilder sind sehr breit (Original 3168 × 1344, etwa 2,4 : 1); auf dem Handy ist nur ein Ausschnitt sichtbar. Er richtet sich nach einem **Mittelpunkt je Bild** (`object-position` bzw. `background-position`).
- Technik: `background-attachment: fixed` funktioniert auf iPhones nicht. Einen Weg wählen, der dort auch geht (z. B. Behälter mit `clip-path: inset(0)` und darin ein Element mit `position: fixed`, oder `position: sticky`). Bei „Bewegung reduzieren“ (`prefers-reduced-motion`) steht das Bild einfach im Fluss.
- Das Bild ist dasselbe, aus dem die Bildkacheln des folgenden Bereichs ihre Ausschnitte nehmen.
- Gestaltung kann nach dem ersten Eindruck noch geändert werden (Projektinhaber, 04.12.).

## 9. Ausstellungen (Bereich 5)

- **Keine Kacheln, keine Bildkacheln**, sondern eine **Liste**: eine Zeile je Ausstellung, sortiert nach Enddatum (zuerst endende oben, ohne Enddatum zuletzt; Reihenfolge der Daten beibehalten).
- Jede Zeile in einer der Kachelfarben der Farbwelt, zufällig, aber **nie dieselbe Farbe in zwei benachbarten Zeilen**.
- Inhalt je Zeile: „läuft bis …“, Titel, Museum/Ort, Kurzbeschreibung, Link, Quelle(n).

## 10. Farbwelten

**Grundsatz:** Die Seitenstruktur bleibt jede Woche gleich, die **Farben wechseln wöchentlich**. Jeder der 5 Bereiche bekommt eine eigene Farbwelt aus der gewählten Palettendatei.

**Gewählt am 08.12.2026: `COLOR_PALETTES_WADA_EXTENDED.md`** (Entscheidung des Projektinhabers nach Ansehen in Entwurf D). Für das Dashboard gelten damit 40 Farbwelten mit je 6 Farben und die „Rollen bei 6 Farben“ unten. Die beiden anderen Dateien bleiben im Repo, werden aber nicht verwendet.

**Palettendateien** (in `bauplan/`; zum Vergleich in Entwurf D):

| Datei | Farbwelten | Farben je Welt |
|---|---|---|
| `COLOR_PALETTES.md` | 40 | 6 (1–5 Grundfarben, 6 Signalfarbe) |
| **`COLOR_PALETTES_WADA_EXTENDED.md` (gewählt)** | 40 | 6 (1–4 Basis, 5 Ergänzung, 6 Signal) |
| `COLOR_PALETTES_WADA_ORIGINAL_108.md` | 108 | 4 |

**Vorrang:** Die Arbeitsanweisungen in den Palettendateien sind allgemein. **Die Entscheidungen in dieser Datei gehen vor** (Projektinhaber, 04.12.). Die HEX-Werte werden unverändert übernommen.

**Rollen bei 6 Farben:**

- **Signalfarbe 6 = Hintergrund des ganzen Bereichs** (inkl. Titel und Filterzeile).
- Farben 1–5 = Farben der Kacheln (bzw. Listenzeilen).

**Rollen bei 4 Farben (108er-Datei):** eine der 4 Farben wird **zufällig** Hintergrund, die anderen 3 färben die Kacheln.

**Kachelfarben:**

- Zufällig, aber fest für die Woche (Startwert, Abschnitt 12), einmal festgelegt in der Reihenfolge bei „Alle“; beim Filtern behalten die Kacheln ihre Farbe.
- **Nicht dieselbe Farbe wie die vorherige Veranstaltungskachel.** Bei 5 Kachelfarben zusätzlich möglichst nicht dieselbe wie die Kachel 3 und 4 Plätze davor (liegt am PC meist direkt darüber). Bildkacheln trennen; die Regel gilt zwischen Veranstaltungskacheln.
- Ergibt sich durch Filtern doch eine Wiederholung nebeneinander, ist das in Ordnung.
- Weil es keine Fugen gibt, ist diese Regel die wichtigste Trennung. Ein Rahmen oder Schatten ist nur nötig, wenn eine Kachel sich kaum vom Bereichshintergrund abhebt (z. B. am Rand des Mosaiks); dann dezent.

**Schriftfarbe und Kontrast (Entscheidung 04.12.):**

- Der Browser **berechnet für jede Fläche** (Kachel, Listenzeile, Bereichshintergrund, Filterknöpfe) die Schriftfarbe nach dem Kontrast (WCAG 2.2 AA: 4,5 : 1 für normalen Text, 3 : 1 für große Schrift und Rahmen von Knöpfen).
- Zuerst die Farbe **aus derselben Farbwelt** mit dem besten Kontrast.
- Reicht keine: **fast Schwarz oder fast Weiß** als neutrale Ausnahme (freigegeben).
- Im Entwurf eine Prüfausgabe (z. B. in der Konsole), welche Paare die neutrale Ausnahme brauchten.

**Austauschbar:** Welche Palettendatei gilt, soll sich später an einer Stelle ändern lassen. Der Browser kann `.md`-Dateien bei Doppelklick (`file://`) nicht lesen; deshalb kommen die Farbwerte immer als JS-Datei ins Dashboard (Entwürfe: aus den Palettendateien erzeugt; live: über `daten/gestaltung.js`, Abschnitt 12). **Eingestellt wird die Palettendatei in `steuerung.json`, Feld `palette`** (Entscheidung 08.12.2026).

## 11. Schrift

- Gewünscht ist die Schrift, die Entwurf A auf dem Rechner des Projektinhabers zeigt; das ist sehr wahrscheinlich **Century Gothic**. Sie darf nicht mitgeliefert werden.
- Stattdessen eine **freie, ähnliche Schrift als Datei im Repo** mitliefern (keine fremden Server zur Laufzeit), damit sie auf allen Geräten gleich aussieht.
- Lizenz muss Webnutzung und Weitergabe in einem öffentlichen Repo erlauben (z. B. SIL Open Font License, GUST Font License). Lizenzdatei mit ablegen.
- Nötig: Normal und Fett.
- **2–3 Kandidaten** zum Vergleich vorschlagen, umschaltbar im Entwurf. Ideen aus Vorwissen, vor dem Vorschlag Lizenz und Schnitte prüfen: TeX Gyre Adventor (sehr nah an Century Gothic, mit Fett), Questrial (ähnlich, aber nur Normal), Jost, Outfit oder Urbanist (geometrisch, mehrere Stärken).
- Download erst nach Rückfrage (Abschnitt 1).
- **Gewählt am 04.12.2026: TeX Gyre Adventor** (Normal und Fett). Dateien, Herkunft und Lizenz: `entwuerfe/d-farbwelten/schrift/`.

### Icon (Projektinhaber, 08.12.2026)

- Schriftzug zweizeilig, oben „ffm“ klein, darunter „WE“ groß, beide Zeilen gleich breit (Block), TeX Gyre Adventor Bold.
- Farben fest: Hintergrund `#FF408C`, Schrift `#111314` (Variante 3 von vier; gewählt, weil edler als Neongelb/Blau und mit ausreichendem Kontrast, 5,6 : 1). Das Icon wechselt nicht mit den wöchentlichen Farbwelten.
- Dateien in `entwuerfe/d-farbwelten/icons/`, erzeugt mit `icons_erzeugen.py`: Favicon (`.ico` 16/32/48, PNG 32), Apple-Touch-Icon 180, Web-App 192 und 512, dazu 512 für den Zuschnitt auf Android; `manifest.webmanifest` (öffnet ohne Browserleisten). Beim Übernehmen in die Live-Version mitnehmen und `start_url`/`scope` anpassen.

## 12. Wöchentliche Auslosung

**Umgesetzt am 08.12.2026: `werkzeuge/auslosung.py`** (nur Python-Standardbibliothek, keine Webabrufe). Damit das Dashboard jede Woche anders aussieht, lost dieses kleine Programm im Wochenlauf aus (nicht Claude „per Zufall“; Aufruf in `RECHERCHE.md` Abschnitt 3). Es liest die Palettendatei aus `steuerung.json` (Feld `palette`), die Bilderliste und das Wochenende aus `daten/wochenende.js` und schreibt `daten/gestaltung.js` (Ergebnis) und `daten/auslosung.json` (Abhakliste und Verlauf). Aufbau beider Dateien: `DATENFORMAT.md`. In den Entwürfen ist die Auslosung nur nachgestellt.

**Farbwelten:**

1. Checkliste aller Farbwelten der gewählten Palettendatei (`COLOR_PALETTES_WADA_EXTENDED.md`, `WADA-01` bis `WADA-40`), mit Vermerk „verwendet“.
2. Jede Woche 5 noch nicht verwendete Farbwelten zufällig ziehen und zufällig den 5 Bereichen zuordnen.
3. Diese 5 als verwendet markieren.
4. Sind alle verwendet (bei 40 Welten nach 8 Wochen), Checkliste zurücksetzen. Reichen die übrigen nicht für 5, wird zurückgesetzt und neu gezogen.

**Bilder:**

1. Je Bildordner (Musik, Bühne, Feste, Ausstellung) eine Checkliste der Bilder.
2. Jede Woche je Ordner 1 nicht verwendetes Bild zufällig ziehen, als verwendet markieren. Also 4 Bilder pro Woche.
3. Sind alle verwendet, Checkliste dieses Ordners zurücksetzen (Ordner werden zu unterschiedlichen Zeiten zurückgesetzt).
4. **Weihnachtszeit im Bereich Feste** (Projektinhaber, 08.12.2026): **vom ersten November- bis zum letzten Januarwochenende nur und ausschließlich Weihnachtsmarktbilder** (Unterordner `Weihnachtsmaerkte`), in der übrigen Zeit nie. Maßgeblich ist der Monat des Freitags (Wochenend-Kennung): Das Wochenende Fr 30.10. bis So 1.11. zählt noch nicht dazu, Fr 29.1. bis So 31.1. noch ja (Festlegung von Claude). Weihnachtsmarktbilder und übrige Feste-Bilder haben **je eine eigene Abhakliste**; zurückgesetzt wird nur die gerade verwendete, so geht der Stand der anderen nicht verloren. Bei 10 Weihnachtsmarktbildern und rund 13 Wochenenden von November bis Januar wiederholen sich in jeder Weihnachtszeit etwa 3 Bilder.

**Bei der Umsetzung ergänzt (08.12.2026, von Claude, nicht ausdrücklich bestätigt):**

- **Je Wochenende nur einmal losen.** Ein zweiter Aufruf für dasselbe Wochenende (Nachlauf, Wiederholung nach Abbruch) schreibt dasselbe Ergebnis und hakt nichts zusätzlich ab.
- **Nach dem Zurücksetzen die Vorwoche meiden:** Farbwelten und Bild der Vorwoche werden in der neuen Runde nicht gleich wieder gezogen, wenn genug andere da sind.
- **Palettenwechsel** in `steuerung.json`: Die Liste der Farbwelten beginnt von vorn.
- Bilder, deren Datei fehlt, werden nicht gezogen (Meldung). Neue Bilder in der Bilderliste kommen von selbst dazu.
- Der Zufall hat als Startwert Wochenend-Kennung und Palettendatei; so ist jedes Ergebnis nachvollziehbar.
- Bei der 108er-Datei (4 Farben) lost das Programm auch die Hintergrundfarbe (Abschnitt 10).

**Im Browser** (keine Speicherung je Kachel nötig): Kachelfarben, Plätze der Bildkacheln und Zuordnung der Bildstellen zu den Bildkacheln per Zufallsgenerator mit **Startwert = Wochenend-Kennung**. So bleibt alles die ganze Woche gleich.

**Bildstellen:** Werden **einmal beim Umwandeln** jedes Bildes automatisch gemessen (Stellen mit Kontrast und Details, keine leere Wand) und in einer Bilderliste gespeichert (6–8 Stellen je Bild, in Prozent). Das Auslosungsprogramm übernimmt sie von dort. Wenn eine Sichtprüfung im Browser möglich ist, tauscht Claude einen offensichtlich leeren Ausschnitt aus; nicht perfekte Ausschnitte sind in Ordnung. Der Projektinhaber muss sich wöchentlich um nichts kümmern.

**Geprüft (08.12.2026)** in einer Testkopie mit 120 aufeinanderfolgenden Wochen: jede Runde aus 8 Wochen enthält alle 40 Farbwelten genau einmal; nie eine Farbwelt oder ein Bild der Vorwoche; in Musik, Bühne und Ausstellung die ersten 56 / 48 / 58 Wochen alle Bilder verschieden; im Bereich Feste von November bis Januar ausschließlich und sonst nie Weihnachtsmarktbilder, beide Gruppen je Runde ohne Wiederholung (Nachtest nach der Regeländerung, 08.12.); zweiter Aufruf ändert nichts; Fehlerfälle (kein Freitag, Palette fehlt) schreiben nichts; 108er-Datei mit gelostem Hintergrund. Nicht geprüft: in der Cloud.

## 13. Bilder (für später)

- Für das Web werden alle Originale **einmal vorab** in WebP umgewandelt, **in Originalgröße (3168 × 1344 px; alle 209 Originale am 05.12. so gemessen) mit Qualitätsstufe 82**, eine Fassung für alles (großes Bild und Ausschnitte). **Entscheidung des Projektinhabers vom 05.12.2026** nach Sichtvergleich in Entwurf D; sie ersetzt die frühere Vorgabe 2400 × 1018 px (dort etwas unschärfer).
- Gemessen an den 4 Beispielbildern: 372 bis 1.006 kB je Bild (zusammen 2,8 MB statt 32 MB). Hochgerechnet auf den ganzen Bestand grob 150 MB. Ist das fürs Handy zu groß, später eine kleinere Fassung ergänzen.
- Umwandlung mit Pillow, Verfahren 6; Farbprofil übernehmen (so in `entwuerfe/d-farbwelten/webp_testkopien.py` erprobt).
- Ordnerstruktur wie `Bilder-Original/` (Bereich/Unterordner). Neue Bilder werden einzeln nachgezogen.
- Dabei entsteht die **Bilderliste** mit Bereich, Unterordner, Weihnachts-Kennzeichen, Mittelpunkt und Bildstellen.
- Das Umwandlungsprogramm ist eine **eigene Aufgabe**, nicht Teil der Entwürfe. Auftrag mit allen Einzelheiten: **`bauplan/BILDER.md`** (05.12.).

## 14. Umsetzung der Entwürfe

**Ordner:** `entwuerfe/d-farbwelten/` (eigene HTML-, CSS- und JS-Dateien). Datenlogik aus `entwuerfe/gemeinsam.js` (Datumsfunktionen, Tagesfilter, Zustände, sichere Links) übernehmen oder anpassen, wo es passt; die Dateien von A, B, C nicht ändern. Link auf der Übersicht `entwuerfe/index.html` ergänzen.

**Testdaten:**

- Standard: `daten/wochenende_2026-12-11.js` (11.–13.12.2026). Umschaltbar auf `daten/wochenende_2026-12-04.js`.
- Keine Datumsverschiebung. Weil die Wochenenden bald vorbei sind, im Entwurf „nicht aktuell“ nur über den Zusatz `zustand=alt` auslösen.
- Kennzeichnung „Testdaten“ sichtbar.
- Zustände wie bisher über die Adresszeile: `zustand=auszug,ausfall,pause,leer,unvollstaendig,alt`.

**Testschalter in der Adresszeile** (Namen dürfen abweichen, dann in der Übersicht erklären):

- `palette=` Palettendatei (alle drei; Standard ist die gewählte, `wada` = `COLOR_PALETTES_WADA_EXTENDED.md`)
- `woche=` Wochennummer ab 1 für eine simulierte Auslosung mit Abhakliste wie in Abschnitt 12 (andere Woche → andere Farbwelten, Bilder, Kachelfarben, Bildkachel-Plätze; seit 05.12.)
- `welten=` feste Farbwelten für die 5 Bereiche in der Reihenfolge Tipps, Musik, Bühne, Sonstige, Ausstellungen
- `schrift=` Schrift-Kandidat
- `daten=` Testwochenende

**Farbwerte:** Aus allen drei Palettendateien eine JS-Datei mit den HEX-Werten erzeugen (am besten mit einem kleinen Skript, damit ein Austausch leicht bleibt). Die Werte exakt übernehmen.

**Beispielbilder:** Je Bereich 1 Bild **direkt aus `Bilder-Original/`** laden (relativer Pfad `../../Bilder-Original/...`), keine Kopie, nichts davon committen. Vorschlag: `Musik/Klassische-Konzerte/Musik_Klassische-Konzerte_01.png`, `Buehne/Theater/Buehne_Theater_01.png`, `Feste/Weihnachtsmaerkte/Feste_Weihnachtsmaerkte_01.png`, `Ausstellung/Ausstellung_01.png`. Die Bilder vorher ansehen; Mittelpunkt und 6–8 Bildstellen für diese 4 **von Hand** festlegen. Die Originale sind groß (PNG, mehrere MB); für Entwürfe auf diesem Rechner ist das in Ordnung. Online würden diese Bilder fehlen. **Seit 05.12.:** Der Entwurf zeigt lokale WebP-Kopien nach Abschnitt 13 (`test-webp/`, nicht in Git); das Original dient als Ersatz, falls die Kopie fehlt. **Überholt noch am 05.12.:** Der Entwurf nimmt je Woche ein Bild je Ordner aus `Bilder-webp/`, mit Mittelpunkt und Bildstellen aus der Bilderliste.

**Muss weiter gelten** (wie bisher): `noindex`, `referrer: no-referrer`, keine fremden Server zur Laufzeit, läuft per Doppelklick (`file://`) und über den Vorschau-Server `entwuerfe` (`.claude/launch.json`), barrierearm bedienbar (Knöpfe mit `aria-pressed` / `aria-expanded`, sichtbarer Fokus, Ansage der Trefferzahl nach dem Filtern, Tastaturbedienung).

**Prüfen vor der Übergabe:**

- Breiten 375, 768 und 1200 px: kein seitliches Scrollen, Raster wie in Abschnitt 6.
- Tagesfilter und Unterfilter zusammen, Auf- und Zuklappen, Rücksprung auf „Alle“.
- Zahlen in Klammern stimmen mit den Daten überein.
- Bildkacheln verschwinden mit ihrer Veranstaltung; nie zwei Bildkacheln nacheinander.
- Kontrastausgabe: alle Paare mindestens AA.
- Mehrere `woche`-Werte und alle drei Palettendateien durchsehen; Screenshots für den Projektinhaber.
- Nicht Geprüftes ausdrücklich nennen (z. B. echtes iPhone).

Danach `STATUS.md` aktualisieren und einen lokalen Commit vorschlagen.

## 15. Offen

- ~~Ob die feststehenden Bilder auf echten Handys überzeugen.~~ iPhone geprüft am 08.12.2026 (Projektinhaber): bleiben beim Scrollen stehen. Android nicht geprüft.
- Anzeige mehrerer Wochenenden (`vorschau_wochenenden` 3) – das Layout zeigt bisher eines.
- ~~Ob die Recherche das Feld `draussen` weiter füllt.~~ Entschieden 08.12.2026: Das Feld bleibt in den Daten, wird nicht angezeigt.
- ~~Wo die Palettendatei eingestellt wird, Format von `daten/gestaltung.js` und der Checklisten.~~ Erledigt 08.12.2026: `steuerung.json` (Abschnitt 10), Formate in `DATENFORMAT.md`.
- Ob eine kleinere Handy-Fassung der WebP-Bilder nötig ist. Stand 08.12.2026: nicht nötig, auf dem iPhone im 5G-Netz war die Seite sofort da (erster Aufruf rund 3,2 MB). Bei schwachem Netz nicht geprüft.
- Ob der Wochenlauf in der Cloud einen Browser für die Sichtprüfung hat (Schritt 7).

## 16. Live-Version (08.12.2026)

Gebaut nach dem am 08.12. freigegebenen Plan, als **Kopie von Entwurf D** im Hauptordner; der Entwurf bleibt unverändert als Vorlage.

| Datei | Inhalt |
|---|---|
| `index.html` | Seite; lädt `daten/wochenende.js`, `daten/gestaltung.js`, `js/farben.js`, `js/app.js` |
| `css/stil.css` | aus `stil.css` und `schriften.css` des Entwurfs, nur TeX Gyre Adventor, ohne gelbes Band |
| `js/farben.js` | Zufall mit Startwert, Kachelfarben, Schriftkontrast (ohne die nachgestellte Auslosung) |
| `js/app.js` | Anzeige, Filter, Bilder, Knopf „nach oben“ |
| `schrift/` | Adventor Normal und Fett mit Lizenz und `HERKUNFT.md` |
| `icons/` | Kopie der Icons und des Manifests; Startadresse und Bereich zeigen relativ auf den Hauptordner |

**Unterschiede zum Entwurf:**

- Kein gelbes Band, keine Schalter in der Adresszeile, keine Kontrollausgabe in der Konsole, keine Schriftkandidaten außer Adventor.
- **Wochenende:** das früheste, dessen Sonntag nach dem Datum des Geräts noch nicht vorbei ist; sind alle vorbei, das letzte mit „Nicht aktuell – nächste Aktualisierung geplant für Mi 16.12.“ (nächster Mittwoch oder Freitag nach heute; seit 11.12.2026, vorher „Nicht aktuell: Dieses Wochenende ist vorbei.“). „Stand vom“ mit Wochentag (Abschnitt 3).
- **Farbwelten und Bilder** aus `daten/gestaltung.js` (Abschnitt 12). **Startwert** für Kachelfarben, Plätze der Bildkacheln und Ausschnitte ist die Wochenend-Kennung.
- **Fehlt `gestaltung.js` oder ist sie unvollständig:** feste Ersatzfarben WADA-01 bis -05, keine Bilder (Entscheidung 08.12.). Gehört sie zu einem anderen Wochenende, wird sie trotzdem verwendet.
- **Fehlt `wochenende.js`:** Hinweis „Zurzeit sind keine Daten vorhanden.“, kein Tagesfilter.

**Geprüft (08.12.2026):**

- Vorschau-Browser bei 375, 768, 1200 und 1600 px mit allen Tagesfiltern und aufgeklappten Bereichen: kein seitliches Scrollen, 1 / 2 / 4 Spalten; Zahlen in allen Filterknöpfen und die Ansagen gleich wie Entwurf D mit denselben Daten (Vergleich bei 375 px).
- Per Doppelklick (`file://`) in Edge ohne Fenster: Zeitraum, 35 Kacheln, 41 Ausstellungen, 4 Bilder.
- Sonderfälle in einer Testkopie: Wochenende vorbei, Datei mit zwei Wochenenden, `gestaltung.js` fehlt / unvollständig / für ein anderes Wochenende, Bilder fehlen, Pause mit Hinweisen, Quellenfehlern, „Auszug“ und „unvollständig“, `wochenende.js` fehlt. Keine Skriptfehler.
- Icons und Manifest werden geladen.
- **Online (08.12., nach Schritt 6):** am PC alle Dateien geladen; auf einem iPhone im 5G-Netz vom Projektinhaber geprüft: sofort da, feststehende Bilder, Filter, Knopf „nach oben“, Installation auf dem Home-Bildschirm in Ordnung (`EINRICHTUNG.md` Abschnitt 3).
- **Nicht geprüft:** Android; schwaches Netz; Vorlesehilfe und Tastatur nur wie im Entwurf.
