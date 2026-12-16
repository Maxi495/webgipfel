# Überwachung der Website

Stand 16.12.2026 (Phase 5, Agent TU; Korrektur Phase 5: Notlauf ohne `CRON_SECRET`, Grenze „Mail gescheitert“; Korrektur Phase 6: Meldung vor der Antwort, IPv6-Begrenzung, Notfall). Gilt für die neue Seite ab dem Live-Gang. Aufgaben in den Konten: `Aufgaben-Maxi-Konten.md`, Abschnitt F. Technik: `website/api/_meldung.js`, `website/api/wach.js`, `website/supabase/ueberwachung.sql`.

## Kurz

Drei Dinge passen auf die Seite auf:

1. **Täglicher Aufruf** (`/api/wach`): Vercel ruft die Seite einmal am Tag auf, und die Seite stellt eine kleine Abfrage an Supabase. So pausiert die Datenbank im kostenlosen Tarif nicht (Supabase pausiert Projekte, die eine Weile nichts tun).
2. **Fehler-Meldungen per Mail:** Scheitern Formular, Anmeldung „Ihr Projekt“, KI-Assistent oder der tägliche Aufruf, kommt eine kurze Mail an `CONTACT_TO` (heute webgipfel51@gmail.com). Gebündelt: höchstens eine Mail alle acht Stunden.
3. **Ausfall-Warnung:** Ein Prüfdienst (Empfehlung: UptimeRobot, unten) ruft alle fünf Minuten die Startseite und `/api/wach` ab und schickt eine Mail, wenn etwas nicht antwortet.

Keine dieser Mails enthält Daten von Besuchern: nur welche Funktion, welche Art Fehler (ein fester Code), wie oft und wann.

## Was beim Live-Gang von selbst entsteht

- **Der tägliche Aufruf.** `vercel.json` enthält `"crons": [{ "path": "/api/wach", "schedule": "0 5 * * *" }]`. Sobald die neue Seite die Produktion ist, ruft Vercel `/api/wach` jeden Tag zwischen 5:00 und 5:59 Uhr UTC auf (in München 6 bis 7 Uhr, im Sommer 7 bis 8 Uhr). Im kostenlosen Tarif geht nur „einmal am Tag“ und nur „irgendwann in der Stunde“. In der Vorschau des Branches `neuaufbau` läuft nichts, Vercel ruft Cron-Jobs nur in der Produktion auf.
- **Die Fehler-Meldungen.** Sie benutzen die vorhandenen Variablen `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`. Nichts einzurichten.
- **Nicht von selbst:** die SQL-Datei `supabase/ueberwachung.sql` (Maxi führt sie aus), der Prüfdienst (Maxi richtet ihn ein) und die Variable `CRON_SECRET` (seit der Korrektur von Phase 5 vor dem Live-Gang nötig, siehe „Sicherheit“).

Ansehen: Vercel → Projekt → „Observability“ → „Schedules“ → Reiter „Cron Jobs“. Dort steht `/api/wach` mit `0 5 * * *`; „View Logs“ zeigt jeden Aufruf. Antwort 200 heißt: Supabase hat geantwortet.

## Welche Mail kommt wann

| Mail | Von | Wann | Was tun |
|---|---|---|---|
| „webgipfel.com: Fehler-Meldung“ | Resend, an `CONTACT_TO` | Beim ersten Fehler sofort. Weitere Fehler werden gezählt und kommen gesammelt in der nächsten Mail: frühestens im nächsten Acht-Stunden-Fenster (0 bis 8, 8 bis 16, 16 bis 24 Uhr), spätestens mit dem täglichen Aufruf am nächsten Morgen. Höchstens drei am Tag. | Code in der Tabelle unten nachsehen. |
| „webgipfel.com: Fehler-Meldung (ohne Datenbank)“ | Resend | Wie oben, wenn Supabase nicht antwortet oder `ueberwachung.sql` fehlt. Dann zählt jeder Server für sich (höchstens eine Mail je Stunde und Server); Resend verschickt trotzdem höchstens eine je Fenster. | Erst Supabase prüfen (Code `tabelle-fehlt`: SQL-Datei ausführen). |
| Warnung des Prüfdienstes zur Startseite | Prüfdienst | Die Seite antwortet nicht oder mit einem Fehler. | Vercel-Status und Vercel-Projekt ansehen („Deployments“, „Logs“). Bei einem größeren Fehler nach dem Live-Gang: zurück auf die alte Seite (Gesamtplan 17). |
| Warnung des Prüfdienstes zu `/api/wach` | Prüfdienst | Der tägliche Aufruf ist seit mehr als 50 Stunden nicht gelaufen, oder Supabase antwortet nicht. Ein einzelner ausgefallener Tag löst noch nichts aus (Vercel liefert Cron-Aufrufe ohne Gewähr). | Vercel → Cron Jobs: Ist `/api/wach` da und nicht abgeschaltet? Logs ansehen. Supabase-Dashboard: Ist das Projekt pausiert? Dann „Restore“. |
| Entwarnung des Prüfdienstes | Prüfdienst | Alles antwortet wieder. | Nichts. |

## Die Codes in der Fehler-Mail

Jede Zeile der Mail sieht so aus: `Formular (api/kontakt): mail-resend-500-application_error, 3-mal, zuerst 16.12.2026, 14:02, zuletzt 16.12.2026, 14:30`. Die Zahl hinter `resend-` oder `supabase-` ist die Antwort des Dienstes (zum Beispiel 401 = Schlüssel falsch, 403 = nicht erlaubt, 404 = fehlt, 429 = Grenze erreicht, 500 bis 599 = Störung beim Dienst).

| Funktion | Code | Bedeutung | Was tun |
|---|---|---|---|
| Formular | `mail-resend-…`, `mail-resend-zeitlimit`, `mail-resend-verbindung` | **Die Anfrage ist nicht bei webgipfel angekommen.** Der Besucher hat eine Störungsmeldung mit der E-Mail-Adresse gesehen. | Sofort: Resend-Dashboard (Schlüssel gültig? Tagesgrenze 100 Mails erreicht? Code 429), status.resend.com. |
| Formular | `bestaetigung-resend-403-validation_error` | Die Anfrage kam an, aber die Bestätigung an den Kunden nicht: Die Absender-Domain ist in Resend nicht bestätigt. | Domain in Resend bestätigen (Aufgaben A), `CONTACT_FROM` umstellen. |
| Formular | `bestaetigung-…` (andere) | Bestätigung an den Kunden gescheitert; die Anfrage selbst kam an. | Resend-Dashboard ansehen. |
| Formular | `deckel-bestaetigungen` | Mehr als 30 Anfragen in 24 Stunden. Bestätigungen pausieren, damit Spam das Mail-Kontingent nicht aufbraucht. | Postfach ansehen: Spam oder echte Anfragen? |
| Formular | `zaehlung-supabase-tabelle-fehlt`, `zaehlung-supabase-…` | Die Anfrage kam an, wurde aber nicht gezählt. | `…-tabelle-fehlt`: `kontakt-zaehlung.sql` ausführen. Sonst Supabase prüfen. |
| Anmeldung | `supabase-fehlt` | `SUPABASE_URL` oder `SUPABASE_SERVICE_ROLE_KEY` fehlt in Vercel. | Variablen prüfen (Aufgaben D). |
| Anmeldung | `datenbank-fehlt` | Die Anmelde-Funktion fehlt in Supabase. | `kundenbereich.sql` und `kundenbereich-projektstand.sql` ausführen. |
| Anmeldung | `supabase-…`, `verbindung`, `antwort-unklar` | Supabase antwortet nicht richtig; Kunden können sich nicht anmelden. | Supabase-Dashboard: pausiert? Störung? |
| KI-Assistent | `schluessel-fehlt`, `claude-schluessel-ungueltig`, `claude-keine-berechtigung` | Der Schlüssel für Claude fehlt oder gilt nicht. | `ANTHROPIC_API_KEY` in Vercel prüfen, Konto bei Anthropic ansehen. |
| KI-Assistent | `claude-anfragegrenze-der-api` | Grenze bei Anthropic erreicht (Ausgabengrenze oder zu viele Anfragen). | Konto bei Anthropic: Ausgabengrenze, Guthaben. |
| KI-Assistent | `claude-api-529`, `claude-api-5…`, `claude-verbindung`, `claude-frist`, `claude-leere-antwort` | Claude war überlastet, nicht erreichbar oder zu langsam. Meist vorübergehend. | Nur wenn es sich wiederholt: status.anthropic.com. |
| KI-Assistent | `wissen-fehlt` | Die Wissensdatei `api/_wissen.md` fehlt in der Funktion. | Claude Bescheid geben (Einstellung `includeFiles` in `vercel.json`). |
| KI-Assistent | `supabase-5…`, `supabase-verbindung`, `supabase-zeitlimit` | Zwischenspeicher und Protokoll gingen nicht; der Assistent antwortet trotzdem. | Supabase prüfen. |
| Täglicher Aufruf | `datenbank-funktion-fehlt` | `ueberwachung.sql` fehlt. Supabase wird trotzdem wach gehalten (Ersatz-Abfrage). Kommt einmal am Tag, bis die Datei läuft. | `ueberwachung.sql` ausführen. |
| Täglicher Aufruf | `supabase-…`, `ersatz-supabase-…` | Supabase antwortet nicht. | Supabase-Dashboard: pausiert? Dann „Restore“. |
| Täglicher Aufruf | `cron-secret-fehlt` | In Vercel fehlt die Variable `CRON_SECRET`. Supabase wird nur über die Ersatz-Abfrage wach gehalten, der Lauf wird nicht vermerkt, `/api/wach` meldet „überfällig“. Kommt einmal am Tag. | `CRON_SECRET` anlegen und neu bereitstellen (Aufgaben F). |
| alle (in der Mail „ohne Datenbank“) | `tabelle-fehlt`, `supabase-zeitlimit`, `supabase-verbindung` | Grund, warum die Zählung nicht ging. | Siehe oben. |

Fehler zum Nachsehen in Supabase (SQL Editor): `select * from public.ueberwachung_fehler order by letztes desc;`

## So bemerkt webgipfel, dass der tägliche Aufruf gar nicht läuft

Läuft der Cron-Job nicht an (abgeschaltet, Fehler bei Vercel), kommt von ihm auch keine Fehler-Mail. Dafür gibt es die Adresse `https://www.webgipfel.com/api/wach`:

- Wer sie abruft (außer Vercels Cron), bekommt nur `{"stand":"in-ordnung"}` mit Status 200 oder `{"stand":"ueberfaellig"}` mit Status 503. Sonst verrät sie nichts.
- „überfällig“ heißt: Der letzte tägliche Aufruf ist mehr als 50 Stunden her (also zwei Tage hintereinander ausgefallen), oder Supabase antwortet nicht.
- Der Prüfdienst ruft diese Adresse ab und schlägt bei 503 an.

Vor dem ersten täglichen Aufruf meldet die Adresse „überfällig“. Den zweiten Prüfauftrag deshalb erst am Tag nach dem Live-Gang einrichten (nach 8 Uhr), wenn `ueberwachung.sql` gelaufen ist.

## Grenzen (ehrlich)

- **Fällt Resend ganz aus**, kommt auch keine Fehler-Mail. Das Formular zeigt Besuchern dann eine Störungsmeldung mit der E-Mail-Adresse; im Vercel-Protokoll steht `mail-resend-…`. Der Prüfdienst sieht das nicht, weil die Seite selbst erreichbar ist.
- **Fehlt ein Resend-Wert in Vercel** (`RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`), kann keine Mail hinausgehen; die Fehler stehen nur im Vercel-Protokoll. Deshalb beim Live-Gang die Probe-Anfrage (Aufgaben E).
- **Zahlen können etwas zu niedrig sein:** Jeder Server gibt höchstens einmal je Minute und Fehlerart an die Datenbank weiter; was er bis zu seinem Ende noch gesammelt hat, kann verloren gehen. Für eine Warnung reicht das.
- **Arbeit nach der Antwort (Korrektur Phase 6):** Normalerweise läuft eine Meldung im Hintergrund weiter, während der Besucher schon seine Antwort hat. Das hält die Funktion auf Vercel über einen internen Weg am Leben (derselbe, den das Paket `@vercel/functions` mit `waitUntil` benutzt; Vercel dokumentiert ihn nicht, Prüfer P6). Damit gerade die seltenen echten Fehler nicht verloren gehen, wartet die Antwort seit Phase 6 in drei Fällen auf die Meldung: Mail an webgipfel gescheitert (`api/kontakt.js`), technischer Fehler bei der Anmeldung (`api/anmelden.js`), Schlüssel oder Wissensdatei fehlt (`api/frage.js`). Der Besucher wartet dann höchstens 4,5 Sekunden länger (Zeitlimits 1,5 s Datenbank und 3 s Mail). Dazu kommt die Wartezeit der Funktion selbst: Hängt Supabase bei der Anmeldung, wartet sie zuerst 6 s, zusammen also 10,5 s. Darum darf `api/anmelden.js` seit der Nachkorrektur von Phase 6 bis 15 s laufen (`vercel.json`, wie `api/kontakt.js`; Nachprüfer N1). Fehler bei Claude mitten in einer Antwort bleiben im Hintergrund, weil die Funktion sonst ihre Höchstdauer von 30 s überschreiten könnte. Auf der Vercel-Vorschau prüfen: `Aufgaben-Maxi-Konten.md`, E1.
- **Vercel nennt Cron-Jobs „legacy“** und will sie später auf „Schedules“ umstellen. Wenn Vercel dazu schreibt: Claude Bescheid geben.
- Mails, die Resend in einem Fenster schon verschickt hat, lassen sich nicht noch einmal auslösen. Was danach kommt, steht in der nächsten Mail.
- **Scheitert die Fehler-Mail selbst** (Resend gestört, Zeitlimit), gelten die darin gezählten Fehler trotzdem als gemeldet, und das Fenster ist verbraucht. Sie kommen in keiner späteren Mail; nur das Vercel-Protokoll zeigt „Meldung: Mail gescheitert“. Bewusst so gelassen (Korrektur Phase 5): Ein Zurückgeben des Fensters bräuchte eine weitere Datenbank-Funktion, und eine gestörte Resend-Verbindung zeigt sich ohnehin bei der nächsten Anfrage.

## Kontingent bei Resend

Die Fehler-Mails teilen sich den kostenlosen Tarif von Resend (100 Mails am Tag, 3.000 im Monat) mit den Anfragen an webgipfel und den Bestätigungen an Kunden.

- **Schlimmster Fall mit Datenbank:** drei Fehler-Mails am Tag, also höchstens 93 im Monat (rund 3 % des Monats, 3 % eines Tages).
- **Ohne Datenbank (Notbetrieb):** Jede Mail trägt das Fenster als „Idempotency-Key“; Resend verschickt je Schlüssel nur eine Mail. Damit bleibt es bei höchstens drei am Tag, auch wenn viele Server gleichzeitig laufen. Nur falls Resend das nicht beachtet: höchstens drei am Tag je Server.
- Im Vergleich: Bestätigungen an Kunden sind auf 30 Anfragen in 24 Stunden gedeckelt (`api/kontakt.js`).
- **Spam kann das Tageskontingent trotzdem leeren:** Die Grenze von fünf Sendungen je Absender und Stunde gilt je Server-Instanz. Seit der Korrektur von Phase 6 zählt sie bei IPv6 das ganze /64-Netz (vorher jede Adresse einzeln). Wer viele Netze hat, kommt trotzdem durch; dann bleiben echte Anfragen und Fehler-Mails bis zum nächsten Tag aus. Schutz: Warnung bei Resend einschalten und, falls der Vercel-Tarif es erlaubt, eine Ratenbegrenzung in der Vercel-Firewall (`Aufgaben-Maxi-Konten.md`, A).
- **Notfall (Rollback):** Schaltet jemand nach dem Live-Gang auf die alte Seite zurück, fällt der tägliche Aufruf weg (die alte Seite hat keinen Cron), und der Prüfdienst meldet „überfällig“. Das ist dann kein neuer Fehler. Ablauf: `Aufgaben-Maxi-Konten.md`, Abschnitt „Notfall“.

## Was gespeichert wird

In Supabase (Tabelle `ueberwachung_fehler`): Tag, Funktion, Code, Anzahl, erste und letzte Zeit. In `ueberwachung_stand`: Zeit des letzten täglichen Aufrufs und das letzte Mail-Fenster. Nichts über Personen. Fehler-Zeilen löscht die Datenbank nach 30 Tagen selbst. In der Datenschutzerklärung steht das unter „Ausfall-Warnung und Fehler-Meldungen“ (`/datenschutz#ueberwachung`) und als Vorschlag zur Speicherdauer (Platzhalter Nr. 31).

## Sicherheit von `/api/wach`

- Mit `CRON_SECRET` (Aufgaben F, vor dem Live-Gang) zählt nur Vercels Aufruf mit dem Geheimnis (`Authorization: Bearer …`). Alle anderen bekommen nur den Stand.
- Ohne `CRON_SECRET` erkennt die Funktion Vercels Aufruf nur an der Kennung `vercel-cron/1.0`, und die lässt sich fälschen. Darum läuft dann nur ein **Notlauf** (seit der Korrektur von Phase 5): eine lesende Ersatz-Abfrage hält Supabase wach, die Zeit des Laufs wird nicht gespeichert, und es kommt die Meldung `cron-secret-fehlt`. Ein gefälschter Aufruf kann so einen ausgefallenen Cron nicht mehr verdecken: `/api/wach` meldet „überfällig“, bis `CRON_SECRET` gesetzt ist. Er läuft je Server höchstens alle zehn Minuten, gibt keine Daten heraus, und Mails sind auf drei am Tag begrenzt. Belegt mit dem Test `test-wach` (Teil 5, 48 von 48 Prüfungen).
- Der Stand wird je Server fünf Minuten zwischengespeichert. Viele Aufrufe kosten deshalb kaum Datenbank-Arbeit.

## Ausfall-Warnung: welcher Dienst

Verglichen am 16.12.2026 nach den eigenen Seiten der Anbieter. Der Dienst ruft nur öffentliche Adressen ab und bekommt keine Daten von Besuchern.

| | UptimeRobot (Free) | Better Stack (Free) | HetrixTools (Free) |
|---|---|---|---|
| Prüfaufträge | 50 | 10 | 15 |
| Abstand | 5 Minuten | bis 30 Sekunden (beim Free-Tarif nicht eindeutig) | 1 Minute |
| Prüft | HTTP-Status, Stichwort, Port, Ping, SSL- und Domain-Ablauf | HTTP-Status, Stichwort, Port, SSL und mehr | HTTP-Status |
| Warnung per Mail | ja | ja | ja (ein Empfänger) |
| Gewerbliche Nutzung | ausdrücklich erlaubt („any use, including commercial“) | Free nur „für private Nutzung“ | nicht angegeben |
| Anbieter, Sitz | UptimeRobot s. r. o., Bratislava, Slowakei (EU), slowakisches Recht | nicht geprüft (Free scheidet wegen der Nutzungsbedingung aus) | nicht geprüft (Seite war nicht abrufbar) |
| Auftragsverarbeitung | Vertrag (DPA) „auf Anfrage“, Seite uptimerobot.com/dpa | – | – |
| Daten außerhalb der EU | Unterauftragnehmer u. a. AWS, DigitalOcean, Hetzner, Cloudflare; Übermittlung außerhalb des EWR mit „geeigneten Maßnahmen“ | – | – |

**Empfehlung: UptimeRobot (Free).** Er darf gewerblich genutzt werden, sitzt in der EU, bietet einen Vertrag zur Auftragsverarbeitung, und fünf Minuten Abstand reichen für eine kleine Seite. Better Stack scheidet aus, weil der freie Tarif nur für private Nutzung gedacht ist. HetrixTools prüft öfter, aber gewerbliche Nutzung und Sitz ließen sich nicht klären. Ob für einen Dienst, der nur die öffentliche Seite abruft, ein Vertrag zur Auftragsverarbeitung nötig ist, prüft der Anwalt; der Vertrag ist bei UptimeRobot ohne Aufwand zu haben.

Einrichten: `Aufgaben-Maxi-Konten.md`, Abschnitt F. Danach den Namen des Dienstes Claude sagen: Er kommt in die Datenschutzerklärung (Platzhalter Nr. 30, deutsch und englisch).
