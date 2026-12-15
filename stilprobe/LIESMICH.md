# Stilproben: was Maxi ansehen und entscheiden soll

Stand 15.12.2026, Ende von Phase 1 („Fundament“). Die Stilproben zeigen, womit ab Phase 2 alle Seiten gebaut werden. Sie werden nicht ausgeliefert (`stilprobe/` steht in `.vercelignore`) und sind für Google gesperrt (`noindex`).

## So öffnen Sie die Vorschau

Im Terminal, im Ordner `website`:

```sh
node .scratch/dev.mjs 8779
```

Dann im Browser die Adressen unten öffnen (Port 8779 oder der Port, den Sie angeben). Beenden mit Ctrl+C. Rote, gestrichelte Rahmen sind Platzhalter; sie erscheinen nur in der lokalen Vorschau.

| Adresse | Was Sie sehen |
|---|---|
| http://localhost:8779/stilprobe/ | **Die Bausteine.** Oben drei Beispiel-Abschnitte, wie die Startseite beginnen könnte (Einstieg, Leistungen, Ablauf, Projekte), darunter jeder Baustein auf hellem und dunklem Grund, am Ende Abschluss und Fuß. Am Rechner und am Handy ansehen (Fenster schmal ziehen). Das Menü öffnet sich oben rechts. |
| http://localhost:8779/stilprobe/logo/ | **Die drei Logo-Entwürfe** A „Winkel und Punkt“, B „Stufen“, C „Punkt mit Grat“, jeweils auf Grau, Hellweiß und Dunkelblau, als Favicon, Profilbild und am Ende im Vergleich. C ist vorläufig auf der Seite eingebaut. |
| http://localhost:8779/stilprobe/3d-test/ | **Der 3D-Einstieg** in drei technischen Fassungen (CSS-3D, eigenes WebGL2, Three.js), mit Bericht. Oben rechts zwischen den Fassungen wechseln, mit der Maus bewegen und scrollen. |
| http://localhost:8779/stilprobe/schriftvergleich | **Die Schriften** Inter, Host Grotesk und Geist im selben Ausschnitt, dazu vier Monospace-Schriften. |
| http://localhost:8779/stilprobe/grundlagen | **Farben, Schriftgrößen, Abstände, Formen**, helle und dunkle Abschnitte. |
| http://localhost:8779/stilprobe/geruest | Kopfzeile, Menü, Pfad-Anzeige, Handy-Knopf und Fuß auf einer Probe-Unterseite. |

Bilder dieser Seiten liegen auch in `~/Pictures/Bildschirmfotos/webgipfel-neubau/phase-1/` (16 Bilder, nummeriert).

## Was Sie entscheiden sollten

1. **Logo.** Empfehlung: **C „Punkt mit Grat“** (der Punkt aus der Wortmarke ist selbst das Zeichen, eine Gratlinie macht ihn zum Berg; bei 16 px am klarsten). Zweite Wahl A. Vor der endgültigen Wahl bitte eine Bildersuche und einen Blick ins Markenregister (DPMA, EUIPO) machen, weil ein Kreis mit Bergform bei Outdoor-Marken vorkommt. Ein Wechsel auf A oder B ist schnell gemacht (siehe `werkzeug/LIESMICH.md`, „Logo und Symbole tauschen“).
2. **3D-Weg.** Empfehlung: **CSS-3D.** Sieht genauso aus wie die WebGL-Fassungen, lädt am wenigsten (140 statt 246 KB am Handy) und die Überschrift bleibt das größte Element. Three.js erst, wenn echte 3D-Modelle gebraucht werden. Bitte einmal auf einem echten iPhone und einem älteren Android-Handy ansehen.
3. **Schrift.** Empfehlung: **Host Grotesk** für alles, **Geist Mono** für Zahlen und kleine technische Angaben. Inter wirkte im Vergleich am austauschbarsten. Wer die Monospace weniger nach Technik-Firma möchte: Spline Sans Mono ist im Vergleich zu sehen.

Weitere Punkte, die Ihr Ja brauchen:
- **Menü:** „English“ steht unten neben dem Knopf statt als achter Menüpunkt. So lassen oder als Menüpunkt?
- **Menü am Rechner:** Die rechte Hälfte bleibt leer. Sollen dort Adresse und E-Mail stehen?
- **Mauszeiger:** Statt der alten Farbumkehr wechselt der Punkt die Farbe passend zum Grund (Dunkelblau auf hell, Hellweiß auf Dunkelblau).
- **Nummern:** Die Labels „02 — LEISTUNGEN“ stehen nur noch auf der Startseite, die Leiste mit dem wandernden Punkt links am Rand ab 1200 px Breite.
- **Etiketten der Projekt-Karten** (Website, Landing Page) und das Panorama im Fuß.
