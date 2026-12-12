# EINRICHTUNG – Aufbau Schritt für Schritt

Stand: 12.12.2026 · Abschnitte 1–4 eingerichtet und geprüft (Abschnitt 4 in Schritt 7).

Zweck (Briefing Abschnitt 11): Alles, was **nicht im Repo steht**, aber für den Betrieb nötig ist – Einstellungen bei GitHub und bei Claude –, so festhalten, dass ein Neuaufbau ohne Vorwissen gelingt. Hier stehen **keine Zugangsdaten**; genannt wird nur, *welche* nötig sind.

## 1. Überblick

| Baustein | Wo | Einstellung liegt |
|---|---|---|
| Code, Bauplan, Daten, Bilder | GitHub-Repo `robbatffm/wochenend-dashboard` (öffentlich), Zweig `main` | im Repo |
| Anzeige | GitHub Pages: **https://robbatffm.github.io/wochenend-dashboard/** | bei GitHub (Abschnitt 3) |
| Wöchentliche Läufe | zwei geplante Claude-Aufgaben (Hauptlauf, Ergänzungslauf) | bei Claude (Abschnitt 4) |

Nötige Konten: ein GitHub-Konto mit Schreibrecht auf das Repo; ein Claude-Abo (Pro) für die geplanten Aufgaben, mit GitHub-Verbindung für die Cloud (Abschnitt 4.1).

## 2. Repo und lokaler Arbeitsordner

- Das Repo ist **öffentlich** (Voraussetzung für kostenloses GitHub Pages). Alles, was eingecheckt wird, ist für jeden lesbar.
- Lokal ist der Projektordner ein Klon des Repos. Der Git-Autor ist **nur für dieses Projekt** gesetzt (Name `robbatffm`, E-Mail = GitHub-noreply-Adresse des Kontos), damit weder Klarname noch persönliche Adresse in der Versionsgeschichte stehen:

  ```
  git config user.name "robbatffm"
  git config user.email "<noreply-Adresse aus den GitHub-Einstellungen unter Emails>"
  ```

- Nicht im Repo (`.gitignore`): `_backup/` (lokale Sicherungen), `Bilder-Original/` (Originalbilder), Word-Dateien, erzeugte Prüfseiten. Diese müssen **getrennt gesichert** werden.
- Lokal ansehen: `index.html` im Hauptordner per Doppelklick öffnen. In der Claude-Desktop-App gibt es außerdem Vorschau-Server in `.claude/launch.json` (nur auf diesem Rechner, nicht im Repo).

## 3. GitHub Pages

Eingerichtet am 08.12.2026 vom Projektinhaber.

1. Im Repo-Hauptordner liegt die leere Datei **`.nojekyll`**. Sie sorgt dafür, dass GitHub alle Dateien unverändert ausliefert (ohne Umwandlung durch Jekyll). Nicht löschen.
2. Auf GitHub das Repo öffnen → **Settings** → links **Pages**.
3. Unter „Build and deployment“: **Source** = „Deploy from a branch“; **Branch** = `main`, Ordner `/ (root)` → **Save**.
4. Nach 1–5 Minuten erscheint oben „Your site is live at https://robbatffm.github.io/wochenend-dashboard/“.
5. Übrige Felder unverändert lassen: kein „Custom domain“; „Enforce HTTPS“ ist bei der `github.io`-Adresse fest eingeschaltet; „Visibility“ (GitHub Enterprise) wird nicht gebraucht.

**Betrieb:**

- Nach jedem Push auf `main` baut GitHub die Seite neu (beim ersten Mal am 08.12. rund 1 Minute). Browser dürfen Dateien bis zu 10 Minuten zwischenspeichern (`max-age=600`, gemessen am 08.12.).
- Über die Pages-Adresse ist das **ganze Repo** abrufbar, auch `bauplan/`, `daten/` und `entwuerfe/`. Die Seite selbst hat `noindex`; für `.md`- und Datendateien wirkt das nicht.
- Abschalten: Settings → Pages → „Unpublish site“. Das Repo bleibt davon unberührt.

**Geprüft (08.12.2026):** am PC alle Dateien mit Status 200, HTTPS, `noindex`, Manifest und Icons; beim ersten Aufruf rund 3,2 MB, davon rund 3 MB die 4 Bilder. Auf einem iPhone im Mobilnetz (5G, ohne WLAN) durch den Projektinhaber: Seite sofort da, feststehende Bilder bleiben beim Scrollen stehen, Tages- und Unterfilter und Knopf „nach oben“ funktionieren, Installation auf dem Home-Bildschirm funktioniert. Nicht geprüft: Android.

## 4. Geplante Aufgaben (Schritt 7)

Eingerichtet am 12.12.2026 mit dem Projektinhaber. Zeiten und Erlaubnis festgelegt am 11.12.2026.

### 4.1 GitHub-Verbindung für die Cloud

Nötig, damit die Cloud das Repo laden und pushen kann (die Desktop-App hat einen eigenen Zugang).

1. Bei claude.ai angemeldet die Seite **https://claude.ai/connect-github** öffnen (Plugin „GitHub“ von Anthropic).
2. **„Hinzufügen“**: GitHub-Konto verbinden (Anmeldung bei GitHub selbst).
3. Bei „Claude GitHub App“ neben dem Konto **„Beheben“** bzw. „Auf GitHub installieren“. Auf der GitHub-Seite **„Only select repositories“** und nur `wochenend-dashboard` wählen → „Approve, Install & Authorize“. Die App erhält für dieses Repo u. a. Lesen und Schreiben von Code (für den Push).
4. Prüfen: unten auf der Seite „Repository-Status prüfen“ → `robbatffm/wochenend-dashboard` → grünes Häkchen.

### 4.2 Cloud-Umgebung „Wochenend-Dashboard“

Unter https://claude.ai/code → Auswahl der Umgebung → neue Umgebung. Die Umgebung „Default“ bleibt unverändert.

- **Netzwerkzugriff: „Eingeschränkt“**, „Paketmanager zulassen“ an, erlaubte Domains (eine je Zeile, **jede mit und ohne `www.`**), zusammen 49 Einträge: alteoper.de, oper-frankfurt.de, schauspielfrankfurt.de, volksbuehne.net, diekomoedie.de, english-theatre.de, stalburg.de, gallustheater.de, mousonturm.de, diekaes.de, neues-theater.de, die-schmiere.de, tickettailor.com, museumsufer.de, staedelmuseum.de, schirn.de, liebieghaus.de, historisches-museum-frankfurt.de, museumskonzerte.de, proarte-frankfurt.de, frankfurter-bachkonzerte.de, dr-hochs.de, frankfurter-buergerstiftung.de, hr-sinfonieorchester.de, dazu `robbatffm.github.io`.
- Nicht freigegeben: `frankfurt.de` (lehnt Abrufe ab, Suchtreffer genügen) und alles andere. **Neue Quelle in `QUELLEN.md` → ihre Domain auch hier freigeben**, sonst scheitert der Abruf mit „ENOTFOUND“.
- Repositories, Netzwerk-Secrets, Setup-Skript, Umgebungsvariablen: leer. `github.com` muss nicht freigegeben werden (Push geht über einen eigenen Weg von Claude).

### 4.3 Die Aufgaben

Verwalten unter **https://claude.ai/code/routines** (dort auch abschalten oder löschen).

| Aufgabe | Zeitplan | Auftrag (genau) |
|---|---|---|
| Wochenend-Dashboard – Hauptlauf | `CRON_TZ=Europe/Berlin 30 2 * * 3` = jeden Mittwoch 02:30 Berliner Zeit | „Lies bauplan/RECHERCHE.md und fuehre den Hauptlauf aus. Keine Push-Benachrichtigung senden.“ |
| Wochenend-Dashboard – Ergaenzungslauf | `CRON_TZ=Europe/Berlin 30 2 * * 5` = jeden Freitag 02:30 Berliner Zeit | „Lies bauplan/RECHERCHE.md und fuehre den Ergaenzungslauf (Abschnitt 11) aus. Keine Push-Benachrichtigung senden.“ |
| Wochenend-Dashboard – Probe | kein Zeitplan (einmalig, danach aus) | für Testläufe von Hand; Auftrag je Test, mit Wochenende („Wochenende JJJJ-MM-TT“) |

Für alle drei gleich:

- **Modell:** Sonnet 5.5 (`claude-sonnet-5-5`), je Aufgabe einstellbar.
- **Umgebung:** „Wochenend-Dashboard“; **Repo:** `https://github.com/robbatffm/wochenend-dashboard`.
- **Erlaubte Werkzeuge** (laufen ohne Rückfrage): Bash, Read, Write, Edit, Glob, Grep, WebFetch, WebSearch.
- **Keine Verbindungen** zu anderen Diensten des Kontos (beim Anlegen `clear_mcp_connections`). Zusatzprogramme des Kontos versuchten in der ersten Probe zu starten und wurden abgewiesen.
- Zeit in Berliner Zeit (Präfix `CRON_TZ=Europe/Berlin`), Sommerzeit wird automatisch berücksichtigt. Der Dienst startet ein bis drei Minuten nach der vollen Zeit.
- Angelegt wurden die Aufgaben von Claude Code aus über das Werkzeug für geplante Cloud-Aufgaben (`/schedule`); auf der Seite oben lassen sie sich auch von Hand anlegen und ändern.

**Erlaubnis:** Beide Läufe dürfen **ohne Rückfrage committen und pushen**, nur Änderungen in `daten/` (`RECHERCHE.md` Regel 0.7, `CLAUDE.md`). Gilt nicht für Sitzungen mit dem Projektinhaber. Quellen, Regeln und Ablauf stehen nur in `RECHERCHE.md`, nicht im Auftragstext.

**Commits aus der Cloud:** Autor „Claude“ mit Anthropic-noreply-Adresse (nicht `robbatffm`), mit Link zur Cloud-Sitzung (nur für den Kontoinhaber zu öffnen).

### 4.4 In der Cloud geprüft (12.12.2026)

| Prüfpunkt | Ergebnis |
|---|---|
| Repo laden, Push auf `main` | in Ordnung (auch mit eingeschränktem Netz) |
| Python für `werkzeuge/auslosung.py` | Python 3.13 (`python` und `python3`), Rückgabewert 0 |
| Seitenabruf | direktes `WebFetch`; gibt Listen meist **strukturiert** statt wörtlich wieder (Zitatgrenze); Gegenprobe deckungsgleich, Regel in `RECHERCHE.md` Abschnitt 4 |
| Quellen | alle erreichbar; Volksbühne einmal mit HTTP 429 (Wiederholungsregel seit 12.12.) |
| `hr` | Programmprüfung (mit `-w`) bestanden, Version 2.1.346; Abruf mit `offset` verwendbar |
| Rückfragen | keine; Läufe laufen unbeaufsichtigt durch |
| Dauer, Kontingent | Hauptlauf 3–4 Minuten, rund 4 % eines 5-Stunden-Fensters (Pro); Ergänzungslauf unter 1 Minute, rund 1 % |

**Fehlersuche:** Auf https://claude.ai/code/routines die Aufgabe öffnen; jeder Lauf ist eine eigene Sitzung mit Verlauf. Aus Claude Code heraus: Werkzeug für geplante Aufgaben, Läufe auflisten und Protokoll lesen.
