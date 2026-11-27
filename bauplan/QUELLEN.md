# QUELLEN – feste Quellenliste

Stand: 27.11.2026 · Grundlage: `BRIEFING.md` Abschnitt 8 (Test 21.11.2026) und `PRUEFUNGEN.md` (27.11.2026). Wie der Wochenlauf damit arbeitet, steht in `RECHERCHE.md`.

**Spalte „Prüfstand“:**
- *geprüft 27.11.* – robots.txt und, soweit genannt, Rechtsseiten in Schritt 2/3 geprüft.
- *Test 21.11.* – Angabe aus dem Briefing; robots.txt seitdem **nicht** erneut geprüft.

„Kein Verbot gefunden“ ist keine rechtliche Freigabe.

**Gilt für alle Quellen:** nur Titel, Datum, Uhrzeit, Ort, Link übernehmen; Kurzbeschreibung in eigenen Worten; keine kopierten Texte, keine Bilder (Bilder erst nach Entscheidung in Schritt 5).

**Monats-Platzhalter:** `JJJJ` = Jahr, `MM` = Monat zweistellig. Reicht das Wochenende in den nächsten Monat, beide Monate abrufen.

## Klassische Musik und Oper (Schwerpunkt)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `hr` | hr-Sinfonieorchester | `https://www.hr-sinfonieorchester.de/konzerte/veranstaltungen-110~_month-JJJJ-MM.html` | Nur unter den hr-Bedingungen (unten). Gastspiele außerhalb Frankfurts filtern. Lesbarkeit offen (unten). | geprüft 27.11. (robots.txt); Bedingungen auf `hr.de` offen |
| `museumsgesellschaft` | Frankfurter Museums-Gesellschaft | `https://www.museumskonzerte.de/konzerte/` | Kompakte Saisonliste; Jahr aus der Saison ableiten. | Test 21.11.: kein Verbot gefunden |
| `buergerstiftung` | Frankfurter Bürgerstiftung (Holzhausenschlösschen) | `https://www.frankfurter-buergerstiftung.de/programm/veranstaltungen/musik` | Kammermusik, Liederabende. Liste enthält auch Vergangenes. Monatsform `/musik/JJJJ-MM` gesehen, nicht einzeln getestet. Einzel-Links vorhanden. | geprüft 27.11. (robots.txt, Technik); Test 21.11.: kein Verbot gefunden |
| `alteoper` | Alte Oper | `https://www.alteoper.de/de/programm/` | Nur ca. 10 nächste Termine. robots.txt sperrt Parameter-Adressen: nicht filtern, nicht blättern. **Keine Ergänzung** (Eventim entfällt); Abdeckung in Schritt 8 prüfen. | Test 21.11.: kein ausdrückliches Verbot gefunden |
| `oper` | Oper Frankfurt | `https://oper-frankfurt.de/de/spielplan/` (Monat: `?datum=JJJJ-MM`) | Auch Liederabende/Kammermusik des Hauses. Workshops und Führungen filtern. | Test 21.11.: kein Verbot gefunden |

### hr-Bedingungen (verbindlich)

1. Nur abrufen mit einem Web-Abruf-Werkzeug, dessen Kennung geprüft ist und **nicht** `ClaudeBot` lautet (geprüft: `Claude-User`, Claude Code 2.1.330, Programmcode). Kennt der Lauf seine Kennung nicht als geprüft: **hr auslassen**. Nie mit `curl` oder anderen Programmen.
2. Jeder hr-Eintrag nennt die Quelle „hr-Sinfonieorchester“ mit Link.
3. Nur Fakten, Kurzbeschreibung in eigenen Worten.
4. Gesperrte Pfade nicht abrufen: `/noindex/`, `/suche/…`, Adressen mit `query=`, `sophoraSSI=true`, `at_campaign=hr3_kopf_hoch`.

### hr: offene Lesbarkeit

Laut Briefing stehen die Konzerte erst nach ca. 100.000 Zeichen (damals zweiter Abruf mit Versatz). Der Web-Abruf in Claude Code gab am 27.11. bei großen Seiten nur **ca. 40.000 Zeichen wörtlich** wieder, den Rest zusammengefasst und teils falsch; ein Versatz wurde nicht genutzt und ist dort nach bisherigem Eindruck nicht vorgesehen. **Ob die hr-Konzerte damit lesbar sind, ist ungetestet** (Schritt 4). Zusammengefasste Seitenteile nie als Datenquelle verwenden.

**Freigabe für den Testlauf (27.11.):** Reicht die Seite nicht, darf nach einer kleineren hr-Konzertseite gesucht werden, mit **höchstens 2 Abrufen**. Die hr-Bedingungen gelten auch dafür. Das gilt nicht für den Wochenlauf; eine gefundene Seite wird erst hier eingetragen.

## Sonstige Konzerte

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `jazzkeller` | Jazzkeller (über Ticket Tailor) | `https://www.tickettailor.com/events/jazzkeller` | Kaum Beschreibungstext. **Ohne Parameter** abrufen; `/checkout/` gesperrt. | geprüft 27.11. (robots.txt, Bedingungen: kein Bot-Verbot gefunden); Veranstaltungsseite selbst: Test 21.11. |

Seit dem Wegfall von PRINZ ist das die einzige eigene Quelle dieser Rubrik; sie wird voraussichtlich dünn.

## Theater (Schwerpunkt)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `schauspiel` | Schauspiel Frankfurt | `https://www.schauspielfrankfurt.de/spielplan/kalender/JJJJ-MM/` | Monatsansicht nutzen (Standardseite sehr groß). | Test 21.11.: kein Verbot gefunden |
| `volksbuehne` | Volksbühne im Großen Hirschgraben | `https://www.volksbuehne.net/termine/` | **Feste Quelle.** Eine Liste bis Ende 2027. | Test 21.11.: kein Verbot gefunden |
| `komoedie` | Die Komödie (Boulevard) | `https://diekomoedie.de/` | **Feste Quelle.** Startseite zeigt Produktionen mit Laufzeit; gespielt wird täglich → Eintrag „läuft bis …“. Info-Links passen teils nicht zum Titel → im Zweifel Startseite verlinken. | Test 21.11.: kein Verbot gefunden (Impressum, AGB) |
| `mousonturm` | Mousonturm | `https://www.mousonturm.de/de/programm/spielplan/JJJJ/MM` | Auch Tanz (Tags). Konzerte aussortieren. Abruf einmal instabil. Keine Bilder. | geprüft 27.11. (robots.txt, englisches Impressum: kein Verbot gefunden); Spielplan: Test 21.11. |
| `stalburg` | Stalburg Theater | `https://stalburg.de/programm/year:JJJJ/month:MM` | Sehr kompakt, auch Kleinkunst. | Test 21.11.: kein Verbot gefunden |
| `gallus` | Gallus Theater | `https://www.gallustheater.de/prog/prog.php` | Gut lesbar, ca. 48 Termine, keine Blätterfunktion. Detail-Links `/JJJJ/MM/name.php` verwenden. **Gesperrt:** `/vob/`, `/prog/vob*` (Ticket-Links), `/pool/`. Kindertheater/Filme auf eigenen Seiten – nicht abrufen. | geprüft 27.11. (robots.txt, Impressum, Technik) |

## Kabarett und Comedy (Schwerpunkt)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `schmiere` | Die Schmiere | `https://www.die-schmiere.de/veranstaltungen` | Keine Einzel-Links → Spielplanseite verlinken. | Test 21.11.: kein Verbot gefunden |
| `kaes` | Die Käs (Sonderfall) | Liste `KAES_PROGRAMM.md` + `https://www.diekaes.de/aktuelles/` | Siehe unten. | geprüft 27.11. (robots.txt, Impressum, Technik) |
| `neuestheater` | Neues Theater Höchst | `https://www.neues-theater.de/tickets/alle-veranstaltungen` | **Basisseite ohne Parameter** (Monatsfilter wirkt ohne `cHash` nicht); beginnt beim aktuellen Tag. Gemischtes Programm, Rubrik selbst zuordnen; auch Quelle für Varieté. Detail-Links vorhanden. | geprüft 27.11. (keine robots.txt vorhanden, Technik); Test 21.11.: kein Verbot gefunden (AGB) |

### Die Käs

- **Grundlage** ist die gespeicherte Faktenliste `KAES_PROGRAMM.md` aus den Programmheften. Im Wochenlauf wird **kein PDF** geladen, und es gibt **keine Websuche** nach der Käs mehr.
- **Abgleich** bei jedem Lauf: `https://www.diekaes.de/aktuelles/` (Abschnitt „Verschiebungen“: Name, ursprünglicher Termin, Ersatztermin mit Uhrzeit, jeweils mit Jahr). Stand 27.11.: Text, vollständig, 4 Einträge; **keine Absagen, keine Zusatztermine**, kein Stand-Datum. Ob die Seite Absagen je nennt, ist unbekannt. Alte Verschiebungen bleiben stehen.
- **Folge:** Absagen und Zusatztermine werden möglicherweise nicht erkannt.
- **Link je Eintrag:** `https://www.diekaes.de/aktuelles/programm/` (Einzel-Links nicht bekannt).
- **Neues Heft:** Die Programmseite wird im Wochenlauf nicht abgerufen. Ein neues Heft wird in einer Sitzung mit Freigabe geladen und eingelesen; der Hinweis aus `RECHERCHE.md` erinnert daran. Die PDF-Adressen stehen in einem Skriptblock der Programmseite (siehe `PRUEFUNGEN.md` Abschnitt 5).

## Bühne Sonstiges

- Tanz: `mousonturm` (Tag „Tanz“)
- Varieté: `neuestheater`
- Musical: keine Quelle (bewusst offen)

## Gerade laufen (Ausstellungen)

| ID | Quelle | Adresse | Besonderheiten | Prüfstand |
|---|---|---|---|---|
| `museumsufer` | Museumsufer Frankfurt | `https://www.museumsufer.de/de/ausstellungen-und-veranstaltungen/aktuelle-ausstellungen/` | Eine Seite, ca. 45 Ausstellungen mit Laufzeit. Häuser außerhalb Frankfurts filtern. Laufzeit mit dem Wochenende abgleichen. Seitengröße im Verhältnis zur 40.000-Zeichen-Grenze nicht geprüft. Nur Fakten und eigene Worte, keine Texte, Bilder oder Gestaltung. | Impressum geprüft 27.11. (unten), **beibehalten**; robots.txt noch offen |

**Museumsufer, Impressum „Rechtlicher Hinweis“** (`https://www.museumsufer.de/de/impressum/`, 27.11.): Die auf der Website wiedergegebenen Texte, Bilder **und sonstigen Inhalte** sowie Layout und Design sind urheberrechtlich geschützt und dürfen ohne Zustimmung nur zu rein privaten Zwecken verwendet werden; öffentliche Wiedergabe oder Veränderung der Inhalte ist unzulässig. Zu automatischem Abruf, Text- und Data-Mining, Datenbanknutzung oder Verlinken wurde keine Klausel gefunden. Entscheidung: beibehalten, weil die Klausel Texte und Bilder nennt und nur Fakten und eigene Worte übernommen werden. Ob „sonstige Inhalte“ auch die Ausstellungsangaben erfasst, ist rechtlich nicht geprüft.

## Sonstige Veranstaltungen (Feste, Märkte, Kulinarik)

- **Einziger Weg:** `FESTE.md`. Keine Ergänzungsquelle.

## Ausgeschlossen – nicht abrufen

| Quelle | Grund |
|---|---|
| Journal Frankfurt (`kalender.journal-frankfurt.de`) | Nutzungsbedingungen verbieten automatisches Auslesen, Archivieren, Weitergabe |
| `frankfurter-stadtevents.de` | gehört zum Journal Frankfurt |
| PRINZ (`prinz.de`) | gestrichen 27.11.: Bedingungen beschränken auf private Nutzung, Veröffentlichung nur mit Genehmigung |
| Eventim | nicht verwenden (27.11.): nicht prüfbar |
| visitfrankfurt (`visitfrankfurt.travel`) | gestrichen 27.11.: Impressum beschränkt Vervielfältigung und Veröffentlichung aller Website-Daten |
| Reservix, auch `diekaes.reservix.de` | nicht nutzbar (27.11.): Abruf mit HTTP 403 abgelehnt |
| Nicht nutzbar im Test 21.11. | Website der Käs als Programmquelle (nur Bilder; die Nutzung oben ist davon ausgenommen), Tigerpalast, Fritz Rémond, HfMDK, Dom-Konzertseite, frankfurt.de-Kalender, Schirn-Seite, meinestadt.de, kindaling.de, mvp.de |

## Bewusst offene Lücken

Kirchenmusik/Chor · Musical · Stand-up-Reihen an wechselnden Orten

## Noch zu prüfen (Schritt 4, vor der Testrecherche)

- robots.txt der Quellen mit Prüfstand nur „Test 21.11.“: `museumsgesellschaft`, `alteoper`, `oper`, `schauspiel`, `volksbuehne`, `komoedie`, `stalburg`, `schmiere`, `museumsufer`.
- Lesbarkeit großer Seiten mit dem Web-Abruf, besonders `hr`.
