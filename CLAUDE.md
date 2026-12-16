# CLAUDE.md – Wochenend-Dashboard Frankfurt

Privates Dashboard, das zeigt, was am kommenden Wochenende in Frankfurt am Main los ist.
Vollständige Arbeitsgrundlage: `bauplan/BRIEFING.md`. Umsetzungsreihenfolge: dort Abschnitt 12.

## Zusammenarbeit

- Antworten auf Deutsch, verständlich für Einsteiger, ohne Emojis.
- Vor jedem Schritt kurz den Plan vorstellen und auf Freigabe warten, bevor etwas geändert wird.
- Ohne ausdrückliche Zustimmung nichts auf GitHub anlegen oder hochladen und keine Webseiten abrufen.
- `git push` immer erst nach Rückfrage.

## Arbeitsweise (Briefing Abschnitt 11)

1. Zu Beginn jeder Sitzung: `git pull` (sobald das GitHub-Repo verbunden ist), dann `bauplan/STATUS.md` lesen, erst dann weiterarbeiten.
2. Spätestens nach jedem größeren Schritt `bauplan/STATUS.md` aktualisieren und speichern.
3. Vor längeren oder riskanten Schritten den Stand vorher sichern.
4. Am Ende jeder Sitzung `bauplan/STATUS.md` aktualisieren und committen; pushen nach Rückfrage.
5. Bauplan-Dateien aktuell halten, wenn sich Entscheidungen ändern.

## Inhalt von STATUS.md

Aktueller Stand · letzter abgeschlossener Schritt · nächster Schritt (konkret) · Entscheidungen mit kurzer Begründung · offene Fragen und bekannte Probleme.

## Dateien und Daten

- Keine Zugangsdaten in Dateien.
- Git-Autor ist nur für dieses Projekt gesetzt: Name `robbatffm`, E-Mail ist eine GitHub-noreply-Adresse. Nicht ändern; in Dateien weder Klarnamen noch persönliche E-Mail-Adresse eintragen.
- `bauplan/` und der Code des Dashboards bilden das Backup-Paket; `daten/` gehört nicht dazu.
- `_backup/` enthält lokale Sicherungskopien und wird nicht in Git aufgenommen.

## Wöchentlicher Lauf

Die Anweisung dafür steht in `bauplan/RECHERCHE.md`. Änderungen an Quellen, Rubriken und Regeln nur in den Bauplan-Dateien, nicht im Auftragstext der geplanten Aufgabe.

Es gibt zwei geplante nächtliche Läufe: den **Hauptlauf** (Nacht Di → Mi, 02:30) und den **Ergänzungslauf** (Nacht Do → Fr, 02:30), beide in `bauplan/RECHERCHE.md`.

Die geplanten Läufe lesen `bauplan/STATUS.md` **nicht** (Projektinhaber, 16.12.2026): Punkt 1 unter „Arbeitsweise“ gilt nur für Sitzungen mit dem Projektinhaber. Maßgeblich für die Läufe sind `RECHERCHE.md` und die dort genannten Dateien.

**Ausnahme von den Rückfrage-Regeln, erteilt vom Projektinhaber am 11.12.2026:** Diese beiden geplanten Läufe dürfen ohne Rückfrage committen und pushen, nur Änderungen in `daten/`. In Sitzungen mit dem Projektinhaber gilt weiter: `git push` erst nach Rückfrage.
