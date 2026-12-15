// Formen der Logo-Entwürfe: Wortmarke und drei Zeichen als exakte Pfade.
// Alle Zeichen liegen auf einem Raster von 64 × 64 Einheiten. Die Wortmarke rechnet in Einheiten der Schrift (1000 je Geviert).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = path.dirname(fileURLToPath(import.meta.url));

export const FARBE = { grau: '#F4F3F0', hellweiss: '#FAFAF8', alpenblau: '#2F5B95', dunkelblau: '#1A2333' };

// ---------- kleine Geometrie-Helfer ----------
const norm = (x, y) => { const l = Math.hypot(x, y); return [x / l, y / l]; };
// Schnitt Gerade (Punkt p, Richtung u) mit Kreis (Mitte c, Radius R): größerer Wert von t (in Richtung u)
function geradeKreis(p, u, c, R) {
  const fx = p[0] - c[0], fy = p[1] - c[1];
  const b = 2 * (fx * u[0] + fy * u[1]), cc = fx * fx + fy * fy - R * R;
  const t = (-b + Math.sqrt(b * b - 4 * cc)) / 2;
  return [p[0] + u[0] * t, p[1] + u[1] * t];
}
// Schnitt zweier Geraden (Punkt, Richtung)
function geradeGerade(p, u, q, v) {
  const det = u[0] * v[1] - u[1] * v[0];
  const t = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / det;
  return [p[0] + u[0] * t, p[1] + u[1] * t];
}
// Bogen im Uhrzeigersinn von a nach b um c: braucht er mehr als einen Halbkreis?
function grosserBogen(a, b, c) {
  const w1 = Math.atan2(a[1] - c[1], a[0] - c[0]), w2 = Math.atan2(b[1] - c[1], b[0] - c[0]);
  const spanne = ((w2 - w1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  return spanne > Math.PI ? 1 : 0;
}

// Formen: { art: 'pfad', b: [[Befehl, Zahlen …], …], rolle } oder { art: 'kreis', cx, cy, r, rolle }
// Rollen: 'form' (Dunkelblau bzw. Hellweiß), 'punkt' (Alpenblau bzw. Hellweiß), 'kachel' (Grund eines Favicons)
const vieleck = (punkte, rolle = 'form') => ({ art: 'pfad', rolle, b: [...punkte.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]), ['Z']] });
const kreis = (cx, cy, r, rolle = 'punkt') => ({ art: 'kreis', cx, cy, r, rolle });
const quadrat = (mx, my, s) => [[mx - s / 2, my - s / 2], [mx + s / 2, my - s / 2], [mx + s / 2, my + s / 2], [mx - s / 2, my + s / 2]];

// ---------- A: Winkel und Punkt ----------
// Zwei Striche steigen zum Gipfel: links lang und flacher, rechts kurz und steil. Der rechte endet früh;
// darunter sitzt der Punkt auf der Grundlinie, so wie der Punkt hinter der Wortmarke.
function winkel({ x0, grund, oben, staerke, schnitt, punktR, ueberhang = 0.2 }) {
  const sL = 0.8, sR = 0.5;                               // waagrechter Weg je Einheit Höhe (links 51°, rechts 63°)
  const wL = staerke * Math.hypot(1, sL), wR = staerke * Math.hypot(1, sR);   // waagrechte Breite der Striche bei gleicher Strichstärke
  const ax = x0 + (grund - oben) * sL;                    // Spitze außen
  const innenY = oben + (wL + wR) / (sL + sR);            // Spitze innen
  const innenX = x0 + wL + (grund - innenY) * sL;
  const y = schnitt ?? innenY;                            // ohne Angabe: Schnitt in Höhe der inneren Spitze (vereinfachte Fassung)
  const rx = ax + (y - oben) * sR;                        // rechter Strich, außen am Schnitt
  const punkte = y - innenY > 0.5
    ? [[x0, grund], [ax, oben], [rx, y], [rx - wR, y], [innenX, innenY], [x0 + wL, grund]]
    : [[x0, grund], [ax, oben], [rx, y], [innenX, innenY], [x0 + wL, grund]];
  const px = y - innenY > 0.5 ? rx - wR / 2 : (rx + innenX) / 2;   // Punkt mittig unter dem Schnitt
  return {
    formen: [vieleck(punkte), kreis(px, grund - punktR + ueberhang, punktR)],   // runder Punkt hängt wie in der Wortmarke leicht unter die Grundlinie
    grenzen: { x0, x1: Math.max(rx, px + punktR), oben, grund },
  };
}

// ---------- B: Stufen ----------
// Quadrate steigen Stufe für Stufe nach rechts oben. Die letzte Stufe ist der Punkt.
function stufen({ mx, my, seite, schritt, anzahl, punktR }) {
  const b = [];
  for (let i = 0; i < anzahl; i++) {
    quadrat(mx + schritt * i, my - schritt * i, seite).forEach((p, j) => b.push([j ? 'L' : 'M', p[0], p[1]]));
    b.push(['Z']);
  }
  const px = mx + schritt * anzahl, py = my - schritt * anzahl;
  return {
    formen: [{ art: 'pfad', rolle: 'form', b }, kreis(px, py, punktR)],
    grenzen: { x0: mx - seite / 2, x1: px + punktR, oben: py - punktR, grund: my + seite / 2 },
  };
}

// ---------- C: Punkt mit Grat ----------
// Das Zeichen ist der Punkt selbst. Eine Gratlinie teilt ihn als Fuge von Rand zu Rand: links flach, rechts steil.
// Überarbeitet nach Prüfung R1: Gipfel weiter rechts und tiefer, rechte Flanke steiler (3 : 2 statt 1 : 1),
// damit das Zeichen als Berg und nicht als „nach oben“-Pfeil gelesen wird.
function grat({ mitte, R, gipfelX, gipfelY, fuge, rechts = [2, 3] }) {
  const c = [mitte, mitte];
  const ul = norm(-3, 2), ur = norm(...rechts);     // links 2 : 3 (flach), rechts 3 : 2 (steil)
  const hoch = u => (-u[0] < 0 ? [u[1], -u[0]] : [-u[1], u[0]]);   // die Normale, die nach oben zeigt
  const nl = hoch(ul), nr = hoch(ur);               // Normalen nach oben
  const g = fuge / 2, P = [gipfelX, gipfelY];
  const obenL = [P[0] + nl[0] * g, P[1] + nl[1] * g], obenR = [P[0] + nr[0] * g, P[1] + nr[1] * g];
  const untenL = [P[0] - nl[0] * g, P[1] - nl[1] * g], untenR = [P[0] - nr[0] * g, P[1] - nr[1] * g];
  const OA = geradeGerade(obenL, ul, obenR, ur), UA = geradeGerade(untenL, ul, untenR, ur);
  const OL = geradeKreis(OA, ul, c, R), OR = geradeKreis(OA, ur, c, R);
  const UL = geradeKreis(UA, ul, c, R), UR = geradeKreis(UA, ur, c, R);
  return {
    formen: [
      { art: 'pfad', rolle: 'punkt', b: [['M', ...OL], ['A', R, grosserBogen(OL, OR, c), 1, ...OR], ['L', ...OA], ['Z']] },
      { art: 'pfad', rolle: 'punkt', b: [['M', ...UL], ['L', ...UA], ['L', ...UR], ['A', R, grosserBogen(UR, UL, c), 1, ...UL], ['Z']] },
    ],
    grenzen: { x0: mitte - R, x1: mitte + R, oben: mitte - R, grund: mitte + R },
  };
}

const kachel = { art: 'kachel' };   // abgerundetes Quadrat 64 × 64, Ecke 13

// ---------- die drei Entwürfe ----------
// favicon: vereinfachte, kräftigere Fassung für 16 und 32 Pixel
export const ENTWUERFE = [
  {
    kennung: 'a', name: 'Winkel und Punkt',
    zeichen: winkel({ x0: 10.5, grund: 52, oben: 13, staerke: 8.3, schnitt: 36.5, punktR: 5 }),
    favicon: [kachel, ...winkel({ x0: 11.5, grund: 51, oben: 13, staerke: 11, punktR: 6.5 }).formen],
  },
  {
    kennung: 'b', name: 'Stufen',
    zeichen: stufen({ mx: 12.5, my: 51.5, seite: 11, schritt: 13, anzahl: 3, punktR: 6.5 }),
    favicon: [kachel, ...stufen({ mx: 15, my: 49, seite: 10, schritt: 11.5, anzahl: 3, punktR: 6.25 }).formen],
  },
  {
    kennung: 'c', name: 'Punkt mit Grat', ohneKachel: true, unten: 8,   // der Punkt selbst ist das Favicon
    zeichen: grat({ mitte: 32, R: 28, gipfelX: 44, gipfelY: 22, fuge: 5 }),
    favicon: grat({ mitte: 32, R: 31, gipfelX: 44.5, gipfelY: 21, fuge: 7.5 }).formen,
  },
];

// ---------- Wortmarke ----------
// Buchstaben aus Host Grotesk ExtraBold (800), mit glyphen.swift in Pfade umgewandelt.
// Eigene Eingriffe: Laufweite enger, i-Punkt und Schlusspunkt als Kreise (die Schrift hat eckige Punkte).
const LAUFWEITE = -8;        // je Buchstabe, in Tausendstel Geviert
const I_PUNKT = { r: 73, mitteY: -644 };
const SCHLUSSPUNKT = { r: 92, abstand: 54, ueberhang: 4 };   // Durchmesser 184, sitzt 4 unter der Grundlinie
export const OBERLAENGE = 720, UNTERLAENGE = 232;

function lesePfad(d) {
  const b = [];
  for (const m of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) b.push([m[1], ...m[2].trim().split(/[\s,]+/).filter(Boolean).map(Number)]);
  return b;
}
export function wortmarke() {
  const daten = JSON.parse(fs.readFileSync(path.join(hier, 'glyphen-800.json'), 'utf8'));
  const buchstaben = daten.glyphen.filter(g => g.z !== '.');
  const b = [];
  let rechts = 0;
  buchstaben.forEach((g, i) => {
    const dx = g.x + i * LAUFWEITE;
    let teile = [], lauf = null;
    for (const c of lesePfad(g.d)) { if (c[0] === 'M') { lauf = []; teile.push(lauf); } lauf.push(c); }
    if (g.z === 'i') {                       // eckigen i-Punkt durch einen Kreis ersetzen
      const ys = t => Math.min(...t.filter(c => c.length > 1).map(c => c[c.length - 1]));
      teile.sort((p, q) => ys(q) - ys(p));   // Stamm zuerst, Punkt zuletzt
      const punkt = teile.pop();
      const xs = punkt.filter(c => c.length > 1).map(c => c[c.length - 2]);
      const mx = (Math.min(...xs) + Math.max(...xs)) / 2, { r, mitteY } = I_PUNKT;
      teile.push([['M', mx - r, mitteY], ['A', r, 1, 0, mx + r, mitteY], ['A', r, 1, 0, mx - r, mitteY], ['Z']]);
    }
    for (const t of teile) for (const c of t) {
      if (c[0] === 'Z') b.push(['Z']);
      else if (c[0] === 'A') b.push(['A', c[1], c[2], c[3], c[4] + dx, c[5]]);
      else b.push([c[0], ...c.slice(1).map((v, k) => (k % 2 ? v : v + dx))]);
      const x = c.length > 2 && c[0] !== 'A' ? c[c.length - 2] + dx : c[0] === 'A' ? c[4] + dx : -Infinity;
      if (x > rechts) rechts = x;
    }
  });
  const { r, abstand, ueberhang } = SCHLUSSPUNKT;
  const punkt = kreis(rechts + abstand + r, -r + ueberhang, r);
  const links = 10;                           // linker Rand des w
  return { formen: [{ art: 'pfad', rolle: 'form', b }, punkt], x0: links, x1: punkt.cx + r };
}
