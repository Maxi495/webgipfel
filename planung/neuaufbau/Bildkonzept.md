# Bildkonzept

Stand 15.12.2026 (Phase 2, Aufgabe B). Gilt für alle Fotos und Videos der neuen Website. Regeln dazu: `website/DESIGN.md` („Bilder, Videos, Symbole“), `website/quelle/BAUSTEINE.md` (Nr. 16 „Medium“). Jede Datei steht mit Quelle und Lizenz in `website/Bildquellen.md`. Zur Auswahl für Maxi: `/stilprobe/bilder` (Quelle `website/quelle/seiten/stilprobe/bilder.html`).

## Die Bildwelt in einem Satz

Klare Luft über den Alpen und München im frühen oder späten Licht: kühl, ruhig, mit viel Himmel und einem klaren Motiv.

## Woran man ein passendes Bild erkennt

- **Licht:** Morgen, später Nachmittag, klarer Wintertag, leichter Dunst. Kein grelles Mittagslicht, keine Nacht mit Lichterketten, keine knalligen Sonnenuntergänge.
- **Farbe:** passt zu den vier Farben der Seite. Viel Blaugrau, Weiß, Schnee, Stein, gedämpftes Blau; warme Töne nur als schmaler Streifen (Abendlicht am Horizont). Keine gesättigten Grüns, kein Orange über die ganze Fläche, keine nachträglichen Filter.
- **Ausschnitt:** ein Motiv, viel ruhige Fläche (Himmel, Schnee, Wasser). Horizont eher tief. Bilder, die im 16 : 9- und im 4 : 5-Ausschnitt funktionieren, weil die Seite am Handy anders schneidet.
- **Ruhe:** keine Menschenmengen, keine Autos im Vordergrund, keine Werbung, keine lesbaren Marken oder Logos.
- **Berg subtil:** Der Berg steht für den Claim, er wird nicht ausgestellt. Ein großes Bergfoto gibt es nur auf „Über uns“, sonst Grat, Wolken, Weg, Licht. Kein Gipfelkreuz-Jubel, keine Gipfelstürmer-Pose.
- **München echt:** Frauenkirche, St. Maximilian, Isar, Dächer, Alpenkette hinter der Stadt (Föhn). Keine Postkarten-Klischees (Oktoberfest, Maßkrug, Lederhose, Brezn, Glockenspiel-Totale mit Touristen).
- **Material und Arbeit:** Details, die zeigen, dass etwas gebaut wird (Papier, Struktur, Licht auf Material), nur wo eine Leistungsseite davon lebt (3D, Logo, Inhalte).

## Ausgeschlossen

Gestellte Business-Stockfotos (Hände auf Tastatur, Meeting, Handschlag, Laptop im Café), fremde Menschen, die wie Team oder Kunden wirken (Menschen höchstens winzig und unerkennbar in der Landschaft), erkennbare KI-Bilder (zu glatt, zu symmetrisch, unlogisches Licht, Schrift im Bild), Wasserzeichen, Unsplash+ und redaktionelle Bilder, Bilder mit erkennbaren Marken oder Logos, Drohnen-Totalen mit Weitwinkel-Krümmung, HDR-Look.

## Technik

- AVIF und WebP, je Platz in den Breiten, die das Layout braucht (meist 640, 960, 1440, für volle Breite auch 1920). Name: `<seite>-<motiv>-<breite>.<format>`, z. B. `ueber-uns-grat-1440.avif`.
- Seitenverhältnisse nur 3 : 2, 4 : 5, 16 : 9, 1 : 1 (Baustein „Medium“). Der Ausschnitt ist in der Datei schon gesetzt, damit der Browser nichts verschenkt.
- Kein Foto steht im ersten Bildschirm über der Hauptüberschrift; im ersten Bildschirm ist die `h1` das größte Element. Fotos unterhalb laden verzögert.
- Videos: 6 bis 10 Sekunden, stumm, als Schleife geschnitten, H.264, höchstens etwa 1,2 MB, 1280 × 720, mit Standbild (AVIF/WebP) aus dem ersten Bild. Sie starten erst im Bild und haben den Knopf „Video anhalten“ (Baustein „Medium“).
- Keine Farbfilter, keine Schleier, kein Text auf Fotos (DESIGN.md). Erlaubt ist nur, was jede Bildbearbeitung braucht: Ausschnitt, Größe, Kompression.

## Platzliste

| Nr. | Seite | Platz und Zweck | Format | Motiv |
|---|---|---|---|---|
| F1 | Über uns | großes Bergfoto, steht für den Claim | 16 : 9 (Handy 4 : 5) | Alpenkette oder Grat in klarem, kühlem Licht |
| F2 | Über uns | München 1: woher webgipfel kommt | 4 : 5 | Stadt mit Alpenkette dahinter (Frauenkirche) |
| F3 | Über uns | München 2 | 3 : 2 | Frauenkirche und Dächer der Altstadt |
| F4 | Über uns | München 3, kleiner | 3 : 2 | Isar mit St. Maximilian oder Brücke, ruhig |
| F5 | Ablauf | Weg vom ersten Schritt zum Gipfel | 16 : 9 | Pfad oder Grat, der nach oben führt |
| F6 | Kontakt | ruhiges Bild neben dem Formular (nur ab 900 px) | 4 : 5 | Isar oder Lehel im Morgenlicht (Büro-Adresse liegt im Lehel) |
| F7 | Projekte | Übergang zu den Karten, steht für Gebautes | 16 : 9 | Architektur-Detail mit klarer Struktur (Olympiapark-Dach) |
| F8 | 3D | Form, Volumen, Licht | 3 : 2 | Berg-Relief im Streiflicht oder Struktur, die räumlich wirkt |
| F9 | Texte, Fotos, Videos | Arbeit mit Bildern | 3 : 2 | Kamera- oder Objektiv-Detail, ohne lesbare Marke |
| F10 | Logo | Material der Marke | 3 : 2 | Papier, Prägung, Muster auf Karton |
| V1 | Über uns | Video: Wolken ziehen über einen Grat | 16 : 9 | Zeitraffer, ruhig |
| V2 | Kontakt oder Über uns | Video: die Isar fließt | 16 : 9 | Wasser mit Steinen, kein Ufer mit Menschen |
| V3 | Über uns oder Ablauf | Video: München am Morgen | 16 : 9 | Stadt im Dunst, langsame Bewegung |

Nicht vorgesehen: Fotos auf Startseite, Leistungsübersicht, Websites, Landing Pages, Onlineshops, SEO, Werbeanzeigen, KI-Lösungen, Betreuung, FAQ, Assistent. Dort tragen nachgebaute Oberflächen, Projekt-Showreels und Symbole mehr als ein Stimmungsbild. Die Startseite hat die 3D-Szene und die Showreels.

Welche Kandidaten es je Platz gibt und welcher empfohlen ist, steht in `/stilprobe/bilder` und unten unter „Auswahl“.

## Auswahl

Empfehlung je Platz (fertig in `website/assets/bild/foto/` bzw. `assets/video/`). Die zwei weiteren Kandidaten stehen auf `/stilprobe/bilder`. Urheber und Links: `website/Bildquellen.md`.

| Nr. | Empfehlung | Dateien | Warum |
|---|---|---|---|
| F1 | Zugspitze, Danny Giebe (Unsplash) | `ueber-uns-berg-*` (16 : 9), `ueber-uns-berg-hoch-*` (4 : 5, Handy) | kühles Licht, ein Motiv, ruhig |
| F2 | München mit Alpen vom Olympiaberg, Julian Ostarek | `ueber-uns-muenchen-alpen-*` | Stadt und Berge zusammen, weiches Licht |
| F3 | Frauenkirche über der Altstadt, Aleksey Rusov | `ueber-uns-frauenkirche-*` | sofort erkennbar, keine Menschenmenge |
| F4 | Isar mit St. Maximilian, Jan Antonin Kolar | `ueber-uns-isar-*` | Isar und Kirche in einem Bild, Herbstlaub nur als Streifen |
| F5 | Pfad zum Gipfel, Carter Bilawchuk | `ablauf-weg-*` | zeigt den Weg; Ort in den USA (Higgsfield-Vorschlag 2 oder eigenes Foto) |
| F6 | Haidhausen im Schnee, Julian Ostarek | `kontakt-stadt-*` | viel ruhiger Himmel; Alternative: Isar-Video V2 |
| F7 | Dach des Olympiaparks, Michael Kroul | `projekte-dach-*` | Struktur, Münchner Ort, kein Mensch |
| F8 | Schneerelief im Streiflicht, Alexander Savonin | `3d-relief-*` | wirkt räumlich, hell |
| F9 | Objektiv in Nahaufnahme, Wioson JIANG | `inhalte-objektiv-*` | ohne Marke, ruhig |
| F10 | Büttenpapier, Karen Bullaro | `logo-papier-*` | hell, fast nur Fläche |
| V1 | Wolken am Berg (Pexels 29443420) | `ueber-uns-wolken-grat.mp4` + Standbild | langsam, kühl |
| V2 | Isar im Winter (Pexels 35924298) | `kontakt-isar.mp4` + Standbild | graues Winterlicht |
| V3 | Flug über Isar und St. Maximilian (Pexels 32910706) | `ueber-uns-muenchen-morgen.mp4` + Standbild | München erkennbar; Grün kräftig, Licht mittags (Higgsfield-Vorschlag 4) |

Gründer-Porträts: `ueber-uns-portrait-maximilian-*`, `ueber-uns-portrait-alexander-*` (aus dem Bestand, unverändert, übergangsweise).

Breiten: halbe Spalte 480/960/1440 (4 : 5 nur 480/960), volle Breite 640/960/1440/1920, Video-Standbilder 640/960/1280. Fotos stehen nie im ersten Bildschirm, darum gibt es keine Vorlade-Fassung.
