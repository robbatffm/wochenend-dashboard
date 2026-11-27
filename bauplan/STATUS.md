# STATUS – Wochenend-Dashboard Frankfurt

Stand: 27.11.2026

## Aktueller Stand

- Git-Archiv mit Hauptzweig `main`; öffentliches GitHub-Repo `robbatffm/wochenend-dashboard` als `origin` verbunden. GitHub Pages ist noch nicht eingerichtet (Schritt 6).
- Git-Autor nur für dieses Projekt gesetzt: Name `robbatffm`, E-Mail = GitHub-noreply-Adresse.
- Vorhanden: `CLAUDE.md`, `steuerung.json`, `.gitignore` und in `bauplan/`: `BRIEFING.md`, `STATUS.md`, `PRUEFUNGEN.md`, `QUELLEN.md`, `FESTE.md`, `DATENFORMAT.md`, `KAES_PROGRAMM.md`, `RECHERCHE.md`.
- Wo `PRUEFUNGEN.md`/`QUELLEN.md` bei Quellen vom Briefing Abschnitt 8 abweichen, gelten die neueren Dateien.
- Noch keine Testrecherche; keine Ergebnisdaten (`daten/`) vorhanden.

## Letzter abgeschlossener Schritt

**Schritt 3** aus Abschnitt 12: Dateien erstellt, durchgesehen und bestätigt (Push-Stand zeigt `git status -sb`).

## Nächster Schritt

**Schritt 4** (Testrecherche von Hand, Kontingent messen). **Erst nach Freigabe beginnen:** Der Projektinhaber liest vorher die Nutzungsanzeige ab. Zuerst Plan vorstellen, Webabrufe neu freigeben lassen. Davor bzw. dabei:

- robots.txt prüfen für `museumsgesellschaft`, `alteoper`, `oper`, `schauspiel`, `volksbuehne`, `komoedie`, `stalburg`, `schmiere`, `museumsufer`.
- Testen, ob große Seiten mit dem Web-Abruf lesbar sind (ca. 40.000 Zeichen wörtlich), besonders `hr`. Reicht die hr-Seite nicht: nach kleinerer hr-Konzertseite suchen, **höchstens 2 Abrufe** (freigegeben am 27.11.2026).
- hr nur, wenn die Umgebung in der Tabelle in `RECHERCHE.md` Abschnitt 4 freigegeben ist (andere Version: erst neu prüfen).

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

## Offene Fragen und bekannte Probleme

- Museumsufer: Ob „sonstige Inhalte“ im Impressum auch die Ausstellungsangaben erfasst, ist rechtlich nicht geprüft.
- Die Käs: Hefte zeigen keine späteren Absagen oder Zusatztermine; `/aktuelles/` nannte am 27.11. nur Verschiebungen. Einzel-Links nicht bekannt. Impressum schränkt die Übernahme eigener Texte und Bilder ein. Einige Termine `unklar` oder „nur Übersicht“.
- `FESTE.md`: Zeiträume stammen aus Vorwissen.
- „Sonstige Konzerte“ hat ohne PRINZ nur noch eine eigene Quelle.
- Alte Oper: ohne Eventim keine Ergänzung; Abdeckung in Schritt 8 prüfen.
- Bilder (Briefing Abschnitt 9): mit der Faktenregel noch nicht abgestimmt; in Schritt 5 besprechen.
- hr: Bedingungen auf `hr.de` nicht geprüft.
- Cloud-Lauf (Schritt 7): User-Agent und Erreichbarkeit der Quellen erneut prüfen.
- Wöchentlicher Lauf: Ausnahme von der Push-Rückfrage muss in Schritt 7 festgelegt werden.
- Das Repo ist öffentlich: Vor jedem Commit darauf achten, dass keine persönlichen Angaben oder Zugangsdaten enthalten sind. Die Pages-Voraussetzung wird in Schritt 6 überprüft.
- GitHub-Kommandozeilenwerkzeug `gh` ist nicht installiert; bisher nicht nötig.
