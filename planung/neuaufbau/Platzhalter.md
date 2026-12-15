# Platzhalter

Alles, was auf der neuen Seite ausgedacht ist und vor dem Live-Gang durch echtes Material ersetzt werden muss. **Live-Gang erst, wenn diese Liste leer ist** (Gesamtplan, Abschnitt 14). Fehlt echtes Material zum Live-Gang, entfällt der Teil.

Im Code sind Platzhalter mit `data-platzhalter` markiert und in der lokalen Vorschau sichtbar hervorgehoben. Die Liste lässt sich mit `node werkzeug/bauen.mjs --platzhalter` (im Ordner `website`) gegenprüfen.

Frist für echtes Material: Prüfpunkt am **15.01.2027**.

| Nr. | Seite | Stelle (Kennung) | Was ist ausgedacht | Was gebraucht wird | Von wem | Stand |
|---|---|---|---|---|---|---|
| 1 | Startseite `/` | Abschnitt 05 Belege, Zeile „Kurze Ladezeit“, Messwert (`quelle/seiten/index.html`, Zeile 167, `data-platzhalter` am `span.mono`) | Der Wert „x,x s“ (Ladezeit am Handy) | Messung mit PageSpeed Insights (Handy). Weil die Liste vor dem Live-Gang leer sein muss: auf der Vercel-Vorschau des fertigen Stands messen, Wert eintragen, nach dem Live-Gang einmal auf webgipfel.com nachmessen. Lokal gemessen: 0,8 s (Lighthouse, nicht eintragen) | webgipfel (Maxi oder Aleks) | offen, 15.12.2026 |
| 2 | Startseite `/` (und später `/projekte`, überall wo die Fallstudie steht) | Abschnitt 04 Projekte, Fallstudie MAT Elektrotechnik, Absatz Ausgangslage (Teil `quelle/teile/projekte/fallstudie.html`, Zeile 9; Text in `quelle/teile/projekte/daten.json` → `mat-elektrotechnik` → `ausgangslage`, Deutsch und Englisch) | Der Satz „Hier steht die Ausgangslage in ein bis zwei Sätzen, sobald der Kunde sie freigegeben hat.“ | Ein bis zwei Sätze zur Ausgangslage von MAT, vom Kunden freigegeben (auch auf Englisch). **Ersatz, falls bis zum Live-Gang nichts kommt:** der belegbare Kartensatz „Für einen Elektrofachbetrieb aus Germering, mit einer eigenen Seite je Leistung.“ (`satz` in `daten.json`), dann `data-platzhalter` in `fallstudie.html` entfernen | MAT Elektrotechnik (anfragen über Aleks oder Maxi) | offen, 15.12.2026 |

Stilproben (`quelle/seiten/stilprobe/`) haben eigene Platzhalter als Muster. Sie gehen nicht live und stehen deshalb nicht in dieser Liste. Abgleich am 15.12.2026 mit `node werkzeug/bauen.mjs --platzhalter`: 8 Stellen, davon 2 auf echten Seiten (oben), 6 in Stilproben.

## Kein Platzhalter

- Die Porträts der Gründer (`maximilian-portrait-900.webp`, `alexander-portrait-900.webp`) sind KI-erzeugt, dürfen aber laut Maxis Entscheidung vom 14.12.2026 übergangsweise live gehen, bis neue Fotos da sind.
