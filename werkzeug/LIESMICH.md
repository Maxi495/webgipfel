# Werkzeug: Seiten bauen, prüfen, aufnehmen

Die neue Website besteht aus fertigem HTML. Damit Kopf, Menü, Knöpfe und Fuß auf allen Seiten gleich bleiben, schreibt niemand diese Teile von Hand. Jede Seite hat eine **Quelle** in `quelle/seiten/`, das Skript `werkzeug/bauen.mjs` setzt daraus die fertige Seite zusammen. Ins Repository kommt beides, ausgeliefert wird nur das fertige HTML (`quelle/` und `werkzeug/` stehen in `.vercelignore`).

Alle Befehle laufen im Ordner `website`. Nötig ist nur Node 22, keine weiteren Pakete.

## Die wichtigsten Befehle

| Befehl | Was er tut |
|---|---|
| `node werkzeug/bauen.mjs` | baut alle Seiten aus `quelle/seiten/` und schreibt `assets/css/seite.css` und `sitemap.xml` |
| `node werkzeug/bauen.mjs --pruefen` | schreibt nichts, meldet nur, ob das fertige HTML zu den Quellen passt (Ende mit Fehlercode 1, wenn nicht) |
| `node werkzeug/bauen.mjs --platzhalter` | listet alle Stellen mit `data-platzhalter` (Datei, Zeile, Auszug); seit Korrektur Phase 4 jedes markierte Element, auch wenn mehrere dicht beieinander stehen |
| `node werkzeug/bauen.mjs --verweise` | listet die internen Links der echten Seiten (ohne Stilproben): `neu` (Seite aus `quelle/seiten/`), `ref` (Referenzseite), `alt` (Seite der alten Website), `fehlt` (gibt es nicht). Vor dem Live-Gang darf nichts `alt` oder `fehlt` sein |
| `node werkzeug/bauen.mjs --ersetzen seo.html` | erlaubt, eine Seite der alten Website zu überschreiben (nur wenn sie bewusst ersetzt wird). Nur der Name direkt nach `--ersetzen` zählt; jede andere Angabe ohne Bindestrich bricht mit „unbekannte Angabe“ ab |
| `node werkzeug/bauen.mjs --hilfe` | kurze Hilfe |
| `node werkzeug/panorama.mjs` | zeichnet das München-Panorama im Fuß neu (`assets/bild/panorama-muenchen.svg`) |
| `node werkzeug/aufnahme.mjs <adresse>` | Bildschirmfotos einer Seite, siehe unten |
| `node werkzeug/tempo.mjs /adresse/` | misst die Ladezeit mit Lighthouse (Handy und Rechner), siehe unten |

**Nach jeder Änderung** an einer Quelle, an `quelle/teile/`, an `assets/css/werte.css`, `grund.css`, `geruest.css`, `bausteine.css` oder an `assets/js/site.js` neu bauen. Das CSS für den ersten Bildschirm steht in jeder Seite, und die Adressen von CSS und Skript tragen eine Prüfsumme (`?v=…`). Ohne neuen Bau zeigen die Seiten den alten Stand. Vor dem Abgeben immer `--pruefen` laufen lassen.

Zweimal bauen ergibt dasselbe (keine Zeitstempel). Das Skript löscht nie etwas und schreibt nur Dateien, für die es eine Quelle gibt.

Neben Fehlern (brechen ab, mit Datei und Zeile) gibt das Skript **Hinweise** aus, die den Bau nicht aufhalten, aber vor dem Abgeben erledigt sein sollen: Unterseite ohne `pfad:`, weniger als zweimal `<!-- teil:knoepfe -->`, doppelte `id`, Bild ohne `alt`, und gebaute Seiten (mit Kennzeile), zu denen es keine Quelle mehr gibt. Solche Waisen löscht das Skript nicht; sie werden von Hand nach `~/Archiv` verschoben.

## Wohin was kommt

| Quelle | fertige Seite | Adresse |
|---|---|---|
| `quelle/seiten/index.html` | `index.html` | `/` |
| `quelle/seiten/seo.html` | `seo.html` | `/seo` |
| `quelle/seiten/projekte/mat-elektrotechnik.html` | `projekte/mat-elektrotechnik.html` | `/projekte/mat-elektrotechnik` |
| `quelle/seiten/en/seo.html` | `en/seo.html` | `/en/seo` |
| `quelle/seiten/stilprobe/geruest.html` | `stilprobe/geruest.html` | `/stilprobe/geruest` |

Seiten der alten Website (ohne die Kennzeile „Gebaut mit werkzeug/bauen.mjs“) überschreibt das Skript nur mit `--ersetzen <datei>`. In Phase 1 gibt es nur Quellen unter `quelle/seiten/stilprobe/`.

## So sieht eine Seitenquelle aus

Oben ein **Kopfblock** zwischen zwei Zeilen `---`, darunter nur der Inhalt der Seite. `<html>`, `<head>`, Kopfzeile, Menü, `<main>`, Handy-Knopf und Fuß setzt das Skript selbst. **Für eine neue Leistungsseite `quelle/vorlagen/leistung.html` kopieren** (alle Abschnitte mit Hinweisen; Muster `quelle/seiten/webdesign.html`, Regeln in `quelle/BAUSTEINE.md`, „Seitenmuster Leistungsseite“), **für jede andere Unterseite `quelle/vorlagen/seite.html`**. Die Bausteine stehen in `quelle/BAUSTEINE.md`. Kurz gefasst:

```html
---
titel: SEO in München | webgipfel
beschreibung: SEO für kleine Betriebe in München: … (bis etwa 155 Zeichen)
art: leistung
pfad: Leistungen=leistungen > SEO
leistung: seo
---
<section class="einstieg breite" id="einstieg" data-leiste="Einstieg">
  <h1 class="einstieg-titel">
    <span class="einstieg-gross">Gute Seite, aber niemand findet sie?</span>
    <span class="einstieg-klein">SEO aus München</span>
  </h1>
  <p class="vorspann einstieg-satz">Der Nutzen in einem Satz.</p>
  <!-- teil:knoepfe -->
</section>

<section class="abschnitt weiss" id="was-dazugehoert" data-leiste="Was dazugehört">
  <div class="breite">
    <header class="abschnittskopf"><h2>…</h2></header>
    <p>Mehr dazu auf der Seite <a href="{{seite:ablauf}}">Ablauf</a>.</p>
  </div>
</section>

<section class="abschnitt dunkel abschluss" id="anfrage" data-leiste="Anfrage">
  <div class="breite raster">
    <div class="abschluss-inhalt">
      <h2 class="h1 abschluss-titel">…</h2>
      <!-- teil:knoepfe -->
    </div>
  </div>
</section>
```

- Endet die große Zeile mit einem Punkt: `<span class="punkt">.</span>` und `data-moment="punkt"` an der `h1`. Das letzte Wort und den Punkt setzt das Skript selbst in `<span class="punkt-wort">` (bricht nicht um); kein `<nobr>` schreiben.
- Nummer-Labels („02 — LEISTUNGEN“) nur auf der Startseite; auf Unterseiten zählt die Nummern-Leiste selbst (der Einstieg ist 01).
- Andere Unterseiten als Leistungsseiten (Über uns, Ablauf, FAQ, Kontakt …): `class="einstieg einstieg-unterseite breite"`, dann ist die große Zeile etwas kleiner.
- **HTML-Kommentare** `<!-- … -->` sind Notizen: Sie fallen beim Bauen weg, und Marker darin zählen nicht (außer `<!-- teil:… -->`, das ist selbst ein Marker).

### Schlüssel im Kopfblock

| Schlüssel | Pflicht | Werte | Wirkung |
|---|---|---|---|
| `titel` | ja | Text | `<title>` und Vorschau in sozialen Netzen |
| `beschreibung` | ja | Text | Beschreibung für Google und soziale Netze |
| `art` | nein | `start`, `leistung`, `uebersicht`, `projekt`, `seite` (Standard), `kontakt`, `recht`, `fehler`, `stilprobe` | steht als `data-art` an `<html>`; `kontakt` schaltet den Handy-Knopf ab, `stilprobe` und `fehler` setzen `noindex` |
| `pfad` | auf Unterseiten | `Name=ziel > Name=ziel > Name` | Pfad-Anzeige und strukturierte Daten. `ziel` ist ein Schlüssel aus der Seiten-Tabelle (`leistungen`, `projekte` …) oder eine Adresse mit `/`. Der letzte Eintrag ist die Seite selbst und braucht kein Ziel. Trenner `>` oder `›` |
| `leistung` | nein | Kennung: `webdesign`, `landing-pages`, `onlineshops`, `seo`, `werbeanzeigen`, `ki-loesungen`, `3d`, `logo`, `inhalte`, `betreuung` | alle „Projekt anfragen“-Links der Seite bekommen `&leistung=<kennung>` |
| `sprache` | nein | `de`, `en` | Standard: `en` für Quellen in `quelle/seiten/en/`, sonst `de` |
| `andere-sprache` | nein | Seiten-Schlüssel, Adresse oder `keine` | Adresse der anderen Sprachfassung. Ohne Angabe sucht das Skript sie in der Seiten-Tabelle. `hreflang`-Verweise (Kopf und Sitemap) entstehen nur, wenn es für die andere Fassung eine Quelle gibt und beide Fassungen in Suchmaschinen sollen (seit Phase 5). Der Menüpunkt „English“/„Deutsch“ führt zum Gegenstück, sobald es eine Quelle hat, sonst zur Startseite der anderen Sprache |
| `handyknopf` | nein | `ja`, `nein` | fester Knopf unten am Handy (Standard `ja`, bei `art: kontakt` `nein`) |
| `index` | nein | `ja`, `nein` | `nein` setzt `<meta name="robots" content="noindex">` (Standard `nein` für Stilproben und die Fehlerseite) |
| `kopf` | nein | `hell`, `dunkel` | `dunkel`, wenn der erste Abschnitt der Seite dunkelblau ist |
| `bild` | nein | Adresse ab `/` | eigenes Vorschaubild für soziale Netze (1200 × 630). Ohne Angabe bekommt jede Seite außer den Stilproben das Vorschaubild ihrer Sprache (`vorschaubild` in `texte.json`: `/assets/marke/vorschau-1200x630.png` bzw. `/assets/marke/vorschau-en-1200x630.png`; seit Phase 5). Die Datei muss es geben, sonst bricht der Bau ab. Auf der Startseite auch `image` in den Unternehmensangaben |
| `css` | nein | Adressen ab `/`, mit Komma getrennt | zusätzliche CSS-Datei nur für diese Seite, lädt **blockierend** (nur wenn der erste Bildschirm sie braucht) |
| `css-spaet` | nein | Adressen ab `/`, mit Komma getrennt | zusätzliche CSS-Datei, die wie `seite.css` lädt, ohne die erste Anzeige aufzuhalten. Für alles unterhalb des ersten Bildschirms, z. B. `css-spaet: /assets/css/oberflaechen.css` |
| `js` | nein | Adressen ab `/`, mit Komma getrennt | seiteneigenes Skript (seit Korrektur Phase 4), z. B. `js: /assets/js/seiten/kontakt.js`. Steht im Kopf mit `defer` nach `site.js` und läuft nach dem Aufbau der Seite. Die Prüfsumme (`?v=…`) setzt das Skript; kein `<script>` mehr von Hand ans Ende der Quelle |
| `knoepfe` | nein | `beide` (Standard), `ende`, `keine` | wie oft `<!-- teil:knoepfe -->` stehen soll; nur für den Hinweis beim Bauen. `ende` für Seiten mit Knöpfen nur am Ende (Assistent), `keine` für Seiten ohne Knopfgruppe (Ihr Projekt). Entscheidung der Leitung Phase 4 |

Unbekannte Schlüssel, falsche Werte und unbekannte Marker brechen den Bau mit einer deutschen Fehlermeldung samt Zeilennummer ab.

**Strukturdaten:** Unterseiten mit `pfad:` bekommen eine BreadcrumbList. Die Startseite (`art: start`) bekommt die Angaben zu webgipfel als `ProfessionalService` (Name, Adresse, E-Mail, Gründer, seit 2024, die zehn Leistungen), alles aus `texte.json`. Keine Bewertungen, Preise oder Öffnungszeiten eintragen. **Seit Phase 5:** Das Unternehmen hat auf beiden Startseiten dieselbe `@id` und `url` (`/`), die Texte stehen in der Sprache der Seite; dazu je Startseite ein `WebSite`-Eintrag mit `inLanguage`. Jede Seite mit `art: leistung` und `leistung:` bekommt zusätzlich einen `Service` (Name der Leistung aus `texte.json`, Beschreibung aus dem Kopfblock, Anbieter webgipfel), ohne Preise und Gebiete. **FAQ (seit Korrektur Phase 3):** Jede Seite mit Fragen als `details.aufklapper.aufklapper-klein` bekommt zusätzlich `FAQPage` (Frage aus `h3.aufklapper-titel`, Antwort aus `.aufklapper-inhalt` als Text). Fragen mit `data-platzhalter` (am `details` oder in der Antwort) kommen nicht hinein; sie erscheinen von selbst, sobald die Markierung nach Maxis Prüfung entfernt ist.

**Sitemap (seit Korrektur Phase 3):** `sitemap.xml` entsteht beim Bauen aus allen Quellen, die in Suchmaschinen sollen (ohne Stilproben, Fehlerseite und `index: nein`), ohne Datum (zweimal bauen ergibt dasselbe). Seiten der alten Website ohne Quelle stehen erst darin, wenn ihre Quelle da ist. `robots.txt` verweist schon darauf. **Seit Phase 5** trägt jeder Eintrag eines Seitenpaars Deutsch/Englisch dieselben Sprachverweise wie der Kopf (`xhtml:link` mit `hreflang` de, en, x-default; x-default ist die deutsche Fassung).

**Kopf für das Teilen (seit Phase 5):** `og:locale` kommt aus `texte.json` (`de_DE` bzw. `en_GB`), bei Seitenpaaren steht das Gegenstück als `og:locale:alternate` daneben. `og:image` (mit Breite und Höhe), `twitter:card` und `twitter:image` stehen mit voller Adresse auf jeder Seite außer den Stilproben (siehe `bild`). `canonical` und `og:url` zeigen immer auf die eigene Adresse. `<html lang>` und `hreflang` sind genau `de` oder `en`, nie `en-GB`: `site.js` und die Seitenskripte prüfen `lang === 'en'`.

### Marker im Inhalt

| Marker | wird zu |
|---|---|
| `<!-- teil:knoepfe -->` | „Projekt anfragen“ und „Kostenloses Erstgespräch“, darunter die Sicherheiten-Zeile. Am Anfang (Einstieg) und am Ende jeder Seite |
| `<!-- teil:knoepfe leistung=seo -->` | wie oben, mit einer anderen Leistung als im Kopfblock |
| `<!-- teil:knoepfe ohne-leistung -->` | wie oben, ohne Leistung |
| `<!-- teil:knopf-anfrage -->` | nur der Hauptknopf (z. B. für eine Danke-Seite) |
| `<!-- teil:knopf-termin -->` | nur „Kostenloses Erstgespräch“ |
| `<!-- teil:sicherheiten -->` | nur die Sicherheiten-Zeile |
| `<!-- teil:pfad -->` | Pfad-Anzeige an genau dieser Stelle. Ohne Marker steht sie automatisch ganz oben in `<main>` |
| `<!-- teil:einstieg-szene -->` | 3D-Szene der Startseite als Bühne des Einstiegs (siehe „Einsetzbare Teile“) |
| `<!-- teil:projekt-karte name=schlotz -->` | Projekt-Karte mit Showreel eines Projekts (`kontorhaus`, `schlotz`, `isarwave`, `ladehof`, `mat-elektrotechnik`) |
| `<!-- teil:fallstudie name=mat-elektrotechnik -->` | Fallstudien-Karte (nur Einträge mit `"_fallstudie": true` in `projekte/daten.json`, heute nur MAT; Designreferenzen brechen den Bau ab) |
| `{{seite:faq}}` | Adresse einer Seite in der Sprache der Seite (`/faq` bzw. `/en/faq`). Schlüssel stehen in `quelle/teile/texte.json` unter `seiten` |
| `{{link:anfrage}}`, `{{link:termin}}`, `{{link:rueckruf}}` | Adresse der Kontaktseite mit dem richtigen Weg (siehe Adress-Regel) |

Interne Links immer über `{{seite:…}}` schreiben, nie von Hand. Dann stimmen sie auch in der englischen Fassung.

**Englische Seiten** liegen unter `quelle/seiten/en/` (z. B. `en/seo.html` → `/en/seo`). Die Namen in der Pfad-Anzeige schreibt man selbst auf Englisch, die Ziele bleiben die Schlüssel: `pfad: Services=leistungen > SEO`. Die Schlüssel stehen in `texte.json` unter `seiten` und liefern auf englischen Seiten die englische Adresse (`leistungen` → `/en/services`). Wortwahl, Schreibregeln, Suchbegriffe und die Schritt-für-Schritt-Anleitung für eine englische Seite stehen im Glossar `Englisch-Glossar.md` im Planungsordner (`../Neuaufbau/` neben `website/`; im Repository als Abgleich unter `planung/neuaufbau/`, sobald die Leitung ihn abgleicht). Liegt unter der englischen Adresse noch eine alte Seite (`en/about.html`, `en/landing-pages.html`, `en/seo.html`), die Quelle erst fertig schreiben, dann nach `quelle/seiten/en/` kopieren und sofort `node werkzeug/bauen.mjs --ersetzen en/<datei>` ausführen: Solange die Quelle da ist und die alte Seite nicht ersetzt, bricht der Bau bei allen ab.

### Adress-Regel der Knöpfe (verbindlich)

- „Projekt anfragen“ → `/kontakt?weg=anfrage`, auf Leistungsseiten `/kontakt?weg=anfrage&leistung=<kennung>`
- „Kostenloses Erstgespräch“ → `/kontakt?weg=termin`
- Rückruf → `/kontakt?weg=rueckruf`
- Englisch dasselbe auf `/en/contact`.

### HTML der Knöpfe (Aussehen: Baustein „knopf“)

```html
<div class="knopfgruppe">
  <div class="knopfgruppe-knoepfe">
    <a class="knopf knopf-haupt" href="/kontakt?weg=anfrage&amp;leistung=seo" data-ziel="anfrage"><span class="knopf-fuellung" aria-hidden="true"></span><span class="knopf-beschriftung"><span data-text="Projekt anfragen">Projekt anfragen</span></span></a>
    <a class="knopf knopf-ruhig" href="/kontakt?weg=termin" data-ziel="termin">…</a>
  </div>
  <p class="sicherheiten">Korrekturen bis zufrieden · Code, Zugänge und Domain gehören Ihnen</p>
</div>
```

### Platzhalter

Alles Ausgedachte (z. B. Kundenzitat in der Fallstudie) bekommt `data-platzhalter="kurzer Grund"`. In der lokalen Vorschau hat es einen gestrichelten roten Rahmen, live nicht. `--platzhalter` listet alle Stellen; jede steht auch in `Neuaufbau/Platzhalter.md`. Live geht die Seite erst, wenn die Liste leer ist.

### Hereingleiten

`data-herein` an einem Block lässt ihn beim Scrollen hereingleiten, `data-herein="gruppe"` macht das gestaffelt mit seinen Kindern (höchstens sechs Stufen). Was beim Laden schon zu sehen ist, bleibt stehen. Ohne JavaScript und bei „Bewegung reduzieren“ ist alles sofort sichtbar. Nicht an die Hauptüberschrift setzen (die hat ihre eigene CSS-Bewegung).

## Gemeinsame Teile

| Datei | Inhalt |
|---|---|
| `quelle/teile/texte.json` | Adressen aller Seiten (Deutsch und Englisch), Leistungen mit Kennung, alle Texte von Menü, Knöpfen, Pfad und Fuß in beiden Sprachen |
| `quelle/teile/seite.html` | Rahmen jeder Seite |
| `quelle/teile/kopf.html` | `<head>`: Meta-Angaben, Symbole, Schrift vorladen, eingebettetes CSS, `seite.css`, `site.js`, strukturierte Daten |
| `quelle/teile/kopfzeile.html` | Sprunglink, Kopfzeile, Menü-Knopf, Vollbild-Menü |
| `quelle/teile/pfad.html` | Pfad-Anzeige |
| `quelle/teile/knoepfe.html`, `knopf.html` | die zwei Knöpfe mit Sicherheiten-Zeile, ein einzelner Knopf |
| `quelle/teile/handyknopf.html` | fester Knopf unten am Handy |
| `quelle/teile/fuss.html` | Fuß mit Panorama; seit Phase 6 unten zusätzlich ein `<noscript>`-Block mit Leistungen, KI-Assistent und Sprachwechsel (ohne JavaScript gibt es kein Menü; die Texte kommen aus `menue` und `andere-name` in `texte.json`) |

In den Vorlagen steht `{{name}}` für Text und `{{{name}}}` für fertiges HTML. Neue Menüpunkte, Fuß-Links oder Seiten trägt man in `texte.json` ein, nicht in die Vorlagen. Seiten, die es noch nicht gibt (Wissen, Branchen, Karriere), nicht eintragen.

### Einsetzbare Teile (`<!-- teil:name -->`)

Jede Datei `<name>.html` in `quelle/teile/` oder einem Unterordner (z. B. `quelle/teile/projekte/`) lässt sich mit `<!-- teil:name -->` in eine Seite setzen. Ausgenommen sind die Rahmen-Vorlagen der Tabelle oben (`seite`, `kopf`, `kopfzeile`, `pfad`, `knoepfe`, `knopf`, `handyknopf`, `fuss`). Namen müssen eindeutig sein. Heute:

| Marker | Datei | Texte |
|---|---|---|
| `<!-- teil:einstieg-szene -->` | `quelle/teile/einstieg-szene.html` | `einstieg-szene.json` |
| `<!-- teil:projekt-karte name=<projekt> -->` | `quelle/teile/projekte/projekt-karte.html` | `projekte/daten.json` |
| `<!-- teil:fallstudie name=mat-elektrotechnik -->` | `quelle/teile/projekte/fallstudie.html` | `projekte/daten.json` |

- **Texte je Sprache an einer Stelle:** `<name>.json` neben dem Teil, sonst `daten.json` im selben Ordner. Aufbau: `{ "gemeinsam": { … }, "eintraege": { "<name>": { … } } }`. Jeder Wert ist Text (gilt für beide Sprachen) oder `{ "de": "…", "en": "…" }`; die Seite nimmt ihre Sprache. Gibt es `eintraege`, braucht der Marker `name=…` (der Name steht im Teil als `{{kennung}}`).
- **Im Teil erlaubt:** `{{feld}}` (Text, maskiert), `{{{feld}}}` (HTML), `{{seite:…}}` und `{{link:…}}` (Adresse in der Sprache der Seite), `{{{einbetten:/assets/css/datei.css}}}` bzw. `.js` (die Datei wird verkleinert in die Seite gesetzt; so lädt die 3D-Szene ohne eigene Anfrage). Kommentare im Teil fallen weg. Andere Marker im Teil gehen nicht.
- **Fehler** brechen mit Zeile und Hinweis ab: unbekannter Teil (mit Liste), unbekannter Name (mit Liste), fehlendes `name=`, Feld fehlt in der JSON-Datei, Fallstudie für ein Projekt ohne `_fallstudie`. Felder, die mit `_` beginnen, sind Steuerangaben und keine Texte.
- **Einbetten:** Pfade mit `..` sind verboten. Eingebettete Skripte werden zeilenweise gekürzt: Vorlagen-Texte mit `` ` `` nur innerhalb einer Zeile, Kommentare nur als eigene `//`-Zeile (Blockkommentare bleiben stehen).
- `--platzhalter` listet auch die Platzhalter in den Teilen (z. B. die Ausgangslage der Fallstudie).
- **Projekt-Karten in der Seite:** mehrere in `<div class="aufteilung aufteilung-versetzt">…</div>`. Neues Projekt: Eintrag in `projekte/daten.json`, Bilder mit `werkzeug/projekte-aufnehmen.mjs` (unten), Zeile in `Bildquellen.md`.

## CSS und Skript

- `assets/css/werte.css` und `grund.css` (F1) sowie der Teil von `geruest.css` vor der Zeile `/* @kritisch-ende */` werden verkleinert in jede Seite eingebettet. Das ist alles, was der erste Bildschirm braucht.
- Der Rest von `geruest.css` und `assets/css/bausteine.css` (F3, falls vorhanden) landet in `assets/css/seite.css`. Diese Datei erzeugt das Skript; nie von Hand ändern. Sie lädt, ohne das erste Bild aufzuhalten.
- Braucht ein Baustein im ersten Bildschirm CSS (z. B. Knöpfe, Einstieg), gehört es in `bausteine.css` **vor** eine eigene Zeile `/* @kritisch-ende */`. Seit der Korrektur von Phase 3 stehen dort auch Abschnittskopf, Aufteilung, Stapel, Leistungs-Zeilen, Aufklapper, Schritte und Kapitel: Auf Unterseiten steht am Rechner schon der zweite Abschnitt im ersten Bildschirm, und ohne diese Regeln verrutschte er beim Nachladen (CLS bis 0,14). Eingebettetes CSS so klein wie möglich halten: gemessen am 15.12.2026 nach der Korrektur von Phase 3 25 kB (gzip 6,0 kB), nach der Korrektur von Phase 4 29 kB (gzip 6,7 kB; dazu kamen die Anordnung der Formular-Teile, Wege und Medien, die Handy-Regel der `h1` für Kontakt- und Rechtsseiten und der Zwei-Klick ohne Adresse); gepackt soll es deutlich unter 14 kB bleiben. `seite.css` 30 kB (Brotli 5,1 kB), `site.js` 27 kB (Brotli 7,7 kB).
- `assets/js/site.js` lädt mit `defer`. Neue Teile dort mit `teil('name', () => { … })` anhängen (Stelle ist markiert).

## Vorschau und Aufnahmen

Vorschau starten (jeder Agent nimmt seinen eigenen Port):

```sh
node .scratch/dev.mjs 8772
```

Dann zum Beispiel `http://localhost:8772/stilprobe/geruest` öffnen.

Aufnahmen ohne sichtbaren Browser:

```sh
node werkzeug/aufnahme.mjs http://localhost:8772/stilprobe/geruest
node werkzeug/aufnahme.mjs http://localhost:8772/stilprobe/geruest --breiten 390 --ruhig --ziel /pfad/zum/ordner
node werkzeug/aufnahme.mjs http://localhost:8772/stilprobe/geruest --breiten 1440 \
  --schritte '[{"taste":"Tab"},{"taste":"Tab"},{"taste":"Tab"},{"taste":"Enter","warte":800,"bild":"menue"},{"taste":"Escape","js":"document.activeElement.className"}]'
```

- Ohne `--schritte`: wartet auf die Schriften, scrollt einmal durch (löst das Hereingleiten aus) und nimmt dann die ganze Seite in Bildern von Fensterhöhe auf (`390-01.png`, `390-02.png` …).
- Breiten unter 600 gelten als Handy (Touch, kein Mauszeiger). `--ruhig` schaltet „Bewegung reduzieren“ ein. `--dichte 1` ist Standard und hält die Bilder klein.
- Schritte: `taste` (`Tab`, `Shift+Tab`, `Enter`, `Escape`, `" "`, `ArrowDown`, `ArrowUp`), `maus` (`[x, y]`), `js` (Ergebnis steht in der Ausgabe), `warte` (ms), `bild` (Name), `voll: true` (ganze Seite in einem Bild).
- Am Ende stehen Konsolenfehler, fehlgeschlagene Abrufe und Abrufe von fremden Servern. Diese Liste muss leer sein.

## Projektbilder aufnehmen (ein Befehl für alles)

```sh
node werkzeug/projekte-aufnehmen.mjs --port 8783                      # alle fünf Projekte, alle Bilder
node werkzeug/projekte-aufnehmen.mjs --port 8783 --nur ladehof --teile showreel,standbild
node werkzeug/projekte-aufnehmen.mjs --port 8783 --probe              # nur in den Arbeitsordner, assets/ bleibt
```

Nimmt die lokalen Referenzseiten `referenzen/<name>/` mit Chrome ohne Fenster auf und schreibt nach `assets/bild/projekte/` (gleichnamige Dateien werden ersetzt):

| Teil | Dateien | Woher |
|---|---|---|
| `standbild` | `projekt-<name>-480`, `-960` und `-1440`, je `.avif` und `.webp` (3 : 2) | Rechner 1440 × 960, oberer Bereich |
| `showreel` | `projekt-<name>.mp4` (960 × 640, 7 s, stumm, höchstens 700 KB) | Rechner, die Seite scrollt Bild für Bild ruhig 2200 px nach unten |
| `szene` | `szene-<name>-rechner-640.webp`, `-1120.webp`, `szene-<name>-handy-240.webp`, `-360.webp` | Rechner 1440 × 900, Handy 390 × 844 |
| `handy` | `projekt-<name>-handy-390` und `-780`, je `.avif` und `.webp` | Handy 390 × 844 (für den Rahmen „Handy“) |

- `--port` ist der eigene Vorschau-Port. Läuft dort keine Vorschau, startet das Skript `.scratch/dev.mjs` selbst und beendet sie am Ende.
- Vor jeder Aufnahme: Cookie-Hinweise und die Leiste „Gebaut von webgipfel“ ausgeblendet, 4,5 s für Intro und Einblendungen, die ganze Seite einmal durchgescrollt (keine halb fertigen Animationen), dann zurück nach oben. SCHLOTZ scrollt mit Lenis, das Skript springt dort ohne Nachlauf.
- Das Video wird so stark gepackt wie nötig, um unter 700 KB zu bleiben. Dauer etwa 6 Minuten für alle fünf.
- Zwischendateien liegen in `<tmp>/webgipfel-projekte/` (ganze Aufnahmen als PNG, Einzelbilder des Showreels).
- **Danach:** Standbilder und Showreels ansehen (keine Porträts fremder Menschen, kein Cookie-Fenster, nichts halb geladen), `node werkzeug/bauen.mjs`, `Bildquellen.md` prüfen.

## Tempo messen

```sh
node werkzeug/tempo.mjs /stilprobe/                    # Handy und Rechner, je 3 Läufe, Median
node werkzeug/tempo.mjs /stilprobe/ --laeufe 1 --profile handy
```

Das Skript startet selbst einen Messserver (Port 8777 oder `--port <eigener Port>`, Brotli wie bei Vercel) und nimmt Lighthouse 13 aus dem npx-Zwischenspeicher. Die Berichte liegen je Port in `$TMPDIR/wg-tempo-<port>` (mehrere Agenten überschreiben sich nicht). Der Messserver liefert wie Vercel mit cleanUrls `/projekte` aus `projekte.html`, auch wenn es daneben den Ordner `projekte/` gibt. Seit der Korrektur von Phase 4 kann das auch `.scratch/dev.mjs` (Vorschau): `/projekte` und `/kontakt` liefern die Seite, `/kontakt/danke` die Danke-Seite. Ziel für jede Seite: **Das größte Element ist die `h1`** (genauer `.einstieg-gross`), Handy unter 1 s, Rechner unter 2 s. Die Werte sind lokal und zum Vergleichen gedacht; nach dem Live-Gang zählt PageSpeed Insights. Seit der Korrektur von Phase 5 erreicht der Chrome der Messung keine fremden Rechner (Proxy-Sperre in den Chrome-Schaltern; nur `localhost` und `127.0.0.1`).

## Logo und Symbole tauschen

Die Seiten verweisen im Kopf (`quelle/teile/kopf.html`) fest auf `assets/marke/favicon.svg`, `favicon-32.png` und `apple-touch-icon.png`. In `assets/marke/` liegen außerdem `logo-zeichen-hell.svg`, `logo-zeichen-dunkel.svg`, `logo-wortmarke-hell.svg`, `logo-wortmarke-dunkel.svg` und die Profilbilder. Heute ist das der vorläufig gewählte Entwurf C „Punkt mit Grat“. **Wählt Maxi einen anderen Entwurf, werden nur diese Dateien ersetzt** (gleiche Namen), es ist kein Neubau der Seiten nötig. So geht es:

1. In `stilprobe/logo/werkzeug/marke.mjs` oben den Entwurf eintragen (`const ENTWURF = 'a'` bzw. `'b'` oder `'c'`).
2. `node stilprobe/logo/werkzeug/erzeugen.mjs` und danach `node stilprobe/logo/werkzeug/marke.mjs` ausführen (schreibt alle Dateien in `assets/marke/` neu, auch die PNG).
3. Die Wortmarke in Kopfzeile und Fuß ist Text mit rundem Punkt (`.wortmarke-punkt`) und bleibt gleich.

Im Wurzelordner liegen dieselben Symbole noch einmal (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` als Kopien aus `assets/marke/`, dazu `favicon.ico` mit 16 und 32 px), weil Browser und Suchmaschinen `/favicon.ico` auch ohne Verweis abrufen. Wer das Logo tauscht, kopiert die drei Dateien danach erneut in den Wurzelordner und erzeugt `favicon.ico` neu, zum Beispiel: `python3 -c "from PIL import Image; Image.open('assets/marke/favicon-32.png').convert('RGBA').save('favicon.ico', sizes=[(32, 32), (16, 16)])"`. Die alten Dateien mit dem Berg und „W“ liegen seit dem 16.12.2026 im Archiv `~/Archiv/webgipfel-neubau/phase6-alte-dateien/`.

## Nicht anfassen

- Die alte Seite (HTML im Wurzelordner, `en/`, `assets/site.css`, `assets/site.js`, `assets/menu.css`, `Bilder Webgipfel/`, `referenzen/`, `api/`) bleibt, bis ihre Seiten bewusst ersetzt werden.
  Stand 16.12.2026: Alle Seiten sind ersetzt. Die alten Dateien, die nichts mehr benutzt (`assets/site.css`, `assets/site.js`, `assets/menu.css`, `assets/chat.css`, `assets/chat.js`, `assets/consent.js`, `assets/kundenbereich.css`, `assets/leistungen.css`, `assets/footer-lichter.json`, `assets/muenchen-nacht.svg` und alle Dateien aus `Bilder Webgipfel/`), liegen seitdem im Archiv unter `~/Archiv/webgipfel-neubau/phase6-alte-dateien/` (gleicher Pfad, Liste in `LIESMICH.txt` dort). Zurückholen: von dort zurücklegen oder `git show 621be17:<pfad>`. Im Repository bleiben `assets/og-webgipfel.jpg` (alte geteilte Links) und `assets/fonts/inter-tight-latin.woff2` (lädt `stilprobe/logo/`; seit 16.12.2026 in `.vercelignore`, wird also nicht ausgeliefert). Ebenfalls in `.vercelignore` stehen seitdem 62 Bilder und Videos, die keine ausgelieferte Seite benutzt (Reserve). Wer eine davon in eine Seite einbaut, nimmt ihre Zeile dort heraus.
- Fertiges HTML nie von Hand ändern, immer die Quelle. `assets/css/seite.css` nie von Hand ändern.
- `.scratch/dev.mjs` und `.scratch/intro_shots.mjs` nicht ändern.
- Keine Schriften, Bilder oder Skripte von fremden Servern einbinden.
