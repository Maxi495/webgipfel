# Platzhalter

Alles, was auf der neuen Seite ausgedacht ist und vor dem Live-Gang durch echtes Material ersetzt werden muss. **Live-Gang erst, wenn diese Liste leer ist** (Gesamtplan, Abschnitt 14). Fehlt echtes Material zum Live-Gang, entfällt der Teil.

Im Code sind Platzhalter mit `data-platzhalter` markiert und in der lokalen Vorschau sichtbar hervorgehoben. Der Grund beginnt mit der Nummer aus dieser Liste (`data-platzhalter="Nr. 7, Annahme: Maxi bestätigt"`). Die Annahme-Stellen einer Leistungsseite teilen sich eine Nummer (eine Zeile je Seite, die einzelnen Stellen stehen unter der Tabelle), die ausgedachten FAQ-Fragen ebenso. Die Liste lässt sich mit `node werkzeug/bauen.mjs --platzhalter` (im Ordner `website`) gegenprüfen.

Frist für echtes Material: Prüfpunkt am **15.01.2027**.

| Nr. | Seite | Stelle (Kennung) | Was ist ausgedacht | Was gebraucht wird | Von wem | Stand |
|---|---|---|---|---|---|---|
| 1 | Startseite `/` | Abschnitt 05 Belege, Zeile „Kurze Ladezeit“, Messwert (`quelle/seiten/index.html`, Zeile 168, `data-platzhalter` am `span.mono`) | Der Wert „x,x s“ (Ladezeit am Handy) | Messung mit PageSpeed Insights (Handy). Weil die Liste vor dem Live-Gang leer sein muss: auf der Vercel-Vorschau des fertigen Stands messen, Wert eintragen, nach dem Live-Gang einmal auf webgipfel.com nachmessen. **Achtung:** Im Tarif Hobby ist die Vercel-Vorschau nur mit Vercel Authentication geschützt; PageSpeed Insights erreicht eine geschützte Vorschau nicht (Prüfer P6, Phase 6). Darum entweder den Schutz für die Messung kurz abschalten (Maxi entscheidet) oder den Wert erst direkt nach dem Umschalten auf webgipfel.com messen und sofort eintragen. Lokal gemessen: 0,8 s (Lighthouse, nicht eintragen) | webgipfel (Maxi oder Aleks) | offen, 15.12.2026 |
| 2 | Startseite `/`, `/projekte`, `/seo` (Fallstudien-Karte) und Fallstudie `/projekte/mat-elektrotechnik` (`#ausgangslage`) | Absatz Ausgangslage: Teil `quelle/teile/projekte/fallstudie.html` (Text in `quelle/teile/projekte/daten.json` → `mat-elektrotechnik` → `ausgangslage`, Deutsch und Englisch) und wortgleich in `quelle/seiten/projekte/mat-elektrotechnik.html` | Muster-Text (seit 15.12.2026, Phase 3): „Die bisherige Website zeigte die Leistungen des Betriebs nur knapp und war am Handy mühsam zu bedienen.“ (englisch ebenso). Vorher stand dort der Hinweissatz „Hier steht die Ausgangslage …“ | Ein bis zwei Sätze zur Ausgangslage von MAT, vom Kunden freigegeben (auch auf Englisch); an beiden Stellen gleich ändern. **Ersatz, falls bis zum Live-Gang nichts kommt:** der belegbare Kartensatz „Für einen Elektrofachbetrieb aus Germering, mit einer eigenen Seite je Leistung.“ (`satz` in `daten.json`), dann `data-platzhalter` in `fallstudie.html` entfernen; auf der Fallstudie entfällt dann nach Gesamtplan 14 die ganze Seite, wenn auch Ziel und Zitat fehlen | MAT Elektrotechnik (anfragen über Aleks oder Maxi) | offen, 15.12.2026 |
| 3 | Fallstudie `/projekte/mat-elektrotechnik` | Abschnitt `#ausgangslage`, Absatz „Ziel“ | Muster-Text „Privatleute und Firmen sollen schnell sehen, welche Arbeiten MAT übernimmt, und zu jeder Leistung direkt anfragen können.“ | Das echte Ziel von MAT, vom Kunden freigegeben. **Ersatz, falls nichts kommt:** Absatz entfällt; fehlt auch Nr. 2 und 4, entfällt die Fallstudie (Gesamtplan 14) samt Karten und Links | MAT (über Maxi oder Aleks) | offen, 15.12.2026 |
| 4 | Fallstudie `/projekte/mat-elektrotechnik` | Abschnitt `#kundenstimme`, `figure.zitat` | Muster-Zitat ohne Namen und ohne Zahlen, Bildunterschrift „Name folgt“ | Echtes Zitat mit Name, Rolle, Freigabe und Foto. **Ersatz, falls nichts kommt:** Abschnitt Kundenstimme entfällt | MAT (über Maxi oder Aleks) | offen, 15.12.2026 |
| 5 | FAQ `/faq` | 16 Fragen samt Antwort (`details` mit `data-platzhalter="Nr. 5, …"`), Liste unten | Typische Kundenfragen und Antworten, von Claude nach dem Plan ausgedacht; keine Zahlen, Preise oder Dauer | Maxi prüft jede Frage: übernehmen (Markierung entfernen, dann erscheint sie auch in den Strukturdaten FAQPage), ändern oder streichen. Echte Fragen aus dem Protokoll des Assistenten (ohne persönliche Daten) ergänzen. **Ersatz, falls nichts kommt:** Fragen fallen weg; bleibt ein Thema leer, entfällt sein Abschnitt | Maxi, Fragen aus dem Protokoll von Maxi oder Aleks | offen, 15.12.2026 |
| 6 | Websites `/webdesign` | 6 Stellen mit `data-platzhalter="Nr. 6, Annahme: Maxi bestätigt"` (`quelle/seiten/webdesign.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 15 und 16 in `Texte/leistungen/webdesign.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 7 | Landing Pages `/landing-pages` | 26 Stellen mit `data-platzhalter="Nr. 7, Annahme: Maxi bestätigt"` (`quelle/seiten/landing-pages.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 7 bis 15 in `landing-pages.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 8 | Onlineshops `/onlineshops` | 22 Stellen mit `data-platzhalter="Nr. 8, Annahme: Maxi bestätigt"` (`quelle/seiten/onlineshops.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 2 bis 15 in `onlineshops.md`; Baustein „Recht und Barrierefreiheit“ (11 bis 13) außerdem erst nach dem Anwaltstermin mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 9 | SEO `/seo` | 13 Stellen mit `data-platzhalter="Nr. 9, Annahme: Maxi bestätigt"` (`quelle/seiten/seo.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 2 bis 5, 7 bis 10 in `seo.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 10 | Werbeanzeigen `/werbeanzeigen` | 18 Stellen mit `data-platzhalter="Nr. 10, Annahme: Maxi bestätigt"` (`quelle/seiten/werbeanzeigen.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 3 bis 9, 11, 12, 14, 15 in `werbeanzeigen.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 11 | KI-Lösungen `/ki-loesungen` | 14 Stellen mit `data-platzhalter="Nr. 11, Annahme: Maxi bestätigt"` (`quelle/seiten/ki-loesungen.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 2 bis 8, 10 bis 12, 14 und Frage 7 in `ki-loesungen.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 12 | 3D `/3d` | 11 Stellen mit `data-platzhalter="Nr. 12, Annahme: Maxi bestätigt"` (`quelle/seiten/3d.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 7 bis 14 und Frage 8 (Isarwave als Projekt) in `3d.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 13 | Logo und Erscheinungsbild `/logo` | 17 Stellen mit `data-platzhalter="Nr. 13, Annahme: Maxi bestätigt"` (`quelle/seiten/logo.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 2, 3, 5 bis 11, 13, 14 in `logo.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 14 | Texte, Fotos, Videos `/inhalte` | 8 Stellen mit `data-platzhalter="Nr. 14, Annahme: Maxi bestätigt"` (`quelle/seiten/inhalte.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 8, 12 bis 14 in `inhalte.md`; der KI-Satz (8) außerdem erst nach dem Anwaltstermin mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 15 | Betreuung und Hosting `/betreuung` | 7 Stellen mit `data-platzhalter="Nr. 15, Annahme: Maxi bestätigt"` (`quelle/seiten/betreuung.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf Stichpunkte 5 bis 8 in `betreuung.md` mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 16 | Ablauf `/ablauf` | 3 Stellen mit `data-platzhalter="Nr. 16, Annahme: Maxi bestätigt"` (`quelle/seiten/ablauf.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf dieselben Annahmen wie Nr. 6 (webdesign.md Stichpunkt 15, „auf Handy und Rechner getestet“) und Nr. 15 (Statuskarte, betreuung.md Stichpunkte 7 und 8) mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 17 | Über uns `/about` | 1 Stelle mit `data-platzhalter="Nr. 17, Annahme: Maxi bestätigt"` (`quelle/seiten/about.html`), Liste unten | Nichts erfunden: Sätze, Listenpunkte und Oberflächen, die sich auf dieselbe Annahme wie Nr. 6 (webdesign.md Stichpunkt 15, „auf Handy und Rechner getestet“) mit „(Annahme, bitte prüfen)“ stützen | Maxis Ja oder Nein je Stichpunkt. **Ersatz, falls nichts kommt:** Die Stelle fällt weg; eine Oberfläche zeigt dann nur die bestätigten Zeilen. Fällt ein ganzer Baustein weg, sieht jemand die Seite noch einmal an | Maxi | offen, 15.12.2026 |
| 18 | Impressum `/impressum`, Datenschutz `/datenschutz` | Einstieg, Zeile „Entwurf: Die Prüfung durch den Anwalt steht aus.“ (je 1 Stelle, `#einstieg`) | Kein erfundener Inhalt: Die Rechtstexte sind Entwürfe von Claude | Prüfung durch den Anwalt (Prüfliste `Recht/Pruefliste-Anwalt.md`), danach Zeile entfernen und „Stand“ auf das Datum des Live-Gangs setzen. **Ohne Prüfung kein Live-Gang** (Gesamtplan 16) | Anwalt, Maxi | offen, 15.12.2026 |
| 19 | Impressum `/impressum` (`#anbieter`), Datenschutz `/datenschutz` (`#verantwortlich`) | Zeile „Rechtsform: wird vor dem Live-Gang ergänzt“ (2 Stellen) | Nichts erfunden: Die Rechtsform ist offen | Rechtsform von webgipfel (z. B. GbR) eintragen, an beiden Stellen gleich | Maxi und Aleks | offen, 15.12.2026 |
| 20 | Impressum `/impressum` (`#umsatzsteuer`) | Absatz Umsatzsteuer-Identifikationsnummer | Nichts erfunden: offen | USt-IdNr. oder Wirtschafts-ID eintragen, oder den Absatz streichen, wenn es keine gibt | Maxi und Aleks | offen, 15.12.2026 |
| 21 | Impressum `/impressum` (`#register`) | Absatz Registereintrag | Nichts erfunden: offen | Registergericht und Nummer eintragen, oder den Absatz streichen (z. B. bei einer GbR) | Maxi und Aleks | offen, 15.12.2026 |
| 22 | Kontakt `/kontakt` (Weg „Kostenloses Erstgespräch“, `#weg-termin`) | Zwei-Klick-Kasten `[data-zweiklick]`, Attribut `data-quelle` ist leer; dieselbe Stelle auf `/en/contact` (`quelle/seiten/en/contact.html`) | Keine Kalender-Adresse. Bis dahin zeigt der Kasten statt „Kalender laden“ den Satz mit der E-Mail-Adresse (seit Korrektur Phase 4), es wird nichts gemeldet | Calendly-Termin-Art „Kostenloses Erstgespräch, 30 Minuten“ anlegen und die Adresse (nur `https://calendly.com/…`) in `data-quelle` eintragen, in `quelle/seiten/kontakt.html` und in `quelle/seiten/en/contact.html`, dann beide Markierungen entfernen und bauen (`Aufgaben-Maxi-Konten.md`). **Bedingung für den Live-Gang** | Maxi | offen, 15.12.2026 |
| 23 | Datenschutz `/datenschutz` (`#calendly`) | Anschrift von Calendly | Nichts erfunden: Anschrift fehlt | Anschrift aus dem Vertrag bzw. den Bedingungen von Calendly, nach dem Anlegen des Kontos | Maxi | offen, 15.12.2026 |
| 24 | Datenschutz `/datenschutz` (`#hosting`, `#fristen-seite`) | Dauer der Server-Protokolle bei Vercel und der Versanddaten bei Resend (2 Stellen) | Nichts erfunden: Dauer offen | In den Konten bei Vercel und Resend nachsehen und eintragen | Maxi | offen, 15.12.2026 |
| 25 | Datenschutz `/datenschutz` (`#google-analytics`, `#fristen-seite`) | „Einzeldaten löscht Google Analytics nach zwei Monaten“ (2 Stellen) | Vorschlag: Aufbewahrung 2 Monate (Messung.md) | In Google Analytics die Aufbewahrung auf 2 Monate stellen, dann Markierung entfernen | Maxi | offen, 15.12.2026 |
| 26 | Datenschutz `/datenschutz` (`#search-console`) | Absatz zur Google Search Console | Nicht geprüft, ob die Search Console eingerichtet ist | Prüfen (Gesamtplan 18); ist sie nicht eingerichtet, Absatz streichen | Maxi | offen, 15.12.2026 |
| 27 | Datenschutz `/datenschutz` (`#anthropic`) | Satz zu Training und 30 Tagen Aufbewahrung bei Anthropic | Aus der alten Erklärung übernommen, nicht neu geprüft | Mit den aktuellen Bedingungen von Anthropic abgleichen | Maxi, Anwalt | offen, 15.12.2026 |
| 28 | Datenschutz `/datenschutz` (`#dienstleister`) | „Die Daten liegen auf Servern in Frankfurt am Main“ (Supabase) | Aus der alten Erklärung übernommen | Region des Supabase-Projekts im Konto nachsehen | Maxi | offen, 15.12.2026 |
| 29 | Datenschutz `/datenschutz` (`#dienstleister`) | Satz „Mit allen diesen Dienstleistern … Vertrag zur Auftragsverarbeitung“ | Nicht belegt, ob die Verträge abgeschlossen sind | Verträge prüfen und abschließen (`Recht/Auftragsverarbeitung.md`), dann Markierung entfernen | Maxi | offen, 15.12.2026 |
| 30 | Datenschutz `/datenschutz` (`#ueberwachung`, `#dienstleister`) und `/en/privacy` (gleiche Stellen) | Name und Anschrift des Prüfdienstes (Ausfall-Warnung): Satz „Anbieter: wird ergänzt …“ in `#ueberwachung` und Zeile „Prüfdienst (Anbieter wird ergänzt)“ in `#dienstleister` (je Sprache 2 Stellen). Seit Phase 5 (TU) neuer Grund: „Nr. 30, Name und Anschrift des Prüfdienstes: Maxi richtet ihn ein (Aufgaben-Maxi-Konten.md, F)“ | Nichts erfunden: Der Dienst ist empfohlen (UptimeRobot Free, `Ueberwachung.md`), aber noch nicht eingerichtet | Maxi richtet den Prüfdienst ein (Aufgaben-Maxi-Konten.md, F), fordert den Vertrag zur Auftragsverarbeitung an und nennt Name und Anschrift; dann in beiden Sprachen eintragen und die Markierung entfernen | Maxi | offen, Stand 16.12.2026 |
| 31 | Datenschutz `/datenschutz` (`#rueckruf`, `#fristen-kontakt`, `#fristen-seite`) und `/en/privacy` (gleiche Stellen) | Vorgeschlagene Speicherdauern: Rückruf (2 Stellen), Projekt-Anfrage, Calendly-Termine, Kundenbereich, seit Phase 5 Zählung der Fehler 30 Tage (6 Stellen je Sprache) | Vorschläge von Claude: Anfrage ohne Auftrag sechs Monate, Rückruf-Mail nach dem Rückruf und spätestens nach einem Monat, Calendly bis nach dem Termin, Kundenzugang drei Monate nach Ende | Maxi bestätigt (beantwortet auch die Frage, wie lange Mails im Postfach bleiben), Anwalt prüft | Maxi, Anwalt | offen, 15.12.2026 |

Stilproben (`quelle/seiten/stilprobe/`) haben eigene Platzhalter als Muster. Sie gehen nicht live und stehen deshalb nicht in dieser Liste. Abgleich am 15.12.2026 (Korrektur Phase 4): `node werkzeug/bauen.mjs --platzhalter` zählt seit dieser Korrektur jedes markierte Element (vorher fielen nah beieinander liegende Stellen weg) und stimmt jetzt mit `grep -c data-platzhalter` je Datei überein (Unterschiede nur durch Kommentare). Ergebnis am 16.12.2026 vor Phase 5 (nur Deutsch): 191 Markierungen, davon 6 in den Stilproben und 185 auf echten Seiten. Den heutigen Stand beider Sprachen nennt der Abschnitt „Beide Sprachen“ unten.

## Stellen je Nummer (Nr. 5 bis 17)

Die Stellen in der Reihenfolge der Seite. „Oberfläche“ heißt: eine nachgebaute Oberfläche als Ganzes, hier mit ihrer Beschreibung für Bildschirmleser.

**Nr. 5, FAQ `/faq`** (16 Fragen, jeweils Frage und Antwort markiert):
- Ablauf: Wie läuft ein Projekt ab? · Was passiert im Erstgespräch? · Wie schnell bekomme ich eine Antwort? · Was ist, wenn mir ein Entwurf nicht gefällt?
- Kosten und Bezahlung: Wie wird bezahlt? · Sind die Texte im Preis enthalten?
- Technik und Hosting: Gehört mir die Website danach? · Kann ich Inhalte später selbst ändern? · Übernimmt webgipfel auch das Hosting? · Pflegt webgipfel auch eine bestehende WordPress-Seite? (laut betreuung.md, Frage 9, wird fremde Pflege nur im Einzelfall angeboten und nicht beworben: eher streichen)
- KI: Was kann ein KI-Assistent auf meiner Website? · Kann KI Aufgaben in meinem Betrieb übernehmen? · Nutzt webgipfel selbst KI?
- Betreuung: Was gehört zur Betreuung? · Bin ich danach an webgipfel gebunden? · Betreut webgipfel auch Werbeanzeigen und Social Media?
- Ohne Markierung (von der alten Startseite übernommen, Antworten angepasst; Maxi sollte sie trotzdem lesen): Wie lange dauert es, bis meine Seite online ist? · Brauche ich eine Website oder eine Landing Page? · Arbeitet webgipfel nur für Betriebe aus München? · Was kostet eine Website bei webgipfel? · Sorgt webgipfel dafür, dass ich bei Google gefunden werde?

**Nr. 6, Websites `/webdesign`** (6 Stellen):
- und prüft sie vor dem Start auf Handy und Rechner
- Ersetzt die neue Seite eine alte, leiten die alten Adressen auf die neuen weiter.
- Alte Adressen leiten weiter
- Oberfläche „Prüfliste“ im Browserfenster (Baustein „Sauber umgesetzt“) als Ganzes, weil ihre Beschreibung für Vorleseprogramme (`aria-label`) beide Annahmen nennt (seit Korrektur Phase 6; die zwei Zeilen darin bleiben zusätzlich markiert)
- Handy und Rechner geprüft
- Alte Adressen leiten weiter

**Nr. 7, Landing Pages `/landing-pages`** (26 Stellen; seit Korrektur Phase 6 auch die drei Überschriften „Passend zur Anzeige“, „Wenige Felder bis zur Anfrage“ und „Wie viele Besucher anfragen“, weil sie dieselben Annahmen wiedergeben wie der markierte Text darunter):
- die Ihre Anzeige aufgreift
- Der Knopf dafür steht oben und wiederholt sich bis zum Seitenende.
- Ein Menü, das wegführt, gibt es nicht.
- Ein Knopf, oben und bis zum Ende wiederholt
- Impressum und Datenschutz bleiben erreichbar
- Unter Ihrer Domain, im Erscheinungsbild Ihres Betriebs
- Oberfläche: Schmale Landing Page ohne Menü: oben ein Platz für das Logo, eine Überschrift, zwei Textzeilen und der Knopf „Termin anfragen“. Derselbe Kno…
- Die Überschrift der Seite nimmt genau dieses Angebot wieder auf, und die ersten Zeilen sagen, was man bekommt. Das gilt genauso für Besucher aus einem Newsletter oder Beitrag.
- Überschrift nimmt die Anzeige auf
- Nutzen in den ersten Zeilen
- Auch für Newsletter und Beiträge
- Oberfläche: Links eine Anzeige wie in einer Suche: das Wort Anzeige und darunter die Überschrift „Ihr Angebot in einem Satz“. Rechts der Kopf der Landin…
- Das Formular fragt nur ab, was Sie für eine Antwort brauchen. Nach dem Absenden erscheint eine Bestätigung. Viele Besucher kommen vom Handy, deshalb ist die Seite dafür gebaut und lädt schnell. Stimmen und Zahlen auf der Seite stammen aus Ihrem Betrieb.
- Nur nötige Felder
- Bestätigung nach dem Absenden
- Für das Handy gebaut
- Stimmen und Zahlen aus Ihrem Betrieb
- Oberfläche: Zwei Handy-Ansichten. Links ein Formular mit den Feldern Name, E-Mail und „Worum geht es?“ und dem Knopf „Anfrage senden“. Rechts die Ansich…
- Sobald die Seite läuft, sehen Sie Besuche und Anfragen nebeneinander. Auf Wunsch verbindet webgipfel die Messung mit Ihren Anzeigen. Zwei Fassungen einer Überschrift im Vergleich sind möglich, lohnen sich aber erst mit genug Besuchern.
- Besuche und Anfragen im Blick
- Auf Wunsch mit Ihren Anzeigen verbunden
- Zwei Fassungen im Vergleich
- Oberfläche: Auswertung ohne Zahlen: drei waagrechte Balken untereinander, jeder kürzer als der vorige, beschriftet mit Besuche, Formular begonnen und An…

**Nr. 8, Onlineshops `/onlineshops`** (22 Stellen):
- und jede Bestellung kommt bei Ihnen als Nachricht an
- webgipfel richtet Kategorien, Suche und Filter nach Ihrem Sortiment aus.
- Auf der Produktseite stehen Versandkosten und Lieferzeit gleich beim Preis.
- Fotos und Varianten zu jedem Produkt
- Eigene Adresse, Titel und Beschreibung je Produkt für Google
- Texte für Startseite, Kategorien und Infoseiten
- Oberfläche: Produktseite eines Shops ohne Marke: links das Bild einer Tasse mit drei kleinen Vorschaubildern, rechts Produktname, zwei Farbvarianten, de…
- Vom Warenkorb bis zur Bestellung sind es wenige Schritte, und ein Kundenkonto ist dafür keine Pflicht. Bezahlt wird mit den Zahlungsarten, die Sie anbieten möchten. Das Konto beim Zahlungsanbieter läuft auf Ihren Namen.
- Versandarten, Versandkosten, Lieferländer und Steuersätze nach Ihren Vorgaben
- Bestätigung per E-Mail an die Kundschaft
- Nachricht an Sie bei jeder Bestellung
- Oberfläche: Kasse in einem Handy: oben drei Schritte Adresse, Versand und Bezahlung, der dritte ist aktiv. Darunter die Zahlungsarten Rechnung, Lastschr…
- webgipfel baut AGB, Widerruf, Datenschutz und Impressum ein; geschrieben werden sie von Ihrer Kanzlei oder einem darauf spezialisierten Dienst. Ab einer bestimmten Unternehmensgröße müssen Shops mit Privatkundschaft außerdem barrierefrei sein. Was das für Ihren Shop heißt, klärt webgipfel vor dem Bau mit Ihnen.
- Gesamtpreis und Versandkosten direkt vor dem Bestellknopf
- Knopf für den Widerruf
- Barrierefreiheit vor dem Bau geklärt
- Oberfläche: Letzter Schritt einer Kasse im Browser: Artikel, Versandkosten und Gesamtpreis als Balken, direkt darunter der Knopf „Zahlungspflichtig best…
- Das Team bestellt selbst zur Probe, mit jeder Zahlungsart, am Handy und am Rechner.
- Danach pflegen Sie Produkte und Preise selbst, wenn Sie das möchten, oder Sie überlassen es webgipfel.
- Probebestellungen vor dem Start
- Einweisung und kurze Anleitung für die Pflege
- Oberfläche: Liste der Probebestellungen vor dem Start: Für Rechnung, Lastschrift, Karte und Bezahldienst steht je ein Haken bei Handy und bei Rechner.

**Nr. 9, SEO `/seo`** (13 Stellen):
- webgipfel richtet Ihre Website und Ihren Google-Eintrag auf die Wörter aus, mit denen Ihre Kundschaft sucht. So tauchen Sie auf, wenn jemand Ihr Angebot braucht.
- Bevor etwas geändert wird, prüft webgipfel Ihre Seite: wie schnell sie lädt, wie sie am Handy aussieht und welche Seiten Google schon kennt. Dazu kommen die Wörter, die Ihre Kundschaft bei Google eintippt. Sie bekommen einen Plan, was zuerst drankommt und warum.
- ganze Liste: Ladezeit und Handy-Ansicht Welche Seiten Google schon kennt Suchbegriffe mit und ohne Ort Plan mit klarer Reihenfolge
- Oberfläche: Prüfbericht für ihre-domain.de mit fünf Punkten: Ladezeit, Ansicht am Handy, Titel je Seite, Seiten bei Google, Eintrag bei Google Maps. Dre…
- und jede wichtige Leistung bekommt eine eigene Seite
- Adresse und Öffnungszeiten stehen zusätzlich in einer Form, die Suchmaschinen direkt auslesen.
- Zieht Ihre Seite um, leitet jede alte Adresse auf die passende neue weiter.
- Eine Seite je Leistung
- Firmendaten für Suchmaschinen lesbar
- Alte Adressen leiten beim Umzug weiter
- webgipfel legt Ihr Google-Unternehmensprofil an oder bringt es auf Stand, mit Kategorie, Öffnungszeiten, Leistungen und Fotos. In wichtigen Verzeichnissen stehen danach Name, Adresse und Telefon gleich. Für Bewertungen bekommen Sie einen kurzen Link zum Weitergeben.
- ganze Liste: Google-Unternehmensprofil vollständig Gleiche Firmendaten in Verzeichnissen Link für Bewertungen Ort auf den passenden Seiten
- Oberfläche: Kartenausschnitt mit Straßen als feinen Linien, ohne Namen. In der Mitte ein blauer Punkt für Ihren Betrieb. Daneben das Profil „Ihr Betrieb…

**Nr. 10, Werbeanzeigen `/werbeanzeigen`** (18 Stellen):
- Zuerst geht es darum, was nach dem Klick auf Ihre Anzeige passieren soll, etwa eine Anfrage oder ein Anruf. Danach werden die Werbekonten angelegt oder Ihre bestehenden übernommen. Sie gehören Ihrem Unternehmen, und das Budget zahlen Sie direkt an die Plattform. webgipfel arbeitet darin mit einem Zugang, den Sie jederzeit wieder entziehen können.
- ganze Liste: Ein klares Ziel je Kampagne Konten auf Ihr Unternehmen Budget direkt an die Plattform Zugang jederzeit widerrufbar
- Oberfläche: Liste der Werbekonten: Google Ads, Meta (Facebook, Instagram) und TikTok. Bei jedem steht: Inhaber Ihr Unternehmen, Zugang webgipfel.
- jeder Anruf über die Website
- Gemessen wird nur mit Zustimmung der Besucher. Auf Websites anderer Anbieter klärt webgipfel vorher, ob das Cookie-Fenster dafür passt.
- Anfragen und Anrufe zählen
- Nur mit Zustimmung im Cookie-Fenster
- Dort zählen die Suchbegriffe: Passende kommen hinein, unpassende werden ausgeschlossen, Gebiet und Uhrzeiten begrenzt.
- Suchbegriffe und Ausschlüsse
- Gebiet und Uhrzeiten
- Zielgruppen nach Ort und Interessen
- Passende Landing Page auf Wunsch
- Oberfläche: Zwei Anzeigen ohne Logos der Plattformen. Links eine Suche nach „Ihre Leistung München“: Ganz oben steht eine Anzeige mit dem Wort „Anzeige“…
- Jeden Monat
- Neue Anzeigen treten gegen die alten an.
- Anzeigen gegeneinander testen
- Auswertung jeden Monat
- Ohne Mindestlaufzeit

**Nr. 11, KI-Lösungen `/ki-loesungen`** (14 Stellen):
- Von Anfang an als KI erkennbar
- Knopf zum Kontaktformular unter jeder Antwort
- Die gestellte Frage geht ins Formular mit
- Alles, was der Assistent über Ihren Betrieb sagt, steht in einem Text, den webgipfel aus Ihren Angaben schreibt. Fehlt dort etwas, sagt er das offen. Bevor ihn jemand zu sehen bekommt, beantwortet er Prüffragen, und webgipfel bessert nach.
- ganze Liste: Grundlage: Ihr Angebot und die Fragen, die bei Ihnen häufig ankommen Regeln für Preise und Zusagen, von Ihnen vorgegeben Gestellte Fragen werden gespeichert und ausgewertet Das Wissen wächst mit diesen Fragen
- Oberfläche: Zwei Blätter. Links „Wissen“ mit vier Abschnitten: Angebot, Ablauf, Häufige Fragen und „Dazu sagt der Assistent nichts“. Rechts „Prüffragen“…
- Gesendet wird erst mit Ihrem Ja.
- Terminwünsche gesammelt, Vorschlag vorbereitet
- Läuft mit Kontaktformular, Postfach und Kalender
- Oberfläche: Posteingang mit drei Anfragen über das Kontaktformular, jede mit einem Etikett: Angebot, Termin, Frage. Die erste ist aufgeklappt und zeigt …
- Ihre wiederkehrenden Aufgaben als Liste
- Zu jeder ein Ja oder ein Nein, mit Begründung
- Empfehlung für den ersten Schritt
- Oberfläche: Ergebnis einer Beratung als Liste: Wiederkehrende Fragen beantworten mit Haken, Anfragen vorsortieren mit Haken, Persönliches Gespräch mit K…

**Nr. 12, 3D `/3d`** (11 Stellen):
- aus demselben Modell
- Standbild zuerst, die Szene lädt danach
- Ruhigere Fassung am Handy und bei „Bewegung reduzieren“
- Texte bleiben normaler Seitentext, lesbar für Google und Vorleseprogramme
- Gebaut nach Konstruktionsdaten, Zeichnungen oder Fotos mit Maßen
- Erst die Form, dann Material und Licht
- Das Modell dient auch Ihrer Werbung
- Die fertigen 3D-Dateien bekommen Sie
- Quer-, Hoch- und Quadratformat
- Oberfläche: Anzeige im Hochformat auf einem Handy: oben der Absender als Balken und das Wort „Anzeige“, darunter füllend das 3D-Bild einer Tischleuchte …
- Projekt-Karte(n) im Block (Textdatei: Annahme)

**Nr. 13, Logo und Erscheinungsbild `/logo`** (17 Stellen):
- Vor dem ersten Entwurf fragt webgipfel deshalb, wo Ihres überall gebraucht wird.
- Aus mehreren Entwürfen in unterschiedlichen Richtungen wählen Sie einen, und webgipfel arbeitet ihn aus.
- Fassungen für hellen und dunklen Grund
- Einfarbige Fassung, etwa für Stempel oder Stick
- Kleines Zeichen für Profilbild und Browser
- Vorhandenes Logo auf Wunsch aufgefrischt
- Oberfläche: Ein Logo in vier Fassungen, als Platzhalter „Ihr Name“ mit einem Kreis als Zeichen: auf hellem Grund, auf dunklem Grund, einfarbig in Schwar…
- Zum Logo gehören wenige Farben und höchstens zwei Schriften. webgipfel legt die Farben mit genauen Werten fest, für Bildschirm und Druck, und prüft bei jeder, ob Text darauf lesbar bleibt. Die Schriften dürfen Sie auf der Website und im Druck verwenden.
- ganze Liste: Farbwerte für Bildschirm und Druck Lesbarkeit auf jeder Farbe geprüft Höchstens zwei Schriften Schriften für Website und Druck
- Oberfläche: Farben und Schriften von webgipfel als Beispiel. Links vier Farbfelder mit Name und Farbwert: Grau F4F3F0, Hellweiß FAFAF8, Alpenblau 2F5B95…
- Sie bekommen dafür einen kurzen Leitfaden und alle Dateien.
- Nutzen dürfen Sie alles überall, auch weiterbearbeiten lassen.
- Eine Marke meldet webgipfel nicht an; die Markenprüfung ist Sache einer Kanzlei.
- ganze Liste: Leitfaden mit Abständen, Mindestgröße und Farbwerten Dateien zum Vergrößern ohne Verlust (SVG, PDF) Bilddateien für den Bildschirm (PNG)
- Auf Wunsch gibt es gleich Visitenkarte, E-Mail-Signatur, Angebotsvorlage und Profilbilder dazu.
- ganze Liste: Visitenkarte E-Mail-Signatur Vorlage für Angebote Profilbilder
- Oberfläche: Drei Anwendungen im Erscheinungsbild von webgipfel: eine dunkle Visitenkarte mit der Wortmarke und der Zeile „Vorname Nachname“, eine E-Mail…

**Nr. 14, Texte, Fotos, Videos `/inhalte`** (8 Stellen):
- KI für die Rohfassung, jeder Text vom Team geprüft
- webgipfel schreibt auch diese Texte.
- Beschriftung von Knöpfen und Formularen
- Fehlermeldungen und Hinweise
- Bildbeschreibungen für Vorleseprogramme
- Oberfläche: Links ein nachgebautes Suchergebnis ohne Logo einer Suchmaschine: Adresse, der Titel „Ihre Leistung in Ihrer Stadt | Ihr Betrieb“ und zwei Z…
- die Motive stimmt webgipfel vorher mit Ihnen ab
- Mit KI wird nur gearbeitet, wo sie zum gewünschten Stil passt.

**Nr. 15, Betreuung und Hosting `/betreuung`** (7 Stellen):
- Fällt die Seite aus, kommt automatisch eine Meldung.
- Meldung bei Ausfall
- Kontaktformular getestet
- Oberfläche: Statuskarte für ihre-domain.de: Erreichbar, Verbindung verschlüsselt, Domain auf Ihren Namen, Kontaktformular, jeweils mit gefülltem Punkt. …
- spielt Aktualisierungen ein,
- , getrennt von der Seite
- Bekannte Sicherheitslücken geschlossen

**Nr. 16, Ablauf `/ablauf`** (3 Stellen):
- und testet sie auf Handy und Rechner
- Getestet wird auf Handy und Rechner.
- Oberfläche: Statuskarte für ihre-domain.de: Erreichbar, Verbindung verschlüsselt, Domain auf Ihren Namen, Kontaktformular, jeweils mit gefülltem Punkt. …

**Nr. 17, Über uns `/about`** (1 Stelle):
- und auf Handy und Rechner getestet

## Stellen je Nummer (Nr. 18 bis 31, Phase 4)

Die Gründe im Code beginnen mit „Nr. X, “. Rechtstexte: `quelle/seiten/impressum.html`, `quelle/seiten/datenschutz.html`; Kontakt: `quelle/seiten/kontakt.html`.

- **Nr. 18** (2): `/impressum` und `/datenschutz`, Einstieg, Entwurf-Zeile
- **Nr. 19** (2): `/impressum` `#anbieter`, `/datenschutz` `#verantwortlich`, Rechtsform
- **Nr. 20** (1): `/impressum` `#umsatzsteuer`
- **Nr. 21** (1): `/impressum` `#register`
- **Nr. 22** (1): `/kontakt` `#weg-termin`, Zwei-Klick ohne Calendly-Adresse
- **Nr. 23** (1): `/datenschutz` `#calendly`, Anschrift
- **Nr. 24** (2): `/datenschutz` `#hosting` (Vercel-Protokolle), `#fristen-seite` (Vercel und Resend)
- **Nr. 25** (2): `/datenschutz` `#google-analytics` und `#fristen-seite`, 2 Monate
- **Nr. 26** (1): `/datenschutz` `#search-console`
- **Nr. 27** (1): `/datenschutz` `#anthropic`, Training und 30 Tage
- **Nr. 28** (1): `/datenschutz` `#dienstleister`, Supabase-Region
- **Nr. 29** (1): `/datenschutz` `#dienstleister`, Verträge zur Auftragsverarbeitung
- **Nr. 30** (2): `/datenschutz` `#ueberwachung` (Satz „Anbieter: wird ergänzt …“) und `#dienstleister` (Zeile „Prüfdienst (Anbieter wird ergänzt)“), seit Phase 5
- **Nr. 31** (6): `/datenschutz` `#rueckruf` (Satz „Die E-Mail löscht webgipfel danach.“, seit Korrektur Phase 4 markiert), `#fristen-kontakt` (Projekt-Anfrage, Rückruf-Bitte, Termine über Calendly, Kundenbereich), `#fristen-seite` (Zählung der Fehler, 30 Tage, seit Phase 5)

Kein Platzhalter auf `/kontakt/danke`, `/assistent`, `/en/assistant`, `/ihr-projekt` und `/404`. Die Wissensdatei des Assistenten (`api/_wissen.md`) enthält keine Annahme-Stellen (seit Korrektur Phase 4 auf unmarkierte Aussagen gekürzt); nach jeder Bestätigung einer Nummer 6 bis 17 kann der Satz dort wieder dazu.

## Beide Sprachen (seit Phase 5, Stand 16.12.2026)

Jede markierte Stelle steht auch in der englischen Fassung, an derselben Stelle und mit demselben deutschen Grund („Nr. X, …“). Nur der markierte Text ist übersetzt. Die englischen Quellen liegen unter `quelle/seiten/en/` (Paare: `/` und `/en/`, `/leistungen` und `/en/services`, `/webdesign` und `/en/web-design` usw., Liste in `Englisch-Glossar.md` Abschnitt 4). Die Ausgangslage der Fallstudie (Nr. 2) steht im gemeinsamen Teil `quelle/teile/projekte/fallstudie.html` mit beiden Sprachen in `daten.json` und wortgleich in beiden Fallstudien-Seiten (`#ausgangslage`).

**Beim Bestätigen oder Ersetzen einer Nummer:** den Text in beiden Sprachen ändern und die Markierung in beiden Sprachen entfernen (deutsche und englische Quelle, bei Nr. 2 auch `daten.json`), danach `node werkzeug/bauen.mjs` und `--platzhalter`. Bei Nr. 5 erscheint eine bestätigte Frage dann in beiden Sprachen in den FAQ-Strukturdaten.

**Abgleich am 16.12.2026 (Korrektur Phase 6):** `node werkzeug/bauen.mjs --platzhalter` meldet 387 Stellen in den Quellen: 380 in den Quellen der 47 ausgelieferten Seiten (je 190 deutsch und englisch, Nr. 1 bis 31), 1 in der Vorlage `quelle/teile/projekte/fallstudie.html` (Nr. 2) und 6 Muster ohne Nummer in `quelle/seiten/stilprobe/` (nicht ausgeliefert). Je Nummer gleich viele Stellen in beiden Sprachen; geändert gegenüber Phase 5: Nr. 6 jetzt 6/6 (dazu die Oberfläche „Prüfliste“ auf `/webdesign` und `/en/web-design` als Ganzes), Nr. 7 jetzt 26/26 (drei Überschriften auf `/landing-pages` und `/en/landing-pages`). Keine neue Nummer, keine Markierung entfernt. Auf den gebauten Seiten sind es 386 Markierungen (je 193), weil der Teil Fallstudie mit Nr. 2 auf drei Seiten je Sprache steht (`/`, `/projekte`, `/seo`); die Fallstudie selbst hat Nr. 2 direkt in ihrer Quelle. Die Nachkorrektur von Phase 6 hat daran nichts geändert (gleiche Zählung am Abend des 16.12.2026).

**Abgleich am 16.12.2026 (Korrektur Phase 5, überholt):** `node werkzeug/bauen.mjs --platzhalter` meldet 379 Stellen, alle mit Nr. 1 bis 31; je Nummer gleich viele Stellen in beiden Sprachen (Deutsch/Englisch): 1: 1/1 · 2: 1/1 (dazu 1 im gemeinsamen Teil) · 3: 1/1 · 4: 1/1 · 5: 16/16 · 6: 5/5 · 7: 23/23 · 8: 22/22 · 9: 13/13 · 10: 18/18 · 11: 14/14 · 12: 11/11 · 13: 17/17 · 14: 8/8 · 15: 7/7 · 16: 3/3 · 17: 1/1 · 18: 2/2 · 19: 2/2 · 20: 1/1 · 21: 1/1 · 22: 1/1 · 23: 1/1 · 24: 2/2 · 25: 2/2 · 26: 1/1 · 27: 1/1 · 28: 1/1 · 29: 1/1 · 30: 2/2 · 31: 6/6. Keine Abweichung. In Phase 5 ist keine neue Nummer dazugekommen (neue Nummern ab Nr. 32).

## Kein Platzhalter

- Die Porträts der Gründer (heute `assets/bild/foto/ueber-uns-portrait-*`, umgewandelt aus `maximilian-portrait-900.webp` und `alexander-portrait-900.webp`) sind KI-erzeugt, dürfen aber laut Maxis Entscheidung vom 14.12.2026 übergangsweise live gehen, bis neue Fotos da sind.
