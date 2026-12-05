/* NUR FÜR DEN ENTWURF: ein Beispielbild je Bereich, direkt aus Bilder-Original/ (nur lokal vorhanden),
   angezeigt wird die WebP-Kopie in Originalgröße mit Stufe 82 (entschieden am 05.12.2026, erzeugt mit
   webp_testkopien.py, vorerst nicht in Git). Fehlt sie, lädt der Entwurf das Original ("datei").
   Mittelpunkt und Bildstellen in Prozent von Breite und Höhe, von Hand festgelegt am 04.12.2026.
   Später liefert die Bilderliste des Umwandlungsprogramms diese Werte (bauplan/LAYOUT.md Abschnitt 13). */
window.WOCHEND_BILDER = {
  "musik": {
    "datei": "../../Bilder-Original/Musik/Klassische-Konzerte/Musik_Klassische-Konzerte_01.png",
    "webp": "test-webp/3168-q82/Musik_Klassische-Konzerte_01.webp",
    "mitte": [47, 45],
    "stellen": [[46, 29], [55, 42], [37, 33], [25, 72], [18, 57], [53, 65], [90, 75], [80, 12]]
  },
  "buehne": {
    "datei": "../../Bilder-Original/Buehne/Theater/Buehne_Theater_01.png",
    "webp": "test-webp/3168-q82/Buehne_Theater_01.webp",
    "mitte": [52, 52],
    "stellen": [[37, 60], [53, 50], [65, 60], [53, 37], [68, 28], [29, 45], [47, 84], [75, 66]]
  },
  "feste": {
    "datei": "../../Bilder-Original/Feste/Weihnachtsmaerkte/Feste_Weihnachtsmaerkte_01.png",
    "webp": "test-webp/3168-q82/Feste_Weihnachtsmaerkte_01.webp",
    "mitte": [48, 50],
    "stellen": [[14, 62], [39, 28], [65, 42], [38, 76], [82, 46], [50, 17], [90, 20], [87, 72]]
  },
  "ausstellungen": {
    "datei": "../../Bilder-Original/Ausstellung/Ausstellung_01.png",
    "webp": "test-webp/3168-q82/Ausstellung_01.webp",
    "mitte": [50, 55],
    "stellen": []
  }
};
