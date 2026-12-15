# Higgsfield-Vorschläge

Stand 15.12.2026 (Phase 2, Aufgabe B). Für Plätze, an denen es kein wirklich gutes freies Bild gibt. Hier wurde nichts erzeugt und nichts bezahlt: Maxi entscheidet und erzeugt selbst. Bildwelt und Regeln: `Neuaufbau/Bildkonzept.md`.

## Wichtig vorab

- Erzeugte Bilder gelten auf der Website als KI-Bilder. Sie dürfen nur rein, wenn man es ihnen nicht ansieht (Gesamtplan). Darum lieber ein echtes Foto mit kleinen Schwächen als ein glattes KI-Bild.
- Vor der Nutzung in den Higgsfield-Bedingungen nachsehen, ob die gewerbliche Nutzung im gewählten Tarif erlaubt ist. In `website/Bildquellen.md` als „erzeugt mit Higgsfield, Modell, Datum, Prompt“ eintragen.
- Keine Menschen, keine Schrift, keine Logos im Bild. Keine echten Gebäude so erzeugen, dass sie falsch aussehen (Frauenkirche mit falschen Türmen fällt jedem Münchner auf). Darum sind München-Motive unten bewusst unscharf oder aus der Ferne gedacht.
- Ausgabe in der größten Auflösung, danach wie alle Fotos zuschneiden (Werkzeug-Notiz am Ende).

## Woran man ein KI-Bild erkennt (prüfen, bevor es reinkommt)

- zu glatte Flächen, Wachs-Haut bei Stein und Schnee, keine Körnung
- Licht kommt aus zwei Richtungen, Schatten passen nicht
- Linien, die ins Nichts laufen (Geländer, Wege, Dachkanten), doppelte Gipfel, symmetrische Bergketten
- Schrift oder Zeichen, die fast lesbar sind
- zu viel Kontrast und Farbe („HDR-Look“), Himmel wie gemalt

Hilft dagegen: Kamera und Objektiv nennen, leichte Körnung, flaches Licht, etwas Dunst, unperfekter Ausschnitt.

## 1. Kontakt: Lehel am frühen Morgen (Platz F6)

Heute empfohlen ist ein echtes Foto aus Haidhausen. Das Büro liegt aber im Lehel; ein Bild aus der Seitzstraße oder vom nahen Isarufer gibt es frei nicht in guter Qualität. Besser als KI: Maxi oder Aleksandar fotografieren an einem klaren Wintermorgen selbst (Handy reicht, Hochformat, kein Mensch, keine Autos im Vordergrund).

Falls doch erzeugt:

- Format: 4 : 5, Hochformat
- Prompt: `Early winter morning on the Isar river embankment in Munich, Lehel district, view across calm grey-blue water to bare trees and a row of old pale stone buildings in soft haze, low sun just above the rooftops, cool muted colours, a thin strip of warm light on the horizon, lots of quiet sky, no people, no cars, no text, shot on a full-frame camera with a 50 mm lens at f/5.6, natural film grain, slightly underexposed, documentary photography`
- Negativ (falls möglich): `people, cars, signs, text, logo, HDR, oversaturated, fantasy, symmetrical, painting`
- Hinweis: Keine bekannten Gebäude verlangen. Ergebnis neben das Haidhausen-Foto legen und ehrlich vergleichen.

## 2. Ablauf: Weg zum Gipfel in den bayerischen Alpen (Platz F5)

Das empfohlene Foto (Pfad zum Gipfel) stammt aus den USA. Schöner wäre ein Weg in den Voralpen, etwa ein Grat wie am Herzogstand. Auch hier gilt: Ein eigenes Foto bei der nächsten Bergtour ist die beste Lösung.

- Format: 16 : 9
- Prompt: `A narrow gravel hiking path leading up a grassy ridge in the Bavarian Prealps towards a rounded limestone summit, late autumn, pale dry grass, a few patches of early snow, overcast sky with soft diffuse light, cool grey and muted blue tones, path starts in the lower foreground and disappears near the top, no hikers, no summit cross, no signs, landscape photography, 35 mm lens, f/8, subtle film grain, natural colours`
- Hinweis: Der Weg muss logisch verlaufen (keine Brüche, keine doppelten Wege). Kein Gipfelkreuz.

## 3. Logo: Prägung auf Papier (Platz F10)

Freie Papierbilder gibt es, aber keines mit einer echten Prägung, die zum Thema Marke passt. Eine leere, blinde Prägung (ohne Zeichen) wirkt glaubwürdig.

- Format: 3 : 2
- Prompt: `Close-up of thick white cotton paper with a blind emboss of a small simple round dot shape, raking light from the left showing the paper texture and the soft relief, very shallow depth of field, white and light grey tones only, minimal, no text, no letters, product photography, macro lens 100 mm, f/4, natural grain`
- Hinweis: Auf keinen Fall Buchstaben oder ein Logo erzeugen lassen (das wäre eine falsche Marke). Der Punkt passt zum Logo-Gedanken, bleibt aber neutral.

## 4. Video: München im Morgendunst (Platz V3)

Das empfohlene Pexels-Video zeigt München bei klarem Mittagslicht mit kräftigem Grün. Die Bildwelt wünscht sich Dunst und frühes Licht. Ein erzeugtes Video mit echten Münchner Gebäuden wird kaum stimmen; darum nur eine Totale ohne erkennbare Einzelbauten.

- Format: 16 : 9, 8 Sekunden, ohne Ton
- Prompt: `Slow, steady aerial drift over a European city of red-tiled roofs at sunrise, thin morning haze, distant snow-capped Alps on the horizon, cool blue-grey light with a narrow band of warm light near the horizon, no recognisable landmarks in the foreground, no people visible, no text, realistic drone footage, gentle constant motion, no cuts`
- Hinweis: Auf flackernde Dächer und „wandernde“ Gebäude achten; das verrät KI sofort. Danach mit dem Werkzeug aus Aufgabe B zur Schleife schneiden.

## Werkzeug-Notiz

Zuschnitt und Umwandlung wie bei den Fotos (AVIF und WebP in 480/960/1440 bzw. 640/960/1440/1920, Videos 1280 × 720, 8 s, stumm, höchstens etwa 1,2 MB). Skripte: `Material/Neuaufbau/Bilder/werkzeug/bild.sh` (Ausschnitt und Größen) und `video.sh` bzw. `video2.sh` (Schleife); Originale nach `Material/Neuaufbau/Bilder/original/`.
