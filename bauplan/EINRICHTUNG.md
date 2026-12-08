# EINRICHTUNG – Aufbau Schritt für Schritt

Stand: 08.12.2026 · Abschnitte 1–3 eingerichtet und geprüft; Abschnitt 4 (geplante Aufgabe) folgt in Schritt 7.

Zweck (Briefing Abschnitt 11): Alles, was **nicht im Repo steht**, aber für den Betrieb nötig ist – Einstellungen bei GitHub und bei Claude –, so festhalten, dass ein Neuaufbau ohne Vorwissen gelingt. Hier stehen **keine Zugangsdaten**; genannt wird nur, *welche* nötig sind.

## 1. Überblick

| Baustein | Wo | Einstellung liegt |
|---|---|---|
| Code, Bauplan, Daten, Bilder | GitHub-Repo `robbatffm/wochenend-dashboard` (öffentlich), Zweig `main` | im Repo |
| Anzeige | GitHub Pages: **https://robbatffm.github.io/wochenend-dashboard/** | bei GitHub (Abschnitt 3) |
| Wöchentlicher Lauf | geplante Claude-Aufgabe | bei Claude (Abschnitt 4, folgt) |

Nötige Konten: ein GitHub-Konto mit Schreibrecht auf das Repo; ein Claude-Abo für die geplante Aufgabe (Schritt 7).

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

## 4. Geplante Aufgabe (Schritt 7)

Folgt. Festzuhalten sind dann: Zeitpunkt, Modell, Auftragstext („Lies `bauplan/RECHERCHE.md` und führe sie aus“ sinngemäß), Genehmigungsmodus, die Erlaubnis zum unbeaufsichtigten Commit und Push, und was in der Cloud geprüft wurde (Seitenabruf, Quellen, Kennung für `hr`, Python für `werkzeuge/auslosung.py`, Push, Kontingent).
