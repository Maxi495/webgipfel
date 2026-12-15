# Kundenbereich „Ihr Projekt“: Projektstand eintragen

Stand 15.12.2026. Gehört zu `supabase/kundenbereich-projektstand.sql` (neu) und `supabase/kundenbereich.sql` (Zugänge, unverändert).

## Was die Datei tut

Kunden melden sich auf `/ihr-projekt` an und sehen danach ihren Projektstand: die vier Schritte des Ablaufs mit dem aktuellen hervorgehoben, eine kurze Zeile, „Stand vom …“ und den Link zur Vorschau ihrer Seite. `kundenbereich-projektstand.sql` ergänzt dafür die Tabelle `kunden` um vier Spalten und lässt die Anmelde-Funktion den Stand mitliefern. Bestehende Zugänge und Passwörter bleiben, wie sie sind. Die Anmeldung wird nicht schwächer: gleiche Antwort bei falschem Benutzernamen und falschem Passwort, Sperre nach 8 Fehlversuchen für 15 Minuten, Passwörter verschlüsselt (bcrypt), Row Level Security an, Zugriff nur vom Server.

## Wann und in welcher Reihenfolge ausführen

1. `supabase/kundenbereich.sql` ist auf der Datenbank schon ausgeführt (heutiger Kundenbereich). Sonst zuerst diese Datei.
2. `supabase/kundenbereich-projektstand.sql` im SQL-Editor ausführen (Dashboard → SQL Editor → New query → einfügen → Run). **Darf jederzeit ausgeführt werden, auch vor dem Live-Gang:** Die heutige Seite (Branch `main`) arbeitet damit unverändert weiter, weil nur Spalten mit Vorgabewert dazukommen und die Anmelde-Funktion dieselben Angaben liefert wie bisher, nur mit einer zusätzlichen.
3. Mehrfach ausführen schadet nicht.

**Achtung:** Wird `kundenbereich.sql` später noch einmal ausgeführt, setzt es die Anmelde-Funktion auf die alte Fassung ohne Stand zurück. Danach `kundenbereich-projektstand.sql` noch einmal ausführen. Die eingetragenen Stände gehen dabei nicht verloren.

Die neue Seite kommt auch ohne diese Datei zurecht: Dann sehen Kunden statt des Stands den Satz, dass noch kein Stand eingetragen ist.

## Einen Stand eintragen

Dashboard → Table Editor → `kunden` → Zeile des Kunden öffnen.

| Spalte | Was hinein gehört |
|---|---|
| `ablauf` | Art des Projekts. Bestimmt die Namen der vier Schritte (Tabelle unten). Standard ist `website`. |
| `schritt` | Der aktuelle Schritt: `1`, `2`, `3` oder `4`. Leer heißt: kein Stand. |
| `stand_zeile` | Ein kurzer Satz für den Kunden, höchstens 200 Zeichen. Zum Beispiel: „Der Entwurf der Startseite liegt in der Vorschau.“ Darf leer bleiben. |
| `stand_geaendert_am` | Nicht ausfüllen. Wird beim Speichern von selbst gesetzt, sobald sich `ablauf`, `schritt` oder `stand_zeile` ändert. Der Kunde sieht es als „Stand vom …“. |
| `ziel` | Wie bisher: Adresse der Vorschau mit `https://`. Leer: Der Kunde sieht den Stand ohne Link zur Vorschau. |

Die Schritte je Art (wie auf der Seite `/ablauf`):

| `ablauf` | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| `website` | Erstgespräch und Analyse | Konzept und Design | Entwicklung | Launch |
| `seo` | Erstgespräch und Analyse | Konzept | Umsetzung | Überprüfung |
| `werbeanzeigen` | Erstgespräch | Einrichtung | Laufen und optimieren | Auswertung |
| `ki` | Erstgespräch und Analyse | Konzept | Umsetzung | Start und Betreuung |
| `betreuung` | keine Schritte: Der Kunde sieht „Betreuung und Hosting laufen monatlich“ und die Zeile. `schritt` wird nicht gezeigt. |

Andere Werte lehnt die Datenbank beim Speichern ab (zum Beispiel `schritt` = 5 oder eine Zeile über 200 Zeichen).

**Wichtig:** Ein veralteter Stand schadet mehr als keiner. Nach jedem Schritt im Projekt den Stand ändern. Wer das macht, ist noch offen (Gesamtplan 18). Ist nichts mehr aktuell, `schritt` und `stand_zeile` leeren: Dann sieht der Kunde einen ruhigen Satz statt eines alten Stands.

## Was der Kunde sieht

- Schritt gesetzt: die vier Schritte, der aktuelle hervorgehoben, darunter die Zeile und „Stand vom 15. Dezember 2026“.
- Kein Schritt und keine Zeile: „Für Ihr Projekt ist noch kein Stand eingetragen. webgipfel trägt ihn ein, sobald es losgeht.“
- Zugang abgeschaltet (`aktiv` = false): kein Stand, nur der Hinweis, dass der Zugang nicht mehr aktiv ist.

## Rückweg

Ohne Datenverlust: `supabase/kundenbereich.sql` erneut ausführen (Anmelde-Funktion wieder ohne Stand). Den Trigger für das Datum stilllegen mit:

```sql
drop trigger if exists kunden_stand on public.kunden;
```

Die vier Spalten können stehen bleiben; die heutige Seite beachtet sie nicht.

## Lokal testen (ohne echte Datenbank)

`PGLITE_DIR=<Ordner mit @electric-sql/pglite> node .scratch/dev.mjs 8814` führt beide SQL-Dateien in einer Datenbank im Speicher aus. Testzugänge mit ausgedachten Passwörtern und Ständen stehen in `.scratch/kunden-test.json` (von Git ausgeschlossen).
