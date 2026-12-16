# Englisch-Glossar für webgipfel.com

Stand 16.12.2026 (Phase 5, Agent E0; Endstand nach der Korrektur von Phase 5 mit allen nachgetragenen Begriffen, Abschnitt 2.9). Verbindlich für jeden englischen Text der neuen Website: Seiten, gemeinsame Teile, Skripte, Mails, Wissensdatei des Assistenten. Bei Widerspruch gilt `Gesamtplan.md` (Abschnitte 5, 7, 8, 12, 16). Fehlt ein Begriff, im Sinn dieses Glossars entscheiden und im Bericht unter „offen“ nennen, damit er hier nachgetragen wird. Ändern darf diese Datei nur, wem sie ausdrücklich zugewiesen ist.

## 1. Sprachvariante: britisches Englisch

**Entscheidung:** britisches Englisch (en-GB) in Schreibung, Wortwahl, Datum und Uhrzeit; `og:locale` ist `en_GB`.

**Gründe:**
- Der „Satz für überall“ im Gesamtplan (Abschnitt 12) ist schon britisch geschrieben: „Web agency from Munich: websites that bring in **enquiries**, with SEO, AI and 3D.“
- Die englische Seite richtet sich an internationale Firmen in München und an englischsprachige Besucher (12-SEO.md). In Europa ist britisches Englisch die übliche Geschäftssprache, auch bei Firmen, deren Mitarbeitende aus vielen Ländern kommen.
- Der Kundenbereich formatiert Datumsangaben schon mit `en-GB` (assets/js/seiten/ihr-projekt.js).
- `texte.json` hatte vorher `en_US`; das ist jetzt `en_GB`.

**Wichtig für Technik:** `<html lang>` und `hreflang` bleiben genau `en` (nie `en-GB`, nie `en-US`). `assets/js/site.js` und die Seitenskripte prüfen `lang === 'en'`; mit `en-GB` fielen Formular, Assistent, Kundenbereich und Cookie-Fenster auf Deutsch zurück. Nur `og:locale` trägt die Variante (`en_GB`, Gegenstück `de_DE`).

## 2. Feste Begriffe (Deutsch → Englisch)

Für jeden Begriff genau eine Übersetzung. „nicht:“ nennt naheliegende, aber falsche oder ungewollte Fassungen.

### 2.1 Knöpfe, Sicherheiten, Absender

| Deutsch | Englisch | nicht |
|---|---|---|
| Projekt anfragen (Hauptknopf, auch Absende-Knopf der Anfrage, Handy-Knopf, Menü-Knopf) | **Start a project** | Request a project, Enquire now, Contact us, Get a quote |
| Kostenloses Erstgespräch (zweiter Knopf) | **Free initial consultation** | Free initial call, Free consultation call, Free intro call |
| Sicherheiten-Zeile „Korrekturen bis zufrieden · Code, Zugänge und Domain gehören Ihnen“ | **Revisions until you’re satisfied · Code, logins and domain belong to you** | Unlimited revisions, guaranteed |
| Um Rückruf bitten (Knopf) | **Request a callback** | Call me back |
| Kalender laden (Zwei-Klick) | **Load calendar** | Open calendar |
| webgipfel (Absender) | **webgipfel**, dritte Person Einzahl („webgipfel builds …“), immer klein, auch am Satzanfang | we, our, us, Webgipfel, WebGipfel |
| das Team | the team | our team |
| Sie / Ihr | you / your | – |

### 2.2 Menü, Pfad, Fuß

| Deutsch | Englisch | nicht |
|---|---|---|
| Leistungen · Projekte · Über uns · Ablauf · KI-Assistent · Ihr Projekt · FAQ · English | **Services · Projects · About · Process · AI assistant · Your project · FAQ · Deutsch** (Gesamtplan 8) | About us, How we work, Client login |
| Menü / Schließen | Menu / Close | – |
| Zum Inhalt (Sprunglink) | Skip to content | – |
| Startseite (im Pfad und im Text) | Home (Pfad), home page (Text) | homepage, start page |
| Hauptmenü | Main menu | – |
| Pfad (Name der Pfad-Anzeige für Bildschirmleser) | Breadcrumb | – |
| Kontakt (Fuß-Spalte, Seite) | Contact | – |
| Rechtliches | Legal | – |
| Impressum | **Legal notice** | Imprint, Imprint notice |
| Datenschutz (Fuß, Menü) | **Privacy** | Data protection |
| Datenschutzerklärung | **privacy policy** (Seitentitel „Privacy policy“) | data protection declaration, privacy statement |
| Cookie-Einstellungen | Cookie settings | – |
| © webgipfel, München | © webgipfel, Munich | – |
| Satz für überall | **Web agency from Munich: websites that bring in enquiries, with SEO, AI and 3D.** | – |

### 2.3 Leistungen und Bereiche

| Bereich (Deutsch) | Bereich (Englisch) | Leistung (Deutsch) | Leistung (Englisch) | Adresse |
|---|---|---|---|---|
| Web | **Web** | Websites | **Websites** | `/en/web-design` |
| Web | Web | Landing Pages | **Landing pages** | `/en/landing-pages` |
| Web | Web | Onlineshops | **Online shops** | `/en/online-shops` |
| Sichtbarkeit | **Visibility** | SEO | **SEO** | `/en/seo` |
| Sichtbarkeit | Visibility | Werbeanzeigen | **Advertising** | `/en/advertising` |
| KI und 3D | **AI and 3D** | KI-Lösungen | **AI solutions** | `/en/ai-solutions` |
| KI und 3D | AI and 3D | 3D | **3D** | `/en/3d` |
| Marke und Inhalte | **Brand and content** | Logo und Erscheinungsbild | **Logo and visual identity** | `/en/logo` |
| Marke und Inhalte | Brand and content | Texte, Fotos, Videos | **Copy, photos, videos** | `/en/content` |
| Betreuung | **Care** | Betreuung und Hosting | **Care and hosting** | `/en/care` |

Nicht: Webdesign als Leistungsname (der Name ist „Websites“; „web design“ nur als Suchbegriff und im Fließtext), Online stores, E-commerce (als Name), Ads (als Name), Corporate design, CI, Texts, Maintenance packages. Die Namen stehen in `website/quelle/teile/texte.json` („leistungen“) und kommen von dort in Fuß und Strukturdaten.

Weitere Wörter rund um die Leistungen:

| Deutsch | Englisch | nicht |
|---|---|---|
| Leistung (allgemein) | service | performance, offering |
| Angebot (Preisangebot nach dem Erstgespräch) | **quote** | offer, proposal |
| Angebot (was ein Betrieb verkauft: „wenn jemand nach Ihrem Angebot sucht“) | what you offer, your offer | your quote |
| Angebot (das Angebot von webgipfel insgesamt) | services | portfolio, product range |
| Webagentur | web agency (auf `/en/` im Titel und in der Leistungszeile: web design agency, Suchbegriff) | digital agency, creative agency |
| Website / Seite (die ganze Website) | website, site | web page (für die ganze Website), homepage |
| Seite (eine einzelne Seite) | page | – |
| Handy / Rechner | phone / desktop | mobile (als Hauptwort allein), cell phone, computer (für Rechner-Ansicht) |
| Anzeige, Werbeanzeige | ad | advert, commercial |
| Werbeanzeigen (Leistung) | Advertising | – |
| KI | AI | KI, A.I. |
| KI-Assistent | AI assistant (Menü und Seite), im Satz „the AI assistant“ | chatbot (nur als Suchbegriff auf `/en/ai-solutions`), bot |
| KI-Chatbot (Suchbegriff) | AI chatbot | – |
| Automatisierungen | automation (unzählbar) | automations |
| KI-Beratung | AI consulting | AI advisory |
| Erscheinungsbild | visual identity | corporate identity, CI, branding |
| Texte (als Leistung, Website-Texte) | copy (Website-Texte: website copy) | texts, content writing |
| Betreuung (laufend) | website care, care and hosting; „Care“ allein nur als Bereichsname | care (allein im Fließtext, klingt nach Pflege), support packages, maintenance plan |
| Hosting | hosting | – |
| ohne Mindestlaufzeit | with no minimum term | no lock-in, cancel anytime |
| monatlich | monthly | – |
| eigener Code, selbst programmiert | custom code, coded in-house | hand-crafted, bespoke |
| programmieren | code, build | program (Verb), develop (nur in „Development“) |
| Ladezeit | loading time, loads in …; „Kurze/Schnelle Ladezeit“ = Short loading time | page speed (nur Name „PageSpeed Insights“), fast loading time |

### 2.4 Ablauf

| Deutsch | Englisch |
|---|---|
| Ablauf (Seite, Menü, Abschnitt) | Process |
| 1 Erstgespräch und Analyse | **Initial consultation and analysis** |
| 2 Konzept und Design | **Concept and design** |
| 3 Entwicklung | **Development** |
| 4 Launch | **Launch** |
| online gehen | go live |
| Zwischenstand | progress („follow progress under “Your project”“) |
| Korrekturen | revisions (nicht: corrections, changes) |
| Rückmeldung | feedback |
| Zugänge | logins (nicht: accesses, access data) |

### 2.5 Anfrage, Termin, Kundenbereich, Projekte

| Deutsch | Englisch | nicht |
|---|---|---|
| Anfrage | **enquiry** (Mehrzahl enquiries), anfragen: enquire | inquiry, lead, request (als Hauptwort für die Anfrage) |
| Projekt-Anfrage | project enquiry | – |
| Erstgespräch | **initial consultation** (im Satz kleingeschrieben) | first call, discovery call, intro call |
| 30 Minuten, kostenlos | 30 minutes, free of charge („a free 30-minute initial consultation“) | for free, at no cost to you |
| per Video, Telefon oder persönlich in München | by video, by phone or in person in Munich | – |
| Termin | appointment | slot (im Fließtext), meeting |
| Rückruf / um Rückruf bitten | callback / request a callback | call-back, recall |
| Kundenbereich | **client area** | customer portal, login area |
| „Ihr Projekt“ (Kundenbereich, Menü, Fuß) | **Your project** | My project, Client login |
| Projektstand | **project status** | progress report |
| Vorschau (der Kundenseite) | preview | staging, demo |
| Zugang (im Kundenbereich: Benutzername und Passwort eines Kunden) | **account** („your account is locked for 15 minutes“) | access (als Hauptwort für den Zugang) |
| Zugangsdaten | login details | access data |
| anmelden / abmelden | log in / log out (Knöpfe: Log in / Log out) | sign in, login (als Verb) |
| Benutzername / Passwort | username / password | – |
| Kunde (von webgipfel; nur MAT) | client | customer |
| Kundenprojekt | client project | customer project |
| Kundschaft (eines Betriebs) | customers | clients (für die Kundschaft eines Betriebs) |
| Betrieb | business | company (nur für „Unternehmen“), firm |
| Unternehmen (Formularfeld) | Company | Business, Organisation |
| Gründer | founders | owners, CEOs |
| Projekt / Projekte | project / projects | work, cases |
| Designreferenz | **design reference** (nie „client“, „customer“, „commissioned“, „built for“, „for [Name]“) | case, client work, portfolio project |
| Fallstudie | **case study** | success story |
| Ausgangslage | starting point | situation, challenge |
| Kundenstimme | client testimonial | review, quote |
| Beleg / Belege (Abschnitt Startseite) | proof (Abschnitt: „Proof“) | evidence, social proof |
| seit 2024 | since 2024 | – |
| München (Fließtext) | **Munich** (nur in der Anschrift „80538 München“) | Muenchen, München im Fließtext |
| Germering, Haidhausen, Seitzstraße | bleiben deutsch (Ortsnamen, Anschrift) | – |

### 2.6 Formulare (Beschriftungen und Fehlermeldungen)

Feldnamen, `name`-Attribute und `id` bleiben deutsch (Skripte hängen daran); übersetzt werden nur sichtbare Texte.

| Deutsch | Englisch |
|---|---|
| Schritt 1 von 4 | Step 1 of 4 |
| Weiter / Zurück | Next / Back |
| Absenden (Schrittname) | Send |
| Ändern: … | Edit: … |
| Leistungen / Beschreibung / Kontakt (Schrittnamen) | Services / Description / Contact |
| Worum geht es? | What is it about? |
| Mehrere möglich. | You can choose more than one. |
| Noch unsicher | Not sure yet |
| Ihr Vorhaben | **Your plans** (nicht „Your project“, das ist der Kundenbereich) |
| Name Ihres Vorhabens (Feld Unternehmen) | the name of your venture („Please enter your company or venture.“) |
| mit Vorwahl | with the dialling code |
| … ist angekommen (Anfrage, Rückruf-Bitte) | … has been received |
| Was haben Sie vor? | What do you have in mind? |
| Name / Unternehmen / E-Mail | Name / Company / Email |
| Telefonnummer | Phone number |
| freiwillig | optional |
| Pflichtfeld | required |
| Keine gewählt | None selected |
| Datenschutz-Häkchen „Ich bin einverstanden, dass webgipfel meine Angaben … speichert.“ | „I agree that webgipfel may store my details to handle my enquiry.“ (sinngemäß je Formular) |
| (öffnet in neuem Tab) | (opens in a new tab) |
| Bitte füllen Sie dieses Feld aus. | Please fill in this field. |
| Bitte geben Sie Ihren Namen an. | Please enter your name. |
| Bitte geben Sie Ihre E-Mail-Adresse an. | Please enter your email address. |
| Bitte prüfen Sie die E-Mail-Adresse, etwa name@firma.de. | Please check the email address, for example name@company.com. |
| Bitte kürzen Sie den Text auf höchstens {max} Zeichen. | Please shorten the text to no more than {max} characters. |
| Bitte setzen Sie das Häkchen. | Please tick the box. |
| Das hat nicht geklappt. | That did not work. |
| Bitte versuchen Sie es später noch einmal. | Please try again later. |
| Anfrage wird gesendet | Sending your enquiry |
| Danke für Ihre Anfrage | Thank you for your enquiry |
| Antwort innerhalb von 24 Stunden | Reply within 24 hours |
| kostenlos und unverbindlich | free of charge and without obligation |
| Sie schreiben direkt an Maximilian und Aleksandar. | You are writing directly to Maximilian and Aleksandar. |
| Das Formular braucht JavaScript. | The form needs JavaScript. |
| Webseite (Honigtopf-Feld) | Website |

Platzhalter in Feldern (`placeholder`) als Beispiel, nie als Ersatz für die Beschriftung: „Zum Beispiel: werktags ab 17 Uhr“ → „For example: weekdays after 5 pm“.

### 2.7 Cookie-Fenster

| Deutsch | Englisch |
|---|---|
| Cookies und Statistik | Cookies and statistics |
| Ablehnen / Zustimmen | **Decline / Accept** (beide gleich gewichtet) |
| Einzelheiten | Details |
| Zustimmung / zugestimmt / abgelehnt | consent / accepted / declined |
| Ihre Wahl | your choice |
| Gespeichert. Google Analytics ist an. | Saved. Google Analytics is on. |
| Gezählt wird in Summen | Counted in aggregate (nicht: only totals, anonymously) |

### 2.8 Rechtstexte (Impressum, Datenschutzerklärung)

Begriffe aus der englischen Fassung der DSGVO. Deutsche Gesetzesnamen stehen beim ersten Vorkommen ausgeschrieben in `<span lang="de">…</span>`, danach reicht die Abkürzung (die Abkürzung selbst braucht kein `lang`).

| Deutsch | Englisch |
|---|---|
| Impressum (Seite) | Legal notice |
| Angaben nach § 5 Digitale-Dienste-Gesetz | Information under Section 5 of the German Digital Services Act (<span lang="de">Digitale-Dienste-Gesetz</span>, DDG) |
| Anbieter | Provider |
| Rechtsform | legal form |
| Umsatzsteuer-Identifikationsnummer | VAT identification number |
| Register, Registereintrag | register entry |
| Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV | Responsible for the content under Section 18(2) of the German Interstate Media Treaty (<span lang="de">Medienstaatsvertrag</span>, MStV) |
| Verbraucherstreitbeilegung / Verbraucherschlichtungsstelle | consumer dispute resolution / consumer arbitration board |
| Haftung für Inhalte / für Links | liability for content / for links |
| Urheberrecht | copyright |
| Datenschutzerklärung | privacy policy |
| DSGVO | GDPR |
| BDSG | German Federal Data Protection Act (<span lang="de">Bundesdatenschutzgesetz</span>, BDSG) |
| TDDDG | German Telecommunications Digital Services Data Protection Act (<span lang="de">Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz</span>, TDDDG) |
| Art. 6 Abs. 1 lit. a DSGVO | Art. 6(1)(a) GDPR |
| § 25 Abs. 1 TDDDG | Section 25(1) TDDDG (in Skripttexten ohne `span`: § 25(1) TDDDG) |
| Verantwortlicher | controller |
| Auftragsverarbeitung / Auftragsverarbeiter | processing on behalf of the controller / processor |
| Vertrag zur Auftragsverarbeitung | data processing agreement |
| Einwilligung | consent |
| Widerruf / widerrufen | withdrawal of consent / withdraw (your consent) |
| Widerspruch / Widerspruchsrecht | objection / right to object |
| berechtigtes Interesse | legitimate interest |
| Rechtsgrundlage | legal basis |
| Vertragsanbahnung, vorvertragliche Maßnahmen | steps prior to entering into a contract |
| Speicherdauer | retention period |
| Server-Protokolle | server logs |
| Empfänger | recipients |
| Dienstleister | service providers |
| Drittland / Übermittlung in Drittländer | third country / transfers to third countries |
| Angemessenheitsbeschluss | adequacy decision |
| Standardvertragsklauseln | standard contractual clauses |
| EU-US Data Privacy Framework | EU-US Data Privacy Framework |
| Auskunft / Berichtigung / Löschung / Einschränkung der Verarbeitung / Datenübertragbarkeit | access / rectification / erasure / restriction of processing / data portability |
| Aufsichtsbehörde / Beschwerde | supervisory authority / complaint |
| Bayerisches Landesamt für Datenschutzaufsicht (BayLDA) | Bavarian Data Protection Authority (<span lang="de">Bayerisches Landesamt für Datenschutzaufsicht</span>, BayLDA) |
| automatisierte Entscheidung | automated decision-making |
| Ausfall-Warnung und Fehler-Meldungen | downtime alerts and error reports |
| Entwurf-Zeile (Platzhalter Nr. 18) „Entwurf: Die Prüfung durch den Anwalt steht aus.“ | **Draft: review by a lawyer is pending.** (Markierung und deutscher Grund bleiben gleich) |
| Hinweis, dass die deutsche Fassung gilt (Gesamtplan 16) | **This is a translation for your convenience. Only the German version is legally binding.** (mit Link „German version“ auf `{{seite:impressum}}`-Gegenstück bzw. die deutsche Datenschutzerklärung) |
| Stand: 15. Dezember 2026 | Last updated: 15 December 2026 |

### 2.9 Nachgetragen in der Korrektur von Phase 5 (verbindlich)

Diese Begriffe haben die Bau-Agenten T1 bis T4 gewählt und die Prüfer abgeglichen. Wo zwei Fassungen auf den Seiten standen, gilt die hier genannte; die Seiten, Skripte, Serverfunktionen, Mails, `api/_wissen.md` und `llms.txt` sind darauf angeglichen.

| Deutsch | Englisch | nicht |
|---|---|---|
| Passt dazu (Verweis-Baustein) / Verwandte Leistungen (aria-label) | See also / Related services | – |
| Passende Projekte / Passendes Projekt | Related projects / Related project | – |
| Alle Projekte ansehen | View all projects | – |
| KI-Assistent fragen | Ask the AI assistant | – |
| So läuft ein Projekt ab (Link) | **How a project works** | How a project runs |
| Noch Fragen zu …? | Any questions about …? | – |
| sofort („antwortet sofort“) | **straight away** | right away |
| innerhalb einer Woche | **within a week** | within one week |
| Das Angebot kommt innerhalb einer Woche (danach / nach dem Gespräch) | The quote follows within a week of the consultation. | The quote follows within a week. (ohne Bezugspunkt) |
| Klären (im Erstgespräch) | work out | clarify |
| Leiste: Einstieg, Anfrage, Termin, Zugang, Überblick, Besuch, Speicherdauer | Intro, Enquiry, Appointment, Access, Overview, Visit, Retention | – |
| Auswertung (Abschnitt, Leiste, Ablaufschritt) | Reporting | Evaluation, Reports |
| Auswertung (das Dokument) | report („A report on how your site is used“) | analysis |
| Prüfung (bei SEO) | audit | check |
| Messung (Websites, Landing Pages) / bei Werbeanzeigen | analytics / tracking | – |
| Stundenkontingent, Kontingent an Stunden | a fixed number of hours | a set number of hours |
| Seitenplan / Stilblatt / Fassung | site map / style guide / version | style sheet |
| Werbekonto / Kampagne / Zielgruppe | ad account / campaign / audience | – |
| Etikett „Anzeige“ in nachgebauten Oberflächen | Sponsored | Ad |
| Termin anfragen (Knopf in Oberflächen) | Request an appointment | Book an appointment |
| Warenkorb / Kasse / Sortiment | basket / checkout / range | cart |
| Zahlungspflichtig bestellen / Vertrag widerrufen / AGB, Widerruf | Order with obligation to pay / Withdraw from contract / terms and conditions, withdrawal policy | – |
| Google-Unternehmensprofil / Eintrag / fester Platz | Google Business Profile / listing / fixed ranking | – |
| alte Adressen | old URLs | old addresses |
| München und Umland | Greater Munich (kurze Zeilen); im Satz „Munich and the surrounding area“ | – |
| kleine Texte (Titel, Beschreibung, Knöpfe, Formulare) | small copy (Überschrift „The small pieces of copy too“) | short texts, microcopy |
| Prüffragen / Antwortentwurf / Posteingang | test questions / draft reply / inbox | – |
| Leitfaden (Erscheinungsbild) / Markenprüfung / Firmenschild / Firmenwagen | guide / trademark search / company sign / company vehicle | company van |
| Sicherungen / früheren Stand zurückholen / Ausfall-Meldung | backups / restore an earlier version / alert | – |
| bekannte Sicherheitslücken schließen | fix known security vulnerabilities | close security gaps |
| Häufige Fragen (in Oberflächen) | Common questions | Frequent questions |
| Bewegung reduzieren (Systemeinstellung) | Reduce motion | – |
| Beispiel-Domain / Vorname Nachname (Muster) | your-domain.com / Firstname Lastname | ihre-domain.de |
| Grau, Hellweiß, Alpenblau, Dunkelblau (Farbnamen) | Grey, Off-white, Alpine blue, Dark blue | – |
| Sorgfalt / Nahbar / Haltung | Thoroughness / Approachable / Values | Care (ist der Bereichsname) |
| Alles aus einer Hand | Everything from one team | All from a single source |
| Umfang / Abnahme / Anzahlung / Unterseiten | scope / sign-off / deposit / subpages | – |
| Elektrofachbetrieb / Gewerk / Verkaufsorte / Ratgeber | electrical contractor / trade / points of sale / guide section | – |
| Referenzen (Seite auf der MAT-Website mit Fotos ausgeführter Arbeiten) | Past work | References |
| Rückfragen | follow-up questions | – |
| Startups | start-ups | – |
| zum Drehen (3D) | to rotate, you can rotate, for visitors to rotate | ready to rotate |
| Cookie-Fenster / Herkunfts-Kennung / Einzeldaten (Google Analytics) / Google Signale | cookie banner / source tag / event-level data / Google Signals | – |
| Prüfdienst | monitoring service | – |
| Rückruf (Name des Wegs) | Callback | – |
| Stand vom / Projektstand (Etikett) | Status as of / Project status | – |
| Rechtliche Hinweise (Impressum) | Legal information | Legal notice (ist der Seitenname) |
| HGB / AO | German Commercial Code (<span lang="de">Handelsgesetzbuch</span>, HGB) / German Fiscal Code (<span lang="de">Abgabenordnung</span>, AO) | – |
| Art. 4 Nr. 7 DSGVO / § 25 Abs. 2 Nr. 2 TDDDG | Art. 4(7) GDPR / Section 25(2) no. 2 TDDDG | – |
| Referenzseiten (in der Datenschutzerklärung, `/referenzen/`, auch die MAT-Kopie) | project pages | design reference pages (MAT ist keine Designreferenz) |
| formlose E-Mail | a simple email | an informal email |
| wenn es für einen Auftrag nötig ist | if it is necessary to carry out a contract | for an assignment |
| Das Wichtigste in Kürze | The main points in brief | Key points |
| Lieber per E-Mail: | Prefer email: | – |
| Groß- und Kleinschreibung beachten (Passwort) | the password is case-sensitive | mind upper and lower case |
| Start und Betreuung (Schrittname im Kundenbereich und auf `/en/process`; nachgetragen Phase 6) | Launch and care | – |
| Umsetzung / Überprüfung / Einrichtung / Laufen und optimieren (Schrittnamen bei SEO, Werbeanzeigen und KI; nachgetragen Phase 6) | Implementation / Review / Setup / Running and optimising | „Review“ ist hier der Schrittname, nicht die SEO-Prüfung (die heißt audit) |
| … ist bei webgipfel angekommen (Anfrage; Danke-Seite, Betreff und erster Satz der Bestätigungsmail; nachgetragen Phase 6) | … has reached webgipfel | – (2.6 „has been received“ gilt für Meldungen im Formular) |
| Laufende Pflege für Google (Listenpunkt; Phase 6) | Ongoing SEO | Ongoing maintenance for Google |
| alte Adressen (auch „die 20 Adressen der alten Website“; Phase 6 angeglichen) | old URLs, the 20 URLs of the old website | old addresses |
| Betreuung im Fließtext (Phase 6 angeglichen in Beschreibung und Kopfzeile von `/en/faq`, `/en/process`, `/en/privacy`) | website care | care (allein) |
| Probe-Antwort der lokalen Vorschau (nur `.scratch/dev.mjs`) | Sample answer from the local preview | – |

**Gesetzesnamen:** Es gilt 2.8 (englischer Name, der deutsche Name beim ersten Vorkommen in `<span lang="de">` in Klammern). Ein Auftragstext der Phase 5 nannte die Reihenfolge umgekehrt; die Korrektur hat entschieden, dass dieses Glossar gilt.

**Bilder mit deutscher Schrift** (Aufnahmen deutscher Seiten, etwa MAT oder die deutsche Startseite im 3D-Standbild): Der `alt`-Text sagt einmal, dass die Seite deutsch ist („German home page …“, „German-language MAT Elektrotechnik website“), und gibt sichtbare Überschriften auf Englisch wieder. Kein deutsches Zitat im `alt` (dort ist kein `lang` möglich).

**Hauptüberschriften:** Steht bei 1440, 1024, 390 oder 320 px ein Wort allein in der letzten Zeile, ein `&nbsp;` zwischen die letzten zwei Wörter setzen (das Bauwerkzeug hält sie dann mit dem Punkt zusammen), danach bei 320 px auf seitliches Überlaufen prüfen.

## 3. Schreibregeln

- **Großschreibung:** Satzschreibung in Überschriften, Knöpfen, Menü, Etiketten und Titeln („Where would you like to start?“, „Free initial consultation“). Groß nur Satzanfang, Eigennamen, Produktnamen (Google Ads, PageSpeed Insights) und Abkürzungen (SEO, AI, 3D, GDPR). Ausnahme: der Name **webgipfel** bleibt klein, auch am Satzanfang.
- **Schreibung britisch:** enquiry, organise, optimise, analyse, colour, centre, licence (Hauptwort), favourite, behaviour, catalogue, cancelled, per cent, programme (nur im Sinn von Programm, Software: program), online shop, basket (nicht cart), postcode, phone. Endung **-ise** durchgehend (nicht -ize).
- **Kurzformen:** Bejahende Kurzformen sind erlaubt, wo der Satz sonst steif klingt (you’re, it’s, you’ll). Verneinte Kurzformen vermeiden (do not, cannot, is not statt don’t, can’t, isn’t), weil sie schwerer zu lesen sind. In Rechtstexten keine Kurzformen.
- **Anführungszeichen und Apostroph:** doppelte typografische “…” (wie im Cookie-Fenster), innen einfache ‘…’. Apostroph typografisch ’ (you’re, webgipfel’s), nicht das gerade Zeichen '. Satzzeichen nur innerhalb, wenn sie zum Zitat gehören. Seiten- und Knopfnamen im Fließtext in Anführungszeichen: under “Your project”.
- **Zahlen:** wie im Deutschen: steht dort ein Zahlwort („vier Schritte“, „zehn Leistungen“), steht im Englischen eins (four steps, ten services); stehen dort Ziffern (24 Stunden, 30 Minuten, seit 2024), stehen Ziffern. Dezimalpunkt statt Komma (x.x s, 0.8 s), Tausender mit Komma (1,500). Keine neuen Zahlen.
- **Datum:** Tag Monat Jahr ohne Komma und ohne Ordnungszahl: 15 December 2026; kurz 15 Dec 2026. Nie 12/15/2026.
- **Uhrzeit:** 12-Stunden-Form mit Leerzeichen und kleinem am/pm: 5 pm, 9.30 am. Wochentage: weekdays.
- **Einheiten:** Leerzeichen zwischen Zahl und Einheit (24 hours, 30 minutes, 0.8 s, 700 KB). Bindestrich bei Zusammensetzung vor Hauptwort: a 30-minute consultation.
- **Gedankenstriche:** sparsam, höchstens einer je Absatz. Wenn, dann Halbgeviertstrich mit Leerzeichen ( – ), nie der lange Strich (—). Der Strich im Nummer-Label („02 — SERVICES“) ist gezeichnet und kein Textzeichen.
- **Aufzählungen im Satz:** ohne Komma vor „and“ (websites, landing pages, SEO, AI and 3D), außer es entsteht ein Missverständnis. Listenpunkte ohne Punkt am Ende, wenn sie keine ganzen Sätze sind; ganze Sätze mit Punkt. Keine erzwungenen Dreierlisten.
- **Abkürzungen:** „for example“ statt „e.g.“, „that is“ statt „i.e.“. SEO, AI, 3D, GDPR ohne Erklärung.
- **Deutsche Wörter im englischen Text** (Namen von Gesetzen, deutsche Fachbegriffe in Klammern, Zitate): in `<span lang="de">…</span>`. Ohne `span` bleiben Eigennamen (webgipfel, MAT Elektrotechnik, Kontorhaus, SCHLOTZ, Isarwave, Ladehof, Maximilian Pfeiffer, Aleksandar Djukic), Ortsnamen (Germering, Haidhausen) und die Anschrift (Seitzstraße 23, 80538 München).
- **München:** im Fließtext, in Titeln und Beschreibungen immer **Munich**; „München“ nur in der Anschrift.
- **Ton:** wie 08-Tonalitaet.md sinngemäß: höflich, kurz, seriös, „you“ für Sie, Absender „webgipfel“. Nie: we, our, us; Superlative (best, leading, unique, world-class), Garantien (guaranteed, ensure that you rank), Billig-Wörter (cheap, affordable, budget, bargain), Ausrufezeichen, Emojis, „not X but Y“, erzwungene Dreierlisten, Floskeln (innovative, holistic, tailor-made, bespoke, cutting-edge, seamless, elevate, unlock, leverage, passionate, solutions-driven, next-level, in today's digital world, take your business to the next level). Jeden Text mit dem Skill `humanizer` prüfen.
- **Überschriften:** klare Aussagen, echte Fragen oder ganz kurz; keine Wortspiele. Endet die große Zeile mit Punkt, steht er als `<span class="punkt">.</span>` wie im Deutschen.
- **Treue:** gleicher Inhalt wie im Deutschen. Nichts dazu (keine Zusage, Zahl, Frist, kein Beispiel), nichts weg. Redewendungen sinngemäß, nie Wort für Wort.

## 4. Suchbegriff je englischer Seite

Je Suchbegriff genau eine Seite. Fest ist nur der erste (Gesamtplan 12); alle anderen sind **Vorschläge von E0**, abgeleitet aus der deutschen Tabelle und den deutschen Titeln, und gehen an Maxi. In der Korrektur von Phase 5 haben `/en/services`, `/en/projects`, `/en/about` und `/en/contact` keinen eigenen Suchbegriff mehr, weil ihre Titel sonst mit „web design agency Munich“ (`/en/`) konkurrierten.

| Seite | Suchbegriff | Stand |
|---|---|---|
| `/en/` | **web design agency Munich** | Gesamtplan 12 |
| `/en/services` | – (Übersicht; Titel nennt die Leistungen und Munich, wie `/leistungen`) | Korrektur Phase 5 |
| `/en/web-design` | website design Munich (zweiter Begriff: have a website built in Munich) | Vorschlag |
| `/en/landing-pages` | landing page design | Vorschlag |
| `/en/seo` | SEO Munich | Vorschlag |
| `/en/advertising` | Google Ads and social ads Munich | Vorschlag |
| `/en/ai-solutions` | AI chatbot for websites | Vorschlag |
| `/en/3d` | 3D website and 3D animation | Vorschlag |
| `/en/online-shops` | online shop design Munich | Vorschlag |
| `/en/logo` | logo design Munich | Vorschlag |
| `/en/content` | website copy, photos and videos Munich | Vorschlag (Korrektur Phase 5: „copy“ statt „copywriting“, passend zu Titel und Glossar) |
| `/en/care` | website care and hosting Munich | Vorschlag |
| `/en/projects` | – (Projektseite; Titel nach deutschem Muster „Projects \| webgipfel, web agency from Munich“) | Korrektur Phase 5 |
| `/en/projects/mat-elektrotechnik` | MAT Elektrotechnik case study | Vorschlag |
| `/en/about` | webgipfel founders (Titel „About webgipfel: the two founders in Munich“) | Korrektur Phase 5 |
| `/en/process` | website design process | Vorschlag |
| `/en/faq` | web agency FAQ | Vorschlag |
| `/en/contact` | – (Funktionsseite; Titel „Start a project: web agency in Munich \| webgipfel“) | Korrektur Phase 5 |
| `/en/assistant` | AI assistant web agency (Titel steht schon) | Vorschlag |
| `/en/your-project`, `/en/contact/thanks` | keiner (`index: nein`) | – |
| `/en/legal-notice`, `/en/privacy` | keiner (Pflichtseiten) | – |

**Titel** (`titel:`) höchstens etwa 60 Zeichen, mit Leistung und, wo lokal, „Munich“, Muster „Website design Munich: … | webgipfel“. **Beschreibung** (`beschreibung:`) höchstens etwa 155 Zeichen, eigener Satz je Seite, sinngemäß wie die deutsche Beschreibung. Der Suchbegriff steht im Titel und, wenn es natürlich klingt, in der Leistungszeile der `h1`; nie mehrfach in einen Satz gestopft.

## 5. So entsteht eine englische Seite

1. **Quelle anlegen:** Die deutsche Quelle `website/quelle/seiten/<name>.html` nach `website/quelle/seiten/en/<englische Adresse>.html` kopieren. Der Dateiname folgt der englischen Adresse in `quelle/teile/texte.json` („seiten“): `/en/web-design` → `quelle/seiten/en/web-design.html`, `/en/projects/mat-elektrotechnik` → `quelle/seiten/en/projects/mat-elektrotechnik.html`, `/en/contact/thanks` → `quelle/seiten/en/contact/thanks.html`.
2. **Kopfblock:** `titel` und `beschreibung` englisch (Abschnitt 4), `pfad` mit englischen Namen und deutschen Schlüsseln (`pfad: Services=leistungen > SEO`), `leistung:` bleibt die deutsche Kennung (`leistung: seo`), alle anderen Schlüssel wie im Deutschen (`art`, `kopf`, `css`, `css-spaet`, `js`, `knoepfe`, `index`, `handyknopf`). `sprache:` und `andere-sprache:` braucht es nicht, das Skript findet beides selbst. `bild:` nur, wenn die Seite ein eigenes Vorschaubild hat; sonst nimmt das Skript das englische Vorschaubild.
3. **Inhalt:** Aufbau, Reihenfolge, Klassen, `id`, `data-*`-Attribute, Feldnamen und Marker bleiben genau wie im Deutschen. Übersetzt wird alles, was Menschen lesen oder hören: Text, `alt`, `aria-label`, `title`, `placeholder`, `data-leiste`, `data-text` (gleich dem sichtbaren Text), Texte in `<template>`. Interne Links nur über `{{seite:…}}` und `{{link:…}}`. HTML-Kommentare dürfen deutsch bleiben (sie fallen beim Bauen weg).
4. **Platzhalter:** Jedes `data-platzhalter` aus der deutschen Quelle steht an derselben Stelle, mit demselben deutschen Grund („Nr. X, …“). Keine neuen Nummern, keine Markierung entfernen. Der markierte Text selbst wird übersetzt (Muster-Text bleibt Muster-Text).
5. **Bauen:** im Ordner `website` `node werkzeug/bauen.mjs`. Unter keiner englischen Adresse liegt mehr eine alte Seite (Stand 16.12.2026): Die alten Seiten unter `/en/about`, `/en/landing-pages` und `/en/seo` sind ersetzt, die sechs unter anderen Adressen (`en/leistungen.html`, `en/webdesign.html`, `en/kontakt.html`, `en/ihr-projekt.html`, `en/impressum.html`, `en/datenschutz.html`) liegen in `~/Archiv/webgipfel-neubau/phase5-alte-englische-seiten/` und werden per Weiterleitung (`vercel.json`) auf die neuen Adressen geführt. `--ersetzen` ist nicht mehr nötig.
6. **Prüfen:**
   - `python3 /private/tmp/claude-501/s/338528523204/scratchpad/phase5/werkzeug/textauszug.py --vergleich <deutsch.html> <en/englisch.html>` auf den gebauten Seiten: gleiche Zahl an Textstellen je Art, gleiche Platzhalter je Nummer.
   - Deutsche Reste suchen: `grep -n '[äöüÄÖÜß]' en/<datei>.html` und häufige deutsche Wörter (und, der, die, das, Sie, Ihr, mit, für, Leistung, Projekt anfragen). Erlaubt sind nur Eigennamen, die Anschrift, der Menüpunkt „Deutsch“, deutsche Gesetzesnamen in `lang="de"` und die Gründe der Platzhalter.
   - `node werkzeug/bauen.mjs --pruefen` und `--verweise`; Aufnahmen bei 1440, 390 und 320 px neben der deutschen Seite (längere Wörter dürfen Knöpfe, Überschriften, Menü und Formulare nicht sprengen); `--ruhig`; Tempo am Handy mit `node werkzeug/tempo.mjs /en/<adresse> --port <eigener Port>`.
   - Den Text mit dem Skill `humanizer` und der Checkliste in 08-Tonalitaet.md lesen, danach noch einmal gegen das Deutsche (Treue).
7. **Sprachwechsel:** Sobald die englische Quelle da ist, führt „English“ auf der deutschen Seite und „Deutsch“ auf der englischen Seite zum Gegenstück, und beide bekommen `hreflang` (wenn beide in Suchmaschinen sollen) und einen Eintrag in `sitemap.xml`. Dafür ist nichts zu tun außer neu bauen; die deutschen Seiten ändern sich dabei nur im Kopf.

**Fallstricke aus der Startseite (E0):**
- Die Marker `<!-- teil:einstieg-szene -->`, `<!-- teil:fallstudie name=… -->` und `<!-- teil:projekt-karte name=… -->` liefern auf englischen Seiten selbst die englischen Texte aus `quelle/teile/einstieg-szene.json` und `quelle/teile/projekte/daten.json`. Dort nichts doppelt in die Seite schreiben.
- Der Platzhalter Nr. 2 (Ausgangslage MAT) steht im Teil `fallstudie.html` und gilt für beide Sprachen; er erscheint im Sprachvergleich auf beiden Seiten.
- Im Platzhalter Nr. 1 (Ladezeit) steht im Englischen `x.x s` (Dezimalpunkt).
- `data-text` an Text-Links und Knöpfen muss genau dem sichtbaren Text entsprechen, sonst rollt beim Hover ein anderes Wort herein.
- Die Nummer-Labels („02“ bis „06“) und die Schritt-Nummern bleiben Ziffern; nur das Wort daneben wird übersetzt.
- Englische Wörter sind oft kürzer, Knöpfe und Menü haben Platz. Lange Wörter in der großen Zeile bei 320 px prüfen; passt eines nicht, ein `&shy;` setzen.
