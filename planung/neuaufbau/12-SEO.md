# 12 SEO und Auffindbarkeit

Stand: 13.12.2026, geklärt mit Maxi in 16 Fragen (Protokoll unten).

## Kurzfassung

Ziel ist **Seite 1 bei lokalen Suchen in München** (`05-Ziele.md`). Dazu gehören vier Hauptbegriffe (**Webdesign München, Webagentur München, Website erstellen lassen München, Landing Page erstellen lassen**) und Leistungsbegriffe (**SEO München, KI-Chatbot für Website, 3D Website, Google/Social Ads München**). Es geht **nur um München**, die Branchen-Seiten sprechen dagegen **bundesweit** an. Ein **Google-Unternehmensprofil** gibt es noch nicht. Es wird angelegt, **ohne sichtbare Adresse**, mit Einzugsgebiet München. Die Seite wird auch auf **KI-Suchen** (ChatGPT, Perplexity, Googles KI-Übersicht) ausgerichtet. Echte Besucherfragen aus dem Assistenten speisen **FAQ und Wissens-Artikel**. Links von außen kommen über **Hinweise auf Kundenseiten** und das **Netzwerk**. Laufend kümmere **ich** mich um die SEO der eigenen Seite, **ihr prüft**.

## Was heute schon da ist (geprüft am 13.12.2026)

- Strukturierte Daten auf der Startseite (Dienstleister mit Adresse, zwei Personen, Stadt).
- Sprachverweise Deutsch/Englisch (hreflang), Sitemap, robots.txt.
- Referenzprojekte tragen `noindex` und werden von Google nicht aufgenommen.
- Schwach: Die Titel der Unterseiten sind allgemein („Webdesign – webgipfel“, „Kontakt – webgipfel“), ohne München und ohne Suchbegriff. Die Sitemap ist seit Oktober nicht aktualisiert.
- Unbekannt: ob die Google Search Console eingerichtet ist (im Code ist keine Bestätigung zu sehen; sie kann auch über die Domain laufen).

## Suchbegriffe und Zielseiten

Jeder Begriff bekommt **eine** Hauptseite, damit sich die eigenen Seiten bei Google nicht gegenseitig Konkurrenz machen. Die Zuordnung ist ein Vorschlag.

| Suchbegriff | Raum | Zielseite (Vorschlag) |
|---|---|---|
| Webagentur München | München | Startseite `/` |
| Webdesign München | München | `/webdesign` (Startseite verlinkt stark dorthin) |
| Website erstellen lassen München | München | `/webdesign` (zweiter Begriff der Seite) |
| Landing Page erstellen lassen | München | `/landing-pages` |
| SEO München | München | `/seo` |
| KI-Chatbot für Website | bundesweit | `/ki-loesungen` |
| 3D Website / 3D Animation | bundesweit | `/3d` |
| Google Ads / Social Ads München | München | `/werbeanzeigen` |
| Website für Handwerksbetriebe (und die drei anderen Branchen) | bundesweit | `/branchen/…` |
| web design agency Munich | international, in München | `/en/` |

Die übrigen Leistungsseiten (Onlineshops, Logo, Betreuung, Inhalte) bekommen eigene passende Begriffe, sobald die Texte entstehen.

**Titel der Seiten** künftig mit Leistung und, wo lokal, München, z. B. „Webdesign München – webgipfel“, „SEO München – webgipfel“, „KI-Chatbot für Ihre Website – webgipfel“.

## Lokal: München

- **Nur München.** Keine Ortsseiten und keine Liste von Umland-Orten.
- **Branchen-Seiten bundesweit** formuliert, ohne München im Titel.

## Google-Unternehmensprofil

- **Gibt es noch nicht → anlegen.**
- **Ohne sichtbare Adresse:** Kunden können die Seitzstraße 23 nicht besuchen. Das Profil zeigt deshalb nur ein Einzugsgebiet (München). Google prüft das Unternehmen trotzdem, z. B. per Video oder Post an die Adresse.
- Kategorie passend zu Webdesign, Leistungen eintragen, Link zur Website, Öffnungszeiten oder „nach Vereinbarung“.
- **Bewertungen ab jetzt sammeln** (`06-Wettbewerb-Vorbilder.md`). Nach jedem abgeschlossenen Projekt den Kunden mit dem direkten Bewertungs-Link bitten.

## Verzeichnisse (mein Vorschlag, auf Maxis Wunsch)

Maxi: „Nicht ganz sicher, was das heißt. Kannst du das selber erschließen, was passend wäre für unser Projekt?“

Verzeichnisse sind Firmenlisten wie Google Maps oder Branchenbücher. Für Google zählt vor allem, dass Name, Ort und Website überall gleich geschrieben sind. Viele Einträge bringen wenig, ein paar gute reichen:

1. **Google-Unternehmensprofil** (Pflicht, siehe oben).
2. **Bing Places** (kostenlos, lässt sich aus dem Google-Profil übernehmen; Bing liefert auch Antworten für einige KI-Suchen).
3. **Apple Business Connect** (kostenlos, für Apple Karten und Siri).
4. Später, sobald es Bewertungen gibt: **ein Agentur-Portal** wie OMR Reviews.

Nicht machen: bezahlte Verzeichnis-Pakete und Massen-Einträge („Eintrag in 100 Verzeichnissen“). Die bringen nichts und können schaden.

Überall gleich: **webgipfel**, Seitzstraße 23, 80538 München (wo die Adresse verborgen werden kann, verbergen), www.webgipfel.com, E-Mail. Eine Telefonnummer steht bewusst nirgends.

## Google Search Console

- **Weiß nicht → prüfen**, sonst zum Neustart einrichten (Bestätigung über die Domain), Sitemap einreichen.
- Sie liefert die Zahlen für den wöchentlichen Blick (`05-Ziele.md`): Platzierungen, Klicks, Suchbegriffe.

## Inhalte für Google

### Wissens-Bereich
- **Themen:** Technik einfach erklärt (Ladezeit, SEO, Hosting für Laien), KI für Betriebe (wo Assistenten und Automatisierung helfen), Einblicke in Projekte (nach den Regeln in `10-Referenzen.md`: Designreferenzen als solche, echte Projekte nur mit Freigabe).
- Nicht gewählt: Kosten und Ablauf als Blog-Thema.
- **Takt:** unregelmäßig, wenn es etwas zu sagen gibt. Start erst mit mindestens drei Artikeln (`09-Seitenstruktur.md`).
- **Keine Zahlen zu Preisen**, auch keine allgemeinen Marktpreise. Höchstens, wovon ein Preis abhängt.

### Echte Fragen als Quelle
- **Ja:** Die im Assistenten-Protokoll gesammelten Besucherfragen (Supabase, Sicht `fragen_uebersicht`) speisen die FAQ-Seite und Artikel-Themen.

## KI-Suche

- **Ja, die Seite wird darauf ausgerichtet:**
  - klare, kurze Antworten auf typische Fragen (FAQ, Leistungsseiten),
  - strukturierte Daten für Unternehmen, Leistungen und FAQ,
  - eine Kurzbeschreibung für KI-Systeme (`llms.txt`). Das ist noch kein fester Standard, schadet aber nicht,
  - überall gleiche, belegbare Fakten (Gründung 2024, München, Leistungen), damit KI-Antworten nichts Falsches zusammensetzen.

## Englische Seite

- **Beides** (Maxi: „A und b“): Sie soll **internationale Firmen in München** erreichen (z. B. „web design agency Munich“) und zugleich **Service** für englischsprachige Besucher sein.

## Links von außen

- **Hinweis auf Kundenseiten:** ein kleiner Link „Website von webgipfel“ im Fußbereich, **nur mit Zustimmung** des Kunden, am besten im Vertrag festgehalten.
- **Netzwerk:** z. B. IHK, Gründer-Szene, Partner, Vereine.
- Nicht als Link-Weg gewählt: Verzeichnisse und Portale (die Einträge oben dienen dem lokalen Profil, nicht den Links).

## Technik (Vorschlag für `13-Technik.md`)

- Eigene Titel und Beschreibungen je Seite, eine Hauptüberschrift je Seite.
- Heutige Adressen behalten (`09-Seitenstruktur.md`), neue Seiten in die Sitemap, Sitemap bei jedem Neubau aktualisieren.
- Sprachverweise DE/EN für jede Seite.
- Designreferenzen bleiben `noindex`.
- Ladezeit unter 2 Sekunden (`05-Ziele.md`), Bilder mit Alternativtexten, sauberes Vorschaubild für das Teilen.

## Wer kümmert sich

- **Claude wertet aus und schlägt vor, Maxi und Aleks prüfen und entscheiden.** Zum Beispiel beim wöchentlichen Blick: Search Console und PageSpeed ansehen, Vorschläge für Titel, Texte und neue Artikel.

## Worauf wir später achten müssen

1. **„Webdesign München“ ist sehr umkämpft.** Hunderte Anbieter, viele mit Bewertungen und Jahren Vorsprung. Seite 1 dauert eher Monate als Wochen und lässt sich nicht garantieren. Schneller gehen genauere Suchen wie „Website erstellen lassen München“ oder „KI-Chatbot für Website“. Das gehört ehrlich in die Erwartung zu `05-Ziele.md`.
2. **In Google Maps entscheiden Nähe und Bewertungen.** Ohne sichtbare Adresse und mit wenigen Bewertungen wird das Profil anfangs selten oben stehen. Bewertungen sind der wichtigste Hebel.
3. **Branchen-Seiten brauchen echten Inhalt.** Seiten, die sich nur im Branchennamen unterscheiden, wertet Google ab. Jede Branchen-Seite braucht eigene Fragen, Beispiele und Leistungen dieser Branche, ohne Designreferenzen als Kundenarbeit auszugeben.
4. **Protokoll-Fragen nur ohne persönliche Daten** in FAQ und Artikel übernehmen.
5. **Englisch nicht maschinell übersetzen** und ungeprüft online stellen (kein KI-Slop, `02-Wofuer-webgipfel-steht.md`).
6. **Domain-Zugang klären.** Für Search Console und die Absender-Domain in Resend (`11-Funktionen.md`) braucht ihr Zugriff auf die DNS-Einstellungen von webgipfel.com.

## Offen

- Ob die Search Console schon eingerichtet ist.
- Wo die Domain webgipfel.com verwaltet wird (DNS-Zugang).
- Endgültige Begriffe für Onlineshops, Logo, Betreuung, Inhalte.

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Für welche Suchen auf Seite 1? | Webdesign München, Webagentur München, Website erstellen lassen München, Landing Page erstellen lassen |
| 2 | Welche Leistungs-Suchen außerdem? | SEO München, KI-Chatbot für Website, 3D Website / 3D Animation, Google Ads / Social Ads München |
| 3 | Wie wird das Umland berücksichtigt? | Nur München |
| 4 | München-Bezug auf Branchen-Seiten? | Nein, bundesweit |
| 5 | Gibt es ein Google-Unternehmensprofil? | Nein |
| 6 | Können Kunden euch an der Seitzstraße besuchen? | Nein |
| 7 | In welchen Verzeichnissen eintragen? | „Nicht ganz sicher, was das heißt. Kannst du das selber erschließen, was passend wäre für unser Projekt?“ |
| 8 | Ist die Search Console eingerichtet? | Weiß nicht |
| 9 | Themen des Wissens-Bereichs? | Technik einfach erklärt, KI für Betriebe, Einblicke in Projekte |
| 10 | Wie oft ein neuer Artikel? | Unregelmäßig |
| 11 | Echte Fragen aus dem Assistenten für FAQ und Blog? | Ja |
| 12 | Allgemeine Marktpreise in einem Kosten-Artikel? | Nein, keine Zahlen |
| 13 | Auf KI-Suchen ausrichten? | Ja |
| 14 | Wofür ist die englische Seite bei Google da? | „A und b“: internationale Firmen in München und Service |
| 15 | Wie sollen andere Seiten verlinken? | Hinweis auf Kundenseiten, Netzwerk |
| 16 | Wer kümmert sich laufend um SEO? | Claude, ihr prüft |
