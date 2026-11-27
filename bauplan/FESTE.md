# FESTE – Jahresliste besonderer Frankfurter Feste und Märkte

Stand: 27.11.2026

## Wichtig: alles ungeprüft

- Die Namen stammen aus `BRIEFING.md` Abschnitt 8 oder aus dem Vorwissen von Claude. **Alle Zeiträume stammen aus Vorwissen** und sind weder belegt noch aktuell geprüft.
- visitfrankfurt wurde **nicht** als Beleg verwendet (siehe unten).
- Die Liste sagt nur, **wann nach einem Fest gesucht wird**. Ins Dashboard kommt ein Fest ausschließlich mit einem Termin, der für das laufende Jahr belegt ist (gezielte Suche oder `daten/feste_termine.json`).
- Die Liste ist nicht vollständig.

**Spalten:** *Suchfenster* = Monate, in denen der Lauf prüft (bewusst weiter als der übliche Zeitraum). *Sicherheit* = wie verlässlich der übliche Zeitraum aus dem Vorwissen ist. *Herkunft* = B (Briefing) oder V (nur Vorwissen).

## Liste

| Fest / Markt | Üblicher Zeitraum (ungeprüft) | Suchfenster | Sicherheit | Herkunft |
|---|---|---|---|---|
| Dippemess (Frühjahr) | März/April, mehrere Wochen | März–April | mittel | B |
| Wäldchestag | um Pfingsten, vor allem Dienstag danach | Mai–Juni | hoch | V |
| Grüne-Soße-Festival | Mai/Juni | Mai–Juni | niedrig | V |
| Höchster Schlossfest | Juni/Juli | Juni–Juli | mittel | V |
| Opernplatzfest | Ende Juni bis Juli | Juni–Juli | mittel | B |
| Christopher Street Day Frankfurt (Straßenfest) | Juli | Juli–August | mittel | V |
| Mainfest | Anfang August | Juli–August | mittel | B |
| Apfelweinfest | August | Juni–September | niedrig | B |
| Museumsuferfest | letztes Augustwochenende | August | hoch | B |
| Rheingauer Weinmarkt (Fressgass) | Ende August/Anfang September | August–September | mittel | B |
| Berger Markt (Bergen-Enkheim) | Spätsommer | August–September | niedrig | V |
| Dippemess (Herbst) | September | September–Oktober | mittel | B |
| Frankfurter Weihnachtsmarkt | Ende November bis kurz vor Weihnachten | November–Dezember | hoch | B |
| Rosa Weihnacht | während der Weihnachtsmarktzeit | November–Dezember | mittel | B |
| Schwedischer Weihnachtsmarkt Preungesheim | Advent bzw. kurz davor, Tag unbekannt | November–Dezember | niedrig | B |
| Finnischer Weihnachtsmarkt Dornbusch | Advent bzw. kurz davor, Tag unbekannt | November–Dezember | niedrig | B |

## Regeln für die Prüfung im Wochenlauf

1. Nur Feste prüfen, deren Suchfenster den Monat des Wochenendes enthält. Zuerst in `daten/feste_termine.json` nachsehen; gespeicherte Termine mit bekanntem Ende nicht erneut suchen.
2. Je Fest höchstens **eine gezielte Suche** nach Name, „Frankfurt“ und Jahr.
3. **Beleg (Entscheidung 27.11.2026):** Ein Suchtreffer von **Stadt, Veranstalter, Stadtteilverein oder Regionalpresse** mit eindeutigem Datum **und Jahr** genügt. Dabei gilt:
   - Die Angabe muss **diesem Treffer zuzuordnen** sein (sie steht in seinem Titel, oder das Suchergebnis nennt ihn ausdrücklich als Herkunft). Die Suche in Claude Code liefert Titel, Adressen und eine gemeinsame Zusammenfassung; Angaben aus der Zusammenfassung ohne erkennbare Herkunft zählen nicht.
   - Nur belegte Teile übernehmen: Ist nur der Beginn belegt, bleibt `bis` offen.
   - Sammelseiten, Veranstaltungsportale, Weihnachtsmarkt-Verzeichnisse, Blogs und Ticketanbieter zählen nicht.
   - `frankfurt.de` hat am 27.11.2026 den Abruf einer Meldung mit HTTP 403 abgelehnt: nicht abrufen. **Ob Suchtreffer von dort als Beleg zählen, ist noch nicht entschieden; bis dahin nicht verwenden** (Sperren nicht umgehen).
   - Sonst weglassen und im Protokoll als „Termin nicht bestätigt“ vermerken.
4. Ausgeschlossene Quellen (`QUELLEN.md`, auch visitfrankfurt) weder öffnen noch als Beleg verwenden, auch wenn sie als Suchtreffer erscheinen.
5. Nur Frankfurt selbst. Nur Besonderes, keine Standard-Wochenmärkte, kein Sport.
6. Nur Fakten übernehmen, Kurzbeschreibung in eigenen Worten.

## Pflege

- Wird ein Termin bestätigt oder erweist sich ein Zeitraum als falsch, in der nächsten Sitzung die Zeile anpassen und Beleg mit Datum notieren.
- Neue Feste nur nach Rücksprache ergänzen.

## Prüfstand visitfrankfurt (27.11.2026)

- robots.txt: Die Festseite `/erleben/feste-und-veranstaltungen` ist nicht gesperrt.
- Die Seite nennt Festnamen, aber kaum konkrete Zeiträume.
- **Impressum, „Copyright“:** Alle Daten der Website sind urheberrechtlich geschützt; Vervielfältigung, Verbreitung und öffentliche Wiedergabe werden als Verstoß bezeichnet. Ausgenommen sind ausdrücklich freigegebene bzw. als nutzbar gekennzeichnete Daten.
- AGB (nur zur Hälfte wörtlich gelesen, Rest zusammengefasst): richten sich an buchende Kunden; keine einschlägige Klausel gefunden.
- **Status:** als Quelle **gestrichen** (Entscheidung 27.11.2026), nicht abrufen.
