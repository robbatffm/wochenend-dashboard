/* Zufall mit Startwert, Auslosung der Farbwelten, Kachelfarben und Schriftkontrast
   (bauplan/LAYOUT.md Abschnitte 10 und 12). */
(function () {
  "use strict";

  // Ausnahme, wenn keine Farbe der Welt reicht. Weichere Töne (#111111/#FAFAFA)
  // verfehlen bei mittelhellen Flächen 4,5 : 1.
  var FAST_SCHWARZ = "#050505";
  var FAST_WEISS = "#FFFFFF";

  /* Gleicher Startwert -> gleiche Zahlenfolge (FNV-1a + mulberry32) */
  function zufall(startwert) {
    var h = 2166136261;
    for (var i = 0; i < startwert.length; i++) {
      h ^= startwert.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var a = h >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function waehle(liste, z) { return liste[Math.floor(z() * liste.length)]; }

  function mischen(liste, z) {
    var kopie = liste.slice();
    for (var i = kopie.length - 1; i > 0; i--) {
      var j = Math.floor(z() * (i + 1));
      var t = kopie[i]; kopie[i] = kopie[j]; kopie[j] = t;
    }
    return kopie;
  }

  function helligkeit(hex) {
    var c = [1, 3, 5].map(function (i) {
      var v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }

  function kontrast(a, b) {
    var x = helligkeit(a), y = helligkeit(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  function beste(flaeche, farben) {
    return farben.slice().sort(function (a, b) { return kontrast(flaeche, b) - kontrast(flaeche, a); })[0];
  }

  /* Schriftfarben einer Fläche: klein braucht 4,5 : 1, groß (ab 18,66 px fett) 3 : 1. */
  function schrift(flaeche, welt) {
    var andere = welt.farben.filter(function (f) { return f.toUpperCase() !== flaeche.toUpperCase(); });
    var ausWelt = beste(flaeche, andere);
    var neutral = beste(flaeche, [FAST_SCHWARZ, FAST_WEISS]);
    var klein = kontrast(flaeche, ausWelt) >= 4.5 ? ausWelt : neutral;
    var gross = kontrast(flaeche, ausWelt) >= 3 ? ausWelt : neutral;
    return {
      flaeche: flaeche, klein: klein, gross: gross,
      neutralKlein: klein !== ausWelt, neutralGross: gross !== ausWelt,
      kontrastKlein: kontrast(flaeche, klein), kontrastGross: kontrast(flaeche, gross)
    };
  }

  function kennzahl(text) { var m = /(\d+)\s*$/.exec(text); return m ? parseInt(m[1], 10) : NaN; }

  /* Abhakliste (LAYOUT.md Abschnitt 12): Woche n (ab 1) bekommt "je" Einträge. Nichts wiederholt
     sich, bis nicht mehr genug unbenutzte übrig sind; dann wird zurückgesetzt und neu gemischt.
     Ohne gespeicherte Liste: Jede Runde hat eine eigene, feste Reihenfolge. */
  function abhakliste(liste, je, woche, name) {
    var wochenJeRunde = Math.floor(liste.length / je);
    var runde = Math.floor((woche - 1) / wochenJeRunde);
    var stelle = ((woche - 1) % wochenJeRunde) * je;
    return mischen(liste, zufall(name + ":runde:" + runde)).slice(stelle, stelle + je);
  }

  /* 5 Farbwelten der Woche ziehen; "fest" (aus ?welten=) überschreibt einzelne Plätze. */
  function auslosen(palette, woche, startwert, bereiche, fest) {
    var gezogen = abhakliste(palette.welten, bereiche.length, woche, "welten:" + palette.datei);
    var gewuenscht = bereiche.map(function (_, i) {
      var wunsch = (fest[i] || "").trim();
      if (!wunsch) return null;
      return palette.welten.filter(function (w) { return w.id === wunsch || kennzahl(w.id) === kennzahl(wunsch); })[0] || null;
    });
    var rest = gezogen.filter(function (w) { return gewuenscht.indexOf(w) < 0; });
    var ergebnis = {};
    bereiche.forEach(function (name, i) {
      var welt = gewuenscht[i] || rest.shift();
      var hintergrund, kacheln;
      if (welt.farben.length === 6) {
        hintergrund = welt.farben[5];
        kacheln = welt.farben.slice(0, 5);
      } else {
        hintergrund = waehle(welt.farben, zufall(startwert + ":grund:" + name));
        kacheln = welt.farben.filter(function (f) { return f !== hintergrund; });
      }
      ergebnis[name] = { welt: welt, hintergrund: hintergrund, kacheln: kacheln };
    });
    return ergebnis;
  }

  /* Nie die Farbe der vorherigen Kachel; bei 5 Farben möglichst auch nicht die von
     3 und 4 Plätzen davor (liegt am PC meist direkt darüber). */
  function farbfolge(farben, anzahl, z) {
    var folge = [];
    for (var i = 0; i < anzahl; i++) {
      var erlaubt = farben.filter(function (f) { return f !== folge[i - 1]; });
      if (farben.length >= 5) {
        var lieber = erlaubt.filter(function (f) { return f !== folge[i - 3] && f !== folge[i - 4]; });
        if (lieber.length) erlaubt = lieber;
      }
      folge.push(waehle(erlaubt, z));
    }
    return folge;
  }

  window.Farben = {
    zufall: zufall, mischen: mischen, kontrast: kontrast, schrift: schrift,
    abhakliste: abhakliste, auslosen: auslosen, farbfolge: farbfolge
  };
})();
