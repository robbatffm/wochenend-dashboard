# STATUS – Wochenend-Dashboard Frankfurt

Stand: 27.11.2026

## Aktueller Stand

- Git-Archiv mit Hauptzweig `main`; öffentliches GitHub-Repo `robbatffm/wochenend-dashboard` als `origin` verbunden. GitHub Pages ist noch nicht eingerichtet (Schritt 6).
- Git-Autor nur für dieses Projekt gesetzt: Name `robbatffm`, E-Mail = GitHub-noreply-Adresse.
- Vorhanden: `CLAUDE.md`, `bauplan/BRIEFING.md`, `bauplan/STATUS.md`, `bauplan/PRUEFUNGEN.md`, `steuerung.json`, `.gitignore`.
- Schritt 2 abgeschlossen: Ergebnisse und Quellen-Entscheidungen in `bauplan/PRUEFUNGEN.md` (geht bei Quellen dem Briefing Abschnitt 8 vor).
- Noch keine Testrecherche; keine Veranstaltungsdaten im Projekt gespeichert.

## Letzter abgeschlossener Schritt

Schritt 2 aus Abschnitt 12 (offene Prüfungen).

## Nächster Schritt

Schritt 3 (`QUELLEN.md`, `FESTE.md`, `DATENFORMAT.md`, `RECHERCHE.md`): zuerst Plan vorstellen und Freigabe abwarten. Dabei übernehmen:

- Regeln aus `PRUEFUNGEN.md` Abschnitt 1 in `RECHERCHE.md`.
- Ohne PRINZ, Eventim und Reservix.
- Quellenfeld mit Link im Datenformat (Pflicht für hr: „hr-Sinfonieorchester“).
- Die Käs: Verfahren mit dem Programmheft entscheiden (Empfehlung in `PRUEFUNGEN.md` Abschnitt 5).
- Vorgemerkt (27.11.2026), Die Käs:
  1. Der Wochenlauf gleicht die Käs-Liste mit der Verschiebungsseite https://www.diekaes.de/aktuelles/ ab (Seite noch nicht abgerufen oder geprüft).
  2. Hinweis in Protokoll/Dashboard, wenn der Zeitraum des aktuellen Käs-Hefts in weniger als 4 Wochen endet.
- Für die Faktenliste: Die Käs-PDFs liegen noch im temporären Sitzungsordner außerhalb des Projekts und werden bis nach Schritt 3 behalten. Falls der Ordner bereinigt wurde, neuen Download erst nach Freigabe (Adressen in `PRUEFUNGEN.md` Abschnitt 5).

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
| 27.11.2026 | Alle Quellen: nur Titel, Datum, Ort, Link; Kurzbeschreibung in eigenen Worten | Kein kopierter Text |
| 27.11.2026 | Reservix ist nicht nutzbar | Abruf mit HTTP 403 abgelehnt |
| 27.11.2026 | PRINZ gestrichen | Bedingungen schränken Veröffentlichung ein; war nur Ergänzung |
| 27.11.2026 | Eventim wird nicht verwendet | Nicht prüfbar (Zeitüberschreitung) |
| 27.11.2026 | Uhrzeit gehört zu den übernommenen Fakten | Dashboard sortiert nach Tag und Uhrzeit |
| 27.11.2026 | Käs-Programmhefte nur temporär laden, nicht ins Repo | Repo ist öffentlich |

## Offene Fragen und bekannte Probleme

- Die Käs: Programmhefte sind als Text lesbar, zeigen aber keine späteren Absagen oder Zusatztermine; Einzel-Links nicht bekannt. Impressum schränkt die Übernahme eigener Texte und Bilder ein.
- Alte Oper: ohne Eventim keine Ergänzung; Abdeckung in Schritt 8 prüfen.
- Bilder (Briefing Abschnitt 9): mit der Faktenregel noch nicht abgestimmt; in Schritt 5 besprechen.
- hr: Bedingungen auf `hr.de` nicht geprüft.
- Cloud-Lauf (Schritt 7): User-Agent und Erreichbarkeit der Quellen erneut prüfen.
- Wöchentlicher Lauf: Ausnahme von der Push-Rückfrage muss in Schritt 7 festgelegt werden.
- Das Repo ist öffentlich: Vor jedem Commit darauf achten, dass keine persönlichen Angaben oder Zugangsdaten enthalten sind. Die Pages-Voraussetzung wird in Schritt 6 überprüft.
- GitHub-Kommandozeilenwerkzeug `gh` ist nicht installiert; bisher nicht nötig.
