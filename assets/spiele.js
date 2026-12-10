/*
  ============================================================
  LISTE ALLER SPIELE
  ============================================================
  Hier tragen Sie jedes neue Spiel ein. Die Übersichtsseite
  (index.html) baut sich daraus automatisch auf.

  So fügen Sie ein Spiel hinzu:
  1. Laden Sie die HTML-Datei in den passenden Ordner hoch,
     z. B. a1-1/spiel-01.html
  2. Kopieren Sie unten einen Eintrag (von { bis },) und passen
     Sie ihn an. Wichtig: Komma am Ende nicht vergessen.

  Felder:
    niveau  : Ordnername, z. B. "a1-1" (muss unten bei NIVEAUS stehen)
    datei   : Dateiname, z. B. "spiel-01.html"
    titel   : Name des Spiels, wie ihn die Schüler sehen
    thema   : kurze Beschreibung (optional)
    symbol  : ein Emoji als Bild (optional)
  ============================================================
*/

const NIVEAUS = [
  { ordner: "a1-1", name: "A1.1", farbe: "#e85d75" },
  { ordner: "a1-2", name: "A1.2", farbe: "#f08a4b" },
  { ordner: "a1-3", name: "A1.3", farbe: "#eba02f" },
  { ordner: "a2-1", name: "A2.1", farbe: "#e6b422" },
  { ordner: "a2-2", name: "A2.2", farbe: "#3fa66b" },
  { ordner: "a2-3", name: "A2.3", farbe: "#2a9d9a" },
  { ordner: "b1-1", name: "B1.1", farbe: "#2f8fd8" },
  { ordner: "b1-2", name: "B1.2", farbe: "#7a5cd6" },
];

const SPIELE = [
  // Beispiel (die zwei Schrägstriche am Anfang entfernen, damit er gilt):
  // { niveau: "a1-1", datei: "spiel-01.html", titel: "Begrüssungen", thema: "Hallo, Tschüss und Co.", symbol: "👋" },
  { niveau: "a1-2", datei: "koerperteile.html", titel: "Mein Körper", thema: "22 Körperteile mit Artikel und Plural, 33 Beispielsätze – zeigen, benennen, der/die/das, Sätze ergänzen", symbol: "🧍" },
  { niveau: "a1-3", datei: "wann-genau.html", titel: "Wann genau?", thema: "Temporale Präpositionen: vor, nach, ab, in, bis, seit, um, von … bis", symbol: "⏰" },
  { niveau: "a2-2", datei: "adjektive-im-alltag.html", titel: "Der frische Käse", thema: "Adjektivdeklination nach bestimmtem, unbestimmtem und Possessivartikel – 42 Übungen aus dem Schweizer Alltag, mit Regel nach jeder Antwort", symbol: "🧀" },
  { niveau: "a2-3", datei: "adjektive-im-alltag-plus.html", titel: "Der frische Käse Plus", thema: "Schwierigere Version: Artikel (d…, ein…, mein…) und Adjektivendung ergänzen – 42 Übungen aus dem Schweizer Alltag", symbol: "🫕" },
  { niveau: "a2-2", datei: "was-wird-in-der-kueche-gemacht.html", titel: "Was wird in der Küche gemacht?", thema: "Passiv Präsens: werden + Partizip II – Sprechübung mit Bild", symbol: "🍳" },
  { niveau: "a2-1", datei: "gespraechsfragen.html", titel: "Lass uns reden", thema: "80 Gesprächskarten für den Unterrichtseinstieg – 10 Themen, mit Satzanfängen und Nachfragen auf der Rückseite", symbol: "💬" },
  { niveau: "b1-1", datei: "nebensaetze.html", titel: "Das Verb ans Ende", thema: "Nebensätze mit weil, dass, wenn – Sätze aus Kärtchen bauen, Nebensatz zuerst, die richtige Konjunktion wählen. 55 Sätze aus dem Schweizer Alltag", symbol: "🧩" },
  { niveau: "a2-1", datei: "perfekt-haben-sein.html", titel: "Ich bin gefahren", thema: "Perfekt mit haben oder sein: Hilfsverb und Partizip ergänzen – 47 Sätze aus dem Schweizer Alltag, mit Regeln und Verbliste", symbol: "🚆" },
  { niveau: "a1-3", datei: "trennbare-verben.html", titel: "Ich rufe dich an", thema: "Trennbare Verben: 42 Sätze aus Kärtchen bauen, Präfix finden, richtigen Satz wählen – mit Fragen, Imperativ und Modalverb", symbol: "📞" },
  { niveau: "a1-1", datei: "wortschatz-memory.html", titel: "Wortschatz-Memory", thema: "Bild und Wort finden – 48 Nomen mit Artikel zu Kleidung, Wohnung und Gesundheit, mit Plural und Beispielsatz; allein oder in zwei Teams", symbol: "🃏" },
  { niveau: "a2-2", datei: "wechselpraepositionen.html", titel: "Wo oder wohin?", thema: "Wechselpräpositionen: Dinge in eine Stube ziehen, Akkusativ oder Dativ, stellen/stehen, legen/liegen – 74 Sätze", symbol: "🛋️" },

  { niveau: "a2-2", datei: "dialoge-im-alltag.html", titel: "Im Gespräch", thema: "Dialog-Rollenspiele: 14 Situationen aus dem Schweizer Alltag (Arzt, Gemeinde, Wohnungssuche, Post, Bank …) – passende Antwort wählen, der Chat läuft weiter", symbol: "🗨️" },
  { niveau: "a1-2", datei: "wie-spaet-ist-es.html", titel: "Wie spät ist es?", thema: "Uhrzeit offiziell und im Alltag, Fahrplan und Termine – Uhr lesen, 36 Beispielsätze, Lernuhr zum Ziehen", symbol: "🕰️" },
  { niveau: "a1-1", datei: "artikel-a1.html", titel: "Der, die oder das? A1", thema: "Artikeltrainer mit 100 Alltagswörtern, Plural und Beispielsatz, Übersetzung in 6 Sprachen – Fortschritt wird gespeichert, Fehler kommen wieder", symbol: "🔤" },
  { niveau: "a2-1", datei: "artikel-a2.html", titel: "Der, die oder das? A2", thema: "Artikeltrainer mit 100 Wörtern aus Wohnen, Arbeit, Gesundheit und Reisen, Übersetzung in 6 Sprachen – Fortschritt wird gespeichert, Fehler kommen wieder", symbol: "🔠" },
  { niveau: "a2-1", datei: "weil-saetze.html", titel: "Warum? Weil …", thema: "Sätze mit weil: Verb ans Ende – Sätze aus Kärtchen bauen, richtigen Satz wählen, passenden Grund finden. 66 Sätze aus dem Schweizer Alltag, mit Modalverb, Perfekt und trennbaren Verben", symbol: "🤔" },
  { niveau: "a2-1", datei: "geschichten-wuerfel.html", titel: "Geschichten-Würfel", thema: "Würfeln und mündlich erzählen: Wer, wo, was, wann – mit Niveauwahl A1 (Präsens), A2 (Perfekt) und B1 (mit Überraschung). 54 gezeichnete Bilder, Hilfen und Erzählzeit, ideal für den Beamer", symbol: "🎲" },
  { niveau: "a1-3", datei: "was-ist-anders.html", titel: "Was ist anders?", thema: "Bilder beschreiben: zwei gezeichnete Bilder, 8 Unterschiede finden und auf Deutsch sagen – Stube, Küche, Park und Bahnhof. 32 Sätze mit auf, unter, neben, zwischen …, ideal für den Beamer", symbol: "🔍" },
  { niveau: "a2-3", datei: "wimmelbild-marktplatz.html", titel: "Auf dem Marktplatz", thema: "Wimmelbild zur Adjektivdeklination: 26 Dinge auf einem gezeichneten Schweizer Markt finden und mit Adjektiven beschreiben – Nominativ, Akkusativ, Dativ, mit der/ein/mein und Plural. 67 Sätze, auf Wunsch auch Artikel ergänzen", symbol: "🧺" },
  { niveau: "a2-1", datei: "wortkarten-lektion-1.html", titel: "Wortkarten Lektion 1", thema: "Schritte plus Neu 3 Schweiz: 63 Lernkarten zu Familie, Wohnen und Pannen im Alltag – Nomen mit Artikel und Plural, Verben mit Perfekt, Adjektive mit Gegenteil. Übersetzung in Englisch, Spanisch, Ukrainisch, Somali, Farsi, Dari und Tigrinya", symbol: "🗂️" },
  { niveau: "a2-2", datei: "wortkarten-lektion-10.html", titel: "Wortkarten Lektion 10", thema: "Schritte plus Neu 4 Schweiz: 65 Lernkarten zu Post, Paketen, Sammeln und Kommunikation – Nomen mit Artikel und Plural, Verben mit Perfekt, Adjektive als Wortpaar. Übersetzung in Englisch, Spanisch, Ukrainisch, Somali, Farsi, Dari und Tigrinya", symbol: "📦" },
  { niveau: "a2-1", datei: "wohin-wo-woher.html", titel: "Wohin, wo, woher?", thema: "Lokale Präpositionen: nach/in/aus, in/in/aus, zu/bei/von, zu/an/von, auf/auf/von, nach Hause/zu Hause/von zu Hause – Lücken füllen und die passende Frage finden. 120 Sätze zu Städten, Ländern, Gebäuden, Personen und Plätzen, mit Spickzettel", symbol: "🧭" },
  { niveau: "a2-1", datei: "warum-fragen.html", titel: "Warum eigentlich?", thema: "80 Warum-Fragen zum Sprechen in 8 Themen – mit weil antworten, auf der Rückseite Satzanfang, drei Ideen mit dem Verb am Ende und eine Nachfrage. Auch als druckbare Frageliste", symbol: "❓" },
  { niveau: "a2-3", datei: "entweder-oder.html", titel: "Entweder – oder?", thema: "Impulsspiel zum Sprechen: Kaffee oder Tee? 37 Fragepaare in 5 Themen – wählen und mit lieber antworten, auf Wunsch mit weil. Mit Sprechzeit-Timer, ideal für den Beamer", symbol: "☕" },
];
