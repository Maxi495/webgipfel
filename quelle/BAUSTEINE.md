# Bausteine der neuen Website

Stand 15.12.2026 (Phase 1, Agent F3; überarbeitet nach den Prüfungen R1 bis R3; ergänzt nach den Prüfungen von Phase 2 und der Korrektur von Phase 3). Alle Bausteine sind in der Stilprobe zu sehen: `stilprobe/index.html` (Quelle `quelle/seiten/stilprobe/index.html`), lokal unter `http://localhost:<port>/stilprobe/`. Aussehen: `assets/css/bausteine.css`, Verhalten: `assets/js/site.js`. Eine leere Startseite zum Kopieren: `quelle/vorlagen/seite.html`. **Leistungsseiten** entstehen aus `quelle/vorlagen/leistung.html` nach dem Abschnitt „Seitenmuster Leistungsseite“ am Ende dieser Datei (seit Phase 3).

Wer eine Seite baut, braucht drei Dateien: `DESIGN.md` (Gestaltung und Regeln), diese Datei (Bausteine mit HTML) und `werkzeug/LIESMICH.md` (Seitenquelle, Marker, Bauen).

## Grundregeln

1. **Nur diese Bausteine, nur die Werte aus `assets/css/werte.css`, nur die Bewegungsmuster aus `DESIGN.md` (Motion).** Kein eigenes CSS in Seitenquellen, keine `style`-Angaben. Fehlt ein Baustein, wird er gemeldet (Bericht, Abschnitt „offen“), nicht selbst gebaut.
2. **Farben nur über Bereiche.** Ein Abschnitt ist grau (ohne Klasse), `weiss` oder `dunkel`. Bausteine darin passen sich von selbst an. Eine helle Karte bekommt `flaeche`, eine dunkle Karte `dunkel`, eine helle Insel im dunklen Abschnitt `hell` oder `weiss`. Nie eigene Hintergrundfarben.
3. **Rhythmus:** Abschnitte wechseln Grau, Hellweiß, Dunkelblau, aber nicht starr. Höchstens zwei dunkle Abschnitte hintereinander, der Fuß zählt mit. Gleiche Aufbauten nicht zweimal auf einer Seite. Höchstens zwei gleich breite Karten nebeneinander, drei nur ungleich breit (`aufteilung-5-4-3`). Leistungen immer als Leistungs-Zeilen, nie als Karten-Raster. Nebeneinander nur mit `aufteilung …` (Nr. 26), untereinander mit `stapel`.
4. **Jede Seite:** genau eine `h1` (im Einstieg), beide Knöpfe im Einstieg und am Ende (`<!-- teil:knoepfe -->`), jeder Abschnitt mit Überschrift hat `id` und `data-leiste` (Nummern-Leiste).
5. **Nummern sparsam, eine Zählweise je Bildschirm.** Das Nummer-Label („02 — LEISTUNGEN“) steht nur auf der Startseite über jedem Hauptabschnitt. Der Einstieg zählt dort als 01 und hat kein sichtbares Label, das erste Label ist 02. Unterseiten haben kein Nummer-Label, die Leiste zählt dort selbst. Keine Nummern in Aufklappern, Karten oder Listen neben einem Label; eigene Nummern haben nur die Schritte des Ablaufs.
6. **Texte:** Sie, Absender „webgipfel“, kurz, keine Superlative, Garantien, Ausrufezeichen, Floskeln. Jeder Text gegen die Checkliste in `Neuaufbau/08-Tonalitaet.md` und mit dem Skill `humanizer`. Ausgedachtes bekommt `data-platzhalter="Grund"` und kommt in `Neuaufbau/Platzhalter.md`.
7. **Pfeile und Häkchen** nie als Schriftzeichen, immer als Symbol (siehe „Symbol“). Gedankenstriche nur sparsam, der Strich im Nummer-Label ist gezeichnet.
8. **Bilder:** nur mit Eintrag in `Bildquellen.md`, AVIF und WebP in zwei Größen, Breite und Höhe angeben, unterhalb des ersten Bildschirms `loading="lazy"`, im ersten Bildschirm nie `lazy` und kein Bild größer als die Hauptüberschrift (sonst wird es zum größten Element).
9. **Bewegung:** höchstens zwei verschiedene kreative Momente je Bildschirm, höchstens einer je Abschnitt (der Punkt der Hauptüberschrift zählt als einer). Die `h1` selbst bewegt sich nie. Hereingleiten (`data-herein`) nicht an der `h1` und nicht an Teilen mit `data-moment`.
10. **Nach jeder Änderung** `node werkzeug/bauen.mjs`, vor dem Abgeben `node werkzeug/bauen.mjs --pruefen` (auch die Hinweise lesen), dann bei 390 und 1440 px ansehen (`werkzeug/aufnahme.mjs`), auch mit `--ruhig`, und das Tempo messen (`node werkzeug/tempo.mjs /adresse/`: größtes Element ist die `h1`, Handy unter 1 s).

## Inhalt

| Nr. | Baustein | Klasse | Wo |
|---|---|---|---|
| 1 | Knöpfe, Knopfgruppe, Text-Link | `knopf`, `knopfgruppe`, `pfeillink` | überall |
| 2 | Einstieg | `einstieg` | Anfang jeder Seite |
| 3 | Nummer-Label, Abschnittskopf | `nummer`, `abschnittskopf` | Anfang jedes Abschnitts |
| 4 | Nummern-Leiste | `data-leiste` | automatisch ab 900 px |
| 5 | Karte, Leistungs-Karte | `karte` | Stützen, Übersichten |
| 6 | Leistungs-Zeile | `leistungszeile` | Aufklapper, Übersicht |
| 7 | Etikett | `etikett` | Projekt-Karte, Fallstudie |
| 8 | Projekt-Karte mit Showreel | `projektkarte` | Startseite, Projekte, Leistungsseiten |
| 9 | Fallstudien-Karte | `fallstudie` | Startseite, Projekte |
| 10 | Aufklapper (Bereiche, Fragen) | `aufklapper` | Startseite, FAQ |
| 11 | Schritte | `schritte` | Startseite, Ablauf |
| 12 | Beleg-Zeilen | `belege` | Startseite |
| 13 | Aufzählung | `ul` ohne Klasse | überall |
| 14 | Zitat | `zitat` | Fallstudie |
| 15 | Verweis-Zeile, Hinweis-Zeile | `verweise`, `hinweiszeile` | Leistungsseiten, FAQ |
| 16 | Medium (Bild, Video) | `medium` | überall |
| 17 | Rahmen für Oberflächen | `rahmen-browser`, `rahmen-handy` | Leistungsseiten |
| 18 | Formular-Teile | `formular`, `feld`, `eingabe`, `wahlen`, `haken`, `meldung`, `fortschritt` | Kontakt, Rückruf |
| 19 | Wahl zwischen drei Wegen | `wege` | Kontakt |
| 20 | Zwei-Klick-Platzhalter | `zweiklick` | Kontakt (Kalender) |
| 21 | Ladesymbol | `laden` | Assistent, Formular, Zwei-Klick |
| 22 | Platzhalter-Markierung | `data-platzhalter` | überall, nur lokal sichtbar |
| 23 | Abschluss | `abschluss` | Ende jeder Seite |
| 24 | Symbol | `symbol` | überall |
| 25 | Kreative Momente | `data-moment` | gezielt |
| 26 | Aufteilung und Stapel | `aufteilung`, `stapel` | überall, wo Bausteine neben- oder untereinander stehen |
| 27 | Kapitel | `kapitel` | Textblock eines Bausteins auf Leistungsseiten |
| 28 | Sinnbild | `sinnbild` | einzelnes großes Linien-Symbol als Bild eines Bausteins |
| 29 | Cookie-Fenster und Messung | `cookie`, `wg:messung` | jede Seite (legt `site.js` selbst an) |
| – | Seitenmuster Leistungsseite | | Aufbau, Farben, Anordnungen der zehn Leistungsseiten |

---

## 1. Knöpfe, Knopfgruppe, Text-Link

**Zweck:** die zwei Wege zur Anfrage. Hauptknopf „Projekt anfragen“ (Dunkelblau mit Hellweiß, auf Dunkelblau umgekehrt), zweiter Knopf „Kostenloses Erstgespräch“ (ruhig, mit Rahmen). Hover nur mit Maus: Füllung steigt von unten, Text rollt nach oben.

**HTML:** Knöpfe nie von Hand schreiben, immer über Marker (Adressen setzt das Skript, auch `&leistung=…`):

```html
<!-- teil:knoepfe -->          <!-- beide Knöpfe und die Sicherheiten-Zeile -->
<!-- teil:knopf-anfrage -->    <!-- nur „Projekt anfragen“ -->
<!-- teil:knopf-termin -->     <!-- nur „Kostenloses Erstgespräch“ -->
<!-- teil:sicherheiten -->     <!-- nur die Zeile „Korrekturen bis zufrieden · …“ -->
```

Ergebnis (zur Orientierung):

```html
<div class="knopfgruppe">
  <div class="knopfgruppe-knoepfe">
    <a class="knopf knopf-haupt" href="/kontakt?weg=anfrage" data-ziel="anfrage"><span class="knopf-fuellung" aria-hidden="true"></span><span class="knopf-beschriftung"><span data-text="Projekt anfragen">Projekt anfragen</span></span></a>
    <a class="knopf knopf-ruhig" href="/kontakt?weg=termin" data-ziel="termin">…</a>
  </div>
  <p class="sicherheiten">Korrekturen bis zufrieden · Code, Zugänge und Domain gehören Ihnen</p>
</div>
```

Ein Knopf, der etwas auf der Seite auslöst (kein Link), als `<button>` mit demselben Innenleben:

```html
<button class="knopf knopf-haupt" type="button"><span class="knopf-fuellung" aria-hidden="true"></span><span class="knopf-beschriftung"><span data-text="Kalender laden">Kalender laden</span></span></button>
```

**Text-Link mit Pfeil** (für „Alle Projekte ansehen“, „So läuft ein Projekt ab“):

```html
<a class="pfeillink" href="{{seite:projekte}}"><span class="rollen"><span data-text="Alle Projekte ansehen">Alle Projekte ansehen</span></span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a>
```

**Varianten:** Fassung Einstieg (normal) und Fassung Seitenende: im Baustein `abschluss` werden die Knöpfe von selbst größer. Am Handy stehen beide Knöpfe untereinander über die volle Breite.
**Regeln:** Als Link zur Kontaktseite (überall auf den Seiten) nur „Projekt anfragen“ und „Kostenloses Erstgespräch“ (dazu „Kalender laden“ im Zwei-Klick). Keine weiteren Knopf-Farben, keine Pillen, keine Symbole im Knopf. `data-text` muss genau dem sichtbaren Text entsprechen. Der Text-Link ist kein Ersatz für die Knöpfe.

**Knöpfe in Formularen (seit Korrektur Phase 4):** Ein `<button>` mit demselben Innenleben. Beschriftung immer ein kurzes Verb oder die Handlung, `data-text` wie sichtbar.
- Hauptknopf (`knopf-haupt`) für den Schritt nach vorn: „Weiter“, „Projekt anfragen“ (Absenden der Anfrage), „Um Rückruf bitten“, „Senden“ (Assistent), „Anmelden“ (Ihr Projekt).
- Ruhiger Knopf (`knopf-ruhig`) für den Schritt zurück oder hinaus: „Zurück“, „Abmelden“.
- Im Cookie-Fenster sind „Ablehnen“ und „Zustimmen“ gleich (beide `knopf-haupt`), damit nichts zur Zustimmung drängt.
- Reihenfolge in Schritt-Formularen: der Knopf nach vorn zuerst, „Zurück“ danach. So bleibt „Weiter“ an derselben Stelle, wenn „Zurück“ ab Schritt 2 dazukommt . Der zweite Klick eines Doppelklicks (`event.detail > 1`) zählt bei diesen Knöpfen nicht (Kontaktseite), so trifft er nie „Zurück“ oder gleich „Projekt anfragen“.
- Ein einzelner Knopf in einem Kapitel (Danke-Seite) behält seine Breite (`.kapitel > .knopf`).

## 2. Einstieg

**Zweck:** erster Bildschirm. Die Hauptüberschrift besteht aus zwei Teilen (große Zeile und Leistungszeile) und ist das größte Element, auch am Handy. Sie steht sofort und bewegt sich nicht (Ladezeit); nur der runde Punkt am Ende setzt sich kurz danach. Beide Knöpfe sind ohne Scrollen sichtbar.

```html
<section class="einstieg breite" id="einstieg" data-leiste="Einstieg">
  <h1 class="einstieg-titel" data-moment="punkt">
    <span class="einstieg-gross">Vom ersten Schritt zum Gipfel<span class="punkt">.</span></span>
    <span class="einstieg-klein">Webagentur aus München für Websites, Landing Pages, SEO, KI und 3D.</span>
  </h1>
  <p class="vorspann einstieg-satz">Nutzen der Leistung in einem Satz (nur auf Leistungsseiten).</p>
  <!-- teil:knoepfe -->
  <div class="einstieg-buehne flaeche">… 3D-Szene oder Bild (nur Startseite) …</div>
</section>
```

**Varianten:**
- Startseite mit `einstieg-buehne`: ab 900 px Überschrift und Knöpfe links (6 Spalten, mittig in der Höhe), die Bühne rechts über die volle Höhe des Einstiegs (wie im 3D-Test, dort kommt die Szene hinein). Am Handy steht die Bühne unter den Knöpfen (4 : 3).
- Leistungsseite ohne Bühne, mit `einstieg-satz` (Nutzen in einem Satz). Große Zeile in `--gr-titel`. Auf Leistungsseiten (`art: leistung`) laufen unter 600 px große Zeile und Leistungszeile als fortlaufender Text der `h1` (seit Phase 3); das Aussehen ist gleich, aber der Browser misst die `h1` dann als Ganzes als größtes Element und nicht den Nutzen-Satz darunter (gemessen: vorher `p.vorspann`, danach `h1.einstieg-titel`). Deshalb im Einstieg einer Leistungsseite nichts zwischen die beiden Teile der `h1` setzen. Seit der Korrektur von Phase 4 gilt dasselbe für Kontakt- und Rechtsseiten (`art: kontakt`, `art: recht`), weil dort die große Zeile kurz ist.
- Andere Unterseiten (Über uns, Ablauf, FAQ, Projekte, Kontakt, Rechtliches): Klasse `einstieg-unterseite` an der `section`, dann steht die große Zeile in `--gr-h1`.
- Auf Unterseiten steht die Pfad-Anzeige automatisch darüber.
- **Erster Bildschirm von Unterseiten (seit Korrektur Phase 3):** Der Einstieg ist kurz, am Rechner (1350 × 940) steht oft schon der nächste Abschnitt im Bild. Dort nur Bausteine benutzen, deren Anordnung im eingebetteten CSS steht (Abschnittskopf, Aufteilung, Stapel, Leistungs-Zeilen, Aufklapper, Schritte, Kapitel); Anordnungen aus seiteneigenem CSS (`css-spaet`) laden später, und der Inhalt verrutscht (CLS). Am Handy darf kein Absatz im ersten Bildschirm größer sein als die `h1` (sonst ist er das größte Element).

**3D-Szene (Startseite, Phase 2):** Die Bühne der Startseite nicht von Hand schreiben, sondern `<!-- teil:einstieg-szene -->` als letztes Kind der `section.einstieg` nach `<!-- teil:knoepfe -->` setzen. Der Teil bringt die Bühne (`div.einstieg-buehne.szene`, ohne Fläche), das CSS (`assets/css/szene.css`) und das kleine Skript (`assets/js/szene.js`) eingebettet mit. Fünf Geräte als ansteigende Linie, MAT oben und am größten; Maus und Scrollen neigen die Gruppe, am Handy nur Scrollen und halb so viel, bei „Bewegung reduzieren“ und ohne JavaScript Standbild. Die Geräte verlinken nicht (Bild für Bildschirmleser mit Beschreibung); die Projekt-Karten weiter unten führen zu den Projekten. Lage der Geräte nur in `szene.css` ändern. Probe: `stilprobe/szene`.

**Regeln:** Die große Zeile ist ein Satz ohne eigene Zeilen-Spans; der Browser bricht um, trennt aber nie (`hyphens: manual`); passt ein langes Wort bei 320 px nicht, ein `&shy;` an die richtige Stelle setzen. Endet sie mit einem Punkt, steht er als `<span class="punkt">.</span>` und die `h1` bekommt `data-moment="punkt"`. Letztes Wort und Punkt hält `bauen.mjs` zusammen (Klasse `punkt-wort`), kein `<nobr>` in der Quelle. Fragen enden mit „?“ ohne Klasse und ohne `data-moment`. Kein `data-herein` im Einstieg. Bilder in der Bühne nie `loading="lazy"` und nie größer als die Überschrift (Faustwert: jedes Bild unter 60 % der Fläche der `h1`). Keine Unterzeile unter den Knöpfen außer der Sicherheiten-Zeile.

## 3. Nummer-Label und Abschnittskopf

**Zweck:** „02 — LEISTUNGEN“ über den Abschnitts-Überschriften der Startseite. Die Nummer ist dieselbe wie in der Nummern-Leiste. Auf Unterseiten steht der Abschnittskopf ohne Nummer-Label (Grundregel 5).

```html
<header class="abschnittskopf">
  <p class="nummer"><span class="ziffern label">02</span><i aria-hidden="true"></i><span class="label">Leistungen</span></p>   <!-- nur Startseite -->
  <h2>Was webgipfel für Ihren Betrieb <em>baut</em></h2>
  <p>Einleitung, höchstens drei Zeilen.</p>
</header>
```

**Varianten:** ohne Einleitung; `abschnittskopf-zeile` stellt ab 900 px einen Text-Link rechts neben die Überschrift, unten bündig (Projekte auf Leistungsseiten: `<h2>` und `<p><a class="pfeillink" …>Alle Projekte ansehen</a></p>`); `abschnittskopf-neben` setzt die Einleitung in Nebentext-Farbe; mit `data-moment="linie"` zieht beim Hereinscrollen eine Linie über die Breite, danach gleiten Label, Überschrift und Einleitung herein. Das Nummer-Label allein (ohne Nummer, nur Wort) geht als kleines Etikett in Karten: `<p class="nummer"><span class="label">Fallstudie</span></p>`.
**Regeln:** Nummer zweistellig, der Strich ist das `<i>` (nie „—“ tippen). Höchstens ein betontes Wort (`<em>`) je Überschrift. Überschrift ohne Punkt am Ende (der Punkt gehört nur der `h1`).

## 4. Nummern-Leiste

**Zweck:** zeigt ab 1200 px am linken Rand, wo man auf der Seite ist: oben die Nummer des aktuellen Abschnitts, unten die des letzten, dazwischen eine Spur mit einer Marke je Abschnitt. Der Punkt der Marke wandert beim Scrollen von Marke zu Marke. Mit der Maus erscheint an einer Marke der Name, ein Klick springt hin. Unter 1200 px aus, über dem Fuß blendet sie aus.

```html
<section class="abschnitt weiss" id="leistungen" data-leiste="Leistungen"> … </section>
```

**Regeln:** Jeder Abschnitt mit Überschrift braucht `id` und `data-leiste="Name"` (Name kurz, ein bis drei Wörter); kleine Abschnitte ohne Überschrift (Verweise) nicht. Die Nummer liest das Skript aus dem Nummer-Label des Abschnitts, sonst zählt es (der Einstieg ist 01). Erst ab zwei Abschnitten. Die Leiste ist für Bildschirmleser und Tastatur bewusst unsichtbar (sie wiederholt nur die Reihenfolge der Seite).

## 5. Karte und Leistungs-Karte

**Zweck:** eine Aussage mit kurzem Text, z. B. die vier Stützen oder Leistungen in der Übersicht.

```html
<article class="karte flaeche">          <!-- hell; dunkel: class="karte dunkel" -->
  <p class="label">Kurzes Etikett</p>
  <h3>Antwort innerhalb von 24 Stunden</h3>
  <p>Ein bis zwei Sätze.</p>
</article>

<a class="karte leistungskarte flaeche" href="{{seite:seo}}">
  <p class="label">Sichtbarkeit</p>
  <h3>SEO</h3>
  <p>Damit Ihr Betrieb bei Google gefunden wird.</p>
  <span class="karte-fuss pfeillink"><span class="rollen"><span data-text="Mehr zu SEO">Mehr zu SEO</span></span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></span>
</a>
```

**Varianten:** `flaeche` (hell) oder `dunkel`; als Link (`<a class="karte …">`) oder ohne.
**Regeln:** keine Symbol-Kacheln (Symbol + Überschrift + Dreizeiler im Raster), keine Zahlen-Kacheln. Höchstens zwei gleich breite Karten nebeneinander (`aufteilung-6-6`), drei nur ungleich (`aufteilung-5-4-3`), am besten helle und dunkle Karte gemischt. Leistungen nie als Karten-Raster, sondern als Leistungs-Zeilen (Nr. 6). Die Leistungs-Karte nur einzeln (z. B. als Verweis), nicht als Reihe.

## 6. Leistungs-Zeile

**Zweck:** eine Leistung als Zeile mit Name, einem Satz und Pfeil. Im Aufklapper der Startseite, in der Leistungsübersicht, als Verweis.

```html
<ul class="leistungszeilen">
  <li><a class="leistungszeile" href="{{seite:webdesign}}"><span class="leistungszeile-name">Websites</span><span class="leistungszeile-text">Ihr Betrieb im Netz, gebaut für Anfragen.</span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a></li>
</ul>
```

**Regeln:** ein Satz, höchstens etwa zwölf Wörter. Name genau wie in `quelle/teile/texte.json`.

## 7. Etikett

**Zweck:** nennt an Projekt-Karten und Fallstudien die Leistung.

```html
<span class="etikett">Website</span>
<ul class="etiketten" aria-label="Leistungen"><li class="etikett">Website</li><li class="etikett">SEO</li></ul>
```

**Regeln:** nur Leistungen, nie Branche, Kunde, Jahr oder Ergebnis.

## 8. Projekt-Karte mit Showreel

**Zweck:** ein Projekt mit Standbild; mit der Maus spielt beim Überfahren (und beim Tastatur-Fokus) ein kurzes stummes Video, am Handy, solange die Karte gut im Bild ist (immer nur eine).

```html
<a class="projektkarte" href="/referenzen/isarwave/" data-zeiger="karte" data-showreel>
  <span class="projektkarte-bild">
    <picture><source type="image/avif" srcset="/assets/bild/projekte/projekt-isarwave-480.avif 480w, /assets/bild/projekte/projekt-isarwave-960.avif 960w" sizes="(min-width: 900px) 45vw, 100vw"><img src="/assets/bild/projekte/projekt-isarwave-960.webp" srcset="/assets/bild/projekte/projekt-isarwave-480.webp 480w, /assets/bild/projekte/projekt-isarwave-960.webp 960w" sizes="(min-width: 900px) 45vw, 100vw" width="960" height="640" alt="" loading="lazy" decoding="async"></picture>
    <video muted loop playsinline preload="none" aria-hidden="true" data-src="/assets/bild/projekte/projekt-isarwave.mp4"></video>
  </span>
  <div class="projektkarte-text"><h3 class="projektkarte-name h3">Isarwave</h3><span class="etikett">Website</span></div>
</a>
```

**Als Teil (Phase 2, so verwenden):** `<!-- teil:projekt-karte name=schlotz -->` (Namen: `kontorhaus`, `schlotz`, `isarwave`, `ladehof`, `mat-elektrotechnik`). Name, Etikett, ein Satz darüber, was gebaut wurde, und Ziel stehen in `quelle/teile/projekte/daten.json` (Deutsch und Englisch). Unter Name und Etikett steht der Satz als `<span class="klein nebentext">`. Der Name ist eine `h3` (seit 15.12.2026), Karten stehen also unter einer `h2`. Die Designreferenzen führen zu `/referenzen/<name>/`, MAT zur Fallstudie. Bilder und Showreels erneuert `node werkzeug/projekte-aufnehmen.mjs --port <port>`.

**Vorhandene Dateien** (`assets/bild/projekte/`): `projekt-<name>-480|960.avif|webp` und `projekt-<name>.mp4` für `isarwave`, `kontorhaus`, `ladehof`, `schlotz`, `mat-elektrotechnik`. Ziele: Designreferenzen `/referenzen/<name>/`, MAT `{{seite:mat-elektrotechnik}}`.
**Varianten:** mehrere Karten in `<div class="aufteilung aufteilung-versetzt">` (zwei je Reihe, die zweite tiefer, Nr. 26), ein bis zwei Karten auf Leistungsseiten.
**Regeln:** Video nur mit `data-src` (lädt erst beim ersten Abspielen), nie `autoplay`, nie mit Ton. Am Handy spielt das Showreel höchstens 5 Sekunden, sobald die Karte gut im Bild ist, dann steht wieder das Standbild (WCAG 2.2.2). Bei „Bewegung reduzieren“ und Datensparen bleibt das Standbild. Kontorhaus, SCHLOTZ, Isarwave und Ladehof sind Designreferenzen: kein Auftraggeber, keine Ergebnisse, keine Zitate, kein Hinweis „Kunde“. Tonwert nie.

## 9. Fallstudien-Karte

**Zweck:** ein echtes Kundenprojekt groß, Bild links, Text rechts (ab 900 px).

```html
<article class="fallstudie dunkel">
  <div class="medium medium-oben" data-moment="ausschnitt">
    <picture>… projekt-mat-elektrotechnik …<img … alt="Startseite der Website von MAT Elektrotechnik" loading="lazy"></picture>
  </div>
  <div class="fallstudie-text">
    <p class="nummer"><span class="label">Fallstudie</span></p>
    <h3 class="h2">MAT Elektrotechnik</h3>
    <p>Ausgangslage in ein bis zwei Sätzen.</p>
    <ul class="etiketten" aria-label="Leistungen"><li class="etikett">Website</li></ul>
    <a class="pfeillink" href="{{seite:mat-elektrotechnik}}"><span class="rollen"><span data-text="Fallstudie ansehen">Fallstudie ansehen</span></span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a>
  </div>
</article>
```

**Als Teil (Phase 2, so verwenden):** `<!-- teil:fallstudie name=mat-elektrotechnik -->`, Texte in `quelle/teile/projekte/daten.json`. Die Ausgangslage ist ein Platzhalter (`data-platzhalter`), bis der Kunde Text liefert; dann nur `ausgangslage` in `daten.json` ändern und `data-platzhalter` in `fallstudie.html` entfernen.

**Varianten:** `dunkel` (Standard, hebt sich auf Grau ab) oder `flaeche`.
**Regeln:** nur echte Kundenprojekte (heute nur MAT Elektrotechnik). Ausgangslage und Ziel nur vom Kunden, bis dahin `data-platzhalter`. Liefert der Kunde bis zum Live-Gang nichts, steht dort der Kartensatz aus `daten.json` (`satz`), ohne `data-platzhalter` (so in `Neuaufbau/Platzhalter.md` festgehalten).

## 10. Aufklapper

**Zweck:** die fünf Leistungsbereiche der Startseite und die Fragen der FAQ. Echtes `<details>`, funktioniert ohne Skript; mit Skript gleiten Höhe und Deckkraft.

```html
<div class="aufklapper-liste">
  <details class="aufklapper">
    <summary class="aufklapper-kopf">
      <span class="aufklapper-zeichen" aria-hidden="true"></span>
      <h3 class="aufklapper-titel">Web</h3>
      <span class="aufklapper-vorschau">Websites, Landing Pages, Onlineshops</span>
    </summary>
    <div class="aufklapper-inhalt">
      <ul class="leistungszeilen">…</ul>
    </div>
  </details>
</div>

<!-- Fragen (FAQ): kleine Fassung -->
<details class="aufklapper aufklapper-klein">
  <summary class="aufklapper-kopf"><span class="aufklapper-zeichen" aria-hidden="true"></span><h3 class="aufklapper-titel">Gehört mir die Website danach?</h3></summary>
  <div class="aufklapper-inhalt"><p>Ja. Code, Zugänge und Domain gehören Ihnen.</p></div>
</details>
```

**Varianten:** `open` am ersten Bereich, damit man sieht, dass es aufgeht; `aufklapper-klein` für Fragen.
**Regeln:** Das Zeichen (Plus, offen Minus) steht links vor dem Titel, nicht in der rechten Außenspalte, wo der feste Menü-Knopf liegt. Keine Nummern (Grundregel 5). Im `summary` nur die gezeigten Teile, keine Links. Die Überschrift im `summary` passt zur Gliederung (`h3` unter einer `h2`). Kein `name`-Attribut (mehrere dürfen offen sein).

## 11. Schritte

**Zweck:** der Ablauf in vier Schritten. Ab 900 px steigen die Schritte von links unten nach rechts oben an (der Weg zum Gipfel).

```html
<ol class="schritte" data-moment="linie">
  <li class="schritt">
    <span class="schritt-nummer" aria-hidden="true">01</span>
    <h3 class="schritt-titel">Erstgespräch und Analyse</h3>
    <p class="schritt-text">Ein bis zwei Sätze.</p>
  </li>
  …
</ol>
```

**Fassung „aktueller Schritt“ (Kundenbereich, seit Phase 4):** `/ihr-projekt` markiert den Stand eines Projekts: erledigte Schritte mit `class="ist-erledigt"` in Schwarz, der aktuelle mit `aria-current="step"` in Alpenblau mit dem runden Punkt auf der Linie, spätere in Nebentext-Farbe. Die kurze Zeile steht als `schritt-text` unter dem aktuellen Schritt. Das CSS dazu steht in `assets/css/seiten/ihr-projekt.css` (`.s-ihr-projekt-schritte`); braucht eine zweite Seite diese Fassung, gehört es nach `bausteine.css`.

**Regeln:** genau vier Schritte (die Treppe ist auf vier gebaut), Namen aus dem Plan (1 Erstgespräch und Analyse · 2 Konzept und Design · 3 Entwicklung · 4 Launch; Varianten für SEO, Werbeanzeigen, KI auf der Seite „Ablauf“). Keine Dauer, keine Wörter wie „Schritt 1“ oder „Phase“. `data-moment="linie"` ist der eine Moment dieses Abschnitts.

## 12. Beleg-Zeilen

**Zweck:** eine Aussage und ein prüfbarer Beleg je Zeile (Startseite, Abschnitt Belege).

```html
<dl class="belege">
  <div class="beleg">
    <dt class="beleg-aussage">Schnelle Antwort</dt>
    <dd class="beleg-nachweis">Antwort auf Anfragen innerhalb von <span class="mono">24</span> Stunden.</dd>
  </div>
</dl>
```

**Regeln:** nur echte Belege (gemessene Ladezeit, Antwort in 24 Stunden, seit 2024, Fallstudie MAT). Die Designreferenzen nie als Beleg für eigene Gestaltung anführen: Ihre Fußtexte nennen fremde Vorbilder. Zahlen in `mono`. Keine Kennzahlen-Kacheln, keine großen Zahlen als Blickfang. Ein Messwert, der noch nicht gemessen ist, bekommt `data-platzhalter`.

## 13. Aufzählung

**Zweck:** kurze Listen im Text. Eine Liste ohne Klasse bekommt den Punkt in der Akzentfarbe, eine nummerierte Liste „01“ in Geist Mono (`grund.css`).

```html
<ul><li>Erstgespräch kostenlos, 30 Minuten</li><li>Texte bei Webprojekten im Preis</li></ul>
<ol><li>…</li></ol>
```

**Regeln:** höchstens etwa sechs Punkte, kein erzwungener Dreier.

## 14. Zitat

**Zweck:** Kundenstimme in einer Fallstudie, später Kundenstimmen.

```html
<figure class="zitat">
  <blockquote><p>„Höchstens drei Zeilen.“</p></blockquote>
  <figcaption><span class="zitat-name">Vorname Name</span><span class="zitat-rolle">Rolle, Betrieb</span></figcaption>
</figure>
```

**Regeln:** nur echte Stimmen mit Freigabe; bis dahin `data-platzhalter` und nichts davon geht live. Deutsche Anführungszeichen „ “. Kein Gedankenstrich vor dem Namen.

## 15. Verweis-Zeile und Hinweis-Zeile

**Zweck:** verwandte Leistungen am Ende einer Leistungsseite; feste Zeile zum KI-Assistenten (keine Einblendung, keine Chat-Blase).

```html
<nav class="verweise" aria-label="Verwandte Leistungen">
  <p class="label">Passt dazu</p>
  <ul class="verweise-liste">
    <li><a class="pfeillink" href="{{seite:landing-pages}}"><span class="rollen"><span data-text="Landing Pages">Landing Pages</span></span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a></li>
  </ul>
</nav>

<aside class="hinweiszeile flaeche">
  <p class="hinweiszeile-text"><strong>Fragen zum Angebot?</strong> Der KI-Assistent antwortet.</p>
  <a class="pfeillink" href="{{seite:assistent}}"><span class="rollen"><span data-text="KI-Assistent fragen">KI-Assistent fragen</span></span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a>
</aside>
```

**Fassung mit Leistungs-Zeilen (Leistungsseiten, seit Phase 3):** `verweise-zeilen` zusätzlich an der `nav`, statt `verweise-liste` eine Liste `leistungszeilen` (Nr. 6). Jeder Verweis hat dann Name und einen Satz, wann die Leistung passt. Die Zeilen bringen ihre Linien mit, das Label steht ab 900 px links oben.

```html
<nav class="verweise verweise-zeilen" aria-label="Verwandte Leistungen">
  <p class="label">Passt dazu</p>
  <ul class="leistungszeilen">
    <li><a class="leistungszeile" href="{{seite:seo}}"><span class="leistungszeile-name">SEO</span><span class="leistungszeile-text">Wenn Ihre Seite über die Grundlage hinaus bei Google gefunden werden soll.</span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a></li>
  </ul>
</nav>
```

**Regeln:** zwei bis vier Verweise. Die Hinweis-Zeile höchstens einmal je Seite.

## 16. Medium (Bild und Video)

**Zweck:** jedes Bild und Video in festem Seitenverhältnis, Ecken 8 px, Grund `--flaeche`, solange es lädt.

```html
<figure>
  <div class="medium">                       <!-- 3 : 2; dazu medium-4-5, medium-16-9, medium-1-1; medium-oben zeigt den oberen Rand -->
    <picture><source type="image/avif" srcset="… 480w, … 960w" sizes="(min-width: 900px) 50vw, 100vw"><img src="….webp" srcset="… 480w, … 960w" sizes="(min-width: 900px) 50vw, 100vw" width="960" height="640" alt="Was zu sehen ist" loading="lazy" decoding="async"></picture>
  </div>
  <figcaption class="bildunterschrift">Kurz, nur wenn es etwas erklärt.</figcaption>
</figure>

<!-- Video: Standbild als verzögert geladenes Bild darunter, Video darüber (kein poster: das lädt sonst sofort mit) -->
<div class="medium medium-16-9">
  <picture>…<img src="….webp" … width="960" height="540" alt="Was zu sehen ist" loading="lazy" decoding="async"></picture>
  <video muted loop playsinline preload="none" aria-hidden="true" data-video data-src="/assets/bild/….mp4"></video>
</div>
```

**Anderes Format am Handy** (z. B. F1 Bergfoto: 16 : 9, am Handy der 4 : 5-Ausschnitt `ueber-uns-berg-hoch-*`): Klasse `medium-handy-4-5` dazu und die Handy-Bilder als erste `<source>` mit `media`:

```html
<div class="medium medium-16-9 medium-handy-4-5">
  <picture>
    <source media="(max-width: 599px)" type="image/avif" srcset="/assets/bild/foto/ueber-uns-berg-hoch-640.avif 640w, /assets/bild/foto/ueber-uns-berg-hoch-960.avif 960w" sizes="100vw">
    <source media="(max-width: 599px)" type="image/webp" srcset="/assets/bild/foto/ueber-uns-berg-hoch-640.webp 640w, /assets/bild/foto/ueber-uns-berg-hoch-960.webp 960w" sizes="100vw">
    <source type="image/avif" srcset="… 960w, … 1440w, … 1920w" sizes="100vw">
    <img src="….webp" srcset="…" sizes="100vw" width="1920" height="1080" alt="Was zu sehen ist" loading="lazy" decoding="async">
  </picture>
</div>
```

**Regeln:** Video stumm, `preload="none"`, kein `poster`-Attribut, das Standbild steht als `img` mit `loading="lazy"` davor im Medium. Es spielt nur im Bild (`data-video`); `site.js` setzt in die Ecke einen Knopf „Video anhalten“ / „Video abspielen“ (44 px, Pflicht für bewegte Inhalte über 5 Sekunden, WCAG 2.2.2). Bei „Bewegung reduzieren“ und Datensparen nur das Standbild, ohne Knopf. Videos mit Ton nur mit Untertiteln und nie von selbst. Kein Text auf Fotos, keine Filter, keine Etiketten über dem Bild. Alternativtext beschreibt, was zu sehen ist; reiner Schmuck `alt=""`.

## 17. Rahmen für nachgebaute Oberflächen

**Zweck:** zeigt eine Website im Browser-Fenster oder am Handy, flach und schlicht (keine Ampel-Punkte, keine Schatten).

```html
<figure class="rahmen-browser">
  <div class="rahmen-leiste" aria-hidden="true"><span class="rahmen-adresse mono hell">ihr-betrieb.de</span></div>
  <div class="medium medium-oben">…Bild oder nachgebaute Oberfläche…</div>
</figure>

<figure class="rahmen-handy">
  <div class="medium">…Bild 390 × 844…</div>
</figure>
```

**Nachgebaute Oberflächen:** Baukasten mit der Vorsilbe `ob-` in `assets/css/oberflaechen.css`, alle fertigen Oberflächen samt HTML in `quelle/OBERFLAECHEN.md` (Abschnitt 5), zu sehen unter `/stilprobe/oberflaechen`. Einbinden mit `css-spaet: /assets/css/oberflaechen.css` im Kopfblock (lädt, ohne die erste Anzeige aufzuhalten).

**Regeln:** Inhalt ist ein echtes Bildschirmfoto (Alternativtext sagt, was es zeigt) oder eine nachgebaute Oberfläche aus HTML; die bekommt `role="img"` und `aria-label` und enthält nur erkennbare Beispiele („Ihr Betrieb“), keine erfundenen Kunden, Bewertungen oder Zahlen. Adresse: echte Adresse des Projekts oder „ihr-betrieb.de“.

## 18. Formular-Teile

**Zweck:** Anfrage, Rückruf, später Kundenbereich. Bezeichnung über dem Feld, Fehler darunter mit Symbol und Text.

```html
<form class="formular" …>
  <div class="feld">
    <label class="feld-name" for="f-name">Name</label>
    <input class="eingabe" id="f-name" name="name" type="text" autocomplete="name" required>
  </div>
  <div class="feld">
    <label class="feld-name" for="f-mail">E-Mail</label>
    <input class="eingabe" id="f-mail" name="email" type="email" autocomplete="email" required aria-invalid="true" aria-describedby="f-mail-fehler">
    <p class="feld-fehler" id="f-mail-fehler"><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#hinweis"/></svg>Bitte prüfen Sie die E-Mail-Adresse.</p>
  </div>
  <div class="feld">
    <label class="feld-name" for="f-text">Ihr Vorhaben</label>
    <p class="feld-hilfe" id="f-text-hilfe">Ein paar Sätze reichen.</p>
    <textarea class="eingabe" id="f-text" name="beschreibung" rows="5" aria-describedby="f-text-hilfe" required></textarea>
  </div>

  <!-- Leistungen ankreuzen: alle zehn plus „Noch unsicher“, value = Kennung (für ?leistung=…) -->
  <fieldset class="wahlfeld">
    <legend class="feld-name">Worum geht es? <span class="feld-zusatz">Mehrere möglich</span></legend>
    <div class="wahlen">
      <label class="wahl"><input type="checkbox" name="leistungen" value="webdesign"><span class="kaestchen" aria-hidden="true"><svg class="symbol" focusable="false"><use href="/assets/symbol/symbole.svg#haken"/></svg></span>Websites</label>
      …
      <label class="wahl"><input type="checkbox" name="leistungen" value="unsicher"><span class="kaestchen" aria-hidden="true"><svg class="symbol" focusable="false"><use href="/assets/symbol/symbole.svg#haken"/></svg></span>Noch unsicher</label>
    </div>
  </fieldset>

  <!-- Datenschutz-Häkchen -->
  <label class="haken"><input type="checkbox" name="datenschutz" required><span class="kaestchen" aria-hidden="true"><svg class="symbol" focusable="false"><use href="/assets/symbol/symbole.svg#haken"/></svg></span><span>Ich bin einverstanden, dass webgipfel meine Angaben zur Bearbeitung der Anfrage speichert. Mehr dazu in der <a href="{{seite:datenschutz}}">Datenschutzerklärung</a>.</span></label>

  <!-- Meldungen -->
  <div class="meldung meldung-fehler" role="alert"><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#hinweis"/></svg><div><p class="meldung-titel">Eine Angabe fehlt noch.</p><p>Bitte prüfen Sie die <a href="#f-mail">E-Mail-Adresse</a>.</p></div></div>
  <div class="meldung flaeche" role="status"><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#haken"/></svg><div><p class="meldung-titel">Danke, Ihre Anfrage ist angekommen.</p><p>webgipfel meldet sich innerhalb von 24 Stunden.</p></div></div>
</form>

<!-- Fortschritt im Schritt-für-Schritt-Formular -->
<div class="fortschritt">
  <p class="fortschritt-stand mono">Schritt 2 von 4 · Beschreibung</p>
  <ol class="fortschritt-liste">
    <li class="ist-erledigt">Leistungen</li><li aria-current="step">Beschreibung</li><li>Kontakt</li><li>Absenden</li>
  </ol>
</div>
```

**Varianten:** jedes Teil auf hell und dunkel; auf Dunkelblau zeigt sich der Fehler in Hellweiß mit Symbol (Rot wäre zu schwach). `--schritte` am Fortschritt nur, wenn es nicht vier Schritte sind (einzige erlaubte `style`-Angabe).
**Erster Bildschirm (seit Korrektur Phase 4):** Die Anordnung von Formular, Feld, Eingabe, Auswahl-Kacheln, Fortschritt und Wegen (Nr. 19) steht vor `@kritisch-ende` in `bausteine.css` und ist in jede Seite eingebettet. Seiten mit Formular im Einstieg (Kontakt, Assistent, Ihr Projekt) brauchen dafür keine Abschrift mehr.
**Regeln:** keine Platzhalter statt Bezeichnung; Pflichtfelder wie heute (Name, E-Mail, Unternehmen, Beschreibung), freiwillige mit `<span class="feld-zusatz">freiwillig</span>`. Fehler immer als Text, nie nur Farbe; `aria-invalid` und `aria-describedby` setzen. Signalrot nur hier. Die Prüf- und Sende-Logik gehört zur Kontaktseite (Phase 4).

## 19. Wahl zwischen drei Wegen

**Zweck:** oben auf der Kontaktseite: Projekt anfragen · Kostenloses Erstgespräch · Rückruf. Der gewählte Weg ist dunkel hinterlegt, der Punkt markiert ihn. Das Skript zeigt den passenden Teil und liest `?weg=` und `?leistung=` aus der Adresse.

```html
<fieldset class="wege" data-wege>
  <legend class="nur-vorlesen">Wie möchten Sie anfangen?</legend>
  <label class="weg"><input type="radio" name="weg" value="anfrage" data-weg-ziel="#weg-anfrage" checked><span class="weg-ring" aria-hidden="true"></span><span class="weg-name">Projekt anfragen</span><span class="weg-text">Beschreiben Sie Ihr Vorhaben. Antwort innerhalb von 24 Stunden.</span></label>
  <label class="weg"><input type="radio" name="weg" value="termin" data-weg-ziel="#weg-termin"><span class="weg-ring" aria-hidden="true"></span><span class="weg-name">Kostenloses Erstgespräch</span><span class="weg-text">30 Minuten per Video, Telefon oder persönlich in München.</span></label>
  <label class="weg"><input type="radio" name="weg" value="rueckruf" data-weg-ziel="#weg-rueckruf"><span class="weg-ring" aria-hidden="true"></span><span class="weg-name">Rückruf</span><span class="weg-text">Sie hinterlassen Ihre Nummer, webgipfel ruft zurück.</span></label>
</fieldset>
<div id="weg-anfrage">…</div>
<div id="weg-termin" hidden>…</div>
<div id="weg-rueckruf" hidden>…</div>
```

**Regeln:** Werte genau `anfrage`, `termin`, `rueckruf` (Adress-Regel). Der Fokus auf dem gewählten (dunkel gefüllten) Weg ist hellweiß, nie Alpenblau auf Dunkelblau.

**So macht es die Kontaktseite (seit Phase 4, gilt):** Die Radioknöpfe haben die `id` `weg-wahl-anfrage`, `weg-wahl-termin`, `weg-wahl-rueckruf` und `aria-controls` auf ihren Teil; die Teile (`#weg-anfrage`, `#weg-termin`, `#weg-rueckruf`, Klasse `s-kontakt-teil`) tragen kein `hidden` und kein `data-weg-ziel`. Welcher Teil zu sehen ist, entscheidet CSS mit `main:has(#weg-wahl-…:checked)` (in `assets/css/seiten/kontakt.css`). So geht die Wahl auch ohne JavaScript, und beim Laden springt nichts. Ein kleines Skript direkt nach den Wegen setzt `?weg=` schon vor dem ersten Bild; der Teil `wege` in `site.js` setzt weiter `?weg` und `?leistung` und stört nicht. Browser ohne `:has` zeigen alle drei Teile untereinander.

## 20. Zwei-Klick-Platzhalter

**Zweck:** fremde Inhalte (Calendly-Kalender) laden erst nach dem Klick auf „Kalender laden“.

```html
<div class="zweiklick flaeche" data-zweiklick data-quelle="https://…" data-titel="Kalender für das Erstgespräch" data-text-laden="Kalender lädt">
  <svg class="symbol" aria-hidden="true" focusable="false" data-zweiklick-hinweis><use href="/assets/symbol/symbole.svg#kalender"/></svg>
  <p class="h4" data-zweiklick-hinweis>Termin für das Erstgespräch wählen</p>
  <p class="zweiklick-text" data-zweiklick-hinweis>Der Kalender kommt von Calendly. Erst wenn Sie ihn laden, werden Daten an Calendly übertragen. Mehr dazu in der <a href="{{seite:datenschutz}}">Datenschutzerklärung</a>.</p>
  <button class="knopf knopf-haupt" type="button" data-zweiklick-laden data-zweiklick-hinweis><span class="knopf-fuellung" aria-hidden="true"></span><span class="knopf-beschriftung"><span data-text="Kalender laden">Kalender laden</span></span></button>
  <div data-zweiklick-ziel hidden></div>
</div>
```

**Ohne Adresse (seit Korrektur Phase 4):** Enthält der Kasten ein Element mit `data-zweiklick-ersatz` (z. B. ein Satz mit der E-Mail-Adresse), zeigt CSS bei fehlender oder ungültiger `data-quelle` nur diesen Ersatz und blendet „Kalender laden“ und die Calendly-Texte (`.zweiklick-text` mit `data-zweiklick-hinweis`) aus; es wird nichts gemeldet. So bleibt der Weg „Kostenloses Erstgespräch“ bedienbar, falls die Adresse beim Live-Gang fehlt.

**Regeln:** `data-quelle` nur mit `https://`; ohne Adresse lädt nichts (so in der Stilprobe). `data-titel` (Titel des Rahmens) und `data-text-laden` (Text neben dem Ladesymbol) in der Sprache der Seite setzen; fehlen sie, nimmt das Skript „Kalender“/„Kalender lädt“ bzw. auf Englisch „Calendar“/„Loading calendar“. Das Skript meldet den Klick als Ereignis `webgipfel:zweiklick` an `document` (für die Messung nach Zustimmung), seit der Korrektur von Phase 4 nur, wenn wirklich ein Kalender mit gültiger Adresse lädt. Der Text nennt den Anbieter und verlinkt den Datenschutz.

## 21. Ladesymbol

**Zweck:** drei Punkte, die nacheinander gesetzt werden (Assistent schreibt, Kalender lädt, Formular sendet).

```html
<span class="laden" role="status"><span class="laden-punkte" aria-hidden="true"><i></i><i></i><i></i></span><span>Der Assistent schreibt</span></span>
```

**Regeln:** immer mit Text daneben (oder `nur-vorlesen`). Bei „Bewegung reduzieren“ stehen die Punkte still.

## 22. Platzhalter-Markierung

```html
<p data-platzhalter="Ausgangslage MAT: Text kommt vom Kunden">…</p>
```

In der lokalen Vorschau gestrichelt rot umrandet, live unsichtbar. `node werkzeug/bauen.mjs --platzhalter` listet alle Stellen. Jede Stelle auch in `Neuaufbau/Platzhalter.md` eintragen (Stilproben ausgenommen); der Grund beginnt mit der Nummer dort, z. B. `data-platzhalter="Nr. 7, Annahme: Maxi bestätigt"`. Annahme-Stellen einer Leistungsseite teilen sich eine Nummer (eine Zeile je Seite), die ausgedachten FAQ-Fragen ebenso.

## 23. Abschluss

**Zweck:** Ende jeder Seite: eine Frage oder Aussage, beide Knöpfe in der großen Fassung, Sicherheiten-Zeile.

```html
<section class="abschnitt dunkel abschluss" id="anfrage" data-leiste="Anfrage">
  <div class="breite raster">
    <div class="abschluss-inhalt">
      <p class="nummer"><span class="ziffern label">07</span><i aria-hidden="true"></i><span class="label">Anfrage</span></p>   <!-- nur Startseite -->
      <h2 class="h1 abschluss-titel">Ihr Betrieb als nächstes <em>Projekt</em>?</h2>
      <!-- teil:knoepfe -->
    </div>
  </div>
</section>
```

**Varianten:** `dunkel` (Standard) oder grau/`weiss`, wenn der Abschnitt davor schon dunkel ist (sonst drei dunkle Flächen mit dem Fuß). Mit einem Satz zwischen Überschrift und Knöpfen (Leistungsseiten, seit Phase 3): `<p class="vorspann abschluss-satz">Ein bis zwei Sätze.</p>` direkt nach der `h2`; er rückt von selbst näher an die Überschrift.
**Regeln:** keine weiteren Knöpfe, keine Formularfelder, keine Zahlen.

## 24. Symbol

```html
<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg>
```

Vorhanden (33, Stand 15.12.2026; Bedeutung und Verwendung in `quelle/OBERFLAECHEN.md`, Abschnitt 7): `pfeil`, `pfeil-schraeg`, `haken`, `hinweis`, `kalender`, `schloss`, `pause`, `abspielen`; Bereiche `bereich-web`, `bereich-sichtbarkeit`, `bereich-ki-3d`, `bereich-marke`, `bereich-betreuung`; Leistungen `leistung-<kennung>` für alle zehn Kennungen; dazu `telefon`, `brief`, `uhr`, `ort`, `pruefliste`, `kreuz`, `video`, `mauszeiger`, `ordner`, `sicherung`. Größe 1,25 em, Farbe aus der Schriftfarbe. Neue Symbole (das Set für die Leistungsseiten) als weiteres `<symbol>` in `assets/symbol/symbole.svg` nach den Regeln in `DESIGN.md` (24 × 24, Strich 1,5, runde Enden). Ein Symbol mit Bedeutung ohne Text daneben bekommt `role="img"` und `aria-label` statt `aria-hidden`.

## 25. Kreative Momente und Hereingleiten

| Angabe | Moment | Wo | Regel |
|---|---|---|---|
| `data-herein`, `data-herein="gruppe"` | Hereingleiten | Blöcke unterhalb des ersten Bildschirms | Grundmuster, kein „Moment“ |
| `data-moment="punkt"` an der `h1` | Der Punkt setzt | Hauptüberschrift, wenn sie mit Punkt endet | nur CSS; die `h1` selbst steht sofort (größtes Element) |
| `data-moment="zeilen"` an einer großen Überschrift | Zeilen aus der Maske | große Abschnitts-Überschriften der Startseite, unterhalb des ersten Bildschirms, nie an der `h1` | Zeilen in `<span class="zeile"><span>…</span></span>` |
| `data-moment="ausschnitt"` an `.medium` | Ausschnitt öffnet sich | Fallstudie, Projektbilder, Bergfoto | ein Bild je Abschnitt |
| `data-moment="linie"` an `.abschnittskopf` oder `.schritte` | Linie zieht | Beginn wichtiger Abschnitte, Ablauf | |
| `data-moment="walze"` an einem Element mit `.ziffern` | Ziffern-Walze | echte Werte, Schritt-Nummern | nie für erfundene Zahlen, nie als Kachel |

**Regeln:** höchstens zwei verschiedene Momente je Bildschirm, einer je Abschnitt. Was beim Laden schon im Bild ist, bewegt sich nicht (außer dem Punkt der `h1`). Bei „Bewegung reduzieren“ steht alles sofort. Keine weiteren Muster erfinden (keine Parallaxe, kein Federn, keine Karussells, keine stehenden Scroll-Strecken).

## 26. Aufteilung und Stapel

**Zweck:** Bausteine nebeneinander im 12er-Raster (Text neben Bild oder Oberfläche, ungleiche Karten, versetzte Projekt-Karten) und untereinander mit festem Abstand. Am Handy steht alles untereinander. Eigenes CSS für Anordnungen ist in Seiten verboten; es gibt nur diese Klassen.

```html
<!-- Text neben Bild (ab 900 px 7 + 5 Spalten); 5-7 tauscht die Breiten -->
<div class="aufteilung aufteilung-7-5 aufteilung-mitte">
  <div class="fliesstext">…</div>
  <figure>… Medium oder Rahmen …</figure>
</div>

<!-- Drei ungleiche Karten (5 + 4 + 3), ab 600 px zwei je Reihe -->
<div class="aufteilung aufteilung-5-4-3">
  <article class="karte flaeche">…</article>
  <article class="karte dunkel">…</article>
  <a class="karte leistungskarte flaeche" href="{{seite:seo}}">…</a>
</div>

<!-- Projekt-Karten: zwei je Reihe, die zweite tiefer gesetzt -->
<div class="aufteilung aufteilung-versetzt">
  <a class="projektkarte" …>…</a>
  <a class="projektkarte" …>…</a>
</div>

<!-- Stapel: Teile eines Abschnitts untereinander, 64 px Abstand -->
<div class="breite stapel">
  <header class="abschnittskopf">…</header>
  <article class="fallstudie dunkel">…</article>
  <p><a class="pfeillink" …>…</a></p>
</div>
```

| Klasse | ab 600 px | ab 900 px |
|---|---|---|
| `aufteilung-7-5` | untereinander | 7 + 5 Spalten |
| `aufteilung-5-7` | untereinander | 5 + 7 Spalten |
| `aufteilung-6-6` | untereinander | zwei gleich breite Hälften |
| `aufteilung-5-4-3` | zwei je Reihe | 5 + 4 + 3 Spalten |
| `aufteilung-versetzt` | zwei je Reihe, die zweite 96 px tiefer | Spalten 1–6 und 8–12, die zweite tiefer |
| `aufteilung-gedreht` | untereinander, das erste Kind (Text) oben | das zweite Kind (Bild) links in 7 Spalten, das erste (Text) rechts in 5 (seit Phase 3) |
| `aufteilung-mitte` | Zusatz: Teile senkrecht mittig statt oben | |
| `aufteilung-unten` | Zusatz: Teile schließen unten bündig ab (seit Phase 3) | |
| `stapel` | 64 px zwischen den Kindern | |

**Regeln:** Kinder einer Aufteilung sind ganze Bausteine (Karte, Figur, Textblock), keine losen Absätze. Karten in einer Reihe werden gleich hoch. Mehr als drei nebeneinander gibt es nicht. Wird eine andere Anordnung gebraucht, nicht selbst bauen, sondern melden. Ein Abschnittskopf als Kind einer Aufteilung verliert seinen Abstand nach unten. Rahmen, Oberflächen-Paar, Sinnbild und Medium halten als zweites oder späteres Kind eines Stapels die 64 px ein (ihr eigener Außenabstand null zählt dort nicht).

## 27. Kapitel

**Zweck:** der Textblock eines Bausteins auf einer Leistungsseite: Überschrift, ein Absatz, die kurze Liste. Steht in einer Aufteilung neben dem Bild oder (Bühne) über dem Bild.

```html
<div class="kapitel" data-herein>
  <h2>Konzept und Texte</h2>
  <p>Ein Absatz, drei bis fünf Sätze.</p>
  <ul>
    <li>Skizze der wichtigen Seiten</li>
    <li>Texte im Preis</li>
  </ul>
  <p><a class="pfeillink" href="{{seite:ablauf}}">…</a></p>   <!-- höchstens ein Text-Link, nur wenn er etwas bringt -->
</div>
```

**Regeln:** genau eine `h2` (höchstens 12 em breit), ein Absatz, eine Liste ohne Klasse mit höchstens sechs kurzen Punkten (Nr. 13). Keine Nummern, kein Label über der Überschrift, kein Symbol davor. In der Bühne steht die Liste nicht im Kapitel, sondern daneben als zweites Kind der Aufteilung.

## 28. Sinnbild

**Zweck:** Bild eines Bausteins, dessen Bildidee ein Linien-Symbol ist: ein einzelnes großes Symbol (96 px) auf einer ruhigen Fläche im Format 4 : 3.

```html
<figure class="sinnbild flaeche" data-herein>
  <svg class="symbol" role="img" aria-label="Ordner mit Blättern" focusable="false"><use href="/assets/symbol/symbole.svg#ordner"/></svg>
</figure>
```

**Seit der Korrektur von Phase 3 auf keiner Seite mehr:** Ein einzelnes Symbol auf großer Fläche wirkte wie ein fehlendes Bild. Stattdessen eine kleine Oberfläche aus den Grundteilen, die zeigt, was der Text sagt (z. B. `ob-liste` mit `ob-haken`, Kreuz und `ob-punkt-hohl`, siehe `/ki-loesungen` `#beratung` und `/inhalte` `#eigenes-material`). Das Sinnbild nur noch, wenn wirklich keine Oberfläche passt.

**Regeln:** höchstens einmal je Seite und immer allein, nie als Reihe oder Raster (keine Symbol-Kacheln). Steht in der schmalen Spalte (Anordnung D). Das Symbol nimmt die Akzentfarbe des Bereichs (auf Dunkelblau Hellweiß). Ohne Bedeutung über den Text hinaus: `aria-hidden="true"` statt `role` und `aria-label`.

## 29. Cookie-Fenster und Messung

**Zweck:** fragt, ob Google Analytics zählen darf, und gibt Ereignisse der Seiten nur nach Zustimmung weiter (Gesamtplan 11, Einzelheiten in `Neuaufbau/Messung.md`). Seit Phase 4 (Aufgabe CM).

**Nichts in die Seite schreiben:** `site.js` (Teil `cookie`) legt das Fenster selbst an, gleich nach dem Sprunglink (so ist es für Tastatur und Bildschirmleser das Erste), Aussehen in `bausteine.css` (Abschnitt „Cookie-Fenster“). Texte Deutsch und Englisch stehen in `site.js` (die Sprache kommt aus `<html lang>`). Der Knopf „Cookie-Einstellungen“ im Fuß (`data-cookie-einstellungen`) öffnet es wieder; jeder andere Knopf mit diesem Attribut auch.

```html
<!-- So legt site.js es an (zur Orientierung) -->
<section class="cookie dunkel ist-offen" aria-labelledby="cookie-titel">
  <p class="cookie-titel h4" id="cookie-titel">Cookies und Statistik</p>
  <p class="cookie-stand">Ihre Wahl bisher: abgelehnt.</p>            <!-- nur beim Wiederöffnen -->
  <p class="cookie-text">webgipfel möchte mit Google Analytics zählen, …</p>
  <p class="cookie-zeile"><button class="cookie-link" aria-expanded="false" aria-controls="cookie-mehr">Einzelheiten</button><a class="cookie-link" href="/datenschutz">Datenschutzerklärung</a></p>
  <div class="cookie-mehr" id="cookie-mehr" hidden><ul>…Anbieter, Zweck, Cookies, Rechtsgrundlage…</ul></div>
  <div class="cookie-knoepfe"><button class="knopf knopf-haupt" data-cookie-wahl="nein">…Ablehnen…</button><button class="knopf knopf-haupt" data-cookie-wahl="ja">…Zustimmen…</button></div>
</section>
```

**Text in Sätzen (seit Korrektur Phase 4):** `site.js` setzt jeden Satz des Fenstertexts als eigenen Block (`.cookie-text > span`). So misst der Browser beim ersten Besuch keinen großen Textblock des Fensters als größtes Element der Seite (vorher auf Seiten mit kurzer `h1` am Handy gemessen). Bei wenig Höhe (`max-height: 500px`, Handy quer, 200 % Zoom) gilt eine knappe Fassung: Titel nur für Bildschirmleser, kleinere Abstände, am Rechner breiter.

**Verhalten:** nicht modal (sperrt nichts, kein Abdunkeln), dunkle Karte unten, am Handy über die volle Breite, ab 600 px rechts unten (29 rem). Erscheint beim ersten Besuch nach dem Laden der Seite und gleitet von unten herein wie der Handy-Knopf; erscheint der Handy-Knopf, rückt das Fenster über ihn. Ablehnen und Zustimmen sind gleich groß und gleich gestaltet. Escape schließt nur, wenn schon eine Wahl gespeichert ist. Solange es offen ist, halten Fuß und Sprungziele unten Platz frei (`--cookie-hoehe`). Ohne Skript gibt es weder Fenster noch Analytics, dann ist auch „Cookie-Einstellungen“ im Fuß ausgeblendet.

**Ereignisse melden (Seiten):** nie Google Analytics selbst aufrufen, sondern

```js
document.dispatchEvent(new CustomEvent('wg:messung', { detail: { name: 'anfrage_schritt', schritt: 2 } }));
```

Erlaubte Namen: `anfrage_begonnen`, `anfrage_schritt` (mit `schritt` 1 bis 4), `anfrage_gesendet`, `kalender_geoeffnet`, `termin_gebucht`, `assistent_zur_anfrage`, `email_klick`. Andere Namen fallen weg, ebenso alles ohne Zustimmung (keine Warteschlange). Keine persönlichen Daten im Ereignis. Selbst erledigt das Mess-Skript: `email_klick` (jeder Klick auf einen `mailto:`-Link) und `kalender_geoeffnet` (aus `webgipfel:zweiklick`, Nr. 20). `termin_gebucht` meldet die Kontaktseite, wenn Calendly die Buchung meldet.

**Für andere Skripte:** `webgipfel.cookie.zugestimmt()` (wahr oder falsch), `webgipfel.cookie.oeffne()`, Ereignis `wg:zustimmung` an `document` (`detail.statistik`). In der Vorschau und in Tests (alle Rechner außer webgipfel.com) lädt Analytics nur mit der Attrappen-Kennung `G-0000000000` und `webgipfel.messProtokoll` listet die weitergegebenen Ereignisse.

**Gespeichert:** die Wahl in `localStorage` „wg-consent“ (`{"v":2,"t":…,"stat":true|false}`, 12 Monate); nach Zustimmung die Herkunft der ersten Seite in `sessionStorage` „wg-herkunft“ (`{"source":"instagram","medium":"social","campaign":"…"}`, nur gültige Werte als Schlüssel, je höchstens 100 Zeichen aus a–z, 0–9, `_`, `-`). Die Kontaktseite schickt „wg-herkunft“ unverändert im Feld `herkunft` mit. Ablehnen löscht die Herkunft und die `_ga`-Cookies.

**Regeln:** keine zweite Einwilligungs-Abfrage, keine Pop-ups. Neue Zwecke oder Anbieter: Texte in `site.js` ändern und `version` erhöhen (dann wird jeder neu gefragt), Datenschutzerklärung anpassen.

## Seitenmuster Leistungsseite

Gilt für alle zehn Leistungsseiten (Phase 3). **Muster:** `quelle/seiten/webdesign.html`. **Vorlage zum Kopieren:** `quelle/vorlagen/leistung.html` (mit Kommentaren je Abschnitt). **Text:** `Neuaufbau/Texte/leistungen/<kennung>.md`, wörtlich; gekürzt wird nur, wo die Seite es verlangt.

**Reihenfolge und Farben (drei Zonen):**

| Abschnitt | Farbe | Bausteine | In der Leiste |
|---|---|---|---|
| Einstieg | grau | Nr. 2 ohne Bühne: große Zeile, Leistungszeile, Nutzen in einem Satz, Knöpfe | Einstieg |
| Baustein 1 | `weiss` | Anordnung A: Kapitel 5 Spalten, Bild 7 (`aufteilung-5-7 aufteilung-mitte`) | Kurzname |
| Baustein 2 | `weiss` | Anordnung B: gedreht, Bild 7 links, Kapitel 5 rechts (`aufteilung-gedreht aufteilung-mitte`) | Kurzname |
| Baustein 3 | `dunkel` | Anordnung C, die Bühne: Kapitel und Liste oben (`aufteilung-7-5 aufteilung-unten`), Bild über zwölf Spalten, beides in einem `stapel` | Kurzname |
| Baustein 4 | `weiss` | Anordnung D: Kapitel 7 Spalten, Bild 5 (`aufteilung-7-5 aufteilung-mitte`) | Kurzname |
| Projekte | grau | `abschnittskopf abschnittskopf-zeile` mit `h2` und dem Link „Alle Projekte ansehen“, darunter ein bis zwei Projekte über die Marker | Projekte |
| Verweise | grau, `abschnitt-klein` | Verweis-Zeile in der Fassung `verweise-zeilen`, Hinweis-Zeile zum Assistenten (Nr. 15) | nein |
| Abschluss | `dunkel` | Nr. 23 mit `abschluss-satz` | Anfrage |

**Regeln:**

1. Jeder Baustein ist ein eigener Abschnitt mit `h2` (Titel aus der Textdatei), sprechender `id` und `data-leiste`. Kein gemeinsamer Abschnitt „Was dazugehört“, keine Zwischenüberschrift darüber, keine Nummer-Labels.
2. Genau ein Baustein ist dunkel (die Bühne), und zwar der zweite oder dritte: der mit dem breitesten Bild (Oberflächen-Paar, breiter Browser, Foto oder Video in 16 : 9). Steht die Bühne an zweiter Stelle, ist die Folge A, C, B, D.
3. Nie mehr als zwei Teilungen (A, B, D) hintereinander ohne die Bühne dazwischen. A und D dürfen ihre Plätze tauschen, wenn ein Bild besser in die andere Breite passt: flache oder schmale Bilder (Suchergebnis, Handy-Rahmen, Symbol) gehören in die schmale Spalte, hohe und breite in die breite.
4. Das Bild folgt der Bildidee der Textdatei und zeigt, was der Text sagt (keine Bild-Metaphern): nachgebaute Oberfläche (`quelle/OBERFLAECHEN.md`, im dunklen Abschnitt mit `hell`; ist die Bildidee ein Linien-Symbol, lieber eine kleine Oberfläche als das Sinnbild Nr. 28), Foto oder Video (Nr. 16, nur aus `assets/bild/foto/` und `assets/video/`). Eigenes CSS für neue Oberflächen in `assets/css/seiten/<kennung>.css`.
5. Die nummerierten Stichpunkte der Textdatei sind die Prüfliste für Maxi und stehen nicht auf der Seite; ebenso wenig „Stützt sich auf …“, Bau-Hinweise und offene Fragen. Stützt sich ein Satz oder Listenpunkt auf einen Stichpunkt mit „(Annahme, bitte prüfen)“, bekommt genau diese Stelle `data-platzhalter="Annahme: Maxi bestätigt"`.
6. Projekte: nur Projekte, deren Karte die Leistung erkennbar zeigt (Designreferenzen sind nie ein Beleg). Zwei Projekte als Projekt-Karten in `aufteilung-versetzt`; nur MAT Elektrotechnik als Fallstudien-Karte; eine einzelne Designreferenz in `aufteilung-5-7` mit dem Abschnittskopf und dem Link links und der Karte rechts; kein Projekt: Abschnitt weglassen, der Link „Alle Projekte ansehen“ steht als Absatz zwischen Verweis-Zeile und Hinweis-Zeile. Keine Einleitung, kein Hinweis an den Karten, keine Wörter wie Kunde, Auftrag oder Zusammenarbeit.
7. Verweise: Name der Leistung wie in `texte.json`, der Satz aus der Textdatei groß begonnen und höchstens etwa zwölf Wörter. Hinweis-Zeile: die Frage aus der Textdatei fett, danach „Der Assistent antwortet sofort.“
8. Momente: höchstens drei je Seite, einer je Abschnitt, der Punkt der Hauptüberschrift zählt mit. Die Fallstudien-Karte bringt einen mit (Ausschnitt). Alles andere gleitet mit `data-herein` (nie am selben Element wie `data-moment`).
9. Kein eigener Ablauf (höchstens ein Text-Link zur Seite Ablauf am Ende des letzten Kapitels), keine FAQ, keine Preise, keine Zahlen, keine Links auf Branchen oder Wissen.
10. Tempo: `node werkzeug/tempo.mjs /<kennung> --port <eigener Port>`. Ziel am Handy unter 1 s, größtes Element die `h1` (am Handy `h1.einstieg-titel`, am Rechner `span.einstieg-gross`). Meldet die Messung am Handy den Nutzen-Satz (`p.vorspann`), ist er zu lang: kürzen, bis er am Handy höchstens fünf Zeilen hat. `/webdesign` am 15.12.2026: Handy 0,79 s, Rechner 0,16 s.
11. Länge: mittellang wie im Plan. `/webdesign` misst am Rechner (1440 px breit) ohne Fuß rund 6000 px (nach der Korrektur 5992 px); länger soll keine Leistungsseite werden. Am Handy (390 × 844) sind beide Knöpfe des Einstiegs ohne Scrollen sichtbar; ist der Nutzen-Satz dafür zu lang, wird er gekürzt.
