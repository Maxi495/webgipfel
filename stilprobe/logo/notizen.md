# Logo: Notizen zu den Entwürfen

Stand: 15.12.2026. Übersicht zum Ansehen: `stilprobe/logo/index.html` (lokal unter `/stilprobe/logo/`). Der Ordner `stilprobe/` wird nicht ausgeliefert.

## Was hier liegt

- `svg/wortmarke-hell.svg`, `svg/wortmarke-dunkel.svg`: die Wortmarke allein.
- Je Entwurf (`a`, `b`, `c`) sechs Dateien in `svg/`:
  - `…-zeichen-hell.svg`, `…-zeichen-dunkel.svg`: das Zeichen allein, Raster 64 × 64.
  - `…-logo-hell.svg`, `…-logo-dunkel.svg`: Zeichen und Wortmarke nebeneinander.
  - `…-favicon-hell.svg`, `…-favicon-dunkel.svg`: kräftigere Fassung für 16 und 32 Pixel.
- „hell“ heißt: für Grau und Hellweiß. „dunkel“ heißt: für Dunkelblau.
- `werkzeug/`: die Skripte, die alle Dateien schreiben (siehe unten „Neu erzeugen“).

Alle Buchstaben sind Pfade. Die Dateien brauchen keine Schriftdatei und laden nichts nach.

## Wortmarke

- Schrift: Host Grotesk in der Stärke 800, dieselbe wie in den Überschriften. Die Lizenz (OFL 1.1) erlaubt die Nutzung im Logo.
- Ein Gewicht für das ganze Wort. Heute ist „web“ dünn und „gipfel“ kräftig. Neben den fetten Überschriften der neuen Seite wirkt das unruhig, deshalb steht jetzt alles in 800.
- Laufweite etwas enger als in der Schrift (minus 8 Tausendstel je Buchstabe), passend zu den eng gesetzten Überschriften.
- Der Punkt ist ein Kreis. Host Grotesk hat eckige Punkte, `DESIGN.md` legt den Punkt aber als Kreis fest (Mauszeiger, Aufzählung, Ladesymbol). Darum sind der Schlusspunkt und der Punkt auf dem i rund gezeichnet.
- Schlusspunkt: Durchmesser 184 (bei 1000 je Geviert), also etwas größer als der eckige Punkt der Schrift (172). Er hängt 4 Einheiten unter die Grundlinie, damit er nicht zu hoch wirkt. Abstand zum l: 54.
- Farbe: Buchstaben in Dunkelblau `#1A2333`, Punkt in Alpenblau `#2F5B95`.
- Auf Dunkelblau: Buchstaben und Punkt in Hellweiß `#FAFAF8`. Alpenblau hätte dort nur 2,3 : 1. Der Punkt bleibt über Form und Platz erkennbar.

## Die drei Entwürfe

### A · Winkel und Punkt

Idee: Zwei Striche steigen zum Gipfel, links lang und flacher, rechts kurz und steil. Unter dem kurzen Strich sitzt der Punkt auf der Grundlinie, an derselben Stelle wie hinter der Wortmarke. Das Zeichen liest sich wie eine Kurzform von „webgipfel.“, erst der Gipfel, dann der Punkt.

Stärken
- Passt am engsten zur Wortmarke: Strichstärke, Punkt und Grundlinie sind gleich. Der Winkel erinnert an Zeichen aus dem Code und wirkt dadurch technisch.
- Der Gipfel ist sofort zu erkennen und kommt ohne Schneekappe und Bergkette aus.

Schwächen
- Kann als Buchstabe A oder als Zelt gelesen werden. Die ungleichen Flanken mildern das, ganz weg ist es nicht.
- In 16 Pixel braucht es eine Kachel und die vereinfachte Fassung (rechter Strich ohne Kerbe).
- Winkel sind als Form verbreitet. Eigen wird das Zeichen erst durch den Punkt.

Auf Dunkelblau: Winkel und Punkt in Hellweiß.

### B · Stufen

Idee: Drei Quadrate steigen Stufe für Stufe nach rechts oben, die vierte Stufe ist der runde Punkt. Das Bild folgt dem Claim „Vom ersten Schritt zum Gipfel.“ Die Quadrate stehen für Bildpunkte und Bausteine einer Website.

Stärken
- Die eigenständigste Form der drei, schwer zu verwechseln.
- Der Punkt fällt auch ohne Farbe auf, weil er als einziges Teil rund ist. Das hilft auf Dunkelblau.
- Sehr einfach gebaut, lässt sich gut bewegen (Stufen erscheinen nacheinander).

Schwächen
- Kein Berg zu sehen. Gewünscht war ein abstrakter Gipfel, B zeigt den Weg nach oben.
- In der Kopfzeile werden die Teile sehr klein und können dann wie ein Ladesymbol wirken.

Auf Dunkelblau: alles in Hellweiß.

### C · Punkt mit Grat

Idee: Das Zeichen ist der Punkt selbst. Eine Gratlinie teilt ihn als schmale Fuge von Rand zu Rand, links flach, rechts steil. Unten entsteht der Berg, oben der Himmel.

Stärken
- Nutzt das Erkennungszeichen der Marke direkt. Punkt im Logo, Mauszeiger, Aufzählung und Favicon gehören sichtbar zusammen.
- Trägt in 16 Pixel am besten und braucht keine Kachel.
- Ist schon rund und passt deshalb ohne Umbau in Profilbilder.

Schwächen
- Im Logo neben der Wortmarke steht viel Alpenblau: der große Punkt links und der Schlusspunkt rechts.
- Kreis mit Berg ist bei Marken rund um Berge und Sport verbreitet. Die Fuge von Rand zu Rand und die einfarbige Fläche halten Abstand dazu.
- Sehr klein kann es an einen „nach oben“-Knopf erinnern.

Auf Dunkelblau: der Punkt in Hellweiß, die Fuge zeigt den Grund.

## Favicon

- A und B: abgerundete Kachel mit dem Zeichen. Für helle Browser-Leisten ist die Kachel Dunkelblau und das Zeichen Hellweiß. Für dunkle Leisten ist die Kachel Hellweiß, das Zeichen Dunkelblau und der Punkt Alpenblau.
- C: keine Kachel. Auf hellem Grund Alpenblau, auf dunklem Grund Hellweiß.
- Die Favicon-Fassungen sind kräftiger gezeichnet als das Zeichen: dickere Striche, breitere Fuge, größerer Punkt.

## Empfehlung

**C „Punkt mit Grat“ als Zeichen**, A als zweite Wahl.

Gründe:
- `DESIGN.md` baut die Seite um den Punkt. C macht daraus das Zeichen und braucht kein zweites Motiv. Der Gipfel bleibt dabei eine Andeutung, wie in `07-Marke.md` gewünscht.
- Favicon und Profilbild sind die Hauptaufgaben des Zeichens. Dort ist C am klarsten.

Dazu ein Vorschlag für die Kopfzeile: Dort bleibt die Wortmarke allein, so wie es der Gesamtplan vorsieht. Das Zeichen steht im Browser-Tab, im Profilbild und in Vorlagen. Zeichen und Wortmarke nebeneinander sind für Stellen ohne Website gedacht (E-Mail-Signatur, Angebote, Visitenkarte). So steht in der Kopfzeile nur ein blauer Punkt.

Wer den Berg deutlicher sehen will, nimmt A. B passt gut als Motiv für Bewegung, etwa wenn die Stufen nacheinander erscheinen.

## Verworfen

- Ein volles Dreieck, dessen Spitze der Punkt ist, war als vierter Entwurf geplant. Groß sieht es gut aus, klein wie das übliche Bild-Symbol (Berg mit Sonne) oder wie eine Figur.
- Höhenlinien von oben, also Ringe um den Punkt, wirken wie ein Auge oder eine Zielscheibe.
- Eine Serpentine war zu unruhig. Gestapelte Balken und eine Pyramide aus Blöcken sehen aus wie Diagramm-Symbole.
- Drei Punkte als Dreieck erinnern an einen Würfel, zwei Flanken in zwei Blautönen an ein Segelboot, eine Fläche mit schräger Kante an ein Haus.
- Ein Ring statt des vollen Punktes auf Dunkelblau würde das Erkennungszeichen verändern. Der Punkt bleibt überall ein voller Kreis.

## Einbau der gewählten Fassung (später, nach Maxis Wahl)

Neue Dateien in `assets/marke/`:

| Datei | Woraus | Wofür |
|---|---|---|
| `wortmarke-hell.svg`, `wortmarke-dunkel.svg` | `svg/wortmarke-…` | Kopfzeile und Fuß, falls die Wortmarke als Bild statt als Text gesetzt wird |
| `zeichen-hell.svg`, `zeichen-dunkel.svg` | `svg/<x>-zeichen-…` | Zeichen allein |
| `logo-hell.svg`, `logo-dunkel.svg` | `svg/<x>-logo-…` | Zeichen mit Wortmarke |
| `favicon.svg` | `svg/<x>-favicon-hell.svg` und `-dunkel.svg` in einer Datei, umgeschaltet über `prefers-color-scheme` | Browser-Tab |
| `favicon-32.png` | aus `favicon.svg` (helle Fassung), 32 × 32 | ältere Browser |
| `apple-touch-icon.png` | 180 × 180, volle Fläche ohne runde Ecken und ohne Durchsicht (iOS rundet selbst) | Startbildschirm |

`quelle/teile/kopf.html` verweist schon auf `/assets/marke/favicon.svg`, `favicon-32.png` und `apple-touch-icon.png`. Dort ist nichts zu ändern.

Weitere Stellen:
- `quelle/teile/kopfzeile.html` und `quelle/teile/fuss.html`: Die Wortmarke ist dort Text in Host Grotesk, ihr Punkt ist deshalb eckig. Für den runden Punkt entweder die SVG-Datei einsetzen oder den Punkt per CSS als Kreis zeichnen (`assets/css/geruest.css`, Klasse `wortmarke-punkt`).
- Die alten Dateien im Wurzelordner (`favicon.svg`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`) gehören zur alten Seite und werden erst beim Umschalten ersetzt.
- `DESIGN.md`: Abschnitt zur Kopfzeile um das gewählte Zeichen und die Regel für Dunkelblau ergänzen.
- Profilbilder für Instagram und LinkedIn als PNG (mindestens 800 × 800) aus dem Zeichen: eigene kleine Aufgabe nach der Wahl.

## Offen

- Der Punkt am Ende der Hauptüberschriften kommt aus der Schrift und ist eckig. Der Punkt im Logo ist rund. Das sollte einheitlich werden (Vorschlag: überall rund).
- Ähnliche Zeichen anderer Firmen wurden nicht recherchiert. Vor der endgültigen Wahl lohnt eine kurze Bildersuche und ein Blick ins Markenregister.
- PNG-Fassungen (Favicon 32, Apple-Symbol, Profilbilder) entstehen erst für den gewählten Entwurf.

## Neu erzeugen

Im Ordner `website`:

```
node stilprobe/logo/werkzeug/erzeugen.mjs
node stilprobe/logo/werkzeug/uebersicht.mjs
```

- `werkzeug/formen.mjs`: alle Maße und Formen (Raster 64 × 64, exakte Punkte). Hier wird geändert.
- `werkzeug/erzeugen.mjs`: schreibt die SVG-Dateien nach `svg/` (leert vorher nur die SVG-Dateien dort).
- `werkzeug/uebersicht.mjs`: schreibt `index.html`.
- `werkzeug/glyphen-800.json`: die Buchstaben „webgipfel.“ als Pfade aus `assets/schrift/host-grotesk-variabel.woff2`. Neu auslesen nur auf dem Mac: `swift stilprobe/logo/werkzeug/glyphen.swift assets/schrift/host-grotesk-variabel.woff2 800 "webgipfel." > stilprobe/logo/werkzeug/glyphen-800.json`

## Überarbeitung nach der Prüfung R1 (15.12.2026)

- **Entwurf C geändert** (in `werkzeug/formen.mjs`): Der Gipfel sitzt weiter rechts und tiefer (x 44, y 22 statt x 40, y 20 im 64er-Raster), die rechte Flanke ist steiler (3 : 2 statt 1 : 1). So liest sich das Zeichen als Berg und weniger als „nach oben“-Pfeil, auch bei 16 px. A und B bleiben unverändert zum Vergleich stehen.
- **Vorläufig eingebaut:** C liegt in `assets/marke/` (Zeichen, Wortmarke, Zeichen mit Wortmarke, je hell und dunkel, `favicon.svg` mit Umschaltung für dunkle Browser-Leisten, `favicon-32.png`, `apple-touch-icon.png` 180 px ohne Durchsicht, `profilbild-dunkel.png` und `profilbild-hell.png` 800 px). Geschrieben von `werkzeug/marke.mjs`. Die endgültige Wahl trifft Maxi; ein Tausch ist nur `ENTWURF` in `marke.mjs` ändern und die zwei Skripte laufen lassen (siehe `werkzeug/LIESMICH.md`, „Logo und Symbole tauschen“).
- **Profilbild:** Standard ist die dunkle Fassung (hellweißes Zeichen auf Dunkelblau mit Rand). Die volle blaue Scheibe wirkte im runden Ausschnitt angeschnitten.
- **Zeichen und Wortmarke nebeneinander** (`logo-hell.svg`, `logo-dunkel.svg`) nur außerhalb der Website (Angebote, Rechnungen, Profile). In der Kopfzeile steht die Wortmarke allein, sonst stünden zwei blaue Kreise nebeneinander.
- **Runder Punkt auf der Website:** Wortmarke in Kopfzeile und Fuß und der Punkt der Hauptüberschrift sind jetzt Kreise (CSS in `assets/css/grund.css`, Maße wie hier: Durchmesser 184, Breite 224 je 1000).
- **Offen:** Bildersuche und Blick ins Markenregister (DPMA, EUIPO) vor der endgültigen Wahl, weil Kreis mit Bergform bei Outdoor-Marken verbreitet ist. Das kann nur ein Mensch verlässlich prüfen.
