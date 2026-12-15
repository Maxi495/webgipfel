// Schreibt alle Logo-Dateien nach stilprobe/logo/svg/.
// Aufruf im Ordner website:  node stilprobe/logo/werkzeug/erzeugen.mjs
// Formen und Maße stehen in formen.mjs. Diese Datei setzt sie nur zu SVG-Dateien zusammen.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FARBE, ENTWUERFE, wortmarke, OBERLAENGE, UNTERLAENGE } from './formen.mjs';

const hier = path.dirname(fileURLToPath(import.meta.url));
const ziel = path.join(hier, '..', 'svg');
fs.mkdirSync(ziel, { recursive: true });
for (const alt of fs.readdirSync(ziel)) if (alt.endsWith('.svg')) fs.rmSync(path.join(ziel, alt));   // nur die eigenen, erzeugten Dateien: sie werden gleich neu geschrieben

const z = n => String(Math.round(n * 100) / 100);

// Farben je Fassung. „hell“ steht auf Grau oder Hellweiß, „dunkel“ auf Dunkelblau.
const FARBEN = {
  hell: { form: FARBE.dunkelblau, punkt: FARBE.alpenblau },
  dunkel: { form: FARBE.hellweiss, punkt: FARBE.hellweiss },      // kein Alpenblau auf Dunkelblau
  // Favicon: für hellen Grund eine dunkle Kachel, für dunklen Grund eine helle
  faviconHell: { kachel: FARBE.dunkelblau, form: FARBE.hellweiss, punkt: FARBE.hellweiss },
  faviconDunkel: { kachel: FARBE.hellweiss, form: FARBE.dunkelblau, punkt: FARBE.alpenblau },
};

// Form in SVG-Text umwandeln; k, dx, dy verschieben und skalieren (x' = x · k + dx)
function zeichne(form, farben, { k = 1, dx = 0, dy = 0 } = {}) {
  const X = v => z(v * k + dx), Y = v => z(v * k + dy);
  if (form.art === 'kachel') return `<rect width="64" height="64" rx="13" fill="${farben.kachel}"/>`;
  if (form.art === 'kreis') return `<circle cx="${X(form.cx)}" cy="${Y(form.cy)}" r="${z(form.r * k)}" fill="${farben[form.rolle]}"/>`;
  const d = form.b.map(c => {
    if (c[0] === 'Z') return 'Z';
    if (c[0] === 'A') return `A${z(c[1] * k)} ${z(c[1] * k)} 0 ${c[2]} ${c[3]} ${X(c[4])} ${Y(c[5])}`;
    const zahlen = c.slice(1).map((v, i) => (i % 2 ? Y(v) : X(v)));
    return c[0] + zahlen.join(' ');
  }).join('');
  return `<path fill="${farben[form.rolle]}" d="${d}"/>`;
}
function datei(name, breite, hoehe, titel, inhalt) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${z(breite)} ${z(hoehe)}" role="img" aria-label="${titel}"><title>${titel}</title>${inhalt}</svg>\n`;
  fs.writeFileSync(path.join(ziel, name), svg);
  return name;
}

const liste = [];
const W = wortmarke();
const S = 0.1;                                   // Schrift-Einheiten auf handliche Zahlen bringen (100 je Geviert)
const hoeheWort = (OBERLAENGE + UNTERLAENGE) * S;

// Wortmarke allein
for (const fassung of ['hell', 'dunkel']) {
  const inhalt = W.formen.map(f => zeichne(f, FARBEN[fassung], { k: S, dx: -W.x0 * S, dy: OBERLAENGE * S })).join('');
  liste.push(datei(`wortmarke-${fassung}.svg`, (W.x1 - W.x0) * S, hoeheWort, 'webgipfel', inhalt));
}

const ABSTAND = 250;                             // Lücke zwischen Zeichen und Wortmarke, in Schrift-Einheiten
const masse = {};
for (const e of ENTWUERFE) {
  const g = e.zeichen.grenzen;
  for (const fassung of ['hell', 'dunkel']) {
    // Zeichen allein, Raster 64 × 64
    liste.push(datei(`${e.kennung}-zeichen-${fassung}.svg`, 64, 64, 'webgipfel', e.zeichen.formen.map(f => zeichne(f, FARBEN[fassung])).join('')));
    // Zeichen und Wortmarke: Das Zeichen steht auf der Grundlinie und reicht bis zur Oberlänge der Buchstaben
    const unten = e.unten || 0;                  // runde Zeichen hängen etwas unter die Grundlinie (optischer Ausgleich)
    const k = (OBERLAENGE + unten) / (g.grund - g.oben);
    const breiteZeichen = (g.x1 - g.x0) * k;
    const zeichen = e.zeichen.formen.map(f => zeichne(f, FARBEN[fassung], { k: k * S, dx: -g.x0 * k * S, dy: (OBERLAENGE + unten - g.grund * k) * S })).join('');
    const wort = W.formen.map(f => zeichne(f, FARBEN[fassung], { k: S, dx: (breiteZeichen + ABSTAND - W.x0) * S, dy: OBERLAENGE * S })).join('');
    const breite = (breiteZeichen + ABSTAND + W.x1 - W.x0) * S;
    liste.push(datei(`${e.kennung}-logo-${fassung}.svg`, breite, hoeheWort, 'webgipfel', zeichen + wort));
    masse[e.kennung] = { logoBreite: breite, logoHoehe: hoeheWort };
  }
  liste.push(datei(`${e.kennung}-favicon-hell.svg`, 64, 64, 'webgipfel', e.favicon.map(f => zeichne(f, e.ohneKachel ? FARBEN.hell : FARBEN.faviconHell)).join('')));
  liste.push(datei(`${e.kennung}-favicon-dunkel.svg`, 64, 64, 'webgipfel', e.favicon.map(f => zeichne(f, e.ohneKachel ? FARBEN.dunkel : FARBEN.faviconDunkel)).join('')));
}
masse.wortmarke = { breite: (W.x1 - W.x0) * S, hoehe: hoeheWort };
fs.writeFileSync(path.join(hier, 'masse.json'), JSON.stringify(masse, null, 2) + '\n');
console.log(liste.length + ' Dateien in svg/ geschrieben.');
