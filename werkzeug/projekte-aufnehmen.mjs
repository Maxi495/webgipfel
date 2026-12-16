#!/usr/bin/env node
// webgipfel: nimmt alle Projektbilder aus den lokalen Referenzseiten (referenzen/<name>/) neu auf.
// Chrome ohne Fenster über DevTools, ffmpeg für Bilder und Videos. Keine fremden Pakete, Node 22.
//
//   node werkzeug/projekte-aufnehmen.mjs --port 8783                 alles für alle fünf Projekte
//   node werkzeug/projekte-aufnehmen.mjs --port 8783 --nur schlotz,ladehof --teile showreel
//     --port <zahl>    Port der lokalen Vorschau (eigener Port). Läuft dort nichts, startet das Skript
//                      selbst „node .scratch/dev.mjs <port>“ und beendet ihn am Ende wieder.
//     --nur <namen>    nur diese Projekte (Standard: kontorhaus, schlotz, isarwave, ladehof, mat-elektrotechnik)
//     --teile <liste>  standbild, showreel, szene, handy (Standard: alle)
//     --probe          nichts in assets/ schreiben, nur in den Arbeitsordner (zum Ansehen)
//
// Ergebnis in assets/bild/projekte/ (vorhandene Dateien gleichen Namens werden ersetzt):
//   standbild  projekt-<name>-480|960|1440.avif|webp   Rechner 1440 × 960, oberer Bereich, 3 : 2
//   showreel   projekt-<name>.mp4                 960 × 640, 7 s, stumm, H.264, höchstens 500 KB (Ablauf je Projekt: DREHBUCH)
//   szene      szene-<name>-rechner-640|1120.webp (16 : 10) und szene-<name>-handy-240|360.webp (390 : 844)
//   handy      projekt-<name>-handy-390|780.avif|webp  Handy 390 × 844, Pixeldichte 2
// Vor jeder Aufnahme: Cookie-Hinweise und die Leiste „Gebaut von webgipfel“ ausgeblendet, Einblendungen abgewartet, die Seite einmal ganz
// durchgescrollt (damit keine Animation halb fertig im Bild steht). Das Showreel scrollt Bild für Bild.
// Zwischendateien: <tmp>/webgipfel-projekte (wird bei jedem Lauf neu angelegt, nicht gelöscht).
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, copyFileSync, statSync } from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const WURZEL = dirname(dirname(fileURLToPath(import.meta.url)));
const ZIEL = join(WURZEL, 'assets', 'bild', 'projekte');
const ARBEIT = join(tmpdir(), 'webgipfel-projekte');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG = [join(homedir(), '.local/bin/ffmpeg'), '/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg'].find(existsSync);
const ALLE = ['kontorhaus', 'schlotz', 'isarwave', 'ladehof', 'mat-elektrotechnik'];
const TEILE = ['standbild', 'showreel', 'szene', 'handy'];
const REEL = { sekunden: 7, bilder: 30, strecke: 2200, groesse: 500 * 1024 };
// Drehbuch des Showreels je Projekt: Stücke nacheinander, „halten“ zeigt die Stelle so viele Sekunden (Animationen laufen weiter),
// „von“/„bis“ scrollt ruhig (Pixel ab Seitenanfang, ohne die ausgeblendete Leiste). Zwischen zwei Stücken ist ein harter Schnitt.
// Ohne Eintrag: von 0 bis höchstens REEL.strecke. Ziel: In jeder Sekunde ist gestaltete Fläche zu sehen.
const DREHBUCH = {
  // Die Startseite ist ein festgehaltener Einstieg (GSAP-Pin), beim Scrollen darin ist fast nur Weiß zu sehen.
  // Deshalb kurz der Einstieg wie im Standbild, dann Karten und Produkt-Reiter. Endet vor der „Kundengeschichte“
  // (erfundenes Kundenzitat mit Logos erfundener Betriebe), damit das Video nichts zeigt, was wie Kundenarbeit wirkt.
  kontorhaus: [{ halten: 1.2, bei: 0 }, { von: 3150, bis: 4060 }],
  // Die Partikel-Bühne ist das stärkste Bild; danach nur bis zur ersten großen Aussage, nicht in die langen schwarzen Flächen.
  isarwave: [{ halten: 2.4, bei: 0 }, { von: 0, bis: 1250 }],
};

const args = process.argv.slice(2);
const wert = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const abbruch = text => { console.error('Fehler: ' + text); process.exit(1); };
for (let i = 0; i < args.length; i++) {
  if (['--port', '--nur', '--teile'].includes(args[i])) { i++; continue; }
  if (!['--probe', '--hilfe'].includes(args[i])) abbruch(`unbekannte Angabe „${args[i]}“. Möglich: --port, --nur, --teile, --probe, --hilfe`);
}
if (args.includes('--hilfe')) { console.log('Anleitung oben in werkzeug/projekte-aufnehmen.mjs und in werkzeug/LIESMICH.md.'); process.exit(0); }
const port = Number(wert('--port'));
if (!(port > 1000)) abbruch('Bitte den eigenen Port der Vorschau angeben, z. B. --port 8783');
const projekte = wert('--nur') ? wert('--nur').split(',') : ALLE;
for (const p of projekte) if (!ALLE.includes(p)) abbruch(`unbekanntes Projekt „${p}“. Bekannt: ${ALLE.join(', ')}`);
const teile = wert('--teile') ? wert('--teile').split(',') : TEILE;
for (const t of teile) if (!TEILE.includes(t)) abbruch(`unbekannter Teil „${t}“. Bekannt: ${TEILE.join(', ')}`);
const probe = args.includes('--probe');
if (!existsSync(CHROME)) abbruch('Google Chrome nicht gefunden unter ' + CHROME);
if (!FFMPEG) abbruch('ffmpeg nicht gefunden (erwartet unter ~/.local/bin/ffmpeg)');
const BASIS = `http://localhost:${port}`;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---- Vorschau: vorhandene nutzen, sonst selbst starten ---- */
async function antwortet() { try { return (await fetch(BASIS + '/referenzen/schlotz/')).ok; } catch { return false; } }
let server = null;
if (!(await antwortet())) {
  console.log(`Starte Vorschau auf Port ${port} …`);
  server = spawn(process.execPath, [join(WURZEL, '.scratch/dev.mjs'), String(port)], { cwd: WURZEL, stdio: 'ignore' });
  for (let i = 0; i < 50 && !(await antwortet()); i++) await sleep(200);
  if (!(await antwortet())) { server.kill(); abbruch(`Die Vorschau auf Port ${port} antwortet nicht.`); }
}

/* ---- Chrome über DevTools ---- */
async function starteChrome() {
  const dport = 9300 + Math.floor(Math.random() * 500);
  const profil = join(ARBEIT, 'chrome-' + dport);
  mkdirSync(profil, { recursive: true });
  const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${dport}`, `--user-data-dir=${profil}`, '--no-first-run',
    '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--disable-extensions', '--disable-background-networking',
    '--window-size=1440,960', 'about:blank'], { stdio: 'ignore' });
  let seite;
  for (let i = 0; i < 80 && !seite; i++) {
    await sleep(150);
    try { seite = (await (await fetch(`http://127.0.0.1:${dport}/json`)).json()).find(t => t.type === 'page'); } catch {}
  }
  if (!seite) { proc.kill(); throw new Error('Chrome antwortet nicht'); }
  const ws = new WebSocket(seite.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const warte = new Map();
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && warte.has(m.id)) { const p = warte.get(m.id); warte.delete(m.id); m.error ? p.nein(new Error(m.error.message)) : p.ja(m.result); }
  });
  const send = (method, params = {}) => new Promise((ja, nein) => { warte.set(++id, { ja, nein }); ws.send(JSON.stringify({ id, method, params })); });
  const js = async ausdruck => {
    const r = await send('Runtime.evaluate', { expression: ausdruck, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await send('Page.enable');
  // Cookie-Hinweise und die Leiste „Gebaut von webgipfel“ ausblenden, Scrollen ohne Nachlauf (gilt für jede geladene Seite)
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('style');
    s.textContent = 'html{scroll-behavior:auto!important}[class*="cookie" i]:not(html):not(body),[id*="cookie" i],[class*="consent" i]:not(html):not(body),[id*="consent" i],.wg-leiste{display:none!important}';
    document.head.append(s);
  });` });
  return { send, js, ende: () => { try { ws.close(); } catch {} try { proc.kill(); } catch {} } };
}

// Scrollt sofort, auch bei Seiten mit Lenis (SCHLOTZ)
const SCROLL = y => `(() => { const l = window.SCHLOTZ_LENIS || window.lenis; if (l && l.scrollTo) l.scrollTo(${y}, { immediate: true, force: true }); scrollTo(0, ${y}); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(scrollY)))); })()`;

async function lade(c, url) {
  await c.send('Page.navigate', { url });
  for (let i = 0; i < 100; i++) { await sleep(100); if (await c.js('document.readyState === "complete"').catch(() => false)) break; }
  await c.js('document.fonts ? document.fonts.ready.then(() => true) : true');
  await sleep(4500); // Intro und erste Einblendungen ablaufen lassen
  // Einmal ganz durchscrollen: löst alle Einblendungen aus
  const hoehe = await c.js('Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)');
  for (let y = 0; y < hoehe; y += 400) { await c.js(SCROLL(y)); await sleep(120); }
  await sleep(1200);
  await c.js(SCROLL(0));
  await sleep(1500);
  return hoehe;
}
async function bild(c, datei, format = 'png') {
  const r = await c.send('Page.captureScreenshot', { format, ...(format === 'jpeg' ? { quality: 92 } : {}) });
  writeFileSync(datei, Buffer.from(r.data, 'base64'));
}
function ff(...a) {
  const r = spawnSync(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...a], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('ffmpeg: ' + (r.stderr || '').trim());
}
// Bild in WebP und (optional) AVIF umwandeln; filter z. B. „crop=1440:960:0:0,scale=960:640“
function bilder(quelle, ziel, filter, avif = true) {
  ff('-i', quelle, '-vf', filter + ':flags=lanczos', '-c:v', 'libwebp', '-quality', '80', ziel + '.webp');
  if (avif) ff('-i', quelle, '-vf', filter + ':flags=lanczos,format=yuv420p', '-c:v', 'libaom-av1', '-still-picture', '1', '-crf', '32', '-cpu-used', '4', ziel + '.avif');
}

const ergebnis = [];
mkdirSync(ARBEIT, { recursive: true });
try {
  for (const name of projekte) {
    const ordner = join(ARBEIT, name);
    mkdirSync(join(ordner, 'reel'), { recursive: true });
    const url = `${BASIS}/referenzen/${name}/`;
    console.log(`\n${name}: ${url}`);

    /* Rechner: Szene (1440 × 900), Standbild und Showreel (1440 × 960) */
    if (teile.some(t => ['standbild', 'showreel', 'szene'].includes(t))) {
      const c = await starteChrome();
      try {
        await c.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
        const hoehe = await lade(c, url);
        if (teile.includes('szene')) {
          await bild(c, join(ordner, 'rechner-900.png'));
          for (const b of [640, 1120]) bilder(join(ordner, 'rechner-900.png'), join(ordner, `szene-${name}-rechner-${b}`), `scale=${b}:${b * 10 / 16}`, false);
          ergebnis.push(...[640, 1120].map(b => `szene-${name}-rechner-${b}.webp`));
        }
        await c.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 960, deviceScaleFactor: 1, mobile: false });
        await sleep(1200);
        await c.js(SCROLL(0)); await sleep(600);
        if (teile.includes('standbild')) {
          await bild(c, join(ordner, 'rechner-960.png'));
          for (const b of [480, 960, 1440]) bilder(join(ordner, 'rechner-960.png'), join(ordner, `projekt-${name}-${b}`), `scale=${b}:${b * 2 / 3}`);
          ergebnis.push(...[480, 960, 1440].flatMap(b => [`projekt-${name}-${b}.avif`, `projekt-${name}-${b}.webp`]));
        }
        if (teile.includes('showreel')) {
          // Bild für Bild nach Drehbuch: halten oder ruhig anfahren und abbremsen
          const unten = Math.max(0, hoehe - 960);
          const stuecke = (DREHBUCH[name] || [{ von: 0, bis: REEL.strecke }]).map(s => s.halten ? s : { ...s, von: Math.min(s.von, unten), bis: Math.min(s.bis, unten) });
          const gehalten = stuecke.reduce((a, s) => a + (s.halten || 0), 0);
          const weg = stuecke.reduce((a, s) => a + (s.halten ? 0 : Math.abs(s.bis - s.von)), 0) || 1;
          const n = REEL.sekunden * REEL.bilder;
          let i = 0, strecke = 0;
          for (const [k, s] of stuecke.entries()) {
            // Bilder dieses Stücks: gehaltene nach Sekunden, gescrollte nach Anteil am Weg (das letzte Stück füllt auf)
            const m = k === stuecke.length - 1 ? n - i
              : Math.round(s.halten ? s.halten * REEL.bilder : (n - gehalten * REEL.bilder) * Math.abs(s.bis - s.von) / weg);
            if (!s.halten) strecke += Math.abs(s.bis - s.von);
            for (let j = 0; j < m; j++, i++) {
              const t = m > 1 ? j / (m - 1) : 1, weich = .5 - .5 * Math.cos(Math.PI * t);
              await c.js(SCROLL(s.halten ? s.bei : Math.round(s.von + (s.bis - s.von) * weich)));
              await sleep(j === 0 ? 700 : 25); // nach einem Schnitt kurz warten, bis die Seite nachgezogen hat
              await bild(c, join(ordner, 'reel', `b${String(i).padStart(4, '0')}.jpg`), 'jpeg');
            }
          }
          // So stark wie nötig packen, damit das Video unter REEL.groesse bleibt
          const mp4 = join(ordner, `projekt-${name}.mp4`);
          // Bildqualität (crf) schrittweise senken, bis es passt; viel Bewegung im Bild (Isarwave: Partikel) braucht etwa crf 38
          let stufe = '';
          for (const crf of [26, 28, 30, 32, 34, 36, 38, 40]) {
            ff('-framerate', String(REEL.bilder), '-i', join(ordner, 'reel', 'b%04d.jpg'), '-vf', 'scale=960:640:flags=lanczos', '-c:v', 'libx264',
              '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-crf', String(crf), '-preset', 'slow', '-movflags', '+faststart', '-an', mp4);
            stufe = `crf ${crf}`;
            if (statSync(mp4).size <= REEL.groesse) break;
          }
          const kb = Math.round(statSync(mp4).size / 1024);
          console.log(`  Showreel ${kb} KB (${stufe}), ${strecke} px gescrollt${kb * 1024 > REEL.groesse ? '  ACHTUNG: über ' + REEL.groesse / 1024 + ' KB' : ''}`);
          ergebnis.push(`projekt-${name}.mp4`);
        }
      } finally { c.ende(); }
    }

    /* Handy: 390 × 844, Pixeldichte 2, Touch */
    if (teile.some(t => ['szene', 'handy'].includes(t))) {
      const c = await starteChrome();
      try {
        await c.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
        await c.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
        await lade(c, url);
        await bild(c, join(ordner, 'handy.png'));
        if (teile.includes('szene')) {
          for (const b of [240, 360]) bilder(join(ordner, 'handy.png'), join(ordner, `szene-${name}-handy-${b}`), `scale=${b}:${b * 13 / 6}`, false);
          ergebnis.push(...[240, 360].map(b => `szene-${name}-handy-${b}.webp`));
        }
        if (teile.includes('handy')) {
          for (const b of [390, 780]) bilder(join(ordner, 'handy.png'), join(ordner, `projekt-${name}-handy-${b}`), `scale=${b}:${Math.round(b * 844 / 390)}`);
          ergebnis.push(...[390, 780].flatMap(b => [`projekt-${name}-handy-${b}.avif`, `projekt-${name}-handy-${b}.webp`]));
        }
      } finally { c.ende(); }
    }
  }

  // Erst am Ende in assets/ kopieren, damit ein Abbruch keinen halben Stand hinterlässt
  if (!probe) for (const d of ergebnis) {
    const name = ALLE.find(n => d.includes(`-${n}`));
    copyFileSync(join(ARBEIT, name, d), join(ZIEL, d));
  }
  console.log(`\n${ergebnis.length} Dateien ${probe ? 'liegen zur Probe in ' + ARBEIT : 'geschrieben nach assets/bild/projekte/'}.`);
  console.log('Danach: Bilder ansehen (keine Porträts, kein Cookie-Fenster), node werkzeug/bauen.mjs, Bildquellen.md prüfen.');
} catch (e) {
  console.error('Fehler: ' + e.message);
  process.exitCode = 1;
} finally {
  if (server) server.kill();
  setTimeout(() => process.exit(), 300);
}
