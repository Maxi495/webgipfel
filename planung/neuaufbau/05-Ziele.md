# 05 Ziele der Website

Stand: 13.12.2026, geklärt mit Maxi in 16 Fragen (Protokoll unten).

## Kurzfassung

Die neue Seite hat zwei Hauptziele: **Anfragen gewinnen** und **beweisen, was webgipfel kann**. Ziel sind **5 bis 10 passende Anfragen im Monat** (heute mehr als 5, fast alle passend). Gemessen wird **wöchentlich**: Anfragen, Google-Platzierungen (lokal) und Ladezeit (**unter 2 Sekunden**). Besucher zählt weiter **Google Analytics** wie heute. Der wichtigste Schritt auf jeder Seite ist **„Projekt anfragen“**. Unpassende Anfragen werden **nicht** vorab aussortiert. **Live gehen soll die neue Seite Ende Januar 2027.**

## Ziele auf einen Blick

| Ziel | Messgröße | Heute | Ziel | Messung |
|---|---|---|---|---|
| Anfragen | Termine, Projekt-Anfragen, E-Mails pro Monat | mehr als 5, fast alle passend | 5 bis 10 passende | Zählen je Weg (siehe Folgerungen) |
| Google | Platzierung für lokale Suchbegriffe | nicht erhoben | Seite 1 bei lokalen Suchen (z. B. „Webdesign München“) | Google Search Console (Vorschlag) |
| Ladezeit | Zeit, bis die Seite sichtbar steht | nicht erhoben | unter 2 Sekunden | PageSpeed / Lighthouse (Vorschlag) |
| Termin | Neue Seite live | – | Ende Januar 2027 | – |

Die genauen Suchbegriffe legen wir in `12-SEO.md` fest. Wie „unter 2 Sekunden“ genau gemessen wird (z. B. am Handy, bis das größte Element steht), klären wir in `13-Technik.md`.

## Entscheidungen

### Hauptziele
- **Anfragen gewinnen:** möglichst viele passende Termine und Projekt-Anfragen.
- **Können beweisen:** die Seite selbst als bestes Referenzprojekt.
- Nicht als Hauptziel gewählt: „bundesweit bekannt werden“ (bleibt Vision aus `02-Wofuer-webgipfel-steht.md`, ist aber nicht Aufgabe Nummer eins der Seite).

### Was als Anfrage zählt
- Termin online gebucht
- Projekt-Anfrage abgeschickt
- E-Mail direkt geschrieben

Fragen an den KI-Assistenten zählen nicht als Anfrage.

### Heute und Ziel
- Heute: **mehr als 5 Anfragen im Monat**, davon **fast alle passend**.
- Ziel: **5 bis 10 passende Anfragen im Monat.**
- Es geht also vor allem darum, mehr zu bekommen und größere Projekte, nicht ums Aussortieren.

### Unpassende Anfragen
- **Gar nicht filtern.** Wir sortieren selbst im Gespräch. (Damit ist die offene Frage aus `01-Zielgruppe.md` und `04-Angebot.md` entschieden.)

### Wichtigster Schritt
- **„Projekt anfragen“** steht auf jeder Seite ganz vorne.
- „Termin buchen“ bleibt als zweiter Weg (`04-Angebot.md`).

### Die ersten fünf Sekunden
Ein Besucher soll sofort verstehen:
- **was wir machen**,
- **dass wir es können** (das Ergebnis sieht man sofort, z. B. an den Projekten in 3D).

Nicht gewählt: „woher wir kommen“ und „wie er anfragt“ als Fünf-Sekunden-Botschaft (der Anfrage-Knopf steht trotzdem immer sichtbar da).

### Messen
- **Woran:** Anzahl Anfragen, Google-Platzierungen, Ladezeit.
- **Womit:** Google Analytics wie heute, nur nach Zustimmung im Cookie-Fenster.
- **Wie oft:** wöchentlich.
- Nicht gewählt als Erfolgsmaß: Besucherzahlen und Herkunft (Google Analytics zeigt sie trotzdem).

### Google
- **Lokal reicht:** Seite 1 bei Suchen in München, z. B. „Webdesign München“.

### Ladezeit
- **Unter 2 Sekunden.** Etwas Spielraum für den 3D-Einstieg.
- *Ergänzt am 14.12.2026 aus `17-Conversion.md`: zusätzlich **am Handy unter 1 Sekunde**; Ziel-Quote **2 Prozent** der Besucher fragen an; gemessen werden auch kleine Schritte (Formular begonnen, Termin geöffnet und gebucht, Assistent → Anfrage, E-Mail-Klick); Social-Media- und Mail-Links bekommen Herkunfts-Kennungen.*

### Termin
- **Live Ende Januar 2027.**

### Nebenziel
- **Leistungen vorführen:** KI, 3D und Technik direkt auf der eigenen Seite zeigen.
- Nicht gewählt: Mitarbeiter finden, Partner gewinnen, Kunden betreuen.

### Nach drei Monaten (also etwa Ende April 2027) hat es sich gelohnt, wenn
- es **mehr Anfragen** gibt (mindestens 5 bis 10 passende im Monat),
- die **Projekte größer** werden (höhere Budgets als bisher),
- **neue Leistungen angefragt** werden (KI, 3D, Ads, Shops),
- **Kunden die Seite loben**, z. B. im Erstgespräch.

## Folgerungen (Vorschlag, wird in den späteren Punkten entschieden)

1. **Der Zeitplan ist eng.** Bis Ende Januar sind es rund sieben Wochen, inklusive Weihnachten. Es fehlen noch elf Planungspunkte und der ganze Bau, dazu neue Teile wie der 3D-Einstieg, die Terminbuchung und die Projekt-Anfrage. Vorschlag: die übrigen Punkte zügig klären und in `16-Umsetzung.md` festlegen, was zum Start fertig sein muss und was kurz danach kommen darf (z. B. Seitenübergänge).
2. **Anfragen vollständig zählen.** Google Analytics zählt nur Besucher, die im Cookie-Fenster zustimmen. Damit die Anfragen-Zahl stimmt, sollten Projekt-Anfragen und Terminbuchungen zusätzlich auf dem Server mitgezählt werden (z. B. in Supabase, wo schon der Assistent protokolliert). E-Mails zählt ihr im Postfach. → `11-Funktionen.md`
3. **Ein einfacher Wochenblick.** Wenn ihr wöchentlich schaut, hilft eine kleine Übersicht mit den drei Zahlen (Anfragen, Google, Ladezeit) statt vier verschiedener Werkzeuge. → `11-Funktionen.md`
4. **Google lokal, Vision bundesweit.** Bei Google zählt zuerst München. Bundesweit bekannt wird webgipfel dann über Empfehlung, Instagram und LinkedIn (`01-Zielgruppe.md`). → `12-SEO.md`
5. **3D-Einstieg und unter 2 Sekunden:** zuerst ein leichtes Standbild zeigen, die 3D-Szene danach laden. → `13-Technik.md`
6. **Fünf Sekunden „was und dass wir es können“:** Der Einstieg mit Projekten in 3D muss zugleich sagen, was webgipfel macht, und sofort das Können zeigen. → `09-Seitenstruktur.md`
7. **Google Analytics bleibt, also bleibt das Cookie-Fenster.** Dazu kommen Terminbuchung und vielleicht 3D-Inhalte von außen, die auch in die Datenschutzerklärung müssen. → `14-Recht.md`
8. **„Größere Projekte“ als Erfolg, aber keine Preise und kein Filter:** Größere Budgets müssen über den Eindruck der Seite kommen, also über Referenzen und Professionalität. → `10-Referenzen.md`

## Offen

- Wer den wöchentlichen Blick übernimmt (Maxi, Aleks oder beide im Wechsel).
- Genaue Suchbegriffe für das Google-Ziel (`12-SEO.md`).
- Genaue Messart der Ladezeit (`13-Technik.md`).

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Wichtigstes Ziel der neuen Website? | „A,C“: Anfragen gewinnen, Können beweisen |
| 2 | Anfragen heute pro Monat? | Mehr als 5 |
| 3 | Wie viele passende Anfragen pro Monat als Ziel? | 5 bis 10 |
| 4 | Was zählt als Anfrage? | Termin gebucht, Projekt-Anfrage gesendet, E-Mail geschrieben |
| 5 | Wie viele heutige Anfragen passen wirklich? | Fast alle |
| 6 | Wie unpassende Anfragen aussortieren? | Gar nicht |
| 7 | Welcher Schritt steht auf jeder Seite vorne? | Projekt anfragen |
| 8 | Was versteht ein Besucher in fünf Sekunden? | Was wir machen, dass wir es können |
| 9 | Woran wird der Erfolg gemessen? | Anzahl Anfragen, Google-Platzierungen, Ladezeit |
| 10 | Wie werden Besucher gezählt? | Google Analytics wie heute |
| 11 | Ziel für die Ladezeit? | Unter 2 Sekunden |
| 12 | Ziel bei Google? | Lokal reicht |
| 13 | Bis wann live? | Ende Januar 2027 |
| 14 | Nebenziele? | Leistungen vorführen |
| 15 | Wer schaut wie oft auf die Zahlen? | Wöchentlich |
| 16 | Woran merkt ihr nach drei Monaten, dass es sich gelohnt hat? | Mehr Anfragen, größere Projekte, Anfragen für neue Leistungen, Kunden loben die Seite |
