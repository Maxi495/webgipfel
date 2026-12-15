# Entscheidungen beim Bau

Hier steht jede Entscheidung, die beim Bau gefallen ist und nicht wörtlich im `Gesamtplan.md` steht (Regel aus `PROMPT-Neubau.md`, Abschnitt 5). Je Entscheidung ein Satz mit Grund. Maxi kann jede davon ändern.

## Ablauf

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Die Phasen laufen ohne Wartezeit nacheinander durch. Nach jeder Phase gibt es trotzdem Bilder, einen Commit und einen kurzen Bericht. | Maxis Anweisung im Chat: „Beginne mit Phase 1 und mach danach weiter bis zum Ende.“ Sie geht dem Haltepunkt im Bauauftrag vor. |
| 14.12.2026 | Unverändert nur auf Maxis ausdrückliches Ja: Push, Merge, Live-Gang, alles Kostenpflichtige (z. B. Higgsfield), Änderungen an Vercel, Supabase, DNS, Resend, Calendly, Google. | Abschnitt 6 des Bauauftrags (Unverhandelbar). |
| 14.12.2026 | Was am Haltepunkt von Phase 1 entschieden worden wäre (Logo, 3D-Weg, Schrift), wird vorläufig nach dem Gesamtbild gewählt und so gebaut, dass ein Tausch später nur wenige Dateien betrifft. | Sonst könnte der Bau nicht weiterlaufen; Maxi und Aleks entscheiden endgültig. |
| 14.12.2026 | Phase 1 bauen mehrere Agenten nacheinander (Grundlagen, Gerüst, Bausteine) statt eines einzigen; 3D-Test und Logo laufen daneben in eigenen Ordnern; drei Prüfer und eine Korrektur-Runde schließen ab. | Ultra Code. Die Reihenfolge bleibt streng nacheinander, damit das Fundament aus einem Guss ist. |
| 15.12.2026 | Die Bau-Agenten laufen auf dem Modell Opus statt Fable, mit hoher statt höchster Denkstufe; höchstens drei arbeiten gleichzeitig. Fable bleibt für die Leitung und für einzelne gestalterisch entscheidende Schritte (Logo, Gestaltungs-Kritik), wenn das Wochen-Kontingent es zulässt. | Sechs Fable-Agenten haben das 5-Stunden-Limit dreimal nach rund 20 Minuten aufgebraucht und wurden jedes Mal mitten in der Arbeit abgeschnitten; das Wochen-Limit für Fable stand bei 83 %. So wäre der Bau nicht fertig geworden. Maxi kann jederzeit „alles mit Fable“ sagen, dann dauert es entsprechend länger. |
| 15.12.2026 | Jeder Agent hält seinen Fortschritt in einer Notiz fest und macht nach einem Abbruch dort weiter; Agenten lesen eine Kurzfassung des Gesamtplans (`Agenten-Kurzfassung.md`) statt aller Planungsdateien. | Nach einem Limit ging bisher die halbe Arbeit verloren; das Lesen aller Dateien kostete jeden Agenten viel Kontingent. |
| 15.12.2026 | Phase 1 ist in zwei Teile geteilt: 1a Bau (Grundlagen, Gerüst, Bausteine, Stilprobe, 3D-Test), 1b Logo-Entwürfe, drei Prüfer, Korrektur. Der Weckruf kommt nur noch alle zwei Stunden. | Dazwischen kann die Leitung prüfen, und das Logo kann nach dem Wochen-Reset mit dem stärkeren Modell entstehen. Jeder Weckruf kostet Kontingent. |

## Ordnung und Dateien

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Gearbeitet wird auf dem neuen Branch `neuaufbau` (abgezweigt vom Stand `origin/main`, Commit `82ec29f`). | Gesamtplan, Abschnitt 13. |
| 14.12.2026 | Neue Dateien liegen in eigenen Unterordnern: `assets/css/`, `assets/js/`, `assets/schrift/`, `assets/bild/`, `assets/symbol/`, `assets/marke/`, dazu `quelle/` (Seitenquellen und gemeinsame Teile), `werkzeug/` (lokales Hilfsskript) und `stilprobe/` (nur lokale Vorschau). Die alten Dateien bleiben bis zur Abnahme liegen und wandern dann nach `~/Archiv`. | So kommen sich alte und neue Seite auf dem Branch nicht in die Quere, und es wird nichts gelöscht. |
| 14.12.2026 | `quelle/`, `werkzeug/`, `stilprobe/`, `planung/` und `Bildquellen.md` stehen in `.vercelignore`. | Ausgeliefert wird nur das fertige HTML. |
| 14.12.2026 | Aufgeräumt: `Prompts/` und `social media /` nach `Material/`, die drei KI-PNG-Dateien nach `Material/Bilder/KI-Portraets/`, das Unsplash-Original `nicolas-gormer-…jpg` nach `Material/Bilder/`, `archiv/kundenstimmen.html` nach `~/Archiv/webgipfel-kundenstimmen-platzhalter-2026-12-14/`. | Gesamtplan, Abschnitt 15. Nichts gelöscht. |
| 14.12.2026 | Die drei nicht eingecheckten Bilder `gipfel-1000.webp`, `leistungen-poster-900.webp` und `projekt-kontorhaus.jpg` kommen vorerst nicht ins Git. | Keine Seite benutzt sie. Sie kommen hinein, sobald die neue Seite sie verwendet. |
| 14.12.2026 | Die alten `PRODUCT.md` und `DESIGN.md` liegen als Kopie in `~/Archiv/webgipfel-design-dateien-alt-2026-12-14/`. | Sie werden neu geschrieben; nichts löschen. |
| 14.12.2026 | Die Planung liegt als Kopie in `website/planung/neuaufbau/` (alle Dateien aus `Neuaufbau/`). Auf Schlüssel, Passwörter und Kundendaten durchsucht: nichts gefunden. | Gesamtplan, Abschnitt 15. **Hinweis für Maxi vor dem ersten Push:** Das Repository ist öffentlich. In der Planung stehen auch interne Einschätzungen (z. B. dass die Gründer-Porträts KI-erzeugt sind, Budgets der Zielgruppe, offene Punkte zu Rechtsform und Preisen). |

## Technik

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Adress-Regel der zwei Knöpfe: „Projekt anfragen“ führt zu `/kontakt?weg=anfrage` (von einer Leistungsseite zusätzlich `&leistung=<kennung>`), „Kostenloses Erstgespräch“ zu `/kontakt?weg=termin`, Rückruf ist `/kontakt?weg=rueckruf`. Englisch gleich, auf `/en/contact`. Kennungen: `webdesign`, `landing-pages`, `onlineshops`, `seo`, `werbeanzeigen`, `ki-loesungen`, `3d`, `logo`, `inhalte`, `betreuung`. | Der Gesamtplan verlangt vorgewählten Weg und angekreuzte Leistung, nennt aber keine Adressen. Eine Regel für alle Seiten. |

## Gestaltung

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Schrift: **Host Grotesk** statt Inter, Monospace **Geist Mono**, beide selbst gehostet (freie Lizenz OFL). Vorläufig, Maxi sieht den Vergleich unter `/stilprobe/schriftvergleich`. | Der Gesamtplan sieht Inter nur testweise vor; im Vergleich wirkte Inter austauschbarer. Entscheidung des Grundlagen-Agenten nach Bildvergleich. |
| 14.12.2026 | Signalfarbe für Fehlermeldungen in Formularen: Rot `#A8281C` (einzige Ausnahme von den vier Farben). | Im Gesamtplan offen; braucht genug Kontrast auf Grau und Hellweiß. |

| 15.12.2026 | 3D-Einstieg: Empfehlung des Tests ist **CSS-3D** (ohne Bibliothek). Vorläufig so geplant; die Fassungen mit eigenem WebGL und mit Three.js liegen zum Vergleich unter `/stilprobe/3d-test/`. | Gleiches Aussehen wie die WebGL-Fassungen, kleinste Datenmenge (2,9 kB Skript statt 111 kB), die Überschrift bleibt das größte Element (am gedrosselten Handy 0,72 s). Die Bildrate auf echten Handys müssen Maxi und Aleks prüfen. |
| 15.12.2026 | Mauszeiger: Der Punkt wechselt die Farbe über die Fläche darunter (Dunkelblau auf hell, Hellweiß auf Dunkelblau) statt über den alten Misch-Modus; über Links wird er ein Ring, über Knöpfen tritt er zurück. | Der alte Misch-Modus erzeugt über Alpenblau einen orangen Ton und bricht die Vier-Farben-Regel. Bitte am Bildschirm bestätigen. |
| 15.12.2026 | Kopfzeile: Die Wortmarke scrollt mit weg, nur der Menü-Knopf (Quadrat mit 8 px Ecken) bleibt oben rechts stehen. Das Vollbild-Menü ist hellweiß, die Punkte tragen Nummern 01 bis 07. | Eine feste Leiste läge über dem Inhalt, Glas und Pillen sind ausgeschlossen; „Ihr Projekt“ soll in Alpenblau stehen, das geht nicht auf Dunkelblau. |
| 15.12.2026 | Panorama im Fuß neu gezeichnet als flache Linienzeichnung (Alpen, Vorberge, Häuser, acht Wahrzeichen) in Hellweiß-Stufen auf Dunkelblau, erzeugt von `werkzeug/panorama.mjs`. | Eigenständig, ohne Ortsbeschriftungen, 22 kB statt 750 kB. Gefällt es nicht, lässt es sich über das Skript ändern. |
| 15.12.2026 | Showreels der Projekt-Karten sind neu aufgenommen: 7 Sekunden stummes Video, in dem die jeweilige Projektseite langsam scrollt. | Alle fünf Projekte sehen so gleich aus und enthalten nur eigenes Material; sie werden nach dem Reparieren der Referenzseiten neu aufgenommen. |
| 15.12.2026 | Es gibt keine Erfolgsfarbe: Erfolg wird mit Text und Häkchen gemeldet; auf Dunkelblau stehen Fehler in Hellweiß mit Symbol. | Es bleibt bei einer einzigen Ausnahmefarbe (Signalrot). |
| 15.12.2026 | Fünf benannte „kreative Momente“ sind erlaubt: Zeilen aus der Maske, Ausschnitt öffnet sich, Der Punkt setzt, Linie zieht, Ziffern-Walze. Verboten zusätzlich: Parallaxe, Federn, automatisch laufende Karussells. | Der Plan verlangt einzelne kreative Momente; eine feste Liste verhindert, dass jede Seite eigene Effekte erfindet. |

| 15.12.2026 | **Logo vorläufig: Entwurf C „Punkt mit Grat“** (das Zeichen ist der Punkt selbst, eine Gratlinie teilt ihn). Zweite Wahl A „Winkel und Punkt“. Die Wortmarke steht durchgehend in Host Grotesk 800, Buchstaben in Dunkelblau, Punkt als Kreis in Alpenblau (auf Dunkelblau in Hellweiß). Dateien in `assets/marke/`; alle Entwürfe unter `/stilprobe/logo/`. | Empfehlung der Gestaltungs-Kritik: C ist bei 16 px am klarsten und verbindet Logo, Mauszeiger, Aufzählung und Favicon. Tausch ist eine Zeile in `marke.mjs`. **Maxi und Aleks entscheiden; vorher Bildersuche und Markenregister (DPMA, EUIPO) prüfen.** |
| 15.12.2026 | Menü-Knopf rund (statt Quadrat), Nummern-Leiste links und erst ab 1200 px Breite, mit einem wandernden Punkt als Fortschritt. | Die erste Fassung glich in der Ausführung fast genau linksderisar.com (Leiste rechts, quadratischer Knopf). Vorbilder dienen zum Orientieren, nie zum Kopieren; Links der Isar sitzt zudem an derselben Adresse. |
| 15.12.2026 | Nummer-Labels („02 — LEISTUNGEN“) nur auf der Startseite; Aufklapper ohne eigene Nummern; je Bildschirm nur eine Zählweise. | Ein Label über jeder Überschrift ist ein Vorlagen-Muster, und mehrere Zählweisen entwerten die Nummern als Erkennungszeichen. |
| 15.12.2026 | Die Hauptüberschrift steht sofort und bewegt sich nicht; nur der Punkt setzt sich kurz danach. Der Punkt ist überall rund (auch in Überschrift und Wortmarke). | Tempo: Nur so zählt die Überschrift als größtes Element. Gemessen an der Stilprobe (lokal, wie Vercel komprimiert): Handy 0,85 s, Rechner 0,17 s. Live wird nachgemessen. |
| 15.12.2026 | „English“ steht im Menü als kleine Zeile neben dem Knopf statt als achter großer Menüpunkt. | Die Sprachwahl ist kein Inhalt wie die sieben Punkte. Weicht vom Wortlaut des Plans ab, bitte bestätigen. |
| 15.12.2026 | Showreels laufen am Handy höchstens 5 Sekunden je Einblenden; jedes Video hat einen Knopf zum Anhalten. | Barrierefreiheit (bewegte Inhalte müssen anhaltbar sein). |
| 15.12.2026 | Neue Bausteine „Aufteilung“ und „Stapel“ (Inhalte nebeneinander und untereinander) sowie ein Einstieg für Unterseiten. | Ohne sie hätte jede Seite eigenes CSS gebraucht. |

| 15.12.2026 | **Von Maxi bestätigt:** Logo Entwurf C, Schrift Host Grotesk (mit Geist Mono), 3D-Einstieg in der gezeigten Art („kann auch anders sein, ist aber schon gut“). Die Zustimmung von Aleks steht noch aus. | Maxi im Chat nach den Bildern von Phase 1. |
| 15.12.2026 | **Grund der Seite etwas weißer: Grau jetzt `#F4F3F0`** statt `#F0EFEC`. Geändert in `assets/css/werte.css` (einzige Quelle), `DESIGN.md`, Kurzfassung und Gesamtplan. | Maxis Wunsch („ein kleines Stück weißer“). Alle Kontraste werden dadurch etwas besser (z. B. Alpenblau auf Grau 6,2 statt 6,0 : 1). Hellweiße Karten heben sich etwas weniger vom Grund ab (1,06 statt 1,10 : 1), bleiben aber sichtbar. |

## Phase 2b: Startseite und Material (15.12.2026)

| Datum | Entscheidung | Grund |
|---|---|---|
| 15.12.2026 | Startseite: 01 Einstieg, 02 Leistungen (weiß), 03 Ablauf (dunkel), 04 Projekte (grau), 05 Belege (dunkel), 06 Anfrage (hell). Kein Abschnitt „Kundenstimmen“, bis es echte gibt. FAQ, Über uns und das Fragefeld stehen nicht auf der Startseite. | Gesamtplan Abschnitt 9; nichts Erfundenes. |
| 15.12.2026 | Die Belege heißen „Selbst programmiert“ (Link auf die Fallstudie MAT), „Kurze Ladezeit“ (Messwert ist Platzhalter Nr. 1), „Schnell und ohne Stress“ (Antwort in 24 Stunden), „Direkt mit den Gründern“ (seit 2024). **Die Designreferenzen dienen nie als Beleg für eigene Gestaltung.** | Ihre Fußtexte nennen fremde Vorbilder; ein Prüfer hat den Widerspruch gefunden. |
| 15.12.2026 | 3D-Szene: fünf Geräte als ansteigende Stufen ohne Überdeckung, MAT am größten; am Handy drei Geräte. CSS und Skript stecken im Teil `einstieg-szene`. | Der Plan verlangt alle fünf Projekte; die Überschrift bleibt das größte Element (Handy 0,80 s lokal). |
| 15.12.2026 | Projektbilder und Showreels entstehen mit einem Befehl (`werkzeug/projekte-aufnehmen.mjs`, Drehbuch je Projekt). Das Kontorhaus-Showreel endet vor der erfundenen Kundengeschichte. Die Leiste „Gebaut von webgipfel“ ist in den Aufnahmen ausgeblendet. | Auf der Startseite soll nichts wie Kundenarbeit wirken. |
| 15.12.2026 | Leiste „Gebaut von webgipfel“ auf allen Referenzseiten: schmale dunkelblaue Zeile oben im Seitenfluss (36 px), drei Textlinks, scrollt mit weg. | Verdeckt nichts und greift nicht ins Aussehen der Referenzen ein. |
| 15.12.2026 | Alle vier Designreferenzen tragen im Fuß denselben Hinweissatz („<Name> ist eine Designreferenz von webgipfel mit erfundener Marke.“), die Herkunft der Gestaltung (steep.app, Slush, Dala, Wise) und erfundene Impressen mit dem Satz „Alle Angaben sind erfunden“. | Vorgabe „nie als Kundenarbeit“; Herkunft offen nennen. Der Anwalt sieht das vor dem Live-Gang an. |
| 15.12.2026 | Echte Namen aus den Designreferenzen entfernt: Ladehof „Voltaris“ → „Volthafen“, „Ampera“ → „Amperwald“, echte Straße, Telefonnummer und Registernummer ersetzt; SCHLOTZ „Café Kranich“ → „Café Kranichflug“. Die Ladehof-Kundenstimmen nennen nur noch die Branche mit dem Zusatz „erfundenes Beispiel“. | Echte Firmen dürfen nicht in erfundenen Zusammenhängen stehen. Die übrigen Namen prüft ein Mensch (Liste im Bericht). |
| 15.12.2026 | MAT-Kopie: Kontaktformular stillgelegt mit sichtbarem Hinweis, 404-Pfade repariert, zu lange Titel gekürzt, abgeschnittene Beschreibungen ersetzt, kleine Galeriebilder ergänzt. **Titel und Beschreibungen sind ein Eingriff in die Kundenkopie: Maxi entscheidet, ob das bleibt.** | Das Formular hätte Mails an den Kunden ausgelöst. |
| 15.12.2026 | `referenzen/tonwert/` steht in `.vercelignore` (Branch `neuaufbau`). **Auf `main` ist der Ordner weiter öffentlich erreichbar.** | „Tonwert kommt nie auf die Seite“. Für `main` braucht es Maxis Ja. |
| 15.12.2026 | **Entscheidung Maxi (15:28): Tonwert bleibt auf `main` erreichbar und wird nicht abgeschaltet („da ist alles geregelt“).** Der Ausschluss in `.vercelignore` auf `neuaufbau` ist deshalb wieder herausgenommen, damit der Ordner auch nach dem Live-Gang erreichbar bleibt. Auf den Seiten wird Tonwert weiter nirgends gezeigt, genannt oder verlinkt. | Maxi im Chat. Das Zurücknehmen auf `neuaufbau` ist eine Folgerung der Leitung: Sonst würde der Live-Gang Tonwert stillschweigend abschalten. |
| 15.12.2026 | **Entscheidung Maxi (15:28): Die Bildrechte der MAT-Fotos sind geregelt.** Aufnahmen und Showreel der MAT-Seite dürfen die Fotos des Kunden zeigen. Offen bleiben bei MAT: Freigabe der Ausgangslage (Platzhalter Nr. 2) und die Frage zu den gekürzten Titeln und Beschreibungen der Kopie. | Maxi im Chat (per Sprache diktiert; verstanden als „Tonwert auf main“ und „Bildrechte von MAT“). |
| 15.12.2026 | Bildwelt und Platzliste: zehn Foto-Plätze (F1 bis F10) und drei Videos (V1 bis V3), je drei Kandidaten von Unsplash und Pexels, die Empfehlung fertig aufbereitet in `assets/bild/foto/` und `assets/video/`, Auswahlseite `/stilprobe/bilder`. Keine Fotos auf Startseite, Leistungsübersicht, FAQ und Assistent. Bilder der alten Seite ohne belegbare Herkunft oder aus KI werden nicht übernommen. | Lizenz muss geklärt sein (`Bildkonzept.md`, `website/Bildquellen.md`). Maxi wählt je Platz. |
| 15.12.2026 | 33 selbst gezeichnete Linien-Symbole und 13 nachgebaute Oberflächen (Vorsilbe `ob-`), ohne erfundene Namen, Marken, Zahlen oder Preise; Beträge nur als Balken. | Gesamtplan: Oberflächen statt Stockbilder auf den Leistungsseiten. |
| 15.12.2026 | `bauen.mjs` kann jetzt: einsetzbare Teile mit `name=`, `css-spaet:` (CSS ohne Blockieren), Unternehmensangaben (JSON-LD) auf der Startseite, BreadcrumbList auf Unterseiten, `--verweise` (Linkcheck: neu, ref, alt, fehlt). Dazu ein Vorschaubild 1200 × 630 für soziale Netze. | Befunde der Technik-Prüfung. |
| 15.12.2026 | Nicht übernommen (Grund im Bericht): Grau und Hellweiß stärker trennen, Showreels am Handy erst nach Antippen, Geist Mono später laden, „Elektro Obermaier“ umbenennen. | Fundament-Entscheidungen oder nur von einem Menschen prüfbar. |

## Phase 3: Inhaltsseiten (Ablauf, 15.12.2026)

| Datum | Entscheidung | Grund |
|---|---|---|
| 15.12.2026 | Erst baut ein Agent die Leistungsseite `/webdesign` als Muster samt Vorlage (`quelle/vorlagen/leistung.html`), danach bauen fünf Agenten die übrigen neun Leistungsseiten und die Übersicht nach diesem Muster. Projekte mit Fallstudie und Über uns, Ablauf, FAQ laufen parallel zum Muster. | Zehn Seiten sollen gleich aufgebaut sein; ohne Muster baut jeder Agent etwas anderes. |
| 15.12.2026 | Der Muster-Agent läuft auf Fable (Denkstufe hoch), alle anderen auf Opus. | Sein Ergebnis entscheidet über zehn Seiten; das Wochen-Limit für Fable war gerade zurückgesetzt. Ein Prüfer hatte bei der Startseite vor „sauber, aber austauschbar“ gewarnt. |
| 15.12.2026 | Gemeinsame Dateien (Design-Werte, Bausteine, Skripte, Teile, Hilfsskript) sind in Phase 3 für alle außer dem Muster-Agenten und der Korrektur gesperrt. Was eine Seite zusätzlich braucht, steht in `assets/css/seiten/<seite>.css` und nutzt nur Design-Werte. Die Korrektur zieht Wiederholtes ins Fundament um. | Mehrere Agenten schreiben gleichzeitig; so stoßen sie nicht zusammen, und das Fundament bleibt einheitlich. |
| 15.12.2026 | Platzhalter-Nummern und `Bildquellen.md` führt in Phase 3 nur die Korrektur; die Bau-Agenten melden sie im Bericht. Keine neuen Bilder aus dem Netz: Es gilt die Auswahl aus Phase 2. | Eine Stelle führt die Listen, sonst gibt es doppelte Nummern und Lücken. |

Alle weiteren Einzel-Entscheidungen stehen in `Berichte/phase-1a-berichte.md`, `Berichte/phase-1b-berichte.md` und `Berichte/phase-2b-berichte.md`; die Fragen an Maxi zur Stilprobe in `website/stilprobe/LIESMICH.md`.
