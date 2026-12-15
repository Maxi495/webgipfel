# Schnittstelle Kontakt: `api/kontakt.js`

Vertrag zwischen der Kontaktseite (`/kontakt`, `/en/contact`) und der Serverfunktion `website/api/kontakt.js`. Stand 15.12.2026, gebaut von KO1. Grundlage: Gesamtplan 11 und 13.

Die Funktion nimmt zwei Arten von Nachrichten an: die **Projekt-Anfrage** und die **Rückruf-Bitte**. Der dritte Weg der Kontaktseite (Erstgespräch über Calendly) läuft nicht über diese Funktion.

## Kurz: so benutzt die Seite die Funktion

1. Sobald jemand ein Feld eines der beiden Formulare zum ersten Mal berührt, holt die Seite eine **Zeitmarke**: `GET /api/kontakt`. Nicht beim Laden der Seite (Tempo), und die Marke gilt für beide Formulare.
2. Beim Absenden: `POST /api/kontakt` mit JSON (Felder unten), dazu die Marke im Feld `marke`.
3. Antwort auswerten (Kennungen unten). Bei `gesendet` zur Danke-Seite bzw. zur Bestätigung im Weg wechseln.

Die Funktion antwortet immer mit JSON und festen **Kennungen**. Die sichtbaren Texte schreibt die Seite (Vorschläge weiter unten).

## Zeitmarke (Mindestzeit)

`GET /api/kontakt` liefert:

```json
{ "ok": true, "kennung": "marke", "marke": "mjbx1k2a.Qm9vZ…(43 Zeichen)", "warten": 3000 }
```

- Die Marke ist frühestens **3 Sekunden** nach dem Abholen gültig und höchstens **12 Stunden** lang. Sie lässt sich mehrmals benutzen (etwa nach einem Eingabefehler).
- Antwortet das Absenden mit `zeit`, steht in der Antwort schon die passende Marke und die Wartezeit in Millisekunden: die Seite wartet `warten` ms (Ladesymbol, Knopf gesperrt) und sendet **einmal** automatisch neu mit dieser Marke. Klappt es dann wieder nicht, zeigt sie die Meldung zu `zeit`.
- Scheitert schon das Abholen (Netz, `stoerung`), sendet die Seite trotzdem; die Antwort `zeit` bringt dann eine Marke mit.

## Felder

Alle Felder als JSON (`Content-Type: application/json`). Längen zählen wie `maxlength` im HTML; die Seite setzt dieselben Grenzen als `maxlength`.

### Gemeinsam

| Feld | Inhalt | Pflicht | Hinweis |
|---|---|---|---|
| `art` | `"anfrage"` oder `"rueckruf"` | ja | |
| `marke` | Text aus `GET /api/kontakt` | ja | siehe oben |
| `datenschutz` | `true` | ja | Häkchen; auch `"on"` geht |
| `sprache` | `"de"` oder `"en"` | nein | alles andere gilt als `"de"`; `/en/contact` schickt `"en"` |
| `herkunft` | der Text aus `sessionStorage["wg-herkunft"]` | nein | **unverändert** mitschicken (JSON-Text oder Objekt `{"source","medium","campaign"}`). Jeder Wert höchstens 100 Zeichen aus a–z, 0–9, `_`, `-`; was nicht passt, fällt weg, die Nachricht gilt trotzdem. Fehlt der Eintrag, Feld weglassen. |
| `webseite` | immer leer | – | **Honigtopf**: verstecktes Textfeld, `tabindex="-1"`, `autocomplete="off"`, `aria-hidden` an der Hülle, nicht mit `display:none` verstecken, sondern aus dem Bild schieben. Ist es gefüllt, antwortet die Funktion `gesendet`, schickt aber nichts. |

### Projekt-Anfrage (`art: "anfrage"`)

| Feld | Inhalt | Pflicht | Grenze |
|---|---|---|---|
| `leistungen` | Liste von Kennungen: `webdesign`, `landing-pages`, `onlineshops`, `seo`, `werbeanzeigen`, `ki-loesungen`, `3d`, `logo`, `inhalte`, `betreuung`, `unsicher` („Noch unsicher“) | nein | nur diese elf; Doppelte fallen weg |
| `beschreibung` | kurze Beschreibung, mehrere Zeilen | ja | 5000 Zeichen |
| `name` | Name | ja | 120 Zeichen, eine Zeile |
| `unternehmen` | Unternehmen | **ja** | 160 Zeichen, eine Zeile |
| `email` | E-Mail-Adresse | ja | 254 Zeichen |

`unternehmen` ist Pflicht (Gesamtplan 11: „Pflicht wie heute: Name, E-Mail, Unternehmen, Beschreibung“). Die alte Seite hatte es als freiwillig markiert.

Die Frage an den KI-Assistenten (Sitzungsspeicher `wg-assistent-frage`) setzt die Seite in `beschreibung` ein; die Funktion kennt sie nicht gesondert.

### Rückruf-Bitte (`art: "rueckruf"`)

| Feld | Inhalt | Pflicht | Grenze |
|---|---|---|---|
| `name` | Name | ja | 120 Zeichen, eine Zeile |
| `telefon` | Telefonnummer | ja | 30 Zeichen; Ziffern, Leerzeichen, `+` am Anfang, `( ) / . -`; 6 bis 17 Ziffern |
| `wann` | kurze Zeile, wann es passt | nein | 120 Zeichen, eine Zeile |

Felder der anderen Art werden ignoriert. Eine Zeile darf keinen Zeilenumbruch und keine Steuerzeichen enthalten (`ungueltig`); E-Mail-Adressen mit Komma, Leerzeichen, spitzen Klammern oder Anführungszeichen gelten als `ungueltig`, Umlaut-Domains sind erlaubt.

## Antworten

Jede Antwort hat `ok` (true/false) und `kennung`.

| Kennung | HTTP | Weitere Felder | Bedeutung | Was die Seite tut |
|---|---|---|---|---|
| `gesendet` | 200 | – | Mail an webgipfel ist raus (oder der Honigtopf war gefüllt) | Danke-Zustand; Messereignis (unten) |
| `eingabe` | 400 | `felder: { feldname: "fehlt" \| "zu-lang" \| "ungueltig" }` | mindestens ein Feld stimmt nicht | Meldung am jeweiligen Feld, Fokus auf das erste |
| `zeit` | 400 | `marke`, `warten` (ms) | Marke fehlt, zu jung, abgelaufen oder falsch | warten, einmal neu senden (siehe oben) |
| `zu-viele` | 429 | `warten` (ms, bis wieder gesendet werden kann) | mehr als 5 Sendungen in einer Stunde von diesem Absender | Meldung mit Ausweg E-Mail |
| `stoerung` | 503 | – | Versand gerade nicht möglich (Resend gestört, Einstellungen fehlen) | Meldung mit Ausweg E-Mail; Eingaben bleiben stehen |
| `herkunft` | 403 | – | Anfrage kam nicht von der eigenen Seite | wie `stoerung` behandeln |
| `methode` | 405 | – | weder GET noch POST | kommt bei der Seite nicht vor |
| `format` | 415 | – | kein JSON | kommt bei der Seite nicht vor |

Ohne JavaScript schickt der Browser das Formular als gewöhnliches Formular. Dann antwortet die Funktion mit einer kleinen eigenen Seite: „Das Formular braucht JavaScript …“ mit der E-Mail-Adresse und einem Link zurück (`/kontakt` bzw. `/en/contact`). Die Kontaktseite sollte ohne JavaScript trotzdem selbst einen Hinweis zeigen (`<noscript>`) und das Formular mit `action="/api/kontakt" method="post"` versehen, damit auch der Fall verständlich endet.

Ein Netzfehler (fetch wirft) wird wie `stoerung` behandelt.

### Vorschläge für die Meldungen (die Seite entscheidet, humanizer prüfen)

| Fall | Deutsch | Englisch |
|---|---|---|
| `fehlt` | Bitte füllen Sie dieses Feld aus. (Name: „Bitte geben Sie Ihren Namen an.“) | Please fill in this field. |
| `zu-lang` | Bitte kürzen Sie den Text auf höchstens N Zeichen. | Please shorten this to N characters or fewer. |
| `ungueltig` E-Mail | Bitte prüfen Sie die E-Mail-Adresse, etwa name@firma.de. | Please check the email address, e.g. name@company.com. |
| `ungueltig` Telefon | Bitte geben Sie eine Telefonnummer mit Vorwahl an, nur Ziffern und + ( ) / -. | Please enter a phone number with area code, using digits and + ( ) / - only. |
| `ungueltig` sonst | Bitte schreiben Sie das ohne Zeilenumbruch und Sonderzeichen. | Please enter this without line breaks or special characters. |
| `datenschutz` | Bitte bestätigen Sie die Datenschutzerklärung. | Please confirm the privacy policy. |
| `zeit` (nach dem zweiten Versuch) | Das hat nicht geklappt. Bitte senden Sie in ein paar Sekunden noch einmal. | That did not work. Please send again in a few seconds. |
| `zu-viele` | Sie haben in der letzten Stunde schon mehrere Nachrichten gesendet. Bitte versuchen Sie es später noch einmal oder schreiben Sie an webgipfel51@gmail.com. | You have already sent several messages in the last hour. Please try again later or write to webgipfel51@gmail.com. |
| `stoerung` | Ihre Nachricht ist gerade nicht durchgegangen. Ihre Eingaben bleiben stehen. Bitte versuchen Sie es in ein paar Minuten noch einmal oder schreiben Sie an webgipfel51@gmail.com. | Your message did not go through. Your entries are still here. Please try again in a few minutes or write to webgipfel51@gmail.com. |

## Was nach `gesendet` passiert

- **Mail an webgipfel** (Resend, `CONTACT_FROM` an `CONTACT_TO`) mit allen Angaben. Bei einer Anfrage zeigt „Antworten“ direkt auf die Adresse des Kunden. Bei einem Rückruf steht die Nummer nur in dieser Mail, mit der Bitte, die Mail nach dem Rückruf zu löschen.
- **Bestätigung an den Kunden** (nur bei einer Anfrage): kurzer fester Text, deutsch oder englisch nach `sprache`, ohne Termin-Link, ohne Bilder, ohne Text aus dem Formular (auch ohne Namen), Antwort-Adresse `CONTACT_TO`. Höchstens eine je Adresse in 24 Stunden. Inhalt: angekommen, Antwort innerhalb von 24 Stunden, danach kostenloses Erstgespräch (30 Minuten, Video, Telefon oder persönlich in München), Angebot innerhalb einer Woche nach dem Gespräch. Unterschrift: Maximilian Pfeiffer und Aleksandar Djukic.
- **Zählung** in Supabase (`kontakt_zaehlung`): Art, Leistungen, Sprache, Herkunft, volle Stunde. Keine persönlichen Daten.
- Scheitern Bestätigung oder Zählung, gilt die Nachricht trotzdem als angekommen; der Fehler steht ohne persönliche Daten im Vercel-Protokoll.

**Für die Danke-Seite:** Die Bestätigungsmail nicht als sicher versprechen. Sie fehlt, solange webgipfel.com in Resend nicht als Absender bestätigt ist, und beim zweiten Mal innerhalb von 24 Stunden. Etwa: „Sie bekommen innerhalb von 24 Stunden eine Antwort.“

## Messung

- Nach `gesendet` bei einer **Anfrage**: `document.dispatchEvent(new CustomEvent('wg:messung', { detail: { name: 'anfrage_gesendet' } }))`. Keine persönlichen Daten im Ereignis.
- Bei einem **Rückruf** meldet die Seite nichts: Er wird nur auf dem Server gezählt.
- `anfrage_begonnen` und `anfrage_schritt` meldet die Seite selbst, die Funktion weiß davon nichts.

## Beispiele

Anfrage:

```json
POST /api/kontakt
{ "art": "anfrage", "marke": "mjbx1k2a.Qm9v…", "leistungen": ["webdesign", "seo"],
  "beschreibung": "Neue Website für unsere Bäckerei mit Bestellformular.",
  "name": "Erika Muster", "unternehmen": "Bäckerei Muster", "email": "erika@beispiel.de",
  "datenschutz": true, "sprache": "de", "herkunft": "{\"source\":\"instagram\",\"medium\":\"social\"}",
  "webseite": "" }

200 { "ok": true, "kennung": "gesendet" }
```

Rückruf mit Fehler:

```json
POST /api/kontakt
{ "art": "rueckruf", "marke": "mjbx1k2a.Qm9v…", "name": "Erika Muster", "telefon": "12", "datenschutz": true }

400 { "ok": false, "kennung": "eingabe", "felder": { "telefon": "ungueltig" } }
```

Zu schnell:

```json
400 { "ok": false, "kennung": "zeit", "marke": "mjbx1k2a.Qm9v…", "warten": 1840 }
```

## Spam-Schutz und Grenzen (zur Einordnung)

- Honigtopf `webseite`, Mindestzeit über die Zeitmarke (vom Server unterschrieben, Schlüssel aus `RESEND_API_KEY` abgeleitet, nichts gespeichert), nur Anfragen von der eigenen Seite, strenge Prüfung von Länge und Form, Schutz der Mail-Kopfzeilen, alles im HTML der Mail maskiert.
- Begrenzung: 5 Sendungen je Absender und Stunde, 60 je Server-Instanz und Stunde; Bestätigung höchstens einmal je Adresse in 24 Stunden. Die Zähler liegen nur im Arbeitsspeicher der jeweiligen Vercel-Instanz und nur als verschlüsselte Werte (keine IP- oder Mail-Adresse im Klartext, nichts dauerhaft). Darum gelten die Grenzen je Instanz und nicht streng über alle Instanzen.

## Lokal testen (ohne echte Dienste)

Im Ordner `website`:

```
node .scratch/dev.mjs 8811
```

- `/api/kontakt` führt dann die **echte** Funktion aus. Resend ist eine Attrappe: Jede Mail liegt als `.json` (alles, was an Resend ginge) und `.html` (zum Ansehen im Browser) in `.scratch/post/`. Die Zählung liegt im Speicher, mit `PGLITE_DIR=<Ordner mit @electric-sql/pglite>` in einer echten Postgres-Datenbank mit `supabase/kontakt-zaehlung.sql`.
- Der Server setzt eigene Probe-Werte für `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` und Supabase; echte Schlüssel werden nie benutzt. Jeder andere Abruf der Funktion nach außen wird gesperrt und im Protokoll gemeldet.
- `GET /__attrappe/kontakt` zeigt Zählung, verschickte Mails und gesperrte Abrufe.
- Fehler zum Ausprobieren der Meldungen: `POST /__attrappe/kontakt` mit `{"stoerung":"resend"}` (Versand scheitert → `stoerung`), `"resend-langsam"` (nach 6 s `stoerung`), `"bestaetigung"` (nur die Bestätigung scheitert, wie ohne bestätigte Domain), `"supabase"` (Zählung scheitert), `""` (alles wieder normal). `{"leeren": true}` leert Zählung und Liste.
- `zu-viele` erreicht man mit sechs gültigen Sendungen hintereinander; danach den Server neu starten.
- Testskript aller Fälle (82 Prüfungen, startet den Server selbst, Port 8811 muss frei sein):
  `node --import <arbeitsordner>/wache.mjs <arbeitsordner>/test-kontakt.mjs`, Arbeitsordner `/private/tmp/claude-501/s/338528523204/scratchpad/phase4/ko1-kontakt-server`. Mit `PGLITE=1` davor gegen PGlite.

## Änderungen der Korrektur Phase 4 (15.12.2026)

- **Tagesdeckel für Bestätigungen:** Vor jeder Bestätigung zählt die Funktion die Anfragen der letzten 24 Stunden in `kontakt_zaehlung` (nur die Anzahl, `GET …?select=id&art=eq.anfrage&zeitpunkt=gte.…` mit `Prefer: count=exact`). Ab 30 geht keine Bestätigung mehr raus; zusätzlich zählt jede Instanz selbst mit (gleiche Grenze), falls Supabase nicht antwortet. Die Mail an webgipfel und die Antwort an die Seite ändern sich nicht. Einstellung `BESTAETIGUNGEN_JE_TAG` oben in `api/kontakt.js`.
- **Zeiten:** Zusammen höchstens etwa 6 s (Mail an webgipfel) + 1,5 s (Zählung lesen) + 3,5 s (Bestätigung und Zählung schreiben); `vercel.json` erlaubt der Funktion jetzt 15 s (`maxDuration`).
- **Speicher:** Die Listen der Begrenzung werden bei jedem Aufruf aufgeräumt; nichts bleibt länger als sein Zeitfenster im Arbeitsspeicher.
- **Texte:** Bestätigung „Im nächsten Schritt bietet webgipfel Ihnen ein kostenloses Erstgespräch … an“, englisch „free 30-minute initial call“, Impressum-Link auf `https://www.webgipfel.com/…`. Hinweisseite ohne JavaScript mit Titel „Kontakt | webgipfel“.
- **Lokal:** `.scratch/dev.mjs` beantwortet auch das Zählen (`GET /rest/v1/kontakt_zaehlung`); `POST /__attrappe/kontakt` mit `{"zusatzAnfragen": 40}` täuscht viele Anfragen vor (Deckel testen), `0` setzt zurück.
- **Tests:** Kopie mit Port 8823 in `/private/tmp/claude-501/s/338528523204/scratchpad/phase4/korrektur/tests/test-kontakt.mjs` (85 Prüfungen, Speicher und PGlite ohne Fehler).
