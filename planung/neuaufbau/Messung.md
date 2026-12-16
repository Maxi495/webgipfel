# Messung: was gezählt wird, Herkunfts-Kennungen, Einstellungen in Google Analytics

Stand 15.12.2026 (Phase 4, Aufgabe CM). Grundlage: Gesamtplan Abschnitt 11 („Messung“, „Cookie-Fenster“), `17-Conversion.md` („Messen“), `14-Recht.md` (Prüfliste Punkt 3). Technik: `website/assets/js/site.js` (Teil `cookie`), Regeln für Seiten in `website/quelle/BAUSTEINE.md` Nr. 29.

## Kurz gesagt

- Zwei Zählstellen: **Supabase** zählt auf dem eigenen Server, immer und ohne Cookies (Anfragen, Rückruf-Wünsche, Assistent). **Google Analytics** zählt nur bei Besuchern, die im Cookie-Fenster zustimmen.
- Die Quote aus Google Analytics ist darum eine Schätzung. Verlässlich sind die Zahlen aus Supabase und Calendly.
- Vor der Zustimmung und nach „Ablehnen“ geht kein einziger Abruf an Google.
- Es bleibt die Property von heute (`G-YQFL0BZYLS`) mit denselben Einstellungen wie heute.

## Was gezählt wird

| Ereignis (Name in Google Analytics) | Wann | Wo gezählt | Wer meldet es |
|---|---|---|---|
| Seitenaufruf (`page_view`) | jede aufgerufene Seite | Google Analytics (bei Zustimmung) | Google Analytics selbst |
| `anfrage_begonnen` | erste Eingabe im Anfrage-Formular | Google Analytics (bei Zustimmung) | Kontaktseite |
| `anfrage_schritt` mit `schritt` 1 bis 4 | ein Schritt des Formulars ist erreicht | Google Analytics (bei Zustimmung) | Kontaktseite |
| `anfrage_gesendet` | Anfrage ist abgeschickt | Supabase (immer, `api/kontakt.js`) und Google Analytics (bei Zustimmung) | Server und Kontaktseite |
| Rückruf erbeten (ohne Namen in Google Analytics) | Rückruf-Wunsch ist abgeschickt | nur Supabase (ohne Telefonnummer) | Server |
| `kalender_geoeffnet` | Klick auf „Kalender laden“ (Zwei-Klick) | Google Analytics (bei Zustimmung) und Calendly | Mess-Skript (aus dem Zwei-Klick-Baustein) |
| `termin_gebucht` | Calendly meldet eine Buchung an die Seite | Google Analytics (bei Zustimmung) und Calendly | Kontaktseite |
| `assistent_zur_anfrage` | Knopf unter einer Antwort des Assistenten | Google Analytics (bei Zustimmung) und Supabase-Protokoll des Assistenten | Assistent-Seite |
| `email_klick` | Klick auf eine E-Mail-Adresse (`mailto:`) | Google Analytics (bei Zustimmung) | Mess-Skript, auf allen Seiten |
| Herkunft (`utm_source`, `utm_medium`, `utm_campaign`) | Besucher kommt über einen Link mit Kennung | Google Analytics liest sie aus der Adresse (bei Zustimmung); nach Zustimmung geht sie auch mit der Anfrage an Supabase und in die Mail | Mess-Skript merkt sie für die Sitzung |

Ereignisse enthalten nie persönliche Daten (keine Namen, Adressen, Texte). Ziel aus `17-Conversion.md`: 2 Prozent der Besucher fragen an (Anfrage, Erstgespräch oder E-Mail).

## Herkunfts-Kennungen für Instagram, LinkedIn und Mails

Ein Link bekommt am Ende drei Angaben. Google Analytics zeigt dann, woher Besucher und Anfragen kommen.

- `utm_source`: woher (instagram, linkedin, mail)
- `utm_medium`: welche Art (social für soziale Netze, email für Mails)
- `utm_campaign`: was genau (profil, story, beitrag-…)

**Regeln:** nur Kleinbuchstaben, Ziffern, `-` und `_`, keine Leerzeichen und Umlaute (sonst verwirft die Seite den Wert), höchstens 100 Zeichen. **Keine Namen von Personen oder Kunden** in die Kennung schreiben: Sie landet in Google Analytics und in der Anfrage-Mail. Kennungen sind nicht geheim, jeder sieht sie im Link.

| Wo der Link steht | Fertiger Link |
|---|---|
| Instagram, Link im Profil | `https://www.webgipfel.com/?utm_source=instagram&utm_medium=social&utm_campaign=profil` |
| Instagram, Link in einer Story | `https://www.webgipfel.com/?utm_source=instagram&utm_medium=social&utm_campaign=story` |
| Instagram, Story zur Fallstudie MAT | `https://www.webgipfel.com/projekte/mat-elektrotechnik?utm_source=instagram&utm_medium=social&utm_campaign=story-mat` |
| Instagram, Story mit Termin-Angebot | `https://www.webgipfel.com/kontakt?weg=termin&utm_source=instagram&utm_medium=social&utm_campaign=story-termin` |
| LinkedIn, Firmenprofil | `https://www.webgipfel.com/?utm_source=linkedin&utm_medium=social&utm_campaign=profil` |
| LinkedIn, persönliches Profil der Gründer | `https://www.webgipfel.com/?utm_source=linkedin&utm_medium=social&utm_campaign=gruender` |
| LinkedIn, Beitrag | `https://www.webgipfel.com/?utm_source=linkedin&utm_medium=social&utm_campaign=beitrag-2027-01` |
| LinkedIn, Beitrag zu einer Leistung (Beispiel SEO) | `https://www.webgipfel.com/seo?utm_source=linkedin&utm_medium=social&utm_campaign=beitrag-seo` |
| E-Mail-Signatur | `https://www.webgipfel.com/?utm_source=mail&utm_medium=email&utm_campaign=signatur` |
| Mail mit Angebot oder Nachfrage | `https://www.webgipfel.com/?utm_source=mail&utm_medium=email&utm_campaign=angebot` |
| Mail mit Termin-Link | `https://www.webgipfel.com/kontakt?weg=termin&utm_source=mail&utm_medium=email&utm_campaign=termin` |
| Rundmail an Bestandskunden | `https://www.webgipfel.com/?utm_source=mail&utm_medium=email&utm_campaign=rundmail-2027-01` |

So entsteht ein neuer Link: Adresse der Seite, dann `?` (hat die Adresse schon ein `?`, dann `&`), dann die drei Angaben mit `&` verbunden. Für bezahlte Anzeigen (falls webgipfel selbst wirbt) gilt `utm_medium=cpc` (Google) oder `utm_medium=paid_social` (Instagram, Facebook).

**Wie die Seite damit umgeht:** Das Mess-Skript merkt sich die Kennung der ersten Seite eines Besuchs, aber nur nach Zustimmung im Cookie-Fenster, im Sitzungsspeicher des Browsers (`wg-herkunft`, weg beim Schließen des Tabs). Schickt der Besucher eine Anfrage, steht die Herkunft in der Mail und in der Zählung in Supabase. Wer ablehnt, wird ohne Herkunft gezählt.

## Was Maxi in Google Analytics einmal einstellen muss (KONTO)

Alles unter analytics.google.com, Property mit der Mess-ID `G-YQFL0BZYLS`. Nichts davon ist kostenpflichtig.

1. **Datenstream prüfen:** Verwaltung › Datenstreams: Der Stream gehört zu `https://www.webgipfel.com` und hat die Mess-ID `G-YQFL0BZYLS`. Ändert sich die ID, muss sie in `site.js` (oben im Teil `cookie`, `MESSUNG.id`) geändert werden.
2. **Schlüsselereignisse:** Verwaltung › Ereignisse: `anfrage_gesendet` und `termin_gebucht` als Schlüsselereignis markieren. Sie erscheinen in der Liste erst, wenn sie einmal echt vorkamen; vorher unter „Schlüsselereignis erstellen“ mit genau diesem Namen anlegen.
3. **Dimension für die Schritte:** Verwaltung › Benutzerdefinierte Definitionen › Dimension erstellen: Name „Formularschritt“, Bereich „Ereignis“, Parameter `schritt`. Ohne sie sieht man nur, wie oft `anfrage_schritt` vorkam, aber nicht welcher Schritt.
4. **Datenaufbewahrung:** Verwaltung › Datenerfassung und -änderung › Datenaufbewahrung: „2 Monate“ (die kürzeste Stufe). Berichte mit Summen bleiben länger erhalten, nur Einzeldaten werden gelöscht.
5. **Google Signale aus:** Verwaltung › Datenerfassung: „Google Signale“ aus lassen. Die Seite schaltet sie im Code ebenfalls ab.
6. **Detaillierte Standort- und Gerätedaten aus:** Verwaltung › Datenerfassung: „Erhebung detaillierter Standort- und Gerätedaten“ ausschalten (datensparsamer).
7. **Optimierte Analysen:** Verwaltung › Datenstreams › Stream › Optimierte Analysen: „Formularinteraktionen“ ausschalten, weil die Seite die Formularschritte selbst meldet (sonst doppelt). Der Rest kann bleiben.
8. **Eigene Besuche ausschließen (freiwillig):** Verwaltung › Datenstreams › Tag-Einstellungen › Internen Traffic definieren, danach den Datenfilter „Interner Traffic“ aktivieren.
9. **Vertrag:** Verwaltung › Kontoeinstellungen: Die Bedingungen zur Datenverarbeitung von Google sind akzeptiert (Auftragsverarbeitung, gehört zur Anwalts-Prüfung, `14-Recht.md`).

**Tests landen nie in dieser Property:** Die echte Mess-ID benutzt die Seite nur auf `webgipfel.com` und `www.webgipfel.com`. In der lokalen Vorschau, in Tests und in Vercel-Vorschauen nimmt sie die Attrappe `G-0000000000`, die es bei Google nicht gibt. Nach dem Live-Gang prüft Maxi einmal in „Berichte › Echtzeit“, ob ein eigener Besuch mit Zustimmung ankommt.

## Zahlen jede Woche und Ladezeit (ergänzt in der Korrektur von Phase 6)

- **Wöchentlich** schaut jemand auf Anfragen (Google Analytics: `anfrage_gesendet`, `termin_gebucht`; Tabelle `kontakt_zaehlung` in Supabase), auf Google (Search Console: Klicks, Suchanfragen) und auf die Ladezeit (Gesamtplan 1 und 18). Wer das ist, legen Maxi und Aleks fest (`Aufgaben-Maxi-Konten.md`, Abschnitt H).
- **Ladezeit mit PageSpeed Insights** (Handy und Rechner) erst auf der echten Adresse oder auf einer ungeschützten Vorschau: Im Tarif Hobby schützt Vercel die Vorschau mit „Vercel Authentication“, und PageSpeed Insights kommt dort nicht hinein (Prüfer P6). Der Wert für die Startseite (Platzhalter Nr. 1) wird darum direkt nach dem Umschalten gemessen und eingetragen, falls Maxi den Schutz nicht kurz abschaltet. Lokale Werte aus `werkzeug/tempo.mjs` sind nur Richtwerte zum Vergleichen.

## Was datensparsamer ginge (Vorschläge, nicht umgesetzt)

Die Seite übernimmt die Einstellungen von heute unverändert. Strenger ginge:

- Cookie-Laufzeit kürzer als heute (heute 425 Tage, also etwa 14 Monate; möglich wären zum Beispiel 6 Monate). Dann im Cookie-Fenster und in der Datenschutzerklärung die Dauer anpassen.
- Punkte 4 und 6 oben (2 Monate Aufbewahrung, keine detaillierten Standortdaten).
- Ganz ohne Google: eine Zählung ohne Cookies auf dem eigenen Server. Das wäre ein neuer Baustein und ist nicht geplant.

## Fragen an den Anwalt (Prüfliste Punkt 3)

- Die Herkunft (`wg-herkunft`) speichert die Seite nur nach Zustimmung. Darf sie ohne Zustimmung im Sitzungsspeicher stehen? Wenn ja, reicht in `site.js` die Einstellung `herkunftOhneZustimmung: true` (und ein Satz in der Datenschutzerklärung).
- Eine Wahl aus dem alten Cookie-Fenster gilt nicht weiter: Das neue Fenster nennt mehr Zwecke (Schritte zur Anfrage, Herkunft mit der Anfrage). Jeder Besucher wird nach dem Live-Gang einmal neu gefragt.
- Text des Fensters und der Einzelheiten steht in `site.js` (Teil `cookie`, Deutsch und Englisch).

## Vergleichstests (Vorschlag, nicht gebaut)

Bei 250 bis 500 Besuchern im Monat dauert ein echter Vergleich (zwei Fassungen gleichzeitig) mehrere Monate, bis der Unterschied belastbar ist. Darum:

1. **Zuerst nur dort, wo die meisten Besucher sind:** Einstieg der Startseite, zum Beispiel die Leistungszeile unter der Hauptüberschrift oder der Satz über den Knöpfen. Die Knopftexte selbst stehen im Plan fest und werden nicht getestet.
2. **Sonst nacheinander statt gleichzeitig:** eine Änderung machen und die Wochen davor mit den Wochen danach vergleichen (etwa je 8 Wochen), zum Beispiel die Reihenfolge der drei Wege auf der Kontaktseite oder der Satz auf der Danke-Seite.
3. **Recht:** Merkt sich ein Test im Browser, welche Fassung jemand sieht, braucht das je nach Umsetzung eine Zustimmung. Einfacher ist ein Test nur bei Besuchern mit Zustimmung oder die Nacheinander-Variante ohne Speicher.
