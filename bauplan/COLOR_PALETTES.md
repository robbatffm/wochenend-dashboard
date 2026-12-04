# COLOR_PALETTES – Farbbibliothek für Webseiten

Version 1.0 · 40 Farbwelten · 240 Farbwerte · sRGB / HEX

## Verbindliche Arbeitsanweisung für Claude Code

Diese Datei ist die Referenz für die Farbgestaltung von Webseiten, sofern der Nutzer keine abweichenden Vorgaben macht.

1. Wähle anhand von Thema, Zielgruppe, gewünschter Stimmung und Farbtemperatur genau eine passende Farbwelt aus der Tabelle. Ist eine ID oder ein Name vorgegeben, verwende diese Farbwelt.
2. Verwende die sechs HEX-Werte der gewählten Zeile als zusammengehöriges Set. Übernimm sie exakt. Erfinde keine zusätzlichen Gestaltungsfarben und mische keine Farbwelten ohne ausdrückliche Zustimmung.
3. Die Farben 1–5 sind harmonische Grundfarben. Ihre Reihenfolge legt keine festen UI-Rollen fest. Ordne sie projektbezogen Hintergründen, Texten, Überschriften, Karten, Buttons, Rahmen und Akzenten zu.
4. Farbe 6 ist die hoch gesättigte Signalfarbe derselben Farbtemperatur. Prüfe sie bevorzugt als Hintergrund für Hero-Bereiche oder andere markante Flächen; alternativ als Akzent oder CTA. Sie muss nicht auf jeder Fläche eingesetzt werden.
5. Definiere die sechs Originalwerte zentral als CSS Custom Properties und leite semantische Design-Tokens daraus ab. Verwende dieselben Tokens konsistent über alle Seiten und Komponenten.
6. Prüfe Text- und UI-Kontraste nach WCAG 2.2 AA (normaler Text mindestens 4,5:1; großer Text und relevante nichttextliche UI-Kontraste mindestens 3:1). Wähle zunächst geeignete Kombinationen innerhalb des Sets. Falls dies nicht genügt, weise auf den Konflikt hin und bitte um Freigabe zusätzlicher neutraler Funktionsfarben oder einer anderen Palette. Barrierefreiheit nicht zugunsten der Farbpalette opfern.
7. Dokumentiere die gewählte ID, den Namen und die Zuordnung der sechs Farben zu den semantischen Rollen. Behalte die Palette bei späteren Änderungen bei, sofern kein Wechsel gewünscht ist.

## Farbwelten

Jede Zeile ist ein vollständiges Set. Die ID ist stabil und eindeutig. Die Temperatur bezeichnet die visuelle Wirkung des Sets; sie ist keine mathematische Messgröße. Die Signalfarben sind für die Bildschirmdarstellung gedacht.

| ID | Farbwelt | Temperatur | Farbe 1 | Farbe 2 | Farbe 3 | Farbe 4 | Farbe 5 | Signalfarbe 6 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Mediterrane Erdtöne | warm | `#E8C9A0` | `#D9A441` | `#C97854` | `#A64B32` | `#783E2C` | `#FF5900` |
| 02 | Goldener Herbst | warm | `#F3D69B` | `#D5A021` | `#C76B29` | `#9E3D28` | `#70482D` | `#FFB800` |
| 03 | Warme Naturtöne | warm | `#F4E5CE` | `#D8BC94` | `#B69B65` | `#8D8B46` | `#76533B` | `#E5FF00` |
| 04 | Sonnenuntergang | warm | `#FFD18A` | `#FFA45B` | `#F47759` | `#D94A42` | `#A62F43` | `#FF3800` |
| 05 | Wüstenlandschaft | warm | `#F2DFC4` | `#DDB892` | `#C28D65` | `#AB6548` | `#81513D` | `#FF7900` |
| 06 | Warme Pastelltöne | warm | `#FFF0B5` | `#FFD5A8` | `#F6B9A5` | `#E8A6A1` | `#D9D5A2` | `#FFF000` |
| 07 | Orientalische Gewürze | warm | `#E6B83E` | `#D58B28` | `#B95B35` | `#963D30` | `#6D402B` | `#FF2500` |
| 08 | Warmer Landhausstil | warm | `#F7EBD7` | `#D9C6A0` | `#C58E79` | `#A4A16C` | `#87664C` | `#CCFF00` |
| 09 | Tropische Wärme | warm | `#FFE052` | `#FFAD32` | `#F86B45` | `#DC4545` | `#A4B83F` | `#FF4500` |
| 10 | Elegante warme Farbwelt | warm | `#F1E0C6` | `#C6A16B` | `#A87953` | `#86473A` | `#542C25` | `#FF9D00` |
| 11 | Nordische Landschaft | kühl | `#E1EBEF` | `#B1CAD6` | `#7D9EAD` | `#527486` | `#344D60` | `#00C8FF` |
| 12 | Eisige Pastelltöne | kühl | `#DDF4F5` | `#C1E5DA` | `#BCD9F2` | `#D1D0EE` | `#E2CDEB` | `#00FFF0` |
| 13 | Ozeanische Farbwelt | kühl | `#A5E0E2` | `#4BBBC3` | `#268DAB` | `#25658C` | `#173D64` | `#0066FF` |
| 14 | Kühler Wald | kühl | `#D2E5DF` | `#91BFB0` | `#528F83` | `#30695F` | `#21483F` | `#00FF9D` |
| 15 | Lavendel und Nebel | kühl | `#E9E5F4` | `#C4C9E3` | `#A29BC9` | `#7878AA` | `#55547D` | `#A600FF` |
| 16 | Arktische Farbwelt | kühl | `#EFF7FA` | `#C4DCE9` | `#8ABDD6` | `#5293BC` | `#37668F` | `#00E5FF` |
| 17 | Kühle Juwelentöne | kühl | `#149E92` | `#087F9C` | `#2454A4` | `#5943A6` | `#843C92` | `#7300FF` |
| 18 | Kühle pudrige Farben | kühl | `#E3D2E4` | `#B6B4D1` | `#9CBACB` | `#8DB9B1` | `#A2B1B8` | `#F000FF` |
| 19 | Urbane kühle Farbwelt | kühl | `#DCE2E7` | `#A8B5C4` | `#768A9E` | `#505D77` | `#303C4C` | `#0044FF` |
| 20 | Mystische Nachtfarben | kühl | `#629DAD` | `#376D83` | `#344D80` | `#423568` | `#272D45` | `#5500FF` |
| 21 | Aprikose und Koralle | warm | `#F9D8B9` | `#E6AD89` | `#CF897B` | `#B65F50` | `#88443B` | `#FF542E` |
| 22 | Toskanischer Sommer | warm | `#F2E6B8` | `#C9B775` | `#A7A05E` | `#B98A55` | `#9B5940` | `#FFD500` |
| 23 | Retro der Siebziger | warm | `#E5C47A` | `#C99B42` | `#9B9145` | `#B46A3C` | `#814A32` | `#FF8C00` |
| 24 | Puder und Kupfer | warm | `#F3DED2` | `#D9B6A5` | `#C49580` | `#A96F53` | `#794C3A` | `#FF6400` |
| 25 | Warme Mineralien | warm | `#DDD2BD` | `#BBAA8F` | `#A28C73` | `#89705E` | `#655044` | `#FFAA00` |
| 26 | Safran und Chili | warm | `#F4D47C` | `#DCA34C` | `#BD7535` | `#A4492B` | `#732D22` | `#FF1700` |
| 27 | Zitronengarten | warm | `#F5EDBC` | `#DAD78E` | `#B7BE6C` | `#929D50` | `#6C7938` | `#DFFF00` |
| 28 | Warme Rosenwelt | warm | `#F6D6C9` | `#E5A99A` | `#CD8075` | `#AF5149` | `#78372F` | `#FF334D` |
| 29 | Karamell und Kakao | warm | `#F3E2C9` | `#D8B58A` | `#B58C61` | `#916345` | `#56372A` | `#FFC000` |
| 30 | Rauchiger Herbstwald | warm | `#D5C9A4` | `#A6A06C` | `#9A8152` | `#916346` | `#694638` | `#BFFF00` |
| 31 | Digitaler Frost | kühl | `#E6F3F8` | `#BDD9E8` | `#8EB5CE` | `#597F9F` | `#304D72` | `#00B4FF` |
| 32 | Pfauenfedern | kühl | `#9CCBC2` | `#62ADA8` | `#3A888D` | `#28647C` | `#254665` | `#00FFDC` |
| 33 | Kühle Beerenwelt | kühl | `#EBD3E7` | `#CCA4CE` | `#A878B0` | `#80538E` | `#513663` | `#E000FF` |
| 34 | Skandinavische Kreidetöne | kühl | `#E6ECE8` | `#C0D4CE` | `#A3B7C7` | `#9DA4C2` | `#B2A5C3` | `#00FFCC` |
| 35 | Elektrische Dämmerung | kühl | `#B5BDE0` | `#838FC4` | `#6864A5` | `#51467F` | `#342D5C` | `#8033FF` |
| 36 | Jade und Smaragd | kühl | `#C5E5D8` | `#8AC9B4` | `#58A68F` | `#347D70` | `#1C5149` | `#00FF80` |
| 37 | Kühles Industriedesign | kühl | `#CFD9DE` | `#A0B1BD` | `#748A9B` | `#4D6378` | `#283D50` | `#0080FF` |
| 38 | Orchideen und Flieder | kühl | `#F0D8EF` | `#D4B5DE` | `#B694D2` | `#9878C1` | `#6C519E` | `#D400FF` |
| 39 | Polarlicht | kühl | `#B6DED5` | `#85C4C9` | `#6B9FC2` | `#747FB7` | `#655D9C` | `#00FFB3` |
| 40 | Kosmische Nacht | kühl | `#777DA6` | `#535E90` | `#414777` | `#43345F` | `#26243D` | `#6633FF` |

## Beispiel: CSS-Integration (Farbwelt 01)

```css
:root {
  --palette-1: #E8C9A0;
  --palette-2: #D9A441;
  --palette-3: #C97854;
  --palette-4: #A64B32;
  --palette-5: #783E2C;
  --palette-6: #FF5900;

  --color-surface: var(--palette-1);
  --color-text: var(--palette-5);
  --color-accent: var(--palette-4);
  --color-hero-background: var(--palette-6);
}
```

Das Beispiel zeigt nur die Token-Struktur, keine verbindliche Rollenzuordnung oder pauschale Kontrastfreigabe. Prüfe jede tatsächlich verwendete Vordergrund-Hintergrund-Kombination.

## Einbindung in Claude Code

Lege diese Datei im Projektstamm ab und ergänze die dortige `CLAUDE.md` um folgende Zeile:

```markdown
@COLOR_PALETTES.md
```

Damit wird die Farbbibliothek über die Projektanweisungen eingebunden. Alternativ verweise im Arbeitsauftrag ausdrücklich auf diese Datei. Die Tabelle bleibt die maßgebliche Quelle der Originalwerte.
