// Schreibt die Dateien der gewählten Marke nach assets/marke/ (diese Dateien benutzt die Website).
// Aufruf im Ordner website, nach erzeugen.mjs:  node stilprobe/logo/werkzeug/marke.mjs
// Anderen Entwurf wählen: unten ENTWURF ändern ('a', 'b' oder 'c'), dann erzeugen.mjs und diese Datei ausführen.
// PNG-Dateien zeichnet Chrome ohne Fenster (macOS: /Applications/Google Chrome.app), verkleinert wird mit sips.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { FARBE } from './formen.mjs';

const ENTWURF = 'c';   // vorläufige Wahl: C „Punkt mit Grat“ (Empfehlung der Prüfung R1). Endgültig entscheidet Maxi.

const hier = path.dirname(fileURLToPath(import.meta.url));
const svgOrdner = path.join(hier, '..', 'svg');
const ziel = path.join(hier, '..', '..', '..', 'assets', 'marke');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
fs.mkdirSync(ziel, { recursive: true });

const lies = name => fs.readFileSync(path.join(svgOrdner, name), 'utf8');
const inneres = svg => svg.replace(/^[\s\S]*?<\/title>/, '').replace(/<\/svg>\s*$/, '');
const schreibe = (name, inhalt) => { fs.writeFileSync(path.join(ziel, name), inhalt); console.log('geschrieben: assets/marke/' + name); };

// 1. SVG-Dateien unter festen Namen (die Seiten und Vorlagen verweisen nur auf diese Namen)
for (const fassung of ['hell', 'dunkel']) {
  schreibe(`logo-zeichen-${fassung}.svg`, lies(`${ENTWURF}-zeichen-${fassung}.svg`));
  schreibe(`logo-wortmarke-${fassung}.svg`, lies(`wortmarke-${fassung}.svg`));
  schreibe(`logo-${fassung}.svg`, lies(`${ENTWURF}-logo-${fassung}.svg`));   // Zeichen und Wortmarke: nur außerhalb der Website
}

// 2. favicon.svg: helle Browser-Leiste zeigt die helle Fassung, dunkle Leiste (prefers-color-scheme) die dunkle
const faviconHell = inneres(lies(`${ENTWURF}-favicon-hell.svg`));
const faviconDunkel = inneres(lies(`${ENTWURF}-favicon-dunkel.svg`));
schreibe('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>webgipfel</title><style>.d{display:none}@media (prefers-color-scheme:dark){.h{display:none}.d{display:inline}}</style><g class="h">${faviconHell}</g><g class="d">${faviconDunkel}</g></svg>\n`);

// 3. PNG: Chrome zeichnet groß, sips verkleinert auf die Zielgröße
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wg-marke-'));
function png(name, groesse, svgInhalt, { grund = null, anteil = 1 } = {}) {
  const gross = 1024;
  const html = path.join(tmp, name + '.html');
  const bild = path.join(tmp, name + '-gross.png');
  const flaeche = Math.round(gross * anteil);
  fs.writeFileSync(html, `<!doctype html><html><body style="margin:0;width:${gross}px;height:${gross}px;display:grid;place-items:center;background:${grund || 'transparent'}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${flaeche}" height="${flaeche}">${svgInhalt}</svg></body></html>`);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${gross},${gross}`,
    '--default-background-color=00000000', `--screenshot=${bild}`, 'file://' + html], { stdio: 'ignore' });
  execFileSync('sips', ['-z', String(groesse), String(groesse), bild, '--out', path.join(ziel, name)], { stdio: 'ignore' });
  console.log('geschrieben: assets/marke/' + name);
}
const zeichenDunkel = inneres(lies(`${ENTWURF}-zeichen-dunkel.svg`));
const zeichenHell = inneres(lies(`${ENTWURF}-zeichen-hell.svg`));
png('favicon-32.png', 32, faviconHell);                                                    // durchsichtig, helle Browser-Leiste
png('apple-touch-icon.png', 180, zeichenDunkel, { grund: FARBE.dunkelblau, anteil: .62 });   // ohne Durchsicht, ohne runde Ecken (iOS rundet selbst)
png('profilbild-dunkel.png', 800, zeichenDunkel, { grund: FARBE.dunkelblau, anteil: .6 });   // Standard: Zeichen mit Rand, auch im runden Ausschnitt ganz zu sehen
png('profilbild-hell.png', 800, zeichenHell, { grund: FARBE.hellweiss, anteil: .6 });
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Fertig: Entwurf ${ENTWURF.toUpperCase()} liegt in assets/marke/.`);
