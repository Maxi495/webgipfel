# 03 Designsystem

Stand: 13.12.2026, geklärt mit Maxi in 22 Fragen (Protokoll unten).

## Vorgaben von Maxi

- Das **bestehende Designsystem grob behalten** (`../website/DESIGN.md`).
- **Farben etwas anders:** Weiß wird zu einem **cremigen Grau**, das Dunkelblau wird ein **schlichteres Dunkelblau**.
- **Vier Farben, nicht mehr**, wie bei dept.global.
- **Orientierung an linksderisar.com** für Designsystem, Animation, Schrift, Hover-Effekte und alles Weitere. **Auf keinen Fall kopieren oder eins zu eins übernehmen, nur orientieren.**

## Kurzfassung

Vier Farben: **Grau** als Grund, **Hellweiß** für Karten, **Alpenblau** (gedämpft) für Betonung, **Dunkelblau** als Akzent für Hauptknöpfe und dunkle Abschnitte. Schwarz gibt es nur für Text. Schrift ist **Inter** (testweise, wie bei DEPT) mit **kräftig fetten Überschriften**, **nummerierten Labels** und einem **Monospace-Akzent** für technische Details. Die Bewegung ist **mittel wie heute**: Inhalte gleiten herein, eine **Nummern-Leiste** am Rand, **weiches Scrollen**, **Seitenübergänge**, der **eigene Mauszeiger** von heute und ganz oben ein **interaktiver Einstieg mit Projekten in 3D**. Die Flächen bleiben **flach**, Ecken und Knöpfe sind **leicht abgerundet (etwa 8 px)**.

## Farben

| Rolle | Name (Vorschlag) | Wert (Vorschlag) | Wofür |
|---|---|---|---|
| 1 | Grau | `#F0EFEC` | Grund der Seite, ersetzt Weiß. Eher neutral, nur ein Hauch Wärme. |
| 2 | Hellweiß | `#FAFAF8` | Karten und helle Flächen auf dem Grau, Text auf Dunkelblau. |
| 3 | Alpenblau, gedämpft | `#2F5B95` | Betonte Wörter, Links, Fokusrahmen auf hellen Flächen. Ruhiger als heute (`#1f5aa6`). |
| 4 | Dunkelblau, schlicht | `#1A2333` | Akzentfarbe: Hauptknöpfe, dunkle Abschnitte und Karten im Wechsel, Fußbereich. Ersetzt Night Ridge (`#0f3466`). |
| – | Textschwarz | `#111318` | Nur für Text. Zählt nicht zur Palette. Nebentext ist dasselbe Schwarz mit weniger Deckkraft, keine eigene Farbe. |

Die Werte sind Vorschläge. Endgültig werden sie, wenn wir sie im ersten Entwurf am Bildschirm sehen.

**Kontraste** (Mindestwert für normalen Text: 4,5 : 1):
- Text auf Grau 16,2 : 1, auf Hellweiß 17,8 : 1
- Alpenblau auf Grau 6,0 : 1, auf Hellweiß 6,6 : 1
- Hellweiß auf Dunkelblau 15,1 : 1, auf Alpenblau 6,6 : 1
- **Alpenblau auf Dunkelblau nur 2,3 : 1.** Auf dunklen Flächen deshalb kein Alpenblau für Text; Betonung dort über Hellweiß und abgeschwächtes Hellweiß.

**Regeln:**
- **Vier-Farben-Regel:** Auf webgipfels eigenen Flächen gibt es nur diese vier Farben plus Textschwarz. Keine Verläufe, keine weiteren Akzente.
- **Dunkelblau im Wechsel:** Einzelne Abschnitte und Karten sind bewusst dunkelblau und geben der Seite einen Rhythmus. Kein Hell-/Dunkel-Schalter.
- **Kundenwelten bleiben (aus dem heutigen System):** Farben in Referenzkarten und Referenzprojekten gehören dem Kunden und bleiben in ihrem Rahmen.

## Schrift

- **Inter**, testweise, wie bei DEPT (dort „Inter Variable“). Kostenlos (Open Font License), wird selbst gehostet. Ersetzt Inter Tight.
- **Überschriften kräftig fett** (etwa 700 bis 800), normal geschrieben, nicht in Großbuchstaben. Je größer die Schrift, desto enger der Zeichenabstand (Regel aus dem heutigen System).
- **Labels mit Nummern:** klein, Großbuchstaben, gesperrt, z. B. „01 — LEISTUNGEN“. Sie passen zur Nummern-Leiste am Rand.
- **Monospace-Akzent** für Zahlen und technische Details (z. B. Koordinaten der Alpen, Ladezeiten, Projektnummern). Welche Monospace-Schrift, entscheiden wir im Entwurf; kostenlose Kandidaten sind z. B. JetBrains Mono oder Geist Mono.
- **Fließtext größer und luftiger:** etwa 18 px mit großzügigem Zeilenabstand (um 1,6).

## Bewegung

- **Menge:** mittel wie heute, spürbare Effekte an wichtigen Stellen.
- **Kreative Momente wie bei DEPT** (Ergänzung vom 13.12.2026 aus `06-Wettbewerb-Vorbilder.md`): Die Animationen von dept.global sollen teilweise auch bei webgipfel zu erkennen sein, also einzelne auffällige, kreative Animationen an wichtigen Stellen, kein Dauerfeuer. Nicht kopieren, eigene Umsetzung.
- **Inhalte gleiten herein:** Blöcke erscheinen sanft von unten.
- **Nummern-Leiste am Rand:** Abschnittsnummern mit Fortschritt am Bildschirmrand.
- **Weiches Scrollen:** Die Seite gleitet beim Scrollen leicht nach.
- **Seitenübergänge:** sanfter Wechsel zwischen Unterseiten statt hartem Neuladen.
- **Interaktiver Einstieg: Projekte in 3D.** Ganz oben schweben Geräte mit Projektseiten (Designreferenzen und echte Projekte, siehe `10-Referenzen.md`) im Raum und reagieren auf Maus und Scrollen. Das zeigt gleich zwei Leistungen (3D und Websites) und die Referenzen. Kein Lade-Intro davor (Entscheidung vom 03.12.2026).
- **Eigener Mauszeiger wie heute:** ein kleiner Punkt, der die Farben darunter umkehrt und über Links und Karten größer wird. Nur am Rechner.
- Nicht gewählt: Text, der sich beim Scrollen Wort für Wort einfärbt; Abschnitte, die stehen bleiben, während Inhalte wechseln. Die heutigen langen Scroll-Strecken (Zitat, „Wie wir arbeiten“) fallen damit weg.
- **Bewegung reduzieren:** Jede Animation bekommt eine ruhige Fassung für Besucher, die „Bewegung reduzieren“ eingestellt haben (aus dem heutigen System).

## Knöpfe und Hover

- **Form:** leicht abgerundete Rechtecke, etwa 8 px. Keine Pillen mehr.
- **Hauptknopf:** Dunkelblau mit hellweißer Schrift.
- **Knopf-Hover:** wie heute, eine Füllung steigt von unten auf und der Text rollt nach oben.
- **Karten-Hover:** wie heute, die Projektkarte spielt ihr Showreel. Am Rechner beim Überfahren, am Handy, solange die Karte im Bild ist.
- Hover-Effekte nur bei Maus (wie heute).

## Flächen, Ecken, Bilder

- **Flach wie heute:** keine Schatten. Ebenen trennen sich durch Farbe: Grau, darauf Hellweiß, dazwischen Dunkelblau.
- **Ecken klein wie die Knöpfe:** etwa 8 px für Karten und große Flächen. Die heutigen sehr runden Flächen (80 px) entfallen.
- **Bilder:** Ansichten aus Projekten (Ausschnitte echter Kundenseiten), echte Fotos (Team, München, Berge, Arbeit) und schlichte Linien-Symbole. KI-Bilder nur, wenn man es ihnen nicht ansieht (`02-Wofuer-webgipfel-steht.md`).
- Nicht gewählt als Bildsprache: eigene 3D-Grafiken. 3D gibt es im Einstieg mit den Projekten.

## Was die Vorbilder machen (angesehen am 13.12.2026)

Nur zur Orientierung, damit klar ist, woran wir uns anlehnen und wo wir eigene Wege gehen.

**linksderisar.com**
- Heller, leicht warmer Grauton als Grund, fast schwarzer Text, ein dunkles Grün als einzige Akzentfarbe, weiße Karten.
- Helvetica Now (Display für Überschriften, Text für Fließtext). Überschriften fett (700 bis 800), Fließtext etwa 18 px mit viel Zeilenabstand.
- Kleine Labels in gesperrten Großbuchstaben mit Nummern, eine Nummern-Leiste am rechten Rand.
- Inhalte gleiten weich herein (knapp eine Sekunde), Knöpfe heben sich beim Überfahren leicht, kleine Ecken (8 px).
- Hell-/Dunkel-Schalter, Kontaktformular mit Terminauswahl.

**dept.global/de-dach**
- Vier Farben: Weiß/Hellgrau, Schwarz, ein kräftiges Orange, ein Gelb nur für kleine Markierungen.
- Schrift Inter, Überschriften extrafett in Großbuchstaben, sehr groß.
- Federnde Hover-Bewegungen: Titel und Pfeile schieben sich in Karten nach oben.

**Was wir bewusst nicht übernehmen:** die grüne Akzentfarbe, Helvetica Now, die Karte als Einstieg, Aufbau und Reihenfolge der Abschnitte, Texte, Grafiken und den Hell-/Dunkel-Schalter von Links der Isar; die Großbuchstaben-Überschriften und das Orange von DEPT. Nummern-Leiste, nummerierte Labels und weiche Einblendungen sind verbreitete Muster und werden in webgipfels eigener Gestaltung umgesetzt.

## Was vom heutigen System bleibt und was sich ändert

| | Heute (`DESIGN.md`) | Neu |
|---|---|---|
| Grund | Weiß `#ffffff`, Nebelgrau für Kacheln | Grau `#F0EFEC`, Hellweiß für Karten |
| Dunkle Flächen | Night Ridge `#0f3466`, selten | schlichtes Dunkelblau `#1A2333`, im Wechsel |
| Akzent | Alpenblau `#1f5aa6` für alles Klickbare | Dunkelblau für Hauptknöpfe, gedämpftes Alpenblau `#2F5B95` für Betonung und Links |
| Farbanzahl | Weiß, 4 Grautöne, 2 Blau, Nachtblau, Eisblau, Sandstein, Ocker, Ink, Slate | 4 Farben plus Textschwarz |
| Schrift | Inter Tight, Überschriften 500 | Inter, Überschriften 700 bis 800, dazu Monospace-Akzent |
| Fließtext | 18 bis 20 px | etwa 18 px, luftiger |
| Labels | Großbuchstaben, teils mit Nummer („01 — Über uns“) | immer mit Nummer, dazu Nummern-Leiste am Rand |
| Knöpfe | Pillen | etwa 8 px Ecken |
| Ecken | 20 px Kacheln, 80 px Flächen | etwa 8 px überall |
| Tiefe | flach | flach (bleibt) |
| Knopf-Hover | Füllung steigt, Text rollt | bleibt |
| Karten-Hover | Showreel | bleibt |
| Mauszeiger | Punkt mit Farbumkehr | bleibt |
| Scrollen | lange Scroll-Strecken mit stehenden Abschnitten | Einblenden, Nummern-Leiste, weiches Scrollen, Seitenübergänge |
| Einstieg | Bergfoto | Projekte in 3D |

## Worauf wir später achten müssen

1. **Nicht kopieren.** Bei jedem Entwurf gegen Links der Isar prüfen: eigene Farben, eigene Schrift, eigener Aufbau. Auch der Fußbereich: Links der Isar zeigt ebenfalls München mit Alpen-Silhouette. webgipfels Panorama muss klar eigenständig bleiben oder wird ersetzt. → `15-Uebernahme.md`
2. **Inter und KI-Slop.** Inter ist eine der häufigsten Schriften überhaupt und steckt in sehr vielen generierten Seiten. Zusammen mit kleinen Ecken und flachen Flächen kann das schnell nach „typischem KI-Design“ aussehen, und das ist ausdrücklich ausgeschlossen (`02-Wofuer-webgipfel-steht.md`). Im ersten Entwurf prüfen wir das bewusst; wenn es austauschbar wirkt, testen wir eine eigenständigere kostenlose Grotesk (z. B. Host Grotesk oder Geist) oder Helvetica Now mit Lizenz.
3. **3D-Einstieg und Ladezeit.** „Schnell geladen“ ist Teil des Versprechens. Der 3D-Einstieg braucht ein leichtes Standbild als Ersatz, eine ruhige Fassung am Handy und bei „Bewegung reduzieren“. → `13-Technik.md`
4. **Seitenübergänge und weiches Scrollen** müssen zur Technik passen und dürfen Tastatur, Zurück-Knopf und Bildschirmleser nicht stören. → `13-Technik.md`
5. **Alpenblau nicht auf Dunkelblau** (Kontrast 2,3 : 1, siehe oben).
6. **Fehlermeldungen** in Formularen brauchen eine Signalfarbe (heute Rot `#c0392b`). Das wäre eine Funktionsfarbe außerhalb der vier. → offen
7. Das Logo („webgipfel.“ mit Punkt) und sein Farbton werden bei `07-Marke.md` geklärt.

## Offen

- Genaue Farbwerte am Bildschirm prüfen (erster Entwurf).
- Welche Monospace-Schrift.
- Ob Fehlermeldungen eine eigene Signalfarbe außerhalb der vier Farben bekommen.
- Ob Inter bleibt oder nach dem ersten Entwurf gewechselt wird.

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Welche Palette als Grundlage (A Kreide, B Gletscher, C Sandstein)? | A Kreide |
| 2 | Wie warm soll das cremige Grau sein? | Eher neutral |
| 3 | Soll das Alpenblau bleiben? | Etwas gedämpfter |
| 4 | Wie viel Dunkelblau soll die Seite zeigen? | „also soll die akzent frabe sien“ |
| 5 | Nachfrage: Welche Verteilung der vier Farben ist gemeint? | „Also schwanrz gehört nicht direkt zur fabrpallette dazu es dient nur feür den text. grau, hellweiß, Alpenblau und dunkelblau soll die farbpallete hauptsächloch darstellen“ |
| 6 | Nachfrage: Wie oft sind Abschnitte oder Karten dunkelblau? | Im Wechsel |
| 7 | Welche Schrift? | „BENUTZE TESTWIESE DIE SCHRIFT VON DEPT“ (Inter) |
| 8 | Wie wirken die großen Überschriften? | Kräftig fett |
| 9 | Wie sehen die kleinen Überschriften aus? | Mit Nummern |
| 10 | Zweite Schrift für technische Details? | Ja, Monospace-Akzent |
| 11 | Wie sieht der Fließtext aus? | Größer und luftiger |
| 12 | Wie viel Bewegung insgesamt? | Mittel wie heute |
| 13 | Welche Effekte beim Scrollen? | Inhalte gleiten herein, Nummern-Leiste am Rand |
| 14 | Was außerdem? | „eigenerr mauszeiger wie bei der alten webgipfel seite“, weiches Scrollen, Seitenübergänge, interaktiver Einstieg |
| 15 | Welche Knopfform? | Leicht abgerundet |
| 16 | Welche Farbe hat der Hauptknopf? | Dunkelblau |
| 17 | Knopf-Hover? | Füllung + rollender Text |
| 18 | Karten-Hover? | Showreel spielt |
| 19 | Was ist der interaktive Einstieg? | Projekte in 3D |
| 20 | Wie heben sich Karten ab? | Flach wie heute |
| 21 | Wie rund sind Karten und Flächen? | Klein wie die Knöpfe |
| 22 | Welche Bilder prägen die Seite? | Ansichten aus Projekten, echte Fotos, Linien-Symbole |
