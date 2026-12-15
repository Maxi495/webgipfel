# Ladehof

Designreferenz von webgipfel. Ladehof ist eine erfundene Marke: ein Preisvergleich fürs Laden von Elektroautos, mit Angeboten für Privatleute, Flotten und Immobilien. Es gibt keinen Auftraggeber. Anbieter, Preise, Personen, Stimmen und Firmendaten sind ausgedacht.

Adresse: `/referenzen/ladehof/`, jede Seite mit `noindex, nofollow`.

## Aufbau

| Seite | Datei |
|---|---|
| Start (Privat) | `index.html` |
| So geht's | `so-gehts/index.html` |
| Anbieter | `anbieter/index.html` |
| Preise | `preise/index.html` |
| Für Flotten | `fuer-flotten/index.html` |
| Für Immobilien | `fuer-immobilien/index.html` |
| Über uns | `ueber-uns/index.html` |
| Wissen | `wissen/index.html` |
| Kontakt | `kontakt/index.html` |
| Impressum, Datenschutz | `impressum/`, `datenschutz/` |
| Fehlerseite | `404.html` |

- `stil.css`: alle Gestaltung, `bewegung.js`: Einblenden, Menü, Reiter, Klapplisten, Karussell, Laufband, Formular-Attrappe.
- Die HTML-Seiten werden mit `_werkzeug/seiten-bauen.py` erzeugt. **Nicht von Hand ändern**, sondern im Skript und dann neu bauen:

  ```sh
  cd referenzen/ladehof
  LADEHOF_BASIS=/referenzen/ladehof LADEHOF_ZIEL=/tmp/ladehof python3 _werkzeug/seiten-bauen.py
  # danach nur die *.html aus /tmp/ladehof hierher kopieren (robots.txt nicht, die Seite liegt nicht im Wurzelordner)
  ```

  Ohne `LADEHOF_BASIS` baut das Skript für den alten Pfad `/Ladehof` (GitHub Pages).
- Die Leiste „Gebaut von webgipfel“ liest das Skript aus `quelle/teile/referenzleiste.html` der Website.
- `_werkzeug/kontrast.py` prüft Kontraste, `_werkzeug/bilder-wandeln.py` hat die Bilder erzeugt.

## Herkunft der Gestaltung

Laut Kopf von `stil.css` beruht die Gestaltung auf einem Designsystem von Wise (wise.com), die Bewegungen sind an wise.com gemessen und in eigenem Code umgesetzt. Die Farben `#163300` und `#9fe870` sind die Markenfarben von Wise. Die Quelldateien `DESIGNSYSTEM.md`, `DESIGN.md` und `BRIEF.md`, auf die Kommentare verweisen, liegen nicht mehr vor. Der Fuß jeder Seite nennt die Herkunft.

## Bilder und Schriften

- Fotos: Unsplash, Unsplash-Lizenz. Kennungen in `_werkzeug/bildquellen.txt` (Laden, Flotte, Tiefgarage, sechs Porträts). Die Porträts zeigen echte Menschen mit erfundenen Namen; der Fuß sagt, dass sie nicht die genannten Personen zeigen.
- Steckermotiv und Symbole: eigene Zeichnungen in CSS und SVG.
- Schrift: Inter (`fonts/inter.woff2`), SIL Open Font License, selbst gehostet.
- Nichts wird von fremden Servern geladen.

## Prüfung und Änderungen am 15.12.2026

Geprüft bei 390 und 1440 px auf allen zwölf Seiten: keine Konsolenfehler, keine fremden Abrufe, kein seitliches Überlaufen, alle Sprungmarken und Links innerhalb der Referenz in Ordnung, `noindex` überall.

Geändert:
- Leiste „Gebaut von webgipfel“ oben auf jeder Seite. Der Kopf ist sticky und rutscht von selbst darunter; nur die festen Ebenen des Handymenüs (`.blende`, `.abdunklung`) werden verschoben.
- Hinweis im Fuß jeder Seite: Designprojekt von webgipfel, erfundene Marke, Herkunft der Gestaltung.
- Flotten-Seite: Die drei Stimmen nannten echt klingende Betriebe (Elektrobetrieb in Dachau, Pflegedienst in München, Logistik in Garching). Jetzt stehen dort nur Branche und „erfundenes Beispiel“, die Überschrift heißt „Erfundene Beispielstimmen.“
- Anbieter: „Voltaris“ (Name einer echten Firma) heißt jetzt „Volthafen“, „Ampera“ (Automodell) heißt „Amperwald“. Die Anbieter-Seite und die Beispielrechnung sagen, dass die Anbieter erfunden sind.
- Impressum, Kontakt, Datenschutz: Die echte Straße (Atelierstraße), eine HRB-Nummer im heute vergebenen Bereich, eine Umsatzsteuer-ID und eine Münchner Telefonnummer sind ersetzt: Ladehofgasse 4, HRB 998347 (erfunden), E-Mail `hallo@ladehof.example` (für Beispiele reservierte Endung), kein Telefon.
- Kontaktformular: lief per POST ins Leere. Es verschickt jetzt nichts und meldet das beim Absenden.
- Handymenü: „So geht's“, „Anbieter“ und „Wissen“ fehlten, „Über uns“ stand doppelt drin.
- Menü-Knopf am Handy: Trefferfläche 44 × 44 px, das Zeichen bleibt 24 × 14 px.
- Knopf „Produkt“ am Rechner zeigte Rahmen und grauen Grund des Browsers; jetzt wie die Links daneben.

Bewusst nicht geändert: Die Fußlinks sind 20 px hoch, haben aber genug Abstand (Ausnahme von WCAG 2.5.8). Gewicht 120 bis 320 kB je Seite, davon rund 25 kB für die Leiste samt Schrift.
