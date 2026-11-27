# BRIEFING – Wochenend-Dashboard Frankfurt

Stand: 21.11.2026 · Ergebnis der Konzeptberatung im Claude-Chat
Zweck dieses Dokuments: vollständige Arbeitsgrundlage für die Umsetzung in Claude Code und für einen späteren Neuaufbau auf einer anderen Plattform.

---

## 1. Ziel

Ein kleines, **privates** Dashboard, das jeden Freitagmorgen zeigt, was am kommenden Wochenende (Freitag, Samstag, Sonntag) **in Frankfurt am Main** los ist – zugeschnitten auf persönliche Interessen.

- Hauptzweck: spontaner Blick zu Beginn des Wochenendes, um sich für etwas zu entscheiden.
- Pro Eintrag nur: **Name, kurze Beschreibung, Link**. Wer mehr wissen will (Preis, Tickets), klickt auf den Link.
- Keine breite Websuche, keine Vollständigkeit über alle Veranstaltungen: **feste Quellenliste, feste Rubriken**.

## 2. Stufen

| Stufe | Inhalt | Status |
|---|---|---|
| 1 | Nur das **kommende Wochenende**. Jeder Lauf ersetzt die Einträge komplett. | umsetzen und 3–4 Wochen testen |
| 2 | Zuschaltbare Vorschau auf **3 Wochenenden** (kommendes + 2 folgende) | erst nach erfolgreichem Test |

Die Datenstruktur wird **von Anfang an** so angelegt, dass sie mehrere Wochenenden aufnehmen kann (jeder Eintrag mit Datum und Wochenend-Kennung). Stufe 2 ist dann nur eine Einstellung, kein Umbau.

## 3. Architektur (Hybrid)

```
Geplante Claude-Aufgabe (Cloud, Sonnet)  ──liest──>  bauplan/RECHERCHE.md + steuerung
        │
        ├─ ruft feste Quellen ab (Web-Abruf, kein JavaScript)
        ├─ schreibt Ergebnisse nach daten/
        └─ committet und pusht ins GitHub-Repo
                                    │
                         GitHub Pages zeigt das Dashboard an
```

- **Läuft unabhängig vom eigenen Rechner** (Cloud).
- **Abrechnung über das Claude-Abo (Pro)**, kein API-Schlüssel.
- **Dashboard öffentlich erreichbar** über GitHub Pages (öffentliche Daten, unkritisch). Suchmaschinen per `noindex` fernhalten.
- **Kein E-Mail-Versand** (bewusst zurückgestellt). Weitergabe bei Bedarf per Link.

### Plattformneutral beschrieben

| Baustein | Anforderung | Aktuelle Umsetzung |
|---|---|---|
| Zeitsteuerung | wöchentlich, Nacht Do → Fr, ca. 02:30 Uhr Europe/Berlin | geplante Aufgabe in Claude |
| Recherche | nach RECHERCHE.md, Modell der Mittelklasse | Claude Sonnet |
| Datenablage | Dateien in einem Versionsarchiv | GitHub-Repo, Ordner `daten/` |
| Anzeige | statische Webseite | GitHub Pages |

## 4. Repo-Struktur

```
/
├─ CLAUDE.md              Regeln für Claude Code (siehe Abschnitt 11)
├─ bauplan/               ← Backup-Paket: alles zur Neuerstellung
│  ├─ BRIEFING.md         dieses Dokument
│  ├─ STATUS.md           Projekt- und Arbeitsstand
│  ├─ RECHERCHE.md        Anweisung für den wöchentlichen Lauf
│  ├─ QUELLEN.md          Quellenliste mit Adressen und Besonderheiten
│  ├─ FESTE.md            Jahresliste besonderer Feste und Märkte
│  ├─ DATENFORMAT.md      Aufbau eines Eintrags
│  └─ EINRICHTUNG.md      Schritt-für-Schritt-Aufbau inkl. Auftragstext der geplanten Aufgabe
├─ steuerung.json         Schalter (siehe Abschnitt 5)
├─ daten/                 Ergebnisse – NICHT Teil des Backups
│  ├─ wochenende.js       aktuelle Einträge (als JS, damit die Seite auch lokal per Doppelklick läuft)
│  └─ protokoll.md        eine Zeile pro Lauf
└─ index.html + css/ + js/   Dashboard
```

**Backup-Regel:** Lokal gesichert wird nur das Bauplan-Paket (inkl. Code des Dashboards), nicht `daten/`. Keine Zugangsdaten in Dateien; EINRICHTUNG.md nennt nur, *welche* nötig sind.

## 5. Steuerdatei `steuerung.json`

```json
{
  "aktiv": true,
  "pausiert_bis": null,
  "vorschau_wochenenden": 1
}
```

- `aktiv: false` → Lauf beendet sich sofort nach dem Lesen der Datei.
- `pausiert_bis: "2026-12-05"` → Pause bis Datum, danach automatisch wieder aktiv (bevorzugter Weg).
- `vorschau_wochenenden: 1 | 3` → Stufe 1 oder 2.
- Ändern: direkt auf GitHub (Browser/App) oder per Auftrag an Claude.
- Das Dashboard zeigt „Stand vom …“ und einen sichtbaren Hinweis, wenn der Lauf pausiert ist.
- Nach einer Pause oder beim Umschalten 1 → 3 ist der erste Lauf größer (Nachholen). Bei 3 → 1 werden spätere Wochenenden ausgeblendet oder als „nicht aktuell“ markiert.

## 6. Rubriken und Gewichtung

**Schwerpunkte (Vorrang bei Auswahl und Tipps):**
Orchestermusik und Kammermusik · Theater · Kabarett und Comedy

| Oberrubrik | Rubrik | Inhalt | Startwert Obergrenze* |
|---|---|---|---|
| Tipps | **Tipps zum Wochenende** | 3–5 Einträge, nur aus bereits Recherchiertem ausgewählt, keine eigene Recherche | 5 |
| Musik | Klassische Musik | Orchester, Kammermusik (Vorrang); Liederabende; Kirchenmusik/Chor nachrangig | 20 |
| Musik | Oper | | 10 |
| Musik | Sonstige Konzerte | Auswahl als Inspiration, inkl. Jazz | 10 |
| Bühne | Theater | inkl. Boulevard | 20 |
| Bühne | Kabarett und Comedy | | 15 |
| Bühne | Sonstiges | Tanz, Ballett, Varieté, Musical | 5 |
| Sonstige Veranstaltungen | Feste, Märkte, Kulinarik | nur Besonderes, keine Standard-Wochenmärkte, **kein Sport** | 10 |
| Gerade laufen | Ausstellungen | tagesunabhängiger Block **ganz unten** | 20 |

\* Obergrenzen gelten **pro Wochenende**, nicht pro Tag. Jeder Eintrag trägt seinen Tag. Startwerte, nach der Testphase anpassbar.

**Hinweis „Auszug“:** Gibt es mehr Treffer als die Obergrenze, zeigt die Rubrik das Wort „Auszug“. Ohne den Hinweis heißt das nur: aus den festgelegten Quellen kam nicht mehr – nicht, dass es für ganz Frankfurt vollständig ist. So im Dashboard formulieren.

**Auswahl der Tipps:** 3–5 Einträge, bevorzugt aus den Schwerpunkten, möglichst gemischt über Rubriken und Tage. Kriterien stehen in RECHERCHE.md und sind dort anpassbar.

**Markierung:** nur „draußen“, wenn es sich klar aus Ort oder Beschreibung ergibt. **Keine** Preise, **keine** Markierung „kostenlos“, kein „Restkarten“, kein „letzter Tag“.

## 7. Regeln für den wöchentlichen Lauf (Kern von RECHERCHE.md)

1. `steuerung.json` lesen; bei Pause sofort beenden und Pausenhinweis setzen.
2. **Nur Frankfurt am Main selbst.** Offenbach, Wiesbaden, Bad Homburg, Kronberg, Umland usw. aussortieren – auch wenn eine Frankfurter Quelle sie listet.
3. **Nur Quellen aus QUELLEN.md** abrufen, keine freie Websuche. Ausnahmen: gezielte Suchen für Die Käs und für Feste aus FESTE.md.
4. Angaben **direkt aus den Listen** übernehmen. Detailseite nur abrufen, wenn Name oder Link fehlen.
5. **Doppelte Einträge zusammenführen** (z. B. hr-Konzert in der Alten Oper, Kabarett bei PRINZ und Käs). Bevorzugt den Link des Veranstalters behalten.
6. Abgesagte Termine weglassen. Verschobene nur mit neuem Datum.
7. Workshops, Führungen, Kinderangebote, Einführungen u. Ä. aussortieren (z. B. bei Oper Frankfurt, Bürgerstiftung).
8. **Ausfall einer Quelle:** weitermachen, im Dashboard dezent „Quelle X war nicht erreichbar“ anzeigen, im Protokoll vermerken.
9. Zwischenstände früh schreiben (Kategorien nacheinander), damit ein Abbruch durch das Sitzungslimit nicht alles verliert.
10. Am Ende: `daten/wochenende.js` schreiben, Protokollzeile anhängen (Datum, Treffer je Rubrik, ausgefallene Quellen), committen, pushen.

## 8. Quellen (Stand Test 21.11.2026)

Bewertung: gut / mittel. „Bedingungen“ = Prüfung von Impressum/AGB auf ein Verbot automatischen Auslesens.

### Klassik und Oper (Schwerpunkt)

| Quelle | Adresse | Bewertung | Besonderheiten | Bedingungen |
|---|---|---|---|---|
| hr-Sinfonieorchester | https://www.hr-sinfonieorchester.de/konzerte/veranstaltungen-110~_month-2026-11.html (Muster `_month-JJJJ-MM.html`) | gut | Konzerte erst nach ca. 100.000 Zeichen → zweiter Abruf mit Versatz; Gastspiele außerhalb Frankfurts filtern; am Monatswechsel zwei Monate abrufen | **offen** (hr.de für Abruf gesperrt) |
| Frankfurter Museums-Gesellschaft | https://www.museumskonzerte.de/konzerte/ | gut | kompakte Saisonliste, Jahr aus Saison ableiten | kein Verbot gefunden |
| Frankfurter Bürgerstiftung (Holzhausenschlösschen) | https://www.frankfurter-buergerstiftung.de/programm/veranstaltungen (Kategorie `/musik`, Monat `/alle/JJJJ-MM`) | gut | Kammermusik, Liederabende; Pfad `/musik` noch testen | kein Verbot gefunden |
| Alte Oper | https://www.alteoper.de/de/programm/ | mittel | nur ca. 10 nächste Termine; robots.txt sperrt Parameter-Adressen (kein Filtern/Blättern). Im Test prüfen, ob ein Freitagslauf das Wochenende abdeckt; sonst Eventim-Seite der Alten Oper ergänzen | kein ausdrückliches Verbot gefunden |
| Oper Frankfurt | https://oper-frankfurt.de/de/spielplan/ (Monat `?datum=JJJJ-MM`) | gut | auch Liederabende/Kammermusik des Hauses; Workshops/Führungen filtern | kein Verbot gefunden |

### Sonstige Konzerte

| Quelle | Adresse | Bewertung | Besonderheiten | Bedingungen |
|---|---|---|---|---|
| Jazzkeller (über Ticket Tailor) | https://www.tickettailor.com/events/jazzkeller | gut | kaum Beschreibungstext | offen (Ticketanbieter) |
| PRINZ Frankfurt, Konzerte | https://prinz.de/frankfurt/events/kategorie/konzerte-livemusik/ | mittel | nur als Ergänzung; viel Umland → filtern | offen (Impressum/ANB) |

### Theater (Schwerpunkt)

| Quelle | Adresse | Bewertung | Besonderheiten | Bedingungen |
|---|---|---|---|---|
| Schauspiel Frankfurt | https://www.schauspielfrankfurt.de/spielplan/kalender/2026-11/ (Muster `/JJJJ-MM/`) | gut | Monatsansicht nutzen (Standardseite sehr groß) | kein Verbot gefunden |
| **Volksbühne im Großen Hirschgraben** | https://www.volksbuehne.net/termine/ | gut | **feste Quelle**; eine Liste bis Ende 2027 | kein Verbot gefunden |
| **Die Komödie** (Boulevard) | https://diekomoedie.de/ | gut | **feste Quelle**; Startseite zeigt Produktionen mit Laufzeit statt Einzelterminen; gespielt wird täglich → als Eintrag „läuft bis …“ in Theater zeigen; Info-Links passen teils nicht zum Titel → im Zweifel auf Startseite verlinken | kein Verbot gefunden (Impressum, AGB) |
| Mousonturm | https://www.mousonturm.de/de/programm/spielplan/2026/11 (Muster `/JJJJ/MM`) | gut | auch Tanz (Tags); Konzerte aussortieren; Abruf einmal instabil | **offen** |
| Stalburg Theater | https://stalburg.de/programm/year:2026/month:11 | gut | sehr kompakt, auch Kleinkunst | kein Verbot gefunden |
| Gallus Theater | https://www.gallustheater.de/prog/prog.php | mittel | Programmseite selbst noch testen | offen |

### Kabarett und Comedy (Schwerpunkt)

| Quelle | Adresse | Bewertung | Besonderheiten | Bedingungen |
|---|---|---|---|---|
| Die Schmiere | https://www.die-schmiere.de/veranstaltungen | gut | keine Einzel-Links → auf Spielplanseite verlinken | kein Verbot gefunden |
| **Die Käs** (Sonderfall) | siehe unten | – | wichtigste Kabarettbühne, eigene Website nur mit Bildern | – |
| Neues Theater Höchst | https://www.neues-theater.de/tickets/alle-veranstaltungen | mittel | gemischtes Programm, Rubrik selbst zuordnen; Monatsfilter mit `cHash` (ob ohne cHash nutzbar, prüfen); auch Quelle für Varieté | kein Verbot gefunden (AGB) |

**Sonderfall Die Käs**
- Start: gezielte Suche „Die KÄS Frankfurt“ + Wochenend-Daten (findet Einzelseiten u. a. bei mvp.de) **plus** Eventim-Seite https://www.eventim.de/city/frankfurt-6/venue/kabarett-die-kaes-frankfurt-7082/ (nur Eventim-Termine, abgesagte filtern; Bedingungen offen).
- In Claude Code testen: (a) Programmheft-PDF auf https://www.diekaes.de/aktuelles/programm/ – Download-Link im Quelltext suchen; wenn als Text lesbar: einmal pro Heft (ca. 5 Monate) einlesen, Programm im Repo ablegen, wöchentlich nur filtern. (b) Reservix-Shop https://diekaes.reservix.de/events erneut abrufen (war im Test nicht erreichbar).
- Gelingt (a) oder (b), ersetzt das die Umwege.

### Bühne Sonstiges

- Tanz: Mousonturm (Tag „Tanz“)
- Varieté: Neues Theater Höchst
- Musical: keine Quelle (bewusst offen)

### Gerade laufen (Ausstellungen)

| Quelle | Adresse | Bewertung | Besonderheiten | Bedingungen |
|---|---|---|---|---|
| Museumsufer Frankfurt | https://www.museumsufer.de/de/ausstellungen-und-veranstaltungen/aktuelle-ausstellungen/ | sehr gut | eine Seite, ca. 45 Ausstellungen mit Laufzeit; Häuser außerhalb Frankfurts (Offenbach) filtern; Laufzeit mit Wochenende abgleichen | kein Verbot gefunden (Betreiber: Stadt/Kulturamt; „rein private Zwecke“) |

### Sonstige Veranstaltungen

- **Hauptweg: FESTE.md** – Jahresliste besonderer Frankfurter Feste und Märkte mit üblichem Zeitraum (z. B. Museumsuferfest, Mainfest, Dippemess, Opernplatzfest, Apfelweinfest, Rheingauer Weinmarkt, Weihnachtsmarkt, Rosa Weihnacht, Schwedischer Weihnachtsmarkt Preungesheim, Finnischer Weihnachtsmarkt Dornbusch). Der Lauf prüft nur Feste, deren Zeitraum ansteht, per gezielter Suche nach dem genauen Termin. Die Liste wird in Claude Code angelegt und gepflegt.
- Ergänzung: PRINZ https://prinz.de/frankfurt/events/wochenende/ bzw. Kategorie `festivals-feste-open-airs` (nach Frankfurt filtern; Bedingungen offen).
- Ergänzung: visitfrankfurt Festseiten https://www.visitfrankfurt.travel/erleben/feste-und-veranstaltungen (statische Seiten, Daten nicht immer konkret).

### Ausgeschlossen

- **Journal Frankfurt** (kalender.journal-frankfurt.de): Nutzungsbedingungen verbieten automatisches Auslesen, Archivieren und Weitergabe. Keine Anfrage beim Verlag.
- **frankfurter-stadtevents.de**: gehört ebenfalls zum Journal Frankfurt.
- Nicht nutzbar im Test: Die Käs (Website), Tigerpalast, Fritz Rémond, HfMDK, Dom-Konzertseite, frankfurt.de-Kalender, Schirn-Seite, meinestadt.de, kindaling.de, mvp.de-Festrubrik.

### Bewusst offene Lücken (nachrangig)

Kirchenmusik/Chor · Musical · Stand-up-Reihen an wechselnden Orten

## 9. Dashboard – Funktion (Aussehen entsteht in Claude Code)

- Reihenfolge: **Tipps zum Wochenende** oben → Musik → Bühne → Sonstige Veranstaltungen → **Gerade laufen** ganz unten.
- Aufklappbare Rubriken; Einträge mit Tag (Fr/Sa/So), Name, Kurzbeschreibung, Link.
- „Stand vom …“, Pausenhinweis, Hinweis auf ausgefallene Quellen, Hinweis „Auszug“.
- **Mobil gut nutzbar** (spontaner Blick unterwegs); möglichst barrierearm bedienbar.
- Funktioniert auch lokal per Doppelklick (Daten als JS-Datei).
- `noindex` gegen Suchmaschinen.
- Design: in Claude Code **2–3 Varianten mit Testdaten** bauen und vergleichen.

### Seitenaufbau (Skizze, keine Designvorgabe)

- **Oben:** Zeitraum des Wochenendes (z. B. „Fr 27. – So 29. November 2026“) und „Stand vom …“.
- **In jeder Rubrik:** Einträge sortiert nach Tag und Uhrzeit, jeder mit **Wochentag und Datum** (z. B. „Sa 28.11. · 20:00“).
- **Mehrtägiges** mit Zeitspanne statt Tag: „Fr–So“ bzw. „läuft bis …“ (Die Komödie, Feste, Ausstellungen).
- **Anzahl der Einträge** in Klammern hinter der Rubrik; „Auszug“, wenn die Obergrenze erreicht ist.

### Vorzuschlagende Option: Tagesfilter

- Knöpfe **„Alle / Fr / Sa / So“** oben auf der Seite.
- Filtern die Anzeige **direkt im Browser** über alle Rubriken; mehrtägige Einträge erscheinen an jedem passenden Tag.
- **Keine Mehrkosten bei der Recherche:** gleiche Daten, nur andere Ansicht. So gibt es eine Tagesansicht, ohne pro Tag zu recherchieren.
- Bei der Gestaltung als Option vorschlagen und gemeinsam entscheiden.

### Zu besprechen in der Layoutphase: Bilder als Deko-Akzente

Idee: Nicht jeder Eintrag bekommt ein Bild. Stattdessen stehen **einzelne Bildkacheln als Akzente** zwischen den Veranstaltungsfeldern (z. B. 10 Veranstaltungsfelder, dazwischen bis zu 5 Bildkacheln). Bei gleichem Layout sieht die Seite so jede Woche etwas anders aus.

- **Nur was ohnehin greifbar ist:** Der Lauf übernimmt eine Bildadresse nur, wenn sie bereits in der gelesenen Programmliste steht. **Kein zusätzlicher Abruf, keine gezielte Bildsuche.** Kontingent: praktisch nicht spürbar.
- **Obergrenze:** höchstens ca. 5 Bilder pro Woche, bevorzugt zu Tipps und Schwerpunkt-Veranstaltungen.
- **Eingebunden, nicht gespeichert:** Das Bild wird direkt vom Server des Veranstalters angezeigt, nichts wird heruntergeladen.
- **Platzierung:** nah an der passenden Veranstaltung; Klick aufs Bild führt zur Veranstaltung.
- **Quellenangabe** am Bild (z. B. „Foto: Oper Frankfurt“).
- **Lädt ein Bild nicht, verschwindet die Kachel komplett** – keine leeren Rahmen.
- Einheitliches Format per CSS (gleiches Seitenverhältnis, zugeschnitten).
- Bilder erst beim Aufklappen einer Rubrik laden (Handy bleibt schnell).
- Im Datenformat ein optionales Feld `bild_url` (plus `bild_quelle`) vorsehen.
- Zu prüfen: welche Quellen in ihren Listen Bildadressen liefern (Kandidaten: Oper, Schauspiel, Mousonturm).
- Zu bedenken: Bilder kommen von fremden Servern (Datenschutz beim breiten Teilen der Seite); Fotos sind urheberrechtlich geschützt – Einbinden mit Quellenangabe und Link ist die schonendste Variante, eine Restunsicherheit bleibt.
- Umsetzung: als Element in mindestens einer der Layoutvarianten testen; bei Zustimmung Regel in RECHERCHE.md ergänzen („Bildadresse mitnehmen, wenn sie in der Liste steht, höchstens 5 pro Woche“).

## 10. Kosten und Kontingent

- Recherche mit **Sonnet**, Abrechnung über das **Pro-Abo**.
- Aufwand entsteht vor allem beim **Lesen der Quellen**, kaum beim Schreiben der Einträge. Hebel: wenige, gute Quellen; Detailseiten nur bei Bedarf.
- Rahmen: ca. 16 Quellen/Suchen. Wenn das Kontingent im Test zu stark belastet wird: schwächste Quellen streichen.
- Messen: Nutzungsanzeige des Kontos direkt vor und nach einem Testlauf ablesen (Sitzung und Woche in %).
- Risiko: Sitzungslimit mitten im Lauf → Zwischenstände früh schreiben (Regel 9).

## 11. Arbeitsweise in Claude Code

- **Desktop-App**, Projektordner = Klon des GitHub-Repos. Umsetzung mit **Sonnet**, Opus nur bei Bedarf.
- **CLAUDE.md enthält diese Regeln:**
  1. Zu Beginn jeder Sitzung: `git pull`, dann **STATUS.md lesen**, erst dann weiterarbeiten.
  2. **Spätestens nach jedem größeren Schritt STATUS.md aktualisieren und speichern.**
  3. Vor längeren oder riskanten Schritten den Stand vorher sichern.
  4. Am Ende jeder Sitzung STATUS.md aktualisieren, committen, pushen.
  5. Bauplan-Dateien aktuell halten, wenn sich Entscheidungen ändern.
- **Inhalt von STATUS.md:** aktueller Stand (was fertig ist) · letzter abgeschlossener Schritt · nächster Schritt (konkret) · Entscheidungen mit kurzer Begründung · offene Fragen und bekannte Probleme.
- **RECHERCHE.md liegt im Repo**, die geplante Aufgabe bekommt nur den Kurzauftrag sinngemäß: „Lies bauplan/RECHERCHE.md und führe sie aus.“ Änderungen an Quellen, Rubriken, Regeln nur dort.
- Die Einstellungen der geplanten Aufgabe (Zeit, Modell, Auftragstext, Genehmigungsmodus) liegen in Claude, nicht im Repo → **in EINRICHTUNG.md festhalten**. Prüfen, ob sich das Modell pro geplanter Aufgabe festlegen lässt. Damit der Lauf unbeaufsichtigt durchläuft, muss die Aufgabe automatisch genehmigt laufen.

## 12. Reihenfolge der Umsetzung

1. Repo anlegen, Struktur und CLAUDE.md, STATUS.md, dieses Briefing ablegen.
2. **Offene Prüfungen:** Bedingungen bei hr, Mousonturm, PRINZ, Eventim; Bürgerstiftung `/musik`; Neues Theater Höchst ohne cHash; Gallus-Programmseite; Käs-PDF und Reservix.
3. QUELLEN.md, FESTE.md, DATENFORMAT.md, RECHERCHE.md schreiben.
4. **Testrecherche von Hand** für ein Wochenende; Kontingent messen.
5. Dashboard mit den Testdaten, 2–3 Designvarianten, eine auswählen. Dabei das Thema „Bilder als Deko-Akzente“ (Abschnitt 9) besprechen.
6. GitHub Pages einrichten.
7. Geplante Aufgabe einrichten (Nacht Do → Fr, ca. 02:30 Uhr, Sonnet), EINRICHTUNG.md vervollständigen.
8. **Testphase 3–4 Läufe**, bewerten nach: Qualität der Treffer · liefern alle Quellen · läuft stabil durch, Dashboard Freitagmorgen aktuell · Kontingent in % · tatsächlicher Nutzen. Besonders prüfen: Abdeckung Alte Oper.
9. Danach Entscheidung über Stufe 2.
