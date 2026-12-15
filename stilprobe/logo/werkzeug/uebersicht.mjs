// Schreibt die Übersicht stilprobe/logo/index.html aus den Texten unten und den Dateien in svg/.
// Aufruf im Ordner website:  node stilprobe/logo/werkzeug/uebersicht.mjs   (vorher erzeugen.mjs laufen lassen)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));
const masse = JSON.parse(fs.readFileSync(path.join(hier, 'masse.json'), 'utf8'));

// Ein Satz je Entwurf
const ENTWUERFE = [
  { k: 'a', name: 'Winkel und Punkt', gedanke: 'Zwei Striche steigen zum Gipfel, und der Punkt sitzt unten rechts, wo er auch in der Wortmarke steht.' },
  { k: 'b', name: 'Stufen', gedanke: 'Drei Stufen führen nach oben, die vierte ist der Punkt.' },
  { k: 'c', name: 'Punkt mit Grat', randlos: true, gedanke: 'Das Zeichen ist der Punkt selbst, eine Gratlinie teilt ihn von Rand zu Rand.' },
];
const GRUENDE = [
  { klasse: 'hell', name: 'Grau', fassung: 'hell' },
  { klasse: 'weiss', name: 'Hellweiß', fassung: 'hell' },
  { klasse: 'dunkel', name: 'Dunkelblau', fassung: 'dunkel' },
];

const bild = (datei, b, h, alt, klasse = '') => `<img${klasse ? ` class="${klasse}"` : ''} src="svg/${datei}" width="${b}" height="${h}" alt="${alt}">`;
const logoBreite = (k, hoehe) => Math.round(masse[k].logoBreite / masse[k].logoHoehe * hoehe * 100) / 100;
const wortBreite = hoehe => Math.round(masse.wortmarke.breite / masse.wortmarke.hoehe * hoehe * 100) / 100;

function feld(e, g) {
  const K = e.k.toUpperCase();
  return `
      <div class="feld ${g.klasse}">
        <p class="mono nebentext">${g.name}</p>
        <div class="probe gross">${bild(`${e.k}-zeichen-${g.fassung}.svg`, 208, 208, `Entwurf ${K}, Zeichen auf ${g.name}`, 'zeichen-gross')}</div>
        <div class="probe">${bild(`${e.k}-logo-${g.fassung}.svg`, logoBreite(e.k, 60), 60, `Entwurf ${K}, Zeichen mit Wortmarke auf ${g.name}`, 'logo-gross')}</div>
        <dl class="reihe">
          <div><dt class="mono nebentext">Kopfzeile</dt><dd>${bild(`${e.k}-logo-${g.fassung}.svg`, logoBreite(e.k, 21), 21, '', 'kopfgroesse')}</dd></div>
          <div><dt class="mono nebentext">Favicon 32 und 16</dt><dd class="klein-bilder">${bild(`${e.k}-favicon-${g.fassung}.svg`, 32, 32, '')}${bild(`${e.k}-favicon-${g.fassung}.svg`, 16, 16, '')}</dd></div>
        </dl>
      </div>`;
}

function entwurf(e) {
  const K = e.k.toUpperCase();
  return `
  <section class="entwurf abschnitt-klein" id="entwurf-${e.k}" aria-labelledby="titel-${e.k}">
    <div class="breite">
      <div class="entwurf-kopf">
        <h2 id="titel-${e.k}"><span class="buchstabe mono">${K}</span>${e.name}</h2>
        <p class="vorspann">${e.gedanke}</p>
      </div>
      <div class="felder">${GRUENDE.map(g => feld(e, g)).join('')}
      </div>
      <div class="zusatz">
        <figure class="hell">
          ${bild(`${e.k}-favicon-hell.svg`, 180, 180, `Entwurf ${K}, Favicon für hellen Grund in 180 Pixel`)}
          <figcaption class="mono nebentext">180 px, heller Grund</figcaption>
        </figure>
        <figure class="dunkel">
          ${bild(`${e.k}-favicon-dunkel.svg`, 180, 180, `Entwurf ${K}, Favicon für Dunkelblau in 180 Pixel`)}
          <figcaption class="mono nebentext">180 px, Dunkelblau</figcaption>
        </figure>
        <figure class="hell">
          <div class="profil profil-dunkel">${bild(`${e.k}-zeichen-dunkel.svg`, 112, 112, `Entwurf ${K} als rundes Profilbild, dunkel`)}</div>
          <figcaption class="mono nebentext">Profilbild, dunkel</figcaption>
        </figure>
        <figure class="hell">
          <div class="profil profil-hell">${bild(`${e.k}-zeichen-hell.svg`, e.randlos ? 206 : 112, e.randlos ? 206 : 112, `Entwurf ${K} als rundes Profilbild, hell`, e.randlos ? 'randlos' : '')}</div>
          <figcaption class="mono nebentext">Profilbild, hell</figcaption>
        </figure>
        <figure class="hell">
          <div class="profil-reihe"><div class="profil profil-dunkel mini">${bild(`${e.k}-zeichen-dunkel.svg`, 28, 28, '')}</div><div class="profil profil-hell mini">${bild(`${e.k}-zeichen-hell.svg`, e.randlos ? 50 : 28, e.randlos ? 50 : 28, '', e.randlos ? 'randlos' : '')}</div></div>
          <figcaption class="mono nebentext">Profilbild in 44 px</figcaption>
        </figure>
      </div>
    </div>
  </section>`;
}

const leiste = (klasse, fassung, name) => `
        <div class="leiste ${klasse}">
          <p class="mono nebentext">${name}</p>
          <ul class="reiter">
            <li><img src="/favicon.svg" width="16" height="16" alt=""><span>Heute</span></li>${ENTWUERFE.map(e => `
            <li>${bild(`${e.k}-favicon-${fassung}.svg`, 16, 16, '')}<span>Entwurf ${e.k.toUpperCase()}</span></li>`).join('')}
          </ul>
        </div>`;

const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Logo-Entwürfe · Stilprobe webgipfel</title>
<link rel="preload" href="/assets/schrift/host-grotesk-variabel.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/werte.css">
<link rel="stylesheet" href="/assets/css/grund.css">
<style>
/* Nur für diese Übersicht: Anordnung der Proben. Farben, Schrift und Abstände kommen aus werte.css. */
/* Die alte Schrift wird nur für den Vergleich „Heute“ geladen. */
@font-face { font-family: "Inter Tight Alt"; src: url("/assets/fonts/inter-tight-latin.woff2") format("woff2"); font-weight: 100 900; font-display: swap; }

.einstieg { padding-block: var(--abstand-8) var(--abstand-6); }
.einstieg > * + * { margin-top: var(--abstand-4); }
.sprung { display: flex; flex-wrap: wrap; gap: var(--abstand-2) var(--abstand-5); padding: 0; list-style: none; }
.sprung li { max-width: none; }

.entwurf { border-top: var(--strich) solid var(--linie); }
.entwurf-kopf { display: grid; gap: var(--abstand-3); margin-bottom: var(--abstand-6); }
.buchstabe { display: inline-block; margin-right: var(--abstand-4); color: var(--nebentext); font-size: .5em; font-weight: 400; letter-spacing: 0; vertical-align: .35em; }

.felder { display: grid; gap: var(--luecke); }
@media (min-width: 900px) { .felder { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.feld { display: grid; gap: var(--abstand-5); padding: var(--abstand-5); border: var(--strich) solid var(--linie); border-radius: var(--ecke); overflow: hidden; }
.feld.dunkel { border-color: var(--dunkelblau); }
.probe { display: grid; place-items: center start; min-height: 5rem; }
.probe.gross { place-items: center; min-height: 13rem; }
.zeichen-gross { width: min(13rem, 70%); height: auto; }
.logo-gross { width: auto; height: clamp(2.5rem, 4.2vw, 3.75rem); }
/* Kopfzeilen-Größe: Schriftgröße der Wortmarke ist --gr-h4, die Datei ist 0,952 Geviert hoch */
.kopfgroesse { width: auto; height: calc(var(--gr-h4) * .952); }
.reihe { display: grid; grid-template-columns: 1fr auto; gap: var(--abstand-5); align-items: end; padding-top: var(--abstand-4); border-top: var(--strich) solid var(--linie); }
.reihe > div { display: grid; gap: var(--abstand-3); align-content: space-between; }
.reihe dd { max-width: none; }
.klein-bilder { display: flex; align-items: end; gap: var(--abstand-4); }

.zusatz { display: flex; flex-wrap: wrap; align-items: end; gap: var(--luecke); margin-top: var(--luecke); }
.zusatz figure { display: grid; gap: var(--abstand-3); padding: var(--abstand-5); border: var(--strich) solid var(--linie); border-radius: var(--ecke); }
.zusatz figure.dunkel { border-color: var(--dunkelblau); }
.profil { display: grid; place-items: center; width: 11.25rem; height: 11.25rem; border-radius: 50%; }
.profil-dunkel { background: var(--dunkelblau); }
.profil-hell { background: var(--hellweiss); border: var(--strich) solid var(--linie); }
.profil.mini { width: 2.75rem; height: 2.75rem; }
/* Entwurf C hell: Der Punkt füllt das runde Bild ganz aus (Zeichen 64 breit, Punkt 56) */
.profil { overflow: hidden; }
.profil .randlos { width: 114.3%; max-width: none; height: auto; }
.profil-reihe { display: flex; gap: var(--abstand-4); align-items: center; height: 11.25rem; }

.wort-felder { display: grid; gap: var(--luecke); margin-top: var(--abstand-6); }
@media (min-width: 900px) { .wort-felder { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.wort-gross { width: 100%; max-width: 22rem; height: auto; }
.heute-zeile { display: flex; flex-wrap: wrap; align-items: center; gap: var(--abstand-6); }
/* Wortmarke der alten Seite, so gesetzt wie dort (site.css, .logo) */
.alt-wortmarke { font-family: "Inter Tight Alt", system-ui, sans-serif; font-size: 2.6rem; font-weight: 600; line-height: 1; letter-spacing: -.045em; white-space: nowrap; }
.alt-wortmarke span:first-child { font-weight: 400; }
.alt-wortmarke span:last-child { color: #1f5aa6; }
.heute-bilder { display: flex; align-items: end; gap: var(--abstand-4); }

.vergleich { display: grid; gap: var(--luecke); margin-top: var(--abstand-6); }
.leiste { display: grid; gap: var(--abstand-4); padding: var(--abstand-5); border: var(--strich) solid var(--linie); border-radius: var(--ecke); }
.leiste.schwarz { background: var(--schwarz); color: var(--hellweiss); border-color: var(--schwarz); --nebentext: var(--hellweiss-66); }
.reiter { display: flex; flex-wrap: wrap; gap: var(--abstand-3) var(--abstand-6); padding: 0; list-style: none; }
.reiter li { display: flex; align-items: center; gap: var(--abstand-2); max-width: none; font-size: var(--gr-label); }
.alle { display: grid; gap: var(--abstand-5) var(--luecke); margin-top: var(--abstand-6); }
@media (min-width: 900px) { .alle { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.alle > div { display: grid; gap: var(--abstand-3); justify-items: start; }
.vorspann { hyphens: manual; }
</style>
</head>
<body>
<main>
  <header class="einstieg breite">
    <p class="label nebentext">Stilprobe · Logo</p>
    <h1>Drei Entwürfe für das Logo<span class="punkt">.</span></h1>
    <p class="vorspann">Die Wortmarke bleibt und ist neu in Host Grotesk gesetzt. Dazu kommt ein Zeichen für Favicon und Profilbild. Jeder Entwurf steht auf Grau, Hellweiß und Dunkelblau, groß und in den kleinen Größen.</p>
    <ul class="sprung">
      <li><a href="#wortmarke">Wortmarke</a></li>${ENTWUERFE.map(e => `
      <li><a href="#entwurf-${e.k}">${e.k.toUpperCase()} ${e.name}</a></li>`).join('')}
      <li><a href="#vergleich">Vergleich</a></li>
    </ul>
  </header>

  <section class="entwurf abschnitt-klein" id="wortmarke" aria-labelledby="titel-wortmarke">
    <div class="breite">
      <div class="entwurf-kopf">
        <h2 id="titel-wortmarke">Wortmarke</h2>
        <p class="vorspann">Host Grotesk in der Stärke 800, etwas enger gesetzt. Der Punkt ist ein Kreis, so wie der Punkt überall auf der Seite. Auf Dunkelblau steht er in Hellweiß, weil Alpenblau dort zu wenig Kontrast hat.</p>
      </div>
      <div class="feld hell">
        <p class="mono nebentext">Heute</p>
        <div class="heute-zeile">
          <p class="alt-wortmarke" aria-label="webgipfel, heutige Wortmarke"><span>web</span>gipfel<span>.</span></p>
          <div class="heute-bilder"><img src="/favicon.svg" width="180" height="180" alt="Heutiges Favicon in 180 Pixel"><img src="/favicon.svg" width="32" height="32" alt=""><img src="/favicon.svg" width="16" height="16" alt=""></div>
        </div>
      </div>
      <div class="wort-felder">${GRUENDE.map(g => `
        <div class="feld ${g.klasse}">
          <p class="mono nebentext">Neu auf ${g.name}</p>
          <div class="probe">${bild(`wortmarke-${g.fassung}.svg`, wortBreite(72), 72, `Neue Wortmarke auf ${g.name}`, 'wort-gross')}</div>
          <dl class="reihe"><div><dt class="mono nebentext">Kopfzeile</dt><dd>${bild(`wortmarke-${g.fassung}.svg`, wortBreite(21), 21, '', 'kopfgroesse')}</dd></div></dl>
        </div>`).join('')}
      </div>
    </div>
  </section>
${ENTWUERFE.map(entwurf).join('\n')}

  <section class="entwurf abschnitt-klein" id="vergleich" aria-labelledby="titel-vergleich">
    <div class="breite">
      <div class="entwurf-kopf">
        <h2 id="titel-vergleich">Vergleich</h2>
        <p class="vorspann">So klein steht das Zeichen im Browser. A und B sitzen auf einer Kachel, die in hellen Leisten dunkel und in dunklen Leisten hell ist. C steht frei. Darunter die drei Logos in gleicher Höhe.</p>
      </div>
      <div class="vergleich">${leiste('weiss', 'hell', 'Helle Browser-Leiste, 16 px')}${leiste('schwarz', 'dunkel', 'Dunkle Browser-Leiste, 16 px')}
      </div>
      <div class="alle">${ENTWUERFE.map(e => `
        <div><p class="mono nebentext">Entwurf ${e.k.toUpperCase()}</p>${bild(`${e.k}-logo-hell.svg`, logoBreite(e.k, 34), 34, `Entwurf ${e.k.toUpperCase()}, Zeichen mit Wortmarke`)}</div>`).join('')}
      </div>
    </div>
  </section>
</main>
</body>
</html>
`;
fs.writeFileSync(path.join(hier, '..', 'index.html'), html);
console.log('index.html geschrieben.');
