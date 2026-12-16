---
name: webgipfel
description: Webagentur aus München. Websites, die Anfragen bringen, mit SEO, KI und 3D.
colors:
  grau: "#F4F3F0"
  hellweiss: "#FAFAF8"
  alpenblau: "#2F5B95"
  dunkelblau: "#1A2333"
  schwarz: "#111318"
  signalrot: "#A8281C"
typography:
  titel:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.5429rem + 4.9524vw, 6rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  h1:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(2.375rem, 1.5857rem + 3.2381vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  h2:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.3179rem + 2.2857vw, 3.375rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.024em"
  h3:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(1.4375rem, 1.2286rem + .8571vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.016em"
  h4:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.1179rem + .2857vw, 1.375rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.008em"
  vorspann:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.0714rem + .4762vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.008em"
  text:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.1018rem + .0952vw, 1.1875rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  klein:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: "clamp(.9375rem, .9143rem + .0952vw, 1rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Host Grotesk, Host Grotesk Ersatz, system-ui, sans-serif"
    fontSize: ".8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.12em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, Menlo, Consolas, monospace"
    fontSize: ".875rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
rounded:
  klein: "4px"
  ecke: "8px"
spacing:
  abstand-1: "4px"
  abstand-2: "8px"
  abstand-3: "12px"
  abstand-4: "16px"
  abstand-5: "24px"
  abstand-6: "32px"
  abstand-7: "48px"
  abstand-8: "64px"
  abstand-9: "96px"
  abstand-10: "128px"
---

# Design System: webgipfel

Stand 15.12.2026, Phase 1 des Neubaus, überarbeitet nach den Prüfungen R1 (Gestaltung), R2 (Barrierefreiheit, Tempo) und R3 (Plan, Technik). Quelle: `Neuaufbau/Gesamtplan.md` Abschnitt 6 und `Neuaufbau/03-Designsystem.md`. Alle Werte stehen als CSS-Variablen in `assets/css/werte.css`, die Grundregeln in `assets/css/grund.css`. Die Stilprobe `stilprobe/grundlagen.html` zeigt alles am Bildschirm. Was hier mit „Entscheidung“ markiert ist, steht nicht wörtlich im Gesamtplan und wird Maxi und Aleks vorgelegt.

**Regel für alle, die ab Phase 2 bauen:** nur Werte aus `werte.css`, nur Bausteine aus `quelle/BAUSTEINE.md`, nur die Bewegungsmuster aus dem Abschnitt „Motion“ unten. Fehlt etwas, nicht selbst erfinden, sondern im Bericht melden.

## Overview

**Leitbild: „Der Punkt am Ende des Satzes“**

webgipfel ist eine junge Webagentur aus München. Die Seite muss in Sekunden zeigen, dass hier präzise gearbeitet wird: klare Aussagen, sauberer Satz, schnelle Seite. Das Leitbild ist der Punkt hinter „webgipfel.“ und hinter „Vom ersten Schritt zum Gipfel.“: Er steht für einen Satz, der fertig ist. Daraus folgt die Haltung der Gestaltung. Wenig Farbe, große, kräftige Überschriften, viel freier Raum, kleine technische Details in Monospace, und an wenigen wichtigen Stellen eine Bewegung, die man bemerkt.

Die Seite ist flach. Ebenen entstehen nur über die vier Farben: Grau als Grund, Hellweiß für Karten und helle Abschnitte, Dunkelblau für Hauptknöpfe und dunkle Abschnitte im Wechsel, Alpenblau für das betonte Wort, den Link, den Fokus und den Punkt. Schwarz ist nur Schriftfarbe. Die Dichte ist niedrig: ein Gedanke je Bildschirm, lange Zeilen vermeiden, großzügige Abstände zwischen Abschnitten.

Vorbilder zum Orientieren (nie kopieren): linksderisar.com für das System (Nummern-Leiste am Rand, gesperrte Labels, helle und dunkle Karten nebeneinander, ruhiges Hereingleiten), dept.global/de-dach für die kleine Palette und einzelne auffällige Momente (Bild öffnet sich, große Schrift bewegt sich), airlst.com für den Gesamteindruck (sehr fette Zeile neben ruhiger Zeile, viel Weißraum). Nicht übernommen: das Grün, Helvetica Now, die Karte als Einstieg, Aufbau und Reihenfolge der Abschnitte, Texte, Grafiken, Hell-/Dunkel-Schalter, Koordinaten und Ortsbeschriftungen (Links der Isar); Überschriften in Großbuchstaben und Orange (DEPT); zentrierte Einstiege mit Symbolreihe und lila Tönen (AirLST).

Richtung nach dem Skill `design-taste-frontend`: „Agenturseite für Inhaber kleiner Betriebe, präzise und technisch, flach, Grotesk mit Monospace-Details, gezielte Bewegung.“ Regler: Abwechslung im Aufbau 7 von 10, Bewegung 6 von 10, Dichte 3 von 10.

**Kennzeichen:**
- Der Punkt kehrt wieder, immer als voller Kreis: im Logo, in der Wortmarke, am Ende der Hauptüberschrift, als Mauszeiger, im Ladesymbol, als Aufzählungszeichen, als Menü-Knopf und als wandernder Punkt in der Nummern-Leiste.
- Nummern: Labels „02 — LEISTUNGEN“ auf der Startseite, die Nummern-Leiste am Rand, Schritte im Ablauf. Eine Zählweise je Bildschirm.
- Monospace (Geist Mono) für Zahlen, Ladezeiten, Adressen, Dateinamen, Datum.
- Kräftige, eng gesetzte Überschriften (700 bis 800), normal geschrieben.
- Flache Flächen im Wechsel Grau, Hellweiß, Dunkelblau; Ecken 8 px; keine Schatten, keine Verläufe.
- Bergmotiv nur angedeutet (Zeichen im Logo, Panorama im Fuß). München nur im Text.

## Colors

Vier Farben, dazu Schwarz nur für Text. Mehr gibt es auf webgipfels eigenen Flächen nicht. Die Werte aus dem Plan wurden am Bildschirm geprüft (Stilprobe und Schriftvergleich, 14.12.2026) und unverändert bestätigt: Das Grau wirkt neutral mit einem Hauch Wärme, das Alpenblau ruhig genug für Fließtext-Links, das Dunkelblau trägt große Flächen, ohne schwarz zu wirken.

### Primary
- **Dunkelblau** (#1A2333): Akzent. Hauptknopf, dunkle Abschnitte und dunkle Karten im Wechsel, Fuß. Variable `--dunkelblau`.

### Secondary
- **Alpenblau, gedämpft** (#2F5B95): das betonte Wort in Überschriften, Links im Text, Fokusrahmen auf hellem Grund, der Punkt im Logo, Aufzählungspunkte, die Füllung beim Knopf-Hover. Nie auf Dunkelblau. Variable `--alpenblau`.

### Neutral
- **Grau** (#F4F3F0): Grund der Seite, der Normalfall. Variable `--grau`.
- **Hellweiß** (#FAFAF8): Karten und Flächen auf Grau, helle Abschnitte, Text und Betonung auf Dunkelblau. Variable `--hellweiss`.
- **Schwarz** (#111318): nur Schrift. Variable `--schwarz`.

### Abgeleitete Töne (nur Deckkraft-Stufen, fest)
Es gibt keine weiteren Farbtöne, nur diese Deckkraft-Stufen. Der Mischwert in Klammern gilt auf dem genannten Grund.

| Variable | Wert | Wofür | Ergebnis |
|---|---|---|---|
| `--schwarz-66` | Schwarz 66 % | Nebentext auf hellem Grund | auf Grau #5E5F61, auf Hellweiß #606264 |
| `--schwarz-50` | Schwarz 50 % | Rahmen von Eingabefeldern, starke Linien. Nie Text | auf Grau #828384 |
| `--schwarz-14` | Schwarz 14 % | Trennlinien | auf Grau #D4D4D2 |
| `--hellweiss-66` | Hellweiß 66 % | Nebentext auf Dunkelblau, ruhiger Teil einer Überschrift | auf Dunkelblau #AEB1B5 |
| `--hellweiss-50` | Hellweiß 50 % | starke Linien und Rahmen auf Dunkelblau. Nie Text | auf Dunkelblau #8A8F96 |
| `--hellweiss-18` | Hellweiß 18 % | Trennlinien auf Dunkelblau | auf Dunkelblau #424A56 |
| `--hellweiss-7` | Hellweiß 7 % | Karte oder Fläche innerhalb eines dunklen Abschnitts | auf Dunkelblau #2A3241 |

### Signalfarbe (einzige Ausnahme)
- **Signalrot** (#A8281C): nur für Fehlermeldungen und Fehlerrahmen in Formularen. **Entscheidung:** ein gedämpftes Ziegelrot statt des alten `#c0392b`, weil es auf Grau und Hellweiß AA erreicht (6,1 und 6,7 : 1) und neben dem gedämpften Alpenblau nicht schreit. Eine Erfolgsfarbe gibt es nicht: Erfolg wird in Dunkelblau bzw. Schwarz mit Text und Häkchen-Symbol gemeldet. Fehler stehen immer als Text da, nie nur als Farbe. Auf dunklem Grund (Rolle `--fehler` in `.dunkel`) wird der Fehler in Hellweiß mit Symbol gezeigt, weil Rot auf Dunkelblau zu schwach ist.

### Kontraste (WCAG 2.1, gerechnet am 15.12.2026)
AA verlangt 4,5 : 1 für Text, 3 : 1 für große Schrift (ab 24 px oder 18,7 px fett) und für Bedienelemente und Fokus.

| Vordergrund | Grund | Kontrast | Erlaubt für |
|---|---|---|---|
| Schwarz | Grau | 16,8 : 1 | jeder Text |
| Schwarz | Hellweiß | 17,8 : 1 | jeder Text |
| Schwarz 66 % | Grau | 5,8 : 1 | Nebentext |
| Schwarz 66 % | Hellweiß | 5,9 : 1 | Nebentext |
| Schwarz 50 % | Grau | 3,4 : 1 | nur Rahmen, Symbole, keine Schrift |
| Schwarz 14 % | Grau | 1,3 : 1 | nur Trennlinien (Schmuck) |
| Alpenblau | Grau | 6,2 : 1 | Links, betonte Wörter, Fokus |
| Alpenblau | Hellweiß | 6,6 : 1 | Links, betonte Wörter, Fokus |
| Dunkelblau | Grau | 14,2 : 1 | Text, Knopf-Grund |
| Dunkelblau | Hellweiß | 15,1 : 1 | Text, Knopf auf dunklem Abschnitt |
| Hellweiß | Dunkelblau | 15,1 : 1 | jeder Text, Fokus |
| Hellweiß 66 % | Dunkelblau | 7,3 : 1 | Nebentext |
| Hellweiß 50 % | Dunkelblau | 4,8 : 1 | nur Rahmen (bewusst nicht als Text, siehe nächste Zeile) |
| Hellweiß 18 % | Dunkelblau | 1,8 : 1 | nur Trennlinien |
| Hellweiß | dunkle Fläche (#2A3241) | 12,3 : 1 | jeder Text |
| Hellweiß 66 % | dunkle Fläche | 6,3 : 1 | Nebentext |
| Hellweiß 50 % | dunkle Fläche | 4,3 : 1 | nur Rahmen |
| Hellweiß | Alpenblau | 6,6 : 1 | Text auf der Hover-Füllung |
| Hellweiß (Fokus) | Dunkelblau (gewählter Weg, gefüllter Knopf) | 15,1 : 1 | Fokus auf gefüllten Flächen |
| Signalrot | Grau | 6,3 : 1 | Fehlermeldung |
| Signalrot | Hellweiß | 6,7 : 1 | Fehlermeldung |
| Hellweiß | Grau | 1,1 : 1 | Karte auf Grund: Fläche, kein Text, Karte braucht keinen Rahmen |
| **Alpenblau** | **Dunkelblau** | **2,3 : 1** | **verboten** |

**Fokus auf gefüllten Knöpfen und Flächen:** Der Fokusrahmen liegt außen (3 px Abstand) oder, wenn er innen liegt, in `--knopf-text`. Nie Alpenblau auf einer dunkelblauen Füllung (gemessen 2,3 : 1, Prüfung R2).

### Named Rules
**Die Vier-Farben-Regel.** Grau, Hellweiß, Alpenblau, Dunkelblau, Schwarz nur als Schrift. Keine Verläufe, keine weiteren Töne, keine Transparenz außer den festen Stufen oben. Ausnahmen: Signalrot in Formularen; Projektansichten und Referenzkarten zeigen die Farben des jeweiligen Projekts innerhalb ihres Rahmens.

**Die Nachtregel.** Auf Dunkelblau gibt es kein Alpenblau. Betont wird dort mit Hellweiß gegen abgeschwächtes Hellweiß.

**Die Rollenregel.** Bausteine benutzen nur Rollen (`--grund`, `--text`, `--akzent` …), nie die Farbnamen. So funktioniert jeder Baustein in hellen, hellweißen und dunklen Abschnitten ohne eigene Farbangabe.

### Rollen und Geltungsbereiche
Rollen sind in `werte.css` festgelegt. Grau ist der Normalfall (`:root` und Klasse `hell`). Die Klasse `weiss` tauscht Grund und Fläche. Die Klasse `dunkel` stellt nur die Rollen um; jeder Baustein darin wird automatisch hell auf dunkel.

| Rolle | hell (Grau) | `weiss` | `dunkel` |
|---|---|---|---|
| `--grund` | Grau | Hellweiß | Dunkelblau |
| `--flaeche` | Hellweiß | Grau | Hellweiß 7 % |
| `--text` | Schwarz | Schwarz | Hellweiß |
| `--nebentext` | Schwarz 66 % | Schwarz 66 % | Hellweiß 66 % |
| `--akzent` | Alpenblau | Alpenblau | Hellweiß |
| `--kopf-ruhig` | Schwarz | Schwarz | Hellweiß 66 % |
| `--linie` | Schwarz 14 % | Schwarz 14 % | Hellweiß 18 % |
| `--linie-stark` | Schwarz 50 % | Schwarz 50 % | Hellweiß 50 % |
| `--knopf-grund` | Dunkelblau | Dunkelblau | Hellweiß |
| `--knopf-text` | Hellweiß | Hellweiß | Dunkelblau |
| `--knopf-fuellung` | Alpenblau | Alpenblau | Dunkelblau |
| `--knopf-fuellung-text` | Hellweiß | Hellweiß | Hellweiß |
| `--knopf-kante` | Alpenblau | Alpenblau | Hellweiß |
| `--fokus` | Alpenblau | Alpenblau | Hellweiß |
| `--fehler` | Signalrot | Signalrot | Hellweiß |
| `--zeiger` | Dunkelblau | Dunkelblau | Hellweiß |

Eine dunkle Karte auf hellem Grund bekommt einfach die Klasse `dunkel`. Ein heller Baustein in einem dunklen Abschnitt bekommt `hell` oder `weiss`. Mehr braucht es nicht.

**Hintergrund-Regel:** Die Bereichsklassen `hell`, `weiss` und `dunkel` malen ihren Grund selbst (`grund.css`). Bausteine setzen deshalb keine eigene Hintergrundfarbe. Eine normale Karte bekommt die Klasse `flaeche` (Hellweiß auf Grau, Grau auf Hellweiß, Hellweiß 7 % auf Dunkelblau), eine dunkle Karte die Klasse `dunkel`. Setzt ein Baustein trotzdem `background: var(--flaeche)`, wird eine dunkle Karte fast unsichtbar; das ist in der Stilprobe aufgefallen und so geregelt.

## Typography

**Textschrift:** Host Grotesk, variabel 300 bis 800 (Ersatz bis zum Laden: „Host Grotesk Ersatz“ aus Arial mit angepassten Maßen, danach system-ui). Seit der Korrektur von Phase 5 lädt Host Grotesk mit `font-display: fallback` (höchstens etwa 100 ms ohne Text, danach Ersatz, Tausch bis 3 s), die Maße der Ersatzschrift sind je Stärke an den Hauptüberschriften aller Seiten eingestellt (`grund.css`). Grund: Beim späten Tausch brachen einzelne Überschriften anders um, und die Seite sprang (/ablauf am Handy).
**Monospace:** Geist Mono, variabel 100 bis 900 (Ersatz: ui-monospace, Menlo, Consolas)

**Charakter:** Eine sachliche Grotesk mit eigenen Formen bei „a“, „g“ und „t“, kompakt in den fetten Stufen. Dazu eine ruhige Monospace, die nach Werkzeug aussieht, ohne verspielt zu sein.

**Entscheidung Schrift (14.12.2026, vorläufig bis zur Freigabe):** Der Plan nennt Inter testweise. Im Vergleich (`stilprobe/schriftvergleich.html`: Hauptüberschrift, nummeriertes Label, Fließtext, Knöpfe, dunkle Karte, je in Inter, Host Grotesk und Geist) wirkte Inter am austauschbarsten, weil sie auf sehr vielen Websites und in fast jeder generierten Seite steckt. Host Grotesk hat mehr eigene Züge, bleibt in den fetten Überschriften kompakt und ist mit 20 KB die kleinste Datei. Geist liegt nah dran, ist aber als Vercel-Schrift auf vielen Technikseiten verbreitet. Helvetica Now scheidet ohne gekaufte Lizenz aus.

**Monospace: Geist Mono** (so im Gesamtplan, Abschnitt 6). Im Vergleich gegen JetBrains Mono, Spline Sans Mono und Martian Mono bestätigt: ruhig, in 13 bis 14 px gut lesbar, passt in der Breite zu Host Grotesk, 23 KB. Martian Mono wirkte zu breit, JetBrains Mono zu sehr nach Code-Editor, Spline Sans Mono weicher und weniger technisch. Der Einwand gegen Geist als Textschrift (sehr verbreitet) gilt für die Monospace weniger, weil sie nur in kleinen Details steht (Nummern, Ladezeit, Adresse) und nie Überschriften oder Sätze trägt. Ein Tausch gegen Spline Sans Mono bleibt möglich und betrifft nur `grund.css`, `werte.css` und `assets/schrift/` (Vergleich in `stilprobe/schriftvergleich.html`).

Beide Schriften liegen in `assets/schrift/` (Lizenz und Quelle: `assets/schrift/LIZENZ.md`), werden mit `font-display: swap` geladen und blockieren das Rendern nicht. Die Seiten laden die Textschrift vor: `<link rel="preload" href="/assets/schrift/host-grotesk-variabel.woff2" as="font" type="font/woff2" crossorigin>`. Geist Mono wird nicht vorgeladen.

### Hierarchy
Alle Größen sind flüssig zwischen 390 und 1440 px Fensterbreite (Variable in Klammern).

| Stufe | Stärke | Größe | Zeilenhöhe | Laufweite | Wofür |
|---|---|---|---|---|---|
| Titel (`--gr-titel`, Klasse `titel`) | 800 | 44 bis 96 px | 1,04 | −0,03 em | Hauptüberschrift der Startseite, sehr große Zeile im Einstieg einer Leistungsseite |
| H1 (`--gr-h1`) | 800 | 38 bis 72 px | 1,04 | −0,03 em | Hauptüberschrift jeder Unterseite (genau eine je Seite) |
| H2 (`--gr-h2`) | 700 | 30 bis 54 px | 1,1 | −0,024 em | Abschnitts-Überschrift |
| H3 (`--gr-h3`) | 700 | 23 bis 32 px | 1,18 | −0,016 em | Karten, Unterpunkte |
| H4 (`--gr-h4`) | 700 | 19 bis 22 px | 1,3 | −0,008 em | kleine Zwischentitel |
| Vorspann (`--gr-vorspann`, Klasse `vorspann`) | 400 | 19 bis 24 px | 1,45 | −0,008 em | Satz unter der Hauptüberschrift |
| Text (`--gr-text`) | 400 | 18 bis 19 px | 1,6 | normal | Fließtext, höchstens 34 em breit (etwa 70 Zeichen) |
| Klein (`--gr-klein`, Klasse `klein`) | 400 | 15 bis 16 px | 1,5 | normal | Sicherheiten-Zeile, Bildunterschriften, Fuß |
| Label (`--gr-label`, Klasse `label`) | 600 | 13 px | 1,3 | 0,12 em, Großbuchstaben | Abschnitts-Labels, Etiketten |
| Mono (`--gr-mono`, Klasse `mono`) | 400 | 14 px | 1,45 | normal | Zahlen, Ladezeit, Datum, Adresse, Dateiname |

Stärken: `--gewicht-text` 400, `--gewicht-stark` 600, `--gewicht-kopf` 700, `--gewicht-titel` 800. Kursiv gibt es nicht.

### Named Rules
**Die Betonungsregel.** `<em>` ist nie kursiv. Im Fließtext wird es halbfett (600). In Überschriften trägt es die Akzentfarbe: auf hellem Grund Alpenblau, auf Dunkelblau Hellweiß, während der Rest der Überschrift auf Hellweiß 66 % zurücktritt (Rolle `--kopf-ruhig`). Höchstens ein betontes Wort oder eine Wortgruppe je Überschrift.

**Die Punktregel.** Die Hauptüberschrift endet mit dem Punkt aus dem Logo: `<span class="punkt">.</span>`. Letztes Wort und Punkt brechen nie getrennt um (`bauen.mjs` setzt beide in `span.punkt-wort` mit `white-space: nowrap`, seit Phase 3). Er ist immer ein voller Kreis in der Akzentfarbe, auch in der Wortmarke (`.wortmarke-punkt`): Das Zeichen „.“ bleibt im Text (Kopieren, Vorlesen), `grund.css` verdeckt es und zeichnet den Kreis (Durchmesser 0,184 em, Breite 0,224 em, auf der Grundlinie, Maße wie im Logo), weil Host Grotesk eckige Punkte hat. Nur bei der einen Hauptüberschrift je Seite, nicht bei jeder Überschrift. Fragen enden mit einem normalen „?“ ohne Punkt.

**Die Nummernregel.** Label nach dem Muster „02 — LEISTUNGEN“: Nummer zweistellig in Geist Mono, dann eine kurze gezeichnete Linie (24 px, 1 px, aktuelle Schriftfarbe), dann das Wort als Label. **Entscheidung:** Der Gedankenstrich wird als Linie gezeichnet, nicht als Zeichen gesetzt, damit er überall gleich lang ist und Bildschirmleser „02 Leistungen“ vorlesen. **Entscheidung (nach R1):** Nummer-Labels stehen nur auf der Startseite über den Hauptabschnitten (der Einstieg zählt als 01 ohne sichtbares Label); Unterseiten haben keine, dort zählt die Leiste selbst. Grund: Ein Label über jeder Überschrift ist das häufigste Vorlagen-Muster, und mehrere Zählweisen auf einem Bildschirm (Label, Leiste, Aufklapper) nehmen den Nummern ihre Bedeutung. Eine Zählweise je Bildschirm; eigene Nummern haben nur die Schritte des Ablaufs. Im Fließtext gibt es keine Gedankenstrich-Häufung.

**Die Monospace-Regel.** Geist Mono nur für echte Zahlen und technische Angaben (Ladezeit, Uhrzeit, Datum, Adresse, Pfad, Schritt-Nummer), nie für ganze Sätze oder Überschriften. Ziffern immer gleich breit (`font-variant-numeric: tabular-nums`, Klasse `ziffern`).

**Die Zeichenregel.** Pfeile (→ ← ↗), Häkchen (✓), № und ‰ fehlen in beiden Schriftdateien. Pfeile und Häkchen kommen immer als Linien-Symbol aus `assets/symbol/`. Deutsche Anführungszeichen „ “, ß, Umlaute und € sind enthalten.

Listen ohne Klasse bekommen den Punkt als Aufzählungszeichen (Alpenblau bzw. Hellweiß auf Dunkelblau) und nummerierte Listen „01“, „02“ in Geist Mono (`grund.css`).

## Layout

**Mobil zuerst.** Umbruchpunkte (in CSS als feste Werte, weil Variablen in `@media` nicht gehen):

| Breite | Spalten (`--spalten`) | Was sich ändert |
|---|---|---|
| unter 600 px | 4 | Handy: eine Spalte Inhalt, fester Knopf „Projekt anfragen“ unten, keine Nummern-Leiste |
| ab 600 px | 8 | Tablet hochkant: zweispaltige Karten möglich |
| ab 900 px | 12 | Rechner: asymmetrische Aufteilungen (Baustein `aufteilung`, z. B. 7 + 5 Spalten), Bühne neben der Überschrift |
| ab 1200 px | 12 | Nummern-Leiste am linken Rand (erst hier ist der Seitenrand breit genug, darunter lag sie auf dem Inhalt) |
| ab 1440 px | 12 | Inhalt erreicht die größte Breite (`--breite` 82 rem = 1312 px) und wächst nicht weiter |

**Seite:** Klasse `breite` = Inhalt mit Seitenrand `--rand` (20 bis 64 px), höchstens `--breite`. Klasse `raster` = Raster mit `--spalten` Spalten und Lücke `--luecke` (16 bis 24 px); Kinder liegen ohne Angabe über die volle Breite.

**Abstände:** Stufen in 4-px-Schritten, `--abstand-1` bis `--abstand-10` (4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px). Abschnitte haben oben und unten `--abschnitt` (72 bis 144 px), kleine Abschnitte `--abschnitt-klein` (48 bis 96 px). Zwei gleichfarbige Abschnitte hintereinander teilen sich einen Abstand. Kopfzeile `--kopf-hoehe` (64 bis 80 px); Sprungziele halten diesen Abstand ein (`scroll-padding-top`). Kleinste Tippfläche `--ziel` (44 px).

**Rhythmus:** Abschnitte wechseln die Farbe Grau, Hellweiß, Dunkelblau, aber nicht starr abwechselnd: Dunkelblau setzt Akzente (Einstieg einer Fallstudie, Belege, Abschluss, Fuß), nicht jeder zweite Abschnitt. Höchstens zwei dunkle Abschnitte direkt hintereinander, der Fuß zählt mit. Einstiege sind linksbündig, keine zentrierten Heldenbereiche.

**Zeilenlänge:** Absätze und Listen höchstens `--zeilenbreite` (34 em).

**Reihenfolge übereinander:** `--z-leiste` 50, `--z-handyknopf` 90, `--z-kopf` 100, `--z-menue` 200, `--z-fenster` 300, `--z-zeiger` 900. Keine anderen z-Werte. Einzige Ausnahme: `z-index: -1` für die Füllung im Knopf; sie bleibt im Knopf, weil der Knopf mit `isolation: isolate` eine eigene Ebene bildet.

## Elevation & Depth

Keine Schatten, nirgends. Tiefe entsteht nur über Farbe: Grau ist die unterste Ebene, Hellweiß liegt darauf (Karten, Felder, Kästen), Dunkelblau setzt sich als eigene Ebene ab. In dunklen Abschnitten heben sich Karten mit `--flaeche` (Hellweiß 7 %) ab. Linien (`--linie`, 1 px) trennen innerhalb einer Ebene, sie ersetzen keine Fläche.

### Named Rules
**Die Flach-Regel.** Kein `box-shadow`, kein `filter: drop-shadow`, kein `backdrop-filter`, keine Unschärfe, kein Glas. Auch nicht beim Hover: Hover zeigt sich über Füllung, Farbe oder Bewegung, nie über Anheben mit Schatten.

## Shapes

- **Ecken:** `--ecke` 8 px für Knöpfe, Karten, Bilder, Felder, Flächen. `--ecke-klein` 4 px nur für Teile unter 32 px Höhe (Etiketten, Häkchen-Kästchen). Abschnitte über die volle Breite haben keine Ecken. Keine Pillen, keine 20- oder 80-px-Rundungen.
- **Linien:** `--strich` 1 px für Trennlinien und Rahmen, `--strich-fokus` 2 px für den Fokus.
- **Fokus:** 2 px Rahmen in `--fokus` mit 3 px Abstand, auf jedem bedienbaren Element sichtbar, auf Dunkelblau in Hellweiß. Der eigene Mauszeiger verdeckt den Fokus nie.
- **Der Punkt:** ein voller Kreis, die einzige runde Form im System (Logo, Wortmarke, Hauptüberschrift, Mauszeiger, Ladesymbol, Aufzählung, Menü-Knopf, Nummern-Leiste).

## Components

Allgemein: Jeder Baustein nimmt Farben nur aus Rollen, Größen nur aus `werte.css`, und funktioniert in `hell`, `weiss` und `dunkel`. Die Bausteine selbst stehen in `quelle/BAUSTEINE.md`.

### Gerüst
Gebaut von Agent F2. Teile in `quelle/teile/`, Aussehen in `assets/css/geruest.css`, Verhalten in `assets/js/site.js`, zusammengesetzt von `werkzeug/bauen.mjs` (Anleitung `werkzeug/LIESMICH.md`). Probe: `stilprobe/geruest.html`. Die Nummern-Leiste gehört zu den Bausteinen (F3) und hängt sich in `site.js` an.

- **Kopfzeile.** Links die Wortmarke „webgipfel.“ als Text in Host Grotesk 800, Größe `--gr-h4`, Punkt als Kreis in `--akzent` (Alpenblau, auf Dunkelblau Hellweiß, Nachtregel), wie im Logo. Keine Leiste, kein Hintergrund, kein Anfrage-Knopf; die Kopfzeile scrollt mit der Seite weg. Höhe `--kopf-hoehe`. Beginnt eine Seite dunkel, steht im Kopfblock `kopf: dunkel`.
- **Menü-Knopf.** Rechts, bündig mit der Inhaltsbreite, liegt fest oben (`--z-kopf`): das Wort „Menü“ als Label und ein runder Knopf von 44 px in `--knopf-grund` mit drei 1,5-px-Strichen (Gesamtplan 8: „Menü“ mit drei Strichen, wie heute). **Entscheidung (nach R1):** rund statt eines Quadrats mit 8-px-Ecken, weil das Quadrat dem Knopf von Links der Isar fast gleich war; der Kreis ist der Punkt der Marke und war auch auf der alten Seite rund. Nach 8 px Scrollweg blendet das Wort aus, der Kreis bleibt; der Fokus zeigt sich als Ring um den Kreis. Ohne JavaScript ist der Knopf ein Link zum Fuß (`#fuss`), `site.js` macht daraus den Knopf. Über dunklen Abschnitten bekommt der Knopf per Skript die Klasse `dunkel` und wird hellweiß (Entscheidung, damit er auf jedem Grund sichtbar bleibt). Hover: äußere Striche rücken auseinander, der mittlere wird kürzer.
- **Vollbild-Menü.** Hellweiße Fläche (Klasse `weiss`), weil „Ihr Projekt“ in Alpenblau steht und Alpenblau nicht auf Dunkelblau darf. Oben dieselbe Zeile wie die Kopfzeile mit „Schließen“ (Striche werden zum Kreuz). Einträge in `--gr-h2`, fett, davor die Nummer `01` bis `07` in Geist Mono (Entscheidung: Nummern sind ein Kennzeichen der Marke). „Ihr Projekt“ in `--akzent` mit Schloss-Symbol. Die aktuelle Seite und ihr Bereich tragen den Punkt aus der Wortmarke hinter dem Wort. Unten der Knopf „Projekt anfragen“ und der Sprachwechsel als Label. Öffnet als Ausschnitt von oben (`clip-path`, `--dauer-mittel`, `--verlauf-beide`), Einträge gleiten gestaffelt herein; ruhige Fassung: sofort da. Bedienung: `role="dialog"`, `aria-modal`, `aria-expanded` am Menü-Knopf, der Rest der Seite ist `inert`, Tab bleibt im Menü, Escape schließt, der Fokus kehrt zum Menü-Knopf zurück, die Seite scrollt dahinter nicht. Ohne JavaScript bleibt das Menü zu; alle Ziele stehen auch im Fuß (Leistungen, KI-Assistent und der Sprachwechsel seit Phase 6 in einem `<noscript>`-Block der untersten Fußzeile, mit JavaScript unsichtbar).
- **Pfad-Anzeige.** Auf jeder Unterseite oben in `<main>`: `--gr-klein`, `--nebentext`, Trenner „›“, die aktuelle Seite in `--text`. Zusätzlich als `BreadcrumbList` mit der Startseite vorne.
- **Knöpfe.** HTML und Adressen setzt `bauen.mjs` (Marker `<!-- teil:knoepfe -->`), das Aussehen baut F3. Klassen: `knopfgruppe` > `knopfgruppe-knoepfe` > `a.knopf.knopf-haupt` und `a.knopf.knopf-ruhig` (darin `knopf-fuellung` und `knopf-beschriftung` > `span[data-text]` für den Hover), darunter `p.sicherheiten`. Das Aussehen steht in `bausteine.css` (die frühere vorläufige Grundform in `geruest.css` ist entfernt).
- **Adress-Regel der Knöpfe.** „Projekt anfragen“ → `/kontakt?weg=anfrage`, auf Leistungsseiten mit `&leistung=<kennung>` (gilt für alle Anfrage-Links der Seite: Einstieg, Ende, Menü, Handy-Knopf, Fuß). „Kostenloses Erstgespräch“ → `/kontakt?weg=termin`, Rückruf → `/kontakt?weg=rueckruf`. Englisch gleich auf `/en/contact`. Kennungen: `webdesign`, `landing-pages`, `onlineshops`, `seo`, `werbeanzeigen`, `ki-loesungen`, `3d`, `logo`, `inhalte`, `betreuung`.
- **Handy-Knopf.** Nur unter 600 px: „Projekt anfragen“ als Hauptknopf über die ganze Breite (Seitenrand frei), 48 px hoch, 12 px über dem unteren Rand, `--z-handyknopf`. Erscheint erst, wenn die Knöpfe des Einstiegs nach oben aus dem Bild sind, und gleitet von unten herein (`--dauer-mittel`). Versteckt sich, solange andere Knöpfe der Seite oder der Fuß zu sehen sind, ein Eingabefeld aktiv ist, das Menü offen ist oder an `<html>` die Klasse `fenster-offen` steht (für das Cookie-Fenster, Phase 4). Über dunklen Abschnitten hellweiß. Der Fuß hält unten zusätzlich Platz frei, und `scroll-padding-bottom` sorgt dafür, dass der Browser fokussierte Elemente über den Knopf scrollt (WCAG 2.4.11). Auf der Kontaktseite aus (`art: kontakt`).
- **Fuß.** Dunkelblau (Klasse `dunkel`). Oben der Satz „Webagentur aus München: Websites, die Anfragen bringen, mit SEO, KI und 3D.“ in `--gr-vorspann` und `--nebentext` (**Entscheidung nach R1:** nicht mehr in `--gr-h2`, damit der Abschluss mit den Knöpfen das letzte große Signal der Seite bleibt; folgt der Fuß auf den dunklen Abschluss, entfällt sein oberer Abstand, weil sich gleichfarbige Nachbarn den Abstand teilen), darunter das Panorama über die volle Breite, dann die Spalten Wortmarke · Leistungen (alle zehn, ab 600 px zweispaltig) · webgipfel (Projekte, Über uns, Ablauf, FAQ) · Kontakt (Projekt anfragen, Kostenloses Erstgespräch, E-Mail, Adresse), ganz unten nach einer Linie Impressum, Datenschutz, Cookie-Einstellungen (Knopf mit `data-cookie-einstellungen`), Ihr Projekt und „© webgipfel, München“ ohne Jahr. Spaltentitel als Label in `--nebentext`, Links in `--text`.
- **Panorama.** `assets/bild/panorama-muenchen.svg` (22 kB), gezeichnet von `werkzeug/panorama.mjs`. Eigenständige Linienzeichnung: Alpen als Flächen in Hellweiß 7 % mit Schnee in Hellweiß 18 %, davor Vorberge und Häuser in Dunkelblau mit 1-px-Kanten in Hellweiß 18 %, Wahrzeichen (Olympiaturm und Zeltdach, Theatinerkirche, Frauenkirche, Neues Rathaus, Alter Peter, Friedensengel, zwei Hochhäuser) mit Kanten in Hellweiß 50 %, Fenster als kleine Punkte. Himmel durchsichtig, keine Beschriftungen, keine Koordinaten, keine Bewegung. Lädt erst, wenn es gebraucht wird (`loading="lazy"`), Alternativtext leer, weil es Schmuck ist. Am Handy zeigt es die Mitte (Frauenkirche), mindestens 160 px hoch.
- **Mauszeiger.** Nur bei `hover: hover` und `pointer: fine`; das Element legt `site.js` an, der echte Zeiger bleibt sichtbar. Normal ein Punkt von 10 px in `--zeiger` der Stelle darunter (Dunkelblau auf hell, Hellweiß auf Dunkelblau). Über Links wird er zu einem Ring von 24 px mit 1,5-px-Rand (Entscheidung: ein voller Punkt dieser Größe würde den Linktext verdecken), über Projekt-Karten (`data-zeiger="karte"`) ein voller Kreis von 64 px, über Knöpfen und Eingabefeldern verschwindet er, beim Klicken schrumpft er. Nachlauf 20 % je Bild. Jede Taste blendet ihn aus, bis die Maus sich wieder bewegt, damit er den Fokus nie verdeckt. Ruhige Fassung: kein Nachlauf, keine Übergänge, Bedienung gleich.
- **Seitenübergänge.** Nur CSS: `@view-transition { navigation: auto; }` innerhalb von `prefers-reduced-motion: no-preference`. Alte Seite blendet in `--dauer-kurz` aus, neue blendet in `--dauer-mittel` mit 16 px Weg nach oben ein. Der Menü-Knopf hat einen eigenen Namen und bleibt stehen. Browser ohne die Funktion wechseln normal; Zurück-Knopf und Tastatur bleiben unberührt.
- **Weiches Scrollen.** Nur bei Maus und nur beim Rad mit Rasten (Zeilen-Schritte oder ganzzahlige Schritte ab 50 px): die Seite gleitet nach (etwa 1 s). Touchpad, Tastatur, Sprungmarken, Suche im Browser, Zurück-Knopf, Bildschirmleser und Touch laufen über den Browser; jede Taste, jeder Klick und fremdes Scrollen hält den Nachlauf sofort an. Eigene Scrollbereiche (z. B. das Menü) scrollen selbst. Ruhige Fassung: aus.
- **Hereingleiten.** `data-herein` oder `data-herein="gruppe"`, siehe `werkzeug/LIESMICH.md`. Nur Blöcke unterhalb des ersten Bildschirms warten; ohne JavaScript, beim Drucken und bei „Bewegung reduzieren“ ist alles sichtbar.
- **Platzhalter.** Elemente mit `data-platzhalter` bekommen nur in der lokalen Vorschau (localhost) einen gestrichelten Rahmen in Signalrot.
- **Tempo.** `werte.css`, `grund.css` und die kritischen Teile von `geruest.css` und `bausteine.css` stehen verkleinert in jeder Seite (etwa 18 kB, gepackt etwa 5 kB; Messwerte in `werkzeug/LIESMICH.md`). Der Rest lädt als `assets/css/seite.css` ohne das erste Bild aufzuhalten, die Textschrift wird vorgeladen, `site.js` lädt mit `defer`. Nichts von fremden Servern.

### Bausteine
Gebaut von Agent F3. HTML zum Kopieren, Varianten und Regeln je Baustein: `quelle/BAUSTEINE.md`. Aussehen: `assets/css/bausteine.css` (Knöpfe, Einstieg, die Bewegung der Hauptüberschrift und seit der Korrektur von Phase 3 auch Abschnittskopf, Aufteilung, Stapel, Leistungs-Zeilen, Aufklapper, Schritte und Kapitel stehen vor `@kritisch-ende` und werden eingebettet, weil sie auf Unterseiten am Rechner schon im ersten Bildschirm stehen und sonst beim Nachladen verrutschen), Verhalten: `assets/js/site.js` (Teile `nummernleiste`, `aufklapper`, `showreel`, `videos`, `momente`, `wege`, `zweiklick`). Probe: `stilprobe/index.html`. Leere Seite zum Kopieren: `quelle/vorlagen/seite.html`; Leistungsseiten aus `quelle/vorlagen/leistung.html` (Seitenmuster in `quelle/BAUSTEINE.md`).

- **Knöpfe.** Höhe 48 px (am Seitenende 56 px und Schrift `--gr-text`), Ecken 8 px, Schrift `--gr-klein` 600, eine Zeile. Hauptknopf `--knopf-grund` mit `--knopf-text`; zweiter Knopf durchsichtig mit Rahmen `--linie-stark`. Hover (nur Maus): Füllung steigt von unten (oben gerundet, am Ende gerade), Text rollt nach oben und kommt von unten nach. Hauptknopf füllt sich mit `--knopf-fuellung`, der zweite mit `--knopf-grund`. **Entscheidung:** Die Hover-Füllung des Hauptknopfs ist Alpenblau (Rolle `--knopf-fuellung`); der Plan nennt Alpenblau für Betonung, Links und Fokus, die Füllung ist eine Erweiterung, weil sie den Wechsel klar zeigt und Hellweiß darauf 6,6 : 1 erreicht. **Entscheidung:** Auf Dunkelblau ist die Füllung des Hauptknopfs Dunkelblau; damit der Knopf nicht im Grund verschwindet, zeigt er dabei einen 1-px-Rand in der neuen Rolle `--knopf-kante` (hell: Alpenblau, also unsichtbar; dunkel: Hellweiß). Am Handy stehen die zwei Knöpfe untereinander über die volle Breite. Text-Link mit Pfeil (`pfeillink`): halbfett, 1-px-Linie darunter, Pfeil in `--akzent`, Text rollt beim Überfahren.
- **Einstieg.** Die `h1` hat zwei Teile: große Zeile in `--gr-titel` (Unterseiten außer Leistungsseiten: `--gr-h1` über die Klasse `einstieg-unterseite`) und Leistungszeile in `--gr-vorspann` 400 (Plan: beides zusammen ist die Hauptüberschrift). Darunter die Knöpfe. **Entscheidung (nach R1, wie im 3D-Test):** Mit Bühne (Startseite) stehen ab 900 px Überschrift und Knöpfe links in 6 Spalten, mittig in der Höhe, und die Bühne rechts in 6 Spalten über die volle Höhe des Einstiegs (höchstens etwa ein Bildschirm). Ohne Bühne (Leistungsseite) läuft die Überschrift über 11 Spalten. Am Handy alles untereinander, Bühne 4 : 3 unter den Knöpfen. Die große Zeile bricht frei um (kein `text-wrap: balance`, sonst stünde „Schritt“ allein in einer Zeile), wird aber nie getrennt (`hyphens: manual`, seit Phase 3). **Entscheidung (Phase 3):** Auf Leistungsseiten laufen unter 600 px große Zeile und Leistungszeile als fortlaufender Text der `h1`, damit der Browser die ganze Überschrift als größtes Element misst; das Aussehen bleibt gleich.
- **Nummer-Label und Abschnittskopf.** Nummer in Geist Mono und `--akzent`, 24-px-Linie und Wort in `--text`. Kopf: Label, `h2` (höchstens 18 em breit), Einleitung (34 em), Abstand nach unten 64 bis 96 px. Variante `abschnittskopf-zeile` (Phase 3): ab 900 px ein Text-Link rechts neben der `h2`, unten bündig (Projekte auf Leistungsseiten).
- **Nummern-Leiste.** **Entscheidung (nach R1):** ab 1200 px fest am linken Rand, mittig im Seitenrand, senkrecht mittig. Oben die Nummer des aktuellen Abschnitts (13 px Geist Mono, `--text`, halbfett), unten die des letzten (`--nebentext`), dazwischen eine senkrechte 1-px-Spur in `--linie` mit einem 8-px-Querstrich in `--linie-stark` je Abschnitt (Abstand 24 px). Der Punkt der Marke (8 px, `--akzent`) wandert beim Scrollen von Marke zu Marke. Grund: Die frühere Fassung (alle Nummern rechts, dunkles Fortschrittsstück) glich der Leiste von Links der Isar fast genau, und ab 900 px lag sie auf der Inhaltskante. Name des Abschnitts beim Überfahren einer Marke als kleines Etikett in Knopf-Farben. Passt die Farbe dem Grund darunter an (wie der Menü-Knopf), blendet über dem Fuß und bei offenem Menü aus. **Entscheidung:** für Bildschirmleser und Tastatur unsichtbar (`aria-hidden`, nicht fokussierbar), weil sie nur die Reihenfolge der Seite wiederholt und sonst jeden Tab-Durchgang verlängert.
- **Karten.** Innenabstand 32 px, Ecken 8 px, flach; hell über `flaeche`, dunkel über `dunkel`. Als Link färbt sich die Überschrift beim Überfahren in `--akzent`.
- **Leistungs-Zeile.** Zeile mit 1-px-Linie oben: Name (`--gr-h4`), ein Satz (`--gr-klein`, `--nebentext`), Pfeil; ab 600 px in drei Spalten (2 : 3 : Pfeil).
- **Etikett.** Label-Schrift in einem Rahmen `--linie-stark`, Ecken 4 px. Nur die Leistung.
- **Projekt-Karte.** Bild 3 : 2 mit 8 px Ecken, darunter Name (`h3`) und Etikett. Showreel: Video legt sich über das Standbild und blendet in `--dauer-mittel` ein; am Handy höchstens 5 Sekunden je Einblenden (WCAG 2.2.2). **Entscheidung:** Die Showreels sind kurze Videos (7 s, 960 × 640, stumm, 0,2 bis 0,7 MB), in denen die jeweilige Projektseite langsam nach unten scrollt; aufgenommen aus den Seiten unter `referenzen/`, damit alle fünf Projekte gleich aussehen und nichts Fremdes darin steckt. Im Raster (`aufteilung-versetzt`) zwei Karten je Reihe, die zweite tiefer gesetzt.
- **Fallstudie.** Große Karte (meist `dunkel`), Innenabstand 16 bis 24 px, ab 900 px Bild 7 : Text 5.
- **Aufklapper.** `details` und `summary`, Linien oben und unten, links ein 44-px-Quadrat mit Plus (offen: gefüllt in Knopf-Farben, Plus wird Minus), Titel `--gr-h3`, Vorschau der Leistungen in `--nebentext`; ab 900 px stehen Vorschau und die Sätze der Leistungs-Zeilen bündig. **Entscheidung (nach R1):** keine Nummer und das Zeichen links statt rechts, weil rechts der feste Menü-Knopf darüber lag und Klicks abfing. Kleine Fassung für Fragen mit Titel in `--gr-h4`.
- **Schritte.** Vier Schritte mit 1-px-Linie oben, Nummer in Geist Mono `--gr-h3` und `--akzent`. **Entscheidung:** Ab 900 px steigen die vier Schritte wie eine Treppe an (je 64 px höher), als stilles Bild für „Vom ersten Schritt zum Gipfel“.
- **Beleg-Zeilen.** Aussage (`--gr-h3`) links über 6 Spalten, Beleg rechts, Zahlen in Geist Mono; Linien zwischen den Zeilen. Keine Kacheln.
- **Zitat.** `--gr-h3` halbfett, Anführungszeichen hängen leicht heraus, darunter Name und Rolle.
- **Verweis- und Hinweis-Zeile.** Verweise als Text-Links mit Label „Passt dazu“; Hinweis-Zeile als `flaeche` mit Satz und Text-Link.
- **Medium und Rahmen.** Seitenverhältnisse 3 : 2 (Standard), 4 : 5, 16 : 9, 1 : 1; Grund `--flaeche` beim Laden. Video: Standbild als verzögert geladenes `img` darunter (kein `poster`, das lädt sonst sofort), Knopf „Video anhalten“ (44 px, Knopf-Farben, Ecke unten rechts). Browser-Rahmen: 1-px-Rahmen `--linie-stark`, schmale Leiste mit Adresse in Geist Mono, keine Ampel-Punkte. Handy-Rahmen: 8 px Rand in `--knopf-grund`, Bildschirm 390 : 844 mit 4 px Ecken.
- **Formular.** Bezeichnung über dem Feld (`--gr-klein` 600), Feld 48 px hoch, Grund `--flaeche`, Rahmen `--linie-stark`, Fokus: Rahmen und 2-px-Fokusring in `--fokus`; Fehler: Rahmen `--fehler`, Meldung darunter mit Symbol „hinweis“ und Text. Auswahl-Kacheln: Kästchen 20 px mit 4 px Ecken; gewählt füllt sich die Kachel in Knopf-Farben mit Häkchen. Meldungen: Fehler mit Rahmen und Titel in `--fehler`, Erfolg als `flaeche` mit Häkchen in `--akzent`. Fortschritt: Linien von 2 px je Schritt, erledigt `--text`, aktuell `--akzent`, am Handy nur Linien und die Zeile „Schritt 2 von 4 · Name“.
- **Wahl zwischen drei Wegen.** Ein gerahmtes Feld mit drei Teilen (ab 900 px nebeneinander), gewählter Teil in Knopf-Farben, Fokus darauf in `--knopf-text`; **Entscheidung:** Ein Kreis mit dem Punkt darin zeigt die Wahl, weil der Punkt das Kennzeichen der Marke ist.
- **Zwei-Klick.** `flaeche` oder `dunkel`, mindestens 384 px hoch, Kalender-Symbol, Titel, Hinweis auf Calendly mit Datenschutz-Link, Knopf „Kalender laden“.
- **Ladesymbol.** Drei Punkte von 8 px in `--akzent`, wachsen nacheinander (`--dauer-moment`, Versatz zwei Staffeln), immer mit Text.
- **Abschluss.** Frage in `--gr-h1` (höchstens 14 em breit), Knöpfe groß, Sicherheiten-Zeile.
- **Aufteilung und Stapel.** `aufteilung-7-5`, `-5-7`, `-6-6`, `-5-4-3`, `-versetzt` stellen Bausteine im 12er-Raster nebeneinander (am Handy untereinander), `stapel` setzt 64 px zwischen Bausteine. Höchstens zwei gleich breite Karten nebeneinander. Seit Phase 3: `aufteilung-gedreht` (Text im Quelltext zuerst, ab 900 px Bild links in 7 Spalten), `aufteilung-unten` (Teile unten bündig, für die Bühne der Leistungsseiten).
- **Kapitel (Phase 3).** Textblock eines Bausteins der Leistungsseite: `h2` (höchstens 12 em), ein Absatz, eine kurze Liste, höchstens ein Text-Link; 24 px Abstand dazwischen. Kein Label, keine Nummer, kein Symbol davor.
- **Sinnbild (Phase 3).** Ein Linien-Symbol (96 px) in `--akzent` auf `flaeche` im Format 4 : 3. **Entscheidung (Korrektur Phase 3):** auf keiner Seite mehr, weil es wie ein fehlendes Bild wirkte; stattdessen kleine Oberflächen aus den Grundteilen.
- **Seitenmuster Leistungsseite (Phase 3).** Drei Farbzonen (Einstieg grau, Bausteine hellweiß mit genau einer dunklen Bühne, Projekte und Verweise grau, Abschluss dunkel) und vier Anordnungen (A Text 5 / Bild 7, B gedreht, C Bühne über die volle Breite, D Text 7 / Bild 5). Einzelheiten und Regeln: `quelle/BAUSTEINE.md`, „Seitenmuster Leistungsseite“.
- **Kreative Momente.** Umsetzung der Liste unter Motion über `data-moment` (siehe `quelle/BAUSTEINE.md`, Abschnitt 25). Kleine Abweichung: Die Zeilen starten bei 110 % statt 105 % unter der Kante, weil jede Zeile unten 0,1 em Platz für Unterlängen („p“, „g“) braucht. Versatz von Zeile zu Zeile: `--versatz-zeile` (90 ms).

## Motion

Mittel viel Bewegung, dazu wenige kreative Momente an wichtigen Stellen. **Abschließende Liste:** Nur die Muster unten sind erlaubt. Alles andere braucht eine neue Entscheidung.

### Werte
| Variable | Wert | Wofür |
|---|---|---|
| `--dauer-kurz` | 160 ms | Farbwechsel, kleine Zustände |
| `--dauer-mittel` | 320 ms | Aufklappen, Menü, kleine Teile |
| `--dauer-fuellung` | 500 ms | Füllung im Knopf |
| `--dauer-lang` | 800 ms | Hereingleiten, rollender Text |
| `--dauer-moment` | 1100 ms | kreative Momente |
| `--verlauf-aus` | cubic-bezier(.16, 1, .3, 1) | Standard: schnell los, weich an |
| `--verlauf-beide` | cubic-bezier(.65, 0, .35, 1) | Wege, die im Bild beginnen und enden |
| `--verlauf-fuellung` | cubic-bezier(.4, 0, 0, 1) | Knopf-Füllung (wie die alte Seite) |
| `--weg` | 1,5 rem (24 px) | Strecke beim Hereingleiten |
| `--staffel` | 70 ms | Versatz von Teil zu Teil, höchstens 6 Teile gestaffelt |

Bewegt werden nur `transform`, `opacity` und `clip-path`. Kein Federn, kein Überschwingen. Jede Bewegung läuft einmal, wenn ein Teil ins Bild kommt (ab etwa 15 % sichtbar), und nicht noch einmal beim Zurückscrollen. Endlos laufen dürfen nur das Showreel beim Überfahren, ein Video im Medium (mit Knopf zum Anhalten) und das Ladesymbol.

### Grundmuster
1. **Hereingleiten.** Blöcke erscheinen von unten: Deckkraft 0 auf 1, Weg `--weg`, `--dauer-lang`, `--verlauf-aus`, Geschwister gestaffelt mit `--staffel`. Ruhige Fassung: sofort sichtbar, keine Bewegung.
2. **Nummern-Leiste mit Fortschritt.** Ab 1200 px am linken Rand: aktuelle Nummer oben, letzte unten, dazwischen eine Spur mit einer Marke je Abschnitt; der Punkt wandert mit dem Scrollen von Marke zu Marke. Klick auf eine Marke springt zum Abschnitt. Ruhige Fassung: gleich (der Punkt folgt direkt dem Scrollen, ohne Nachlauf).
3. **Weiches Scrollen.** Die Seite gleitet beim Mausrad leicht nach (Nachlauf etwa 1 s). Nur bei Maus; Tastatur, Sprungmarken, Suche im Browser und Zurück-Knopf funktionieren unverändert. Ruhige Fassung: aus, normales Scrollen.
4. **Seitenübergänge.** Eingebaute Browser-Funktion (View Transitions zwischen Dokumenten): alte Seite blendet aus, neue blendet mit kurzem Weg nach oben ein, etwa 300 ms. Browser ohne die Funktion wechseln normal. Ruhige Fassung: aus.
5. **Eigener Mauszeiger.** Ein Punkt von etwa 10 px, folgt der Maus mit leichtem Nachlauf, wächst über Links (etwa 24 px) und Projekt-Karten (etwa 64 px), schrumpft beim Klicken. Nur bei feinem Zeiger (`pointer: fine`), der echte Zeiger bleibt für Text-Eingaben. **Entscheidung:** Die Farbumkehr läuft über die Rolle `--zeiger` (Dunkelblau auf hellem Grund, Hellweiß auf Dunkelblau) statt über einen Misch-Modus, weil der alte Misch-Modus über Alpenblau einen orangen Ton erzeugt und damit die Vier-Farben-Regel bricht. Über Knöpfen tritt der Punkt zurück, der Knopf zeigt seinen eigenen Hover. Ruhige Fassung: Punkt ohne Nachlauf und ohne Größenwechsel; der Mauszeiger verdeckt nie den Fokus.
6. **Knopf-Hover.** Füllung steigt von unten (oben anfangs gerundet, am Ende gerade), `--dauer-fuellung`, `--verlauf-fuellung`. Gleichzeitig rollt der Text nach oben aus dem Bild und dieselbe Beschriftung kommt von unten nach, `--dauer-lang`, `--verlauf-aus`. Nur bei Maus (`hover: hover` und `pointer: fine`). Ruhige Fassung: nur Farbwechsel in `--dauer-kurz`.
7. **Showreel der Projekt-Karten.** Rechner: beim Überfahren spielt ein kurzes, stummes Video der Projektseite. Handy: spielt, sobald die Karte gut im Bild ist, höchstens 5 Sekunden, dann wieder das Standbild. Standbild immer zuerst, Video lädt erst bei Bedarf, stoppt außerhalb des Bildes. Ruhige Fassung: nur Standbild.
8. **Kleine Zustände.** Aufklappen (Leistungsbereiche, Fragen): Höhe und Deckkraft in `--dauer-mittel`, `--verlauf-aus`. Vollbild-Menü: öffnet sich als Fläche von oben (Ausschnitt), Einträge gleiten gestaffelt herein, `--dauer-mittel` bis `--dauer-lang`. Farbwechsel bei Links und Feldern: `--dauer-kurz`. Ruhige Fassung: sofort, ohne Weg.

### Kreative Momente
Nach Art von DEPT, eigene Umsetzung. Höchstens zwei verschiedene Momente je Bildschirm und höchstens einer je Abschnitt.

1. **„Zeilen aus der Maske“.** Eine große Überschrift fährt Zeile für Zeile aus einer unsichtbaren Kante nach oben (jede Zeile in einem eigenen Ausschnitt, von 105 % auf 0), `--dauer-moment`, `--verlauf-aus`, Zeilen `--versatz-zeile` (90 ms) versetzt. Wo: große Abschnitts-Überschriften auf der Startseite, unterhalb des ersten Bildschirms. **Nie an der Hauptüberschrift (Entscheidung nach R2):** Eine Zeile, die verdeckt startet, zählt im Browser nie als größtes Element; gemessen wurde dann ein Bild oder die kleine Leistungszeile, und die große Zeile stand erst 1,2 s nach der ersten Anzeige. Die `h1` steht deshalb sofort und unbewegt. Ruhige Fassung: Text steht sofort.
2. **„Ausschnitt öffnet sich“.** Ein Bild oder Video öffnet sich aus einem schmalen Ausschnitt zur vollen Fläche (`clip-path`), das Bild darin zieht dabei leicht von 108 % auf 100 % zurück, `--dauer-moment`, `--verlauf-beide`. Wo: Fallstudie MAT, Projektbilder, Bergfoto auf „Über uns“. Ruhige Fassung: Bild steht sofort voll da.
3. **„Der Punkt setzt“.** Der Punkt am Ende der Hauptüberschrift erscheint als Letztes: wächst aus der Mitte von 0 auf volle Größe, kurz nach dem Laden (`--dauer-mittel` Verzögerung, `--dauer-mittel`, `--verlauf-aus`). Wo: Hauptüberschrift (`data-moment="punkt"`, nur CSS), Ladesymbol. Ruhige Fassung: Punkt steht sofort, ohne Verzögerung.
4. **„Linie zieht“.** Eine 1-px-Linie zieht von links nach rechts über die Breite (`scaleX` 0 auf 1, `--dauer-lang`, `--verlauf-beide`), danach gleiten Nummer und Label des Abschnitts herein. Wo: Beginn wichtiger Abschnitte, Schritte im Ablauf, Trennlinien in Listen. Ruhige Fassung: Linie steht sofort.
5. **„Ziffern-Walze“.** Zweistellige Nummern in Geist Mono rollen wie ein Zählwerk von unten in ihre Position (jede Ziffer in einem Ausschnitt, `--dauer-lang`, zweite Ziffer 70 ms später). Wo: Ablauf-Schritte 01 bis 04, Nummern in der Leiste beim Abschnittswechsel, echte gemessene Werte (z. B. Ladezeit). Nie für erfundene Zahlen und nie als Kennzahlen-Kachel. Ruhige Fassung: Ziffer steht sofort.

Der 3D-Einstieg der Startseite (Geräte mit den fünf Projektseiten, reagiert auf Maus und Scrollen, Standbild zuerst, lädt nach der Überschrift, ruhigere Fassung am Handy und bei „Bewegung reduzieren“) ist ein eigener Baustein aus dem 3D-Test und zählt nicht zu den Momenten oben. **Tempo-Regel für den 3D-Einstieg:** Kein Gerätebild darf am Bildschirm größer sein als die Hauptüberschrift (Faustwert unter 60 % ihrer Fläche), am Handy höchstens die 640- bzw. 240-px-Bilder, Bilder im ersten Bildschirm nie `loading="lazy"`, das Szenen-Skript erst nach der Überschrift und bei „Bewegung reduzieren“ gar nicht. Gemessen im 3D-Test: Wird ein Gerätebild größer, steigt die Ladezeit am Handy von 0,72 auf 1,94 s. Einzelheiten: `stilprobe/3d-test/bericht.md`. **Umsetzung (Phase 2):** Teil `<!-- teil:einstieg-szene -->` mit `assets/css/szene.css` und `assets/js/szene.js` (beide eingebettet, keine eigene Anfrage). Fünf flache Geräte als ansteigende Linie von links unten nach rechts oben, wie Stufen zum Gipfel, MAT Elektrotechnik oben, vorn und am größten; am Handy nur MAT und die zwei Handys. Bewegung nur als Antwort auf Maus (bis etwa 7 Grad Neigung) und Scrollen (Kippen und Auseinanderrücken in der Tiefe), weich nachgeführt, danach Stillstand; nie Schweben im Leerlauf. Das Skript startet nach der ersten Anzeige, `--dgx`, `--dgy` und `--spreizung` sind mit `@property` (`inherits: false`) angemeldet und gelten nur an der Gruppe.

### Verboten
Stehende Scroll-Strecken (Abschnitt bleibt stehen, Inhalt wechselt), Text, der sich Wort für Wort einfärbt, Lade-Intro, Parallaxe-Ebenen, federnde oder überschwingende Bewegung, Wackeln, endlose Schleifen außer Showreel und Ladesymbol, Bewegung, die Lesen verhindert, automatisch laufende Karussells.

### Bewegung reduzieren
`grund.css` setzt bei `prefers-reduced-motion: reduce` alle Animationen und Übergänge auf nahezu null. Jedes Muster hat zusätzlich die oben genannte ruhige Fassung, die Inhalte immer sichtbar lässt (nie bei Deckkraft 0 hängen bleiben). Skripte prüfen die Einstellung selbst und starten weiches Scrollen, Seitenübergänge, Nachlauf des Zeigers und Showreel-Videos gar nicht erst.

## Bilder, Videos, Symbole

### Fotos
- Echte, hochwertige Motive: Alpen, München, Details, Arbeit am Rechner, Material aus echten Projekten. Keine gestellten Business-Stockfotos, keine fremden Menschen, die wie Team oder Kundschaft wirken, keine erkennbaren KI-Bilder. Gründer nur mit den freigegebenen Porträts.
- Quelle, Urheber, Lizenz und Link jeder Datei in `Bildquellen.md`.
- Format AVIF mit WebP als Ersatz, in passenden Größen (`srcset`), Breite und Höhe immer angegeben. Seitenverhältnisse: 3 : 2, 4 : 5, 16 : 9, 1 : 1.
- Ecken 8 px. Keine Farbfilter, keine Verläufe oder Schleier über Fotos, kein Duoton. Text steht nie auf einem unruhigen Foto, sondern daneben oder auf einer Fläche.
- Bilder unterhalb des ersten Bildschirms laden verzögert (`loading="lazy"`).

### Videos
Kurz, stumm, mit Standbild (als verzögert geladenes Bild unter dem Video, nicht als `poster`), Laden erst bei Bedarf (`preload="none"`), Start erst im Bild, Stopp außerhalb. Was von selbst startet und länger als 5 Sekunden läuft, hat einen Knopf zum Anhalten (WCAG 2.2.2). Videos mit Ton bekommen Untertitel und starten nie von selbst.

### Linien-Symbole
Eigenes Set (etwa 20 Symbole) in `assets/symbol/` als SVG. **Entscheidung (F3):** alle Symbole stehen in einer Sammeldatei `assets/symbol/symbole.svg` und werden mit `<svg class="symbol"><use href="/assets/symbol/symbole.svg#name"/></svg>` eingebunden, damit sie die Schriftfarbe übernehmen (`currentColor`) und nur eine Datei laden. Vorhanden (Stand 15.12.2026, Phase 2): 30 Symbole, je eines für die fünf Bereiche (`bereich-…`) und die zehn Leistungen (`leistung-<kennung>`), dazu Kontakt (`telefon`, `brief`, `uhr`, `ort`), `pruefliste`, `kreuz`, `video` und die Grundsymbole `pfeil`, `pfeil-schraeg`, `haken`, `hinweis`, `kalender`, `schloss`, `pause`, `abspielen`. Liste mit Zweck: `quelle/OBERFLAECHEN.md`, Abschnitt 7; Übersicht: `stilprobe/oberflaechen`.
- Raster 24 × 24 px, 2 px Innenabstand (Zeichenfläche 20 × 20).
- Strich 1,5 px bei 24 px Größe, skaliert mit; keine Füllung außer dem Punkt.
- Enden und Ecken rund (`stroke-linecap: round`, `stroke-linejoin: round`).
- Farbe nur `currentColor`, also aus der Rolle. Eine Farbe je Symbol.
- Geometrisch und knapp, Winkel in 45-Grad-Schritten, wo es geht. Keine Symbole in Kacheln mit Überschrift und Dreizeiler.
- Pfeile und Häkchen gehören zum Set (die Schriften haben sie nicht).

### Nachgebaute Oberflächen
Für Leistungsseiten werden Oberflächen in HTML und CSS nachgebaut (z. B. Suchergebnis, Anfrage-Formular, Assistent im Gespräch):
- Nur in webgipfels Farben, Schriften, Ecken und Linien; keine Schatten, kein Glas, keine Fensterrahmen mit Ampel-Punkten.
- Inhalte sind erkennbar Beispiele („Ihr Betrieb“, „Beispiel-Anfrage“), keine erfundenen Kundennamen, Bewertungen oder Zahlen, die echt wirken.
- Leicht reduziert: graue Platzhalter-Balken statt Fließtext, wo der Inhalt nichts beiträgt.
- Für Bildschirmleser als ein Bild mit Beschreibung ausgezeichnet (`role="img"` und `aria-label`), nicht als echte Bedienelemente.
- **Der runde Punkt als Detail (Entscheidung Phase 2):** In Symbolen ist der gefüllte Punkt das wiederkehrende Zeichen der Marke (Pupille, Federloch, Ziel einer Seite). In Oberflächen steht er nur für einen Zustand (erledigt, aktiv, offen als Ring, Griff), nie als Schmuck vor jeder Zeile.
- **Balken eckig (Entscheidung Phase 2):** Platzhalter-Balken haben keine Rundung. Gerundete Balken sind der Standard jeder Wireframe-Vorlage; eckige wirken präziser und passen zu den Monospace-Details. Kästen 4 px, Karten 8 px.
- **Kundenbeispiele ohne webgipfels Zeichen (Korrektur Phase 3):** Ein Beispiel-Logo („Ihr Name“) hat ein neutrales Zeichen (kleines Quadrat, Raute), nie den runden Punkt von webgipfel. Das Erscheinungsbild von webgipfel selbst zeigen nur Oberflächen, die ausdrücklich webgipfel nennen (Stilblatt, Farbtafel).
- **Blasser Text (Korrektur Phase 3):** `ob-blass` (halbe Deckkraft) nur für Balken und Bildplätze; Text darin bliebe unter 4,5 : 1. Nebensächlicher Text bekommt `ob-neben` (`--nebentext`).
- **Baukasten:** Grundteile und fertige Oberflächen in `assets/css/oberflaechen.css` (je Seite über `css:` im Kopfblock), Anleitung mit HTML zum Kopieren in `quelle/OBERFLAECHEN.md`. Bewegung nur über `data-moment="punkt"` (Punkte und Haken setzen sich nacheinander), `data-moment="linie"` (Verlaufslinie und Zeilen ziehen) und Hereingleiten; ruhige Fassung: alles steht sofort.

## Do's and Don'ts

### Do:
- **Do** nur Variablen aus `werte.css` benutzen und in Bausteinen nur Rollen (`--grund`, `--text`, `--akzent` …).
- **Do** dunkle Abschnitte und Karten über die Klasse `dunkel` bauen, helle Inseln darin über `hell` oder `weiss`.
- **Do** jede Hauptüberschrift mit dem runden Punkt in `--akzent` enden lassen (außer Fragen) und auf der Startseite jeden Hauptabschnitt mit „02 —“-Label nummerieren.
- **Do** Zahlen und technische Angaben in Geist Mono mit gleich breiten Ziffern setzen.
- **Do** Kontraste aus der Tabelle oben einhalten; neue Paare vorher rechnen.
- **Do** jede Bewegung mit ruhiger Fassung bauen und Hover nur bei Maus zeigen. Was von selbst läuft und länger als 5 Sekunden dauert, bekommt einen Knopf zum Anhalten.
- **Do** Ecken 8 px (4 px bei sehr kleinen Teilen) überall gleich halten.

### Don't:
- **Don't** Verläufe, Schatten, Glas, Unschärfe oder Leuchten benutzen.
- **Don't** Alpenblau auf Dunkelblau setzen, weder als Text noch als Punkt oder Linie.
- **Don't** weitere Farben einführen; Signalrot nur in Formularen.
- **Don't** Pillen-Knöpfe, Kennzahlen-Kacheln, 80-px-Rundungen, Inter Tight, die alten Farben (Night Ridge `#0f3466`, altes Alpenblau `#1f5aa6`, Sandstein, Ocker, Eisblau) oder das Bergfoto als Einstieg wieder aufnehmen.
- **Don't** Kachel-Raster aus Symbol, Überschrift und Dreizeiler bauen, keine drei gleichen Karten nebeneinander als Standard-Abschnitt.
- **Don't** Überschriften in Großbuchstaben setzen (nur Labels) und nichts kursiv setzen.
- **Don't** zentrierte Heldenbereiche, Symbolreihen über der Überschrift, Hell-/Dunkel-Schalter, Koordinaten oder Ortsbeschriftungen als Schmuck.
- **Don't** Schriften, Bilder oder Bibliotheken von fremden Servern laden.
- **Don't** die Hauptüberschrift bewegen oder verdeckt starten lassen (Ladezeit) und keine Nummern in Aufklappern, Karten oder Listen neben einem Label.
- **Don't** Pfeile oder Häkchen als Schriftzeichen setzen.
- **Don't** Bewegungsmuster außerhalb der Liste im Abschnitt Motion erfinden.
