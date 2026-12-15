# Bausteine der neuen Website

Stand 15.12.2026 (Phase 1, Agent F3). Alle Bausteine sind in der Stilprobe zu sehen: `stilprobe/index.html` (Quelle `quelle/seiten/stilprobe/index.html`), lokal unter `http://localhost:<port>/stilprobe/`. Aussehen: `assets/css/bausteine.css`, Verhalten: `assets/js/site.js`. Eine leere Startseite zum Kopieren: `quelle/vorlagen/seite.html`.

Wer eine Seite baut, braucht drei Dateien: `DESIGN.md` (Gestaltung und Regeln), diese Datei (Bausteine mit HTML) und `werkzeug/LIESMICH.md` (Seitenquelle, Marker, Bauen).

## Grundregeln

1. **Nur diese Bausteine, nur die Werte aus `assets/css/werte.css`, nur die Bewegungsmuster aus `DESIGN.md` (Motion).** Kein eigenes CSS in Seitenquellen, keine `style`-Angaben. Fehlt ein Baustein, wird er gemeldet (Bericht, Abschnitt „offen“), nicht selbst gebaut.
2. **Farben nur über Bereiche.** Ein Abschnitt ist grau (ohne Klasse), `weiss` oder `dunkel`. Bausteine darin passen sich von selbst an. Eine helle Karte bekommt `flaeche`, eine dunkle Karte `dunkel`, eine helle Insel im dunklen Abschnitt `hell` oder `weiss`. Nie eigene Hintergrundfarben.
3. **Rhythmus:** Abschnitte wechseln Grau, Hellweiß, Dunkelblau, aber nicht starr. Höchstens zwei dunkle Abschnitte hintereinander, der Fuß zählt mit. Gleiche Aufbauten nicht zweimal auf einer Seite (z. B. nicht zwei Abschnitte mit drei Karten nebeneinander).
4. **Jede Seite:** genau eine `h1` (im Einstieg), beide Knöpfe im Einstieg und am Ende (`<!-- teil:knoepfe -->`), jeder Abschnitt mit Nummer-Label, Nummern passen zur Nummern-Leiste.
5. **Texte:** Sie, Absender „webgipfel“, kurz, keine Superlative, Garantien, Ausrufezeichen, Floskeln. Jeder Text gegen die Checkliste in `Neuaufbau/08-Tonalitaet.md` und mit dem Skill `humanizer`. Ausgedachtes bekommt `data-platzhalter="Grund"` und kommt in `Neuaufbau/Platzhalter.md`.
6. **Pfeile und Häkchen** nie als Schriftzeichen, immer als Symbol (siehe „Symbol“). Gedankenstriche nur sparsam, der Strich im Nummer-Label ist gezeichnet.
7. **Bilder:** nur mit Eintrag in `Bildquellen.md`, AVIF und WebP in zwei Größen, Breite und Höhe angeben, unterhalb des ersten Bildschirms `loading="lazy"`.
8. **Bewegung:** höchstens zwei verschiedene kreative Momente je Bildschirm, höchstens einer je Abschnitt (die Hauptüberschrift mit „zeilen punkt“ zählt als einer). Hereingleiten (`data-herein`) nicht an der `h1` und nicht an Teilen mit `data-moment`.
9. **Nach jeder Änderung** `node werkzeug/bauen.mjs`, vor dem Abgeben `node werkzeug/bauen.mjs --pruefen`, dann bei 390 und 1440 px ansehen (`werkzeug/aufnahme.mjs`), auch mit `--ruhig`.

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
**Regeln:** Beschriftungen nur „Projekt anfragen“ und „Kostenloses Erstgespräch“ (dazu „Kalender laden“ im Zwei-Klick). Keine weiteren Knopf-Farben, keine Pillen, keine Symbole im Knopf. `data-text` muss genau dem sichtbaren Text entsprechen. Der Text-Link ist kein Ersatz für die Knöpfe.

## 2. Einstieg

**Zweck:** erster Bildschirm. Die Hauptüberschrift besteht aus zwei Teilen (große Zeile und Leistungszeile) und ist das größte Element, auch am Handy. Beide Knöpfe sind ohne Scrollen sichtbar.

```html
<section class="einstieg breite" id="einstieg" data-leiste="Einstieg">
  <h1 class="einstieg-titel" data-moment="zeilen punkt">
    <span class="einstieg-gross"><span class="zeile"><span>Vom ersten Schritt</span></span> <span class="zeile"><span>zum Gipfel<span class="punkt">.</span></span></span></span>
    <span class="einstieg-klein">Webagentur aus München für Websites, Landing Pages, SEO, KI und 3D.</span>
  </h1>
  <p class="vorspann einstieg-satz">Nutzen der Leistung in einem Satz (nur auf Leistungsseiten).</p>
  <!-- teil:knoepfe -->
  <div class="einstieg-buehne flaeche">… 3D-Szene oder Bild (nur Startseite) …</div>
</section>
```

**Varianten:** Startseite mit `einstieg-buehne` (rechts neben den Knöpfen ab 900 px, darunter am Handy); Leistungsseite ohne Bühne, mit `einstieg-satz`. Auf Unterseiten steht die Pfad-Anzeige automatisch darüber.
**Regeln:** jede Zeile der großen Überschrift in `<span class="zeile"><span>…</span></span>`, zwischen zwei Zeilen ein Leerzeichen. Der Punkt am Ende nur, wenn die Zeile mit einem Punkt endet (`<span class="punkt">.</span>`); Fragen enden mit „?“ ohne Klasse, dann `data-moment="zeilen"`. Kein `data-herein` im Einstieg. Kein Bild in der Bühne, das größer ist als die Überschrift (Ladezeit). Keine Unterzeile unter den Knöpfen außer der Sicherheiten-Zeile.

## 3. Nummer-Label und Abschnittskopf

**Zweck:** „01 — LEISTUNGEN“ über jeder Abschnitts-Überschrift. Die Nummer ist dieselbe wie in der Nummern-Leiste.

```html
<header class="abschnittskopf">
  <p class="nummer"><span class="ziffern label">02</span><i aria-hidden="true"></i><span class="label">Leistungen</span></p>
  <h2>Von der Website bis zur <em>Betreuung</em></h2>
  <p>Einleitung, höchstens drei Zeilen.</p>
</header>
```

**Varianten:** ohne Einleitung; `abschnittskopf-neben` setzt die Einleitung in Nebentext-Farbe; mit `data-moment="linie"` zieht beim Hereinscrollen eine Linie über die Breite, danach gleiten Label, Überschrift und Einleitung herein. Das Nummer-Label allein (ohne Nummer, nur Wort) geht als kleines Etikett in Karten: `<p class="nummer"><span class="label">Fallstudie</span></p>`.
**Regeln:** Nummer zweistellig, der Strich ist das `<i>` (nie „—“ tippen). Höchstens ein betontes Wort (`<em>`) je Überschrift. Überschrift ohne Punkt am Ende (der Punkt gehört nur der `h1`).

## 4. Nummern-Leiste

**Zweck:** zeigt ab 900 px am rechten Rand die Abschnitte der Seite, hebt den aktuellen hervor und füllt eine Linie mit dem Scrollen. Mit der Maus erscheint der Name, ein Klick springt hin. Am Handy aus, über dem Fuß blendet sie aus.

```html
<section class="abschnitt weiss" id="leistungen" data-leiste="Leistungen"> … </section>
```

**Regeln:** Jeder Abschnitt, der in der Leiste stehen soll, braucht `id` und `data-leiste="Name"` (Name kurz, ein bis drei Wörter). Die Nummer liest das Skript aus dem Nummer-Label des Abschnitts, sonst zählt es. Erst ab zwei Abschnitten. Die Leiste ist für Bildschirmleser und Tastatur bewusst unsichtbar (sie wiederholt nur die Reihenfolge der Seite).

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
**Regeln:** keine Symbol-Kacheln (Symbol + Überschrift + Dreizeiler im Raster), nicht drei gleiche Karten als Standard-Abschnitt; lieber unterschiedliche Breiten (z. B. 5 + 4 + 3 Spalten) oder helle und dunkle Karte gemischt. Keine Zahlen-Kacheln.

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
  <span class="projektkarte-text"><span class="projektkarte-name h3">Isarwave</span><span class="etikett">Website</span></span>
</a>
```

**Vorhandene Dateien** (`assets/bild/projekte/`): `projekt-<name>-480|960.avif|webp` und `projekt-<name>.mp4` für `isarwave`, `kontorhaus`, `ladehof`, `schlotz`, `mat-elektrotechnik`. Ziele: Designreferenzen `/referenzen/<name>/`, MAT `{{seite:mat-elektrotechnik}}`.
**Varianten:** im Raster zwei je Reihe mit versetzter Höhe (siehe Stilprobe, Abschnitt 04), ein bis zwei Karten auf Leistungsseiten.
**Regeln:** Video nur mit `data-src` (lädt erst beim ersten Abspielen), nie `autoplay`, nie mit Ton. Bei „Bewegung reduzieren“ und Datensparen bleibt das Standbild. Kontorhaus, SCHLOTZ, Isarwave und Ladehof sind Designreferenzen: kein Auftraggeber, keine Ergebnisse, keine Zitate, kein Hinweis „Kunde“. Tonwert nie.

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

**Varianten:** `dunkel` (Standard, hebt sich auf Grau ab) oder `flaeche`.
**Regeln:** nur echte Kundenprojekte (heute nur MAT Elektrotechnik). Ausgangslage und Ziel nur vom Kunden, bis dahin `data-platzhalter`.

## 10. Aufklapper

**Zweck:** die fünf Leistungsbereiche der Startseite und die Fragen der FAQ. Echtes `<details>`, funktioniert ohne Skript; mit Skript gleiten Höhe und Deckkraft.

```html
<div class="aufklapper-liste">
  <details class="aufklapper">
    <summary class="aufklapper-kopf">
      <span class="aufklapper-nummer ziffern" aria-hidden="true">01</span>
      <h3 class="aufklapper-titel">Web</h3>
      <span class="aufklapper-vorschau">Websites, Landing Pages, Onlineshops</span>
      <span class="aufklapper-zeichen" aria-hidden="true"></span>
    </summary>
    <div class="aufklapper-inhalt">
      <ul class="leistungszeilen">…</ul>
    </div>
  </details>
</div>

<!-- Fragen (FAQ): kleine Fassung -->
<details class="aufklapper aufklapper-klein">
  <summary class="aufklapper-kopf"><h3 class="aufklapper-titel">Gehört mir die Website danach?</h3><span class="aufklapper-zeichen" aria-hidden="true"></span></summary>
  <div class="aufklapper-inhalt"><p>Ja. Code, Zugänge und Domain gehören Ihnen.</p></div>
</details>
```

**Varianten:** `open` am ersten Bereich, damit man sieht, dass es aufgeht; `aufklapper-klein` für Fragen.
**Regeln:** im `summary` nur die gezeigten Teile, keine Links. Die Überschrift im `summary` passt zur Gliederung (`h3` unter einer `h2`). Kein `name`-Attribut (mehrere dürfen offen sein).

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

**Regeln:** nur echte Belege (gemessene Ladezeit, Antwort in 24 Stunden, seit 2024, Projekte zum Ansehen). Zahlen in `mono`. Keine Kennzahlen-Kacheln, keine großen Zahlen als Blickfang. Ein Messwert, der noch nicht gemessen ist, bekommt `data-platzhalter`.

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
  <p class="hinweiszeile-text"><strong>Noch Fragen?</strong> Der Assistent antwortet sofort.</p>
  <a class="pfeillink" href="{{seite:assistent}}"><span class="rollen"><span data-text="KI-Assistent fragen">KI-Assistent fragen</span></span><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></a>
</aside>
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

<div class="medium medium-16-9">
  <video muted loop playsinline preload="none" data-video data-src="/assets/bild/….mp4" poster="/assets/bild/….webp" aria-label="Was zu sehen ist"></video>
</div>
```

**Regeln:** Video stumm, `preload="none"`, Standbild als `poster`, spielt nur im Bild (`data-video`), bei „Bewegung reduzieren“ nur das Standbild. Videos mit Ton nur mit Untertiteln und nie von selbst. Kein Text auf Fotos, keine Filter, keine Etiketten über dem Bild. Alternativtext beschreibt, was zu sehen ist; reiner Schmuck `alt=""`.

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
<div class="fortschritt" style="--schritte: 4">
  <p class="fortschritt-stand mono">Schritt 2 von 4 · Beschreibung</p>
  <ol class="fortschritt-liste">
    <li class="ist-erledigt">Leistungen</li><li aria-current="step">Beschreibung</li><li>Kontakt</li><li>Absenden</li>
  </ol>
</div>
```

**Varianten:** jedes Teil auf hell und dunkel; auf Dunkelblau zeigt sich der Fehler in Hellweiß mit Symbol (Rot wäre zu schwach). `--schritte` am Fortschritt nur, wenn es nicht vier Schritte sind (einzige erlaubte `style`-Angabe).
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

**Regeln:** Werte genau `anfrage`, `termin`, `rueckruf` (Adress-Regel). Ohne Skript zeigt die Seite nur die Teile ohne `hidden`. Ob die Kontaktseite ohne Skript alle drei Teile zeigen soll, entscheidet Phase 4.

## 20. Zwei-Klick-Platzhalter

**Zweck:** fremde Inhalte (Calendly-Kalender) laden erst nach dem Klick auf „Kalender laden“.

```html
<div class="zweiklick flaeche" data-zweiklick data-quelle="https://…" data-titel="Kalender für das Erstgespräch">
  <svg class="symbol" aria-hidden="true" focusable="false" data-zweiklick-hinweis><use href="/assets/symbol/symbole.svg#kalender"/></svg>
  <p class="h4" data-zweiklick-hinweis>Termin für das Erstgespräch wählen</p>
  <p class="zweiklick-text" data-zweiklick-hinweis>Der Kalender kommt von Calendly. Erst wenn Sie ihn laden, werden Daten an Calendly übertragen. Mehr dazu in der <a href="{{seite:datenschutz}}">Datenschutzerklärung</a>.</p>
  <button class="knopf knopf-haupt" type="button" data-zweiklick-laden data-zweiklick-hinweis><span class="knopf-fuellung" aria-hidden="true"></span><span class="knopf-beschriftung"><span data-text="Kalender laden">Kalender laden</span></span></button>
  <div data-zweiklick-ziel hidden></div>
</div>
```

**Regeln:** `data-quelle` nur mit `https://`; ohne Adresse lädt nichts (so in der Stilprobe). Das Skript meldet den Klick als Ereignis `webgipfel:zweiklick` an `document` (für die Messung nach Zustimmung, Phase 4). Der Text nennt den Anbieter und verlinkt den Datenschutz.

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

In der lokalen Vorschau gestrichelt rot umrandet, live unsichtbar. `node werkzeug/bauen.mjs --platzhalter` listet alle Stellen. Jede Stelle auch in `Neuaufbau/Platzhalter.md` eintragen (Stilproben ausgenommen).

## 23. Abschluss

**Zweck:** Ende jeder Seite: eine Frage oder Aussage, beide Knöpfe in der großen Fassung, Sicherheiten-Zeile.

```html
<section class="abschnitt dunkel abschluss" id="anfrage" data-leiste="Anfrage">
  <div class="breite raster">
    <div class="abschluss-inhalt">
      <p class="nummer"><span class="ziffern label">07</span><i aria-hidden="true"></i><span class="label">Anfrage</span></p>
      <h2 class="h1 abschluss-titel">Ihr Betrieb als nächstes <em>Projekt</em>?</h2>
      <!-- teil:knoepfe -->
    </div>
  </div>
</section>
```

**Varianten:** `dunkel` (Standard) oder grau/`weiss`, wenn der Abschnitt davor schon dunkel ist (sonst drei dunkle Flächen mit dem Fuß).
**Regeln:** keine weiteren Knöpfe, keine Formularfelder, keine Zahlen.

## 24. Symbol

```html
<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pfeil"/></svg>
```

Vorhanden: `pfeil`, `pfeil-schraeg`, `haken`, `hinweis`, `kalender`, `schloss`. Größe 1,25 em, Farbe aus der Schriftfarbe. Neue Symbole (das Set für die Leistungsseiten) als weiteres `<symbol>` in `assets/symbol/symbole.svg` nach den Regeln in `DESIGN.md` (24 × 24, Strich 1,5, runde Enden). Ein Symbol mit Bedeutung ohne Text daneben bekommt `role="img"` und `aria-label` statt `aria-hidden`.

## 25. Kreative Momente und Hereingleiten

| Angabe | Moment | Wo | Regel |
|---|---|---|---|
| `data-herein`, `data-herein="gruppe"` | Hereingleiten | Blöcke unterhalb des ersten Bildschirms | Grundmuster, kein „Moment“ |
| `data-moment="zeilen punkt"` an der `h1` | Zeilen aus der Maske, der Punkt setzt | Hauptüberschrift | nur CSS, startet sofort |
| `data-moment="zeilen"` an einer großen Überschrift | Zeilen aus der Maske | große Abschnitts-Überschriften der Startseite | Zeilen in `<span class="zeile"><span>…</span></span>` |
| `data-moment="ausschnitt"` an `.medium` | Ausschnitt öffnet sich | Fallstudie, Projektbilder, Bergfoto | ein Bild je Abschnitt |
| `data-moment="linie"` an `.abschnittskopf` oder `.schritte` | Linie zieht | Beginn wichtiger Abschnitte, Ablauf | |
| `data-moment="walze"` an einem Element mit `.ziffern` | Ziffern-Walze | echte Werte, Schritt-Nummern | nie für erfundene Zahlen, nie als Kachel |

**Regeln:** höchstens zwei verschiedene Momente je Bildschirm, einer je Abschnitt. Was beim Laden schon im Bild ist, bewegt sich nicht (außer der `h1`). Bei „Bewegung reduzieren“ steht alles sofort. Keine weiteren Muster erfinden (keine Parallaxe, kein Federn, keine Karussells, keine stehenden Scroll-Strecken).
