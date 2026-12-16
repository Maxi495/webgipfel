# Zählung der Kontakte (supabase/kontakt-zaehlung.sql)

Stand 15.12.2026. Diese Anleitung fügt die Korrektur später in `supabase/LIESMICH.md` ein.

## Was die Datei tut

Die neue Website zählt jede Projekt-Anfrage und jede Rückruf-Bitte in Supabase. Dafür legt `kontakt-zaehlung.sql` an:

- die Tabelle **kontakt_zaehlung**: eine Zeile je Kontakt mit Art (Anfrage oder Rückruf), angekreuzten Leistungen, Sprache, Herkunfts-Kennung (zum Beispiel „instagram“) und der Stunde, in der er kam.
- drei Sichten zum Nachschauen: **kontakt_je_monat** (Anzahl je Monat), **kontakt_leistungen_monat** (welche Leistungen wie oft angekreuzt wurden), **kontakt_herkunft_monat** (woher die Kontakte kamen).

In der Tabelle stehen **keine persönlichen Daten**: kein Name, keine E-Mail, keine Telefonnummer, keine Beschreibung, keine IP-Adresse. Diese Angaben stehen nur in der Mail an webgipfel. Eine Löschfrist braucht die Tabelle deshalb nicht.

Geschrieben wird nur von der Serverfunktion `api/kontakt.js`, mit dem geheimen Server-Schlüssel. Von außen (anon) kann niemand lesen oder schreiben (Row Level Security ist an, ohne Freigaben).

Die vorhandenen Tabellen bleiben unberührt. Wichtig: `anfragen` ist das Protokoll des KI-Assistenten und hat mit dieser Zählung nichts zu tun.

## Wann ausführen

Vor dem Live-Gang der neuen Seite, damit schon die erste Anfrage gezählt wird. Das geht auch jetzt schon: Die Datei legt nur Neues an, die heutige Live-Seite merkt davon nichts. Fehlt die Tabelle, funktioniert das Formular trotzdem, es wird nur nicht gezählt (im Vercel-Protokoll steht dann „supabase-tabelle-fehlt“).

## So geht es

1. Supabase öffnen, das Projekt von webgipfel wählen.
2. Links **SQL Editor**, dann **New query**.
3. Den ganzen Inhalt von `supabase/kontakt-zaehlung.sql` hineinkopieren und **Run** drücken.
4. Fertig ist es, wenn unten „Success. No rows returned“ steht. Im **Table Editor** erscheint jetzt `kontakt_zaehlung` (noch leer).

Die Datei darf mehrmals laufen; Daten gehen dabei nicht verloren. Reihenfolge zu den anderen Dateien: egal, sie hängt von keiner ab.

In Vercel muss dafür nichts Neues eingestellt werden: Die Funktion nimmt dieselben Werte wie heute (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`).

## Zahlen ansehen

Im SQL Editor zum Beispiel:

```sql
select * from kontakt_je_monat;
select * from kontakt_leistungen_monat;
select * from kontakt_herkunft_monat;
```

## Rückweg

Wer die Zählung wieder entfernen will, führt im SQL Editor aus (löscht alle gezählten Kontakte, die Mails im Postfach bleiben):

```sql
drop view if exists public.kontakt_herkunft_monat;
drop view if exists public.kontakt_leistungen_monat;
drop view if exists public.kontakt_je_monat;
drop table if exists public.kontakt_zaehlung;
```

Das Formular arbeitet danach weiter, es zählt nur nicht mehr.

## Geprüft

Die Datei lief am 15.12.2026 in einer lokalen Postgres-Datenbank (PGlite) zweimal hintereinander durch. Geprüft wurde: Der Server-Schlüssel darf anlegen und lesen, aber nicht löschen (seit der Korrektur von Phase 6 ausdrücklich entzogen, auch gegen die Standardrechte von Supabase). anon und authenticated sehen weder Tabelle noch Sichten. Falsche Werte lehnt die Tabelle ab, und die Tabellen des Assistenten bleiben unverändert. Gegen die echte Datenbank lief sie nicht.
