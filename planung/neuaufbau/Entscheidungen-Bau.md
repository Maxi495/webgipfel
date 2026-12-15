# Entscheidungen beim Bau

Hier steht jede Entscheidung, die beim Bau gefallen ist und nicht wörtlich im `Gesamtplan.md` steht (Regel aus `PROMPT-Neubau.md`, Abschnitt 5). Je Entscheidung ein Satz mit Grund. Maxi kann jede davon ändern.

## Ablauf

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Die Phasen laufen ohne Wartezeit nacheinander durch. Nach jeder Phase gibt es trotzdem Bilder, einen Commit und einen kurzen Bericht. | Maxis Anweisung im Chat: „Beginne mit Phase 1 und mach danach weiter bis zum Ende.“ Sie geht dem Haltepunkt im Bauauftrag vor. |
| 14.12.2026 | Unverändert nur auf Maxis ausdrückliches Ja: Push, Merge, Live-Gang, alles Kostenpflichtige (z. B. Higgsfield), Änderungen an Vercel, Supabase, DNS, Resend, Calendly, Google. | Abschnitt 6 des Bauauftrags (Unverhandelbar). |
| 14.12.2026 | Was am Haltepunkt von Phase 1 entschieden worden wäre (Logo, 3D-Weg, Schrift), wird vorläufig nach dem Gesamtbild gewählt und so gebaut, dass ein Tausch später nur wenige Dateien betrifft. | Sonst könnte der Bau nicht weiterlaufen; Maxi und Aleks entscheiden endgültig. |
| 14.12.2026 | Phase 1 bauen mehrere Agenten nacheinander (Grundlagen, Gerüst, Bausteine) statt eines einzigen; 3D-Test und Logo laufen daneben in eigenen Ordnern; drei Prüfer und eine Korrektur-Runde schließen ab. | Ultra Code. Die Reihenfolge bleibt streng nacheinander, damit das Fundament aus einem Guss ist. |
| 15.12.2026 | Die Bau-Agenten laufen auf dem Modell Opus statt Fable, mit hoher statt höchster Denkstufe; höchstens drei arbeiten gleichzeitig. Fable bleibt für die Leitung und für einzelne gestalterisch entscheidende Schritte (Logo, Gestaltungs-Kritik), wenn das Wochen-Kontingent es zulässt. | Sechs Fable-Agenten haben das 5-Stunden-Limit dreimal nach rund 20 Minuten aufgebraucht und wurden jedes Mal mitten in der Arbeit abgeschnitten; das Wochen-Limit für Fable stand bei 83 %. So wäre der Bau nicht fertig geworden. Maxi kann jederzeit „alles mit Fable“ sagen, dann dauert es entsprechend länger. |
| 15.12.2026 | Jeder Agent hält seinen Fortschritt in einer Notiz fest und macht nach einem Abbruch dort weiter; Agenten lesen eine Kurzfassung des Gesamtplans (`Agenten-Kurzfassung.md`) statt aller Planungsdateien. | Nach einem Limit ging bisher die halbe Arbeit verloren; das Lesen aller Dateien kostete jeden Agenten viel Kontingent. |
| 15.12.2026 | Phase 1 ist in zwei Teile geteilt: 1a Bau (Grundlagen, Gerüst, Bausteine, Stilprobe, 3D-Test), 1b Logo-Entwürfe, drei Prüfer, Korrektur. Der Weckruf kommt nur noch alle zwei Stunden. | Dazwischen kann die Leitung prüfen, und das Logo kann nach dem Wochen-Reset mit dem stärkeren Modell entstehen. Jeder Weckruf kostet Kontingent. |

## Ordnung und Dateien

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Gearbeitet wird auf dem neuen Branch `neuaufbau` (abgezweigt vom Stand `origin/main`, Commit `82ec29f`). | Gesamtplan, Abschnitt 13. |
| 14.12.2026 | Neue Dateien liegen in eigenen Unterordnern: `assets/css/`, `assets/js/`, `assets/schrift/`, `assets/bild/`, `assets/symbol/`, `assets/marke/`, dazu `quelle/` (Seitenquellen und gemeinsame Teile), `werkzeug/` (lokales Hilfsskript) und `stilprobe/` (nur lokale Vorschau). Die alten Dateien bleiben bis zur Abnahme liegen und wandern dann nach `~/Archiv`. | So kommen sich alte und neue Seite auf dem Branch nicht in die Quere, und es wird nichts gelöscht. |
| 14.12.2026 | `quelle/`, `werkzeug/`, `stilprobe/`, `planung/` und `Bildquellen.md` stehen in `.vercelignore`. | Ausgeliefert wird nur das fertige HTML. |
| 14.12.2026 | Aufgeräumt: `Prompts/` und `social media /` nach `Material/`, die drei KI-PNG-Dateien nach `Material/Bilder/KI-Portraets/`, das Unsplash-Original `nicolas-gormer-…jpg` nach `Material/Bilder/`, `archiv/kundenstimmen.html` nach `~/Archiv/webgipfel-kundenstimmen-platzhalter-2026-12-14/`. | Gesamtplan, Abschnitt 15. Nichts gelöscht. |
| 14.12.2026 | Die drei nicht eingecheckten Bilder `gipfel-1000.webp`, `leistungen-poster-900.webp` und `projekt-kontorhaus.jpg` kommen vorerst nicht ins Git. | Keine Seite benutzt sie. Sie kommen hinein, sobald die neue Seite sie verwendet. |
| 14.12.2026 | Die alten `PRODUCT.md` und `DESIGN.md` liegen als Kopie in `~/Archiv/webgipfel-design-dateien-alt-2026-12-14/`. | Sie werden neu geschrieben; nichts löschen. |
| 14.12.2026 | Die Planung liegt als Kopie in `website/planung/neuaufbau/` (alle Dateien aus `Neuaufbau/`). Auf Schlüssel, Passwörter und Kundendaten durchsucht: nichts gefunden. | Gesamtplan, Abschnitt 15. **Hinweis für Maxi vor dem ersten Push:** Das Repository ist öffentlich. In der Planung stehen auch interne Einschätzungen (z. B. dass die Gründer-Porträts KI-erzeugt sind, Budgets der Zielgruppe, offene Punkte zu Rechtsform und Preisen). |

## Technik

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Adress-Regel der zwei Knöpfe: „Projekt anfragen“ führt zu `/kontakt?weg=anfrage` (von einer Leistungsseite zusätzlich `&leistung=<kennung>`), „Kostenloses Erstgespräch“ zu `/kontakt?weg=termin`, Rückruf ist `/kontakt?weg=rueckruf`. Englisch gleich, auf `/en/contact`. Kennungen: `webdesign`, `landing-pages`, `onlineshops`, `seo`, `werbeanzeigen`, `ki-loesungen`, `3d`, `logo`, `inhalte`, `betreuung`. | Der Gesamtplan verlangt vorgewählten Weg und angekreuzte Leistung, nennt aber keine Adressen. Eine Regel für alle Seiten. |

## Gestaltung

| Datum | Entscheidung | Grund |
|---|---|---|
| 14.12.2026 | Schrift: **Host Grotesk** statt Inter, Monospace **Geist Mono**, beide selbst gehostet (freie Lizenz OFL). Vorläufig, Maxi sieht den Vergleich unter `/stilprobe/schriftvergleich`. | Der Gesamtplan sieht Inter nur testweise vor; im Vergleich wirkte Inter austauschbarer. Entscheidung des Grundlagen-Agenten nach Bildvergleich. |
| 14.12.2026 | Signalfarbe für Fehlermeldungen in Formularen: Rot `#A8281C` (einzige Ausnahme von den vier Farben). | Im Gesamtplan offen; braucht genug Kontrast auf Grau und Hellweiß. |

Logo und 3D-Weg folgen nach Phase 1b.
