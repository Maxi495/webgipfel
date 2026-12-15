# Stand des Baus

Diese Datei hält fest, wo der Neubau gerade steht. Claude liest sie bei jedem automatischen Weckruf und nach jeder Unterbrechung (z. B. wenn das Nutzungs-Limit erreicht war) und macht von hier aus weiter. Sie wird nach jedem Schritt aktualisiert.

## Auftrag in Kürze

- Verbindlich: `Gesamtplan.md`. Bauauftrag: `PROMPT-Neubau.md`. Kurzfassung für Agenten: `Agenten-Kurzfassung.md`. Eigene Entscheidungen: `Entscheidungen-Bau.md`. Platzhalter: `Platzhalter.md`.
- Maxi am 14.12.2026 im Chat: mit Phase 1 beginnen und danach **bis zum Ende weitermachen**, ohne an den Haltepunkten zu warten. Und: **automatisch weitermachen, wenn das Nutzungs-Limit erreicht war und wieder zurückgesetzt ist.**
- Nach jeder Phase: Commit auf `neuaufbau` (kein Push), Bilder an Maxi, kurzer Bericht, Vault und `00-Fahrplan.md` nachtragen, `Neuaufbau/*.md` nach `website/planung/neuaufbau/` kopieren.
- Nur mit Maxis ausdrücklichem Ja: Push, Merge, Live-Gang, alles Kostenpflichtige, Änderungen an Vercel, Supabase, DNS, Resend, Calendly, Google.

## Kontingent und Arbeitsweise (seit 15.12.2026, 03:50)

Das Nutzungs-Limit (Tarif Max) ist der Engpass. Sechs Agenten auf Fable mit höchster Denkstufe verbrauchen das 5-Stunden-Limit in rund 20 Minuten; das Wochen-Limit für Fable stand am 15.12. um 03:50 bei 83 % (Wochen-Reset am 15.12. gegen 15:00, danach jeweils wöchentlich). Stand abrufen: Werkzeug `mcp__ccd_session_mgmt__get_usage`.

Darum gilt für alle Workflows:
1. **Agenten laufen auf Opus** (`model: 'opus'`, `effort: 'high'`, bei gestalterisch entscheidenden Aufgaben `'xhigh'`). Fable nur für einzelne gestalterisch entscheidende Agenten (Logo, Gestaltungs-Kritik), und nur wenn das Wochen-Limit für Fable unter etwa 60 % steht.
2. **Höchstens drei Agenten gleichzeitig**, abhängige Schritte nacheinander. Mehr gleichzeitig bringt bei knappem Kontingent nichts und vergrößert nur den Verlust bei einem Abbruch.
3. **Unterbrechungsfest:** Jeder Agent liest zuerst seine Notiz `FORTSCHRITT.md` im Arbeitsordner (`…/scratchpad/phase<N>/<name>/`) und die schon vorhandenen Dateien, macht dort weiter und schreibt früh und in kleinen Schritten.
4. **Sparsam:** Agenten lesen `Agenten-Kurzfassung.md` statt aller Planungsdateien, große Dateien nur in Ausschnitten, Bilder verkleinert und gezielt.
5. Jeder eigene Schritt der Leitung kostet viel (großer Gesprächsverlauf): keine unnötigen Zwischenschritte, Weckruf nur alle zwei Stunden.
6. Workflows laufen nach einem Limit von selbst wieder an (so am 14.12. um 22:46 und am 15.12. um 03:41 beobachtet). Abgebrochene Agenten starten dabei neu.

## Phasen

| Phase | Stand |
|---|---|
| Vorbereitung (Branch `neuaufbau`, Aufräumen, Planung ins Repository) | fertig 14.12.2026 |
| 1a Fundament: PRODUCT.md, DESIGN.md, Design-Werte, Gerüst, Bausteine, Stilprobe, 3D-Test | **läuft** (Workflow, siehe unten) |
| 1b Logo-Entwürfe, drei Prüfer, Korrektur, Abschlussbilder | offen, startet nach 1a |
| 2a Recherche, Stichpunkte und Textentwürfe der zehn Leistungen | **fertig 15.12.2026, 04:24** (zwei Prüfer, 67 Befunde, 27 Korrekturen). Dateien: `Texte/leistungen/<kennung>.md` (zehn) und `UEBERSICHT.md`, `Stichpunkte-Leistungen.md` (für Maxi zum Abhaken, an Maxi geschickt), `Recherche-Leistungen.md` |
| 2b Startseite, 3D-Szene, Projekt-Karten, Bilder und Videos, Symbole und Oberflächen, Referenzseiten | offen, startet nach Phase 1 |
| 3 Inhaltsseiten (zehn Leistungsseiten, Übersicht, Projekte, Fallstudie MAT, Über uns, Ablauf, FAQ) | offen |
| 4 Funktionen und Recht (Kontakt, `api/kontakt.js`, Assistent, Kundenbereich, Cookie, 404, Messung, Rechtstexte) | offen |
| 5 Englisch und Technik (Übersetzung mit getrennter Prüfung, SEO-Technik, Überwachung, Barrierefreiheit, Tempo) | offen |
| 6 Abnahme (Gesamtprüfung, Prüfliste aus `16-Umsetzung.md`; **kein** Live-Gang ohne Maxis Ja) | offen |

## Laufende Workflows

Ordner der Skripte: `~/.claude/projects/-Users-maximilianpfeiffer-Projekte-Webgipfel/961b3099-7752-441b-8d42-dffc2973c590/workflows/scripts/`
Ordner der Transkripte: `~/.claude/projects/-Users-maximilianpfeiffer-Projekte-Webgipfel/961b3099-7752-441b-8d42-dffc2973c590/subagents/workflows/<Run-ID>/` (dort `journal.jsonl`)

| Workflow | Task-ID | Run-ID | Skript | Stand |
|---|---|---|---|---|
| Phase 1a Fundament | `wjzosra5k` | `wf_a423ad8f-1c7` | `webgipfel-phase-1a-fundament.js` | gestartet 15.12. gegen 03:50. Ablauf: G1 (PRODUCT.md) und G2 (DESIGN.md, Werte, Schrift) parallel → F2 Gerüst → F3 Bausteine und Stilprobe; neben F2/F3 der 3D-Test |

Angehalten und ersetzt (nicht fortsetzen): `wf_b61a0526-721` (Phase 1, erste Fassung), `wf_75866179-a9b` (Texte, erste Fassung).

**Fortsetzen eines abgebrochenen Workflows:** `Workflow({scriptPath: "<Ordner der Skripte>/<Skript>", resumeFromRunId: "<Run-ID>"})`. Fertige Agenten kommen aus dem Zwischenspeicher, abgebrochene laufen neu. Gilt der alte Lauf noch als laufend, vorher mit `TaskStop` (Task-ID) beenden. Vor dem Fortsetzen `journal.jsonl` ansehen.

## Nächste Schritte

1. Phase 2a ist erledigt (Hinweise daraus für spätere Phasen stehen unten).
2. **Wenn Phase 1a fertig ist:**
   - Kurz selbst prüfen (wenige verkleinerte Bilder der Stilprobe, `node werkzeug/bauen.mjs --pruefen`).
   - Zwischen-Commit auf `neuaufbau` (kein Push).
   - **Phase 1b starten:** neues Skript aus `webgipfel-phase-1a-fundament.js` ableiten (die Aufträge `LOGO`, `R1`, `R2`, `R3`, `FIX` stehen dort schon; nur den Ablauf am Ende ersetzen): Logo-Entwürfe (Fable, falls Wochen-Limit Fable unter 60 %, sonst Opus `xhigh`) neben R2 (Barrierefreiheit, Tempo) und R3 (Plan, Technik); danach R1 (Gestaltung, bewertet auch Logo und 3D; Fable, falls möglich); danach Korrektur mit Abschlussbildern nach `~/Pictures/Bildschirmfotos/webgipfel-neubau/phase-1/`.
3. **Wenn Phase 1b fertig ist:** Bilder ansehen; Logo, 3D-Weg und Schrift vorläufig entscheiden und in `Entscheidungen-Bau.md` unter „Gestaltung“ eintragen; `Neuaufbau/*.md` nach `website/planung/neuaufbau/` kopieren; Commit; Bilder an Maxi (SendUserFile) mit kurzem Bericht; Vault und Fahrplan nachtragen.
4. **Phase 2b als Workflow** (Agenten mit eigenen Dateien, höchstens drei gleichzeitig): Startseite; 3D-Szene für den Einstieg; Projekt-Karten mit Showreels als gemeinsame Teile; Bilder und Videos mit `Bildquellen.md` (Herkunft der alten Bilder klären, z. B. `gipfel.jpg`); Symbol-Set (etwa 20) und Baustein-Oberflächen (Bildideen stehen in den Textentwürfen aus 2a); Referenzseiten prüfen und reparieren plus Leiste „Gebaut von webgipfel“; danach Prüfer und Korrektur.
5. Phasen 3 bis 6 nach `PROMPT-Neubau.md`, Abschnitt 8. Für KI-Bilder: Vorschläge mit fertigen Prompts in eine Datei schreiben (Maxi erzeugt bei Higgsfield selbst), nichts Kostenpflichtiges auslösen.

## Hinweise für spätere Phasen (aus der Text-Prüfung vom 15.12.)

- **Referenzseiten (Phase 2b):** Die README-Dateien der Designreferenzen nennen fremde Vorbilder (SCHLOTZ: Refero/Slush; Isarwave: Animationen und Team-Bereich nach der Dala-Website; Kontorhaus: Animationen von steep.app übernommen, „Werte aus dem Originalcode“) und führen selbst als offene Aufgabe „Design-Herkunft in der Referenz transparent nennen“. Beim Reparieren: Herkunft in einer kleinen Zeile im Fuß der jeweiligen Referenzseite nennen, Hinweis „fiktiv/Konzeptprojekt“ und `noindex` auf jeder Seite prüfen (Kontorhaus-Startseite: Hinweis fehlt möglicherweise; Ladehof hat keine README). **Maxi vorlegen** (Risiko: übernommene Gestaltung als eigene Referenz; Anwalt prüft ohnehin die Designreferenzen).
- **Ladehof:** Die Flotten-Seite (`/referenzen/ladehof/fuer-flotten/`) zeigt erfundene Kundenstimmen mit echt klingenden Betrieben und Zahlen. Beim Reparieren entschärfen oder klar als erfunden kennzeichnen. In den Texten ist Ladehof deshalb von der Landing-Pages-Seite gestrichen.
- **MAT:** Link auf die Fallstudie nur, wenn sie live geht, sonst auf `/referenzen/mat-elektrotechnik/`. Auf der MAT-Seite sind Beschreibungen (Meta) abgeschnitten.
- **Leistungsseiten (Phase 3):** Die Texte liegen fertig vor; je Baustein steht eine Bildidee (meist nachgebaute Oberfläche). Vorgeschlagene Suchbegriffe: Onlineshops „Onlineshop erstellen lassen“, Logo „Logo erstellen lassen München“, Inhalte „Website-Texte München“, Betreuung „Website-Betreuung München“. Große Zeile Websites jetzt „Jede Seite führt zur Anfrage.“ (statt „Eine Website, die Anfragen bringt“, weil der Satz schon überall steht), Werbeanzeigen „Werbung, die mehr kostet, als sie bringt?“.
- **Offene Fragen an Maxi** (14 Gruppen) stehen am Ende von `Stichpunkte-Leistungen.md`.

## Kontingent: gemessene Werte (15.12., 04:25)

- 35 Minuten mit drei Opus-Agenten (hohe Denkstufe) kosteten rund 27 Prozentpunkte des 5-Stunden-Limits und 3 Prozentpunkte des Wochen-Limits (alle Modelle). Grob: ein 5-Stunden-Fenster reicht für etwa 370 Opus-Agenten-Minuten, eine Woche für etwa 3600. Der ganze Bau braucht geschätzt 3000 bis 4500.
- **Reserve für Maxi:** Steht das Wochen-Limit (alle Modelle) bei 80 % oder mehr, keinen neuen Workflow starten und auf den Wochen-Reset warten, damit Maxi Claude weiter für anderes nutzen kann. Gilt, bis Maxi etwas anderes sagt (Frage ist gestellt).
- Künftig je Phase **zwei Prüfer** (Gestaltung und Texte; Technik, Barrierefreiheit, Tempo, Plan) plus eine Korrektur, statt drei Prüfern.

## Automatischer Weckruf

- In der laufenden Claude-Sitzung ist ein wiederkehrender Weckruf eingerichtet (alle zwei Stunden). Er prüft diesen Stand und setzt fort, was stehen geblieben ist. Er lebt nur, solange die Claude-App offen ist, und läuft nach 30 Tagen aus.
- Voraussetzungen: Claude-App offen lassen, Mac am Strom (am Netzteil schläft er nicht ein), Deckel offen.

## Verlauf

- 14.12.2026 18:35: Phase 1 gestartet. 18:39: Phase 2a gestartet.
- 14.12.2026 18:57: Nutzungs-Limit erreicht, alle Agenten unterbrochen (Teilarbeit blieb liegen).
- 14.12.2026 22:46: Limit zurückgesetzt, beide Workflows liefen von selbst wieder an. Weckruf eingerichtet. Gegen 23:05 erneut Limit.
- 15.12.2026 03:41: Limit zurückgesetzt, dritter Anlauf. Um 03:50 beide Workflows angehalten, weil die Agenten bei jedem Abbruch von vorn begannen (kein Agent war je fertig geworden). Teilergebnisse: `assets/css/werte.css` (fertig), `grund.css` (fast), Schrift entschieden (Host Grotesk, Geist Mono), Schriftvergleich, Recherche für acht Leistungen, Textentwürfe für sieben.
- 15.12.2026 03:50: Neu gestartet mit sparsamer, unterbrechungsfester Arbeitsweise (siehe oben): Phase 1a und Phase 2a.
- 15.12.2026 04:24: Phase 2a (Leistungstexte) fertig, in 34 Minuten mit fünf Opus-Agenten nacheinander. Stichpunkte an Maxi geschickt.
