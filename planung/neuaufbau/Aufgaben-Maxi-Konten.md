# Aufgaben für Maxi in den Konten

Stand 16.12.2026 (nach der Korrektur von Phase 5; vorher 15.12.2026 nach Phase 4). Diese Liste enthält nur, was niemand außer Maxi tun kann, weil es in einem Konto passiert (Supabase, Resend, Vercel, Anthropic, Calendly, Google). Kein Agent hat ein Konto geöffnet, etwas eingestellt oder einen Schlüssel angelegt. In dieser Datei stehen nur Namen von Einstellungen, nie Schlüssel oder Passwörter.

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
- [ ] Tarif und Grenzen prüfen (wie viele Mails am Tag und im Monat) und, falls angeboten, eine Warnung per Mail einschalten, wenn das Kontingent fast erreicht ist. Hinweis: Die neue Seite schickt ab 30 Anfragen in 24 Stunden keine Bestätigungen mehr; die Mail an webgipfel hat immer Vorrang.
- [ ] Nachsehen, wie lange Resend die Versanddaten aufbewahrt, und Claude den Wert sagen (er kommt in die Datenschutzerklärung, Platzhalter Nr. 24).

### Anthropic (KI-Assistent)

- [ ] In der Claude Console eine monatliche Ausgabengrenze einstellen und eine Warnung per Mail einschalten („Limits“ bzw. „Usage limits“ und „Billing“). Das ist der eigentliche Schutz gegen hohe Kosten; die Begrenzung auf der Seite gilt nur je Server-Instanz. Grobe Schätzung: ein Gespräch mit fünf Fragen kostet etwa 2 bis 3 Cent.
- [ ] Die aktuellen Bedingungen von Anthropic zu Training und Aufbewahrung nachlesen und mit dem Satz in der Datenschutzerklärung abgleichen (Platzhalter Nr. 27).

### Calendly (Erstgespräch)

- [ ] Konto anlegen oder das vorhandene nehmen. Termin-Art „Kostenloses Erstgespräch, 30 Minuten“ anlegen: per Video, Telefon oder persönlich in München.
- [ ] Prüfen, ob der Tarif Termine mal mit einem, mal mit beiden Gründern erlaubt (Gesamtplan 11). Ob ein bezahlter Tarif nötig ist, entscheidet Maxi.
- [ ] Die Adresse der Termin-Art (beginnt mit `https://calendly.com/`) an Claude geben. Claude trägt sie in `quelle/seiten/kontakt.html` ein (Platzhalter Nr. 22). **Ohne diese Adresse kein Live-Gang.** Bis dahin zeigt der Weg „Kostenloses Erstgespräch“ statt des Kalenders die E-Mail-Adresse.
- [ ] Die Anschrift von Calendly aus den Vertragsbedingungen heraussuchen (Platzhalter Nr. 23).

### Google Analytics (Property `G-YQFL0BZYLS`, dieselbe wie heute)

Schritt für Schritt in `Neuaufbau/Messung.md`. Kurz:

- [ ] Datenaufbewahrung auf 2 Monate stellen („Verwaltung“ → „Datenerfassung und -änderung“ → „Datenaufbewahrung“). Danach entfernt Claude die Markierung Nr. 25 in der Datenschutzerklärung.
- [ ] Google Signale aus, detaillierte Standort- und Gerätedaten aus.
- [ ] In den „Optimierten Analysen“ die Formularinteraktionen ausschalten (die Seite meldet die Schritte selbst).
- [ ] Eigene Dimension „Formularschritt“ für den Parameter `schritt` anlegen.
- [ ] `anfrage_gesendet` und `termin_gebucht` als Schlüsselereignis markieren (geht, sobald die Ereignisse einmal angekommen sind, oder vorab mit genau diesem Namen).
- [ ] Die Bedingungen zur Datenverarbeitung in Google Analytics prüfen und annehmen.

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

- [ ] Prüfen, dass alle sechs für „Production“ gesetzt sind (Vercel → Projekt → „Settings“ → „Environment Variables“), dazu `CRON_SECRET` (F).
- [ ] Soll die Vorschau des Branches `neuaufbau` vor dem Live-Gang echt getestet werden (Mails, Assistent, Kundenbereich): dieselben sechs auch für „Preview“ setzen. Sonst antworten dort Kontakt, Assistent und Kundenbereich mit einer freundlichen Störungsmeldung. **Achtung:** Mit diesen Werten schickt auch die Vorschau Fehler-Mails an `CONTACT_TO`; sie zählen in dieselbe Tabelle (`ueberwachung_fehler`) und dasselbe Mail-Fenster wie die Live-Seite (höchstens drei Mails am Tag für beide zusammen). `CRON_SECRET` braucht die Vorschau nicht, Vercel ruft dort keinen Cron auf.
- [ ] `CONTACT_FROM` umstellen, sobald die Domain in Resend bestätigt ist (siehe A).

## E. Beim Live-Gang (mit Claude zusammen)

- [ ] Auf der Vercel-Vorschau einmal `/kontakt`, `/kontakt/danke` und `/ihr-projekt` aufrufen (lokal liefert die Vorschau `/kontakt` anders aus als Vercel).
- [ ] Auf der Vercel-Vorschau (neu in Phase 5, lokal geprüft, auf Vercel noch nicht): `/en/kontakt`, `/en/kontakt.html`, `/en/leistungen`, `/en/webdesign`, `/en/ihr-projekt`, `/en/impressum` und `/en/datenschutz` führen mit 308 auf die neuen englischen Adressen (die Form mit `.html` in zwei Sprüngen); `/projekte`, `/en/projects`, `/en/projects/mat-elektrotechnik`, `/en/contact` und `/en/contact/thanks` liefern 200 (Datei neben gleichnamigem Ordner); `/index.html#faq` landet auf `/faq`; `/llms.txt`, `/robots.txt` und `/sitemap.xml` sind abrufbar.
- [ ] Eine Probe-Anfrage auch über `/en/contact`: Die englische Bestätigung kommt an, die Seite endet auf `/en/contact/thanks`.
- [ ] Eine echte Probe-Anfrage an die eigene Adresse schicken: Kommt die Mail an webgipfel an, kommt die Bestätigung, steht eine Zeile in `kontakt_zaehlung`?
- [ ] Einen Probe-Termin in Calendly buchen und in Google Analytics unter „Echtzeit“ prüfen, ob `termin_gebucht` ankommt (nur mit Zustimmung im Cookie-Fenster).
- [ ] Prüfen, dass `https://www.webgipfel.com/api/_wissen.md` **nicht** abrufbar ist (die Wissensdatei des Assistenten soll nur der Server lesen).
- [ ] Die Prüffragen an den Assistenten stellen (Liste in `supabase/LIESMICH.md`, Abschnitt „Prüffragen“) und die Antworten lesen: keine Preise, Designreferenzen nie als Kundenarbeit, Folgefragen funktionieren.
- [ ] In Google Analytics unter „Echtzeit“ prüfen, ob ein eigener Besuch mit Zustimmung ankommt.
- [ ] In der Search Console die neue Sitemap `https://www.webgipfel.com/sitemap.xml` einreichen.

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

## G. Was sich beim Zusammenführen und Ausliefern von selbst ändert (Stand 16.12.2026, nach Phase 5)

Sobald der Branch `neuaufbau` in `main` kommt und Vercel ausliefert (nur auf Maxis Ja), passiert ohne weiteres Zutun:

- **Weiterleitungen:** Sechs dauerhafte Weiterleitungen (308) sind sofort aktiv: `/en/leistungen` → `/en/services`, `/en/webdesign` → `/en/web-design`, `/en/kontakt` → `/en/contact`, `/en/ihr-projekt` → `/en/your-project`, `/en/impressum` → `/en/legal-notice`, `/en/datenschutz` → `/en/privacy`. Alte Sprungziele der Startseite (`/#faq`, `/#kontakt` …) führt `site.js` auf die neuen Seiten.
- **Täglicher Aufruf:** Vercel ruft `/api/wach` jeden Tag zwischen 5:00 und 5:59 Uhr UTC auf (nur in der Produktion). Mit `CRON_SECRET` ist das der volle Lauf (Supabase wach, Zeit vermerkt, Sammelmail); ohne `CRON_SECRET` nur der Notlauf mit täglicher Mail `cron-secret-fehlt` (F).
- **Neue Funktionen und Adressen:** `/api/wach` (öffentlich, liefert nur `{"stand":"in-ordnung"}` oder `{"stand":"ueberfaellig"}`); 23 englische Seiten unter `/en/` (die alten englischen Seiten liegen in `~/Archiv/webgipfel-neubau/phase5-alte-englische-seiten/`); `api/_meldung.js` ist eine Hilfsdatei (Vercel macht aus Dateien mit `_` am Anfang keine Adresse).
- **Mails aus der Live-Umgebung:** Fehler-Mails an `CONTACT_TO` (höchstens drei am Tag, Absender `CONTACT_FROM`), sobald Kontakt, Kundenbereich, Assistent oder der tägliche Aufruf scheitern. Englische Anfragen bekommen die englische Bestätigungsmail.
- **Neue öffentliche Dateien:** `/llms.txt` (Kurzbeschreibung für KI-Suchen, Deutsch und Englisch), `sitemap.xml` mit 42 Adressen und Sprachverweisen; `robots.txt` sperrt jetzt `/api/` für Suchmaschinen.
- **Die Wissensdatei des Assistenten** (`api/_wissen.md`) ist neu (englische Begriffe angeglichen). Gespeicherte Antworten zum alten Stand verfallen von selbst, weil sich ihre Prüfsumme ändert.
- **Nötige Variablen:** die sechs vorhandenen (D) und neu `CRON_SECRET` (F). Ohne Resend-Werte keine Mails, ohne Supabase-Werte keine Zählung, kein Kundenbereich und kein Wachhalten.
- **Reihenfolge der SQL-Dateien** (Anleitung `website/supabase/LIESMICH.md`): `schema.sql` (gibt es schon) → `assistent.sql`, `kundenbereich-projektstand.sql`, `kontakt-zaehlung.sql`, `ueberwachung.sql` (in beliebiger Reihenfolge) → `rechte-nachschaerfen.sql` als letzte. Alle Dateien lassen sich mehrfach ausführen und vertragen sich mit der heutigen Live-Seite; am besten vor dem Zusammenführen ausführen. Fehlt `ueberwachung.sql` beim Live-Gang, hält der tägliche Aufruf Supabase über eine Ersatz-Abfrage wach und meldet einmal am Tag `datenbank-funktion-fehlt`.
