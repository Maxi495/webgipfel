# 15 Was bleibt, was geht

Stand: 13.12.2026, geklärt mit Maxi in 17 Fragen (Protokoll unten). Viele Punkte waren schon in 01 bis 14 entschieden. Hier stehen sie gesammelt, zusammen mit den neuen Entscheidungen.

## Kurzfassung

Die **Texte werden alle neu geschrieben**, nur die **FAQ** wird übernommen und angepasst. **„Über uns“ wird neu geschrieben**, dazu kommen **neue echte Team-Fotos**. Der **Ablauf wird neu gestaltet**, ohne Bergstationen. Die **Leistungs-Videos** prüfe ich einzeln. Das **Lade-Symbol des Assistenten** bleibt in neuen Farben. Die **Technik des archivierten 3D-Intros** dient als Grundlage für den 3D-Einstieg. **Google Analytics** läuft mit derselben Property weiter. Die **alte Seite** bekommt eine Git-Markierung und eine Kopie in `~/Archiv`. Die **Kundenstimmen im Archiv sind Platzhalter** und kommen nie auf die Seite. Die Planungsdateien kommen **ins öffentliche Repository**. Der **KI-Assistent** bekommt sein neues Wissen **zum Neustart**, bis dahin gilt das alte Angebot.

## Bleibt (angepasst an den neuen Look)

| Was | Wie | Entschieden in |
|---|---|---|
| Name „webgipfel“, klein | unverändert | `07-Marke.md` |
| Wortmarke „webgipfel.“ mit Punkt in Alpenblau | neue Farben, ggf. nachgezeichnet | `07-Marke.md` |
| Claim „Vom ersten Schritt zum Gipfel.“ | unverändert | `07-Marke.md` |
| Bezeichnung „Webagentur“ | unverändert | `07-Marke.md` |
| München-Panorama im Fußbereich | neue Farben, eigenständig halten | `07-Marke.md` |
| Bergfoto | wandert vom Einstieg auf „Über uns“ | `07-Marke.md` |
| Eigener Mauszeiger | wie heute | `03-Designsystem.md` |
| Knopf-Hover (Füllung steigt, Text rollt) | wie heute, eckigere Knöpfe | `03-Designsystem.md` |
| Showreel-Karten | wie heute | `10-Referenzen.md` |
| Vier Designreferenzen samt Referenzseiten | geprüft und repariert, Hinweise und `noindex` bleiben | `10-Referenzen.md` |
| MAT Elektrotechnik | aus dem Archiv zurück als Fallstudie | `10-Referenzen.md` |
| Menüform (ein Knopf, Vollbild-Menü) | neue Punkte | `09-Seitenstruktur.md` |
| Adressen der Seiten | bleiben, wo möglich | `09-Seitenstruktur.md` |
| KI-Assistent (eigene Seite, Supabase-Speicher und Protokoll) | neues Wissen, Gedächtnis, Englisch | `11-Funktionen.md` |
| **Lade-Symbol des Assistenten** (zwei Lichtbögen um einen Kern) | **bleibt, neue Farben** | hier |
| Kundenbereich „Ihr Projekt“ | dazu Projektstand | `11-Funktionen.md` |
| Kontaktformular über Resend | wird zur Projekt-Anfrage Schritt für Schritt | `11-Funktionen.md` |
| **FAQ** | **Fragen und Antworten übernehmen und im neuen Ton anpassen**, ergänzt um häufige echte Fragen (`12-SEO.md`) | hier |
| **Cookie-Fenster** | **Funktion bleibt** (Ablehnen gleichwertig, Analytics nur nach Zustimmung), **neues Design** | hier |
| **Fehlerseite 404** | **Text „Hier geht es nicht weiter.“ bleibt, neues Design** | hier |
| **Google Analytics** | **dieselbe Property**, Zahlen bleiben vergleichbar | hier |
| **3D-Intro (Archiv)** | **Technik als Grundlage für den 3D-Einstieg**, kein Lade-Intro | hier |
| **Leistungs-Videos und -Grafiken** | **teils, teils**: Ich prüfe einzeln, was zum neuen Designsystem passt | hier |
| Englische Fassung | bleibt vollständig, neu übersetzt | `08-Tonalitaet.md` |

## Geht

| Was | Warum / ersetzt durch | Entschieden in |
|---|---|---|
| **Alle Texte der alten Seite** | **neu geschrieben** nach den Regeln in `08-Tonalitaet.md` (außer FAQ) | hier |
| **Über-uns-Geschichte** („zwei Abiturienten“ ausführlich) | **neu geschrieben**: Marke vorne, Alter nur erwähnt | hier, `02-Wofuer-webgipfel-steht.md` |
| **Alte Team-Fotos** | **neue echte Fotos** | hier |
| **„Wie wir arbeiten“ (Talstation, Mittelstation …)** | **neu nach Designsystem**: nummerierte Schritte, Oberflächen-Ansichten, ohne Bergstationen | hier |
| Ruhiger Ton, Zitat „Gute Webseiten müssen nicht laut sein“ | selbstbewusster Ton | `02`, `08` |
| Lange Scroll-Strecken mit stehenden Abschnitten | Einblenden, Nummern-Leiste | `03-Designsystem.md` |
| Kennzahlen-Kacheln (Eis, Grau, Sand) | Belege mit echten Zahlen, vier Farben | `03`, `10` |
| Pillen-Knöpfe, 80-px-Flächen, Inter Tight, Nebelgrau, Nachtblau, Sandstein | neues Designsystem | `03-Designsystem.md` |
| Heutiges Favicon (Quadrat mit Gipfeln und „W“) | neues Zeichen „abstrakter Gipfel“ | `07-Marke.md` |
| Bergfoto als Einstieg | Projekte in 3D | `03`, `07` |
| FAQ-Abschnitt und Fragefeld des Assistenten auf der Startseite | eigene FAQ-Seite, Assistent im Menü | `09-Seitenstruktur.md` |

## Bleibt im Archiv (wird nicht verwendet)

- **Kundenstimmen** (`archiv/kundenstimmen.html`): **Platzhalter, nicht von echten Kunden.** Kommen nie auf die Seite. Beim Aufräumen wandert die Datei nach `~/Archiv`, damit sie niemand versehentlich zurückholt.
- **Tonwert** (Projektkarte): bleibt im Archiv (`10-Referenzen.md`).
- **„Vom Tal zum Gipfel“** (Seilbahn-Ablauf) und **„So arbeiten wir“** (fünf Karten): bleiben im Archiv.
- **3D-Intro:** bleibt als Ganzes im Archiv, Teile der Technik werden wiederverwendet.

## Daten und Dienste, die weiterlaufen

- Google Analytics: gleiche Property.
- Supabase: gleiches Projekt. Der Zwischenspeicher des Assistenten erneuert sich von selbst, weil sich die Wissensdatei ändert. Kundenzugänge bleiben gültig.
- Resend, Vercel-Projekt, Domain: bleiben.

## Die alte Seite nach dem Umschalten

- **Git-Markierung** des letzten alten Stands (z. B. `alte-seite-2026`).
- **Kopie in `~/Archiv`** (nach der globalen Regel: alte Kopien nicht löschen, sondern archivieren).

## Aufräumen im Website-Ordner (meine Entscheidung auf Maxis Wunsch)

Maxi: „Mach einfach, was du für richtig hältst.“ Erledigt wird das **zu Beginn des Baus**, damit die Live-Seite jetzt unberührt bleibt. Nichts wird gelöscht.
- `Prompts/` und `social media /` → `~/Projekte/Webgipfel/Material/`.
- Die drei KI-bearbeiteten Porträts → `Material/` (sie kommen nach `03-Designsystem.md` und den neuen Fotos nicht auf die Seite).
- Nicht eingecheckte Bilder, die die Seite wirklich nutzt → ins Git.
- `archiv/kundenstimmen.html` → `~/Archiv` (siehe oben).
- `.impeccable/`-Notizen bleiben (Werkzeug).

## Planungsdateien im Repository

- **Ja, ins Repository**, damit Aleks sie sieht, als Ordner im neuen Branch, von Vercel nicht ausgeliefert (`.vercelignore`).
- **Das Repository ist öffentlich.** Jeder kann die Planung lesen, auch die internen Punkte (offene Rechtsform, Vercel-Risiko, Einschätzung der Konkurrenz, Designreferenzen ohne Auftraggeber). Maxi hat das so entschieden („Trotzdem öffentlich“).
- Folge: In die Planungsdateien kommen nie Schlüssel, Passwörter, Kundendaten oder Preise einzelner Kunden.

## KI-Assistent bis zum Neustart

- Die Live-Wissensdatei bleibt bis zum Neustart unverändert. **Bis Ende Januar gilt das alte Angebot** (drei Leistungen, keine Anzahlung, genannte Projektdauer). Wer in dieser Zeit anfragt, bekommt die Bedingungen von heute.

## Was zum Neustart neu geschrieben wird

- `website/PRODUCT.md` und `website/DESIGN.md` aus den Neuaufbau-Dateien. PRODUCT.md nennt die Referenzen heute fälschlich „real client work“ (`10-Referenzen.md`).
- Wissensdatei des Assistenten (`api/_wissen.md`).
- Datenschutzerklärung und Impressum (`14-Recht.md`).

## Worauf wir später achten müssen

1. **Neue Team-Fotos rechtzeitig.** Ohne Fotos fehlt „Über uns“ ein zentraler Teil. Das Shooting sollte bis Mitte Januar erledigt sein. → `16-Umsetzung.md`
2. **Öffentliche Planung:** Vor jedem Commit der Planungsdateien prüfe ich, dass nichts Vertrauliches darin steht.
3. **Assistent bis Ende Januar:** Wenn ihr in dieser Zeit schon Anzahlungen verlangt oder Texte im Preis anbietet, widerspricht der Live-Assistent. Dann die Wissensdatei doch vorher anpassen.

## Fragen-Protokoll

| Nr. | Frage | Antwort |
|---|---|---|
| 1 | Was passiert mit den Texten der alten Seite? | Alles neu |
| 2 | Und die FAQ-Antworten? | Übernehmen und anpassen |
| 3 | Was passiert mit der Über-uns-Geschichte? | Neu schreiben |
| 4 | Welche Team-Fotos? | Neue echte Fotos |
| 5 | Wie wird der Ablauf gezeigt? | Neu nach Designsystem |
| 6 | Was passiert mit den Leistungs-Videos? | Teils, teils |
| 7 | Bleibt das Lade-Symbol des Assistenten? | Bleibt, neue Farben |
| 8 | Was passiert mit dem 3D-Intro im Archiv? | Teile wiederverwenden |
| 9 | Sind die Kundenstimmen im Archiv echt? | Nein, Platzhalter |
| 10 | Google Analytics weiterführen? | Ja, weiterführen |
| 11 | Was passiert mit der alten Seite? | Git-Markierung + Kopie in ~/Archiv |
| 12 | Was passiert mit den nicht eingecheckten Dateien? | „Mach einfach, was du für richtig hältst.“ |
| 13 | Was passiert mit der Fehlerseite? | Text bleibt, neues Design |
| 14 | Was passiert mit dem Cookie-Fenster? | Funktion bleibt, neues Design |
| 15 | Planungsdateien ins Repository? | Ja, ins Repository |
| 16 | Wann bekommt der Assistent sein neues Wissen? | Zum Neustart |
| 17 | Nachfrage: Repository ist öffentlich, wie teilen? | Trotzdem öffentlich |
