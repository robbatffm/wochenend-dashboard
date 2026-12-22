# FESTE – Jahresliste besonderer Frankfurter Feste und Märkte

Stand: 22.12.2026 (Weihnachtsmärkte: Suchfenster endet am 22.12.) · 15.12.2026 (Festliste der Stadt Frankfurt übernommen) · 27.11.2026

## Grundlage

- **Seit 15.12.2026: Festliste der Stadt Frankfurt** (`https://frankfurt.de/frankfurt-entdecken-und-erleben/stadtportrait/frankfurter-feste`). Die Seite nennt die größten Feste mit Terminen. Der Projektinhaber hat den Seitentext am 15.12.2026 im Browser kopiert; übernommen wurden nur Name, Termin, Ort (soweit im Text genannt) und der Link zur Festseite der Stadt. Die Termine stehen in `daten/feste_termine.json` (Beleg-Art `stadt`); die Läufe nehmen sie ohne Suche. Prüfstand der Seite: `QUELLEN.md`, Abschnitt „Sonstige Veranstaltungen“.
- **frankfurt.de nie automatisch abrufen** (lehnt Abrufe mit HTTP 403 ab, Schutz gegen automatische Programme). Übernahme nur **von Hand in einer Sitzung** (siehe „Pflege“).
- Feste ohne Termin der Stadt (Spalte *Herkunft* ohne S oder mit Termin nur aus einem Vorjahr): Zeiträume aus Vorwissen oder Vorjahr, **ungeprüft**. Sie sagen nur, **wann nach einem Fest gesucht wird**. Ins Dashboard kommt ein Fest ausschließlich mit einem Termin, der für das laufende Jahr belegt ist (gespeicherter Termin oder gezielte Suche).
- visitfrankfurt wird **nicht** als Beleg verwendet (siehe unten). Die Liste ist nicht vollständig.

**Spalten:** *Üblicher Zeitraum* = grobe Angabe; in Klammern der zuletzt belegte Termin. *Suchfenster* = Monate, in denen der Lauf sucht, falls kein Termin gespeichert ist. *Sicherheit* = wie verlässlich der übliche Zeitraum ist. *Herkunft* = B (Briefing), V (Vorwissen von Claude), S (Festliste der Stadt, 15.12.2026).

## Liste

| Fest / Markt | Üblicher Zeitraum | Suchfenster | Sicherheit | Herkunft |
|---|---|---|---|---|
| Frühjahrs-Dippemess | März/April, mehrere Wochen (2027: 19.03.–11.04.) | März–April | hoch | B, S |
| Grüne Soße Festival | Ende April/Anfang Mai (2027: 20.04.–01.05.) | April–Mai | hoch | V, S |
| Nacht der Museen | ein Samstag im Frühjahr, auch Offenbacher Häuser (2027: 24.04.) | April–Mai | hoch | S |
| Freßgassfest | Mai (2027: 05.–14.05.) | Mai | hoch | S |
| Europa-Fest | Mai (2027: 08.05.) | Mai | hoch | S |
| Wäldchestag | um Pfingsten (2027: 14.–18.05.) | Mai–Juni | hoch | V, S |
| Berger Straßenfest | Mai (2027: 22.05.) | Mai–Juni | hoch | S |
| Rosentage (Palmengarten) | Ende Mai/Anfang Juni (2026: 28.05.–07.06.; 2027 bei der Stadt noch nicht genannt) | Mai–Juni | mittel | S |
| Opernplatzfest | Juni (2027: 06.–18.06.) | Juni–Juli | hoch | B, S |
| Schweizer Straßenfest | Juni (2026: 19.–20.06.; 2027 noch nicht genannt) | Juni | mittel | S |
| Höchster Schloßfest | Juli (2027: 02.–11.07.) | Juni–Juli | hoch | V, S |
| Christopher Street Day | Juli (2027: 15.–18.07.) | Juli–August | hoch | V, S |
| Mainfest | Ende Juli/Anfang August (2027: 30.07.–02.08.) | Juli–August | hoch | B, S |
| Bernemer Kerb | August, Bornheim (2027: 06.–11.08.) | August | hoch | S |
| Apfelweinfest | August (2027: 06.–15.08.) | Juli–August | hoch | B, S |
| Goetheturmfest | August (2027: 13.–15.08.) | August | hoch | S |
| Sachsenhäuser Brunnenfest | August (2026: 14.–16.08.; 2027 noch nicht genannt) | August | mittel | S |
| Museumsuferfest | letztes Augustwochenende (2027: 27.–29.08.) | August | hoch | B, S |
| Berger Markt mit Stadtschreiberfest | Anfang September, Bergen-Enkheim (2027: 03.–07.09.) | August–September | hoch | V, S |
| Rheingauer Weinmarkt | Anfang September, Freßgass' (2027: 01.–10.09.) | August–September | hoch | B, S |
| Herbst-Dippemess | September (2027: 10.–26.09.) | September–Oktober | hoch | B, S |
| Jazz zum Dritten | Anfang Oktober (2027: 02.–03.10.) | September–Oktober | hoch | S |
| Osthafen-Festival | nicht jährlich; laut Stadt nächstes Mal 2028 | erst 2028 | – | S |
| Frankfurter Weihnachtsmarkt | Ende November bis kurz vor Weihnachten (2026: 23.11.–22.12., auch von der Stadt bestätigt) | November–Dezember | hoch | B, S |
| Rosa Weihnacht | während der Weihnachtsmarktzeit | November bis 22.12. | mittel | B |
| Schwedischer Weihnachtsmarkt Preungesheim | Advent bzw. kurz davor, Tag unbekannt | November bis 22.12. | niedrig | B |
| Finnischer Weihnachtsmarkt Dornbusch | Advent bzw. kurz davor, Tag unbekannt | November bis 22.12. | niedrig | B |

Namen wie auf der Seite der Stadt (Umbenennungen am 15.12.2026: Dippemess (Frühjahr/Herbst), Grüne-Soße-Festival, Höchster Schlossfest, Christopher Street Day Frankfurt (Straßenfest), Rheingauer Weinmarkt (Fressgass), Berger Markt (Bergen-Enkheim)). Einordnung vom Projektinhaber am 15.12.2026 bestätigt: Nacht der Museen und Jazz zum Dritten gehören zu `feste`.

## Regeln für die Prüfung im Wochenlauf

1. Nur Feste prüfen, deren Suchfenster den Monat des Wochenendes enthält. Endet ein Suchfenster an einem Tag (Weihnachtsmärkte: 22.12.), für Wochenenden, die danach beginnen, nicht mehr suchen (Entscheidung 22.12.2026). Zuerst in `daten/feste_termine.json` nachsehen; gespeicherte Termine mit bekanntem Ende nicht erneut suchen.
2. Je Fest höchstens **eine gezielte Suche** nach Name, „Frankfurt“ und Jahr.
3. **Beleg (Entscheidung 27.11.2026):** Ein Suchtreffer von **Stadt, Veranstalter, Stadtteilverein oder Regionalpresse** mit eindeutigem Datum **und Jahr** genügt. Dabei gilt:
   - Die Angabe muss **diesem Treffer zuzuordnen** sein (sie steht in seinem Titel, oder das Suchergebnis nennt ihn ausdrücklich als Herkunft). Die Suche in Claude Code liefert Titel, Adressen und eine gemeinsame Zusammenfassung; Angaben aus der Zusammenfassung ohne erkennbare Herkunft zählen nicht.
   - Nur belegte Teile übernehmen: Ist nur der Beginn belegt, bleibt `bis` offen.
   - Sammelseiten, Veranstaltungsportale, Weihnachtsmarkt-Verzeichnisse, Blogs und Ticketanbieter zählen nicht.
   - `frankfurt.de` lehnt automatische Abrufe ab (HTTP 403 am 27.11. und 15.12.2026): **Seiten dort nicht abrufen. Suchtreffer der Stadt zählen als Beleg** (Entscheidung 27.11.2026; die Seite wird dabei nicht abgerufen).
   - Sonst weglassen und im Protokoll als „Termin nicht bestätigt“ vermerken.
4. Ausgeschlossene Quellen (`QUELLEN.md`, auch visitfrankfurt) weder öffnen noch als Beleg verwenden, auch wenn sie als Suchtreffer erscheinen.
5. Nur Frankfurt selbst. Nur Besonderes, keine Standard-Wochenmärkte, kein Sport.
6. Nur Fakten übernehmen, Kurzbeschreibung in eigenen Worten.

## Pflege

- Wird ein Termin bestätigt oder erweist sich ein Zeitraum als falsch, in der nächsten Sitzung die Zeile anpassen und Beleg mit Datum notieren.
- Neue Feste nur nach Rücksprache ergänzen.
- **Jedes Jahr im Dezember** (in einer Sitzung, nicht im Lauf): Festliste der Stadt für das Folgejahr übernehmen. Der Projektinhaber öffnet die Seite im Browser und kopiert den Text in den Chat; Claude überträgt Name, Termin, Ort und Link nach `daten/feste_termine.json` und gleicht diese Liste ab. Termine, die die Stadt erst später nennt (z. B. Rosentage, Schweizer Straßenfest, Brunnenfest), im Frühjahr nachtragen oder vom Lauf suchen lassen.

## Prüfstand visitfrankfurt (27.11.2026)

- robots.txt: Die Festseite `/erleben/feste-und-veranstaltungen` ist nicht gesperrt.
- Die Seite nennt Festnamen, aber kaum konkrete Zeiträume.
- **Impressum, „Copyright“:** Alle Daten der Website sind urheberrechtlich geschützt; Vervielfältigung, Verbreitung und öffentliche Wiedergabe werden als Verstoß bezeichnet. Ausgenommen sind ausdrücklich freigegebene bzw. als nutzbar gekennzeichnete Daten.
- AGB (nur zur Hälfte wörtlich gelesen, Rest zusammengefasst): richten sich an buchende Kunden; keine einschlägige Klausel gefunden.
- **Status:** als Quelle **gestrichen** (Entscheidung 27.11.2026), nicht abrufen.
