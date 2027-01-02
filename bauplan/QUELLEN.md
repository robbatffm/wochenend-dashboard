# QUELLEN – feste Quellenliste

Stand: 02.01.2027 (Alte Oper: Messpunkt 1.1.; `mousonturm`: Ersatzadresse erstmals gelesen; `hr`: HTTP 500) · 30.12.2026 (Alte Oper: Messpunkt 30.12.; `museumsufer`: HTTP 403; `mousonturm`: Ersatzadresse) · 25.12.2026 (Alte Oper: Messpunkt 25.12., Nachladen beim Scrollen) · 23.12.2026 (bekannte Stücke bei Volksbühne, Stalburg und Neuem Theater; Alte Oper: Messpunkt 23.12.) · 22.12.2026 (Monatsadressen nach dem Wochenende; Alte Oper: Messpunkte 16.12. und 18.12.) · 16.12.2026 (Volksbühne: bekanntes Stück; `drhochs`: Song meets Scene; Alte Oper: Detailseiten getestet) · 04.12.2026 (hr-Bedingung 1) · Grundlage: `BRIEFING.md` Abschnitt 8 (Test 21.11.2026) und `PRUEFUNGEN.md` (27.11.2026). Wie der Wochenlauf damit arbeitet, steht in `RECHERCHE.md`.

**Spalte „Prüfstand“:**
- *geprüft 27.11.* – robots.txt und, soweit genannt, Rechtsseiten in Schritt 2/3 geprüft.
- *Test 21.11.* – Angabe aus dem Briefing; robots.txt seitdem **nicht** erneut geprüft.

„Kein Verbot gefunden“ ist keine rechtliche Freigabe.

**Gilt für alle Quellen:** nur Titel, Datum, Uhrzeit, Ort, Link übernehmen; Kurzbeschreibung in eigenen Worten (darf eine in der Liste stehende Inhaltsangabe sinngemäß verwenden, Regel in `RECHERCHE.md` Abschnitt 8; **nicht bei `museumsufer`**); keine kopierten Texte, keine Bilder der Veranstalter (Entscheidung 01.12., Abschnitt „Bilder“).

**Testlauf 27.11. (Schritt 4):** Die robots.txt von `museumsgesellschaft`, `alteoper`, `oper`, `schauspiel`, `volksbuehne`, `komoedie`, `stalburg`, `schmiere`, `museumsufer` und `hr` wurde gelesen (bei diesen gilt das auch, wo unten noch „Test 21.11.“ steht). Für die genutzten Adressen ist `Claude-User` nirgends gesperrt. `schmiere` erlaubt KI-Eingabe ausdrücklich (`ai-input=yes`); die Datei von `schauspiel` ist leer; `alteoper` sperrt Adressen mit `?`; Sonderfall `museumsufer` siehe unten. Die Dateien wurden über den Helfer `web-fetch` gelesen, der längere Texte nur sinngemäß wiedergibt. Alle genutzten Quellenseiten außer `hr` lieferten brauchbare Daten.

**Monats-Platzhalter:** `JJJJ` = Jahr, `MM` = Monat zweistellig. Maßgeblich ist der Monat des Wochenendes, nicht der des Laufs (`RECHERCHE.md` Abschnitt 2). Reicht das Wochenende in den nächsten Monat, beide Monate abrufen.

## Klassische Musik und Oper (Schwerpunkt)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `hr` | hr-Sinfonieorchester | `https://www.hr-sinfonieorchester.de/konzerte/veranstaltungen-110~_month-JJJJ-MM.html` | Nur unter den hr-Bedingungen (unten). **Mit `offset=79814` abrufen** (Regel in `RECHERCHE.md` Abschnitt 4). Gastspiele außerhalb Frankfurts filtern. **Januarseite 2027:** aus der Cloud am 30.12. und 1.1. je dreimal HTTP 500, im Browser des Projektinhabers am 2.1. normal lesbar; Ursache offen. | geprüft 27.11. (robots.txt); Bedingungen auf `hr.de` offen |
| `museumsgesellschaft` | Frankfurter Museums-Gesellschaft | `https://www.museumskonzerte.de/konzerte/` | Kompakte Saisonliste, **ohne Uhrzeit und Ort**; Jahr aus der Saison ableiten. Ort- und Zeitregel in `RECHERCHE.md` Abschnitt 4. Einzel-Links vorhanden. | geprüft 27.11. (robots.txt, Liste); Test 21.11.: kein Verbot gefunden |
| `buergerstiftung` | Frankfurter Bürgerstiftung (Holzhausenschlösschen) | `https://www.frankfurter-buergerstiftung.de/programm/veranstaltungen/musik` | Kammermusik, Liederabende. Liste enthält auch Vergangenes. Monatsform `/musik/JJJJ-MM` gesehen, nicht einzeln getestet. Einzel-Links vorhanden. | geprüft 27.11. (robots.txt, Technik); Test 21.11.: kein Verbot gefunden |
| `alteoper` | Alte Oper | `https://www.alteoper.de/de/programm/` | Nur ca. 10 nächste Termine. robots.txt sperrt Parameter-Adressen: nicht filtern, nicht blättern. **Drehscheibe für den Abgleich** mit den Anbietern (`RECHERCHE.md` Abschnitt 4). Zweiter Abruf im Ergänzungslauf am Freitag (`RECHERCHE.md` Abschnitt 11). Abdeckung bei jedem Lauf protokollieren; Messpunkte (Abruftag → letzter Termin der Liste): Fr 27.11. → 3.12.; So 29.11. → 3.12.; Mo 30.11. → 5.12.; Do 3.12. → So 6.12. 12:00; Fr 4.12. → So 6.12. 18:30; Mi 9.12. → So 13.12. 16:00; **Fr 11.12. → Mi 16.12. 10:30**; Mi 16.12. → Fr 18.12. 19:30; Fr 18.12. → So 20.12. 19:30; Mi 23.12. → Do 31.12. 19:30; Fr 25.12. → Sa 2.1.2027 14:30; Mi 30.12. → Fr 8.1.2027 19:30; Fr 1.1.2027 → So 10.1. (Uhrzeit nicht protokolliert) (immer etwa 10 Termine). **Nachladen beim Scrollen** (im Browser getestet 23.12.2026): Die Seite zeigt zuerst 10 Termine und lädt erst beim Scrollen je 10 weitere; Warten hilft nicht. Nachgeladen wird über `/de/api/events/?page=2`; robots.txt sperrt `/de/api/*` und Adressen mit „?“. **Diese Adresse nicht nutzen, das Scrollen nicht nachbauen.** Entscheidung Projektinhaber: vorerst so lassen. Wie weit die Liste reicht, hängt davon ab, wie viele Termine anstehen: Am Fr 4.12. endete sie am Sonntag 18:30, am Fr 11.12. deckte sie das Wochenende ab; mittwochs reichte sie nur am 23.12. und 30.12. (Feiertage) über den Sonntag hinaus. **Detailseiten** (`/de/programm/<name>/<nummer>`, ohne „?“, von robots.txt nicht gesperrt) nur für die Einordnung ohne Anbieter und für mehrtägige Gastspiele (`RECHERCHE.md` Abschnitt 4). Test 16.12.2026 (lokal, „Romeo & Julia – Liebe ist alles“): HTTP 200, ca. 17.900 Zeichen, vollständig; Gattung nur im Beschreibungstext („Musical“, „Show“), keine Kategorien; Veranstalter genannt; alle 22 Termine der Produktion mit Uhrzeit und Saal; kein Termin als ausverkauft gekennzeichnet (ob die Seite das kann, ist offen). | Test 21.11.: kein ausdrückliches Verbot gefunden; 01.12.: Impressum mit Klausel zu Kopien (unten, „Rechtsseiten zu Bildern“) |
| `proarte` | PRO ARTE (Frankfurter Konzertdirektion) | `https://proarte-frankfurt.de/konzerte/` | Eine Seite, 18 Konzerte. **Ohne Jahr und Ort**, nicht ganz sortiert, kennzeichnet „Ausverkauft“. Ort nur über den Abgleich. Einzel-Links vorhanden. | geprüft 27.11. (robots.txt, Impressum, AGB; unten) |
| `bachkonzerte` | Frankfurter Bachkonzerte | `https://www.frankfurter-bachkonzerte.de/` | **Ein Abruf je Lauf.** Datum mit Jahr, Uhrzeit, Spielstätte, Einzel-Link; keine Stadt. „Casals Forum“ weglassen. Wenige Wochenendtermine (Saison: 3 von 11 an Fr–So). | geprüft 27.11. (robots.txt, Impressum; unten) |
| `drhochs` | Dr. Hoch's Konservatorium | `https://www.dr-hochs.de/en/veranstaltungen/JJJJMM` | Monatsseite, Datum im US-Format. **Ohne Ort** in der Liste; Ort je Konzert über die Detailseite (`/de/content/…`). Auch Studierenden-Konzerte. Getestet: Dezember 2026 (`202612`). „Song meets Scene“ ist laut Detailseite ein Kursprojekt (Klassik-Test 29.11.2026): weglassen, ohne Detailseite. | geprüft 27.11. (robots.txt, englisches Imprint; unten) |
| `oper` | Oper Frankfurt | `https://oper-frankfurt.de/de/spielplan/` (Monat: `?datum=JJJJ-MM`) | Auch Liederabende/Kammermusik des Hauses. Workshops und Führungen filtern. | Test 21.11.: kein Verbot gefunden |

### Klassik-Anbieter: Rechtsseiten (27.11., Stufe 2)

robots.txt aller drei: für die genutzten Seiten keine Sperre, keine eigenen Regeln für Claude-Kennungen, kein Inhaltssignal (`dr-hochs.de` sperrt nur System- und Verwaltungspfade). Die Befunde stammen aus der Wiedergabe des Abrufhelfers. Keine rechtliche Prüfung.

| Quelle | Gelesen | Befund | Nicht geregelt (kein Wortlaut gefunden) |
|---|---|---|---|
| `proarte` | Impressum, AGB (vollständig) | Impressum: Inhalte und Werke unterliegen dem Urheberrecht; Nutzung über dessen Grenzen hinaus nur mit schriftlicher Zustimmung; **Downloads und Kopien der Seite nur privat, nicht kommerziell.** AGB richten sich an Ticketkäufer. Firma laut Impressum: Pro Arte Frankfurter Konzertdirektion GmbH & Co. KG | automatischer Abruf, Bots, Text- und Data-Mining, KI, Datenbanken, Erlaubnis zum Verlinken |
| `bachkonzerte` | Impressum (vollständig); keine AGB verlinkt gefunden | **gleiche Klausel** wie bei `proarte` | wie oben |
| `drhochs` | englisches Imprint (vollständig) | keine Klausel zu Urheberrecht oder Nutzung auf dieser Seite | wie oben; **ungelesen:** deutsches Impressum und die Seite „Ordnungen und Richtlinien“ |

**Stand:** aufgenommen nach Entscheidung vom 27.11., nur Fakten, eigene Worte, Link zum Veranstalter. Zur Einordnung: Eine ähnliche Klausel („rein private Zwecke“) wurde bei `museumsufer` in Kauf genommen; PRINZ und visitfrankfurt wurden wegen weiter gefasster Klauseln gestrichen. Am 27.11. bestätigt; Begründung des Projektinhabers: Die Klausel betrifft Kopien der Seite, übernommen werden nur Fakten in eigenen Worten.

### hr-Bedingungen (verbindlich)

1. Nur mit dem Web-Abruf-Werkzeug von Claude Code abrufen, und erst nachdem die Programmprüfung in `RECHERCHE.md` Abschnitt 4 bestanden ist (Kennung `Claude-User` vorhanden, `claudebot` nicht als ganzes Wort; seit 12.12.2026 mit `-w`). Sonst **hr auslassen**. Nie mit `curl` oder anderen Programmen.
2. Jeder hr-Eintrag nennt die Quelle „hr-Sinfonieorchester“ mit Link.
3. Nur Fakten, Kurzbeschreibung in eigenen Worten.
4. Gesperrte Pfade nicht abrufen: `/noindex/`, `/suche/…`, Adressen mit `query=`, `sophoraSSI=true`, `at_campaign=hr3_kopf_hoch`.

### hr: Lesbarkeit (gelöst am 27.11.)

Der Web-Abruf gibt von einer langen Seite je Abruf nur einen Teil **wörtlich** wieder (zuerst ca. 40.000 Zeichen), den Rest zusammengefasst. Zusammengefasste Seitenteile nie als Datenquelle verwenden. Über die Eingabe **`offset`** (Zeichenposition) lässt sich weiterlesen.

| Test an der Monatsseite | Ergebnis |
|---|---|
| ohne `offset` (127.676 Zeichen) | wörtlich nur Navigation |
| November, `offset=39907` | wörtlich 39.907–79.814: nur Navigation |
| November, `offset=79814` | wörtlich bis Seitenende; 14 Konzerte mit Datum, Uhrzeit, Ort, Link; passt zu den 14 Tages-Links; Coriolan (27.11.) enthalten |
| Dezember, `offset=79814` | wörtlich bis Seitenende; 9 Konzerte |

**Grenzen:** Nur an einem Tag getestet. Die genaue Anfangsposition der Liste und damit der Spielraum sind nicht gemessen; wird die Seite davor länger, kann sie sich verschieben (Prüfungen in `RECHERCHE.md`). Warum hier ca. 47.900 Zeichen ungekürzt kamen, ist unklar. Cloud ungeprüft.

**Andere Wege (getestet, nicht genutzt):** Saison-Übersicht ohne Konzertliste; Sitemap ohne Datumsfeld und nur teilweise wörtlich; kein RSS-/iCal-Link gefunden; Saisonseite und Reihenseiten zeigen nur Ausschnitte; Detailseiten sind vollständig lesbar, werden aber nicht gebraucht.

## Sonstige Konzerte

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `jazzkeller` | Jazzkeller (über Ticket Tailor) | `https://www.tickettailor.com/events/jazzkeller` | Kaum Beschreibungstext. **Ohne Parameter** abrufen; `/checkout/` gesperrt. | geprüft 27.11. (robots.txt, Bedingungen: kein Bot-Verbot gefunden); Veranstaltungsseite selbst: Test 21.11. |

Seit dem Wegfall von PRINZ ist das die einzige reine Quelle dieser Rubrik. Nicht-klassische Konzerte kommen auch aus `alteoper`, `proarte`, `drhochs` und gemischten Programmen.

## Theater (Schwerpunkt)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `schauspiel` | Schauspiel Frankfurt | `https://www.schauspielfrankfurt.de/spielplan/kalender/JJJJ-MM/` | Monatsansicht nutzen (Standardseite sehr groß). | Test 21.11.: kein Verbot gefunden |
| `volksbuehne` | Volksbühne im Großen Hirschgraben | `https://www.volksbuehne.net/termine/` | **Feste Quelle.** Eine Liste bis Ende 2027. Rubrik im Zweifel `buehne_sonstiges` (`RECHERCHE.md` Abschnitt 7). **Bekannte Stücke** (Projektinhaber, 16.12.2026): „Auf den Flügeln der Musik“ → `klassik` (Programm mit klassischen Stücken); seit 23.12.2026: „Zauberdufft und Wonnegraus - Goethes Urfaust“ → `theater`. | Test 21.11.: kein Verbot gefunden; 01.12.: Impressum mit Klausel zu Kopien (unten, „Rechtsseiten zu Bildern“) |
| `komoedie` | Die Komödie (Boulevard) | `https://diekomoedie.de/` | **Feste Quelle.** Startseite zeigt Produktionen mit Laufzeit, teils ohne Textitel und ohne Jahr. **Detailseite jeder am Wochenende laufenden Produktion immer abrufen** (genaue Tage und Uhrzeiten; Regel in `RECHERCHE.md` Abschnitt 7). Links der Startseite passen teils nicht zum Titel: den zum Titel passenden Link nehmen. Rückfall: „läuft bis …“. | Test 21.11.: kein Verbot gefunden (Impressum, AGB); 27.11. eine Detailseite erfolgreich gelesen |
| `mousonturm` | Mousonturm | `https://www.mousonturm.de/de/programm/spielplan/JJJJ/MM` | Auch Tanz (Tags). Konzerte aussortieren. Abruf einmal instabil. Keine Bilder. **Ersatzadresse bei HTTP 404** (Projektinhaber, 30.12.2026): `https://www.mousonturm.de/de/programm/spielplan/`, Regel in `RECHERCHE.md` Abschnitt 4. Die Adressen `/2027/01` und `/2027` lieferten am 30.12. auch im Browser eine Fehlermeldung, die allgemeine zeigte Termine ab 10.1.2027. Am 1.1.2027 aus der Cloud erreichbar, aber nur als Zusammenfassung geliefert (69 Einträge, Beginn 10.1.); seit 2.1.2027 nur Wochenende und ersten Termin danach abfragen. | geprüft 27.11. (robots.txt, englisches Impressum: kein Verbot gefunden); Spielplan: Test 21.11. |
| `stalburg` | Stalburg Theater | `https://stalburg.de/programm/year:JJJJ/month:MM` | Sehr kompakt, auch Kleinkunst. **Bekannte Stücke** (Projektinhaber, 23.12.2026): „Misery“ → `theater`. | Test 21.11.: kein Verbot gefunden |
| `gallus` | Gallus Theater | `https://www.gallustheater.de/prog/prog.php` | Gut lesbar, ca. 48 Termine, keine Blätterfunktion. Detail-Links `/JJJJ/MM/name.php` verwenden. **Gesperrt:** `/vob/`, `/prog/vob*` (Ticket-Links), `/pool/`. Kindertheater/Filme auf eigenen Seiten – nicht abrufen. | geprüft 27.11. (robots.txt, Impressum, Technik) |
| `englishtheatre` | The English Theatre Frankfurt | `https://english-theatre.de/tickets/` | Tabelle mit Datum, Uhrzeit und Stück (am 1.12.: 01.12.2026 bis 20.06.2027), **ohne Gattung**; vergangene Tage standen nicht darin. Sprechstück → `theater`, Musical → `buehne_sonstiges`. Die Termin-Links führen in einen Eventim-Webshop: **nicht öffnen, nicht übernehmen**. Regeln in `RECHERCHE.md` Abschnitt 7. | geprüft 01.12. (robots.txt, Impressum, Hausregeln, Presseseite; unten), **aufgenommen** (Entscheidung 01.12.) |

### English Theatre: Prüfung und Entscheidung (01.12.)

9 Seitenabrufe über den Helfer `web-fetch` und 1 Suche (nur nach der offiziellen Website). Die Befunde stammen aus der Wiedergabe des Helfers. Keine rechtliche Prüfung.

| Punkt | Befund |
|---|---|
| robots.txt | nur `/wp-admin/` gesperrt; keine Angaben zu KI, Bots oder Text- und Data-Mining |
| Impressum (`/impressum/`) | Inhalt und Struktur der Website urheberrechtlich geschützt; die Verwendung von **Texten, Textteilen oder Bildmaterial** braucht vorherige Zustimmung, sofern nicht ausdrücklich anders gekennzeichnet; „Alle Rechte vorbehalten“ |
| Nicht gefunden (gelesene Seiten) | Klauseln zu automatischem Abruf, KI, Text- und Data-Mining oder Datenbanken; Erlaubnis oder Verbot zum Verlinken; Link zu AGB |
| Ungelesen | Datenschutzseite, Premierenfotos, Flickr-Album, Presse-PDF |
| Technik | Ticketseite ca. 40.400 Zeichen, laut Helfer vollständig. Das liegt an der bisher beobachteten Grenze für wörtliche Wiedergabe (ca. 40.000) |

**Entscheidung des Projektinhabers (01.12.):** aufnehmen, nur Titel, Datum, Uhrzeit, Ort, Link; Beschreibungen in eigenen Worten. Offen bleibt, ob „Inhalt und Struktur“ auch die Termindaten erfasst; die Zustimmungspflicht nennt sie nicht.

**Bilder:** nicht ohne vorherige Zustimmung (Impressum). Die Presseseite bietet Fotos mit Fotografenangabe und einer Anleitung zum Herunterladen; Nutzungsbedingungen oder eine Erlaubnis zur Dekoration wurden dort nicht gefunden.

**Bekannte Stücke** (Gattung belegt am 01.12.): „Kinky Boots“, Musical, laut Stückseite `https://english-theatre.de/kinky-boots/` vom 21.11.2026 bis 21.03.2027.

## Kabarett und Comedy (Schwerpunkt)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `schmiere` | Die Schmiere | `https://www.die-schmiere.de/veranstaltungen` | Keine Einzel-Links → Spielplanseite verlinken. | Test 21.11.: kein Verbot gefunden |
| `kaes` | Die Käs (Sonderfall) | Liste `KAES_PROGRAMM.md` + `https://www.diekaes.de/aktuelles/` | Siehe unten. | geprüft 27.11. (robots.txt, Impressum, Technik) |
| `neuestheater` | Neues Theater Höchst | `https://www.neues-theater.de/tickets/alle-veranstaltungen` | **Basisseite ohne Parameter** (Monatsfilter wirkt ohne `cHash` nicht); beginnt beim aktuellen Tag. Gemischtes Programm, Rubrik selbst zuordnen; auch Quelle für Varieté. Detail-Links vorhanden. **Bekannte Stücke** (Projektinhaber, 23.12.2026): „CAVEWOMAN“ → `kabarett`. | geprüft 27.11. (keine robots.txt vorhanden, Technik); Test 21.11.: kein Verbot gefunden (AGB) |

### Die Käs

- **Grundlage** ist die gespeicherte Faktenliste `KAES_PROGRAMM.md` aus den Programmheften. Im Wochenlauf wird **kein PDF** geladen, und es gibt **keine Websuche** nach der Käs mehr.
- **Abgleich** bei jedem Lauf: `https://www.diekaes.de/aktuelles/` (Abschnitt „Verschiebungen“: Name, ursprünglicher Termin, Ersatztermin mit Uhrzeit, jeweils mit Jahr). Stand 27.11.: Text, vollständig, 4 Einträge; **keine Absagen, keine Zusatztermine**, kein Stand-Datum. Ob die Seite Absagen je nennt, ist unbekannt. Alte Verschiebungen bleiben stehen.
- **Folge:** Absagen und Zusatztermine werden möglicherweise nicht erkannt.
- **Link je Eintrag:** `https://www.diekaes.de/aktuelles/programm/` (Einzel-Links nicht bekannt).
- **Neues Heft:** Die Programmseite wird im Wochenlauf nicht abgerufen. Ein neues Heft wird in einer Sitzung mit Freigabe geladen und eingelesen; der Hinweis aus `RECHERCHE.md` erinnert daran. Die PDF-Adressen stehen in einem Skriptblock der Programmseite (siehe `PRUEFUNGEN.md` Abschnitt 5).

## Bühne Sonstiges

- Tanz: `mousonturm` (Tag „Tanz“)
- Varieté: `neuestheater`
- Musical: `englishtheatre`, wenn dort ein Musical läuft (sonst keine Quelle)

## Gerade laufen (Ausstellungen)

`museumsufer` ist die Grundliste. Die vier Museen ergänzen sie seit dem 29.11. (Entscheidung des Projektinhabers); Regeln zum Zusammenführen in `RECHERCHE.md` Abschnitt 7. Das MMK ist nicht lesbar und kommt nur über `museumsufer`.

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `museumsufer` | Museumsufer Frankfurt | `https://www.museumsufer.de/de/ausstellungen-und-veranstaltungen/aktuelle-ausstellungen/` | Eine Seite, ca. 45 Ausstellungen mit Laufzeit. Häuser außerhalb Frankfurts filtern. Laufzeit mit dem Wochenende abgleichen. 27.11.: 36.399 Zeichen, vollständig, 43 Ausstellungen, **unsortiert** – würde die Seite gekürzt, gälte sie als `unvollstaendig`. Nur Fakten und eigene Worte, keine Texte, Bilder oder Gestaltung. **30.12.2026: Abruf aus der Cloud mit HTTP 403 abgelehnt**, Grund unbekannt (am 12., 16. und 23.12. aus der Cloud noch lesbar, am 30.12. im Browser des Projektinhabers auch); nicht umgehen. Bei Ausfall Ausstellungen der Vorwoche behalten (`RECHERCHE.md` Abschnitt 7). | Impressum und robots.txt geprüft 27.11. (unten), **beibehalten** (Entscheidung 29.11., unten) |
| `staedel` | Städel Museum | `https://www.staedelmuseum.de/de/ausstellungen-programm` | Ergänzung. Liste mischt laufende und kommende Ausstellungen mit dem Programm; Beginn und Ende mit Jahr. | geprüft 29.11. (robots.txt, Impressum, Liste; unten) |
| `schirn` | Schirn Kunsthalle Frankfurt | `https://www.schirn.de/` | Ergänzung. **Startseite** verwenden (Ende mit Jahr, ohne Beginn); `/programm/` nennt kein Jahr. Kein Ort je Ausstellung. | geprüft 29.11. (robots.txt, `llms.txt`, Impressum, Startseite; unten) |
| `liebieghaus` | Liebieghaus Skulpturensammlung | `https://www.liebieghaus.de/de/ausstellungen` | Ergänzung. Abschnitte „Aktuell“, „Sammlungspräsentation“, „Archiv“. robots.txt nennt `Crawl-delay: 10`; ein Listenabruf je Lauf. | geprüft 29.11. (robots.txt, Impressum, Liste; unten) |
| `historischesmuseum` | Historisches Museum Frankfurt | `https://historisches-museum-frankfurt.de/de/aktuelles-programm/ausstellungen` | Ergänzung. Daten als TT.MM.JJ („bis 31.01.27“), Abschnitt „Vorschau“ für Kommendes; viele Einträge ohne Laufzeit. „Damals 1410“ fehlte am 29.11. in dieser Liste. | geprüft 29.11. (robots.txt, Impressum, deutsche Liste; unten) |

**Museumsufer, Impressum „Rechtlicher Hinweis“** (`https://www.museumsufer.de/de/impressum/`, 27.11.): Die auf der Website wiedergegebenen Texte, Bilder **und sonstigen Inhalte** sowie Layout und Design sind urheberrechtlich geschützt und dürfen ohne Zustimmung nur zu rein privaten Zwecken verwendet werden; öffentliche Wiedergabe oder Veränderung der Inhalte ist unzulässig. Zu automatischem Abruf, Text- und Data-Mining, Datenbanknutzung oder Verlinken wurde keine Klausel gefunden. Entscheidung: beibehalten, weil die Klausel Texte und Bilder nennt und nur Fakten und eigene Worte übernommen werden. Ob „sonstige Inhalte“ auch die Ausstellungsangaben erfasst, ist rechtlich nicht geprüft.

**Museumsufer, robots.txt** (27.11., sinngemäß wiedergegeben): `ClaudeBot`, `anthropic-ai` und `Claude-Web` sind vollständig gesperrt; `Claude-User` ist nicht genannt und fällt unter `*` mit `Allow: /`. Inhaltssignal: `search=yes, ai-train=no, use=reference`; zu `ai-input` (darunter RAG/Grounding) weder Ja noch Nein; `use=reference` wird laut Helfer nicht erklärt. Die Datei bezeichnet Einschränkungen als Rechtevorbehalt nach Art. 4 der EU-Richtlinie 2019/790. Anders als bei `hr` gibt es keine ausdrückliche Ausnahme. **Entscheidung 27.11.:** vorerst behalten, nur Fakten. Keine rechtliche Prüfung.

**Museumsufer, Entscheidung des Projektinhabers (29.11.):** Die Quelle wird genutzt, das Restrisiko wird bewusst in Kauf genommen.

1. Übernommen werden nur Angaben zu Ausstellungen Dritter, die grundsätzlich auch anderswo zu finden sind; keine eigenen Inhalte des Anbieters.
2. Angaben von dort werden an der jeweiligen Stelle mit dem Link zur Quelle versehen (`DATENFORMAT.md`).
3. Begründung des Projektinhabers: Es handelt sich nicht um eigene Inhalte des Anbieters; der durchgehende Link zeigt guten Willen und keine böse Absicht, falls es doch einmal zu Problemen kommt.

Nicht rechtlich geprüft. Ein Quellenlink ersetzt keine Zustimmung; auch eine Sammlung von Angaben Dritter kann geschützt sein (Datenbankrecht, Anwendbarkeit hier ungeprüft; Einschätzung aus Vorwissen).

### Prüfung der Museen (29.11.)

Die Befunde stammen aus der Wiedergabe des Abrufhelfers. Keine rechtliche Prüfung. In den vier Impressen mit Rechtstext wurde nichts zu automatischem Abruf, KI, Text- und Data-Mining, Datenbanken, Verlinken oder privater Nutzung gefunden. Auf den gelesenen Seiten war kein Link zu Nutzungsbedingungen zu finden. Datenschutzseiten, Hausordnungen und Bildnachweise sind ungelesen.

| Haus | robots.txt | Impressum | Ausstellungsliste |
|---|---|---|---|
| Städel | `*`: nur `/admin/` gesperrt | nur Copyright-Vermerk, „Alle Rechte vorbehalten“ | `https://www.staedelmuseum.de/de/ausstellungen-programm`: als Text lesbar, Beginn und Ende mit Jahr. Schalter „Aktuell/Vorschau“ und „Gesamtes Programm“ ungeprüft |
| Schirn | `*`: nur `/wp-admin/`; nennt `llms.txt` (darin keine Bedingungen und keine Aufforderungen) | nur ©-Vermerk unter „Corporate Design“; Seite enthält Platzhaltertext | **Startseite** `https://www.schirn.de/`: Ende mit Jahr, ohne Beginn; auf `/programm/` fehlt das Jahr. Kein Ort je Ausstellung (`llms.txt`: derzeit Bockenheim). Eine Außenpräsentation ohne Laufzeit |
| Liebieghaus | nur Gruppe `*` mit `Crawl-delay: 10`; genutzte Pfade nicht gesperrt (Datei sinngemäß wiedergegeben) | nur Copyright-Vermerk, verweist auf das Städel-Impressum | `https://www.liebieghaus.de/de/ausstellungen`: als Text lesbar, Beginn und Ende mit Jahr |
| MMK (`mmk.art`) | keine (404) | Adresse liefert nur Navigation und Kontakt, **kein Rechtstext lesbar** | Startseite und `/de/exhibitions` nur ca. 500 Zeichen: **nicht lesbar** |
| Historisches Museum | keine (404, mit und ohne `www`) | nur „Alle Rechte vorbehalten“ | `https://historisches-museum-frankfurt.de/en/program/exhibitions`: 14 Einträge, Enddatum als JJ-MM-TT oder ohne Laufzeit. **Deutsche Liste** `https://historisches-museum-frankfurt.de/de/aktuelles-programm/ausstellungen` (nachgeprüft): als Text lesbar, 15 Einträge, 6 mit Beginn oder Ende (TT.MM.JJ). „Damals 1410“ (englische Liste und deutsche Startseite: bis 30.05.27) war darin nicht aufgeführt, Ursache unbekannt |

**Abdeckung:** In den Testdaten (27.–29.11.) stammen 9 von 37 Ausstellungen aus diesen fünf Häusern; ohne MMK höchstens 7.

**Abweichungen** (`museumsufer` am 27.11., Häuser am 29.11.; welche Angabe stimmt, ist ungeklärt):

| Ausstellung | Ende laut `museumsufer` | Ende laut Haus |
|---|---|---|
| Die Welt im Geld | 03.03.2027 | 31.01.2027 |
| Bühne frei für Athena | 11.07.2027 | 25.07.2027 |

Bei den übrigen 5 vergleichbaren Ausstellungen stimmte das Enddatum.

## Sonstige Veranstaltungen (Feste, Märkte, Kulinarik)

- **Einziger Weg:** `FESTE.md` mit `daten/feste_termine.json`. Keine Ergänzungsquelle im Lauf.
- **Festliste der Stadt Frankfurt** (`frankfurt.de/frankfurt-entdecken-und-erleben/stadtportrait/frankfurter-feste`), **nur einmal im Jahr von Hand** in einer Sitzung, **nie im Lauf** und nicht in der Cloud-Umgebung freigegeben. Prüfstand 15.12.2026:
  - robots.txt (gelesen): `User-agent: *` mit `Allow: /`; gesperrt nur `ClaudeBot`, `anthropic-ai`, `Claude-Web`. Inhaltssignal `search=yes, ai-train=no, use=reference`, zu `ai-input` nichts; als Rechtevorbehalt nach Art. 4 der EU-Richtlinie 2019/790 bezeichnet (wie bei `museumsufer`).
  - Festseite, Impressum und Nutzungsbedingungen: automatischer Abruf mit **HTTP 403** abgelehnt (laut Cookie-Hinweis der Seite Cloudflare-Schutz gegen automatische Programme). Kein zweiter Versuch, kein Umweg.
  - Nutzungsbedingungen (vom Projektinhaber im Browser gelesen, sinngemäß): Texte und Bilder urheberrechtlich geschützt; Nutzung zu privaten Zwecken erlaubt, zu nicht privaten Zwecken nur mit Genehmigung; Haftungsausschluss; nichts zu Crawlern, Data-Mining oder KI.
  - **Entscheidung des Projektinhabers (15.12.2026):** nutzen, nur Fakten (Name, Termin, Ort, Link), keine Texte oder Bilder. Seitentext vom Projektinhaber kopiert. Restrisiko wie bei `museumsufer`: Das Dashboard ist privat gedacht, aber öffentlich erreichbar und das Repo öffentlich; nicht rechtlich geprüft. (Zum Vergleich: PRINZ wurde am 27.11. bei ähnlicher Klausel gestrichen; dort war es nur eine Ergänzungsquelle.)

## Ausgeschlossen – nicht abrufen

| Quelle | Grund |
|---|---|
| Journal Frankfurt (`kalender.journal-frankfurt.de`) | Nutzungsbedingungen verbieten automatisches Auslesen, Archivieren, Weitergabe |
| `frankfurter-stadtevents.de` | gehört zum Journal Frankfurt |
| PRINZ (`prinz.de`) | gestrichen 27.11.: Bedingungen beschränken auf private Nutzung, Veröffentlichung nur mit Genehmigung |
| Eventim | nicht verwenden (27.11.): nicht prüfbar |
| visitfrankfurt (`visitfrankfurt.travel`) | gestrichen 27.11.: Impressum beschränkt Vervielfältigung und Veröffentlichung aller Website-Daten |
| Reservix, auch `diekaes.reservix.de` | nicht nutzbar (27.11.): Abruf mit HTTP 403 abgelehnt |
| Kulturportal der Stadt (`kultur-frankfurt.de`) | geprüft 15.12.2026 (14 Abrufe, keine Sperre): **kein Veranstaltungskalender**, nur redaktionelle Hinweise auf den Rubrikseiten und eine Premierenliste (Bühne, fast nur Häuser, die schon Quellen sind); sonst Verzeichnisse und Einführungstexte. Das Portal empfiehlt selbst den Kalender des Journal Frankfurt (ausgeschlossen, oben). robots.txt wie `frankfurt.de` (`Claude-User` nicht gesperrt, `ai-train=no`); Impressum (Kulturamt): Inhalte ohne Zustimmung nur zu rein privaten Zwecken. **Nicht als Quelle; nur zum Finden neuer Quellen** (Kandidaten unten). Rubrik-Adressen liegen unter `/portal/de/…`. |
| Standup Republic (`standup-republic.de`) | gestrichen 16.12.2026 (Hinweis des Projektinhabers; 5 Abrufe: robots.txt, Frankfurt-Liste, Impressum, Nutzungsrichtlinie, AGB): Die **Nutzungsrichtlinie** (gilt für alle Nutzer) verbietet ausdrücklich, die Plattform „automatisiert auszulesen (z. B. durch Bots oder Skripte)“, und erlaubt nur Organisation, Bewerbung und Ticketverkauf. robots.txt selbst ohne KI-Sperre. Die Frankfurt-Liste wäre technisch gut lesbar gewesen (Titel, Datum, Uhrzeit), nennt aber keine Spielstätte. |
| Comedy Club Frankfurt (`comedyclubfrankfurt.de`) | **vorläufig ausgeschlossen** 16.12.2026 (Hinweis des Projektinhabers; 4 Abrufe: robots.txt, Startseite, eine Show-Seite, Impressum). Technisch machbar: Show-Seiten (`/shows/<nummer>`, ca. 9.000 Zeichen) nennen Uhrzeit und Ort (Weißfrauenstraße 2-8); die Startseite listet Termine mit Datum, aber ohne Uhrzeit (ca. 80.000 Zeichen, lokal nur zur Hälfte wörtlich). robots.txt erlaubt `*` und damit `Claude-User`, sperrt ClaudeBot, `ai-train=no`. Keine eigenen Nutzungsbedingungen; **Impressum ohne Betreiber**. Dieselben Show-Nummern wie Standup Republic, Erstattungen über standup-republic.de: vermutlich derselbe Betreiber, dessen Nutzungsrichtlinie automatisches Auslesen verbietet (oben); Abruf hier wäre ein Umweg (Regel 0.3 in `RECHERCHE.md`). Neu prüfen nur mit schriftlicher Erlaubnis des Clubs oder von Standup Republic (Anfrage durch den Projektinhaber); dann Lösung wie bei der Alten Oper (Show-Seiten nur für Fr–So). |
| Nicht nutzbar im Test 21.11. | Website der Käs als Programmquelle (nur Bilder; die Nutzung oben ist davon ausgenommen), Tigerpalast, Fritz Rémond, HfMDK, Dom-Konzertseite, frankfurt.de-Kalender (frankfurt.de lehnt automatische Abrufe ab; Festliste nur von Hand, oben), meinestadt.de, kindaling.de, mvp.de |

## Bilder: Prüfung der Listen (30.11.2026)

**Entscheidung des Projektinhabers (01.12.): keine Bilder der Veranstalter und keine Genehmigungsanfragen**, der Aufwand lohnt sich für die private Nutzung nicht. Angedacht sind selbst erstellte KI-Bilder; das Konzept ist offen. Die folgenden Prüfungen waren die Grundlage. 21 Abrufe über den Helfer `web-fetch` (20 Listen und die robots.txt von `hr`; `hr` mit `offset=79814`, Programmversion 2.1.330), alle HTTP 200. Keine Bilddateien, Detail- oder Rechtsseiten geladen.

**Grenzen:** Der Helfer wandelt Seiten in Text um. „Nein“ heißt: In diesem Text stand bei den Einträgen keine Bildadresse; nachgeladene Bilder können fehlen. Keine Adresse wurde aufgerufen. **Bei keiner Quelle ist eine Erlaubnis zur Bildnutzung dokumentiert.** „Kein Verbot vermerkt“ ist keine Erlaubnis. Keine rechtliche Prüfung. Die Spalte „Einschränkung“ stammt aus den früheren Prüfungen.

| ID | Bildadresse je Eintrag in der Liste? | Beobachtung (30.11.) | Bekannte Einschränkung |
|---|---|---|---|
| `buergerstiftung` | **ja** (7 von 7) | eigener Server, relativer Pfad; **Bildnachweis je Bild** („© …“ im Bildtitel) | kein Verbot vermerkt; Bildnutzung nicht eigens dokumentiert |
| `alteoper` | **ja** (10 von 10) | eigener Server, relativer Pfad; kein Nachweis im Text | kein ausdrückliches Verbot vermerkt |
| `proarte` | **ja** (18 von 18) | eigener Server; kein Nachweis im Text (nur in Dateinamen) | Urheberrecht; Kopien der Seite nur privat |
| `jazzkeller` | **ja** (20 von 20, davon 10 dasselbe Standardbild) | **fremder Server** (Ticketanbieter); kein Nachweis | kommerzielle Nutzung von Inhalten braucht Lizenz |
| `volksbuehne` | **ja** (alle, ca. 50) | eigener Server, kleine Vorschaubilder (120 × 80 laut Adresse); kein Nachweis | kein Verbot vermerkt |
| `komoedie` | **ja** (alle, ca. 10) | eigener Server; kein Nachweis | kein Verbot vermerkt |
| `hr` | nein | nur eingebettete Platzhalter statt Bildadressen (8 Einträge); Teil vor Zeichen 79814 nicht gelesen | hr-Bedingungen (nur Fakten); `hr.de` ungeprüft |
| `museumsgesellschaft` | nein | nur Logo | kein Verbot vermerkt |
| `bachkonzerte` | nein | nur durchsichtige Platzhalter | Kopien der Seite nur privat |
| `drhochs` | nein | nur Logo und Symbole | englisches Imprint ohne Klausel; deutsches ungelesen |
| `oper` | nein | nur Banner und Logo | kein Verbot vermerkt |
| `stalburg` | nein | nur Logo | kein Verbot vermerkt |
| `gallus` | nein | nur Kopfbild | keine einschlägige Klausel gefunden |
| `schmiere` | nein | nur Dekobild | kein Verbot vermerkt |
| `englishtheatre` | nicht geprüft (Ticketseite) | nachgetragen 01.12.: Bilder auf Start-, Stück- und Presseseite | **Bildmaterial nur mit vorheriger Zustimmung** (Impressum) |
| `schauspiel` | nicht feststellbar | wörtlich nur bis ca. 39.900 Zeichen, darin keine Bilder | kein Verbot vermerkt |
| `neuestheater` | nicht feststellbar | wörtlich nur bis ca. 39.900 von 53.498 Zeichen | kein Verbot vermerkt |
| `staedel` | nicht feststellbar | Umwandlung liefert keine Bilder | „Alle Rechte vorbehalten“; Seite „Bildnachweise“ ungelesen |
| `schirn` | nicht feststellbar | nur Logo | ©-Vermerk |
| `liebieghaus` | nicht feststellbar | Umwandlung liefert keine Bilder | Copyright-Vermerk; Seite „Bildnachweise“ ungelesen |
| `historischesmuseum` | nicht feststellbar | Umwandlung liefert keine Bilder | „Alle Rechte vorbehalten“ |
| `mousonturm` | nicht abgerufen | – | Hinweis auf Urheberrecht an Fotos; „nutzen, ohne Bilder“ |
| `museumsufer` | nicht abgerufen | – | Bilder nur privat, öffentliche Wiedergabe unzulässig |
| `kaes` | gespeicherte Liste: keine | nicht abgerufen | eigene Grafiken nur mit Zustimmung |
| Feste | keine Programmliste | – | nicht geprüft |

### Rechtsseiten zu Bildern: vier Häuser (01.12.)

16 von höchstens 18 Seitenabrufen, keine Suchen, alle HTTP 200, über den Helfer `web-fetch`. Die robots.txt wurden nicht erneut gelesen (Stand 27.11.). Keine Bilder oder Dateien geladen. Befunde aus der Wiedergabe des Helfers, nicht am Original gegengelesen. Keine rechtliche Prüfung. Für diese vier gilt dieser Abschnitt zusätzlich zur Tabelle oben.

| Haus | Gelesen | Befund zu Bildern | Einordnung |
|---|---|---|---|
| `alteoper` | Programmseite, Impressum, AGB mit Hausordnung, Presseseite | Impressum: Nutzung über die Grenzen des Urheberrechts hinaus nur mit schriftlicher Zustimmung der Urheber; Downloads und Kopien der Seite nur privat, nicht kommerziell. Pressebilder: kostenfrei nur für die Presse zur Illustration aktueller journalistischer Berichterstattung über das Haus, mit Fotograf und Quelle; alle sonstigen Nutzungen nicht gestattet; Belegexemplar erbeten | **nur mit Zustimmung** |
| `volksbuehne` | Terminliste, Impressum, Presseseite (nur Anfang wörtlich), Disclaimer | dieselbe Klausel wie oben (Zustimmung; Downloads und Kopien nur privat). Pressebilder: Veröffentlichung nur durch Medienvertreter zur aktuellen Berichterstattung (§ 50 UrhG), mit Urheber- und Rechteangabe, Beleg erbeten; andere Zwecke nur mit ausdrücklicher Erlaubnis der Rechteinhaber; sonstige Verbreitung kostenpflichtig und nur nach Rücksprache | **nur mit Zustimmung** |
| `buergerstiftung` | Programmseite, Impressum, Presseseite, Mediathek (nur teilweise wörtlich), Fotogalerien | keine Regel zur Bildnutzung gefunden; Bildnachweise („©“ mit Namen) an Veranstaltungsbildern und einzelnen Fotos | **keine Regel gefunden** (keine Erlaubnis) |
| `komoedie` | Startseite, Impressum, AGB | keine Regel zur Nutzung der Website-Bilder gefunden (AGB regeln Aufnahmen im Theater); Impressum nennt für Szenenfotos u. a. einen Fotografen; keine Presseseite verlinkt gefunden | **keine Regel gefunden** (keine Erlaubnis) |

- **Nicht gefunden** (gelesene Seiten aller vier): Klauseln zum Einbinden fremder Bildadressen, zu automatischem Abruf, KI, Text- und Data-Mining oder Datenbanken; eine Erlaubnis, die eine Anzeige auf einer fremden, nicht journalistischen Seite abdeckt.
- **Ungelesen:** Datenschutz- und Kontaktseiten, englische Fassungen, Presse-PDFs, Reste der gekürzten Seiten.
- **Nebenbefund zu den Termindaten:** Bei `alteoper` und `volksbuehne` steht die Klausel „Downloads und Kopien nur privat, nicht kommerziell“, die auch `proarte` und `bachkonzerte` haben. Bisher war für beide „kein (ausdrückliches) Verbot“ vermerkt (Test 21.11.). **Entscheidung des Projektinhabers (01.12.):** `alteoper` und `volksbuehne` bleiben Terminquellen. Begründung: Übernommen werden nur die Termine, die Seiten werden nicht kopiert. Das Restrisiko wird in Kauf genommen. Nicht rechtlich geprüft.

## Bewusst offene Lücken

Kirchenmusik/Chor · Musical außerhalb des English Theatre · Stand-up-Reihen an wechselnden Orten

## Vorgemerkte Kandidaten (noch keine Quellen, nicht abrufen)

Aufgabe vom 27.11.2026. Vor einer Aufnahme: Freigabe, robots.txt und Rechtsseiten prüfen, Lesbarkeit testen.

- **Museen direkt** (Städel, Schirn, Liebieghaus, MMK, Historisches Museum): am 29.11. geprüft, Befund oben. Sie ersetzen `museumsufer` nicht. Die vier lesbaren Häuser sind als Ergänzung aufgenommen (oben unter „Gerade laufen“); das **MMK** bleibt zurückgestellt (nicht lesbar).
- **Aus dem Kulturportal der Stadt (15.12.2026), noch ungeprüft:** Frankfurt LAB (Tanz, Performance), Landungsbrücken (freies Theater, Konzerte), Bahnhofsviertel Classics im Logenhaus (Klassikreihe), Physikalischer Verein (Konzerte), Theaterhaus (Kinder- und Jugendtheater, fiele nach den Regeln ohnehin weg). Gefunden über redaktionelle Hinweise auf `kultur-frankfurt.de`; eigene Terminseiten, robots.txt und Bedingungen nicht geprüft. Prüfung frühestens in der Testphase (Schritt 8), wenn sich zeigt, wo etwas fehlt.
- **Zurückgestellt: Ensemble Modern** (`ensemble-modern.com`, Monatsseiten gut lesbar; an den geprüften Wochenenden 4.–20.12. kein Konzert in Frankfurt, nur ein Probenbesuch).

## Beobachtungen aus dem Testlauf

- `drhochs`: Detailseiten vollständig lesbar; „Da pacem, domine“ (18.12.) in der Kirche St. Bernhard, Preisträgerkonzert (11.12.) im Clara Schumann Saal. Laut Seite zu den Sälen liegt auch der Engelbert Humperdinck Saal im Haus; Anschrift laut Imprint: Sonnemannstraße 16.

- `neuestheater`: 55.240 Zeichen, nur ca. 40.000 wörtlich; weil nach Datum sortiert, reichte das (wörtlich bis April 2027).
- `volksbuehne`: 47.908 Zeichen, laut Helfer vollständig.
- `oper`: Termin-Links stehen verkürzt auf der Seite; ergänzt mit `https://oper-frankfurt.de/de/spielplan/`. Der Projektinhaber hat die Zeiten per Sichtprüfung bestätigt; der Eintrag wird so übernommen (27.11.). Ob der ergänzte Link selbst angeklickt wurde, ist nicht ausdrücklich vermerkt.
- `gallus`: Die Liste nannte im Bericht des Helfers keine Gattung; zwei Termine ließen sich nicht einordnen.
- `jazzkeller`, `alteoper`, `neuestheater`: kennzeichnen ausverkaufte Termine.
