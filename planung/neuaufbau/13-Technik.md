# 13 Technik und Hosting

Stand: 13.12.2026, geklärt mit Maxi in 16 Fragen (Protokoll unten).

## Kurzfassung

Die neue Seite bleibt **reines HTML/CSS/JS wie heute**, ohne Bauschritt auf dem Server. Gebaut wird sie **vor allem von Claude**, im **gleichen Repository auf einem neuen Branch**. Gehostet wird weiter auf **Vercel, vorerst im kostenlosen Hobby-Tarif**. Supabase bleibt **kostenlos und wird täglich wach gehalten**. Die Domain liegt **bei Vercel**. Bei 3D und Animationen **entscheide ich nach Tests**. Die Ladezeit wird **am Rechner** gemessen (unter 2 Sekunden). Getestet wird auf **iPhone, Android, Mac und Windows**. Ziel ist **Barrierefreiheit nach WCAG AA**. Die Seite bekommt eine **Ausfall-Warnung und Fehler-Meldungen**. Ob Kundenseiten ein CMS bekommen, wird **je Kunde** entschieden. Die monatlichen Kosten sollen **so niedrig wie möglich** bleiben.

## Grundlage

- **Reines HTML, CSS und JavaScript**, wie heute. Vercel liefert die Dateien direkt aus, die Serverfunktionen in `api/` bleiben.
- **Gemeinsame Teile synchron halten (Vorschlag):** Kopf, Menü, Fußbereich und Panorama stehen auf rund 60 Seiten. Damit sie überall gleich sind, nutze ich lokal ein kleines Hilfsskript, das diese Teile in alle Seiten einsetzt. Ins Repository und auf Vercel kommt weiterhin fertiges, reines HTML.
- **Seitenübergänge:** über die eingebaute Funktion der Browser für Übergänge zwischen Seiten. Wo ein Browser sie nicht kann, wechselt die Seite ganz normal.
- **Weiches Scrollen, Animationen, 3D:** Werkzeuge wählt Claude („Load Code und Programme, die passen“, gemeint ist: Claude Code nimmt, was passt). Bedingung: Ladezeit-Ziel halten, ruhige Fassung bei „Bewegung reduzieren“.
- **3D-Einstieg:** Ich teste Three.js und CSS-3D und nehme den Weg, der das Ladezeit-Ziel hält. Erst steht ein leichtes Standbild, die 3D-Szene lädt danach.
- **Schriften:** Inter und die Monospace-Schrift selbst gehostet (`03-Designsystem.md`).
- **Pflege:** über den Code, kein CMS für die eigene Seite (`11-Funktionen.md`).

## Zusammenarbeit und Code

- **Vor allem Claude** baut, Maxi und Aleks prüfen in der Vorschau.
- **Gleiches Repository** (github.com/Maxi495/webgipfel), **neuer Branch** (Vorschlag: `neuaufbau`). Vercel baut daraus eine geschützte Vorschau. Am Ende ersetzt der Branch `main`.
- Weil Aleks ebenfalls in `main` pusht: vor jeder Arbeit `git fetch`, neue Commits aus `main` in den Branch holen (Vorgabe vom 03.12.2026).
- Gepusht wird nur auf Maxis Ja.

## Hosting und Dienste

| Dienst | Wofür | Tarif | Entscheidung |
|---|---|---|---|
| Vercel | Website, Serverfunktionen, Vorschau, Domain und DNS | Hobby (kostenlos) | **vorerst Hobby** |
| Supabase | Assistenten-Speicher, Kundenzugänge, gezählte Anfragen | Free | **kostenlos + täglich wach halten** |
| Resend | Mails aus dem Formular, Bestätigung an Kunden | kostenloser Tarif (mit Monatsgrenze) | Absender-Domain webgipfel.com bei Vercel-DNS eintragen |
| Calendly | Terminbuchung | Tarif noch prüfen (`11-Funktionen.md`) | – |
| Anthropic (Claude) | KI-Assistent | Abrechnung nach Nutzung | wie heute |
| Google Analytics, Search Console | Besucher, Platzierungen | kostenlos | Search Console über DNS bei Vercel bestätigen |
| Ausfall-Warnung | Mail, wenn die Seite nicht erreichbar ist | kostenloser Dienst | neu |

**Budget:** so wenig wie möglich. Kostenlose Tarife, wo es geht.

**Domain:** webgipfel.com ist bei Vercel registriert. Die DNS-Einträge für Resend und die Search Console lassen sich dort direkt setzen.

**Supabase wach halten (Vorschlag):** ein täglicher automatischer Aufruf (z. B. ein Vercel-Cron oder eine geplante GitHub-Aktion), der eine kleine Abfrage an Supabase schickt. Fällt er aus, meldet das die Überwachung.

## Qualität

### Ladezeit
- **Unter 2 Sekunden am Rechner**, gemessen mit PageSpeed (Desktop), bis das größte Element sichtbar steht.
- *Ergänzt am 14.12.2026 aus `17-Conversion.md`: **am Handy unter 1 Sekunde** (PageSpeed mobil). Dafür: Überschrift als größtes Element, nötiges CSS direkt in der Seite, Schrift blockiert nicht, 3D lädt erst danach. Dazu Vergleichstests an Stellen mit vielen Besuchern.*
- ~~Am Handy gilt kein festes Ziel~~ (überholt am 14.12.2026, siehe Zeile darüber). Standbild vor 3D, Bilder in passender Größe.

### Testen
- **iPhone (Safari), Android (Chrome), Mac (Safari, Chrome), Windows (Chrome, Edge, Firefox).**
- Ich prüfe mit Chrome ohne Fenster, dem App-Browser und, wenn Xcode da ist, dem iPhone-Simulator. Windows-Browser und echte Handys prüft ihr selbst oder über einen Testdienst.

### Barrierefreiheit
- **Ziel: WCAG AA.** Kontraste (siehe `03-Designsystem.md`: kein Alpenblau auf Dunkelblau), Bedienung per Tastatur, Bildschirmleser, Alternativtexte, sichtbarer Fokus, ruhige Fassung aller Animationen, Untertitel bei Videos mit Ton.
- Der eigene Mauszeiger versteckt nie den echten Fokus und gilt nur bei Maus.

### Überwachung
- **Ausfall-Warnung:** ein kostenloser Dienst prüft die Seite regelmäßig und schickt eine Mail, wenn sie nicht erreichbar ist.
- **Fehler-Meldungen:** Wenn Formular, Anmeldung, Assistent oder der tägliche Supabase-Aufruf scheitern, kommt eine kurze Mail (über Resend, gebündelt, damit es keine Flut gibt).

### Sicherheit
- Schlüssel nur in den Vercel-Umgebungsvariablen, nie im Code (wie heute).
- Row Level Security in Supabase (wie heute).
- Schutz vor Spam im Formular (unsichtbares Feld, Begrenzung je Absender).
- Kunden-Passwörter verschlüsselt (wie heute).

### Sicherung
- Code: in GitHub.
- Supabase: Im kostenlosen Tarif sind Sicherungen eingeschränkt. Vorschlag: ein regelmäßiger Export der Tabellen `kunden` und der Anfragen-Zählung.

## Kundenseiten: Inhalte selbst ändern

- **Je Kunde entscheiden.** Kleine Seiten: Änderungen auf Zuruf, z. B. über das Betreuungspaket. Größere Seiten: ein CMS (z. B. Storyblok, Sanity oder ein Git-basiertes System), passend zum Projekt.

## Worauf wir später achten müssen

1. **Vercel Hobby und gewerbliche Nutzung.** Vercel sieht den kostenlosen Tarif nur für private, nicht gewerbliche Seiten vor. Ihr bleibt vorerst bewusst dabei. Das Risiko: Vercel kann das beanstanden oder Funktionen einschränken. Spätestens wenn Kundenprojekte auf demselben Konto laufen, wäre Pro (etwa 20 $ im Monat) der saubere Weg. Bitte selbst in den Vercel-Bedingungen nachlesen.
2. **Kundenseiten getrennt halten.** Kundenprojekte sollten auf eigenen Vercel-Konten oder Teams der Kunden laufen (so steht es auch im Agenturkonzept). Damit gehören Code, Zugänge und Domain dem Kunden (`04-Angebot.md`).
3. **„Inhalte selbst ändern“ jetzt je Kunde.** In `04-Angebot.md` steht noch „jeder Kunde bekommt: Inhalte selbst ändern“. Die Texte der Seite dürfen das nicht pauschal versprechen. Vorschlag: „auf Wunsch“. Dort nachgetragen.
4. **Reines HTML auf 60 Seiten:** Wer ohne das Hilfsskript einen Teil wie den Fußbereich ändert, muss das auf allen Seiten tun. Für Aleks heißt das: gemeinsame Teile über das Skript ändern oder mir sagen.
5. **Seitenübergänge** gibt es nur in Browsern, die sie können. Überall sonst wechselt die Seite ganz normal, ohne Fehler.
6. **Kostenlose Grenzen** von Resend, Calendly und Supabase im Blick behalten. Werden sie erreicht, gehen Mails, Termine oder Anmeldungen nicht mehr.
7. **Ladezeit nur am Rechner gemessen:** Die meisten Inhaber sehen die Seite am Handy (`01-Zielgruppe.md`). Ich messe das Handy trotzdem mit und melde, wenn es deutlich langsamer ist.

## Offen

- Calendly-Tarif.
- Ob webgipfel.com in Resend schon als Absender bestätigt ist.
- Ob die Search Console schon eingerichtet ist.
- Welcher kostenlose Dienst für die Ausfall-Warnung.

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Womit wird die Seite gebaut? | Wie heute: reines HTML |
| 2 | Wer arbeitet am Code mit? | Vor allem Claude |
| 3 | Wo entsteht der Code? | Gleiches Repo, neuer Branch |
| 4 | Bleibt Vercel der Hoster? | Ja, Vercel |
| 5 | Welcher Vercel-Tarif? | Hobby (kostenlos) |
| 6 | Was tun gegen das Pausieren von Supabase? | Kostenlos + wach halten |
| 7 | Monatliches Budget für Dienste? | So wenig wie möglich |
| 8 | Wo ist die Domain registriert? | Bei Vercel |
| 9 | Womit wird der 3D-Einstieg gebaut? | Du entscheidest nach Test |
| 10 | Womit werden die Animationen gebaut? | „Load Code und Programme, die passen“ (Claude entscheidet) |
| 11 | Wie wird „unter 2 Sekunden“ gemessen? | Am Rechner |
| 12 | Auf welchen Geräten wird geprüft? | iPhone (Safari), Android (Chrome), Mac (Safari, Chrome), Windows (Chrome, Edge, Firefox) |
| 13 | Vercel Hobby bei gewerblicher Nutzung? | Erst mal Hobby |
| 14 | Wie ändern Kunden ihre Inhalte? | Je Kunde entscheiden |
| 15 | Überwachung? | Ausfall-Warnung, Fehler-Meldungen |
| 16 | Wie weit barrierefrei? | Standard WCAG AA |
