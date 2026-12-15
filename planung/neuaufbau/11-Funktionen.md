# 11 Funktionen

Stand: 13.12.2026, geklärt mit Maxi in 18 Fragen (Protokoll unten).

## Kurzfassung

- **Projekt-Anfrage:** dieselben Felder wie heute, aber **Schritt für Schritt und interaktiv**. Nach dem Absenden geht eine Mail an euch, eine **Bestätigung an den Kunden**, und die Anfrage wird in **Supabase mitgezählt**. Zusage: **Antwort innerhalb von 24 Stunden**.
- **Terminbuchung:** über **Calendly**, kostenloses Erstgespräch von **30 Minuten** per Video, Telefon oder persönlich in München, mal zu zweit, mal einzeln.
- **KI-Assistent:** bekommt **neues Wissen** und ein **Gedächtnis** für Folgefragen, eine **englische Chat-Seite**, das **Protokoll bleibt**. Er wirbt nicht für sich selbst.
- **Kundenbereich „Ihr Projekt“:** zeigt zum Start Ende Januar zusätzlich den **Projektstand**.
- **Dazu neu:** eine **Rückruf-Bitte**.
- **Zahlen:** über die **vorhandenen Werkzeuge** (Google Analytics, Search Console, Postfach, Supabase).
- **Inhalte der eigenen Seite** werden **über den Code** gepflegt, ohne eigene Eingabemaske.

## Projekt-Anfrage

### Felder
Wie auf der alten Seite (Maxis Wortlaut: „Alles andere so wie auf der alten Webseite.“), dazu die zwei gewählten Punkte:
- Name, E-Mail, Unternehmen (wie heute),
- **Leistungen ankreuzen**: alle zehn Leistungen aus `04-Angebot.md` plus „Noch unsicher“ (heute nur Webdesign, Landing Page, SEO, Noch unsicher),
- **kurze Beschreibung**: was entstehen soll, was das Ziel ist (heute das Feld „Nachricht“),
- Datenschutz-Häkchen (wie heute).

Nicht abgefragt: Budget, Zeitrahmen. Das passt zu „gar nicht filtern“ (`05-Ziele.md`).

### Aufbau
- **Schritt für Schritt** mit Fortschrittsanzeige, **interaktiv** (Maxi: „Schritt für Schritt alles abfragen und auch interaktiv sein.“). Zum Beispiel: 1. Leistungen antippen, 2. kurz beschreiben, 3. Name, Unternehmen, E-Mail, 4. absenden.
- Sitzt auf der Kontaktseite neben der Terminbuchung (`09-Seitenstruktur.md`).

### Nach dem Absenden
- **Mail an euch** über Resend (wie heute).
- **Bestätigung an den Kunden:** kurze Mail, dass die Anfrage angekommen ist und wie es weitergeht.
- **Mitzählen in Supabase**, damit die Zahl der Anfragen stimmt (`05-Ziele.md`).
- Nicht gewählt: danach direkt einen Termin vorschlagen.
- *Ergänzt am 14.12.2026 aus `17-Conversion.md`: Die **Danke-Seite** bietet doch „Gleich einen Termin buchen?“ mit dem Knopf „Kostenloses Erstgespräch“ an; die **Bestätigungsmail** bleibt **ohne** Termin-Link. Pflichtfelder: alle wie heute, Datenschutz-Häkchen bleibt. Am Formular: Gründer mit Foto, „Antwort in 24 Stunden“, „kostenlos und unverbindlich“. Gemessen werden Formular-Schritte, Kalender geöffnet und gebucht (Calendly meldet die Buchung an die Seite), Assistent → Anfrage und E-Mail-Klicks.*

### Antwortzeit
- **24 Stunden, immer**, auch am Wochenende. Steht als Beleg auf der Startseite (`10-Referenzen.md`).

## Rückruf-Bitte
- Wer lieber telefonieren möchte, hinterlässt eine Nummer und webgipfel ruft zurück. Eine eigene Telefonnummer steht weiterhin nicht auf der Seite.
- Vorschlag: als Wahlmöglichkeit im letzten Schritt der Projekt-Anfrage („Lieber ein Rückruf?“) statt als eigenes Formular. Wird mit dem Entwurf entschieden.
- *Entschieden am 13.12.2026 in `09-Seitenstruktur.md` (Informationsarchitektur): Rückruf ist einer von drei Wegen, die man oben auf der Kontaktseite wählt (Projekt anfragen, Termin buchen, Rückruf).*

## Terminbuchung
- **Werkzeug: Calendly.**
- **Art:** Video-Call, Telefon oder persönlich in München.
- **Dauer:** 30 Minuten, kostenlos und unverbindlich (`04-Angebot.md`).
- **Wer:** „Nicht immer wir beide, aber manchmal halt auch einzeln.“ Termine mit beiden Gründern oder mit einem.

## KI-Assistent
- **Neues Wissen:** Angebot (`04-Angebot.md`), Zielgruppe (`01-Zielgruppe.md`), Ton (`08-Tonalitaet.md`: Sie, „webgipfel“ als Absender, kurz, seriös, keine Ausrufezeichen), Regeln zu den Referenzen (`10-Referenzen.md`: Designreferenzen nie als Kundenarbeit).
- **Gedächtnis:** Er versteht Folgefragen im selben Gespräch.
- **Englische Chat-Seite:** ja, passend zur vollständigen englischen Seite.
- **Kein Vorführstück:** Er hilft, ohne für KI-Lösungen zu werben.
- **Protokoll und Zwischenspeicher in Supabase bleiben** wie heute.
- Nicht gewählt: „Anfrage starten“ als neue Fähigkeit. Der heutige Knopf unter jeder Antwort, der zum Erstgespräch führt und die Frage mitnimmt, bleibt.
- Eigene Seite wie heute (`09-Seitenstruktur.md`).

## Kundenbereich „Ihr Projekt“
- **Erweitert um den Projektstand, zum Start Ende Januar.** Nach der Anmeldung sieht der Kunde, in welchem Schritt sein Projekt steht (die Schritte aus dem Ablauf), dazu eine kurze Zeile, und von dort den Link zur Vorschau seiner Seite.
- Gepflegt wird der Stand wie die Zugänge in der Supabase-Tabelle `kunden`.
- Nicht gewählt: nächste Schritte, Dateien, Rechnungen.

## Zahlen und Auswertung
- **Vorhandene Werkzeuge reichen:** Google Analytics (Besucher), Google Search Console (Platzierungen, muss ggf. eingerichtet werden), PageSpeed (Ladezeit), Postfach (E-Mails), Supabase (gezählte Projekt-Anfragen), Calendly (gebuchte Termine).
- Keine eigene Übersichtsseite, keine Wochen-Mail.

## Pflege der eigenen Seite
- **Über den Code.** Blogartikel, neue Projekte und Texte ändern Claude oder ihr direkt im Code. Keine Eingabemaske (CMS) für die eigene Seite.
- Davon getrennt: Kundenseiten sollen ihre Inhalte selbst ändern können (`04-Angebot.md`). Wie, klären wir in `13-Technik.md`.

## Was bleibt wie heute
- Cookie-Fenster und Google Analytics nur nach Zustimmung (`05-Ziele.md`).
- Sprachwechsel Deutsch/Englisch.
- Eigener Mauszeiger, Seitenübergänge und weiches Scrollen sind Gestaltung (`03-Designsystem.md`), technisch in `13-Technik.md`.

## Worauf wir später achten müssen

1. **Bestätigungsmail braucht eine bestätigte Absender-Domain.** Laut heutigem Code darf Resend ohne bestätigte Domain nur an die Adresse des Kontoinhabers schicken. Für Mails an Kunden muss webgipfel.com in Resend als Absender-Domain eingerichtet sein (Einträge im DNS der Domain). Das ist kein eigenes Postfach: Antworten können weiter an webgipfel51@gmail.com gehen, die eigene E-Mail-Adresse bleibt „später“ (`07-Marke.md`). Prüfen, ob die Domain schon bestätigt ist. → `13-Technik.md`
2. **Calendly ist ein US-Anbieter.** Eingebettet lädt es Daten von Calendly, also nur nach Zustimmung im Cookie-Fenster einbinden oder als Link öffnen, dazu ein Absatz in der Datenschutzerklärung. → `14-Recht.md`
3. **Calendly-Tarif prüfen.** Mehrere Termin-Arten und Termine mit zwei Personen sind je nach Tarif kostenpflichtig. Vor dem Einrichten prüfen. Gebuchte Termine zählt Calendly selbst; sie automatisch in Supabase zu zählen, ginge nur über eine Webhook-Anbindung, falls der Tarif sie hat.
4. **Gedächtnis des Assistenten ändert drei Dinge:**
   - Der Zwischenspeicher darf nur noch für die **erste Frage** eines Gesprächs gelten (so steht es seit dem 03.12.2026 im Vault).
   - Jede Antwort schickt den bisherigen Verlauf mit, das kostet mehr pro Gespräch.
   - Die Datenschutzerklärung (§ 8) muss sagen, dass der Gesprächsverlauf an Claude geht. → `14-Recht.md`
5. **24 Stunden immer** heißt auch Wochenende und Urlaub. Wenn das einmal nicht klappt, lieber den Text auf „werktags“ ändern.
6. **Rückruf-Bitte sammelt Telefonnummern.** Nur per Mail weitergeben, nicht dauerhaft speichern, Zweck im Datenschutz nennen. → `14-Recht.md`
7. **Projektstand muss aktuell sein.** Ein veralteter Stand schadet mehr als keiner. Wer ihn pflegt, sollte klar sein.
8. **Englisch überall:** Formular, Bestätigungsmail, Chat-Seite und Kundenbereich auch auf Englisch (`08-Tonalitaet.md`).
9. **Wissensdatei des Live-Assistenten** beschreibt noch das alte Angebot und die Referenzen als Arbeiten für Auftraggeber. Wird spätestens zum Neustart neu geschrieben.

## Offen
- Ob webgipfel.com in Resend schon als Absender-Domain bestätigt ist.
- Calendly-Tarif.
- Wer den Projektstand pflegt.
- Ob die Rückruf-Bitte im Formular sitzt oder eigenständig.

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Was fragt die Projekt-Anfrage ab? | „Alles andere so wie auf der alten Webseite.“, Leistungen ankreuzen, kurze Beschreibung |
| 2 | Wie ist das Formular aufgebaut? | „Schritt für Schritt alles abfragen und auch interaktiv sein.“ |
| 3 | Was passiert nach dem Absenden? | Mail an euch, Bestätigung an den Kunden, Mitzählen in Supabase |
| 4 | Welche Antwortzeit? | 24 Stunden |
| 5 | Womit wird ein Termin gebucht? | Calendly |
| 6 | Welche Termin-Arten? | Video-Call, Telefon, persönlich in München |
| 7 | Wie lang ist das Erstgespräch? | 30 Minuten |
| 8 | Wer nimmt die Termine wahr? | „Nicht immer wir beide, aber manchmal halt auch einzeln.“ |
| 9 | Was ändert sich am KI-Assistenten? | Neues Wissen, Gedächtnis |
| 10 | Englische Chat-Seite? | Ja |
| 11 | Assistent als Vorführstück? | Nein |
| 12 | Protokoll in Supabase? | Ja, bleibt |
| 13 | Was passiert mit „Ihr Projekt“? | Erweitern |
| 14 | Wie sieht der Blick auf die Zahlen aus? | Vorhandene Werkzeuge |
| 15 | Inhalte der eigenen Seite selbst ändern? | Nein, über Code |
| 16 | Weitere Funktionen? | Rückruf-Bitte |
| 17 | Nachfrage: Was kann der erweiterte Kundenbereich? | Projektstand |
| 18 | Nachfrage: Wann kommt die Erweiterung? | Zum Start Ende Januar |
