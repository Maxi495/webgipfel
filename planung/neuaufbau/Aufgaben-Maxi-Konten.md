# Aufgaben für Maxi in den Konten

Stand 16.12.2026 (nach der Korrektur von Phase 6; vorher nach Phase 5 und Phase 4). Diese Liste enthält nur, was niemand außer Maxi tun kann, weil es in einem Konto passiert (Supabase, Resend, Vercel, Anthropic, Calendly, Google). Kein Agent hat ein Konto geöffnet, etwas eingestellt oder einen Schlüssel angelegt. In dieser Datei stehen nur Namen von Einstellungen, nie Schlüssel oder Passwörter.

Zum Abhaken: `[ ]` durch `[x]` ersetzen und das Datum dahinter schreiben.

---

## A. Jetzt schon möglich (stört die Live-Seite nicht)

### Supabase (Datenbank)

Genaue Anleitung: `website/supabase/LIESMICH.md`. Immer im SQL-Editor: Projekt öffnen → „SQL Editor“ → „New query“ → Inhalt der Datei einfügen → „Run“.

- [ ] `supabase/assistent.sql` ausführen. Wozu: Der Assistent merkt sich Folgefragen im Protokoll, und Fragen werden nach 12 Monaten automatisch gelöscht. **Kann schon vor dem Live-Gang laufen**, spätestens beim Live-Gang.
- [ ] Falls dabei ein Fehler zu `pg_cron` kommt: „Database“ → „Extensions“ → `pg_cron` einschalten (kostenlos), dann die Datei noch einmal ausführen. Prüfen mit `select jobname from cron.job;` (es muss `assistent-aufraeumen` erscheinen).
- [ ] `supabase/kundenbereich-projektstand.sql` ausführen. Wozu: Kunden sehen in „Ihr Projekt“ den Stand ihres Projekts. **Kann schon vor dem Live-Gang laufen.**
- [ ] `supabase/kontakt-zaehlung.sql` ausführen. Wozu: Anfragen und Rückruf-Wünsche werden ohne persönliche Daten gezählt; außerdem schützt die Zählung vor Spam, der sonst die Mails bei Resend aufbrauchen könnte. **Kann schon vor dem Live-Gang laufen, am besten vorher.**
- [ ] `supabase/ueberwachung.sql` ausführen (neu in Phase 5, siehe F). Wozu: Fehler-Meldungen werden gebündelt gezählt (höchstens drei Mails am Tag), der tägliche Aufruf merkt sich seine Zeit. **Kann schon vor dem Live-Gang laufen.**
- [ ] `supabase/rechte-nachschaerfen.sql` ausführen, **als letzte** (auch nach `ueberwachung.sql`). Wozu: nimmt den öffentlichen Rollen ein paar Rechte, die niemand braucht. **Kann schon vor dem Live-Gang laufen.**
- [ ] Für jeden Kunden mit Zugang in der Tabelle `kunden` Ablauf, Schritt und kurze Zeile eintragen (Anleitung im Abschnitt „Einen Stand eintragen“ in `supabase/LIESMICH.md`). Vorher klären, wer den Stand nach jedem Schritt pflegt.

### Resend (Mails)

- [ ] Die Domain `webgipfel.com` in Resend als Absender bestätigen: Resend → „Domains“ → „Add Domain“. Resend zeigt DNS-Einträge an; diese bei Vercel eintragen (Vercel → „Domains“ → `webgipfel.com` → DNS-Einträge). Warten, bis Resend „Verified“ zeigt. **Ohne diesen Schritt gehen keine Bestätigungsmails an Kunden raus** (die Anfrage selbst kommt trotzdem bei webgipfel an).
- [ ] Danach in Vercel die Umgebungsvariable `CONTACT_FROM` auf eine Adresse dieser Domain stellen, zum Beispiel `webgipfel <anfrage@webgipfel.com>` (siehe Abschnitt Vercel). Das geht auch schon für die heutige Live-Seite.
- [ ] Tarif und Grenzen prüfen (wie viele Mails am Tag und im Monat) und, falls angeboten, eine Warnung per Mail einschalten, wenn das Kontingent fast erreicht ist. Hinweis: Die neue Seite schickt ab 30 Anfragen in 24 Stunden keine Bestätigungen mehr; die Mail an webgipfel hat immer Vorrang. Wichtig, weil massenhafter Spam sonst das Tageskontingent leeren kann; dann bleiben echte Anfragen und Fehler-Mails bis zum nächsten Tag aus (Prüfer P4, Phase 6). Seit Phase 6 zählt die Begrenzung je Absender bei IPv6 das ganze /64-Netz.
- [ ] Nachsehen, wie lange Resend die Versanddaten aufbewahrt, und Claude den Wert sagen (er kommt in die Datenschutzerklärung, Platzhalter Nr. 24).

### Anthropic (KI-Assistent)

- [ ] In der Claude Console eine monatliche Ausgabengrenze einstellen und eine Warnung per Mail einschalten („Limits“ bzw. „Usage limits“ und „Billing“). Das ist der eigentliche Schutz gegen hohe Kosten; die Begrenzung auf der Seite gilt nur je Server-Instanz. Grobe Schätzung: ein Gespräch mit fünf Fragen kostet etwa 2 bis 3 Cent.
- [ ] Die aktuellen Bedingungen von Anthropic zu Training und Aufbewahrung nachlesen und mit dem Satz in der Datenschutzerklärung abgleichen (Platzhalter Nr. 27).

### Calendly (Erstgespräch)

- [ ] Konto anlegen oder das vorhandene nehmen. Termin-Art „Kostenloses Erstgespräch, 30 Minuten“ anlegen: per Video, Telefon oder persönlich in München.
- [ ] Prüfen, ob der Tarif Termine mal mit einem, mal mit beiden Gründern erlaubt (Gesamtplan 11). Ob ein bezahlter Tarif nötig ist, entscheidet Maxi.
- [ ] Die Adresse der Termin-Art (beginnt mit `https://calendly.com/`) an Claude geben. Claude trägt sie in `quelle/seiten/kontakt.html` und `quelle/seiten/en/contact.html` ein (Platzhalter Nr. 22). Der Kalender nimmt seit der Korrektur von Phase 6 die volle Breite ein (vorher nur 300 px); nach dem Eintragen bei 320, 390 und 1440 px ansehen. **Ohne diese Adresse kein Live-Gang.** Bis dahin zeigt der Weg „Kostenloses Erstgespräch“ statt des Kalenders die E-Mail-Adresse.
- [ ] Die Anschrift von Calendly aus den Vertragsbedingungen heraussuchen (Platzhalter Nr. 23).

### Google Analytics (Property `G-YQFL0BZYLS`, dieselbe wie heute)

Schritt für Schritt in `Neuaufbau/Messung.md`. Kurz:

- [ ] Datenaufbewahrung auf 2 Monate stellen („Verwaltung“ → „Datenerfassung und -änderung“ → „Datenaufbewahrung“). Danach entfernt Claude die Markierung Nr. 25 in der Datenschutzerklärung.
- [ ] Google Signale aus, detaillierte Standort- und Gerätedaten aus.
- [ ] In den „Optimierten Analysen“ die Formularinteraktionen ausschalten (die Seite meldet die Schritte selbst).
- [ ] Eigene Dimension „Formularschritt“ für den Parameter `schritt` anlegen.
- [ ] `anfrage_gesendet` und `termin_gebucht` als Schlüsselereignis markieren (geht, sobald die Ereignisse einmal angekommen sind, oder vorab mit genau diesem Namen).
- [ ] Die Bedingungen zur Datenverarbeitung in Google Analytics prüfen und annehmen.

### Google-Unternehmensprofil (Gesamtplan 18, fehlte bis Phase 6)

- [ ] **KONTO Google Unternehmensprofil:** Profil für webgipfel anlegen, ohne sichtbare Adresse, mit Einzugsgebiet München (Gesamtplan 18, `12-SEO.md`). Danach erste Kundinnen und Kunden um eine Bewertung bitten. Auf der Seite stehen keine Bewertungen, bis es echte gibt.

### Vercel (Schutz und Einstellungen, neu in Phase 6)

- [ ] **KONTO Vercel:** Unter „Settings“ → „Advanced“ nachsehen, ob „Directory Listing“ eingeschaltet ist, und es ausschalten. Ist es an, zeigt Vercel bei Ordnern ohne `index.html` eine Dateiliste statt der 404-Seite (vercel.com/docs/directory-listing), zum Beispiel unter `/referenzen/` mit dem Ordnernamen `tonwert`. Danach auf der Vorschau `/referenzen/` und `/assets/` aufrufen: erwartet ist 404 (Prüfer P6).
- [ ] **KONTO Vercel:** Vor dem Live-Gang in Vercel nachsehen, ob der Tarif eine Firewall-Regel mit Ratenbegrenzung erlaubt. Wenn ja: Begrenzung für `POST /api/kontakt`, `/api/frage` und `/api/anmelden` einrichten. Die Grenzen im Code gelten nur je Server-Instanz (Prüfer P4).
- [ ] Jetzt schon möglich, ohne Konto: `https://www.webgipfel.com/api/_wissen.md` im Browser öffnen. Die heutige Live-Seite hat dieselbe Datei. Erwartet ist 404. Ist sie abrufbar, Claude Bescheid geben: Dann wird die Datei aus `api/` in einen anderen Ordner verlegt (Prüfer P6; ein Eintrag in `.vercelignore` hilft nicht, weil die Funktion die Datei braucht).

---

## B. Angaben nachsehen (für die Datenschutzerklärung)

Diese Werte trägt Claude ein, sobald Maxi sie nennt. Bis dahin sind die Stellen markiert.

- [ ] **Vercel:** Wie lange werden Server-Protokolle (Logs) aufbewahrt? (Platzhalter Nr. 24)
- [ ] **Supabase:** In welcher Region liegt das Projekt? („Project Settings“ → „General“; Platzhalter Nr. 28)
- [ ] **Search Console:** Ist `webgipfel.com` dort eingerichtet? Wenn nicht: einrichten (Bestätigung über einen DNS-Eintrag bei Vercel) oder den Absatz streichen lassen (Platzhalter Nr. 26).
- [ ] **Google-Postfach `webgipfel51@gmail.com`:** Ist das ein privates Gmail-Konto oder Google Workspace? Davon hängt ab, ob es einen Vertrag zur Auftragsverarbeitung gibt (Frage an den Anwalt).

## C. Verträge zur Auftragsverarbeitung

Anleitung und Tabelle zum Abhaken: `Neuaufbau/Recht/Auftragsverarbeitung.md`. Danach entfernt Claude die Markierung Nr. 29.

- [ ] Vercel
- [ ] Supabase
- [ ] Resend
- [ ] Anthropic
- [ ] Google Analytics
- [ ] Google-Postfach (siehe B)
- [ ] Calendly
- [ ] Prüfdienst (UptimeRobot, siehe F; Platzhalter Nr. 30 hängt daran)

## D. Vercel: Umgebungsvariablen (nur Namen, nie Werte in Dateien)

Neu ist nur **eine** Variable: `CRON_SECRET` (seit der Korrektur von Phase 5 vor dem Live-Gang nötig, siehe F). Sonst benutzt die Seite dieselben sechs wie heute: `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`.

- [x] **Vor dem ersten Push des Branches `neuaufbau`:** unter „Settings“ → „Environment Variables“ bei jeder der sechs Variablen nachsehen, für welche Umgebungen sie gilt. Vercel bietet beim Anlegen alle Umgebungen an. Steht dort auch „Preview“, verhält sich die Vorschau ab dem ersten Push wie die echte Seite: echte Mails, echte Kosten beim Assistenten, dieselbe Datenbank wie die Live-Seite. Das Ergebnis Claude sagen, bevor jemand auf der Vorschau Formulare, Assistent oder Anmeldung ausprobiert (Nachprüfer N2, Phase 6). **Nachgesehen am 16.12.2026** (Claude, auf Maxis Ja, nur lesend und ohne Werte abzurufen): Für „Production“ und „Preview“ gelten `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` und `ANTHROPIC_API_KEY`. Nur für „Production“ gelten `RESEND_API_KEY`, `CONTACT_TO` und `CONTACT_FROM`. `CRON_SECRET` gibt es noch nicht, Einträge nur für einen einzelnen Branch auch nicht. Folge für die Vorschau: Der Assistent fragt das echte Modell (Kosten je Frage) und benutzt die Datenbank der Live-Seite, die Anmeldung unter „Ihr Projekt“ prüft gegen die echten Kundenzugänge (Fehlversuche zählen dort mit), und das Kontaktformular kann keine Mail schicken und meldet eine Störung. Für einen echten Test der Formulare auf der Vorschau fehlen dort also die drei Mail-Variablen (nächster Punkt).
- [ ] Prüfen, dass alle sechs für „Production“ gesetzt sind (Vercel → Projekt → „Settings“ → „Environment Variables“), dazu `CRON_SECRET` (F).
- [ ] Soll die Vorschau des Branches `neuaufbau` vor dem Live-Gang echt getestet werden (Mails, Assistent, Kundenbereich): dieselben sechs auch für „Preview“ setzen. Sonst antworten dort Kontakt, Assistent und Kundenbereich mit einer freundlichen Störungsmeldung. **Achtung:** Mit diesen Werten schickt auch die Vorschau Fehler-Mails an `CONTACT_TO`; sie zählen in dieselbe Tabelle (`ueberwachung_fehler`) und dasselbe Mail-Fenster wie die Live-Seite (höchstens drei Mails am Tag für beide zusammen). `CRON_SECRET` braucht die Vorschau nicht, Vercel ruft dort keinen Cron auf.
- [ ] `CONTACT_FROM` umstellen, sobald die Domain in Resend bestätigt ist (siehe A).

## E. Prüfen vor und nach dem Umschalten (mit Claude zusammen)

**Vor dem ersten Push (Prüfer P4, Phase 6):** Das Repository ist öffentlich. Schon ein Push des Branches `neuaufbau` (auch ohne Zusammenführen) macht ihn mit allen Commits sichtbar, auch `planung/neuaufbau/` und Dateien, die nur in einem früheren Commit standen. Maxi entscheidet vorher, ob `planung/` öffentlich werden darf. Wenn nicht, nimmt die Leitung die Dateien vor dem Push aus den Commits heraus; ein späterer Lösch-Commit reicht nicht. **Entschieden am 16.12.2026 (Maxi): Die Planung darf öffentlich stehen.** Ebenfalls entschieden am 16.12.2026 (Maxi): Die drei alten Dateien mit lokalen Pfaden bleiben in den Commits (`Abnahme.md`, Frage K2). Ebenfalls entschieden am 16.12.2026 (Maxi): Die Muster-Texte von MAT bleiben im Quelltext, wie sie sind (`Abnahme.md`, Abschnitt 6 a). Die Variablen sind nachgesehen (D), und Maxi hat den Push des Branches `neuaufbau` am 16.12.2026 freigegeben.

**Zur Vercel-Vorschau (nach vercel.com/docs, Prüfer P6):** Im Tarif Hobby schützt Vercel die Vorschau nur mit „Vercel Authentication“, einen Passwortschutz gibt es dort nicht. Aleks kommt ohne eigenes Vercel-Konto nur über einen „Shareable Link“ hinein. PageSpeed Insights erreicht eine geschützte Vorschau nicht (Platzhalter Nr. 1). Mit Preview-Variablen (D) schreibt die Vorschau in dieselbe Datenbank und schickt echte Mails; Besuche mit Zustimmung zählen nicht in Google Analytics, weil die Seite die echte Kennung nur auf webgipfel.com lädt. Der tägliche Aufruf läuft nur in der Produktion.

### E1. Auf der Vercel-Vorschau prüfen (vor dem Live-Gang)

- [ ] `/kontakt`, `/kontakt/danke` und `/ihr-projekt` aufrufen (lokal liefert die Vorschau `/kontakt` anders aus als Vercel).
- [ ] Weiterleitungen: `/en/kontakt`, `/en/kontakt.html`, `/en/leistungen`, `/en/webdesign`, `/en/ihr-projekt`, `/en/impressum` und `/en/datenschutz` führen mit 308 auf die neuen englischen Adressen (die Form mit `.html` in zwei Sprüngen). Seit Phase 6 auch dieselben sechs mit Schrägstrich am Ende (`/en/kontakt/` usw.).
- [ ] `/projekte`, `/en/projects`, `/en/projects/mat-elektrotechnik`, `/en/contact` und `/en/contact/thanks` liefern 200 (Datei neben gleichnamigem Ordner); `/index.html#faq` landet auf `/faq`; `/index.html` und `/en/index.html` führen auf `/` bzw. `/en/`.
- [ ] Mit Schrägstrich am Ende: `/about/`, `/projekte/`, `/kontakt/`, `/en/projects/`, `/en/contact/` zeigen dieselbe Seite oder 404, aber nie eine Dateiliste.
- [ ] `/llms.txt`, `/robots.txt` und `/sitemap.xml` sind abrufbar.
- [ ] `.vercelignore` greift (die Doku sagt nicht ausdrücklich, dass es bei Auslieferung aus Git gilt): `/planung/neuaufbau/Gesamtplan.md`, `/quelle/seiten/index.html`, `/werkzeug/bauen.mjs`, `/supabase/schema.sql`, `/stilprobe/`, `/Bildquellen.md`, `/PRODUCT.md`, `/brag-output/`, `/assets/fonts/inter-tight-latin.woff2` und `/assets/video/kontakt-isar.mp4` liefern 404.
- [ ] `/api/_wissen.md` und `/api/_meldung.js` liefern keinen Inhalt (404).
- [ ] Kopfzeilen: `curl -I` auf `/`, `/ihr-projekt` und `/api/wach` zeigt `Content-Security-Policy: frame-ancestors 'self'`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy` und `Permissions-Policy` (die lokale Vorschau setzt sie nicht). Steht dort kein `Strict-Transport-Security`, Claude Bescheid geben.
- [ ] Kaputtes JSON an `/api/frage` und `/api/anmelden` (zum Beispiel `curl -X POST -H 'Content-Type: application/json' -H 'Origin: <Vorschau-Adresse>' --data '{kaputt'`): Antwort 400, nicht 500 (seit Phase 6).
- [ ] Fehler-Mail: auf der Vorschau einmal unter „Ihr Projekt“ anmelden, während `SUPABASE_URL` dort fehlt oder falsch ist. Erwartet: freundliche Störungsmeldung, kurz danach eine Fehler-Mail an `CONTACT_TO` (prüft, dass Vercel die Meldung nicht abbricht). Zwei Wege, je nach Ergebnis aus D. Gelten die Variablen noch nicht für „Preview“: nur die Resend-Werte für „Preview“ setzen; dann fehlt `SUPABASE_URL`, und die Mail nennt den Code `supabase-fehlt`. Gelten sie schon für „Preview“: den gemeinsamen Eintrag **nicht ändern**, sondern einen eigenen Eintrag `SUPABASE_URL` nur für „Preview“ und nur für den Branch `neuaufbau` anlegen, mit einer ausgedachten Adresse (zum Beispiel `https://probe.invalid`); dann nennt die Mail den Code `verbindung`. In beiden Fällen nach jeder Änderung an Variablen die Vorschau neu ausliefern („Deployments“ → letzter Stand → „Redeploy“), denn Änderungen gelten nur für neue Auslieferungen. Hinterher den Probe-Eintrag löschen und noch einmal neu ausliefern (berichtigt nach der Schlussprüfung von Phase 6).
- [ ] Fehler-Mail im Hintergrund (Nachprüfer N1, berichtigt nach der Schlussprüfung von Phase 6): Den bestehenden Eintrag `ANTHROPIC_API_KEY` **nicht ändern**. Gespeicherte geheime Werte zeigt Vercel nicht mehr an, und der Eintrag kann auch für die echte Seite gelten. Stattdessen einen neuen Eintrag `ANTHROPIC_API_KEY` nur für „Preview“ und nur für den Branch `neuaufbau` anlegen, mit einem ausgedachten Wert (zum Beispiel `falsch-probe`). Ein Eintrag für einen Branch geht dem allgemeinen vor (vercel.com/docs/environment-variables). Dann die Vorschau neu ausliefern („Deployments“ → letzter Stand → „Redeploy“) und dem Assistenten eine Frage stellen, die so noch niemand gestellt hat (sonst kommt die Antwort aus dem Zwischenspeicher, und Claude wird gar nicht gefragt). Erwartet: eine Fehler-Mail, in der beim KI-Assistenten der Code `claude-schluessel-ungueltig` steht. Danach den Probe-Eintrag löschen und die Vorschau noch einmal neu ausliefern.
- [ ] Absender-Kennung (Prüfer P4): Die Begrenzung je Absender in Kontakt, Assistent und Anmeldung liest `x-real-ip` bzw. `x-forwarded-for`. Im Vercel-Log einer Probe-Anfrage nachsehen, dass dort die eigene Adresse steht und nicht ein selbst mitgeschickter Wert (Claude prüft es mit `curl` und einer ausgedachten Kopfzeile).
- [ ] Kontaktformular ohne JavaScript (Aufräum-Agent): im Browser JavaScript ausschalten, `/kontakt` absenden. Lokal antwortet die Seite mit 415 und einer Hinweisseite mit der E-Mail-Adresse; auf Vercel muss es genauso sein.
- [ ] Assistent: eine lange Antwort mitten im Schreiben mit „Neues Gespräch“ abbrechen und im Vercel-Log nachsehen, ob die Zeile „Assistent: …“ trotzdem bis zum Ende kommt. Wenn ja, läuft die Anfrage an Claude weiter (höchstens 27 s); Claude entscheidet dann mit Maxi, ob `supportsCancellation` in `vercel.json` kommt (Prüfer P4).
- [ ] Eine Probe-Anfrage auf Deutsch und eine über `/en/contact`: Mail an webgipfel, Bestätigung (englisch auf Englisch), Zeile in `kontakt_zaehlung`, Ende auf der Danke-Seite.
- [ ] Die Prüffragen an den Assistenten stellen (Liste in `supabase/LIESMICH.md`, Abschnitt „Prüffragen“), auf Deutsch und auf `/en/assistant` auf Englisch: keine Preise, keine Dauer, kein „wir“, Designreferenzen nie als Kundenarbeit, Folgefragen funktionieren. Die Wissensdatei hat sich in Phase 6 noch einmal geändert.
- [ ] Im Browser-Tab und als Lesezeichen erscheint das neue Zeichen (Logo C), nicht mehr der Berg mit „W“.
- [ ] Sobald die Calendly-Adresse eingetragen ist: einen Probe-Termin auf iPhone und Android buchen und wieder absagen.

### E2. Gleich nach dem Umschalten prüfen (geht vorher nicht)

- [ ] Die Live-Seite durchklicken: Startseite, eine Leistungsseite, Kontakt, Assistent, Anmeldung, Englisch (`16-Umsetzung.md`, „Umschalten“).
- [ ] Google Analytics mit der echten Kennung: unter „Echtzeit“ prüfen, ob ein eigener Besuch mit Zustimmung ankommt, und nach einem Probe-Termin, ob `termin_gebucht` ankommt.
- [ ] Täglicher Aufruf: siehe F („Observability“ → „Cron Jobs“, am Tag danach die Logs).
- [ ] Ausfall-Warnung: die Prüfaufträge beim Prüfdienst einrichten (F).
- [ ] In der Search Console die neue Sitemap `https://www.webgipfel.com/sitemap.xml` einreichen.
- [ ] `curl -I https://www.webgipfel.com/en/kontakt` (und die anderen fünf, auch mit Schrägstrich): 308 auf die neuen Adressen.
- [ ] PageSpeed Insights am Handy und am Rechner für die Startseite, `/kontakt` und `/datenschutz`; den Wert für Nr. 1 eintragen, falls er nicht schon auf der Vorschau gemessen wurde.
- [ ] Geteilte Links in WhatsApp, LinkedIn und iMessage: Das Vorschaubild steht in der richtigen Sprache.

### Notfall: zurück auf die alte Seite (Tarif Hobby, nach vercel.com/docs/instant-rollback, Prüfer P6)

`16-Umsetzung.md` sagt: „Bei einem größeren Fehler schaltet Vercel auf die vorige Version zurück.“ Im Tarif Hobby gilt dabei:

- [ ] **Vor dem Umschalten** die Kennung (ID) der letzten Produktion der alten Seite notieren (Vercel → „Deployments“).
- Instant Rollback geht nur auf die unmittelbar vorige Produktion. Ist nach dem Umschalten schon ein zweiter Stand live gegangen (zum Beispiel ein schneller Fix), erreicht man die alte Seite so nicht mehr. Dann die notierte Produktion in den Deployments mit „Promote“ zurückholen, oder die Übernahme rückgängig machen: `git revert -m 1 <Merge-Commit>` auf `main` und normal pushen, nie mit `--force` (nur auf Maxis Ja; `Abnahme.md`, Abschnitt 7).
- Nach einem Rollback ist die automatische Zuweisung aus: Neue Pushes auf `main` gehen erst wieder live, wenn ein Stand mit „Promote“ freigegeben wird.
- Der Rollback setzt die Cron-Einstellung des Ziels ein. Die alte Seite hat keinen Cron, also fällt der tägliche Aufruf `/api/wach` weg, und der Prüfdienst meldet „überfällig“.
- Der alten Seite fehlen die Weiterleitungen und alle neuen Adressen (zum Beispiel `/webdesign`, `/en/services`); sie liefern dann 404.
- In den ersten 48 Stunden nach dem Umschalten Fixes bündeln, damit der Weg zurück kurz bleibt.

---

Offene Fragen an Maxi, die keine Konto-Aufgaben sind (zum Beispiel Speicherdauern, Pflichtfeld Unternehmen, Texte der Bestätigungsmail), stehen im Bericht der Korrektur von Phase 4 und in `Neuaufbau/Platzhalter.md`.

## F. Überwachung (neu in Phase 5, 16.12.2026)

Was überwacht wird, welche Mail wann kommt und was dann zu tun ist: `Neuaufbau/Ueberwachung.md`.

**Beim Live-Gang entsteht von selbst (nichts zu tun):** Vercel liest den Eintrag `crons` in `vercel.json` und ruft `/api/wach` jeden Tag zwischen 5:00 und 5:59 Uhr UTC auf (6 bis 7 Uhr in München, im Sommer 7 bis 8 Uhr). Das hält Supabase wach und verschickt, falls nötig, die gesammelte Fehler-Mail. Das gibt es nur in der Produktion, nicht in der Vorschau. Die Fehler-Mails benutzen die vorhandenen Resend-Werte und gehen an `CONTACT_TO`, höchstens drei am Tag.

- [ ] **KONTO Supabase:** `supabase/ueberwachung.sql` im SQL Editor ausführen, danach `supabase/rechte-nachschaerfen.sql` noch einmal (Anleitung `supabase/LIESMICH.md`, Abschnitt „Überwachung“). Geht schon vor dem Live-Gang; die heutige Seite merkt nichts.
- [ ] **KONTO Vercel, nach dem Live-Gang:** „Observability“ → „Schedules“ → „Cron Jobs“: Steht dort `/api/wach` mit `0 5 * * *`? Am Tag danach „View Logs“: Antwort 200. Den Knopf „Disable Cron Jobs“ nicht drücken.
- [ ] **KONTO Vercel, vor dem Live-Gang (seit der Korrektur von Phase 5 Pflicht):** neue Umgebungsvariable `CRON_SECRET` für „Production“ anlegen: eine zufällige Zeichenfolge aus Buchstaben und Ziffern, mindestens 16 Zeichen, ohne Leerzeichen am Anfang oder Ende. Danach neu bereitstellen („Redeploy“). Dann darf nur Vercel den täglichen Aufruf auslösen. **Ohne die Variable** läuft nur ein Notlauf: Supabase bleibt wach, aber der tägliche Lauf wird nicht vermerkt, `/api/wach` meldet „überfällig“ (der Prüfdienst schlägt an), und jeden Tag kommt eine Fehler-Mail mit dem Code `cron-secret-fehlt`. So kann niemand mit einer gefälschten Kennung einen ausgefallenen Cron verdecken (`Ueberwachung.md`, „Sicherheit“). Den Wert nirgends in Dateien schreiben.
- [ ] **KONTO Prüfdienst (Ausfall-Warnung), Empfehlung UptimeRobot, Tarif „Free“:** Konto anlegen mit der Adresse, an die Warnungen gehen sollen (Vorschlag: webgipfel51@gmail.com). Kostenlos, gewerbliche Nutzung erlaubt.
  - [ ] Prüfauftrag 1: Art „HTTP(s)“, Adresse `https://www.webgipfel.com/`, alle 5 Minuten, Warnung per Mail. Kann gleich zum Live-Gang laufen.
  - [ ] Prüfauftrag 2: Art „HTTP(s)“, Adresse `https://www.webgipfel.com/api/wach`, alle 5 Minuten, Warnung per Mail. Erst einrichten, wenn `ueberwachung.sql` gelaufen ist und der erste tägliche Aufruf vorbei ist (am Tag nach dem Live-Gang, nach 8 Uhr). Vorher meldet die Adresse „überfällig“.
  - [ ] Vertrag zur Auftragsverarbeitung (DPA) bei UptimeRobot anfordern oder abschließen (uptimerobot.com/dpa) und zu den anderen Verträgen legen (Abschnitt C).
  - [ ] Claude den Namen und die Anschrift des Dienstes sagen. Dann kommt er in die Datenschutzerklärung, deutsch und englisch (Platzhalter Nr. 30).

## G. Was sich beim Zusammenführen und Ausliefern von selbst ändert (Stand 16.12.2026, nach Phase 6)

Sobald der Branch `neuaufbau` in `main` kommt und Vercel ausliefert (nur auf Maxis Ja), passiert ohne weiteres Zutun:

- **Weiterleitungen:** Zwölf dauerhafte Weiterleitungen (308) sind sofort aktiv, je eine ohne und eine mit Schrägstrich am Ende (seit Phase 6): `/en/leistungen` → `/en/services`, `/en/webdesign` → `/en/web-design`, `/en/kontakt` → `/en/contact`, `/en/ihr-projekt` → `/en/your-project`, `/en/impressum` → `/en/legal-notice`, `/en/datenschutz` → `/en/privacy`. Alte Sprungziele der Startseite (`/#faq`, `/#kontakt` …) führt `site.js` auf die neuen Seiten.
- **Täglicher Aufruf:** Vercel ruft `/api/wach` jeden Tag zwischen 5:00 und 5:59 Uhr UTC auf (nur in der Produktion). Mit `CRON_SECRET` ist das der volle Lauf (Supabase wach, Zeit vermerkt, Sammelmail); ohne `CRON_SECRET` nur der Notlauf mit täglicher Mail `cron-secret-fehlt` (F).
- **Neue Funktionen und Adressen:** `/api/wach` (öffentlich, liefert nur `{"stand":"in-ordnung"}` oder `{"stand":"ueberfaellig"}`); 23 englische Seiten unter `/en/` (die alten englischen Seiten liegen in `~/Archiv/webgipfel-neubau/phase5-alte-englische-seiten/`); `api/_meldung.js` ist eine Hilfsdatei (Vercel macht aus Dateien mit `_` am Anfang keine Adresse).
- **Mails aus der Live-Umgebung:** Fehler-Mails an `CONTACT_TO` (höchstens drei am Tag, Absender `CONTACT_FROM`), sobald Kontakt, Kundenbereich, Assistent oder der tägliche Aufruf scheitern. Englische Anfragen bekommen die englische Bestätigungsmail.
- **Neue öffentliche Dateien:** `/llms.txt` (Kurzbeschreibung für KI-Suchen, Deutsch und Englisch), `sitemap.xml` mit 42 Adressen und Sprachverweisen; `robots.txt` sperrt jetzt `/api/` für Suchmaschinen.
- **Die Wissensdatei des Assistenten** (`api/_wissen.md`) ist neu (englische Begriffe angeglichen; in Phase 6 noch einmal geändert: ohne „Technik auf aktuellem Stand“, mit Website und SEO für MAT, Hinweis auf beide Sprachen und auf vergessene Passwörter). Gespeicherte Antworten zum alten Stand verfallen von selbst, weil sich ihre Prüfsumme ändert.
- **Nötige Variablen:** die sechs vorhandenen (D) und neu `CRON_SECRET` (F). Ohne Resend-Werte keine Mails, ohne Supabase-Werte keine Zählung, kein Kundenbereich und kein Wachhalten.
- **Reihenfolge der SQL-Dateien** (Anleitung `website/supabase/LIESMICH.md`): `schema.sql` (gibt es schon) → `assistent.sql`, `kundenbereich-projektstand.sql`, `kontakt-zaehlung.sql`, `ueberwachung.sql` (in beliebiger Reihenfolge) → `rechte-nachschaerfen.sql` als letzte. Alle Dateien lassen sich mehrfach ausführen und vertragen sich mit der heutigen Live-Seite; am besten vor dem Zusammenführen ausführen. Fehlt `ueberwachung.sql` beim Live-Gang, hält der tägliche Aufruf Supabase über eine Ersatz-Abfrage wach und meldet einmal am Tag `datenbank-funktion-fehlt`.
- **Neu in Phase 6:** Im Wurzelordner liegen die Symbole mit dem neuen Zeichen (`favicon.ico`, `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`); Browser und Google zeigen danach Logo C. `.vercelignore` schließt 62 unbenutzte Bilder und Videos, die alte Schrift Inter Tight und die `.gitignore`-Dateien aus. Im Kundenbereich antwortet eine Sperre nach Fehlversuchen jetzt wie ein falsches Passwort (mit dem Hinweis auf die 15 Minuten), damit niemand erkennt, ob es einen Benutzernamen gibt. Kaputte Anfragen an Assistent und Anmeldung enden mit 400 statt mit einem Absturz.
- **SQL in Phase 6 geändert (noch nirgends ausgeführt):** `schema.sql` und `kundenbereich.sql` geben `service_role` nur noch die eigenen Zähler statt aller Zähler im Schema (dort können Tabellen anderer Vorhaben liegen). `kontakt-zaehlung.sql` und `ueberwachung.sql` nehmen `service_role` das direkte Ändern und Löschen bzw. Schreiben. Beide gehören ohnehin zu den Dateien, die vor dem Live-Gang laufen (A); die Reihenfolge bleibt.

## H. Nur Maxi und Aleks (keine Konten; Gesamtplan 18, `16-Umsetzung.md`, Prüfer P1)

Diese Aufgaben fehlten bis Phase 6 in den Unterlagen. Fristen laut Plan; Live-Gang spätestens Ende Januar 2027.

- [ ] Aleks stimmt Logo C, der Schrift Host Grotesk und dem 3D-Einstieg zu (Maxi hat am 15.12.2026 bestätigt).
- [ ] Logo C vor dem Live-Gang prüfen: Bildersuche und Blick ins Markenregister (DPMA, EUIPO).
- [ ] Gemeinsame Freigabe aller Abschnitte der Seite (Prüfliste vor dem Umschalten, Punkt 1).
- [ ] Tests auf echten Geräten: iPhone, Android, Mac, Windows (Punkt 2). Bogen zum Abhaken: `Geraete-Testbogen.md`.
- [ ] Rechtsform, Gewerbe und Umsatzsteuer klären (bis Anfang Januar; Impressum Nr. 19 bis 21).
- [ ] Anwaltstermin vereinbaren (Prüfung etwa 18. bis 24.1.), Unterlage `Recht/Pruefliste-Anwalt.md`.
- [ ] Interner Ablauf nach einer Anfrage, spätestens Mitte Januar: Wer antwortet innerhalb von 24 Stunden, wer schickt das Angebot innerhalb einer Woche nach dem Erstgespräch?
- [ ] Interne Preise (Untergrenzen, Betreuungspakete mit Anzahl, Namen, Preisen), spätestens Mitte Januar. Auf der Seite stehen keine Preise.
- [ ] Wer pflegt den Projektstand im Kundenbereich „Ihr Projekt“ (A, Supabase)?
- [ ] Wer schaut wöchentlich auf die Zahlen (Anfragen, Google, Ladezeit; `Messung.md`)?
- [ ] Neue Team-Fotos machen (bis Anfang Januar; die KI-Porträts gelten nur übergangsweise).
- [ ] Material von MAT anfragen: Ausgangslage, Bilder, Zitat mit Foto (Platzhalter Nr. 2 bis 4). Für Zitat, Foto und Fallstudie die Vorlage `Recht/Einwilligung-Vorlage.md` benutzen; der Anwalt prüft sie (`Recht/Pruefliste-Anwalt.md`, Punkt 8).
- [ ] Die markierten Platzhalter mit Claude durchgehen, bis die Liste leer ist (Punkt 12; Stand: 386 Markierungen auf den gebauten Seiten, 193 je Sprache, Nr. 1 bis 31).
- [ ] Die englischen Texte einmal von einem Menschen mit sehr gutem Englisch lesen lassen, mindestens `/en/`, `/en/services`, `/en/contact` und zwei Leistungsseiten, und die Suchbegriffe der englischen Seiten bestätigen (`Englisch-Glossar.md`, Abschnitt 4; Prüfer P3).
- [ ] Entscheiden, ob `planung/` im öffentlichen Repository stehen darf (E, „Vor dem ersten Push“).
- [ ] Beim Umschalten: Git-Markierung `alte-seite-2026` und eine Kopie der alten Seite in `~/Archiv` (macht die Leitung auf Maxis Ja).
- [ ] Ankündigung vorbereiten: LinkedIn, Instagram, Launch-Video, Mail an Kunden und Kontakte.
- [ ] Später: eigene E-Mail-Domain statt `webgipfel51@gmail.com`.
