# Nachgebaute Oberflächen und Linien-Symbole

Stand 15.12.2026 (Phase 2, Agent C). Für alle, die auf Leistungsseiten Bildideen als kleine Oberfläche aus HTML und CSS umsetzen oder Symbole einsetzen. Zu sehen ist alles in der Stilprobe `stilprobe/oberflaechen` (Quelle `quelle/seiten/stilprobe/oberflaechen.html`), lokal unter `http://localhost:<port>/stilprobe/oberflaechen`. Aussehen: `assets/css/oberflaechen.css`. Symbole: `assets/symbol/symbole.svg`.

Grundlage bleiben `DESIGN.md` (Abschnitt „Bilder, Videos, Symbole“), `quelle/BAUSTEINE.md` (Nr. 17 Rahmen, Nr. 24 Symbol, Nr. 25 Bewegung) und `werkzeug/LIESMICH.md`.

## 1. Einbinden

Im Kopfblock der Seite:

```
css-spaet: /assets/css/oberflaechen.css
```

(`css-spaet`, nicht `css`: Die Datei lädt dann, ohne die erste Anzeige aufzuhalten. Oberflächen stehen nie im ersten Bildschirm.)

Die Datei ist klein (etwa 20 kB, gepackt etwa 5 kB) und lädt nur auf Seiten, die sie nennen. Kein eigenes CSS in der Seite, keine `style`-Angaben. Fehlt ein Teil, nicht selbst bauen, sondern im Bericht melden.

## 2. Regeln

**Was eine Oberfläche ist:** eine kleine, flache Ansicht, die das Prinzip einer Sache zeigt (ein Suchergebnis, ein Formular, eine Statuskarte), keine echte Anwendung.

- **Graue Balken statt Text**, wo Text nichts erklärt (`ob-zeilen`, `ob-zeile`, `ob-titel`). Echte Wörter nur, wo sie das Bild tragen: Beschriftungen aus der Bildidee, Knöpfe („Anfrage senden“), Feldnamen.
- **Nichts erfinden, was echt wirkt:** keine Kundennamen, Marken, Logos von Plattformen, Bewertungen, Sterne, Zahlen, Prozente, Preise, Daten oder Uhrzeiten. Beispiele heißen „Ihr Betrieb“, „Ihr Name“, „Ihr Unternehmen“, „ihre-domain.de“, „Kampagne A“. Beträge nur als Balken `<span class="ob-betrag"></span> €` (nie als Zahl, auch nicht „00,00 €“). Plattform-Namen (Google Ads, TikTok) nur als Wort, nie als Logo.
- **Nur die Rollen-Farben.** Alles nimmt die Farben aus dem Bereich (`--flaeche`, `--linie`, `--text`, `--akzent`). Echte Farbwerte nur im Farbfeld (`ob-farbe-…`), weil es die Farben von webgipfel zeigt.
- **Balken sind eckig,** Kästen haben 4 px Ecken (`--ecke-klein`), Karten 8 px. Keine Schatten, keine Verläufe, kein Glas, keine Ampel-Punkte, keine Schraffur.
- **Der runde Punkt (`ob-punkt`) steht nur für einen Zustand:** erledigt oder aktiv (gefüllt), offen (`ob-punkt-hohl`), Griff zum Ziehen. Kein Punkt als Schmuck vor jeder Zeile.
- **Wo die Oberfläche steht:** in grauen oder hellweißen Abschnitten. In einem dunklen Abschnitt bekommt das äußerste Element zusätzlich die Klasse `hell`.
- **Neben Text:** mit `aufteilung aufteilung-7-5` bzw. `5-7` (BAUSTEINE Nr. 26). Eine Oberfläche je Baustein, nicht mehrere nebeneinander als Raster. Auf Leistungsseiten gibt das „Seitenmuster Leistungsseite“ in BAUSTEINE.md die Plätze vor (Anordnungen A bis D); über die volle Breite steht eine Oberfläche nur in der Bühne, als `ob-paar` oder breiter Browser.
- **Nicht im ersten Bildschirm** einer Seite (die Hauptüberschrift muss das größte Element bleiben).

### Bildschirmleser

Die ganze Oberfläche ist für Bildschirmleser **ein Bild**: Das äußerste Element (meist die `figure`) bekommt `role="img"` und ein `aria-label`, das in ein bis drei Sätzen sagt, was zu sehen ist (die Wörter der Bildidee, keine Gestaltungsdetails wie „grauer Balken“, außer sie erklären etwas, z. B. „statt Messwerten graue Balken“). Alles darin ist dann stumm. Keine Links, Knöpfe oder Formularfelder als echte Elemente: `ob-knopf` und `ob-eingabe` sind `span`. Keine `figcaption` in der Figur mit `role="img"` (sie würde verschluckt); eine Bildunterschrift steht, falls nötig, außerhalb.

### Handy zuerst

Jede Oberfläche ist bei 320 px Fensterbreite geprüft. `.ob` ist ein Container: Teile wie `ob-spalten`, `ob-farben`, `ob-liste-stapeln` stellen sich nach der Breite der Oberfläche um, nicht nach dem Fenster. Lange Wörter in schmalen Spalten vermeiden; jede neue Zusammenstellung bei 320 und 1440 px ansehen (`node werkzeug/aufnahme.mjs … --breiten 320,1440`).

### Bewegung

Nur benannte Muster aus `DESIGN.md`, ausgelöst von `site.js`, wenn die Oberfläche ins Bild kommt. Die Angabe steht am äußersten Element. Höchstens ein Moment je Abschnitt (BAUSTEINE Nr. 25).

| Angabe | Muster | Wirkung |
|---|---|---|
| `data-moment="punkt"` | Der Punkt setzt | alle `ob-punkt` und `ob-haken` wachsen nacheinander aus der Mitte (Reihenfolge nach Listenzeile) |
| `data-moment="linie"` | Linie zieht | `ob-verlauf` zieht von links nach rechts; in einem Block mit `ob-fuellen` ziehen Titel und Zeilen nacheinander |
| `data-herein="gruppe"` an einem Block | Hereingleiten | Kinder gleiten gestaffelt herein (z. B. Blasen eines Gesprächs) |

Bei „Bewegung reduzieren“ steht alles sofort. Was beim Laden schon im Bild ist, bewegt sich nicht. Nichts läuft endlos, nichts reagiert auf die Maus. Bedienbare Oberflächen (Farbvariante tauschen, Gegenstand drehen) gibt es noch nicht; das wäre ein neues Muster und braucht eine Entscheidung.

## 3. Rahmen

```html
<!-- Browser (BAUSTEINE Nr. 17) -->
<figure class="rahmen-browser" role="img" aria-label="…">
  <div class="rahmen-leiste" aria-hidden="true"><span class="rahmen-adresse mono hell">ihre-domain.de</span></div>
  <div class="ob">…</div>
</figure>

<!-- Handy: Seitenverhältnis 390 : 844 -->
<figure class="rahmen-handy" role="img" aria-label="…">
  <div class="ob">…</div>
</figure>

<!-- Ohne Rahmen: schlichte Karte -->
<figure class="ob ob-karte" role="img" aria-label="…">…</figure>

<!-- Zwei Teile nebeneinander, am Handy untereinander (Karte + Browser, zwei Handys) -->
<figure class="ob-paar" role="img" aria-label="…">
  <div class="ob ob-karte">…</div>
  <div class="rahmen-browser">…</div>
</figure>
```

Adresse im Browser: „ihre-domain.de“ (so in den Bildideen), bei webgipfels eigener Seite die echte Adresse (`webgipfel.com/assistent`).

## 4. Grundteile

| Klasse | Was | HTML |
|---|---|---|
| `ob-titel` | Überschrift als dunkler Balken (70 %); mit `ob-akzent` in Alpenblau | `<i class="ob-titel"></i>` |
| `ob-betrag` | Betrag als dunkler Balken in Ziffernbreite, danach „ €“ (statt erfundener Preise) | `<span class="ob-betrag"></span> €` |
| `ob-zeilen` | Absatz aus grauen Zeilen, die letzte kürzer; Anzahl = Zahl der `i` | `<span class="ob-zeilen"><i></i><i></i><i></i></span>` |
| `ob-zeile` | einzelner Balken; Breite `ob-k` (28 %), `ob-m` (50 %), `ob-l` (78 %); `ob-zeile-hoch` für Logo-Platz | `<i class="ob-zeile ob-m"></i>` |
| `ob-wert`, `ob-wert-k`, `ob-wert-l` | Balken fester Länge statt einer Zahl am Zeilenende | `<i class="ob-zeile ob-wert"></i>` |
| `ob-anteil ob-a80/60/40/25` | Balken als Anteil (Auswertung ohne Werte) | `<i class="ob-zeile ob-anteil ob-a60"></i>` |
| `ob-bild` | Bildplatz 4 : 3; `ob-bild-breit` 16 : 9, `-quadrat`, `-hoch` 4 : 5 | `<span class="ob-bild"></span>` |
| `ob-bild-kreuz` | Kreuz im Bildplatz (Skizze) | `<span class="ob-bild"><svg class="ob-bild-kreuz" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0l100 100M100 0L0 100"/></svg></span>` |
| `ob-kasten` | Kasten mit Rand; `ob-kasten-ruhig` heller Rand, `ob-aktiv` Alpenblau | `<div class="ob-kasten">…</div>` |
| `ob-knopf`, `ob-knopf-ruhig`, `ob-knopf-breit` | Knopf mit echtem Wort | `<span class="ob-knopf">Anfrage senden</span>` |
| `ob-feld`, `ob-eingabe`, `ob-eingabe-hoch`, `ob-hinweis` | Formularfeld mit Namen, leer | `<span class="ob-feld"><span>E-Mail</span><span class="ob-eingabe"></span></span>` |
| `ob-punkt`, `ob-punkt-hohl`, `ob-punkt-gross` | Zustand: erledigt, offen | `<span class="ob-punkt ob-punkt-hohl"></span>` |
| `ob-haken` | Haken in Alpenblau (Symbol) | `<svg class="symbol ob-haken" aria-hidden="true"><use href="/assets/symbol/symbole.svg#haken"/></svg>` |
| `ob-liste` | Zeilen mit Linie dazwischen: links Text, rechts Zustand; `ob-liste-stapeln` stellt zweiteilige Zeilen in schmalen Oberflächen untereinander | `<ul class="ob-liste"><li><span>Erreichbar</span><span class="ob-punkt"></span></li></ul>` |
| `ob-tabelle` (+ `ob-tabelle-1`, `-3`) | Tabelle ohne Zahlen: Kopf in Monospace, Werte als Balken | siehe 5.13 |
| `ob-kopf` | Kopfzeile einer Karte oder Mail in Monospace, Linie darunter | `<p class="ob-kopf"><span>Prüfung · ihre-domain.de</span></p>` |
| `ob-pfad` | Pfadzeile in Monospace, kürzt mit „…“ | `<p class="ob-pfad">Shop › Kategorie › Produkt</p>` |
| `ob-etikett` | kleines Etikett („Anzeige“, „Termin“) | `<span class="ob-etikett">Anzeige</span>` |
| `ob-suche` | Suchergebnisseite (seit Phase 3): Suchfeld (`ob-eingabe`), darunter `ob-treffer`, jeder mit feiner Linie darüber; die übrigen Treffer mit `ob-blass` | siehe SEO 2 und Werbeanzeigen 3 in Abschnitt 6 |
| `ob-treffer`, `ob-treffer-titel` | Suchergebnis | `<div class="ob-treffer"><p class="ob-pfad">ihre-domain.de › leistungen</p><p class="ob-treffer-titel">Ihre Leistung in München</p><span class="ob-zeilen"><i></i><i></i></span></div>` |
| `ob-erklaert`, `ob-vermerk` | Teile links, rechts je eine dünne Linie mit Beschriftung | siehe 5.11 |
| `ob-anzeige` | Anzeigen-Vorschau (Rahmen) | `<div class="ob-anzeige"><p class="ob-reihe"><span class="ob-etikett">Anzeige</span><i class="ob-zeile ob-k"></i></p><p class="ob-treffer-titel">Ihr Angebot in einem Satz</p><span class="ob-zeilen"><i></i><i></i></span></div>` |
| `ob-chat`, `ob-blase`, `ob-blase-dunkel`, `ob-blase-lang` | Gespräch: helle Blase links (Antwort, oft Balken), dunkle rechts (Frage, echte Wörter) | siehe 5.6 |
| `ob-baum`, `ob-knoten`, `ob-weg` | Seitenplan (feste Form, siehe 5.1) | siehe 5.1 |
| `ob-verlauf` | Verlaufslinie ohne Achsen und Zahlen | `<svg class="ob-verlauf" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 72 30 69 60 70 90 63 120 60 150 52 180 54 210 43 240 37 270 30 300 21"/></svg>` |
| `ob-farben`, `ob-farbe-grau/-hellweiss/-alpenblau/-dunkelblau` | Farbfelder (echte Farben von webgipfel) | `<div class="ob-farben"><span class="ob-farbe ob-farbe-grau"><i></i><span>Grau</span></span>…</div>` |
| `ob-schrift`, `ob-schrift-mono` | Schriftprobe „Aa“ | `<span class="ob-schrift"><b>Aa</b><span class="ob-neben">Host Grotesk</span></span>` |
| `ob-zeichen`, `ob-zeichen-einfarbig`, `ob-feld-logo`, `ob-reiter`, `ob-profil` | Logo-Platzhalter „Ihr Name“ mit neutralem Zeichen (kleines Quadrat, seit Phase 3; nie der runde Punkt von webgipfel) und seine Fassungen | siehe 5.8 |
| `ob-ding` | Zeichnung eines neutralen Gegenstands als Inline-SVG; Flächen `f1` bis `f4`, `spur`, `griff` | siehe 5.3 und 5.7 |
| `ob-ansichten`, `ob-varianten`, `ob-variante` | kleine Vorschaubilder, Farbvarianten | siehe 5.3 |
| `ob-lp`, `ob-lp-strecke`, `ob-lp-ziel` | schmale Seite, Linie verbindet die Knöpfe | siehe 5.2 |

**Anordnung in der Oberfläche:** `ob-paar` (zwei Teile nebeneinander, brechen um; mit `ob-paar-gleich` gleich hoch, seit Phase 3), `ob-stapel` (untereinander, 12 px; `ob-stapel-eng` 4 px, wirkt nur zusammen mit `ob-stapel`), `ob-reihe` (nebeneinander, bricht um; mit `ob-zwischen` an die Ränder), `ob-spalten` (zwei Spalten ab 30 rem Oberflächenbreite, `ob-spalten-5-7` ungleich), `ob-mitte` (alles mittig, z. B. Danke-Ansicht). Schrift: `ob-mono`, `ob-neben` (Nebentext), `ob-stark`, `ob-gross`, `ob-akzent-text`. **`ob-blass` (halbe Deckkraft) nur für Balken, Bildplätze und ganze Treffer aus Balken, nie für lesbaren Text** (Kontrast unter 4,5 : 1); nebensächlicher Text bekommt `ob-neben`.

### Was nicht geht

- Keine Kachel-Raster aus Symbol, Überschrift und Dreizeiler, auch nicht in einer Oberfläche.
- Keine Fortschrittsbalken mit Prozentzahl, keine Sterne, keine Diagramme mit Achsen, keine Uhrzeiten („vor 4 Min.“), keine Versionsnummern.
- Keine Fensterpunkte, Schatten, Verläufe, Unschärfe, eigenen Farben oder Schriften.
- Kein Text, der ausgedacht wie ein echter Inhalt wirkt (Firmenname, Zitat, Bewertung). Wird doch etwas Ausgedachtes gebraucht: `data-platzhalter="Grund"` und Eintrag in `Neuaufbau/Platzhalter.md`.
- Keine eigenen Bewegungen (kein Tippen von Text, kein Pulsieren, kein Drehen ohne Entscheidung).
- Keine Oberfläche im ersten Bildschirm und keine größer als nötig: neben Text in `aufteilung-7-5` reicht die schmale Spalte.

## 5. Fertige Oberflächen zum Kopieren

Jede gehört zur ersten Bildidee einer Leistung in `Neuaufbau/Texte/leistungen/<kennung>.md`; 5.11 bis 5.13 sind weitere Bildideen, die oft vorkommen. Das HTML ist vollständig; nur kopieren, `aria-label` bei Änderungen anpassen.

### 5.1 Websites 1: Seitenplan als Baum

Der Baum hat eine feste Form (Startseite, drei Seiten, drei Unterseiten unter der ersten, Rückweg vom zweiten Unterkasten zur dritten Seite). Wörter tauschen geht, mehr Kästen nicht ohne neues CSS. Stilprobe: `#ob-01-webdesign-seitenplan`.

```html
<figure class="ob ob-karte" role="img" aria-label="Seitenplan als Baum: oben die Startseite, darunter Leistungen, Über uns und Kontakt, unter Leistungen drei Unterseiten. Hervorgehoben ist der Weg von der Startseite über eine Leistung bis zum Kontakt.">
  <p class="ob-kopf"><span>Seitenplan</span></p>
  <div class="ob-baum">
    <span class="ob-knoten ob-weg ob-baum-wurzel">Startseite</span>
    <span class="ob-knoten ob-weg">Leistungen</span>
    <span class="ob-knoten">Über uns</span>
    <span class="ob-knoten ob-weg ob-ziel">Kontakt</span>
    <span class="ob-baum-unter">
      <span class="ob-knoten"><i class="ob-zeile"></i></span>
      <span class="ob-knoten ob-weg"><i class="ob-zeile ob-akzent"></i></span>
      <span class="ob-knoten"><i class="ob-zeile"></i></span>
    </span>
    <span class="ob-baum-rueckweg"></span>
  </div>
</figure>
```

### 5.2 Landing Pages 1: Schmale Seite mit drei Knöpfen

`ob-lp-strecke` reicht vom ersten bis zum letzten Knopf; jeder Knopf steht in einem `ob-lp-ziel` mit `ob-punkt`. Stilprobe: `#ob-02-landing-pages-seite`.

```html
<figure class="rahmen-handy" role="img" aria-label="Schmale Landing Page ohne Menü: oben ein Platz für das Logo, eine Überschrift, zwei Textzeilen und der Knopf „Termin anfragen“. Derselbe Knopf steht in der Mitte und am Ende noch einmal, eine Linie am Rand verbindet die drei Knöpfe." data-moment="punkt">
  <div class="ob ob-lp">
    <i class="ob-zeile ob-zeile-hoch ob-k"></i>
    <i class="ob-titel ob-l"></i>
    <span class="ob-zeilen"><i></i><i></i></span>
    <div class="ob-lp-strecke">
      <p class="ob-lp-ziel"><span class="ob-punkt"></span><span class="ob-knopf">Termin anfragen</span></p>
      <span class="ob-bild ob-bild-breit"></span>
      <span class="ob-zeilen"><i></i><i></i><i></i></span>
      <p class="ob-lp-ziel"><span class="ob-punkt"></span><span class="ob-knopf">Termin anfragen</span></p>
      <span class="ob-zeilen"><i></i><i></i></span>
      <p class="ob-lp-ziel"><span class="ob-punkt"></span><span class="ob-knopf">Termin anfragen</span></p>
    </div>
  </div>
</figure>
```

### 5.3 Onlineshops 1: Produktseite

Die Farbvariante tauscht das Bild nicht (keine Bedienung). Tasse als `ob-ding`: Flächen `f4` (Dunkelblau), sonst Linien. Stilprobe: `#ob-03-onlineshops-produktseite`.

```html
<figure class="rahmen-browser" role="img" aria-label="Produktseite eines Shops ohne Marke: links das Bild einer Tasse mit drei kleinen Vorschaubildern, rechts Produktname, zwei Farbvarianten, der Preis als Balken, der Hinweis inkl. MwSt., zzgl. Versand, die Lieferzeit und der Knopf „In den Warenkorb“.">
  <div class="rahmen-leiste" aria-hidden="true"><span class="rahmen-adresse mono hell">ihre-domain.de</span></div>
  <div class="ob">
    <p class="ob-pfad">Shop › Kategorie › Produkt</p>
    <div class="ob-spalten">
      <div class="ob-stapel">
        <span class="ob-bild">
          <svg class="ob-ding" viewBox="0 0 120 90" aria-hidden="true"><path class="f4" d="M42 24h32v28a10 10 0 0 1-10 10H52a10 10 0 0 1-10-10z"/><path d="M74 30h5a8 8 0 0 1 0 16h-5M30 68h56"/></svg>
        </span>
        <span class="ob-ansichten">
          <span class="ob-aktiv"><span class="ob-bild ob-bild-quadrat"></span></span>
          <span><span class="ob-bild ob-bild-quadrat"></span></span>
          <span><span class="ob-bild ob-bild-quadrat"></span></span>
        </span>
      </div>
      <div class="ob-stapel">
        <i class="ob-titel"></i>
        <span class="ob-zeilen"><i></i><i></i></span>
        <span class="ob-varianten"><span class="ob-variante ob-variante-dunkel ob-aktiv"></span><span class="ob-variante"></span></span>
        <p class="ob-gross ob-mono ob-stark"><span class="ob-betrag"></span> €</p>
        <p class="ob-neben">inkl. MwSt., zzgl. Versand</p>
        <p class="ob-reihe"><span>Lieferzeit</span><i class="ob-zeile ob-wert"></i></p>
        <span class="ob-knopf">In den Warenkorb</span>
      </div>
    </div>
  </div>
</figure>
```

### 5.4 SEO 1: Prüfbericht

Gefüllter Punkt = erledigt, hohler = offen. `data-moment="punkt"` setzt die Punkte nacheinander. Stilprobe: `#ob-04-seo-pruefbericht`.

```html
<figure class="ob ob-karte" role="img" aria-label="Prüfbericht für ihre-domain.de mit fünf Punkten: Ladezeit, Ansicht am Handy, Titel je Seite, Seiten bei Google, Eintrag bei Google Maps. Drei sind erledigt, zwei offen. Statt Messwerten stehen graue Balken da." data-moment="punkt">
  <p class="ob-kopf"><span>Prüfung · ihre-domain.de</span></p>
  <ul class="ob-liste">
    <li><span>Ladezeit</span><i class="ob-zeile ob-wert"></i><span class="ob-punkt"></span></li>
    <li><span>Ansicht am Handy</span><i class="ob-zeile ob-wert-k"></i><span class="ob-punkt"></span></li>
    <li><span>Titel je Seite</span><i class="ob-zeile ob-wert"></i><span class="ob-punkt"></span></li>
    <li><span>Seiten bei Google</span><i class="ob-zeile ob-wert-k"></i><span class="ob-punkt ob-punkt-hohl"></span></li>
    <li><span>Eintrag bei Google Maps</span><i class="ob-zeile ob-wert"></i><span class="ob-punkt ob-punkt-hohl"></span></li>
  </ul>
</figure>
```

### 5.5 Werbeanzeigen 1: Werbekonten

Plattformen nur als Wort, nie als Logo. Stilprobe: `#ob-05-werbeanzeigen-werbekonten`.

```html
<figure class="ob ob-karte" role="img" aria-label="Liste der Werbekonten: Google Ads, Meta (Facebook, Instagram) und TikTok. Bei jedem steht: Inhaber Ihr Unternehmen, Zugang webgipfel.">
  <p class="ob-kopf"><span>Werbekonten</span></p>
  <ul class="ob-liste ob-liste-stapeln">
    <li><span class="ob-reihe ob-stark"><span class="ob-punkt"></span>Google Ads</span><span class="ob-stapel ob-stapel-eng ob-mono ob-neben"><span>Inhaber: Ihr Unternehmen</span><span>Zugang: webgipfel</span></span></li>
    <li><span class="ob-reihe ob-stark"><span class="ob-punkt"></span>Meta (Facebook, Instagram)</span><span class="ob-stapel ob-stapel-eng ob-mono ob-neben"><span>Inhaber: Ihr Unternehmen</span><span>Zugang: webgipfel</span></span></li>
    <li><span class="ob-reihe ob-stark"><span class="ob-punkt"></span>TikTok</span><span class="ob-stapel ob-stapel-eng ob-mono ob-neben"><span>Inhaber: Ihr Unternehmen</span><span>Zugang: webgipfel</span></span></li>
  </ul>
</figure>
```

### 5.6 KI-Lösungen 1: Assistent im Gespräch

Ersatz für das Video, bis es aufgenommen ist. Die Blasen gleiten nacheinander herein. Stilprobe: `#ob-06-ki-loesungen-chat`.

```html
<figure class="rahmen-browser" role="img" aria-label="Gespräch mit dem Assistenten von webgipfel: die Frage „Wie läuft ein Projekt ab?“, darunter eine Antwort aus grauen Zeilen und der Knopf „Kostenloses Erstgespräch“.">
  <div class="rahmen-leiste" aria-hidden="true"><span class="rahmen-adresse mono hell">webgipfel.com/assistent</span></div>
  <div class="ob">
    <div class="ob-chat" data-herein="gruppe">
      <p class="ob-blase ob-blase-dunkel">Wie läuft ein Projekt ab?</p>
      <div class="ob-blase ob-blase-lang"><span class="ob-zeilen"><i></i><i></i></span></div>
      <span class="ob-knopf ob-knopf-ruhig">Kostenloses Erstgespräch</span>
    </div>
    <span class="ob-eingabe"><i class="ob-zeile ob-m"></i><svg class="symbol" aria-hidden="true"><use href="/assets/symbol/symbole.svg#pfeil"/></svg></span>
  </div>
</figure>
```

### 5.7 3D 2: Produktansicht (die erste Bildidee ist ein Video)

Statisch, als Abbildung: Griff und Regler (grau, nicht Alpenblau) deuten an, dass man drehen und heranholen kann. Drei Ansichten darunter, „vorn“ ist nur dunkler beschriftet, ohne Auswahlrahmen, damit nichts wie ein Bedienelement wirkt. Stilprobe: `#ob-07-3d-produktansicht`.

```html
<figure class="ob ob-karte" role="img" aria-label="Produktansicht einer Tischleuchte ohne Marke als schlichte 3D-Form. Darunter ein Bogen mit Griff zum Drehen, rechts ein Regler zum Heranholen, unten drei kleine Ansichten: vorn, Seite, oben.">
  <svg class="ob-ding" viewBox="0 0 160 152" aria-hidden="true">
    <path class="f2" d="M52 24h48l12 40H40z"/><path class="f3" d="M100 24l16-7 14 39-18 8z"/><path class="f1" d="M52 24l16-7h48l-16 7z"/>
    <path d="M76 64v50"/>
    <path class="f2" d="M50 114h52v10H50z"/><path class="f1" d="M50 114l12-6h52l-12 6z"/><path class="f3" d="M102 114l12-6v10l-12 6z"/>
    <path class="spur" d="M24 136q56 16 112 0M148 30v80"/>
    <circle class="griff" cx="80" cy="144" r="4"/><circle class="griff" cx="148" cy="52" r="4"/>
  </svg>
  <div class="ob-ansichten">
    <span class="ob-aktiv"><span class="ob-bild ob-bild-quadrat"><svg class="ob-ding" viewBox="0 0 40 40" aria-hidden="true"><path class="f2" d="M14 9h12l4 10H10z"/><path d="M20 19v11M13 31h14"/></svg></span>vorn</span>
    <span><span class="ob-bild ob-bild-quadrat"><svg class="ob-ding" viewBox="0 0 40 40" aria-hidden="true"><path class="f3" d="M16 9h8l3 10H13z"/><path d="M20 19v11M15 31h10"/></svg></span>Seite</span>
    <span><span class="ob-bild ob-bild-quadrat"><svg class="ob-ding" viewBox="0 0 40 40" aria-hidden="true"><path class="f2" d="M9 9h22v22H9z"/><path class="f1" d="M15 15h10v10H15z"/></svg></span>oben</span>
  </div>
</figure>
```

### 5.8 Logo 1: Logo in vier Fassungen

Platzhalter „Ihr Name“ mit Kreis, bis das Zeichen entschieden ist (logo.md, Frage 10). Stilprobe: `#ob-08-logo-vier-fassungen`.

```html
<figure class="ob ob-karte" role="img" aria-label="Ein Logo in vier Fassungen, als Platzhalter „Ihr Name“ mit einem Kreis als Zeichen: auf hellem Grund, auf dunklem Grund, einfarbig in Schwarz und klein als Reiter im Browser und als rundes Profilbild.">
  <div class="ob-logos">
    <span class="ob-logo"><span class="ob-feld-logo"><span class="ob-zeichen">Ihr Name</span></span>heller Grund</span>
    <span class="ob-logo"><span class="ob-feld-logo dunkel"><span class="ob-zeichen">Ihr Name</span></span>dunkler Grund</span>
    <span class="ob-logo"><span class="ob-feld-logo"><span class="ob-zeichen ob-zeichen-einfarbig">Ihr Name</span></span>einfarbig</span>
    <span class="ob-logo"><span class="ob-feld-logo"><span class="ob-reihe"><span class="ob-reiter">Ihr Name</span><span class="ob-profil"></span></span></span>klein</span>
  </div>
</figure>
```

### 5.9 Texte, Fotos, Videos 1: Notizen und Seitenabschnitt

`data-moment="linie"` am `ob-paar`: Titel und Zeilen in `ob-fuellen` ziehen nacheinander. Stilprobe: `#ob-09-inhalte-gespraech-zu-seite`.

```html
<figure class="ob-paar" role="img" aria-label="Links ein Notizblatt „Aus dem Gespräch“ mit drei Fragen: Was machen Sie? Für wen? Was wird oft gefragt? Rechts ein Seitenabschnitt im Browser mit der Überschrift „Ihre Leistung in Ihrer Stadt“, zwei Sätzen, weiteren Zeilen und einem Knopf. Die Zeilen füllen sich nacheinander." data-moment="linie">
  <div class="ob ob-karte">
    <p class="ob-kopf"><span>Aus dem Gespräch</span></p>
    <div class="ob-stapel"><p class="ob-stark">Was machen Sie?</p><span class="ob-zeilen"><i></i><i></i></span></div>
    <div class="ob-stapel"><p class="ob-stark">Für wen?</p><span class="ob-zeilen"><i></i><i></i></span></div>
    <div class="ob-stapel"><p class="ob-stark">Was wird oft gefragt?</p><span class="ob-zeilen"><i></i><i></i></span></div>
  </div>
  <div class="rahmen-browser">
    <div class="rahmen-leiste" aria-hidden="true"><span class="rahmen-adresse mono hell">ihre-domain.de</span></div>
    <div class="ob">
      <div class="ob-stapel ob-fuellen">
        <p class="ob-gross ob-stark">Ihre Leistung in Ihrer Stadt</p>
        <p>Was Ihr Betrieb macht und für wen, in zwei Sätzen.</p>
        <p class="ob-neben">Darunter die Antwort auf die Frage, die Ihre Kundschaft am häufigsten stellt.</p>
        <span class="ob-zeilen"><i></i><i></i></span>
        <span class="ob-knopf">Anfrage</span>
      </div>
    </div>
  </div>
</figure>
```

### 5.10 Betreuung 1: Statuskarte

Die Punkte setzen sich nacheinander. Stilprobe: `#ob-10-betreuung-status`.

```html
<figure class="ob ob-karte" role="img" aria-label="Statuskarte für ihre-domain.de: Erreichbar, Verbindung verschlüsselt, Domain auf Ihren Namen, Kontaktformular, jeweils mit gefülltem Punkt. Darunter die Zeile „Zuletzt geprüft“ ohne Datum." data-moment="punkt">
  <p class="ob-kopf"><span>ihre-domain.de</span></p>
  <ul class="ob-liste">
    <li><span>Erreichbar</span><span class="ob-punkt"></span></li>
    <li><span>Verbindung verschlüsselt</span><span class="ob-punkt"></span></li>
    <li><span>Domain auf: Ihr Name</span><span class="ob-punkt"></span></li>
    <li><span>Kontaktformular</span><span class="ob-punkt"></span></li>
  </ul>
  <p class="ob-reihe ob-zwischen ob-neben"><span>Zuletzt geprüft</span><i class="ob-zeile ob-wert-l"></i></p>
</figure>
```

### 5.11 SEO 2 (oft gebraucht): Suchergebnis mit Beschriftung

Ohne Beschriftung: nur `ob-treffer` (Grundteile). Stilprobe: `#ob-11-seo-suchergebnis`.

```html
<figure class="ob ob-karte" role="img" aria-label="Nachgebautes Suchergebnis ohne Logo einer Suchmaschine: der Pfad ihre-domain.de › leistungen, der Titel „Ihre Leistung in München | Ihr Betrieb“ und zwei Zeilen Beschreibung. Daneben sind die drei Teile beschriftet: Pfad, Titel, Beschreibung.">
  <div class="ob-erklaert">
    <p class="ob-pfad">ihre-domain.de › leistungen › …</p><span class="ob-vermerk">Pfad</span>
    <p class="ob-treffer-titel">Ihre Leistung in München | Ihr Betrieb</p><span class="ob-vermerk">Titel</span>
    <span class="ob-zeilen"><i></i><i></i></span><span class="ob-vermerk">Beschreibung</span>
  </div>
</figure>
```

### 5.12 Landing Pages 3 (oft gebraucht): Anfrage-Formular und Danke

Zwei Handys, am Handy untereinander. Stilprobe: `#ob-12-landing-pages-formular`.

```html
<figure class="ob-paar" role="img" aria-label="Zwei Handy-Ansichten. Links ein Formular mit den Feldern Name, E-Mail und „Worum geht es?“ und dem Knopf „Anfrage senden“. Rechts die Ansicht danach: ein Haken und der Satz „Danke. Ihre Anfrage ist angekommen.“">
  <div class="rahmen-handy">
    <div class="ob">
      <i class="ob-titel ob-l"></i>
      <span class="ob-feld"><span>Name</span><span class="ob-eingabe"></span></span>
      <span class="ob-feld"><span>E-Mail</span><span class="ob-eingabe"></span></span>
      <span class="ob-feld"><span>Worum geht es?</span><span class="ob-eingabe ob-eingabe-hoch"></span></span>
      <span class="ob-knopf ob-knopf-breit">Anfrage senden</span>
    </div>
  </div>
  <div class="rahmen-handy">
    <div class="ob ob-mitte">
      <svg class="symbol ob-haken ob-haken-gross" aria-hidden="true"><use href="/assets/symbol/symbole.svg#haken"/></svg>
      <p class="ob-gross ob-stark">Danke. Ihre Anfrage ist angekommen.</p>
      <span class="ob-zeilen"><i></i><i></i></span>
    </div>
  </div>
</figure>
```

### 5.13 SEO 4 (oft gebraucht): Auswertung ohne Zahlen

Die Linie zieht beim Hereinscrollen von links nach rechts. Stilprobe: `#ob-13-seo-auswertung`.

```html
<figure class="ob ob-karte" role="img" aria-label="Auswertung ohne Zahlen: Eine Linie steigt langsam über die Breite. Darunter eine Tabelle mit den Spalten Suche und Besuche für „Ihre Leistung München“, „Ihre Leistung in der Nähe“ und „Ihr Betrieb“, die Werte als graue Balken. Ganz unten die Zeile „Nächster Schritt“." data-moment="linie">
  <p class="ob-kopf"><span>Auswertung · ihre-domain.de</span></p>
  <svg class="ob-verlauf" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 72 30 69 60 70 90 63 120 60 150 52 180 54 210 43 240 37 270 30 300 21"/></svg>
  <div class="ob-tabelle ob-tabelle-1">
    <span class="ob-tabelle-kopf">Suche</span><span class="ob-tabelle-kopf">Besuche</span>
    <span>Ihre Leistung München</span><span><i class="ob-zeile ob-anteil ob-a80"></i></span>
    <span>Ihre Leistung in der Nähe</span><span><i class="ob-zeile ob-anteil ob-a60"></i></span>
    <span>Ihr Betrieb</span><span><i class="ob-zeile ob-anteil ob-a40"></i></span>
  </div>
  <p class="ob-reihe ob-zwischen"><span class="ob-stark">Nächster Schritt</span><i class="ob-zeile ob-wert-l"></i></p>
</figure>
```

## 6. Oberflächen der Leistungsseiten (Phase 3)

Gebaut aus den Grundteilen, das HTML steht in der Seitenquelle, eigenes CSS in `assets/css/seiten/<kennung>.css` mit der Vorsilbe `ob-<kennung>-`. Zum Wiederverwenden: Abschnitt in der Quelle kopieren, Klassen mitnehmen. Was mehrere Seiten brauchen, steht in `oberflaechen.css` (`ob-suche`, `ob-paar-gleich`).

| Leistung, Baustein | Seite, Abschnitt | Was | Klassen |
|---|---|---|---|
| Websites 1 | `/webdesign` `#strategie` | Seitenplan | 5.1 |
| Websites 2 | `/webdesign` `#konzept` | Skizze im Browser und am Handy, Linie füllt die Balken | `ob-webdesign-skizze` |
| Websites 3 | `/webdesign` `#design` (Bühne) | Stilblatt und Seitenausschnitt von webgipfel | `ob-webdesign-seite`, `ob-farben`, `ob-schrift` |
| Websites 4 | `/webdesign` `#umsetzung` | Browser mit Prüfliste, Haken setzen sich | nur Grundteile |
| Landing Pages 1 | `/landing-pages` `#ein-ziel` | schmale Seite im Handy | 5.2 |
| Landing Pages 2 | `/landing-pages` `#anzeige` (Bühne) | Anzeige und Kopf der Landing Page, Linie verbindet die Überschriften (subgrid) | `ob-landing-pages-abgleich`, `-raster`, `-teil`, `-seite`, `-linie`, `-titel` |
| Landing Pages 3 | `/landing-pages` `#formular` | Formular und Danke in zwei Handys | 5.12 |
| Landing Pages 4 | `/landing-pages` `#messung` | Auswertung mit drei kürzer werdenden Balken, Fassung A und B | `ob-landing-pages-auswertung`, `-balken`, `-fassungen` |
| Onlineshops 1 | `/onlineshops` `#sortiment` | Produktseite | 5.3 |
| Onlineshops 2 | `/onlineshops` `#kasse` (Bühne) | Kasse im Handy, daneben Bestätigung und Nachricht an den Shop | `ob-onlineshops-kasse`, `-schritte`, `-jetzt`, `-summe`, `-mails`, `-paar` |
| Onlineshops 3 | `/onlineshops` `#recht` | letzter Schritt der Kasse mit Fokusrahmen am Bestellknopf | `ob-onlineshops-pruefen`, `-bestellen`, `-fokus`, `-fuss` |
| Onlineshops 4 | `/onlineshops` `#start` | Probebestellungen als Tabelle, Haken Zeile für Zeile | `ob-onlineshops-probe` |
| SEO 1 | `/seo` `#pruefung` | Prüfbericht | 5.4 |
| SEO 2 | `/seo` `#seiten` | Suchergebnisseite, erstes Ergebnis beschriftet | `ob-suche`, `ob-erklaert` (5.11) |
| SEO 3 | `/seo` `#naehe` (Bühne) | Kartenausschnitt aus Linien mit Punkt, Profil „Ihr Betrieb“ | `ob-seo-naehe`, `ob-seo-karte`, `-strasse`, `-umkreis`, `-ort` |
| SEO 4 | `/seo` `#auswertung` | Auswertung | 5.13 |
| Werbeanzeigen 1 | `/werbeanzeigen` `#werbekonten` | Werbekonten | 5.5 |
| Werbeanzeigen 2 | `/werbeanzeigen` `#messung` | Weg in vier Stationen, Linie zieht durch | `ob-werbeanzeigen-weg`, `-strecke`, `-stationen`, `-zeichen`, `-ziel` |
| Werbeanzeigen 3 | `/werbeanzeigen` `#zielgruppe` (Bühne) | Suche mit Suchanzeige und Einstellungen, Handy mit Anzeige im Verlauf | `ob-werbeanzeigen-paar`, `-teile`, `ob-suche`, `ob-paar-gleich` |
| Werbeanzeigen 4 | `/werbeanzeigen` `#auswertung` | Kampagnen-Tabelle, B pausiert (Name in `ob-neben`, Balken in `ob-blass`), Budget B → C | `ob-werbeanzeigen-tabelle`, `-budget` |
| KI-Lösungen 1 | `/ki-loesungen` `#assistent` | Assistent im Gespräch | 5.6 |
| KI-Lösungen 2 | `/ki-loesungen` `#wissen` (Bühne) | Blätter „Wissen“ und „Prüffragen“, Haken setzen sich | `ob-ki-loesungen-blatt` |
| KI-Lösungen 3 | `/ki-loesungen` `#automatisierung` | Posteingang mit aufgeklapptem Antwortentwurf | `ob-ki-loesungen-entwurf`, `-knoepfe` |
| KI-Lösungen 4 | `/ki-loesungen` `#beratung` | Aufgaben mit Ja (Haken) oder Nein (Kreuz), erster Schritt (statt Sinnbild, Korrektur Phase 3) | nur Grundteile |
| 3D 1 | `/3d` `#website` | Video der Startseiten-Szene im Browser | Medium mit Video |
| 3D 2 | `/3d` `#produkte` | Produktansicht | 5.7, `ob-3d-ansicht` |
| 3D 3 | `/3d` `#werbung` (Bühne) | Anzeige im Handy, daneben Quadrat und Querformat | `ob-3d-anzeige`, `ob-3d-formate` |
| 3D 4 | `/3d` `#marke` | Beispiel-Logo flach und als Körper, Bogen zum Drehen (statt Foto F8, Korrektur Phase 3) | `ob-3d-logo` |
| Logo 1 | `/logo` `#logo` | Logo in vier Fassungen | 5.8, `ob-logo-fassungen` |
| Logo 2 | `/logo` `#farben` (Bühne) | Farbtafel mit den Werten von webgipfel, Schriften, Lesbarkeit | `ob-logo-farbtafel`, `-farbfeld`, `-grau`, `-hellweiss`, `-alpenblau`, `-dunkelblau`, `-schrift`, `-schrift-mono`, `-probe` |
| Logo 4 | `/logo` `#anwendungen` | Visitenkarte, Signatur, Kopf eines Angebots | `ob-logo-anwendungen`, `-wortmarke`, `-visitenkarte`, `-signatur` |
| Inhalte 1 | `/inhalte` `#texte` | Notizen und Seitenabschnitt | 5.9 |
| Inhalte 2 | `/inhalte` `#kleine-texte` (Bühne) | Suchergebnis und Seite mit beschrifteten kleinen Texten | `ob-inhalte-paar`, `ob-inhalte-seite` |
| Inhalte 4 | `/inhalte` `#eigenes-material` | Ihr Material mit Haken, offener Punkt für das, was webgipfel schreibt (statt Sinnbild, Korrektur Phase 3) | nur Grundteile |
| Betreuung 1 | `/betreuung` `#hosting` | Statuskarte | 5.10 |
| Betreuung 2 | `/betreuung` `#technik` | Schloss und gestapelte Kopien, „Zurückholen“ | `ob-betreuung-sicherung`, `-sicherung-bild`, `-schloss`, `-kopien` |
| Betreuung 3 | `/betreuung` `#aenderungen` (Bühne) | Nachrichtenfenster und geänderte Seite | `ob-betreuung-paar`, `-stunden`, `-leiste`, `ob-paar-gleich` |
| Betreuung 4 | `/betreuung` `#auswertung` | Auswertung als Mail | `ob-betreuung-auswertung`, `-wert`, `-geaendert` |

**Noch offen:** Video des Assistenten (KI 1), Video des 3D-Zeichens (3D 4, sobald das Zeichen entschieden ist), Linien-Symbol „Bestellknopf mit Fokusrahmen und §“ (Onlineshops 3, heute Oberfläche), Foto Packtisch (Onlineshops 4, heute Tabelle), eigene Aufnahmen für Inhalte 3 (heute Foto F9). Die verbindende Linie zwischen getrennten Teilen gibt es zweimal mit verschiedener Technik (Landing Pages 2: Raster mit subgrid; Werbeanzeigen 2: `ob-verlauf` über einer Reihe); eine gemeinsame Grundform lohnt erst, wenn eine dritte Seite sie braucht.

## 7. Linien-Symbole

Einbinden (BAUSTEINE Nr. 24):

```html
<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#leistung-seo"/></svg>
```

Raster 24 × 24, Zeichenfläche 3 bis 21, Strich 1,5, runde Enden und Ecken, nur `currentColor`. Gefüllt ist nur der runde Punkt. Geprüft bei 16, 20, 24 und 48 px, hell und dunkel.

| Name | Bild | Wofür |
|---|---|---|
| `bereich-web` | Fenster, Punkt in der Leiste | Bereich Web |
| `bereich-sichtbarkeit` | Auge, Pupille als Punkt | Bereich Sichtbarkeit |
| `bereich-ki-3d` | Würfel, Punkt an der vorderen Ecke | Bereich KI und 3D |
| `bereich-marke` | Schreibfeder, Loch als Punkt | Bereich Marke und Inhalte |
| `bereich-betreuung` | Schild mit Haken | Bereich Betreuung |
| `leistung-webdesign` | Fenster mit Bildplatz und Zeilen | Websites |
| `leistung-landing-pages` | Seite mit Überschrift und gefülltem Knopf als Ziel | Landing Pages |
| `leistung-onlineshops` | Tragetasche | Onlineshops |
| `leistung-seo` | Lupe mit steigender Linie | SEO |
| `leistung-werbeanzeigen` | Sprachrohr | Werbeanzeigen |
| `leistung-ki-loesungen` | Sprechblase mit drei Punkten | KI-Lösungen |
| `leistung-3d` | Würfel mit Drehpfeil | 3D |
| `leistung-logo` | Stempel, der Griff ist der Punkt | Logo und Erscheinungsbild |
| `leistung-inhalte` | Blatt und Bild übereinander | Texte, Fotos, Videos |
| `leistung-betreuung` | zwei Server-Einschübe | Betreuung und Hosting |
| `telefon` | Handy | Rückruf |
| `brief` | Umschlag | E-Mail |
| `uhr` | Uhr | Antwort in 24 Stunden, Termin |
| `ort` | Ortsmarke mit Punkt | Adresse |
| `pruefliste` | zwei Zeilen, Haken und Kreuz | Prüffragen des Assistenten |
| `kreuz` | Kreuz | nicht enthalten, schließen |
| `video` | Kamera | Videos |
| `mauszeiger` | Mauszeiger | Bedienung in einer Oberfläche andeuten (statt eines echten Klicks) |
| `ordner` | Ordner mit Blättern | Dateien übergeben, z. B. Logo-Paket (Logo 3) |
| `sicherung` | Schloss vor einer Kopie | Sicherungen, Backups (Betreuung 2) |
| vorher schon da | `pfeil`, `pfeil-schraeg`, `haken`, `hinweis`, `kalender`, `schloss`, `pause`, `abspielen` | siehe BAUSTEINE Nr. 24 |

**Verwendung:** Symbole sind Beiwerk in Zeilen und Listen (Leistungs-Zeile, Kontaktangaben, Verweise), 1,25 em groß, Farbe aus der Schrift (in Leistungs-Zeilen `--akzent`). Nie als Kachel „Symbol, Überschrift, Dreizeiler“, nie als Reihe über einer Überschrift, nie mehr als ein Symbol je Zeile. Ein Symbol ohne Text daneben bekommt `role="img"` und `aria-label` statt `aria-hidden`.

**Neue Symbole:** als weiteres `<symbol>` mit denselben Angaben (`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`), selbst gezeichnet auf dem Raster, Winkel möglichst in 45-Grad-Schritten, wenige Punkte, keine Vorlage aus fremden Sammlungen. Bei 16 px prüfen und in der Stilprobe (Liste und Größen-Reihen) von Hand nachtragen.
