/* Baut die Übersicht aus assets/spiele.js auf. Hier muss nichts geändert werden. */
(function () {
  const filterEl = document.getElementById("filter");
  const listeEl = document.getElementById("liste");
  const sucheEl = document.getElementById("suche");

  let aktiv = "alle";
  try { aktiv = localStorage.getItem("niveau") || "alle"; } catch (e) {}
  if (aktiv !== "alle" && !NIVEAUS.some(n => n.ordner === aktiv)) aktiv = "alle";

  function knopf(wert, text, farbe) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.dataset.wert = wert;
    if (farbe) b.style.setProperty("--farbe", farbe);
    b.addEventListener("click", () => {
      aktiv = wert;
      try { localStorage.setItem("niveau", wert); } catch (e) {}
      zeichnen();
    });
    filterEl.appendChild(b);
  }

  knopf("alle", "Alle");
  NIVEAUS.forEach(n => knopf(n.ordner, n.name, n.farbe));

  sucheEl.addEventListener("input", zeichnen);

  function passt(spiel, wort) {
    if (!wort) return true;
    const text = (spiel.titel + " " + (spiel.thema || "")).toLowerCase();
    return text.includes(wort);
  }

  function zeichnen() {
    filterEl.querySelectorAll("button").forEach(b =>
      b.setAttribute("aria-pressed", b.dataset.wert === aktiv ? "true" : "false"));

    const wort = sucheEl.value.trim().toLowerCase();
    const niveaus = aktiv === "alle" ? NIVEAUS : NIVEAUS.filter(n => n.ordner === aktiv);
    listeEl.innerHTML = "";
    let gefunden = 0;

    niveaus.forEach(n => {
      const spiele = SPIELE.filter(s => s.niveau === n.ordner && passt(s, wort));
      // In "Alle" leere Niveaus ausblenden, damit die Seite übersichtlich bleibt
      if (aktiv === "alle" && spiele.length === 0) return;
      gefunden += spiele.length;

      const abschnitt = document.createElement("section");
      abschnitt.className = "niveau";
      abschnitt.style.setProperty("--farbe", n.farbe);

      const h2 = document.createElement("h2");
      h2.innerHTML = '<span class="abzeichen"></span>';
      h2.querySelector(".abzeichen").textContent = n.name;
      const anzahl = document.createElement("span");
      anzahl.className = "anzahl";
      anzahl.textContent = spiele.length === 1 ? "1 Spiel" : spiele.length + " Spiele";
      h2.appendChild(anzahl);
      abschnitt.appendChild(h2);

      if (spiele.length === 0) {
        const leer = document.createElement("p");
        leer.className = "leer";
        leer.textContent = wort ? "Kein Spiel gefunden." : "Hier kommen bald Spiele dazu. 🌱";
        abschnitt.appendChild(leer);
      } else {
        const raster = document.createElement("div");
        raster.className = "raster";
        spiele.forEach(s => {
          const a = document.createElement("a");
          a.className = "karte";
          a.href = n.ordner + "/" + s.datei;
          const sym = document.createElement("span");
          sym.className = "symbol";
          sym.setAttribute("aria-hidden", "true");
          sym.textContent = s.symbol || "🎮";
          const titel = document.createElement("span");
          titel.className = "titel";
          titel.textContent = s.titel;
          a.append(sym, titel);
          if (s.thema) {
            const thema = document.createElement("span");
            thema.className = "thema";
            thema.textContent = s.thema;
            a.appendChild(thema);
          }
          raster.appendChild(a);
        });
        abschnitt.appendChild(raster);
      }
      listeEl.appendChild(abschnitt);
    });

    if (aktiv === "alle" && gefunden === 0) {
      const leer = document.createElement("p");
      leer.className = "leer gross";
      leer.textContent = wort ? "Kein Spiel gefunden. Versuch ein anderes Wort." : "Hier kommen bald die ersten Spiele. 🌱";
      listeEl.appendChild(leer);
    }
  }

  zeichnen();
})();
