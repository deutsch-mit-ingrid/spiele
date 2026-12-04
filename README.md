# Spiele – Deutsch mit Ingrid

Lernspiele für den Deutschunterricht.
Website: https://deutsch-mit-ingrid.github.io/spiele/

## Aufbau

- `index.html` – Übersichtsseite (baut sich automatisch aus der Spieleliste auf)
- `assets/spiele.js` – **die Spieleliste**: hier jedes neue Spiel eintragen
- `assets/style.css`, `assets/app.js` – Aussehen und Technik der Übersicht (nicht ändern nötig)
- `a1-1/`, `a1-2/`, `a1-3/`, `a2-1/`, `a2-2/`, `a2-3/`, `b1-1/`, `b1-2/` – ein Ordner pro Niveau

## Regeln

- Jedes Spiel ist **eine** HTML-Datei, die alles enthält (funktioniert auch per Doppelklick ohne Internet).
- Dateinamen: klein, mit Bindestrichen, ohne Umlaute und Leerzeichen, z. B. `spiel-01.html`.

## Neues Spiel hinzufügen

1. Im passenden Ordner (z. B. `a1-1`) auf **Add file → Upload files** klicken und die HTML-Datei hochladen.
2. `assets/spiele.js` öffnen, auf den Stift (Bearbeiten) klicken und einen Eintrag ergänzen, z. B.:
   ```js
   { niveau: "a1-1", datei: "spiel-01.html", titel: "Begrüssungen", thema: "Hallo, Tschüss und Co.", symbol: "👋" },
   ```
3. **Commit changes** klicken. Nach 1–2 Minuten ist das Spiel auf der Website.

Direkter Link zu einem Spiel: `https://deutsch-mit-ingrid.github.io/spiele/a1-1/spiel-01.html`
