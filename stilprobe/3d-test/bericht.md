# 3D-Test: Einstieg der Startseite

Stand 14.12.2026 · Phase 1 · nur lokale Stilprobe (`stilprobe/` wird nicht ausgeliefert)

## Kurzfassung

Dieselbe Szene ist dreimal gebaut: mit **CSS-3D**, mit **eigenem WebGL2-Code** und mit **Three.js**. Alle drei sehen gleich aus (Bilder unten), reagieren gleich auf Maus und Scrollen und halten das Tempo-Ziel: Die Überschrift „Vom ersten Schritt zum Gipfel.“ ist in allen Fassungen das größte Element, am Handy nach **0,72 s**, am Rechner nach **0,1 s**.

**Empfehlung: CSS-3D.** Gleiches Aussehen bei der kleinsten Datenmenge (2,9 KB Skript statt 111 KB bei Three.js), das Standbild ist schon die fertige Szene, kein Wechsel von Bild zu Canvas, keine Abhängigkeit von WebGL. Der eigene WebGL2-Code bleibt als Ersatz bereit: Er hat dieselbe Schnittstelle und liest dieselben Werte, ein Tausch betrifft eine Zeile. Three.js lohnt sich erst, wenn echte 3D-Modelle dazukommen (z. B. Produktmodelle auf der Leistungsseite 3D).

## Was gebaut ist

| Datei | Inhalt |
|---|---|
| `css3d.html`, `webgl.html`, `three.html` | vorläufiger Einstieg mit echter Überschrift, Leistungszeile, beiden Knöpfen, Sicherheiten-Zeile und Szene; CSS liegt in der Seite. Erzeugt mit `node stilprobe/3d-test/bauen.mjs` aus `vorlage.html` und `einstieg.css`. |
| `einstieg.css` | Aufbau des Einstiegs und **Lage der fünf Geräte als CSS-Variablen** (`--x`, `--y`, `--z`, `--b`, `--ry`, `--rx`; Einheit Prozent der Bühnenbreite). Das ist zugleich das Standbild ohne JavaScript und die Vorlage für die WebGL-Fassungen. |
| `szene/kern.js` | gemeinsamer Kern: liest die Lage aus dem CSS, rechnet die Haltung aus Zeiger und Scrollen, steuert das Zeichnen (nur bei Bedarf, Pause außerhalb des Bildes und in verdeckten Tabs, Stopp bei „Bewegung reduzieren“). |
| `szene/css3d.js` | Fassung CSS-3D: setzt drei CSS-Variablen an der Gruppe. |
| `szene/webgl.js`, `szene/geraet-shader.js` | Fassung WebGL2 ohne Bibliothek, ein Shader für Rahmen, Ecken und Bild. |
| `szene/three.js` | Fassung Three.js mit demselben Shader. |
| `lib/three-teil.min.js`, `lib/LICENSE-three.txt`, `lib/three-eingang.js` | Teilpaket von Three.js r187 (MIT-Lizenz): nur WebGLRenderer, Scene, PerspectiveCamera, Mesh, PlaneGeometry, ShaderMaterial, Texture. 537 KB statt rund 2,1 MB für die ganze Bibliothek, 106 KB mit Brotli. |
| `bild/` | Aufnahmen der fünf Projektseiten, oberer Bereich, WebP: Rechner 1120 × 700 und 640 × 400, Handy 360 × 780 und 240 × 520. |
| `bericht-bilder/` | Bilder zu diesem Bericht. |

**Schnittstelle (alle drei Fassungen gleich):** `erstelleSzene(buehne)` gibt `{ starten(), anhalten(), abbauen() }` zurück. `buehne` ist das Element mit `data-szene`. Die Seite lädt das Modul erst nach dem Laden der Seite in einer ruhigen Minute (`requestIdleCallback`) und bei „Bewegung reduzieren“ gar nicht.

**Szene:** fünf Geräte (Rechner: MAT Elektrotechnik, Kontorhaus, Isarwave; Handy: SCHLOTZ, Ladehof) als flache Flächen mit dunkelblauem Rahmen, 8-px-Ecken außen, 4-px-Ecken am Bild. Keine Schatten, keine Spiegelung, kein Licht, keine Verläufe; nur die Projektansichten bringen ihre eigenen Farben mit. Die Gruppe ist leicht zur Überschrift gedreht. Maus: Die Gruppe neigt sich bis etwa 7 Grad zum Zeiger. Scrollen: Die Gruppe kippt weiter und die Geräte rücken in der Tiefe auseinander. Alles läuft weich nach und steht still, sobald sich nichts bewegt. Am Handy gibt es keine Zeigerreaktion und nur die Hälfte der Bewegung.

## Messaufbau

- Chrome 159 ohne Fenster, über die DevTools-Schnittstelle (Skript `messen.mjs` im Arbeitsordner), leerer Zwischenspeicher bei jedem Lauf, je **3 Läufe, Median**.
- Eigener Messserver auf Port 8774, der wie Vercel mit **Brotli** komprimiert (der Vorschau-Server `.scratch/dev.mjs` komprimiert nicht).
- **Rechner:** 1440 × 900, Pixeldichte 2, keine Drosselung.
- **Handy:** 390 × 844, Pixeldichte 3, Touch, **Prozessor 4-fach gedrosselt**, **langsames Mobilnetz** mit den Lighthouse-Werten für DevTools-Drosselung (562,5 ms Wartezeit je Anfrage, 1,47 Mbit/s).
- **Bewegungsfolge** nach dem Start der Szene: Rechner 6 s Mausbewegung über den ganzen Bildschirm mit Mausrad nach unten und wieder nach oben; Handy vier Wisch-Gesten (450 und 300 px hinunter und hinauf, etwa 5 s).
- **Grafik:** ANGLE (Apple, ANGLE Metal Renderer: Apple M5). Die Grafik ist also die eines aktuellen Mac, auch in der Handy-Emulation.

## Messwerte

### Rechner (1440 × 900, ohne Drosselung)

| | CSS-3D | WebGL2 | Three.js |
|---|---|---|---|
| Übertragen (Brotli), Anfragen | 173 KB, 11 | 176 KB, 12 | 279 KB, 13 |
| Unkomprimiert | 190 KB | 195 KB | 719 KB |
| davon Skript der Szene (Brotli) | 2,9 KB | 5,2 KB | 111 KB |
| Größtes Element (LCP) | Überschrift `h1`, 80 ms | Überschrift `h1`, 104 ms | Überschrift `h1`, 92 ms |
| Szene bewegt sich ab | 65 ms | 168 ms | 162 ms |
| Lange Aufgaben beim Laden (blockiert) | 0 (0 ms) | 1 (14 ms, längste 64 ms) | 0 (0 ms) |
| Bildrate in der Bewegungsfolge | 60 | 60 | 60 |
| Bilder über 20 ms | 0 % | 0 % | 0 % |
| Hauptstrang-Last während der Bewegung | 4,0 % | 2,2 % | 2,8 % |
| davon Stil und Layout | 115 ms in 6 s | 0 | 0 |
| JavaScript-Speicher | 0,6 MB | 1,3 MB | 2,5 MB |

### Handy (390 × 844, Prozessor 4-fach gedrosselt, langsames Mobilnetz)

| | CSS-3D | WebGL2 | Three.js |
|---|---|---|---|
| Übertragen (Brotli), Anfragen | 140 KB, 11 | 143 KB, 12 | 246 KB, 13 |
| Unkomprimiert | 156 KB | 162 KB | 685 KB |
| Größtes Element (LCP) | Überschrift `h1`, **720 ms** | Überschrift `h1`, **720 ms** | Überschrift `h1`, **720 ms** |
| Seite geladen (load) | 2,28 s | 2,29 s | 2,29 s |
| Szene bewegt sich ab | 3,47 s | 3,59 s | 4,21 s |
| Lange Aufgaben beim Laden (blockiert) | 0 (0 ms) | 1 (8 ms, längste 58 ms) | 2 (39 ms, längste 89 ms) |
| Bildrate in der Bewegungsfolge | 60 | 60 | 60 |
| Bilder über 20 ms | 0 % | 0 % | 0 % |
| Hauptstrang-Last während der Bewegung | 5,4 % | 1,3 % | 1,6 % |
| davon Stil und Layout | 384 ms in 5 s | 0 | 0 |
| JavaScript-Speicher | 0,6 MB | 1,3 MB | 3,1 MB |

**Mit „Bewegung reduzieren“ (Handy):** alle drei Fassungen gleich, 137 KB in 9 Anfragen, kein Skript der Szene wird geladen, LCP Überschrift bei 0,72 s.

**Grafikspeicher (gerechnet, nicht gemessen):** WebGL2 und Three.js am Rechner rund 11 MB für die Bilder (mit Mipmaps) und rund 45 bis 70 MB für das Canvas (2332 × 2416 Pixel bei Pixeldichte 2, weil das Canvas rundum 25 % größer ist als die Bühne, damit beim Drehen nichts abgeschnitten wird). Am Handy rund 5 MB Bilder und rund 8 MB Canvas (Pixeldichte auf 1,5 begrenzt). CSS-3D braucht nur Ebenen in der Größe der fünf Geräte, geschätzt unter 10 MB.

**Woher die Unterschiede kommen:**
- Die 720 ms am Handy sind fast nur Netz: HTML mit eingebettetem CSS in einer Anfrage, die Überschrift erscheint in der Ersatzschrift, bevor Bilder oder Schrift da sind.
- „Szene bewegt sich ab“ ist am Handy spät, weil alle Fassungen absichtlich erst nach dem Laden der Seite starten. Danach braucht jedes Modul eigene Anfragen mit je 562 ms Wartezeit. Three.js lädt zusätzlich 106 KB und braucht mit gedrosseltem Prozessor eine lange Aufgabe von etwa 90 ms zum Einlesen.
- Am Rechner steckt der größte Teil der Datenmenge in den Bildern (Pixeldichte 2, Rechner-Ansichten in 1120 px). Die Schrift Geist Mono (23 KB) lädt hier nur wegen der Test-Leiste oben rechts.

### Wie belastbar ist die Bildrate?

Wenig. Gemessen wurde auf einem Mac mit Apple-M5-Grafik; die Drosselung bremst nur den Hauptstrang, nicht die Grafik und nicht das Zusammensetzen der Ebenen. Deshalb zeigen alle Fassungen 60 Bilder je Sekunde. Aussagekräftiger ist die **Last auf dem Hauptstrang**: CSS-3D rechnet bei jeder Bewegung Stil und Ebenen neu (5,4 % am gedrosselten Handy), WebGL2 und Three.js nur ein paar Matrizen (1,3 bis 1,6 %). Beides ist wenig. Ob ältere Handys flüssig bleiben, zeigt nur ein Test auf echten Geräten (iPhone mit Safari, ein älteres Android mit Chrome), den Maxi und Aleks laut Plan ohnehin machen.

## Aussehen im Vergleich

Standbild, links CSS-3D, Mitte WebGL2, rechts Three.js (1440 px breit):

![Standbild der drei Fassungen](bericht-bilder/vergleich-standbild.webp)

Nach Mausbewegung nach rechts unten und 300 px Scrollen, gleiche Reihenfolge:

![Bewegte Haltung der drei Fassungen](bericht-bilder/vergleich-bewegt.webp)

Nahaufnahme bei Pixeldichte 2: In CSS-3D wird kleine Schrift in gedrehten Ansichten etwas weicher, in WebGL2 und Three.js bleibt sie schärfer (Mipmaps und anisotrope Filterung). Aus normaler Entfernung fällt das kaum auf.

![Nahaufnahme der Kanten](bericht-bilder/vergleich-nah.webp)

Ganzer Einstieg am Rechner und am Handy (am Handy von links: Three.js, CSS-3D, WebGL2, danach dieselben mit „Bewegung reduzieren“):

![Einstieg am Rechner](bericht-bilder/rechner-1440.webp)

![Einstieg am Handy](bericht-bilder/handy-390.webp)

## Vor- und Nachteile

| | CSS-3D | WebGL2 (eigener Code) | Three.js |
|---|---|---|---|
| **Tempo** | kleinste Menge, startet am schnellsten; etwas mehr Arbeit im Hauptstrang beim Bewegen | fast so klein, sehr wenig Arbeit beim Bewegen | +106 KB, am Handy rund 0,7 s später in Bewegung und eine lange Aufgabe von ~90 ms |
| **Aussehen** | gleich; kleine Schrift in gedrehten Ansichten minimal weicher | gleich; etwas schärfer | gleich wie WebGL2 |
| **Pflege** | Lage und Bewegung stehen in CSS, Skript 930 Byte plus Kern | eigener Grafik-Code (Shader, Texturen, Kontextverlust), braucht Fachwissen | bekannte Bibliothek, aber Teilpaket muss bei Updates neu gebaut werden (Webpack und Terser aus einem anderen Projekt) |
| **Barrierefreiheit** | Bild-Element mit Beschreibung, echte Bilder im Code | gleich (Canvas ist für Bildschirmleser verborgen) | gleich |
| **Risiko auf alten Handys** | gering: CSS-3D läuft seit vielen Jahren überall; bekannte Safari-Eigenheiten bei 3D-Ebenen auf echten iPhones prüfen | ohne WebGL2 (z. B. iOS vor 15) oder bei Kontextverlust bleibt das Standbild stehen | wie WebGL2, dazu mehr Speicher und längeres Einlesen |
| **Erweiterbar** | nur flache Flächen | eigene Effekte möglich, alles selbst | echte Modelle, Licht, Material, Lader |

## Empfehlung

**CSS-3D für die Startseite.** Gründe:
1. Gleiches Aussehen wie die WebGL-Fassungen, weil die Szene ohnehin nur aus flachen Flächen besteht (Flach-Regel aus DESIGN.md).
2. Kleinste Datenmenge und schnellster Start, keine lange Aufgabe beim Laden.
3. Das Standbild ist schon die Szene. Es gibt keinen Wechsel von Bildern zu Canvas, der auf alten Geräten flackern oder scheitern kann, und ohne JavaScript ist alles da.
4. Kein Grafikkontext, kein Kontextverlust, wenig Grafikspeicher.
5. Am einfachsten zu pflegen: Lage der Geräte und Blickwinkel stehen als Werte in `einstieg.css`.

Der eigene WebGL2-Code ist der Ersatz, falls echte Geräte zeigen, dass CSS-3D auf einem wichtigen Browser unsauber aussieht. Three.js kommt erst in Frage, wenn echte 3D-Modelle nötig sind, etwa auf der Leistungsseite 3D.

## Beim Einbau in die Startseite beachten

1. **Tempo-Regel:** Kein Gerätebild darf größer sein als die Hauptüberschrift, sonst wird es zum größten Element und die Ladezeit am Handy steigt auf fast 2 s (gemessen, als das MAT-Bild am Handy noch 54 000 Pixel² groß war und die Überschrift nur 33 000). Am Handy deshalb kleinere Geräte und über `<picture>` höchstens die 640-px- bzw. 240-px-Bilder.
2. **CSS in die Seite**, Überschrift ohne Warten auf JavaScript, Schrift mit `swap` (so umgesetzt; gemessen 0,72 s am Handy).
3. **Start der Szene:** Für CSS-3D kann das Modul schon nach dem Aufbau der Seite starten statt nach `load`, oder das kleine Skript wird in die Seite gelegt. Das spart am Handy geschätzt 1,5 bis 2,5 s bis zur ersten Bewegung, weil die Szene die Bilder nicht braucht, um sich zu bewegen.
4. **Kein Dauerschweben:** Die Szene bewegt sich nur auf Maus und Scrollen und steht sonst still (DESIGN.md verbietet Endlosschleifen). Zeichnen nur bei Bedarf, Pause außerhalb des Bildes und in verdeckten Tabs ist im Kern eingebaut.
5. **„Bewegung reduzieren“:** Das Skript wird nicht geladen, das Standbild bleibt. Schaltet jemand die Einstellung während des Besuchs ein, kehrt die Szene in die Ausgangslage zurück und hält an.
6. **Bildschirmleser:** Die Szene ist ein Bild mit Beschreibung (`role="img"`, `aria-label` mit den fünf Projektnamen, MAT als Kundenprojekt und die übrigen als Designreferenzen benannt), die Bilder darin haben leeren Alternativtext. Die Szene ist nicht bedienbar (`pointer-events: none`) und nimmt keinen Fokus.
7. **Referenz-Regel:** In der Szene stehen nur die Projektnamen, keine Auftraggeber, Ergebnisse oder Hinweise auf Kundenarbeit. Tonwert ist nicht dabei.
8. **Aufnahmen erneuern**, sobald die Referenzseiten repariert sind (Skript `projekte-aufnehmen.mjs` im Arbeitsordner; es wartet 4,5 s auf die Einblendungen und blendet Cookie-Hinweise aus).
9. **Für WebGL-Fassungen**, falls doch: `<img>` mit `srcset` meldet eine umgerechnete Breite (`naturalWidth`); Three.js legt die Textur dann falsch an und zeigt Schwarz. Lösung im Code: eigenes Bild-Objekt aus `currentSrc`. Das Canvas braucht `max-width: none`, weil `grund.css` Canvas auf 100 % begrenzt. Den Rand des Canvas (25 %) für den Einbau kleiner wählen, das spart Grafikspeicher.
10. **Auf echten Geräten prüfen:** iPhone mit Safari (3D-Ebenen, Scrollen mit Nachlauf), älteres Android, Firefox am Rechner.
11. **Nachtrag nach den Prüfungen R1 bis R3 (15.12.2026):**
    - **Anordnung:** Die Geräte stehen jetzt als ansteigende Linie von links unten nach rechts oben, wie Stufen zum Gipfel; MAT steht oben, vorn und am größten. Weniger Überdeckung, je höher desto näher. Am Handy nur drei Geräte (MAT und die zwei Handys), alle ganz im Bild; die zwei Rechner Kontorhaus und Isarwave sind dort ausgeblendet und laden ihre Bilder nicht (`loading="lazy"`). `kern.js` lässt ausgeblendete Geräte aus der Szene weg, sonst warteten die WebGL-Fassungen auf Bilder, die nie laden (am Handy geprüft: alle drei Fassungen laufen, Konsole leer). Alle Werte stehen weiter nur in `einstieg.css`.
    - **Aufbau des Einstiegs:** Der Baustein „Einstieg“ (`quelle/BAUSTEINE.md`, Nr. 2) übernimmt den Aufbau dieses Tests: Überschrift und Knöpfe links, Bühne rechts über die volle Höhe. Die Szene kommt in Phase 2 in die `einstieg-buehne`.
    - **Hauptüberschrift steht still:** Die Startseite animiert die `h1` nicht (nur der Punkt setzt sich), sonst wird am Rechner ein Gerätebild zum größten Element.
    - **Beschreibung für Bildschirmleser:** „Das Kundenprojekt MAT Elektrotechnik und die vier Designreferenzen Kontorhaus, Isarwave, SCHLOTZ und Ladehof auf Rechner und Handy.“ So sind die Designreferenzen auch hier nicht als Kundenarbeit beschrieben.
    - **Bewegung am Handy sparsamer rechnen:** Beim Einbau `--dgx`, `--dgy` und `--spreizung` mit `@property` (`inherits: false`) anmelden oder die Drehung direkt als `transform` an die Gruppe schreiben. Heute erben alle fünf Geräte die Werte und werden bei jedem Bild neu berechnet (384 ms Stil und Layout in 5 s am Handy).
    - **Werkzeuge** enthalten keine festen Pfade mehr: `server-br.mjs` findet den Ordner selbst, die Pack-Skripte nehmen `node_modules` aus der Umgebungsvariable `NODE_MODULES`.
    - **Nachgemessen (Prüfung R2, Lighthouse-Standard):** CSS-3D am Handy LCP 0,62 s (h1), 140 KB, TBT 0 ms; Three.js LCP 0,62 s, 246 KB, TBT 49 ms. Die Empfehlung CSS-3D bleibt.

## Eigene Entscheidungen in diesem Test

- Geräte als flache Flächen mit dunkelblauem Rahmen, ohne Fuß, Tastatur oder Ampel-Punkte: wirkt ruhiger und hält sich an „keine Fensterrahmen mit Ampel-Punkten“ aus DESIGN.md.
- Verteilung: drei Rechner (MAT, Kontorhaus, Isarwave) und zwei Handys (SCHLOTZ, Ladehof); MAT vorn und am größten, weil es das einzige echte Kundenprojekt ist.
- Keine Bewegung ohne Eingabe (kein Schweben im Leerlauf), weil DESIGN.md Endlosschleifen verbietet.
- Am Handy keine Reaktion auf Neigen des Telefons (bräuchte eine Erlaubnis-Abfrage) und nur halbe Bewegung beim Scrollen.
- WebP statt AVIF, weil AVIF bei diesen Aufnahmen nicht kleiner war (Isarwave: 97 KB statt 78 KB) und eine Datei je Größe die Pflege einfacher macht.
- Three.js r187 aus dem vorhandenen Projekt `Kunden/MAT-elektro technik/node_modules` übernommen (nichts heruntergeladen) und mit Webpack und Terser aus demselben Projekt auf die nötigen Teile verkleinert.
- In den WebGL-Fassungen glättet der Shader die Kanten selbst, die eingebaute Kantenglättung ist aus; das spart Grafikspeicher ohne sichtbaren Unterschied.
- Die Knöpfe sind schlichte Platzhalter ohne den geplanten Hover (den Baustein baut F3); die Kopfzeile hat eine Test-Leiste zum Wechseln der Fassungen statt des Menüs.
