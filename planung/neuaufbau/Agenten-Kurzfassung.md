# Kurzfassung für Bau-Agenten

Verbindliche Kurzfassung von `Gesamtplan.md` (Stand 14.12.2026) für Agenten, damit nicht jeder alle Planungsdateien lesen muss. Bei Zweifeln und für Details gilt der Gesamtplan (Abschnitt in Klammern), danach die Einzeldateien `01` bis `18`.

## Regeln der Leitung aus dem Bau (Stand 16.12.2026; sie gehen deinem Auftrag vor, wenn er etwas anderes sagt)
- **Alte Fassungen von Seiten:** Viele Dateien im Wurzelordner sind schon neu gebaut. Alte Texte und Angaben liest du nur mit `git show origin/main:<datei>` (nur lesen), nie aus der Datei im Wurzelordner.
- **Annahme-Stellen:** Stützt sich ein Satz, ein Listenpunkt oder eine Beschriftung in einer nachgebauten Oberfläche auf einen Stichpunkt mit dem Vermerk „(Annahme, bitte prüfen)“ in `Texte/leistungen/`, bleibt der Text stehen und ist mit `data-platzhalter` markiert. Solche Stellen übernimmst du nicht unmarkiert auf andere Seiten, in Mails oder in die Wissensdatei des Assistenten.
- **Platzhalter:** Der Grund beginnt mit „Nr. X, “; die Nummern stehen in `Platzhalter.md` (vergeben sind Nr. 1 bis 31, neue ab Nr. 32 vergibt die Korrektur). Fragen an Maxi entscheidet kein Agent, und niemand entfernt eine Markierung.
- **Offene Fragen an Maxi** in den Leistungstexten (z. B. Standort des Hostings von Kundenseiten, Postfächer, Sicherungen, Stundenkontingent, Kündigungsfrist) beantwortet keine Seite und kein Assistent als Tatsache. Gesamtplan 13 (Vercel, Supabase) beschreibt nur webgipfels eigene Seite.
- **Bau-Hinweise zu MAT** in den Textdateien setzt du nicht um: MAT steht über den Marker `teil:fallstudie`. Was ohne echtes Material passiert, entscheidet der Live-Gang (Gesamtplan 14).
- **`vercel.json`** (Weiterleitungen, täglicher Aufruf, Laufzeiten, Kopfzeilen) ändert nur, wer in seinem Auftrag ausdrücklich dafür eingeteilt ist (dazuschreiben, nichts ersetzen). Dasselbe gilt für `quelle/teile/texte.json`, `werkzeug/bauen.mjs`, `assets/js/site.js`, `assets/css/grund.css` und `assets/css/bausteine.css`.
- **Kein echter Dienst:** Kein Agent ruft Resend, Supabase, Anthropic, Calendly, Google, Vercel oder einen Prüfdienst auf, auch nicht zum Testen, und niemand ruft die Live-Seite webgipfel.com ab. Tests laufen mit leerer Umgebung (`env -i HOME=$HOME PATH=$PATH …`) gegen die lokale Vorschau; im Test-Browser sind fremde Rechner gesperrt.
- **Aufräumen am Ende:** Jeder Agent beendet seine Vorschau-Server und seine Browser ohne Fenster selbst (nur die eigenen, über die Prozessnummer) und prüft das vor dem Bericht mit `ps`.
- **Rechtstexte** (`/impressum`, `/datenschutz` und ihre englischen Fassungen) sind Entwürfe mit der markierten Zeile Nr. 18. Niemand entfernt die Markierung; Inhalte ändert nur, wer den Auftrag dazu hat, und gleicht sie mit dem Code ab.

## Worum es geht
- Neubau von **webgipfel.com**, Webagentur aus München (Gründer Maximilian Pfeiffer und Aleksandar Djukic). Die alte Seite bleibt bis zum Umschalten online. Live Ende Januar 2027, nur auf Maxis Ja.
- Ziele: Anfragen gewinnen und zeigen, was webgipfel kann; die Seite ist das beste eigene Referenzprojekt (1).
- Zielgruppe: kleine Betriebe und Startups, alle Branchen, München und Umland, auch bundesweit; Inhaber und Gründer; Budget 1.500 bis 10.000 €, wird nicht gefiltert und nicht genannt. Sie wollen mehr Anfragen, professionell wirken, gefunden werden, keine Arbeit damit. Bedenken: Kosten unklar, eigene Zeit, Abhängigkeit, junges Team (2).
- Marke: Name immer klein (**webgipfel**), Bezeichnung Webagentur. Kern: Websites, die Anfragen bringen, mit direktem Draht zu den Gründern. Unterschied: Professionalität (Ergebnis wie eine große Agentur, verlässliche Abläufe, klare Kommunikation, technisch sauber). Charakter: jung und voller Energie, präzise und technisch; selbstbewusst, nicht übertrieben. Claim: „Vom ersten Schritt zum Gipfel.“ Bergmotiv subtil, München nur im Text. Wiedererkennung: der Punkt (Logo, Mauszeiger, Ladesymbol, Aufzählungen), Nummern („01 —“), Monospace-Details (3).

## Unverhandelbar
- **Designreferenzen** Kontorhaus, SCHLOTZ, Isarwave, Ladehof haben keinen Auftraggeber: nie als Kundenarbeit beschreiben, keine Auftraggeber, Ergebnisse, Zitate, Logos; nur beschreiben, was gebaut wurde. **Nur MAT Elektrotechnik ist ein echtes Kundenprojekt.** Tonwert kommt nie auf die Seite (10). **Entscheidungen Maxi vom 15.12.2026 (gehen vor, wenn ein Auftrag noch etwas anderes sagt):** Der Ordner `referenzen/tonwert/` bleibt erreichbar wie bisher: nicht anfassen, nicht in `.vercelignore` ausschließen, aber auf keiner Seite zeigen, nennen oder verlinken; kein Prüfbefund. Die Bildrechte der MAT-Fotos sind geklärt: Aufnahmen der MAT-Seite dürfen ihre Fotos zeigen, auch mit Menschen.
- **Nichts erfinden**, was live geht: keine Zahlen, Stimmen, Bewertungen, Logos, Garantien, Preise, Preisspannen, Paketnamen, Projektdauern. Ausgedachtes nur als Platzhalter mit `data-platzhalter`, gelistet in `Platzhalter.md` (14).
- **Kein KI-Slop:** kein typisches KI-Website-Design (lila Verläufe, Glas, Standard-Abschnitte, Kachel-Raster aus Symbol, Überschrift, Dreizeiler), keine Floskeltexte, keine erkennbaren KI-Bilder. Auch ausgeschlossen: überladene Agenturseite, Baukasten-Look.
- **Bilder, Videos, Schriften, Bibliotheken** nur mit geklärter Lizenz, selbst gehostet, nichts von fremden Servern nachladen. Jede Bilddatei mit Quelle, Urheber, Lizenz, Link in `website/Bildquellen.md`. Keine gestellten Business-Stockfotos, keine fremden Menschen, die wie Team oder Kunden wirken. Gründer-Porträts: nur `assets/bild/foto/ueber-uns-portrait-maximilian-*` und `ueber-uns-portrait-alexander-*` (KI-erzeugt, übergangsweise erlaubt; die Originale `maximilian-portrait-900.webp` und `alexander-portrait-900.webp` liegen seit Phase 6 im Archiv unter `~/Archiv/webgipfel-neubau/phase6-alte-dateien/Bilder Webgipfel/`).
- **Sicherheit:** keine Schlüssel oder Passwörter in Dateien. Keine Änderung an fremden Konten (Vercel, Supabase, DNS, Resend, Calendly, Google), nichts Kostenpflichtiges.
- **Git:** Agenten machen kein commit, push, checkout, stash, reset. **Nichts löschen.**
- **Recht:** Impressum und Datenschutz sind Entwürfe; ein Anwalt prüft vor dem Live-Gang (16).

## Ton aller Texte (5, Checkliste in `08-Tonalitaet.md`)
- **Sie.** Absender **„webgipfel“** statt „wir“, „uns“, „unser“, ohne steif zu werden (Leser ansprechen, Sätze ohne Subjekt, ab und zu „das Team“; auf „Über uns“ dürfen Maximilian und Aleksandar namentlich auftreten).
- Kurz und knackig, seriös, möglichst Deutsch. Fachbegriffe nur SEO, Landing Page und Leistungsnamen. Selbstbewusst, darf zugespitzt sein.
- **Nie:** Superlative, Garantien, Billig-Wörter (günstig, billig), Ausrufezeichen, Emojis, Gendersternchen (neutral formulieren), Vergleiche mit Freelancern, Agenturen oder Baukästen, Humor und Wortspiele.
- **Gegen KI-Slop:** keine „nicht X, sondern Y“-Gegensätze, keine erzwungenen Dreierlisten, keine Gedankenstrich-Häufung, keine Doppelpunkt-Dramatik, keine Floskeln (innovativ, ganzheitlich, maßgeschneidert, Mehrwert, nahtlos, auf Augenhöhe, digitale Präsenz), keine Sätze, die auf jeder Agenturseite stehen könnten. Jeden Text mit dem Skill `humanizer` prüfen.
- Überschriften: klare Aussagen, echte Fragen oder ganz kurz.
- Knöpfe heißen immer **„Projekt anfragen“** (Hauptknopf) und **„Kostenloses Erstgespräch“** (zweiter, ruhiger). Sicherheiten-Zeile wörtlich: **„Korrekturen bis zufrieden · Code, Zugänge und Domain gehören Ihnen“**.
- Ein Satz für überall: „Webagentur aus München: Websites, die Anfragen bringen, mit SEO, KI und 3D.“
- E-Mail: webgipfel51@gmail.com. Adresse: Seitzstraße 23, 80538 München. Kein Telefon.

## Angebot (4)
Zehn Leistungen in fünf Bereichen, alle gleichberechtigt:

| Bereich | Leistung | Adresse | Kennung |
|---|---|---|---|
| Web | Websites | `/webdesign` | `webdesign` |
| Web | Landing Pages | `/landing-pages` | `landing-pages` |
| Web | Onlineshops | `/onlineshops` | `onlineshops` |
| Sichtbarkeit | SEO | `/seo` | `seo` |
| Sichtbarkeit | Werbeanzeigen (Google, Facebook, Instagram, TikTok: Einrichtung und laufende Betreuung; Anzeigen-Inhalte nicht automatisch dabei) | `/werbeanzeigen` | `werbeanzeigen` |
| KI und 3D | KI-Lösungen (Assistent auf der Website, Automatisierungen, KI-Beratung) | `/ki-loesungen` | `ki-loesungen` |
| KI und 3D | 3D (auf Websites, Produktmodelle, für Werbung, Logos und Marke) | `/3d` | `3d` |
| Marke und Inhalte | Logo und Erscheinungsbild | `/logo` | `logo` |
| Marke und Inhalte | Texte, Fotos, Videos | `/inhalte` | `inhalte` |
| Betreuung | Betreuung und Hosting (monatlich, ohne Mindestlaufzeit; keine Paketnamen, -anzahl, Preise) | `/betreuung` | `betreuung` |

Nicht im Angebot: Social-Media-Betreuung. Bedingungen, die genannt werden dürfen: Erstgespräch kostenlos, 30 Minuten, per Video, Telefon oder persönlich in München · Angebot innerhalb einer Woche nach dem Erstgespräch · Antwort auf Anfragen innerhalb von 24 Stunden · Texte bei Webprojekten im Preis · Korrekturen bis zufrieden im vereinbarten Umfang · Zwischenstand über „Ihr Projekt“ · dem Kunden gehören Code, Zugänge und Domain · Inhalte selbst ändern auf Wunsch. **Keine Preise, keine Projektdauer.**

## Design (6; ausführlich in `website/DESIGN.md`, Werte in `website/assets/css/werte.css`)
- Vorbilder zum Orientieren, nie kopieren: linksderisar.com (System, Bewegung, Schrift, Hover), dept.global/de-dach (vier Farben, kreative Animationen), airlst.com (Gesamteindruck).
- **Vier Farben plus Schwarz nur für Text:** Grau `#F4F3F0` (Grund; am 15.12.2026 auf Maxis Wunsch etwas weißer), Hellweiß `#FAFAF8` (Karten, helle Flächen, Text auf Dunkelblau), Alpenblau `#2F5B95` (betonte Wörter, Links, Fokus, Punkt im Logo), Dunkelblau `#1A2333` (Hauptknöpfe, dunkle Abschnitte und Karten im Wechsel, Fuß), Schwarz `#111318`. **Kein Alpenblau auf Dunkelblau.** Keine Verläufe, keine Schatten, keine weiteren Farben (einzige Ausnahme: Signalrot für Fehlermeldungen in Formularen). Projektansichten behalten ihre eigenen Farben.
- **Schrift:** Host Grotesk (statt Inter, weil eigenständiger; von Maxi am 15.12.2026 bestätigt; selbst gehostet), Monospace Geist Mono für Zahlen und technische Details. Überschriften 700 bis 800, eng, normal geschrieben. Labels klein, Großbuchstaben, gesperrt, nummeriert („01 — LEISTUNGEN“). Fließtext etwa 18 px, Zeilenabstand 1,6.
- **Formen:** Ecken etwa 8 px, flach. Knöpfe: abgerundete Rechtecke, Hauptknopf Dunkelblau mit Hellweiß; Hover nur bei Maus: Füllung steigt von unten, Text rollt nach oben. Ebenen nur über Farbe.
- **Bewegung mittel:** Inhalte gleiten herein, Nummern-Leiste links ab 1200 px (ein Punkt wandert als Fortschritt), weiches Scrollen, Seitenübergänge (Browser-Funktion), eigener Mauszeiger (Punkt, nur Maus), fünf benannte kreative Momente (DESIGN.md). **Die Hauptüberschrift steht sofort und bewegt sich nicht** (Tempo); nur der Punkt setzt sich.
- **Der Punkt ist überall rund.** Nummer-Labels („02 — LEISTUNGEN“) nur auf der Startseite, je Bildschirm nur eine Zählweise. Menü-Knopf rund.
- **Logo** (vorläufig Entwurf C „Punkt mit Grat“) und Symbole der Seite liegen in `assets/marke/`. Verboten: stehende Scroll-Strecken, Text, der sich Wort für Wort einfärbt, Lade-Intro. Jede Animation hat eine ruhige Fassung bei „Bewegung reduzieren“.
- **Verboten aus der alten Seite:** Pillen-Knöpfe, Kennzahlen-Kacheln, 80-px-Flächen, Inter Tight, alte Farben, Glas, Bergfoto als Einstieg.
- **Ab Phase 2 nur das Fundament benutzen:** nur Werte aus `werte.css`, nur Bausteine aus `quelle/BAUSTEINE.md`, nur die benannten Bewegungsmuster. Neuer Baustein nötig: nicht selbst bauen, sondern im Bericht melden.

## Seiten und Adressen (7)
Deutsch / Englisch: `/` · `/en/` | `/leistungen` · `/en/services` | `/webdesign` · `/en/web-design` | `/landing-pages` · `/en/landing-pages` | `/seo` · `/en/seo` | `/ki-loesungen` · `/en/ai-solutions` | `/3d` · `/en/3d` | `/werbeanzeigen` · `/en/advertising` | `/onlineshops` · `/en/online-shops` | `/logo` · `/en/logo` | `/betreuung` · `/en/care` | `/inhalte` · `/en/content` | `/projekte` · `/en/projects` | `/projekte/mat-elektrotechnik` · `/en/projects/mat-elektrotechnik` | `/about` · `/en/about` | `/ablauf` · `/en/process` | `/faq` · `/en/faq` | `/kontakt` · `/en/contact` | `/assistent` · `/en/assistant` | `/ihr-projekt` · `/en/your-project` | `/impressum` · `/en/legal-notice` | `/datenschutz` · `/en/privacy` | `/404`. Referenzseiten: `/referenzen/<name>/` (nur Deutsch, `noindex`). Erst ab Februar (nicht verlinken): Wissen, Branchen, Karriere.

## Navigation (8)
- Kopfzeile: Wortmarke links, rechts nur der Menü-Knopf. Am Handy fester Knopf „Projekt anfragen“ unten (erscheint beim Scrollen, nicht auf der Kontaktseite).
- Vollbild-Menü: Leistungen · Projekte · Über uns · Ablauf · KI-Assistent · Ihr Projekt (blau, mit Schloss) · FAQ · English, dazu Knopf „Projekt anfragen“. Englisch: Services · Projects · About · Process · AI assistant · Your project · FAQ · Deutsch.
- Pfad-Anzeige auf allen Unterseiten („Leistungen › SEO“).
- Fuß: Panorama; Spalten Leistungen (zehn), webgipfel (Projekte, Über uns, Ablauf, FAQ), Kontakt; unterste Zeile Impressum, Datenschutz, Cookie-Einstellungen, Ihr Projekt, © webgipfel, München.

## Jede Seite (9)
- Zwei Knöpfe im Einstieg (sofort sichtbar, auch am Handy) und am Ende, darunter die Sicherheiten-Zeile.
- **Adress-Regel der Knöpfe:** „Projekt anfragen“ → `/kontakt?weg=anfrage` (von einer Leistungsseite mit `&leistung=<kennung>`), „Kostenloses Erstgespräch“ → `/kontakt?weg=termin`, Rückruf → `/kontakt?weg=rueckruf`. Englisch gleich auf `/en/contact`.
- Eine Hauptüberschrift je Seite. Keine Pop-ups, keine Chat-Blasen.
- **Startseite:** 01 Einstieg („Vom ersten Schritt zum Gipfel.“ + „Webagentur aus München für Websites, Landing Pages, SEO, KI und 3D.“, 3D-Szene mit den fünf Projekten) · 02 Leistungen (fünf Bereiche klappen auf) · 03 Ablauf (vier Schritte) · 04 Projekte (Fallstudie MAT hervorgehoben, vier Karten) · 05 Belege (Ladezeit gemessen, Antwort in 24 Stunden, seit 2024; vier Stützen) · 06 Kundenstimmen entfällt, bis es echte gibt · 07 Anfrage. Nicht auf der Startseite: FAQ, Über uns, Fragefeld des Assistenten.
- **Leistungsseite:** Einstieg (große Zeile nach Muster + Leistungszeile mit Suchbegriff, Nutzen in einem Satz, beide Knöpfe) · drei bis vier Bausteine · ein bis zwei passende Projekte oder „Alle Projekte ansehen“ · Verweise (verwandte Leistungen, Assistent) · Abschluss mit angekreuzter Leistung. Kein eigener Ablauf, keine FAQ.
- **Ablauf:** 1 Erstgespräch und Analyse · 2 Konzept und Design · 3 Entwicklung · 4 Launch; keine Dauer.

## Technik (13)
- Reines HTML/CSS/JS, kein Bauschritt auf dem Server. Seitenquellen in `website/quelle/`, das lokale Hilfsskript `website/werkzeug/bauen.mjs` setzt fertiges HTML zusammen (Anleitung `website/werkzeug/LIESMICH.md`). `quelle/`, `werkzeug/`, `stilprobe/`, `planung/` werden nicht ausgeliefert.
- Neue Dateien in `assets/css/`, `assets/js/`, `assets/schrift/`, `assets/bild/`, `assets/symbol/`, `assets/marke/`. Die Dateien der alten Seite (`assets/site.css`, `assets/site.js`, `Bilder Webgipfel/` und weitere, zusammen 70, dazu die vier alten Favicons) liegen seit Phase 6 im Archiv (`~/Archiv/webgipfel-neubau/phase6-alte-dateien/`, Liste in `LIESMICH.txt`); im Repository gibt es sie nicht mehr.
- **Tempo:** Handy unter 1 Sekunde bis zum größten Element (die Überschrift ist das größte Element, nötiges CSS in der Seite, Schrift blockiert nicht, 3D und Videos danach), Rechner unter 2 Sekunden. Bilder AVIF/WebP in passenden Größen, Videos kurz, stumm, mit Standbild, erst bei Bedarf.
- **Barrierefreiheit WCAG AA:** Kontraste, Tastatur, Bildschirmleser, Alternativtexte, sichtbarer Fokus, ruhige Fassungen.
- Bleibt technisch: KI-Assistent (`api/frage.js`), Mails über Resend (`api/kontakt.js`), Kundenbereich (`api/anmelden.js`, Supabase).

## Stand nach Phase 2 bis 6 (16.12.2026): was es schon gibt
- **Zuerst lesen:** `Neuaufbau/Berichte/phase-2b-uebergaben.md` (Übergaben aller Agenten aus Phase 2: Marker, Dateinamen, Fallstricke). Bei Widersprüchen gilt der letzte Abschnitt (Korrektur).
- Die Startseite (`website/quelle/seiten/index.html`) ist fertig und das Muster für Aufbau, Nummern, Farbfolge und Momente.
- Teile: `<!-- teil:knoepfe -->`, `teil:einstieg-szene`, `teil:fallstudie name=mat-elektrotechnik`, `teil:projekt-karte name=kontorhaus|schlotz|isarwave|ladehof`. Projekttexte nur in `quelle/teile/projekte/daten.json` ändern.
- Oberflächen: `quelle/OBERFLAECHEN.md` (13 fertige, Baukasten mit Vorsilbe `ob-`), einbinden mit `css-spaet: /assets/css/oberflaechen.css` im Kopfblock. 33 Symbole in `assets/symbol/symbole.svg` (Liste in `quelle/BAUSTEINE.md` Nr. 24).
- Fotos und Videos: `assets/bild/foto/`, `assets/video/`; Plätze F1 bis F10 und V1 bis V3 in `Neuaufbau/Bildkonzept.md`. Jede Datei steht in `website/Bildquellen.md`. Neue Bilder nur mit geklärter Lizenz und Eintrag dort.
- **Belege-Regel:** Designreferenzen nie als Beweis für eigene Gestaltung anführen (ihre Fußtexte nennen fremde Vorbilder). Beweise sind die Fallstudie MAT, die gemessene Ladezeit, die Antwort innerhalb von 24 Stunden und „seit 2024“.
- Neue Platzhalter mit Nummer in `Neuaufbau/Platzhalter.md` eintragen und im Grund von `data-platzhalter` auf die Nummer verweisen.
- Vor dem Abgeben im Ordner `website`: `node werkzeug/bauen.mjs --pruefen`, `--platzhalter`, `--verweise`.
- Fallstricke: `aufnahme.mjs` mit Abbruch-Schleife starten (kann hängen; „timeout“ gibt es am Mac nicht), `tempo.mjs --port <eigener Port>`, Kommentare in Teilen ohne `<!--`.
- **Seit Phase 3:** Alle 16 Inhaltsseiten stehen (zehn Leistungsseiten, `/leistungen`, `/projekte`, `/projekte/mat-elektrotechnik`, `/about`, `/ablauf`, `/faq`). **Zuerst lesen:** `Neuaufbau/Berichte/phase-3-uebergaben.md` (die Übergabe der Korrektur steht zuletzt und gilt bei Widersprüchen).
- Vorlagen: `quelle/vorlagen/leistung.html` nur für Leistungsseiten, `quelle/vorlagen/seite.html` für jede andere Unterseite. Muster einer fertigen Unterseite: `quelle/seiten/webdesign.html`, `quelle/seiten/faq.html`, `quelle/seiten/ablauf.html`.
- Erster Bildschirm von Unterseiten: nur Bausteine, deren Anordnung im eingebetteten CSS steht (Abschnittskopf, Aufteilung, Stapel, Leistungs-Zeilen, Aufklapper, Schritte, Kapitel). Alles andere lädt später und lässt die Seite verrutschen (mit `tempo.mjs` den CLS messen).
- Den runden Punkt der Hauptüberschrift einfach als `span.punkt` schreiben; `bauen.mjs` hält ihn beim letzten Wort. Hauptüberschriften werden nie getrennt.
- Sitemap und Strukturdaten (Pfad, Unternehmen, FAQ) schreibt `bauen.mjs` selbst. Fragen als `details.aufklapper.aufklapper-klein` ohne `data-platzhalter` landen automatisch als FAQ in den Daten für Google: Diese Form nur für echte, geprüfte Fragen benutzen.
- Das Sinnbild (Baustein 28) wird nicht mehr benutzt: stattdessen kleine nachgebaute Oberflächen. In Oberflächen nie `ob-blass` für Text.
- **Seit Phase 4:** Alle Funktions- und Rechtsseiten stehen auf Deutsch: `/kontakt` (drei Wege, Anfrage in vier Schritten, `art: kontakt`), `/kontakt/danke`, `/assistent` und schon `/en/assistant`, `/ihr-projekt`, `/404` (`art: fehler`), `/impressum` und `/datenschutz` (`art: recht`). **Zuerst lesen:** `Neuaufbau/Berichte/phase-4-uebergaben.md` (Kennzeichen, Anker, Schnittstellen, Tests; die Übergabe der Korrektur steht zuletzt und gilt bei Widersprüchen).
- Neue Kopfschlüssel in Seitenquellen: `js: /assets/js/seiten/<name>.js` (bindet das Seitenskript mit Prüfsumme ein, kein `<script>` von Hand) und `knoepfe: beide|ende|keine` (wo die Knopfgruppe steht). Kontakt und Danke: keine Knopfgruppe; Assistent, 404, Impressum, Datenschutz: nur am Ende; Ihr Projekt: keine.
- Texte, die ein Skript zeigt, stehen in der Seite in einem `<template>` (`data-kontakt-texte`, `data-assistent-texte`) und werden dort übersetzt, nicht im Skript. Dieselbe Skriptdatei gilt für beide Sprachen. Weitere englische Texte stehen schon in den Serverfunktionen: `api/kontakt.js` (`BESTAETIGUNG.en`, `OHNE_JS.en`), `api/anmelden.js`, `api/frage.js`.
- Serverfunktionen: `api/kontakt.js` (Vertrag in `Neuaufbau/Schnittstelle-Kontakt.md`), `api/frage.js`, `api/anmelden.js`. Sie benutzen nur die sechs vorhandenen Umgebungsvariablen. SQL liegt als Datei in `supabase/` (Anleitung `supabase/LIESMICH.md`); ausgeführt wird nichts.
- Messung: Seiten melden Ereignisse nur über `document.dispatchEvent(new CustomEvent('wg:messung', {detail: {name}}))` (Namen in `Neuaufbau/Messung.md`), nie Google Analytics direkt. Cookie-Fenster: Baustein Nr. 29, Einstellungen über `data-cookie-einstellungen`.
- Formular-Knöpfe (Bausteine Nr. 1): der Knopf nach vorn zuerst, dann „Zurück“. Die Handy-Regel der Hauptüberschrift gilt für `art` leistung, kontakt und recht.
- Tempo-Reserve fehlt bei `/datenschutz` und `/kontakt?weg=termin` (Handy 0,95 s): dort nichts verlängern, was im ersten Bildschirm steht.
- **Seit Phase 5 (16.12.2026):** Alle 23 englischen Seiten stehen (Quellen in `quelle/seiten/en/`), keine alte Seite ist mehr verlinkt (`--pruefen`: 54 Dateien aktuell; `--verweise`: 46 neue Seiten, 0 alte, 0 ohne Ziel; `--platzhalter`: 379 Stellen). **Zuerst lesen:** `Neuaufbau/Berichte/phase-5-uebergaben.md` (die Übergabe der Korrektur steht zuletzt und gilt bei Widersprüchen).
- Englisch: `Neuaufbau/Englisch-Glossar.md` ist verbindlich für jeden englischen Text, auch in Mails, Skripten, `llms.txt` und der Wissensdatei des Assistenten (britisch; Knöpfe „Start a project“ und „Free initial consultation“; Abschnitt 2.9 mit den nachgetragenen Begriffen; Regeln zu Gesetzesnamen, zu Bildern mit deutscher Schrift und zum Einzelwort in Überschriften). `<html lang>` englischer Seiten ist genau `en` (die Skripte prüfen diesen Wert). **Wer einen deutschen Text ändert, ändert das englische Gegenstück mit, und umgekehrt.** Platzhalter stehen je Nummer in beiden Sprachen gleich oft, mit demselben deutschen Grund. Sprachvergleich einer Seite: `python3 /private/tmp/claude-501/s/338528523204/scratchpad/phase5/werkzeug/textauszug.py --vergleich <deutsch.html> <englisch.html>`.
- Bauwerkzeug seit Phase 5: Sprachverweise (hreflang de, en, x-default) nur, wenn beide Fassungen eine Quelle haben; dazu `og:locale:alternate`, ein Vorschaubild je Sprache, die Sitemap mit Sprachverweisen (42 Adressen), Strukturdaten „WebSite“ und „Service“. In englischen Quellen: `pfad:` mit englischen Namen und deutschen Schlüsseln, `leistung:` bleibt die deutsche Kennung, `sprache:` und `andere-sprache:` entfallen.
- Technik seit Phase 5: `vercel.json` hat `redirects` (sechs alte englische Adressen, dauerhaft), `crons` (einmal am Tag `/api/wach`) und eine Laufzeit für `api/wach.js`. `api/wach.js` hält Supabase wach und liefert den Stand für einen Prüfdienst. `api/_meldung.js` verschickt gebündelte Fehler-Mails (höchstens drei am Tag): Aufruf `meldung.melde(funktion, art)` mit einem festen Code, nie mit Daten aus einer Anfrage. SQL dazu: `supabase/ueberwachung.sql`. Neue Umgebungsvariable `CRON_SECRET` (legt nur Maxi an; ohne sie läuft nur ein Notlauf). Neu sind auch `llms.txt` und die Zeile `Disallow: /api/` in `robots.txt`. Anleitung: `Neuaufbau/Ueberwachung.md`.
- Alte Sprungziele der Startseite leitet `site.js` um (Konstante `alteSprungziele`). Neue Anker der Startseite dürfen deshalb nicht `projekte`, `agentur`, `leistungen`, `ablauf`, `faq`, `kontakt` oder `login` heißen, ohne dass das geprüft ist.
- Schrift seit Phase 5: Host Grotesk lädt mit `font-display: fallback`, die Ersatzschrift ist je Stärke eingestellt (`grund.css`). Nicht nach Gefühl ändern (Werkzeug `groesse-suche.mjs` der Korrektur), `optional` nicht einführen. Wer den Text einer Hauptüberschrift ändert, prüft Umbruch, Einzelwort und 320 px (`variante.mjs`).
- Lokale Vorschau seit Phase 5: `.scratch/dev.mjs` sperrt jeden Abruf außer an 127.0.0.1, liefert `/api/wach` und liest die Weiterleitungen aus `vercel.json`; Fehler-Mails landen als Datei in `.scratch/post/`.
- Testwerkzeuge der Korrektur von Phase 5: `/private/tmp/claude-501/s/338528523204/scratchpad/phase5/korrektur` (`tests/laufe2.sh` für alle Servertests; `t/seitenpruefung.mjs` für axe, 320 px, Konsole und fremde Abrufe auf allen 47 Seiten; `t/variante.mjs`, `t/cls-schrift.mjs`, `t/tempo-alle.sh`, `t/kd.mjs`). In eine eigene Kopie übernehmen und den Port ändern, die Originale nicht verändern.
- Tempo-Reserve fehlt auch bei `/kontakt` und `/en/contact` (0,94 s), `/en/privacy` (0,95 s), `/assistent`, `/ihr-projekt` und ihren englischen Fassungen (0,93 s).
- Testwerkzeuge der Korrektur (Kontakt, Assistent, Kundenbereich, SQL in PGlite, Treiber für Chrome ohne Fenster mit gesperrten fremden Rechnern): `/private/tmp/claude-501/s/338528523204/scratchpad/phase4/korrektur` (`tests/`, `ko2/`). In eine eigene Kopie übernehmen und den Port ändern, die Originale nicht verändern.
- **Seit Phase 6 (Abnahme):** Die alten Dateien der früheren Seite liegen im Archiv, nicht mehr im Repository. Unbenutzte Medien, `assets/fonts/` und `.gitignore` stehen in `.vercelignore`; wer eine der dort genannten Dateien braucht, entfernt die Zeile. Im Kundenbereich antwortet eine Sperre wie ein falsches Passwort (401). Die drei Serverfunktionen zählen bei IPv6 das /64-Netz (`netzVon`, in allen dreien gleich halten). `api/anmelden.js` darf 15 s laufen. `vercel.json` hat zwölf Weiterleitungen (sechs alte englische Adressen, je mit und ohne Schrägstrich am Ende). Platzhalter: 387 Stellen in den Quellen, 193 je Sprache auf den gebauten Seiten.
- Ganze automatische Prüfung in einem Lauf: `bash /private/tmp/claude-501/s/338528523204/scratchpad/phase6/schlusspruefung/n1/alles.sh` (mit Tempo etwa 45 Minuten, mit `ohne-tempo` etwa 10; Ports 8864, 8964, 9064, 9164; leere Umgebung, Test-Browser mit gesperrten fremden Rechnern). In eine eigene Kopie mit eigenen Ports übernehmen. `seitenpruefung.mjs` wartet nur 300 ms: Unter Last meldet es falsche Einzelwörter und Kontraste, dann ohne Last wiederholen.
- Stand der Abnahme und alle offenen Fragen an Maxi: `Abnahme.md` und `Geraete-Testbogen.md` (nur im Planungsordner, nicht im Repository).

## Werkzeuge für Agenten
- Lokale Vorschau: im Ordner `website` „node .scratch/dev.mjs PORT“ (liefert wie Vercel aus). Jeder Agent hat einen eigenen Port.
- Bilder ohne sichtbaren Browser: `node werkzeug/aufnahme.mjs` (Anleitung in `werkzeug/LIESMICH.md`). Tempo messen: `node werkzeug/tempo.mjs /pfad/` (Ziel: größtes Element ist die Hauptüberschrift, Handy unter 1 s). Bauen: `node werkzeug/bauen.mjs`, prüfen mit `--pruefen`. Den eingebauten Browser der App und Claude in Chrome nicht benutzen.
- Bilder umwandeln: `~/.local/bin/ffmpeg` (WebP, AVIF) und `sips`.
- Skills: `impeccable` (Gestaltung, Kritik, Feinschliff), `design-taste-frontend` (Richtung, gegen austauschbares Design), `humanizer` (jeder Text). Anleitungen notfalls unter `~/Claude/Skills/<name>/SKILL.md`.
