# 09 Seitenstruktur

Stand: 13.12.2026, geklärt mit Maxi in 16 Fragen, die Informationsarchitektur am selben Tag mit 20 weiteren Fragen vervollständigt (beide Protokolle unten).

## Kurzfassung

Die neue Seite wird deutlich größer. Dazu kommen **eine Seite je Leistung (zehn)**, eigene Seiten für **Projekte, Über uns, Ablauf, FAQ**, außerdem **Branchen-Seiten, Wissen/Blog und Karriere**. Bei den Referenzen gibt es **zwei große Projekte als Fallstudie**, alle anderen als **Karten mit Showreel**. Die Startseite läuft so: **3D-Einstieg → Leistungen → Ablauf → Projekte → Belege → Kundenstimmen → Anfrage**. Die Leistungen erscheinen dort **in Bereichen gebündelt**. Das **Menü bleibt wie heute** (ein Knopf, Vollbild-Menü). „Projekt anfragen“ steht **im Menü und am Seitenende**, nicht in der Kopfzeile. Projekt-Anfrage und Terminbuchung kommen auf **eine Kontaktseite**, der KI-Assistent behält **seine eigene Seite**. Die **heutigen Adressen bleiben, wo es geht.**

## Seitenplan

Die Adressen sind Vorschläge. Heutige Adressen bleiben (siehe Entscheidungen), neue werden in `12-SEO.md` endgültig festgelegt. Jede Seite gibt es auch auf Englisch unter `/en/…` (`08-Tonalitaet.md`).

| Seite | Adresse | Neu oder heute |
|---|---|---|
| Startseite | `/` | heute |
| Leistungen (Übersicht, in Bereichen) | `/leistungen` | heute |
| · Websites | `/webdesign` | heute |
| · Landing Pages | `/landing-pages` | heute |
| · SEO | `/seo` | heute |
| · KI-Lösungen | `/ki-loesungen` | neu |
| · 3D | `/3d` | neu |
| · Werbeanzeigen | `/werbeanzeigen` | neu |
| · Onlineshops | `/onlineshops` | neu |
| · Logo und Erscheinungsbild | `/logo` | neu |
| · Betreuung und Hosting | `/betreuung` | neu |
| · Texte, Fotos, Videos | `/inhalte` | neu |
| Projekte (Übersicht, Karten mit Showreel) | `/projekte` | neu |
| · Fallstudie 1 | `/projekte/<name>` | neu |
| · Fallstudie 2 | `/projekte/<name>` | neu |
| · Referenzseiten der Kunden | `/referenzen/<name>/` | heute |
| Über uns | `/about` | heute |
| Ablauf | `/ablauf` | neu |
| FAQ | `/faq` | neu (heute Abschnitt der Startseite) |
| Wissen / Blog | `/wissen`, `/wissen/<artikel>` | neu |
| Branchen-Seiten (vier, nach `01-Zielgruppe.md`) | z. B. `/branchen/handwerk` | neu |
| Karriere | `/karriere` | neu |
| Kontakt: Projekt-Anfrage und Terminbuchung | `/kontakt` | heute, neu aufgebaut |
| KI-Assistent | `/assistent` | heute |
| Ihr Projekt (Kundenbereich) | `/ihr-projekt` | heute |
| Impressum, Datenschutz | `/impressum`, `/datenschutz` | heute |
| Fehlerseite | `/404` | heute |

Die vier Branchen aus `01-Zielgruppe.md`: Handwerk und Bau; Praxen, Kanzleien, Berater; Gastro, Hotel, Handel; Tech und Startups.

## Startseite

Reihenfolge B („Leistungen zuerst“). Die Nummern passen zur Leiste am Rand (`03-Designsystem.md`).

| Nr. | Abschnitt | Inhalt |
|---|---|---|
| 01 | Einstieg | Projekte in 3D, Claim „Vom ersten Schritt zum Gipfel.“, ein Satz, was webgipfel macht. In fünf Sekunden: was webgipfel macht und dass es das kann (`05-Ziele.md`). |
| 02 | Leistungen | Alle zehn, **in Bereichen gebündelt**, jede mit Link auf ihre Seite |
| 03 | Ablauf | Die Schritte vom Erstgespräch bis zum Start, Link auf `/ablauf` |
| 04 | Projekte | Karten mit Showreel, die zwei Fallstudien hervorgehoben, Link auf `/projekte` |
| 05 | Belege | Echte Zahlen, z. B. Ladezeit, Zahl der Projekte, Antwortzeit. Nichts Erfundenes. |
| 06 | Kundenstimmen | Bewertungen und Stimmen, **erst wenn es echte gibt**. Bis dahin fällt der Abschnitt weg. |
| 07 | Anfrage | „Projekt anfragen“ und „Termin buchen“ |
| – | Fußbereich | München-Panorama in den neuen Farben, Links (siehe unten) |

Nicht auf der Startseite: FAQ (eigene Seite), „Über uns kurz“, Fragefeld des KI-Assistenten.

### Leistungen in Bereichen (Vorschlag)
| Bereich | Leistungen |
|---|---|
| Web | Websites, Landing Pages, Onlineshops |
| Sichtbarkeit | SEO, Werbeanzeigen |
| KI und 3D | KI-Lösungen, 3D |
| Marke und Inhalte | Logo und Erscheinungsbild; Texte, Fotos, Videos |
| Betreuung | Betreuung und Hosting |

Die Namen der Bereiche sind Entwürfe und werden mit den Texten festgelegt.

## Navigation

### Kopfzeile
- Wie heute: Logo links, rechts nur der Menü-Knopf („Menü“ mit drei Strichen).
- **Kein** „Projekt anfragen“ in der Kopfzeile.
- *Ergänzt am 14.12.2026 aus `17-Conversion.md`: **am Handy ein fester schmaler Knopf „Projekt anfragen“ unten**, der beim Scrollen erscheint (nicht auf der Kontaktseite). Am Rechner bleibt die Kopfzeile ruhig.*

### Menü (Vollbild, wie heute)
Hauptpunkte:
- Leistungen
- Projekte
- Über uns
- Ablauf
- KI-Assistent
- Ihr Projekt (Kundenbereich, mit Schloss und in Blau wie heute)

Zusätzlich:
- FAQ und Wissen
- English

Dazu im Menü der Knopf **„Projekt anfragen“**.

### Am Seitenende
Jede Seite endet mit „Projekt anfragen“ (und „Termin buchen“) vor dem Fußbereich.
*Ergänzt am 14.12.2026 aus `17-Conversion.md`: beide Knöpfe („Projekt anfragen“ und „Kostenloses Erstgespräch“) stehen auf jeder Seite **im Einstieg (sofort sichtbar, auch am Handy) und am Ende**, darunter die Sicherheiten-Zeile.*

### Fußbereich (Vorschlag)
- München-Panorama in den neuen Farben (`07-Marke.md`).
- Spalten: **Leistungen** (alle zehn), **webgipfel** (Projekte, Über uns, Ablauf, FAQ, Wissen, Karriere), **Branchen** (vier), **Kontakt** (Projekt anfragen, Termin buchen, E-Mail, Adresse).
- Unterste Zeile: Impressum, Datenschutz, Cookie-Einstellungen, Ihr Projekt, © webgipfel, München.

## Entscheidungen im Einzelnen

- **Hauptseiten neu:** Projekte, Über uns (gibt es schon), Ablauf, FAQ.
- **Leistungsseiten:** jede der zehn Leistungen eine eigene Seite.
- **Referenzen:** „Die großen Projekte als Fallstudie, vielleicht so zwei, und dann nur Karten mit Showreel“ (Maxi). Welche zwei, klären wir in `10-Referenzen.md`.
- **Weitere Seiten:** Branchen-Seiten, Wissen/Blog, Karriere.
- **Startseite nach dem Einstieg:** „erstmal so wie auf der alten Seite, vor allem mit Leistungen und Workflow im Fokus“ (Maxi), umgesetzt als Reihenfolge B.
- **Abschnitte der Startseite:** Leistungen, Projekte, Ablauf, Kundenrezensionen (Maxis Ergänzung), Belege mit Zahlen, Kundenstimmen.
- **Leistungen auf der Startseite:** in Bereichen gebündelt.
- **Menüform:** wie heute.
- **Menüpunkte:** Leistungen, Projekte, Über uns, Ablauf, KI-Assistent, Kundenbereich („Ki Assistent, Dein Projekt“ als Maxis Ergänzung); zusätzlich FAQ und Wissen, KI-Assistent, Ihr Projekt, English.
- **„Projekt anfragen“:** nur im Menü und am Seitenende.
- **Kontakt:** Projekt-Anfrage und Terminbuchung auf einer Kontaktseite.
- **KI-Assistent:** eigene Seite wie heute.
- **Adressen:** behalten, wo möglich.

## Informationsarchitektur (Ergänzung vom 13.12.2026)

Auf Maxis Frage „Ist die Informationsarchitektur jetzt fertig?“ mit 20 weiteren Fragen vervollständigt. Damit steht für jede Seite, was darauf ist, wie sie heißt und wohin sie führt.

### Ablauf
- **Vier Schritte wie heute:** 1 Erstgespräch und Analyse · 2 Konzept und Design · 3 Entwicklung · 4 Launch. Die Website-Bausteine Strategie und Konzept (`04-Angebot.md`) gehören in die Schritte 1 und 2.
- **Hauptablauf plus Varianten** für Leistungen, die anders laufen (Vorschlag, Wortlaut kommt mit den Texten):
  - SEO: Erstgespräch und Analyse · Konzept · Umsetzung · Überprüfung (so steht es schon heute in der Wissensdatei),
  - Werbeanzeigen: Erstgespräch · Einrichtung · Laufen und optimieren · Auswertung,
  - KI-Lösungen: Erstgespräch und Analyse · Konzept · Umsetzung · Start und Betreuung,
  - Betreuung und Hosting: kein Ablauf, sondern monatlich.
- **Jeder Schritt auf der Seite „Ablauf“ zeigt:** was webgipfel macht, was der Kunde am Ende des Schritts bekommt (z. B. Konzept, Entwurf, fertige Seite) und wo er den Stand sieht („Ihr Projekt“). Nicht gezeigt: was der Kunde beiträgt (passt zu „Sie müssen nichts tun“). Keine Dauer (`04-Angebot.md`).
- Die Varianten stehen auf der Seite „Ablauf“, nicht auf den Leistungsseiten.

### Namen
- **Leistungs-Bereiche bestätigt:** Web · Sichtbarkeit · KI und 3D · Marke und Inhalte · Betreuung.
- **Menü (deutsch) bestätigt:** Leistungen · Projekte · Über uns · Ablauf · KI-Assistent · Ihr Projekt · FAQ und Wissen · English.
- **Menü (englisch), meine Entscheidung auf Maxis Wunsch:** Services · Projects · About · Process · AI assistant · Your project · FAQ & Insights · Deutsch. Das sind gängige Bezeichnungen auf englischsprachigen Agenturseiten.

### Seitentypen

**Startseite** (Reihenfolge oben)
- Leistungs-Bereiche **klappen auf**: Ein Klick auf „Sichtbarkeit“ zeigt SEO und Werbeanzeigen, jede mit Link auf ihre Seite.

**Leistungsseite** (zehnmal), **mittellang** (vier bis sechs Bildschirme)
1. Einstieg: Nutzen der Leistung in einem Satz, Überschrift mit Suchbegriff (`12-SEO.md`).
2. **Was dazugehört, ausführlich:** jeder Baustein mit eigenem Bild, Oberflächen-Ansicht oder Animation. Das ist der Hauptteil der Seite.
3. Verweise: **verwandte Leistungen** (z. B. Website → SEO, Landing Page → Werbeanzeigen), **passende Branchen** (ab Februar), **Wissens-Artikel** (sobald es welche gibt), **KI-Assistent** („Noch Fragen? Der Assistent antwortet sofort.“).
4. Abschluss: „Projekt anfragen“ mit **schon angekreuzter Leistung**.
- Nicht auf der Leistungsseite: passende Projekte, eigener Ablauf, FAQ.
- *Ergänzt am 14.12.2026 aus `17-Conversion.md`: doch **ein bis zwei passende Projekte** als kleine Karten am Ende von „Was dazugehört“, damit auch Besucher von Google einen Beleg sehen.*

**Über uns**
- Haltung und Werte (`02-Wofuer-webgipfel-steht.md`), Team mit neuen Fotos, Bergfoto und München, Abschluss mit Anfrage.
- Nicht: Belege (die stehen auf der Startseite).

**Projekte**
- **Fallstudien oben, Karten darunter, ohne Filter**, solange es wenige Projekte sind.
- **Etiketten an den Karten: nur die Leistung** (z. B. „Website“, „Landing Page“, „3D“). Heute stehen dort Branche und Leistung.

**Fallstudie** (`10-Referenzen.md`)
- Ausgangslage und Ziel, Lösung, Kundenstimme, Abschluss mit „Projekt anfragen“ und „Termin buchen“.

**Ablauf**
- Vier Schritte, Varianten je Leistung, je Schritt die drei Angaben oben.

**FAQ**
- **Nach Themen gegliedert**, Vorschlag: Ablauf · Kosten und Bezahlung · Technik und Hosting · KI · Betreuung. Grundlage: heutige Fragen (übernommen, `15-Uebernahme.md`) plus häufige echte Fragen (`12-SEO.md`).

**Kontakt**
- **Erst wählen:** oben drei Wege, **Projekt anfragen**, **Termin buchen**, **Rückruf**. Darunter erscheint der passende Teil (Formular Schritt für Schritt, Calendly per Zwei-Klick, Rückruf-Formular).
- Kommt man von einer Leistungsseite, ist „Projekt anfragen“ schon gewählt und die Leistung angekreuzt.

**KI-Assistent, Ihr Projekt, Impressum, Datenschutz, 404:** wie in `11-Funktionen.md`, `14-Recht.md`, `15-Uebernahme.md`.

### Pfad-Anzeige
- **Ja**, auf allen Unterseiten, z. B. „Leistungen › SEO“, „Projekte › MAT Elektrotechnik“. Für Google zusätzlich als strukturierte Daten.

### Wege durch die Seite
Alle vier Wege sollen besonders kurz sein:

| Besucher | Weg | Klicks bis zum Ziel |
|---|---|---|
| Sucht bei Google eine Leistung | Leistungsseite → „Projekt anfragen“ (Leistung angekreuzt) | 1 |
| Kommt über eine Empfehlung | Startseite → Projekte → Fallstudie → „Projekt anfragen“ | 3 |
| Kommt über Social Media | Projekt bzw. Fallstudie → „Termin buchen“ | 1 |
| Bestandskunde | Menü → „Ihr Projekt“ (auch im Fußbereich) | 1 bis 2 |

### Wer verlinkt wohin

| Von | Nach |
|---|---|
| Startseite | Leistungsseiten (über Bereiche), Ablauf, Projekte, Fallstudien, Kontakt |
| Leistungsübersicht | alle zehn Leistungsseiten, nach Bereichen |
| Leistungsseite | verwandte Leistungen, Branchen, Wissens-Artikel, KI-Assistent, Kontakt (Leistung angekreuzt) |
| Projekte | Fallstudien, Referenzseiten, Kontakt |
| Fallstudie | Kontakt (Anfrage und Termin), verwendete Leistungen |
| Über uns | Ablauf, Projekte, Kontakt |
| Ablauf | Ihr Projekt, Kontakt |
| FAQ | KI-Assistent, Kontakt, passende Leistungsseiten |
| Jede Seite | Menü, Fußbereich, „Projekt anfragen“ am Ende |

### Englische Adressen (übersetzt)

| Deutsch | Englisch |
|---|---|
| `/` | `/en/` |
| `/leistungen` | `/en/services` |
| `/webdesign` | `/en/web-design` |
| `/landing-pages` | `/en/landing-pages` |
| `/seo` | `/en/seo` |
| `/ki-loesungen` | `/en/ai-solutions` |
| `/3d` | `/en/3d` |
| `/werbeanzeigen` | `/en/advertising` |
| `/onlineshops` | `/en/online-shops` |
| `/logo` | `/en/logo` |
| `/betreuung` | `/en/care` |
| `/inhalte` | `/en/content` |
| `/projekte`, `/projekte/<name>` | `/en/projects`, `/en/projects/<name>` |
| `/about` | `/en/about` |
| `/ablauf` | `/en/process` |
| `/faq` | `/en/faq` |
| `/wissen` | `/en/insights` |
| `/branchen/<name>` | `/en/industries/<name>` |
| `/karriere` | `/en/careers` |
| `/kontakt` | `/en/contact` |
| `/assistent` | `/en/assistant` |
| `/ihr-projekt` | `/en/your-project` |
| `/impressum` | `/en/legal-notice` |
| `/datenschutz` | `/en/privacy` |

**Weiterleitungen nötig:** Die heutigen englischen Adressen (`/en/leistungen`, `/en/webdesign`, `/en/kontakt`, `/en/ihr-projekt`, `/en/impressum`, `/en/datenschutz`) leiten dauerhaft auf die neuen weiter (`vercel.json`). → `16-Umsetzung.md`

### Worauf wir bei der Informationsarchitektur achten müssen
1. **Weg von Social Media über Projekt-Karten:** Die Karten öffnen die Referenzseiten (eigene kleine Websites). Von dort gibt es heute keinen kurzen Weg zum Termin. Vorschlag: auf jeder Referenzseite eine kleine Leiste „Gebaut von webgipfel · Projekt anfragen · Termin buchen“. Gehört zum Prüfen und Reparieren der Referenzen (`10-Referenzen.md`).
2. **Leistungsseiten ohne Projekte:** Weil dort keine Projekte stehen, muss „Was dazugehört“ die Leistung selbst greifbar machen (Bilder, Oberflächen, Animationen). Das ist der aufwendigste Teil jeder Leistungsseite.
3. **Rückruf** ist jetzt ein eigener Weg auf der Kontaktseite, nicht nur eine Wahl im Formular (`11-Funktionen.md` angepasst).

## Worauf wir später achten müssen

1. **Der Umfang ist groß, der Termin ist Ende Januar.** Zehn Leistungsseiten, zwei Fallstudien, Projekte, Über uns, Ablauf, FAQ, vier Branchen-Seiten, Blog, Karriere, Kontakt, dazu alles auf Englisch: zusammen rund 30 Seiten, mit Englisch rund 60, plus Blogartikel. Bis Ende Januar ist das kaum alles in guter Qualität zu schaffen. In `16-Umsetzung.md` legen wir fest, was zum Start live sein muss (z. B. Startseite, Leistungen, Projekte, Kontakt, Recht) und was in den Wochen danach folgt (z. B. Blog, Branchen, Karriere).
2. **Karriere-Seite und Ziele:** Bei `05-Ziele.md` war „Mitarbeiter finden“ kein Nebenziel. Vorschlag: eine kleine Seite mit Initiativbewerbung, keine Stellenanzeigen, oder später.
3. **Blog braucht Artikel.** Ein Wissensbereich mit nur einem Artikel wirkt verlassen. Erst online, wenn mindestens drei gute Artikel fertig sind. Texte nach `08-Tonalitaet.md`, von mir entworfen, von euch geprüft.
4. **„Projekt anfragen ganz vorne“ (`05-Ziele.md`) ohne Knopf in der Kopfzeile:** Damit der Weg trotzdem kurz bleibt, steht der Knopf im Menü, im Einstieg der Startseite und am Ende jeder Seite.
5. **„Dein Projekt“ oder „Ihr Projekt“:** In einer Antwort stand „Dein Projekt“. Weil die Seite siezt (`08-Tonalitaet.md`), bleibt der Menüpunkt „Ihr Projekt“.
6. **Belege und Kundenstimmen nur echt.** Ohne echte Bewertungen bleibt Abschnitt 06 weg (`06-Wettbewerb-Vorbilder.md`: Bewertungen werden ab jetzt gesammelt).
7. **Neue Adressen und Weiterleitungen:** `/about` bleibt, obwohl es ein englisches Wort ist. Die Startseiten-Anker (`#projekte`, `#leistungen`, `#faq`) zeigen künftig auf die eigenen Seiten. → `12-SEO.md`, `16-Umsetzung.md`
8. **Branchen-Seiten und „Startseite für alle“:** Die Startseite bleibt allgemein (`01-Zielgruppe.md`), die Branchen-Seiten sprechen gezielt an und helfen bei Google. → `12-SEO.md`

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Welche Hauptseiten außerdem? | Projekte, Über uns, Ablauf, FAQ |
| 2 | Wie werden die zehn Leistungen auf Seiten verteilt? | Jede Leistung eine Seite |
| 3 | Wie werden die Referenzen gezeigt? | „Die großen projekte als fallstudie vielleicht so 2, und dann nur karten mit showreel“ |
| 4 | Welche weiteren Seiten? | Branchen-Seiten, Wissen/Blog, Karriere |
| 5 | Was kommt nach dem 3D-Einstieg? | „erstmal so wie auf der alten seite. vorallem mit leistungen und workflow i m fkous“ |
| 6 | Abschnitte der Startseite, Teil 1 | „Kundenrezensionen“ (eigene Ergänzung), Leistungen, Projekte, Ablauf |
| 7 | Abschnitte der Startseite, Teil 2 | Belege mit Zahlen, Kundenstimmen |
| 8 | Wie werden die Leistungen auf der Startseite gezeigt? | In Bereichen gebündelt |
| 9 | Wie sieht das Menü aus? | Wie heute |
| 10 | Welche Hauptpunkte im Menü? | „Ki Assistent, Dein Projekt“ (eigene Ergänzung), Leistungen, Projekte, Über uns, Ablauf |
| 11 | Was steht zusätzlich im Menü? | FAQ und Wissen, KI-Assistent, Ihr Projekt, English |
| 12 | „Projekt anfragen“ immer in der Kopfzeile? | Nur im Menü und am Seitenende |
| 13 | Welche Reihenfolge der Startseite? | B: Leistungen zuerst |
| 14 | Wie sind Projekt-Anfrage und Terminbuchung aufgebaut? | Eine Kontaktseite |
| 15 | Wo sitzt der KI-Assistent? | Eigene Seite wie heute |
| 16 | Was passiert mit den heutigen Adressen? | Behalten, wo möglich |

## Fragen-Protokoll Informationsarchitektur (Ergänzung)

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Welche Schritte hat der Ablauf? | 4 wie heute |
| 2 | Gilt der Ablauf für alle Leistungen? | Hauptablauf + Varianten |
| 3 | Passen die Bereichsnamen? | Ja, so |
| 4 | Passen die Menünamen? | Ja, so |
| 5 | Welche Abschnitte hat eine Leistungsseite? | Was dazugehört |
| 6 | Wohin verweist eine Leistungsseite? | Verwandte Leistungen, passende Branchen, Wissens-Artikel, KI-Assistent |
| 7 | Leistung im Formular vorausgewählt? | Ja |
| 8 | Wie lang ist eine Leistungsseite? | Mittel |
| 9 | Was steht auf „Über uns“? | Haltung und Werte, Team mit Fotos, Bergfoto und München |
| 10 | Wie ist „Projekte“ geordnet? | Fallstudien oben, Karten darunter |
| 11 | Wie ist die FAQ gegliedert? | Nach Themen |
| 12 | Wie ist die Kontaktseite aufgebaut? | Erst wählen |
| 13 | Welche Wege sollen besonders kurz sein? | Google → Leistung → Anfrage; Empfehlung → Startseite → Projekte → Anfrage; Social Media → Projekt → Termin; Kunde → Ihr Projekt |
| 14 | Was passiert beim Klick auf einen Leistungs-Bereich? | Klappt auf |
| 15 | Englische Adressen? | Übersetzt |
| 16 | Pfad-Anzeige? | Ja |
| 17 | Was zeigt jeder Schritt auf „Ablauf“? | Was webgipfel macht, was er am Ende bekommt, wo er den Stand sieht |
| 18 | Etiketten an den Projekt-Karten? | Nur Leistung |
| 19 | Womit wird die Leistungsseite gefüllt? | „Was dazugehört“ ausführlich |
| 20 | Englische Menünamen? | Du entscheidest |

