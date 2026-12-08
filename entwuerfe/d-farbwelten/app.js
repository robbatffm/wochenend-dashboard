/* Entwurf D "Farbwelten" (bauplan/LAYOUT.md). Datumslogik und sichere Links aus ../gemeinsam.js übernommen.
   Daten werden nur als Text eingesetzt (textContent), nie als HTML. */
(function () {
  "use strict";

  var F = window.Farben;
  var param = new URLSearchParams(window.location.search);

  var DATEN = {
    "11": "../../daten/wochenende_2026-12-11.js",
    "04": "../../daten/wochenende_2026-12-04.js"
  };

  // Kürzel für ?schrift= (Schriftdateien: schriften.css)
  var SCHRIFTEN = { adventor: "TeX Gyre Adventor", jost: "Jost", outfit: "Outfit", geraet: "Century Gothic des Geräts" };
  var schrift = Object.prototype.hasOwnProperty.call(SCHRIFTEN, param.get("schrift")) ? param.get("schrift") : "adventor";
  document.documentElement.dataset.schrift = schrift;

  var BEREICHE = [
    { id: "tipps", titel: "Tipps zum Wochenende", offen: true },
    { id: "musik", titel: "Musik", bild: true, bildkacheln: true, filter: true,
      rubriken: ["klassik", "oper", "konzerte"] },
    { id: "buehne", titel: "Bühne", bild: true, bildkacheln: true, filter: true,
      rubriken: ["theater", "kabarett", "buehne_sonstiges"] },
    { id: "feste", titel: "Sonstige Veranstaltungen", bild: true, bildkacheln: true,
      rubriken: ["feste"] },
    { id: "ausstellungen", titel: "Gerade laufen", bild: true, liste: true,
      rubriken: ["ausstellungen"] }
  ];

  // name: Filterknopf und Rubrikzeile; zeile: abweichende Rubrikzeile; keine: für "Am Samstag ... ."
  var RUBRIKEN = {
    klassik: { name: "Klassische Musik", keine: "keine klassische Musik" },
    oper: { name: "Oper", keine: "keine Oper" },
    konzerte: { name: "Sonstige Konzerte", keine: "keine sonstigen Konzerte" },
    theater: { name: "Theater", keine: "kein Theater" },
    kabarett: { name: "Kabarett und Comedy", keine: "kein Kabarett und keine Comedy" },
    buehne_sonstiges: { name: "Sonstiges", zeile: "Bühne · Sonstiges", keine: "nichts Sonstiges von der Bühne" },
    feste: { name: "Feste, Märkte, Kulinarik", keine: "keine Feste oder Märkte" },
    ausstellungen: { name: "Ausstellungen", keine: "keine Ausstellungen" }
  };

  var TAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  var TAGE_LANG = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  var FEHLERTEXT = { nicht_erreichbar: "war nicht erreichbar", unvollstaendig: "war nur teilweise lesbar", ausgelassen: "wurde ausgelassen" };

  /* ---------- Hilfen ---------- */

  function datum(s) { var t = s.slice(0, 10).split("-"); return new Date(Date.UTC(+t[0], t[1] - 1, +t[2])); }
  function plusTage(s, n) { var d = datum(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function wt(s) { return TAGE[datum(s).getUTCDay()]; }
  function wtLang(s) { return TAGE_LANG[datum(s).getUTCDay()]; }
  function kurz(s) { return s.slice(8, 10) + "." + s.slice(5, 7) + "."; }
  function lang(s) { return kurz(s) + s.slice(0, 4); }
  function tagUndDatum(s) { return wt(s) + " " + kurz(s); }
  function anzahlText(n) { return n + (n === 1 ? " Eintrag" : " Einträge"); }

  function el(name, klasse, text) {
    var e = document.createElement(name);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  function linkElement(url, text, klasse) {
    if (!/^https?:\/\//i.test(url || "")) return el("span", klasse, text);
    var a = el("a", klasse, text);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function knopf(text, klasse) {
    var k = el("button", klasse, text);
    k.type = "button";
    return k;
  }

  function titelZeitraum(we) {
    var v = datum(we.von), b = datum(we.bis);
    var start = v.getUTCDate() + "." + (v.getUTCMonth() !== b.getUTCMonth() ? " " + MONATE[v.getUTCMonth()] : "");
    return "Fr " + start + " – So " + b.getUTCDate() + ". " + MONATE[b.getUTCMonth()] + " " + b.getUTCFullYear();
  }

  function zeitraumText(z, we) {
    var von = z.von, bis = z.bis;
    if (von && bis && von >= we.von && bis <= we.bis) {
      return von === bis ? tagUndDatum(von) : wt(von) + "–" + wt(bis) + " " + kurz(von) + "–" + kurz(bis);
    }
    if (bis) return bis <= we.bis ? "läuft bis " + tagUndDatum(bis) : "läuft bis " + lang(bis);
    if (von) return von > we.von ? "ab " + tagUndDatum(von) : "läuft seit " + lang(von);
    return "läuft";
  }

  function passt(e, tag) {
    if (!tag) return true;
    if (e.termine) return e.termine.some(function (t) { return t.datum === tag; });
    var z = e.zeitraum;
    return (!z.von || z.von <= tag) && (!z.bis || z.bis >= tag);
  }

  function sortierSchluessel(e, tag, we) {
    if (e.termine) {
      return e.termine.filter(function (t) { return !tag || t.datum === tag; })
        .map(function (t) { return t.datum + " " + (t.uhrzeit || "99:99"); }).sort()[0] || "9";
    }
    var start = tag || (e.zeitraum.von && e.zeitraum.von > we.von ? e.zeitraum.von : we.von);
    return start + " 99:99";
  }

  function chronologisch(liste, tag, we) {
    return liste.slice().sort(function (a, b) {
      return sortierSchluessel(a.daten, tag, we).localeCompare(sortierSchluessel(b.daten, tag, we)) || a.nr - b.nr;
    });
  }

  var HOECHSTENS_TIPPS = 4;

  /* Sicherung für Daten mit mehr als 4 Tipps (ältere Testdaten haben 5): Es fällt eine doppelt
     vertretene Rubrik weg, und zwar am am stärksten besetzten Tag, bei Gleichstand der spätere Eintrag. */
  function tippsAuswahl(tipps, we) {
    var rest = tipps.slice();
    function zeitpunkt(e) { return sortierSchluessel(e, null, we); }
    function anzahl(wert, von) { return rest.filter(function (e) { return von(e) === wert; }).length; }
    function rubrik(e) { return e.rubrik; }
    function tag(e) { return zeitpunkt(e).slice(0, 10); }
    while (rest.length > HOECHSTENS_TIPPS) {
      var doppelt = rest.filter(function (e) { return anzahl(rubrik(e), rubrik) > 1; });
      var weg = (doppelt.length ? doppelt : rest.slice()).sort(function (a, b) {
        return anzahl(tag(b), tag) - anzahl(tag(a), tag) || zeitpunkt(b).localeCompare(zeitpunkt(a));
      })[0];
      console.log("Mehr als " + HOECHSTENS_TIPPS + " Tipps in den Daten, nicht oben gezeigt: " + weg.titel);
      rest.splice(rest.indexOf(weg), 1);
    }
    return rest;
  }

  /* ---------- Farben ---------- */

  var pruefliste = [];

  function faerben(element, flaeche, welt, ort) {
    var s = F.schrift(flaeche, welt);
    element.style.setProperty("--flaeche", s.flaeche);
    element.style.setProperty("--schrift", s.klein);
    element.style.setProperty("--gross", s.gross);
    pruefliste.push({ ort: ort, welt: welt.id, flaeche: flaeche, schrift: s });
  }

  function pruefausgabe() {
    var gesehen = {}, zeilen = [], schwach = 0;
    pruefliste.forEach(function (p) {
      var s = p.schrift;
      if (s.kontrastKlein < 4.5 || s.kontrastGross < 3) schwach++;
      var schluessel = p.welt + p.flaeche;
      if (gesehen[schluessel] || !(s.neutralKlein || s.neutralGross)) return;
      gesehen[schluessel] = true;
      zeilen.push({
        Welt: p.welt, "Fläche": p.flaeche, "erstmals bei": p.ort,
        "klein": s.klein + (s.neutralKlein ? " (neutral)" : ""), "Kontrast klein": +s.kontrastKlein.toFixed(2),
        "groß": s.gross + (s.neutralGross ? " (neutral)" : ""), "Kontrast groß": +s.kontrastGross.toFixed(2)
      });
    });
    console.log("Kontrastprüfung: " + pruefliste.length + " Flächen, unter AA: " + schwach +
      ", verschiedene Flächen mit neutraler Ausnahme: " + zeilen.length);
    if (zeilen.length) console.table(zeilen);
    window.WOCHEND_PRUEFUNG = { flaechen: pruefliste.length, unterAA: schwach, neutral: zeilen };
  }

  /* ---------- Veranstaltungen ---------- */

  function terminZeilen(e, we) {
    var zeit = el("p", "zeit");
    var termine = [];
    if (e.termine) {
      e.termine.slice().sort(function (a, b) { return (a.datum + a.uhrzeit).localeCompare(b.datum + b.uhrzeit); })
        .forEach(function (t) {
          var s = el("span", "termin", tagUndDatum(t.datum) + (t.uhrzeit ? " · " + t.uhrzeit : ""));
          zeit.appendChild(s);
          termine.push({ element: s, datum: t.datum });
        });
    } else {
      zeit.appendChild(el("span", "termin", zeitraumText(e.zeitraum, we)));
    }
    return { element: zeit, termine: termine };
  }

  function linkZeile(e, beschriftung) {
    var meta = el("div", "meta");
    var mehr = linkElement(e.link, beschriftung, "mehr");
    mehr.setAttribute("aria-label", beschriftung + ": " + e.titel);
    meta.appendChild(mehr);
    var quellen = el("p", "quellen", e.quellen.length > 1 ? "Quellen: " : "Quelle: ");
    e.quellen.forEach(function (q, i) {
      if (i) quellen.appendChild(document.createTextNode(", "));
      quellen.appendChild(linkElement(q.link, q.name));
    });
    meta.appendChild(quellen);
    return meta;
  }

  function veranstaltung(e, nr, we) {
    var li = el("li", "kachel");
    var zeile = RUBRIKEN[e.rubrik] ? (RUBRIKEN[e.rubrik].zeile || RUBRIKEN[e.rubrik].name) : e.rubrik;
    var rubrik = el("p", "rubrik", zeile);
    li.appendChild(rubrik);
    var zeit = terminZeilen(e, we);
    li.appendChild(zeit.element);
    li.appendChild(el("h3", "titel", e.titel));
    li.appendChild(el("p", "ort", e.ort));
    if (e.beschreibung) li.appendChild(el("p", "text", e.beschreibung));
    li.appendChild(linkZeile(e, "Zum Termin"));
    return { li: li, daten: e, nr: nr, termine: zeit.termine, rubrik: rubrik };
  }

  function ausstellung(e, nr, we) {
    var li = el("li", "zeile");
    var zeit = terminZeilen(e, we);
    li.appendChild(zeit.element);
    var mitte = el("div", "zeile-inhalt");
    mitte.appendChild(el("h3", "titel", e.titel));
    mitte.appendChild(el("p", "ort", e.ort));
    if (e.beschreibung) mitte.appendChild(el("p", "text", e.beschreibung));
    li.appendChild(mitte);
    li.appendChild(linkZeile(e, "Zur Ausstellung"));
    return { li: li, daten: e, nr: nr, termine: zeit.termine };
  }

  /* ---------- Bilder ---------- */

  /* Etwa jede fünfte Kachel ist ein Bild: je 4 Veranstaltungen eine, zufällig innerhalb des
     Viererblocks; mindestens eine, sobald es eine Veranstaltung gibt. Jede hängt an der
     Veranstaltung davor. */
  function bildkachelnVerteilen(bereich, startwert) {
    var z = F.zufall(startwert + ":plaetze:" + bereich.id);
    var folge = chronologisch(bereich.eintraege, null, bereich.we);
    var gewaehlt = [];
    for (var i = 0; i < folge.length; i += 4) {
      var block = folge.slice(i, i + 4);
      // Restblock nur anteilig berücksichtigen
      if (block.length < 4 && gewaehlt.length && z() >= block.length / 4) continue;
      gewaehlt.push(block[Math.floor(z() * block.length)]);
    }
    var stellen = F.mischen(bereich.bild.stellen, z);
    if (!stellen.length) return;
    gewaehlt.forEach(function (x, i) {
      var li = el("li", "bildkachel");
      li.setAttribute("aria-hidden", "true");
      x.bildkachel = { li: li, stelle: stellen[i % stellen.length], vergroesserung: 2 + z() * 0.8 };
    });
  }

  var WEIHNACHTSMONATE = [11, 12, 1];

  /* Ein Bild je Bereich und Woche, nach Abhakliste. Weihnachtsmarktbilder nur November bis Januar
     (Monat des gezeigten Wochenendes). */
  function bildDerWoche(bereich, woche, monat) {
    var erlaubt = window.WOCHEND_BILDER[bereich].filter(function (b) {
      return !b.weihnachten || WEIHNACHTSMONATE.indexOf(monat) >= 0;
    });
    return F.abhakliste(erlaubt, 1, woche, "bild:" + bereich)[0];
  }

  /* Ausschnitt: Bildstelle in die Kachelmitte, aber nie über den Bildrand hinaus. */
  function ausschnitt(k, bild) {
    var b = k.li.clientWidth, h = k.li.clientHeight;
    if (!b || !h || !bild.naturalWidth) return;
    var faktor = Math.max(b / bild.naturalWidth, h / bild.naturalHeight) * k.vergroesserung;
    var bb = bild.naturalWidth * faktor, bh = bild.naturalHeight * faktor;
    var x = Math.min(0, Math.max(b - bb, b / 2 - bb * k.stelle[0] / 100));
    var y = Math.min(0, Math.max(h - bh, h / 2 - bh * k.stelle[1] / 100));
    k.li.style.backgroundSize = bb + "px " + bh + "px";
    k.li.style.backgroundPosition = x + "px " + y + "px";
  }

  function trennbild(bereich) {
    var rahmen = el("div", "trennbild");
    var fest = el("div", "trennbild-fest");
    var img = el("img");
    img.alt = "";
    img.style.objectPosition = bereich.bild.mitte[0] + "% " + bereich.bild.mitte[1] + "%";
    fest.appendChild(img);
    rahmen.appendChild(fest);
    var ki = el("span", "ki", "AI");
    ki.setAttribute("role", "img");
    ki.setAttribute("aria-label", "KI-generiertes Bild");
    ki.title = "KI-generiertes Bild";
    rahmen.appendChild(ki);

    var kacheln = bereich.eintraege.map(function (x) { return x.bildkachel; }).filter(Boolean);
    var beobachter = new ResizeObserver(function (treffer) {
      treffer.forEach(function (t) { ausschnitt(t.target.kachel, img); });
    });
    img.addEventListener("load", function () {
      kacheln.forEach(function (k) {
        k.li.kachel = k;
        k.li.style.backgroundImage = "url(\"" + img.src + "\")";
        beobachter.observe(k.li);
      });
    });
    // Ohne Bild weder Trennbild noch leere Bildkacheln
    img.addEventListener("error", function () {
      rahmen.remove();
      var liste = kacheln.length ? kacheln[0].li.parentNode : null;
      kacheln.forEach(function (k) { k.li.remove(); });
      if (liste) anzahlMerken(liste);
      bereich.eintraege.forEach(function (x) { delete x.bildkachel; });
    });
    img.src = bereich.bild.datei;
    return rahmen;
  }

  /* ---------- Bereiche ---------- */

  function bereichBauen(b, we) {
    var section = el("section", "bereich");
    section.id = b.id;
    var kopf = el("div", "bereich-kopf mitte");
    var h2 = el("h2");
    var auf = knopf(null, "auf");
    auf.id = "titel-" + b.id;
    auf.appendChild(el("span", null, b.titel));
    var zeichen = el("span", "zeichen");
    zeichen.setAttribute("aria-hidden", "true");
    auf.appendChild(zeichen);
    h2.appendChild(auf);
    kopf.appendChild(h2);
    section.setAttribute("aria-labelledby", auf.id);

    var inhalt = el("div", "bereich-inhalt mitte");
    inhalt.id = "inhalt-" + b.id;
    auf.setAttribute("aria-controls", inhalt.id);

    // Zeile unter dem Titel: Dreieck zum Auf- und Zuklappen, daneben Filter oder Untertitel
    var gruppe = el("div", "knoepfe");
    var dreieck = knopf(null, "dreieck");
    dreieck.setAttribute("aria-controls", inhalt.id);
    var spitze = el("span");
    spitze.setAttribute("aria-hidden", "true");
    dreieck.appendChild(spitze);
    gruppe.appendChild(dreieck);

    b.knoepfe = [];
    if (b.filter) {
      gruppe.setAttribute("role", "group");
      gruppe.setAttribute("aria-label", b.titel + " filtern");
      [null].concat(b.rubriken).forEach(function (id) {
        var k = knopf();
        gruppe.appendChild(k);
        b.knoepfe.push({ element: k, id: id });
      });
    } else if (b.rubriken) {
      b.untertitel = el("p", "untertitel");
      gruppe.appendChild(b.untertitel);
    }
    kopf.appendChild(gruppe);
    section.appendChild(kopf);

    var rahmen = el("div", "rahmen");
    b.ul = el("ul", b.liste ? "liste" : b.id === "tipps" ? "raster tipps" : "raster");
    rahmen.appendChild(b.ul);
    inhalt.appendChild(rahmen);
    b.leer = el("p", "leer");
    inhalt.appendChild(b.leer);
    section.appendChild(inhalt);

    b.section = section;
    b.auf = auf;
    b.dreieck = dreieck;
    b.zeichen = zeichen;
    b.inhalt = inhalt;
    b.we = we;
    return section;
  }

  function klappen(b, offen) {
    b.offen = offen;
    b.auf.setAttribute("aria-expanded", offen ? "true" : "false");
    b.dreieck.setAttribute("aria-expanded", offen ? "true" : "false");
    b.dreieck.title = b.titel + (offen ? " zuklappen" : " aufklappen");
    b.dreieck.setAttribute("aria-label", b.dreieck.title);
    b.zeichen.textContent = offen ? "−" : "+";
    b.inhalt.hidden = !offen;
  }

  /* Zahl der sichtbaren Kacheln (samt Bildkacheln) fuer stil.css: weniger als eine Reihe steht mittig. */
  function anzahlMerken(ul) {
    var n = Array.prototype.filter.call(ul.children, function (li) { return !li.hidden; }).length;
    ul.setAttribute("data-anzahl", n);
  }

  function mitAuszug(we, id, text) { return text + ((we.auszug || []).indexOf(id) >= 0 ? " · Auszug" : ""); }

  function leerText(b, tag) {
    var offen = b.we.offene_rubriken || [];
    var id = b.unter || (b.rubriken && b.rubriken.length === 1 ? b.rubriken[0] : null);
    if (id && offen.indexOf(id) >= 0) return "Noch nicht bearbeitet.";
    var was = id ? RUBRIKEN[id].keine : b.id === "tipps" ? "keine Tipps" : "nichts im Bereich " + b.titel;
    return tag ? "Am " + wtLang(tag) + " " + was + "." : "Aus den festgelegten Quellen: " + was + ".";
  }

  /* Tagesfilter und Unterfilter anwenden, Zahlen neu schreiben. Gibt die Trefferzahl zurück. */
  function zeigen(b, tag) {
    var passende = b.eintraege.filter(function (x) { return passt(x.daten, tag); });
    var sichtbare = 0;
    // Ausstellungen behalten die Reihenfolge der Datei (nach Enddatum)
    var folge = b.liste ? b.eintraege : chronologisch(b.eintraege, tag, b.we);
    folge.forEach(function (x) {
      var da = passt(x.daten, tag) && (!b.unter || x.daten.rubrik === b.unter);
      x.li.hidden = !da;
      x.termine.forEach(function (t) { t.element.hidden = !!tag && t.datum !== tag; });
      if (x.rubrik) x.rubrik.hidden = b.id !== "tipps" && (!b.filter || !!b.unter);
      b.ul.appendChild(x.li);
      if (x.bildkachel) {
        x.bildkachel.li.hidden = !da;
        b.ul.appendChild(x.bildkachel.li);
      }
      if (da) sichtbare++;
    });

    b.knoepfe.forEach(function (k) {
      var n = passende.filter(function (x) { return !k.id || x.daten.rubrik === k.id; }).length;
      var text = (k.id ? RUBRIKEN[k.id].name : "Alle") + " (" + n + ")";
      k.element.textContent = k.id ? mitAuszug(b.we, k.id, text) : text;
      k.element.setAttribute("aria-pressed", (b.unter || null) === k.id ? "true" : "false");
    });
    if (b.untertitel) {
      var id = b.rubriken[0];
      b.untertitel.textContent = mitAuszug(b.we, id, RUBRIKEN[id].name + " (" + passende.length + ")");
    }
    if (!b.liste) anzahlMerken(b.ul);
    b.leer.hidden = sichtbare > 0;
    b.leer.textContent = sichtbare ? "" : leerText(b, tag);
    return sichtbare;
  }

  /* ---------- Aufbau ---------- */

  function zustaendeAnwenden(daten, zustaende) {
    function hat(n) { return zustaende.indexOf(n) >= 0; }
    var we = daten.wochenenden[0];
    // Erfundene Angaben, nur zum Prüfen über die Adresszeile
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
  }

  var LINIEN_WEISS = "#FFFFFF";
  var LINIEN_SCHWARZ = "#050505";
  var KNOPF_RAND = 10; // px um den Knopf, die ebenfalls mitgemessen werden

  /* Das Bild steht fest im Fenster (object-fit: cover, Mittelpunkt als object-position). Daraus folgt, welche
     Felder des Helligkeitsrasters unter dem Knopf liegen. Gewaehlt wird die Linienfarbe mit dem besseren
     Kontrast bei der mittleren Helligkeit unter dem Knopf. */
  function linienfarbe(bereich, rahmen, knopf) {
    var bild = bereich.bild, img = rahmen.querySelector("img"), fest = rahmen.querySelector(".trennbild-fest");
    if (!bild || !bild.helligkeit || !img || !img.naturalWidth) return LINIEN_WEISS;
    var feld = fest.getBoundingClientRect(), k = knopf.getBoundingClientRect();
    var iw = img.naturalWidth, ih = img.naturalHeight;
    var s = Math.max(feld.width / iw, feld.height / ih);
    var ox = feld.left + (feld.width - iw * s) * bild.mitte[0] / 100;
    var oy = feld.top + (feld.height - ih * s) * bild.mitte[1] / 100;
    var h = bild.helligkeit, zeichen = "0123456789abcdefghijklmnopqrstuvwxyz";
    // Mittlere Leuchtdichte unter dem Knopf (samt Rand), jedes Feld nach seiner Überdeckung gewichtet
    var bx0 = (k.left - KNOPF_RAND - ox) / s, bx1 = (k.right + KNOPF_RAND - ox) / s;
    var by0 = (k.top - KNOPF_RAND - oy) / s, by1 = (k.bottom + KNOPF_RAND - oy) / s;
    var fw = iw / h.spalten, fh = ih / h.zeilen, summe = 0, gewicht = 0;
    for (var r = 0; r < h.zeilen; r++) {
      var dy = Math.min(by1, (r + 1) * fh) - Math.max(by0, r * fh);
      if (dy <= 0) continue;
      for (var c = 0; c < h.spalten; c++) {
        var dx = Math.min(bx1, (c + 1) * fw) - Math.max(bx0, c * fw);
        if (dx <= 0) continue;
        summe += dx * dy * Math.pow(zeichen.indexOf(h.werte.charAt(r * h.spalten + c)) / 35, 2.2);
        gewicht += dx * dy;
      }
    }
    if (!gewicht) return LINIEN_WEISS; // Knopf liegt außerhalb des Bildes (sollte nicht vorkommen)
    // Gleicher Kontrast mit Weiß und Schwarz bei Y = 0,179: darunter Weiß, darüber Schwarz
    return summe / gewicht < 0.179 ? LINIEN_WEISS : LINIEN_SCHWARZ;
  }

  /* Knopf unten rechts, sobald der Anfang von Musik (Titel mit Filtern) oben aus dem Fenster ist.
     Er trägt die Farben des Bereichs, über dem er gerade schwebt; ein Bild gehört zum Bereich danach. */
  function nachObenEinrichten(bereiche) {
    var knopf = document.getElementById("nachoben");
    var leiste = document.getElementById("tagesfilter");
    var musikKopf = bereiche.filter(function (b) { return b.id === "musik"; })[0].section.querySelector(".bereich-kopf");
    var wartet = false;

    function aktualisieren() {
      wartet = false;
      var sichtbar = musikKopf.getBoundingClientRect().bottom <= leiste.offsetHeight;
      knopf.hidden = !sichtbar;
      if (!sichtbar) return;
      var y = window.innerHeight - 38; // Mitte des Knopfes
      var darunter = bereiche[0];
      var ueberBild = null;
      bereiche.forEach(function (b) {
        var davor = b.section.previousElementSibling;
        var hatBild = davor && davor.classList.contains("trennbild");
        var anfang = (hatBild ? davor : b.section).getBoundingClientRect().top;
        if (anfang <= y) darunter = b;
        if (hatBild && anfang <= y && davor.getBoundingClientRect().bottom > y) ueberBild = { bereich: b, rahmen: davor };
      });
      if (ueberBild) {
        // Ueber einem Schwarz-Weiss-Bild: keine Fuellung, Linien weiss oder schwarz nach der Helligkeit unter dem Knopf
        knopf.style.setProperty("--flaeche", "transparent");
        knopf.style.setProperty("--schrift", linienfarbe(ueberBild.bereich, ueberBild.rahmen, knopf));
      } else {
        knopf.style.setProperty("--flaeche", darunter.section.style.getPropertyValue("--flaeche"));
        knopf.style.setProperty("--schrift", darunter.section.style.getPropertyValue("--schrift"));
      }
    }
    function planen() { if (!wartet) { wartet = true; window.requestAnimationFrame(aktualisieren); } }

    window.addEventListener("scroll", planen, { passive: true });
    window.addEventListener("resize", planen);
    new ResizeObserver(planen).observe(document.body); // Auf- und Zuklappen verschiebt die Bereiche
    knopf.addEventListener("click", function () {
      var ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var titel = document.getElementById("zeitraum");
      titel.tabIndex = -1;
      titel.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: ruhig ? "auto" : "smooth" });
    });
    aktualisieren();
  }

  /* ?woche= zählt wie aufeinanderfolgende Wochen ab 1; ohne gültige Zahl gilt Woche 1. */
  function wochennummer(text) {
    var n = parseInt(text, 10);
    return n >= 1 ? Math.min(n, 100000) : 1;
  }

  function start(einstellung) {
    var daten = window.WOCHENEND_DATEN;
    var main = document.getElementById("inhalt");
    var meldungen = document.getElementById("meldungen");
    var zustaende = (param.get("zustand") || "").split(",");
    zustaendeAnwenden(daten, zustaende);

    var we = daten.wochenenden[0];
    var eintraege = daten.eintraege.filter(function (e) { return e.wochenende === we.id; });
    var woche = wochennummer(param.get("woche"));
    var startwert = "woche-" + woche; // für Kachelfarben, Bildkachel-Plätze und Ausschnitte
    var palette = window.WOCHEND_PALETTEN[einstellung.palette];
    var los = F.auslosen(palette, woche, startwert, BEREICHE.map(function (b) { return b.id; }),
      (param.get("welten") || "").split(","));
    var bilder = {};
    BEREICHE.forEach(function (b) { if (b.bild) bilder[b.id] = bildDerWoche(b.id, woche, +we.von.slice(5, 7)); });
    function kurzname(id) { return id === "feste" ? "Sonstige" : id === "buehne" ? "Bühne" : id.charAt(0).toUpperCase() + id.slice(1); }

    document.getElementById("testband").textContent = "Testdaten " + titelZeitraum(we) + " · Schrift " + SCHRIFTEN[schrift] + " · " + palette.datei +
      " · Woche " + woche + " · Farbwelten: " + BEREICHE.map(function (b) {
        var w = los[b.id].welt;
        return kurzname(b.id) + " " + w.id + (w.name ? " " + w.name : "");
      }).join(", ");
    document.getElementById("bildnamen").textContent = "Bilder: " + Object.keys(bilder).map(function (id) {
      return kurzname(id) + " " + bilder[id].name;
    }).join(", ");

    /* Kopf (Bereich 1) */
    var tippsLos = los.tipps;
    var kopf = document.getElementById("kopf");
    var leiste = document.getElementById("tagesfilter");
    faerben(kopf, tippsLos.hintergrund, tippsLos.welt, "Kopf");
    faerben(leiste, tippsLos.hintergrund, tippsLos.welt, "Tagesfilter");
    document.getElementById("zeitraum").textContent = titelZeitraum(we);
    document.getElementById("stand").textContent = daten.stand
      ? "Stand vom " + lang(daten.stand) + ", " + daten.stand.slice(11, 16) + " Uhr" : "Noch kein Recherche-Lauf";

    function meldung(text, wichtig) { meldungen.appendChild(el("p", "meldung" + (wichtig ? " wichtig" : ""), text)); }
    if (daten.pause && daten.pause.aktiv) {
      meldung("Der wöchentliche Lauf ist pausiert" + (daten.pause.bis ? " bis " + lang(daten.pause.bis) : "") + ". Die Einträge können veraltet sein.", true);
    }
    // Im Entwurf nur über ?zustand=alt, weil die Testwochenenden bald vorbei sind
    if (zustaende.indexOf("alt") >= 0) meldung("Nicht aktuell: Dieses Wochenende ist vorbei.", true);
    if (we.vollstaendig === false || (we.offene_rubriken || []).length) meldung("Recherche unvollständig.", true);
    (daten.hinweise || []).forEach(function (h) { meldung(h.text, true); });

    /* Bereiche */
    var bereiche = BEREICHE.map(function (vorlage) {
      var b = Object.assign({}, vorlage);
      var farben = los[b.id];
      var section = bereichBauen(b, we);
      faerben(section, farben.hintergrund, farben.welt, b.titel);

      var auswahl = b.id === "tipps"
        ? tippsAuswahl(eintraege.filter(function (e) { return e.tipp; }), we)
        : eintraege.filter(function (e) { return b.rubriken.indexOf(e.rubrik) >= 0; });
      b.eintraege = auswahl.map(function (e, nr) { return (b.liste ? ausstellung : veranstaltung)(e, nr, we); });

      // Farben einmal in der Reihenfolge bei "Alle" festlegen; beim Filtern bleiben sie
      var folge = b.liste ? b.eintraege : chronologisch(b.eintraege, null, we);
      var toene = F.farbfolge(farben.kacheln, folge.length, F.zufall(startwert + ":farben:" + b.id));
      folge.forEach(function (x, i) {
        faerben(x.li, toene[i], farben.welt, b.titel + ": " + x.daten.titel);
        if (F.kontrast(toene[i], farben.hintergrund) < 1.25) x.li.classList.add("abheben");
      });

      var bild = bilder[b.id];
      if (bild) {
        if (param.get("bilder") === "kaputt" && b.id === "musik") bild = Object.assign({}, bild, { datei: "gibt-es-nicht.webp" });
        b.bild = bild;
        if (b.bildkacheln) bildkachelnVerteilen(b, startwert);
        main.appendChild(trennbild(b));
      }
      main.appendChild(section);
      klappen(b, !!b.offen);
      return b;
    });

    /* Seitenende in den Farben des letzten Bereichs */
    var fuss = document.getElementById("fuss");
    faerben(fuss, los.ausstellungen.hintergrund, los.ausstellungen.welt, "Seitenende");
    var fehler = document.getElementById("quellenfehler");
    (we.quellen_fehler || []).forEach(function (f) {
      fehler.appendChild(el("p", null, "Quelle „" + f.name + "“ " + (FEHLERTEXT[f.grund] || "fehlt") + "."));
    });

    /* Bedienung */
    var tag = null;
    var status = document.getElementById("filter-status");

    function alles() {
      var summe = 0;
      bereiche.forEach(function (b) {
        var n = zeigen(b, tag);
        if (b.id !== "tipps") summe += n;
      });
      return summe;
    }

    function ansagen(b, n) {
      status.textContent = b.titel + (b.unter ? ", " + RUBRIKEN[b.unter].name : "") + ": " + anzahlText(n) +
        (tag ? " am " + wtLang(tag) : "");
    }

    bereiche.forEach(function (b) {
      [b.auf, b.dreieck].forEach(function (schalter) {
        schalter.addEventListener("click", function () {
          klappen(b, !b.offen);
          if (!b.offen) b.unter = null;
          zeigen(b, tag);
        });
      });
      b.knoepfe.forEach(function (k) {
        k.element.addEventListener("click", function () {
          b.unter = k.id;
          if (!b.offen) klappen(b, true);
          ansagen(b, zeigen(b, tag));
        });
      });
    });

    var tagKnoepfe = document.getElementById("tage");
    [["Alle", null], ["Fr", we.von], ["Sa", plusTage(we.von, 1)], ["So", plusTage(we.von, 2)]].forEach(function (t, i) {
      var k = knopf(t[0]);
      k.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      if (t[1]) k.setAttribute("aria-label", wtLang(t[1]) + ", " + lang(t[1]));
      k.addEventListener("click", function () {
        tagKnoepfe.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === k ? "true" : "false"); });
        tag = t[1];
        var summe = alles();
        status.textContent = anzahlText(summe) + (tag ? " am " + wtLang(tag) : "");
      });
      tagKnoepfe.appendChild(k);
    });

    alles();
    pruefausgabe();
    nachObenEinrichten(bereiche);
  }

  /* Palette und Testdaten nach Adresszeile wählen; das Datenskript wird nachgeladen (geht auch per file://). */
  var wunschPalette = param.get("palette");
  var einstellung = { palette: window.WOCHEND_PALETTEN[wunschPalette] ? wunschPalette : "wada" };

  /* Auswahlfeld im gelben Band: schreibt die Wahl in die Adresszeile und lädt neu.
     Übrige Zusätze (daten, zustand, schrift) bleiben erhalten. */
  var wahl = document.getElementById("testwahl");
  wahl.elements.palette.value = einstellung.palette;
  wahl.elements.woche.value = param.get("woche") || "";
  wahl.addEventListener("submit", function (ereignis) {
    ereignis.preventDefault();
    var neu = new URLSearchParams(window.location.search);
    neu.set("palette", wahl.elements.palette.value);
    if (wahl.elements.woche.value) neu.set("woche", wahl.elements.woche.value);
    else neu.delete("woche");
    neu.delete("welten"); // fest vorgegebene Welten würden die neue Auswahl überdecken
    window.location.search = neu.toString();
  });

  var wunschDaten = (param.get("daten") || "11").slice(-2);
  var skript = document.createElement("script");
  skript.src = DATEN[wunschDaten] || DATEN["11"];
  skript.onload = function () { start(einstellung); };
  skript.onerror = function () {
    document.getElementById("meldungen").appendChild(el("p", "meldung wichtig", "Die Testdaten konnten nicht geladen werden."));
  };
  document.body.appendChild(skript);
})();
