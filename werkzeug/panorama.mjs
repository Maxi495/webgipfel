#!/usr/bin/env node
// webgipfel: zeichnet das München-Panorama für den Fuß (assets/bild/panorama-muenchen.svg).
// Flache Zeichnung in den Farben der Seite: Hellweiß in den festen Deckkraft-Stufen (7, 18, 50, 66 %) auf
// Dunkelblau, dazu Dunkelblau als Füllung. Keine Verläufe, keine Schatten, keine Beschriftungen.
// Der Himmel bleibt durchsichtig, das Bild liegt auf dem dunkelblauen Fuß.
// Gleiches Ergebnis bei jedem Lauf (fester Zufallswert).   Aufruf: node werkzeug/panorama.mjs
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ZIEL = join(dirname(dirname(fileURLToPath(import.meta.url))), 'assets/bild/panorama-muenchen.svg');
const B = 1600, H = 400;
const HW = '#FAFAF8', DB = '#1A2333';
let saat = 20261214;
const zufall = () => { saat |= 0; saat = saat + 0x6D2B79F5 | 0; let t = Math.imul(saat ^ saat >>> 15, 1 | saat); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const z = (a, b) => a + (b - a) * zufall();
const r = n => +n.toFixed(1);
const teile = [];
const linie = (deckkraft) => `fill="${DB}" stroke="${HW}" stroke-opacity="${deckkraft}" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linejoin="round"`;

/* ---- Berge: Grat aus Gipfeln mit feinen Zacken ---- */
function grat(gipfel, rau, schritt = 8) {
  const punkte = [];
  for (let x = -20; x <= B + 20; x += schritt) {
    let h = 0;
    for (const [mx, hoehe, breite] of gipfel) { const d = Math.abs(x - mx) / breite; if (d < 1) h = Math.max(h, hoehe * (1 - d) ** 1.2); }
    punkte.push([x, h + z(-rau, rau) * (h > 10 ? 1 : .3)]);
  }
  return punkte;
}
const alpen = grat([[60, 120, 260], [250, 150, 230], [470, 175, 260], [640, 140, 200], [820, 195, 280], [1010, 160, 220], [1180, 185, 260], [1370, 150, 240], [1560, 130, 230]], 7);
const fussLinie = 300;
const bergPfad = 'M-20 ' + H + ' ' + alpen.map(([x, h]) => `L${x} ${r(fussLinie - h)}`).join(' ') + ` L${B + 20} ${H}Z`;
const schnee = [];
for (let x = -20; x <= B + 20; x += 24) schnee.push([x, r(172 + z(-14, 14))]);
const oben = 'M-20 0 ' + schnee.map(([x, y]) => `L${x} ${y}`).join(' ') + ` L${B + 20} 0Z`;
const unten = `M-20 ${H} ` + schnee.map(([x, y]) => `L${x} ${y}`).join(' ') + ` L${B + 20} ${H}Z`;
teils();
function teils() {
  teile.push(`<defs><clipPath id="schnee"><path d="${oben}"/></clipPath><clipPath id="fels"><path d="${unten}"/></clipPath></defs>`);
  teile.push(`<g clip-path="url(#fels)"><path d="${bergPfad}" fill="${HW}" fill-opacity=".07"/></g>`);
  teile.push(`<g clip-path="url(#schnee)"><path d="${bergPfad}" fill="${HW}" fill-opacity=".18"/></g>`);
}
// Vorberge: dunkle Hügel mit feiner Kante
const vorberge = grat([[100, 42, 260], [380, 30, 240], [700, 46, 300], [1000, 34, 260], [1300, 44, 300], [1560, 30, 220]], 2, 10);
teile.push(`<path d="M-20 ${H} ${vorberge.map(([x, h]) => `L${x} ${r(300 - h)}`).join(' ')} L${B + 20} ${H}Z" ${linie('.18')}/>`);

/* ---- Stadt hinten: viele niedrige Häuser, nur feine Kanten ---- */
const fenster = [];
function haeuser(von, bis, hMin, hMax, deckkraft, dichte) {
  let x = von, pfad = '';
  while (x < bis) {
    const w = z(14, 38), top = r(H - z(hMin, hMax));
    const art = zufall();
    if (art < .25) pfad += `M${r(x)} ${H} V${top} L${r(x + w / 2)} ${r(top - w * .35)} L${r(x + w)} ${top} V${H}Z `;   // Giebel
    else pfad += `M${r(x)} ${H} V${top} H${r(x + w)} V${H}Z `;
    for (let fy = top + 6; fy < H - 4; fy += 7) for (let fx = x + 4; fx < x + w - 4; fx += 6) if (zufall() < dichte) fenster.push(`M${r(fx)} ${r(fy)}h1.6v1.6h-1.6z`);
    x += w + z(0, 3);
  }
  teile.push(`<path d="${pfad.trim()}" ${linie(deckkraft)}/>`);
}
haeuser(-10, B + 10, 36, 66, '.18', .05);

/* ---- Wahrzeichen (ohne Beschriftung) ---- */
const w = [];
// Olympiaturm mit Korb und Antenne
w.push(`M222 ${H} L225 160 L231 160 L234 ${H}Z`);
w.push('M212 160 Q211 146 216 142 L240 142 Q245 146 244 160Z');
w.push('M219 142 L221 128 L235 128 L237 142Z');
w.push('M227 128 L227.6 78 L228.4 78 L229 128Z');
// Zeltdach des Olympiastadions mit Masten
w.push(`M262 ${H} L262 338 Q292 322 318 336 Q348 318 378 334 Q404 320 428 338 L428 ${H}Z`);
w.push('M288 330 L290 300 L291 300 L292 330Z', 'M352 326 L355 292 L356 292 L357 326Z', 'M408 330 L410 304 L411 304 L412 330Z');
// Theatinerkirche: zwei Türme mit Hauben, Kuppel mit Laterne
w.push(`M612 ${H} V300 H700 V${H}Z`);
w.push('M612 300 V272 H630 V300Z', 'M682 300 V272 H700 V300Z');
w.push('M611 272 Q611 258 621 254 Q631 258 631 272Z', 'M681 272 Q681 258 691 254 Q701 258 701 272Z');
w.push('M626 300 Q626 262 656 258 Q686 262 686 300Z');
w.push('M650 258 V246 H662 V258Z', 'M651 246 Q656 236 661 246Z');
// Frauenkirche: Schiff mit hohem Dach, zwei Türme mit Hauben
w.push(`M836 ${H} V292 H978 V${H}Z`, 'M834 292 L850 244 H962 L980 292Z');
w.push(`M772 ${H} V206 H800 V${H}Z`, `M806 ${H} V206 H834 V${H}Z`);
w.push('M770 206 Q768 190 774 180 Q779 170 786 166 Q793 170 798 180 Q804 190 802 206Z');
w.push('M804 206 Q802 190 808 180 Q813 170 820 166 Q827 170 832 180 Q838 190 836 206Z');
w.push('M782 166 V156 H790 V166Z', 'M816 166 V156 H824 V166Z');
w.push('M785.4 156 L786 146 L786.6 156Z', 'M819.4 156 L820 146 L820.6 156Z');
// Neues Rathaus: Fassade mit Giebeln, Turm mit Spitze
w.push(`M990 ${H} V312 L1000 300 L1010 312 L1020 300 L1030 312 L1040 300 L1050 312 L1060 300 L1070 312 V${H}Z`);
w.push(`M1022 ${H} V222 H1040 V${H}Z`);
w.push('M1019 222 V214 H1043 V222Z', 'M1023 214 L1031 172 L1039 214Z');
// Alter Peter: Turm mit doppelter Haube
w.push(`M1092 ${H} V236 H1108 V${H}Z`);
w.push('M1090 236 Q1090 224 1100 220 Q1110 224 1110 236Z', 'M1096 220 V212 H1104 V220Z', 'M1094 212 Q1094 202 1100 198 Q1106 202 1106 212Z', 'M1099.4 198 L1100 188 L1100.6 198Z');
// Friedensengel: Säule auf Sockel, Figur mit Flügeln
w.push(`M1200 ${H} Q1240 334 1280 ${H}Z`);
w.push('M1230 348 V336 H1250 V348Z', 'M1236 336 L1237 236 H1243 L1244 336Z', 'M1233 236 V230 H1247 V230 V236Z');
w.push('M1240 230 L1236 214 L1240 206 L1244 214Z', 'M1238 216 L1228 208 L1238 222Z', 'M1242 216 L1252 208 L1242 222Z');
// Zwei schlanke Hochhäuser mit Verbindungsgängen
w.push(`M1404 ${H} V196 H1432 V${H}Z`, `M1446 ${H} V212 H1470 V${H}Z`);
w.push('M1432 260 H1446 V266 H1432Z', 'M1432 300 H1446 V306 H1432Z');
for (const d of w) teile.push(`<path d="${d}" ${linie('.5')}/>`);
// Lichter in Fassaden der Wahrzeichen und Hochhäuser: der Punkt als Motiv
for (let y = 204; y < H - 6; y += 10) for (const x of [1410, 1418, 1426]) if (zufall() < .35) fenster.push(`M${x} ${y}h1.6v1.6h-1.6z`);
for (let y = 220; y < H - 6; y += 10) for (const x of [1452, 1460]) if (zufall() < .35) fenster.push(`M${x} ${y}h1.6v1.6h-1.6z`);
for (let x = 996; x < 1066; x += 8) if (zufall() < .6) fenster.push(`M${x} 322h1.6v2.4h-1.6z`);
teile.push(`<path d="${fenster.join('')}" fill="${HW}" fill-opacity=".5"/>`);
// Turmuhr-Punkte und Laternen als einzelne helle Punkte
for (const [x, y] of [[786, 230], [820, 230], [1031, 240], [1100, 250], [228, 151]]) teile.push(`<circle cx="${x}" cy="${y}" r="1.8" fill="${HW}" fill-opacity=".66"/>`);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${B} ${H}" width="${B}" height="${H}" preserveAspectRatio="xMidYMax slice">\n${teile.join('\n')}\n</svg>\n`;
const alt = existsSync(ZIEL) ? readFileSync(ZIEL, 'utf8') : '';
if (alt === svg) console.log('Panorama unverändert.');
else { writeFileSync(ZIEL, svg); console.log(`geschrieben: assets/bild/panorama-muenchen.svg (${(svg.length / 1024).toFixed(1)} kB)`); }
