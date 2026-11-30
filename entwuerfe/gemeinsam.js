/* Gemeinsame Anzeige-Logik aller Varianten (Format: bauplan/DATENFORMAT.md).
   Daten werden nur als Text eingesetzt (textContent), nie als HTML. */
(function () {
  "use strict";

  var GRUPPEN = [
    { id: "musik", name: "Musik", rubriken: [["klassik", "Klassische Musik"], ["oper", "Oper"], ["konzerte", "Sonstige Konzerte"]] },
    { id: "buehne", name: "Bühne", rubriken: [["theater", "Theater"], ["kabarett", "Kabarett und Comedy"], ["buehne_sonstiges", "Sonstiges"]] },
    { id: "sonstige", name: "Sonstige Veranstaltungen", rubriken: [["feste", "Feste, Märkte, Kulinarik"]] },
    { id: "laufend", name: "Gerade laufen", rubriken: [["ausstellungen", "Ausstellungen"]] }
  ];

  // Selbst gezeichnete Symbole (sichtbar nur in Variante B)
  var SYMBOLE = {
    tipps: "M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.8 6.5 19.7l1.2-6.1L3.2 9.4l6.1-.8z",
    klassik: "M9 18V5l11-2v13M9 18a3 2.5 0 1 1-6 0 3 2.5 0 0 1 6 0zM20 16a3 2.5 0 1 1-6 0 3 2.5 0 0 1 6 0zM9 9l11-2",
    oper: "M4 4h16v6c0 6-4 10-8 10S4 16 4 10zM8 9h2M14 9h2M9 14c2 1.5 4 1.5 6 0",
    konzerte: "M12 2a4 4 0 0 1 4 4v5a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4zM5 11a7 7 0 0 0 14 0M12 18v4M8 22h8",
    theater: "M3 3h18M4 3v17c4-3 6-8 6-17M20 3v17c-4-3-6-8-6-17M2 21h20",
    kabarett: "M4 5h16v11H11l-5 4v-4H4zM8 9h1M15 9h1M9 12c2 1.5 4 1.5 6 0",
    buehne_sonstiges: "M13 4a1.8 1.8 0 1 0 .1 0M12 8l-1 6 4 3 1 5M11 14l-4 7M12 9l6-3M12 9L6 8",
    feste: "M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8",
    ausstellungen: "M3 4h18v16H3zM6 17l4-5 3 3 2-2 3 4M15.5 8.5a1.2 1.2 0 1 0 .1 0"
  };

  var TAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
  var TAGE_LANG = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  var MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  var FEHLERTEXT = { nicht_erreichbar: "war nicht erreichbar", unvollstaendig: "war nur teilweise lesbar", ausgelassen: "wurde ausgelassen" };

  function datum(s) { var t = s.slice(0, 10).split("-"); return new Date(Date.UTC(+t[0], t[1] - 1, +t[2])); }
  function plusTage(s, n) { var d = datum(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function wt(s) { return TAGE[datum(s).getUTCDay()]; }
  function kurz(s) { return s.slice(8, 10) + "." + s.slice(5, 7) + "."; }
  function lang(s) { return kurz(s) + s.slice(0, 4); }
  function tagUndDatum(s) { return wt(s) + " " + kurz(s); }
  function heute() { return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(new Date()); }

  function el(name, klasse, text) {
    var e = document.createElement(name);
    if (klasse) e.className = klasse;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }

  function sichererLink(url) { return /^https?:\/\//i.test(url || "") ? url : null; }

  function linkElement(url, text, klasse) {
    var ziel = sichererLink(url);
    if (!ziel) return el("span", klasse, text);
    var a = el("a", klasse, text);
    a.href = ziel;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function symbol(id) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "symbol");
    svg.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", SYMBOLE[id]);
    svg.appendChild(p);
    return svg;
  }

  function titelBereich(we) {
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

  /* Bildadresse erst setzen, wenn die Rubrik offen ist; bei Ladefehler verschwindet die Kachel. */
  function bildKachel(e) {
    if (!e.bild_url || !e.bild_quelle || !/^(https:|data:image\/)/i.test(e.bild_url)) return null;
    var figure = el("figure", "bild");
    var a = linkElement(e.link, "", "bild-link");
    a.setAttribute("aria-label", "Zur Veranstaltung: " + e.titel);
    var img = el("img");
    img.alt = "";
    img.referrerPolicy = "no-referrer";
    img.dataset.src = e.bild_url;
    img.addEventListener("error", function () {
      var eintrag = figure.closest(".eintrag");
      if (eintrag) eintrag.classList.remove("mit-bild");
      figure.remove();
    });
    a.appendChild(img);
    figure.appendChild(a);
    figure.appendChild(el("figcaption", null, "Foto: " + e.bild_quelle));
    return figure;
  }

  function bilderLaden(details) {
    details.querySelectorAll("img[data-src]").forEach(function (img) {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
  }

  function eintragElement(e, we, mitBild) {
    var li = el("li", "eintrag");
    var artikel = el("article");
    var bild = mitBild ? bildKachel(e) : null;
    if (bild) { li.classList.add("mit-bild"); artikel.appendChild(bild); }

    var zeit = el("p", "zeit");
    var termine = [];
    if (e.termine) {
      e.termine.slice().sort(function (a, b) { return (a.datum + a.uhrzeit).localeCompare(b.datum + b.uhrzeit); })
        .forEach(function (t) {
          var s = el("span", "termin");
          s.appendChild(el("span", "tag", tagUndDatum(t.datum)));
          if (t.uhrzeit) {
            s.appendChild(el("span", "trenner", " · "));
            s.appendChild(el("span", "uhr", t.uhrzeit));
          }
          zeit.appendChild(s);
          termine.push({ element: s, datum: t.datum });
        });
    } else {
      var z = el("span", "termin zeitraum");
      z.appendChild(el("span", "tag", zeitraumText(e.zeitraum, we)));
      zeit.appendChild(z);
    }
    artikel.appendChild(zeit);

    var koerper = el("div", "koerper");
    koerper.appendChild(el("h3", "titel", e.titel));
    var ort = el("p", "ort", e.ort);
    if (e.draussen) ort.appendChild(el("span", "marke-draussen", "draußen"));
    koerper.appendChild(ort);
    if (e.beschreibung) koerper.appendChild(el("p", "text", e.beschreibung));

    var meta = el("div", "meta");
    var label = e.rubrik === "ausstellungen" ? "Zur Ausstellung" : e.termine ? "Zum Termin" : "Mehr Infos";
    var mehr = linkElement(e.link, label, "mehr");
    mehr.setAttribute("aria-label", label + ": " + e.titel);
    meta.appendChild(mehr);
    var quellen = el("p", "quellen", e.quellen.length > 1 ? "Quellen: " : "Quelle: ");
    e.quellen.forEach(function (q, i) {
      if (i) quellen.appendChild(document.createTextNode(", "));
      quellen.appendChild(linkElement(q.link, q.name, "quelle"));
    });
    meta.appendChild(quellen);
    koerper.appendChild(meta);

    artikel.appendChild(koerper);
    li.appendChild(artikel);
    return { li: li, daten: e, termine: termine };
  }

  function rubrikElement(id, name, offen) {
    var details = el("details", "rubrik");
    details.dataset.rubrik = id;
    details.open = offen;
    var summary = el("summary");
    summary.appendChild(symbol(id));
    summary.appendChild(el("span", "r-name", name));
    var zahl = el("span", "r-zahl");
    summary.appendChild(zahl);
    details.appendChild(summary);
    var inhalt = el("div", "r-inhalt");
    var liste = el("ul", "liste");
    var leer = el("p", "leer");
    inhalt.appendChild(liste);
    inhalt.appendChild(leer);
    details.appendChild(inhalt);
    details.addEventListener("toggle", function () { if (details.open) bilderLaden(details); });
    return { details: details, summary: summary, zahl: zahl, liste: liste, leer: leer, eintraege: [] };
  }

  function meldung(ziel, text, klasse) { ziel.appendChild(el("p", "meldung" + (klasse ? " " + klasse : ""), text)); }

  function start() {
    var daten = window.WOCHENEND_DATEN;
    var inhalt = document.getElementById("inhalt");
    var meldungen = document.getElementById("meldungen");
    if (!daten || !daten.wochenenden || !daten.wochenenden.length) {
      meldung(meldungen, "Es sind noch keine Daten vorhanden.");
      return;
    }

    var sortiert = daten.wochenenden.slice().sort(function (a, b) { return a.id.localeCompare(b.id); });
    var we = sortiert.filter(function (w) { return w.bis >= heute(); })[0] || sortiert[sortiert.length - 1];
    var eintraege = daten.eintraege.filter(function (e) { return e.wochenende === we.id; });

    document.getElementById("zeitraum").textContent = titelBereich(we);
    document.getElementById("stand").textContent = daten.stand
      ? "Stand vom " + lang(daten.stand) + ", " + daten.stand.slice(11, 16) + " Uhr" : "Noch kein Recherche-Lauf";

    if (daten.pause && daten.pause.aktiv) {
      meldung(meldungen, "Der wöchentliche Lauf ist pausiert" + (daten.pause.bis ? " bis " + lang(daten.pause.bis) : "") + ". Die Einträge können veraltet sein.", "wichtig");
    }
    if (we.bis < heute()) meldung(meldungen, "Nicht aktuell: Dieses Wochenende ist vorbei.", "wichtig");
    var offen = we.offene_rubriken || [];
    if (we.vollstaendig === false || offen.length) meldung(meldungen, "Recherche unvollständig.", "wichtig");
    (daten.hinweise || []).forEach(function (h) { meldung(meldungen, h.text); });
    (we.quellen_fehler || []).forEach(function (f) {
      meldung(meldungen, "Quelle „" + f.name + "“ " + (FEHLERTEXT[f.grund] || "fehlt") + ".", "dezent");
    });

    var rubriken = [];
    function gruppe(id, titel) {
      var section = el("section", "gruppe");
      section.dataset.gruppe = id;
      var mitte = el("div", "mitte");
      if (titel) mitte.appendChild(el("h2", null, titel));
      var raster = el("div", "rubriken");
      mitte.appendChild(raster);
      section.appendChild(mitte);
      inhalt.appendChild(section);
      return raster;
    }

    var tippListe = eintraege.filter(function (e) { return e.tipp; });
    if (tippListe.length) {
      var tipps = rubrikElement("tipps", "Tipps zum Wochenende", true);
      tipps.istTipps = true;
      tippListe.forEach(function (e) { tipps.eintraege.push(eintragElement(e, we, true)); });
      gruppe("tipps").appendChild(tipps.details);
      rubriken.push(tipps);
    }

    GRUPPEN.forEach(function (g) {
      var raster = gruppe(g.id, g.name);
      g.rubriken.forEach(function (r) {
        var rubrik = rubrikElement(r[0], r[1], false);
        rubrik.id = r[0];
        if ((we.auszug || []).indexOf(r[0]) >= 0) rubrik.summary.appendChild(el("span", "r-auszug", "Auszug"));
        // Bild nur einmal je Seite: bei Tipps oben, sonst in der Rubrik
        eintraege.filter(function (e) { return e.rubrik === r[0]; })
          .forEach(function (e) { rubrik.eintraege.push(eintragElement(e, we, !e.tipp)); });
        raster.appendChild(rubrik.details);
        rubriken.push(rubrik);
      });
    });

    function filtern(tag) {
      var summe = 0;
      rubriken.forEach(function (r) {
        var liste = r.eintraege.slice();
        // Ausstellungen behalten die Reihenfolge der Datei (nach Enddatum)
        if (r.id !== "ausstellungen") {
          liste.sort(function (a, b) { return sortierSchluessel(a.daten, tag, we).localeCompare(sortierSchluessel(b.daten, tag, we)); });
        }
        var zahl = 0;
        liste.forEach(function (x) {
          var sichtbar = passt(x.daten, tag);
          x.li.hidden = !sichtbar;
          x.termine.forEach(function (t) { t.element.hidden = !!tag && t.datum !== tag; });
          if (sichtbar) zahl++;
          r.liste.appendChild(x.li);
        });
        r.zahl.textContent = "(" + zahl + ")";
        r.details.classList.toggle("ohne-treffer", zahl === 0);
        r.leer.hidden = zahl > 0;
        r.leer.textContent = offen.indexOf(r.id) >= 0 ? "Noch nicht bearbeitet."
          : tag ? "Für diesen Tag nichts aus den festgelegten Quellen." : "Aus den festgelegten Quellen kam hier nichts.";
        if (!r.istTipps) summe += zahl;
        if (r.details.open) bilderLaden(r.details);
      });
      document.getElementById("filter-status").textContent =
        summe + " Einträge" + (tag ? " am " + TAGE_LANG[datum(tag).getUTCDay()] : "");
    }

    var leiste = document.getElementById("filter");
    [["Alle", null], ["Fr", we.von], ["Sa", plusTage(we.von, 1)], ["So", plusTage(we.von, 2)]].forEach(function (f, i) {
      var knopf = el("button", null, f[0]);
      knopf.type = "button";
      knopf.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      if (f[1]) knopf.setAttribute("aria-label", TAGE_LANG[datum(f[1]).getUTCDay()] + ", " + lang(f[1]));
      knopf.addEventListener("click", function () {
        leiste.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === knopf ? "true" : "false"); });
        filtern(f[1]);
      });
      leiste.appendChild(knopf);
    });

    filtern(null);
  }

  start();
})();
