# Auftrag: Neubau von webgipfel.com

Du baust die Website webgipfel.com komplett neu. Die Planung ist fertig: 18 Punkte mit 330 Fragen, alle mit Maxi geklärt und in einem verbindlichen **Gesamtplan** zusammengeführt. Deine Aufgabe ist, ihn umzusetzen, **in Phasen mit Haltepunkten**, bis zum Live-Gang Ende Januar 2027. Du arbeitest mit **Ultra Code**, also mit mehreren Agenten, wo Aufgaben unabhängig sind.

Sprache im Chat: Deutsch. Maxi ist kein Entwickler, erkläre in einfachen Worten. Stand dieses Auftrags: 14.12.2026.

Arbeitsordner: `~/Projekte/Webgipfel`. Die Website liegt in `~/Projekte/Webgipfel/website` (Git-Repository github.com/Maxi495/webgipfel, öffentlich, Hosting Vercel, Domain webgipfel.com).

---

## 1. Zuerst lesen

1. **`Neuaufbau/Gesamtplan.md`, vollständig. Er ist verbindlich.** Alle Widersprüche der Einzeldateien sind dort aufgelöst (Abschnitt 19 des Gesamtplans).
2. Die Einzeldateien `Neuaufbau/01` bis `18` nur bei Bedarf, für Begründungen und Details (z. B. die Text-Checkliste in `08-Tonalitaet.md`, die Prüfliste für den Live-Gang in `16-Umsetzung.md`, die Tabellen in `18-Inhalte-Botschaften.md`).
3. Vault-Notiz `~/Vault/Arbeit/Projekte/Webgipfel.md` (Abschnitt „Neuaufbau“) und `~/Vault/00 Claude-Kontext.md`.
4. Den heutigen Code: `website/api/` (`frage.js`, `anmelden.js`, `kontakt.js`, `_wissen.md`), `website/assets/`, `website/vercel.json`, `website/.vercelignore`, `website/supabase/`, `website/archiv/intro-3d/`, `website/referenzen/`.
5. Lokale Werkzeuge in `website/.scratch/` (von Git ignoriert): `dev.mjs` (Vorschau-Server mit echter Anmelde-Funktion, Start über die Vorschau „webgipfel-site“ aus `.claude/launch.json`) und `intro_shots.mjs` (Bildaufnahmen ohne sichtbaren Browser).

---

## 2. Skills: Pflicht

- **Impeccable** (`impeccable`): Gestaltung, Bau, Kritik, Feinschliff, Prüfung. Impeccable liest `website/PRODUCT.md` und `website/DESIGN.md`; **beide schreibst du in Phase 1 aus dem Gesamtplan neu** (die heutigen sind veraltet).
- **Taste** (`design-taste-frontend`): Richtung vor jedem Abschnitt und Prüfung gegen austauschbares Design.
- **Humanizer** (`humanizer`): jeder Text, gegen KI-Slop.

Ablauf je Abschnitt: Taste (Richtung) → bauen → Impeccable (Kritik, Feinschliff) → Taste und Humanizer (Prüfung).

---

## 3. Vorbilder: orientieren, nie kopieren

- **https://www.linksderisar.com/**: Designsystem, Animationen, Schrift, Hover-Effekte, alles Weitere.
- **https://www.dept.global/de-dach/**: genau vier Farben, Schrift Inter, kreative Animationen teilweise wiedererkennbar.
- **airlst.com**: Gesamteindruck.

Was nicht übernommen wird, steht im Gesamtplan, Abschnitt 6.

---

## 4. Was technisch bleibt, was neu wird

**Bleibt und wird nur erweitert:** reines HTML/CSS/JS ohne Bauschritt auf dem Server; Vercel; der **KI-Assistent** (`api/frage.js` mit Anthropic, Supabase-Zwischenspeicher und Protokoll); **Mails über Resend** (`api/kontakt.js`); der **Kundenbereich** (`api/anmelden.js`, Supabase `kunden`). Bestehende Umgebungsvariablen weiterverwenden, nie Schlüssel in Code oder Dateien.

**Neu:** alles andere, wie im Gesamtplan.

---

## 5. Wenn etwas unklar oder widersprüchlich ist

1. **Unverhandelbar** (Abschnitt 6) gilt immer.
2. Der **Gesamtplan** gilt vor den Einzeldateien.
3. Steht es nicht im Gesamtplan: die Einzeldatei, neuere Nachträge vor älteren.
4. Sonst gilt, **was für das Gesamtbild der Website besser ist** (Maxis Vorgabe). Halte jede solche Entscheidung in einem Satz in `Neuaufbau/Entscheidungen-Bau.md` fest und nenne sie Maxi beim nächsten Haltepunkt.

---

## 6. Unverhandelbar

- **Designreferenzen** (Kontorhaus, SCHLOTZ, Isarwave, Ladehof) sind Designprojekte ohne Auftraggeber. Nie als Kundenarbeit beschreiben, keine Auftraggeber, Ergebnisse, Zitate oder Logos dazu. Nur MAT Elektrotechnik ist echt.
- **Nichts erfinden**, was live geht: keine Zahlen, Stimmen, Bewertungen, Logos, Garantien. Ausgedachtes nur als markierter Platzhalter (Abschnitt 7b). `website/archiv/kundenstimmen.html` ist Platzhalter und kommt nie auf die Seite.
- **Kein KI-Slop:** kein typisches KI-Website-Design, keine Floskeltexte, keine erkennbaren KI-Bilder.
- **Bilder und Videos nur mit geklärter Lizenz** (Abschnitt 7).
- **Ton:** Sie, Absender „webgipfel“ statt „wir“, kurz, seriös, keine Superlative, Garantien, Billig-Wörter, Ausrufezeichen, Emojis.
- **Sicherheit:** keine Schlüssel im Code, Row Level Security, Spam-Schutz.
- **Git:** vor jeder Arbeit `git fetch`, neue Commits aus `origin/main` in den Branch holen (Aleks pusht ebenfalls). Gearbeitet wird auf **`neuaufbau`**. **Push, Merge und Live-Gang nur auf Maxis ausdrückliches Ja.**
- **Fremde Konten:** Änderungen an Vercel, Supabase, DNS, Resend, Calendly, Google nur mit Maxis Ja. SQL-Änderungen als Datei vorbereiten; Maxi führt sie aus oder gibt frei.
- **Recht:** Impressum und Datenschutz sind Entwürfe, keine Rechtsberatung; ein Anwalt prüft vor dem Live-Gang.
- **Nichts löschen**, alte Dateien nach `~/Archiv`.

---

## 7. Bilder, Videos, 3D

Für Maxi sind Bilder und Videos **das Wichtigste**. Sie müssen sehr gut passen und schön sein.

- **Alles beschaffst du selbst.** Quellen mit freier Lizenz für gewerbliche Nutzung (Unsplash, Pexels u. a.), Lizenz vor dem Herunterladen prüfen. Jede Datei mit Quelle, Urheber, Lizenz und Link in `website/Bildquellen.md` (in `.vercelignore`). Nichts aus Google-Bildersuche oder fremden Websites, keine Wasserzeichen.
- **Stil:** echte, hochwertige Motive (Alpen, München, Details, Materialien, Arbeit). Keine gestellten Business-Stockfotos, keine fremden Menschen, die wie Team oder Kunden wirken.
- **Gründer:** nie Fotos fremder Menschen als Maximilian Pfeiffer und Aleksandar Djukic. Die vorhandenen Porträts (`website/Bilder Webgipfel/maximilian-portrait-900.webp`, `alexander-portrait-900.webp`) sind **KI-erzeugt**. **Maxi hat entschieden (14.12.2026): Sie dürfen übergangsweise auf die Seite**, bis neue Fotos kommen (Gesamtplan, Abschnitt 6).
- **Fehlt etwas, mit KI über Higgsfield erstellen.** Mach Maxi gute Vorschläge. Vor jeder kostenpflichtigen Erstellung Kosten nennen und auf Maxis Ja warten. Ergebnis darf nicht nach KI aussehen.
- **3D baust du selbst** (Three.js oder CSS-3D, nach Test in Phase 1; Technik aus `website/archiv/intro-3d/` darfst du nutzen). Im Einstieg schweben die fünf Projekte.
- **Tempo:** Handy unter 1 Sekunde, Rechner unter 2 Sekunden. AVIF/WebP in passenden Größen; Videos kurz, stumm, komprimiert, mit Standbild, erst bei Bedarf geladen; im ersten Bildschirm ist die Überschrift das größte Element.

## 7a. Texte

- **Alle Texte schreibst du selbst**, auch Leistungstexte und die Stichpunkte, was webgipfel bei jeder Leistung konkret macht. Maxi prüft danach.
- **Recherche** je Leistung bei seriösen Angeboten im Netz (etablierte Agenturen und Fachanbieter im deutschsprachigen Raum), um Inhalt und Fachlichkeit zu verstehen. **Nie Formulierungen übernehmen.** Quellen in `Neuaufbau/Recherche-Leistungen.md`.
- **Anti-KI-Slop:** jeder Text durch `humanizer` und die Checkliste in `08-Tonalitaet.md`. Keine „nicht X, sondern Y“-Gegensätze, keine erzwungenen Dreierlisten, keine Floskeln, keine Gedankenstrich-Häufung, keine Sätze, die auf jeder Agenturseite stehen könnten.
- Nur beschreiben, was webgipfel laut Gesamtplan anbietet.

## 7b. Platzhalter

- **MAT-Fallstudie** (Ausgangslage, Ziel, Kundenzitat) und **typische Kundenfragen** denkst du dir als Referenz aus; Maxi ersetzt sie später.
- Markiert im Code (`data-platzhalter`), sichtbar in der lokalen Vorschau, gelistet in `Neuaufbau/Platzhalter.md`. MAT-Zitat ohne echten Namen und ohne Zahlen.
- **Live-Gang erst, wenn die Liste leer ist.** Echtes Material bis zum Prüfpunkt am 15.01.2027; fehlt es zum Live-Gang, entfällt der Teil (Gesamtplan, Abschnitt 14).

---

## 8. Arbeitsweise mit Ultra Code: Phasen und Haltepunkte

### Regeln für alle Agenten
1. **Phase 1 legt das Fundament fest:** Design-Werte in einer CSS-Datei (Farben, Schrift, Abstände, Ecken, Bewegung), gemeinsame Bausteine und eine Seitenvorlage. **Ab Phase 2 benutzen alle Agenten nur dieses Fundament.** Keine neuen Farben, Schriften, Ecken, Knopfarten oder Animationen. Braucht ein Agent einen neuen Baustein, meldet er ihn; der Prüf-Agent entscheidet und ergänzt ihn zentral.
2. **Jeder Agent hat eigene Dateien.** Zwei Agenten schreiben nie dieselbe Datei. Gemeinsame Teile (Design-Werte, Kopf, Menü, Fuß, `site.js`, Hilfsskript) ändert nur der Fundament- oder Prüf-Agent.
3. **Jeder Agent bekommt mit:** die für ihn nötigen Abschnitte des Gesamtplans, die Liste der Bausteine, Abschnitt 6 (Unverhandelbar), die Text-Checkliste, die Bild-Regeln.
4. **Jede Phase endet mit einem Prüf-Agenten:** Impeccable (Kritik, Prüfung, Feinschliff), Taste, Humanizer und Text-Checkliste, Einheitlichkeit über alle Seiten, Ladezeit Handy und Rechner, Barrierefreiheit (WCAG AA), Referenz-Regeln, Lizenzliste, Platzhalter-Liste.
5. **Höchstens etwa acht Agenten je Phase**, um Kosten im Rahmen zu halten.
6. **Haltepunkt nach jeder Phase:** Workflow beenden, Stand lokal auf `neuaufbau` sichern (Commit, kein Push), Maxi **Bilder und Videos** schicken (so, dass er sie an Aleks weiterleiten kann) und die **lokale Vorschau** zeigen, kurz berichten (fertig, offen, Entscheidungen nach Abschnitt 5). **Erst nach Freigabe von Maxi und Aleks geht es weiter.**

### Phasen

| Phase | Woche | Wer | Inhalt | Haltepunkt |
|---|---|---|---|---|
| 1 Fundament | 1 (14.–20.12.) | **ein Agent**, nacheinander | `git fetch`, Branch `neuaufbau`; Aufräumen (Gesamtplan 15); Planung als `planung/neuaufbau/` ins Repo und in `.vercelignore` (öffentlich, vorher auf Geheimes prüfen); `PRODUCT.md` und `DESIGN.md` neu; Design-Werte und Bausteine (Kopf, Menü DE/EN, Handy-Knopf, Fuß mit Panorama, Knöpfe mit Sicherheiten-Zeile, Labels, Nummern-Leiste, Karten, Mauszeiger, Pfad-Anzeige, Formular-Grundelemente, Bewegungs-Grundregeln); Hilfsskript für gemeinsame Teile; **Stilprobe-Seite**; **3D-Test** (Three.js gegen CSS-3D, mit Handy-Messung); **3–4 Logo-Entwürfe** (Wortmarke + abstrakter Gipfel) | Stilprobe, 3D-Weg, Logo |
| 2 Startseite und Material | 2 (21.–27.12.) | parallel | **Startseite** (ein Agent); **Recherche und Stichpunkte je Leistung**; **Bilder und Videos** für alle Seiten mit `Bildquellen.md`; **Symbol-Set** (etwa 20) und **Baustein-Oberflächen**; **Referenzseiten prüfen und reparieren** plus Leiste „Gebaut von webgipfel“; danach Prüf-Agent | Startseite, Bildauswahl, Stichpunkte |
| 3 Inhaltsseiten | 3–4 (28.12.–10.1.) | parallel | **zehn Leistungsseiten** (z. B. fünf Agenten mit je zwei Seiten) und Leistungsübersicht; **Projekte** und **Fallstudie MAT** (Platzhalter); **Über uns**; **Ablauf**; **FAQ** (Platzhalter-Fragen); danach Prüf-Agent | alle Inhaltsseiten |
| 4 Funktionen und Recht | 5 (11.–17.1.) | teils parallel | **Kontakt** (Wahl der drei Wege, Formular Schritt für Schritt, Danke-Seite, Rückruf, Calendly per Zwei-Klick); `api/kontakt.js` erweitern (Bestätigung, Zählung, Spam-Schutz); **KI-Assistent** (Gedächtnis, englische Seite, Löschung nach 12 Monaten; neue Wissensdatei vorbereiten, aktiv erst zum Live-Gang); **Kundenbereich** mit Projektstand (SQL als Datei); **Cookie-Fenster**, **404**; **Messung** (Ereignisse, Liste der Herkunfts-Kennungen); Entwürfe **Impressum, Datenschutz, Einwilligungs-Vorlage**; danach Prüf-Agent mit Sicherheitsprüfung | Funktionen, Rechtstext-Entwürfe für den Anwalt |
| 5 Englisch und Technik | 6 (18.–24.1.) | parallel | **Englisch** (Übersetzer-Agenten je Seitengruppe, **getrennte** Prüf-Agenten); **SEO-Technik** (Titel, Beschreibungen, strukturierte Daten, Sitemap, Sprachverweise, `llms.txt`, Weiterleitungen); **Überwachung** und Supabase wach halten; Durchgang **Barrierefreiheit** und **Tempo**; danach Prüf-Agent | Englisch, Technik |
| 6 Abnahme | 7 (25.–31.1.) | ein Agent | Gesamtprüfung, Prüfliste Live-Gang (`16-Umsetzung.md`, inklusive leerer Platzhalter-Liste), Korrekturen aus den Gerätetests von Maxi und Aleks; **Live nur auf Maxis Ja**: Git-Markierung `alte-seite-2026`, Kopie in `~/Archiv`, Merge, Sitemap einreichen, Rückweg bereit | Live-Gang |

Prüfpunkt mit Maxi am **15.01.2027**: Liegt der Plan deutlich zurück, entscheidet Maxi, ob der Live-Gang rutscht oder Teile nach dem Start kommen. Blog, Branchen-Seiten, Karriere und Vorlagen folgen im Februar.

Frag nur, wenn du wirklich nicht weiterkommst. Sonst entscheide nach Abschnitt 5 und halte es fest.

---

## 9. Start

Beginne mit **Phase 1**. Halte danach an und zeig Maxi Stilprobe, 3D-Test und Logo-Entwürfe.

---

## 10. Festhalten

- Entscheidungen und Stände mit Datum im Vault (`~/Vault/Arbeit/Projekte/Webgipfel.md`, Abschnitt „Neuaufbau“) ergänzen, nichts überschreiben.
- Stand in `~/Claude/PROJEKTE.md` und `Neuaufbau/00-Fahrplan.md` aktuell halten.
- Bau-Entscheidungen in `Neuaufbau/Entscheidungen-Bau.md`, Platzhalter in `Neuaufbau/Platzhalter.md`, Bildquellen in `website/Bildquellen.md`.
