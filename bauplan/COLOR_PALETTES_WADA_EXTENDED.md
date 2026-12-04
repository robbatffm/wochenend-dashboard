# Sanzō Wada – Extended Color Worlds

Eigenständige Farbbibliothek für Claude Code und Webdesign. 40 Farbwelten mit je sechs HEX-Werten (240 Farbfelder). Stand: 2026-12-03.

## Gestaltungsprinzip und Herkunft

Harmonie durch spannungsvolle Beziehungen zwischen Farbtemperatur, Helligkeit und Sättigung. Farben 1–4 bilden die Wada-orientierte Basis, Farbe 5 ist eine harmonierende Ergänzung, Farbe 6 eine hoch gesättigte Signalfarbe. Die deutschen Namen und Farben 5–6 sind moderne gestalterische Ergänzungen.

Die Werte entsprechen unverändert der zuvor vorgestellten visuellen Sammlung. Für WADA-01 bis WADA-32 sind die zuvor angegebenen historischen Referenznummern 241–272 als **nicht abschließend verifizierte Zuordnungen** aufgeführt. Die HEX-Werte sind digitale Annäherungen; sie dürfen nicht als nachgewiesene historische Originalwerte ausgegeben werden. WADA-33 bis WADA-40 sind freie Wada-inspirierte Neukombinationen. Die Sammlung ist eine moderne Designbibliothek, keine historisch-kritische Edition.

## Arbeitsanweisung für Claude Code

1. Wähle bei einem neuen Webseitenprojekt genau eine Farbwelt aus dieser Tabelle, passend zu Thema, Zielgruppe, Markenwirkung und gewünschter visueller Spannung. Falls eine ID vorgegeben ist, verwende diese.
2. Übernimm alle sechs HEX-Werte exakt und verwende sie als zusammengehöriges Set. Vermische keine Sets und erfinde keine zusätzlichen dekorativen Farben. Diese Bibliothek ist getrennt von `COLOR_PALETTES.md`; kombiniere beide nicht ohne ausdrückliche Anweisung.
3. Verwende Farben 1–4 als Grundfarben und Farbe 5 als ergänzende Farbe. Farbe 6 ist bevorzugt ein aufmerksamkeitsstarker Hintergrund (z. B. Hero, Sektion) oder Akzent. Sie muss nicht den gesamten Seitenhintergrund bilden. Die Rollen der übrigen Farben sind flexibel.
4. Lege die sechs Werte zentral als CSS-Custom-Properties oder Design-Tokens ab und leite semantische Rollen daraus ab (Hintergrund, Text, Karten, Buttons, Akzente). Verwende dieselben Tokens konsistent auf allen Unterseiten.
5. Prüfe tatsächliche Vordergrund-/Hintergrundpaare nach WCAG 2.2 AA: mindestens 4,5:1 für normalen Text, 3:1 für großen Text und relevante nichttextliche UI-Kontraste. Verwende zunächst geeignete Paare innerhalb des Sets. Falls keine geeignete Kombination möglich ist, dokumentiere notwendige neutrale Ausnahmen für Barrierefreiheit, statt unleserliche Gestaltung zu erzwingen.
6. Dokumentiere die gewählte ID, den Namen und die Zuordnung der sechs Farben zu den Designrollen. Behalte das Set bei weiteren Änderungen bei, sofern kein Wechsel gewünscht wird.

## Farbwelten

| ID | Name | Wada-Referenz (unverifiziert) | Grundfarbe 1 | Grundfarbe 2 | Grundfarbe 3 | Grundfarbe 4 | Ergänzung 5 | Signal 6 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WADA-01 | Japanische Moderne | 241 | #DD4027 | #FFEFAE | #C5A56E | #547076 | #293D43 | #FF4200 |
| WADA-02 | Botanischer Expressionismus | 242 | #F37F94 | #AE5224 | #1A7444 | #111314 | #E8D5B8 | #FF408C |
| WADA-03 | Erde und Mineralien | 243 | #BB7125 | #EBD3A2 | #6B7140 | #34454C | #A5AB92 | #D5FF00 |
| WADA-04 | Poetische Farbspannung | 244 | #B59392 | #C56127 | #6D7E77 | #007190 | #E5D9C9 | #00CFFF |
| WADA-05 | Traditionelle Eleganz | 245 | #A62C37 | #819238 | #12354E | #34454C | #DCD4B6 | #FF2348 |
| WADA-06 | Koralle und Seide | 246 | #F8B6BA | #A84222 | #F5ECC2 | #FDC57E | #794E48 | #FF6500 |
| WADA-07 | Modernistische Farbkunst | 247 | #BB7125 | #FFDD00 | #00978D | #1C4286 | #E9E0CC | #00FFE0 |
| WADA-08 | Pudrige Avantgarde | 248 | #F37F94 | #BC892B | #B5B1D8 | #704357 | #E9DDE3 | #FF3DA5 |
| WADA-09 | Historische Materialwelt | 249 | #793327 | #C2AE93 | #D6B43E | #547076 | #303F42 | #FFCA00 |
| WADA-10 | Japanischer Sommer | 250 | #CAB356 | #F15A30 | #00B49B | #BCE4E5 | #254D59 | #FF4D00 |
| WADA-11 | Lackkunst und Gold | 251 | #A72144 | #FFF200 | #1A7444 | #34454C | #E7D7B5 | #FF0055 |
| WADA-12 | Seidenstraße | 252 | #DA525D | #BB7125 | #C19F2C | #099197 | #F3DFCA | #00FFE5 |
| WADA-13 | Kaiserlicher Garten | 253 | #F8ED43 | #F68C50 | #501345 | #34454C | #D5B8AC | #FFB000 |
| WADA-14 | Blüten und Bambus | 254 | #F8B6BA | #F5ECC2 | #837E31 | #CA92A8 | #565D39 | #DFFF00 |
| WADA-15 | Messing und Porzellan | 255 | #BB7125 | #CAB356 | #78CDD0 | #111314 | #E5DBBD | #00EFFF |
| WADA-16 | Urbaner Expressionismus | 256 | #EEA78C | #F37420 | #009465 | #111314 | #F3E2CF | #FF5500 |
| WADA-17 | Japanischer Pop | 257 | #E31F26 | #FCB315 | #006EB8 | #A36AA5 | #F1E3D0 | #FFEA00 |
| WADA-18 | Herbst am Wasser | 258 | #802626 | #EEB480 | #837E31 | #007190 | #D7C6A7 | #00BFFF |
| WADA-19 | Zitrone und Indigo | 259 | #F8ED43 | #099197 | #005B8D | #A1A39A | #E3E8D8 | #EFFF00 |
| WADA-20 | Blüten am Meer | 260 | #D46D7A | #EEA78C | #B4CDC2 | #00B49B | #385D56 | #FF397F |
| WADA-21 | Karmesin und Nebel | 261 | #A72144 | #FFEFAE | #78CDD0 | #A1A39A | #374A50 | #FF005D |
| WADA-22 | Japanischer Landgarten | 262 | #DA525D | #EBD3A2 | #B09F36 | #437742 | #69483B | #CFFF00 |
| WADA-23 | Keramik und Patina | 263 | #AE5224 | #EEB480 | #B5DECC | #34454C | #C8B6A3 | #00FFC6 |
| WADA-24 | Korallenriff | 264 | #F8B6BA | #DD4027 | #6D7E77 | #0093A5 | #F4E2D6 | #FF4930 |
| WADA-25 | Rosen und Tusche | 265 | #D46D7A | #FFDD00 | #A6A159 | #1E0E3F | #E7C7BE | #FFE600 |
| WADA-26 | Botanische Grafik | 266 | #E31F26 | #EBD3A2 | #8FA071 | #00978D | #244B42 | #FF3020 |
| WADA-27 | Sommer am Pazifik | 267 | #FDBF68 | #F99D1B | #00978D | #006EB8 | #F7E8C6 | #00DFFF |
| WADA-28 | Mineralische Stille | 268 | #B59392 | #BB7125 | #253122 | #BCE4E5 | #D6C8AE | #FF9900 |
| WADA-29 | Violette Abendglut | 269 | #BB7125 | #802626 | #A36AA5 | #111314 | #D6B6CE | #D900FF |
| WADA-30 | Blüten im Olivenhain | 270 | #DA525D | #F5ECC2 | #6B7140 | #437742 | #B9C39D | #FF3963 |
| WADA-31 | Smaragd und Magenta | 271 | #B71F57 | #96D1AA | #099197 | #112F2C | #E3D4BC | #FF007F |
| WADA-32 | Frühlingslicht | 272 | #FFEFAE | #F37420 | #B5DECC | #97ACC8 | #4D697B | #FF7700 |
| WADA-33 | Seidene Dämmerung | Wada-inspiriert | #B59392 | #F8B6BA | #59256A | #547076 | #EADDD2 | #FF42BD |
| WADA-34 | Tintenblau und Mandarine | Wada-inspiriert | #F99D1B | #12354E | #F48067 | #051230 | #D8E2DF | #FF8500 |
| WADA-35 | Wilder Bambus | Wada-inspiriert | #437742 | #B4CDC2 | #F37420 | #253122 | #E5D5AE | #BFFF00 |
| WADA-36 | Kostbare Pigmente | Wada-inspiriert | #B71F57 | #C5A56E | #1C4286 | #96D1AA | #F0E3CF | #FF008C |
| WADA-37 | Mond über Kyoto | Wada-inspiriert | #FFEFAE | #97ACC8 | #704357 | #34454C | #D6C6DA | #9460FF |
| WADA-38 | Japanische Druckgrafik | Wada-inspiriert | #DD4027 | #B5DECC | #006EB8 | #111314 | #EBD3A2 | #FF4500 |
| WADA-39 | Tropischer Seidenschirm | Wada-inspiriert | #F37F94 | #F8ED43 | #00B49B | #59256A | #F5E9D9 | #00FFB0 |
| WADA-40 | Mitternacht und Gold | Wada-inspiriert | #D6B43E | #051230 | #A36AA5 | #00978D | #E7D8B5 | #FFD000 |

## Beispiel: CSS-Tokens für WADA-01

```css
:root {
  --palette-1: #DD4027;
  --palette-2: #FFEFAE;
  --palette-3: #C5A56E;
  --palette-4: #547076;
  --palette-5: #293D43;
  --palette-signal: #FF4200;
  --color-background: var(--palette-2);
  --color-text: var(--palette-5);
  --color-accent: var(--palette-signal);
}
```

Das Beispiel zeigt die technische Struktur; die semantischen Rollen sind je nach Projekt und geprüftem Kontrast anzupassen.

## Einbindung

Die Datei im Projekt ablegen und bei Bedarf in `CLAUDE.md` mit `@COLOR_PALETTES_WADA_EXTENDED.md` referenzieren. Bei paralleler Nutzung der anderen Farbbibliothek die gewünschte Bibliothek ausdrücklich auswählen oder Claude Code eine begründete Auswahl treffen lassen.
