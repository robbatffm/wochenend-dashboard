# PRUEFUNGEN – offene Prüfungen (Schritt 2)

Stand: 27.11.2026 · Grundlage für `QUELLEN.md` und `RECHERCHE.md` (Schritt 3)

**Einordnung:** Keine Rechtsberatung. „Kein Verbot gefunden“ heißt nur: In den geprüften Seiten stand keines. Die Rechtsseiten wurden über ein Abrufwerkzeug gelesen, das seine Befunde selbst zusammenfasst; Klauseln wurden nicht zusätzlich am Original gegengelesen. Alle Abrufe liefen vom lokalen Rechner, nicht aus der Cloud.

## 1. Regeln

### Für alle Quellen (Entscheidung 27.11.2026)

- Nur Fakten übernehmen: Titel, Datum, Uhrzeit, Ort, Link.
- Kurzbeschreibung in eigenen Worten, **kein kopierter Text**.
- In Schritt 3 in `RECHERCHE.md` übernehmen.

### Zusätzlich für hr (Entscheidung 27.11.2026)

1. Nutzung nur, wenn das Abrufwerkzeug **nicht** als `ClaudeBot` anfragt. Sonst hr nicht nutzen.
2. Jeder hr-Eintrag nennt die Quelle „hr-Sinfonieorchester“ mit Link.
3. Es gilt die Regel für alle Quellen (nur Fakten, eigene Worte).

Folgerung für `RECHERCHE.md`: hr nur mit dem geprüften Web-Abruf-Werkzeug abrufen, nicht mit anderen Programmen (z. B. `curl`).

## 2. hr-Sinfonieorchester

**robots.txt** (Wortlaut am 27.11.2026 im Browser kopiert; Stand der Datei laut Kopf: 19.05.2026)

- Vollsperre für eine Liste benannter KI-Crawler, darunter `claudebot`. `Claude-User` ist nicht genannt.
- Der ARD-Vorbehalt nach § 44b Abs. 3 UrhG untersagt Text- und Data-Mining; die automatische Nutzung zum Training oder zur Entwicklung von KI ist ohne schriftliche Zustimmung verboten.
- Ausgenommen ist laut Vorbehalt automatischer Zugriff ausschließlich für RAG/Grounding, wenn die technischen Vorgaben der Datei eingehalten werden und die Quelle genannt wird.
- Für alle übrigen Kennungen (`*`) sind nur einzelne Pfade gesperrt: `/noindex/`, `/suche/index~suggest.jsp` sowie Adressen mit `query=`, `sophoraSSI=true` oder `at_campaign=hr3_kopf_hoch`.

**User-Agent-Prüfung (Bedingung 1): erfüllt**

- Claude Code 2.1.330 (Desktop-App): Der Web-Abruf setzt als Kennung `Claude-User (…; +https://support.anthropic.com/)`, nicht `ClaudeBot`.
- Methode: Durchsuchen des installierten Programms (die Abruf-Funktion setzt diese Kennung). **Keine Messung im Netz:** Der Test mit einem lokalen Empfänger scheiterte, weil das Werkzeug auf HTTPS umstellt.
- Gilt nur für diese Version und diesen Rechner. **In Schritt 7 für die Cloud-Aufgabe erneut prüfen** (auch nach Werkzeugwechsel).

**Bewertung:** Nutzung nach Entscheidung des Projektinhabers unter obigen Bedingungen. Ob der Wochenlauf rechtlich unter die RAG/Grounding-Ausnahme fällt, ist nicht rechtlich geprüft.

**Offen:** Die Startseite verlinkt Impressum und Datenschutz auf `www.hr.de` (andere Domain); Nutzungsbedingungen waren nicht verlinkt (Teil der Seite nur zusammengefasst). `hr.de` wurde nicht abgerufen. Die Konzertseiten wurden in Schritt 2 nicht abgerufen.

## 3. Nutzungsbedingungen weiterer Quellen

| Quelle | robots.txt | Geprüfte Rechtsseiten | Befund | Entscheidung / Empfehlung |
|---|---|---|---|---|
| Mousonturm | alles erlaubt | `/en/26/legal-notice` (englisch) | Kein Verbot gefunden; Hinweis auf Urheberrecht an Fotos und Videotrailern. AGB dort nicht verlinkt; deutsche Fassung nicht geprüft. | nutzen, ohne Bilder |
| PRINZ | keine relevante Sperre | `/impressum/`, `/agb/`, `/anb/` | Kein ausdrückliches Verbot automatischen Auslesens gefunden. **Aber:** ANB 5.1 beschränkt die Nutzung auf private Zwecke und verlangt für Vervielfältigung, Veröffentlichung und kommerzielle Verwendung eine schriftliche Genehmigung. Die ANB gelten laut Zusammenfassung für registrierte Nutzer. Das Impressum erlaubt Kopien nur privat und nicht kommerziell. AGB richten sich an Geschäftskunden. | **gestrichen** (Entscheidung 27.11.2026; Dashboard ist öffentlich, PRINZ war nur Ergänzung) |
| Eventim | Zeitüberschreitung (60 s) | Startseite: ebenfalls Zeitüberschreitung | **Nicht prüfbar.** Ursache unbekannt. Die Veranstaltungsort-Seiten wurden nicht abgerufen. | **wird nicht verwendet** (Entscheidung 27.11.2026) |
| Gallus Theater | gesperrt: `/vob/`, `/prog/vob*`, `/pool/` | `/info/impressum.php` | Keine einschlägige Klausel gefunden. | nutzen; Ticket-Links `/prog/vob.php` **nicht** abrufen |
| Ticket Tailor (Jazzkeller) | Veranstaltungspfad nicht gesperrt; `/checkout/*` und bestimmte Parameter-Adressen gesperrt | `terms-of-use`, `terms-and-conditions`, `acceptable-use-policy` | Kein Bot- oder Scraping-Verbot gefunden. Kommerzielle Nutzung von Website-Inhalten braucht eine Lizenz; Dashboard ist nicht kommerziell. | nutzen; Jazzkeller-Seite ohne Parameter abrufen |

**Folgen ohne Eventim:** Der Käs-Umweg über Eventim fällt weg (Ersatz: Programmheft, siehe 5.). Die mögliche Ergänzung zur Alten Oper fällt weg; Abdeckung in Schritt 8 besonders prüfen.

**Folgen ohne PRINZ:** Ergänzung bei Sonstigen Konzerten und bei Festen fällt weg; Hauptweg für Feste bleibt `FESTE.md`.

Wo diese Datei von `BRIEFING.md` Abschnitt 8 abweicht, gilt diese Datei (das Briefing bleibt als Stand vom 21.11.2026 unverändert).

## 4. Technische Prüfungen

| Prüfung | Ergebnis | Folgerung |
|---|---|---|
| Bürgerstiftung `/programm/veranstaltungen/musik` | **Funktioniert.** Nur Einträge der Kategorie Musik, mit Einzel-Links; vollständig gelesen. Zeigte 18.11.2026–28.01.2027, also auch Vergangenes. Monatslinks der Form `/musik/JJJJ-MM` vorhanden (nicht einzeln getestet). robots.txt ohne Sperren. | diese Adresse verwenden; vergangene Termine filtern |
| Neues Theater Höchst ohne `cHash` | **Monatsfilter wird ohne `cHash` ignoriert** (getestet: `?m=Januar&y=2027`). Basisseite ohne Parameter beginnt beim aktuellen Tag; wörtlich lesbar bis 20.04.2027, danach nur unzuverlässig zusammengefasst. Einzel-Links vorhanden. robots.txt: 404 (keine vorhanden). | **Basisseite verwenden**; reicht für Stufe 1 und 2, Monatsfilter unnötig |
| Gallus `/prog/prog.php` | **Gut lesbar,** vollständig; ca. 48 Termine bis 11.04.2027, Einzel-Links `/JJJJ/MM/name.php`, keine fremden Orte. Kindertheater und Filme stehen auf eigenen Seiten. | Bewertung von „mittel“ auf „gut“ |

## 5. Die Käs

**Programmheft-PDF: zwei Links gefunden** auf `https://www.diekaes.de/aktuelles/programm/` (robots.txt sperrt nur den Verwaltungsbereich; eine Ausnahme darin ist erlaubt). Die Adressen stehen in einem Skriptblock im Quelltext, nicht als normale Links. Vermutung (nicht getestet): Der normale Web-Abruf zeigt sie nicht.

| Heft laut Seite | Adresse | Größe | Zuletzt geändert |
|---|---|---|---|
| September 2026 – Januar 2027 | https://www.diekaes.de/wp-content/uploads/2026/05/Programm-Sep26_21.Text-Karte-FV_Druckversion.pdf | 3.281.689 Bytes (ca. 3,3 MB) | 27.05.2026 |
| Januar 2027 – Juli 2027 (Dateiname: Feb–Juli 27) | https://www.diekaes.de/wp-content/uploads/2026/11/Programm_Feb-Juli27_16_Druckversion.pdf | 3.027.328 Bytes (ca. 3,0 MB) | 24.11.2026 |

### Impressum (`/die-kaes/impressum/`, vollständig gelesen)

- Kein Verbot von automatischem Auslesen, Text- und Data-Mining oder Verlinken gefunden; keine Datenbank-Klausel. AGB oder Nutzungsbedingungen sind dort nicht verlinkt.
- **Abschnitt 3 (Urheberrecht):** Vom Betreiber selbst erstellte Grafiken, Töne, Videos und Texte dürfen ohne ausdrückliche Zustimmung nicht in anderen Veröffentlichungen verwendet werden; keine Ausnahme für nicht kommerzielle Nutzung. Das Programmheft wird nicht eigens genannt.
- Folgerung: keine Texte und Bilder übernehmen, nur Fakten und eigene Worte. Nicht rechtlich geprüft.

### Lesetest der Programmhefte (bestanden, mit Einschränkungen)

Beide PDFs am 27.11.2026 nur in einen temporären Ordner außerhalb des Projekts geladen und mit dem vorhandenen `pdftotext` gelesen (keine Installation). Größen wie oben. Eine Stichwortsuche im Text (u. a. Data-Mining, § 44b, Nachdruck, Vervielfältigung) ergab keinen Vorbehaltshinweis.

| | Heft 1 | Heft 2 |
|---|---|---|
| Seiten | 52 | 48 |
| Erkannte Termin-Kopfzeilen | 105 | 82 |
| Zeitraum laut Kopfzeilen | 04.09.2026 – 29.01.2027 | 01.02.2027 – 18.06.2027 |
| Kopfzeilen ohne vollständige Uhrzeit | 5 | 3 |
| Wochentag passt nicht zum Datum | 1 (12.01.2027) | 1 (16.02.2027) |

**Aufbau:** Monatsübersichten (Tag, Name, Untertitel; in der Stichprobe ohne Uhrzeit) und Detailseiten, deren Kopfzeile Wochentag, Tag, Monat und Uhrzeit nennt. Das Jahr ergibt sich aus dem Zeitraum des Hefts.

**Beim Einlesen beachten:**

- Uhrzeit steht ohne Trennzeichen (`2000` = 20:00), teils getrennt oder nur im Seitentext; solche Fälle einzeln prüfen.
- Bei den zwei Abweichungen nennen die Übersichtsseiten den richtigen Wochentag (jeweils Di): Fehler in der Kopfzeile des Hefts. Regel: Tag und Monat verwenden, Wochentag aus dem Datum berechnen, Abweichungen mit der Übersicht abgleichen.
- Nicht geprüft: Vollzähligkeit gegenüber den Übersichten, abweichende Spielorte, Einzel-Links im PDF.

**Grenzen:** Ein Heft zeigt **keine** späteren Absagen, Verschiebungen oder Zusatztermine (Briefing Abschnitt 7 Regel 6 ist damit allein nicht erfüllbar). Einzel-Links je Termin sind nicht bekannt; vorerst auf die Programmseite verlinken.

**Empfehlung (in Schritt 3 entscheiden):** Je Heft einmal in einer Sitzung einlesen und nur eine eigene Faktenliste (Titel, Datum, Uhrzeit, Ort, Link) ablegen; der Wochenlauf filtert daraus. So braucht die Cloud-Aufgabe kein PDF zu lesen (dort nicht getestet). Dazu eine Erinnerung vorsehen, wenn die Liste ausläuft. Das Repo ist öffentlich: PDFs und kopierte Texte nicht einchecken.


**Reservix-Shop: nicht nutzbar** (Entscheidung 27.11.2026). Die robots.txt wurde mit HTTP 403 abgelehnt; die Veranstaltungsseite wurde nicht abgerufen.

## Nachtrag aus Schritt 3 (27.11.2026)

- **Käs `/aktuelles/`:** als Text vollständig lesbar; Abschnitt „Verschiebungen“ mit 4 Einträgen (Name, ursprünglicher Termin, Ersatztermin mit Uhrzeit, Jahre genannt). Keine Absagen, keine Zusatztermine, kein Stand-Datum.
- **visitfrankfurt:** Impressum beschränkt die Nutzung aller Website-Daten (Einzelheiten in `FESTE.md`). Abrufe beendet, nichts übernommen.
- 5 weitere Anfragen: 1 Käs-Seite · visitfrankfurt: robots.txt, Festseite, Impressum, AGB.
- **Käs-Faktenliste erstellt** (`KAES_PROGRAMM.md`, 199 Zeilen). Maschinelle Gegenprobe: alle Daten mit Detail-Kopfzeile enthalten, keine dort lesbare vierstellige Uhrzeit fehlt; 12 Zeilen stehen nur in den Übersichten. Namen nur stichprobenartig (Wortanfang) maschinell geprüft, Programmtitel nicht. Ergänzt Abschnitt 5: Es gibt abweichende Spielorte (Saalbau Bornheim, Saalbau Enkheim, Friedberger Warte), und Heft 2 reicht mit einem Sommerprogramm bis August 2027.

- **Entscheidung:** visitfrankfurt ist gestrichen.
- **Museumsufer:** Impressum geprüft (1 Anfrage, ohne vorherige robots.txt; diese ist in Schritt 4 zu prüfen). „Rein private Zwecke“ bezieht sich laut Wortlaut auf Texte, Bilder und sonstige Inhalte sowie Layout und Design. Quelle bleibt; Einzelheiten in `QUELLEN.md`.

## 6. Abrufprotokoll

27.11.2026, Schritt 2: 34 Anfragen an Quellen-Websites: 10 robots.txt · 6 Startseiten · 9 Rechtsseiten (inkl. Käs-Impressum) · 3 technische Prüfseiten · 1 Test ohne `cHash` · 1 Käs-Programmseite (`curl`) · 2 Größenabfragen der PDFs (nur Kopfzeilen) · 2 PDF-Downloads (temporär).

Schritt 3: 6 Anfragen (die 5 aus dem Nachtrag und das Museumsufer-Impressum).

Keine Anmeldung, keine Formulare. Die PDFs wurden nie ins Projekt übernommen und nach dem Erstellen der Faktenliste in den Papierkorb verschoben; aus den Heften sind nur die Fakten in `KAES_PROGRAMM.md` im Projekt.
