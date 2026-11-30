/* NUR FÜR DIE ENTWÜRFE - kommt nicht in die Live-Version.
   Ändert die Daten ausschließlich im Browser; daten/wochenende.js bleibt unverändert.

   Zusätze in der Adresszeile:
   ?zustand=auszug,ausfall,pause,leer,unvollstaendig,alt   Zustände, die auch live vorkommen
   ?bilder=aus | ?bilder=kaputt                            Platzhalter aus / einer lädt nicht */
(function () {
  "use strict";

  var daten = window.WOCHENEND_DATEN;
  if (!daten) return;

  var parameter = new URLSearchParams(window.location.search);
  var zustaende = (parameter.get("zustand") || "").split(",");
  function hat(name) { return zustaende.indexOf(name) >= 0; }

  // 1. Alle Datumsfelder um 14 Tage verschieben (27.11. -> 11.12.); "alt" lässt sie stehen
  var VERSATZ = 14;
  function schieben(s) {
    if (!s) return s;
    var d = new Date(s.slice(0, 10) + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + VERSATZ);
    return d.toISOString().slice(0, 10) + s.slice(10);
  }

  if (!hat("alt")) {
    daten.stand = schieben(daten.stand);
    daten.wochenenden.forEach(function (w) {
      ["id", "von", "bis", "stand"].forEach(function (k) { w[k] = schieben(w[k]); });
    });
    daten.eintraege.forEach(function (e) {
      e.wochenende = schieben(e.wochenende);
      (e.termine || []).forEach(function (t) { t.datum = schieben(t.datum); });
      if (e.zeitraum) { e.zeitraum.von = schieben(e.zeitraum.von); e.zeitraum.bis = schieben(e.zeitraum.bis); }
    });
  }

  // 2. Zustände zum Prüfen (erfundene Angaben, nur bei Zusatz in der Adresszeile)
  var we = daten.wochenenden[0];
  if (hat("auszug")) we.auszug = ["theater", "kabarett"];
  if (hat("ausfall")) {
    we.quellen_fehler = [
      { id: "beispiel", name: "Beispielquelle", grund: "nicht_erreichbar" },
      { id: "beispiel2", name: "Zweite Beispielquelle", grund: "unvollstaendig" }
    ];
  }
  if (hat("pause")) daten.pause = { aktiv: true, bis: we.bis };
  if (hat("leer")) daten.eintraege = daten.eintraege.filter(function (e) { return e.rubrik !== "oper"; });
  if (hat("unvollstaendig")) {
    we.vollstaendig = false;
    we.offene_rubriken = ["konzerte"];
    daten.eintraege = daten.eintraege.filter(function (e) { return e.rubrik !== "konzerte"; });
  }

  // 3. Höchstens 5 selbst erzeugte Platzhalter. Nur an Einträgen von Quellen,
  //    deren Liste am 30.11. Bildadressen enthielt (bauplan/QUELLEN.md).
  var bilder = parameter.get("bilder");
  if (bilder !== "aus") {
    var MIT_BILD = ["volksbuehne", "komoedie", "alteoper", "jazzkeller", "proarte", "buergerstiftung"];
    var RANG = ["klassik", "theater", "kabarett", "oper", "konzerte", "buehne_sonstiges", "feste", "ausstellungen"];
    var FARBEN = [["#5b6b7a", "#9aa8b5"], ["#6e5a6f", "#b29bb3"], ["#4f6d62", "#97b5a9"], ["#7a6650", "#bba68f"], ["#4d5f80", "#93a5c6"]];

    daten.eintraege.map(function (e) {
      var q = e.quellen.filter(function (x) { return MIT_BILD.indexOf(x.id) >= 0; })[0];
      return q ? { e: e, q: q } : null;
    }).filter(Boolean).sort(function (a, b) {
      return (b.e.tipp - a.e.tipp) || (RANG.indexOf(a.e.rubrik) - RANG.indexOf(b.e.rubrik));
    }).slice(0, 5).forEach(function (x, i) {
      var f = FARBEN[i];
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">' +
        '<rect width="800" height="450" fill="' + f[0] + '"/>' +
        '<circle cx="610" cy="110" r="190" fill="' + f[1] + '" opacity=".55"/>' +
        '<path d="M0 450 L230 220 L430 450 Z" fill="' + f[1] + '" opacity=".7"/>' +
        '<g fill="#fff" font-family="sans-serif" font-weight="700" font-size="58" text-anchor="middle">' +
        '<text x="400" y="215">Platz-</text><text x="400" y="285">halter</text></g></svg>';
      x.e.bild_url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      x.e.bild_quelle = x.q.name + " (Platzhalter)";
      if (bilder === "kaputt" && i === 0) x.e.bild_url = "data:image/png;base64,kaputt";
    });
  }

  // 4. Kennzeichnung
  var band = document.createElement("p");
  band.className = "testband";
  band.textContent = hat("alt")
    ? "Testdaten vom 27.–29.11.2026. Kein aktuelles Programm."
    : "Testdaten, Daten verschoben (ursprünglich 27.–29.11.2026). Kein echtes Programm.";
  document.body.insertBefore(band, document.body.firstChild);
})();
