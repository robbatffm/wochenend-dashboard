# STATUS – Wochenend-Dashboard Frankfurt

Stand: 27.11.2026

## Aktueller Stand

- Git-Archiv mit Hauptzweig `main`; öffentliches GitHub-Repo `robbatffm/wochenend-dashboard` als `origin` verbunden. GitHub Pages ist noch nicht eingerichtet (Schritt 6).
- Git-Autor nur für dieses Projekt gesetzt: Name `robbatffm`, E-Mail = GitHub-noreply-Adresse.
- Vorhanden: `CLAUDE.md`, `steuerung.json`, `.gitignore` und in `bauplan/`: `BRIEFING.md`, `STATUS.md`, `PRUEFUNGEN.md`, `QUELLEN.md`, `FESTE.md`, `DATENFORMAT.md`, `KAES_PROGRAMM.md`, `RECHERCHE.md`.
- Wo `PRUEFUNGEN.md`/`QUELLEN.md` bei Quellen vom Briefing Abschnitt 8 abweichen, gelten die neueren Dateien.
- Noch keine Testrecherche; keine Ergebnisdaten (`daten/`) vorhanden.

## Letzter abgeschlossener Schritt

Schritt 2 aus Abschnitt 12. **Schritt 3:** alle Dateien erstellt und gesamtgeprüft; Durchsicht durch den Projektinhaber und Push stehen aus.

## Nächster Schritt

1. Dateien aus Schritt 3 durchsehen; Push nach Rückfrage (ob schon gepusht ist, zeigt `git status -sb`).
2. Offene Entscheidung: visitfrankfurt als Ergänzungsquelle streichen? (Empfehlung: ja)
3. Danach Schritt 4 (Testrecherche von Hand, Kontingent messen): zuerst Plan vorstellen, Webabrufe neu freigeben lassen. Davor bzw. dabei:
   - robots.txt prüfen für `museumsgesellschaft`, `alteoper`, `oper`, `schauspiel`, `volksbuehne`, `komoedie`, `stalburg`, `schmiere`, `museumsufer`.
   - `museumsufer`: Das Briefing nennt „rein private Zwecke“. Angesichts der Entscheidungen zu PRINZ und visitfrankfurt Wortlaut prüfen (einzige Quelle für Ausstellungen).
   - Testen, ob große Seiten mit dem Web-Abruf lesbar sind (ca. 40.000 Zeichen wörtlich), besonders `hr`.
   - hr nur, wenn die Umgebung in der Tabelle in `RECHERCHE.md` Abschnitt 4 freigegeben ist (andere Version: erst neu prüfen).

## Stand Schritt 3

| Aufgabe | Ergebnis |
|---|---|
| Käs `/aktuelles/` | Text, vollständig; nur „Verschiebungen“; keine Absagen oder Zusatztermine, kein Stand-Datum |
| `QUELLEN.md` | 16 Quellen mit Prüfstand |
| `FESTE.md` | 16 Feste; alle Zeiträume „ungeprüft“; visitfrankfurt ruht |
| `DATENFORMAT.md` | Format-Version 1; erfundenes Beispiel ist gültiges JSON |
| `KAES_PROGRAMM.md` | 199 Zeilen, abgedeckt bis 31.08.2027; Gegenprobe zu Daten und Uhrzeiten bestanden |
| `RECHERCHE.md` | vollständig, **noch nicht erprobt** |
| Gesamtprüfung | Quellen- und Rubrik-Kennungen stimmen überein; keine fehlenden Dateien; keine sensiblen Treffer |

Die temporären Käs-PDFs (außerhalb des Projekts) werden nach Abschluss von Schritt 3 nicht mehr benötigt.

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

**Von Claude in Schritt 3 festgelegt, noch zu bestätigen** (Einzelheiten in `DATENFORMAT.md` und `RECHERCHE.md`):

- Wochenend-Kennung = Datum des Freitags; ein Eintrag je Veranstaltung und Wochenende mit Terminliste.
- Pause gilt einschließlich des Tages in `pausiert_bis`.
- Wochenlauf ändert nur Dateien in `daten/`; höchstens 6 Fest-Suchen und 5 Detailseiten je Lauf.
- hr in der Cloud gesperrt, bis die Kennung dort geprüft ist; vor jedem hr-Abruf robots.txt lesen.

## Offene Fragen und bekannte Probleme

- visitfrankfurt: Impressum beschränkt die Nutzung; Entscheidung offen.
- „Auszug“: Briefing Abschnitt 6 sagt „mehr Treffer als die Obergrenze“, Abschnitt 9 „Obergrenze erreicht“. Umgesetzt ist Abschnitt 6.
- Die Käs: Hefte zeigen keine späteren Absagen oder Zusatztermine; `/aktuelles/` nannte am 27.11. nur Verschiebungen. Einzel-Links nicht bekannt. Impressum schränkt die Übernahme eigener Texte und Bilder ein. Einige Termine `unklar` oder „nur Übersicht“.
- `FESTE.md`: Zeiträume stammen aus Vorwissen.
- „Sonstige Konzerte“ hat ohne PRINZ nur noch eine eigene Quelle.
- Alte Oper: ohne Eventim keine Ergänzung; Abdeckung in Schritt 8 prüfen.
- Bilder (Briefing Abschnitt 9): mit der Faktenregel noch nicht abgestimmt; in Schritt 5 besprechen.
- hr: Bedingungen auf `hr.de` nicht geprüft.
- `CLAUDE.md` nennt `RECHERCHE.md` noch als „entsteht in Schritt 3“; Änderung nur mit Zustimmung.
- Cloud-Lauf (Schritt 7): User-Agent und Erreichbarkeit der Quellen erneut prüfen.
- Wöchentlicher Lauf: Ausnahme von der Push-Rückfrage muss in Schritt 7 festgelegt werden.
- Das Repo ist öffentlich: Vor jedem Commit darauf achten, dass keine persönlichen Angaben oder Zugangsdaten enthalten sind. Die Pages-Voraussetzung wird in Schritt 6 überprüft.
- GitHub-Kommandozeilenwerkzeug `gh` ist nicht installiert; bisher nicht nötig.
