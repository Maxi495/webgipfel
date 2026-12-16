// webgipfel: Tempo messen mit Lighthouse (Handy und Rechner, je mehrere Läufe, mittlerer Wert).
//
// Aufruf (im Ordner website):
//   node werkzeug/tempo.mjs /stilprobe/                  startet selbst einen Messserver (Brotli/gzip wie Vercel)
//   node werkzeug/tempo.mjs http://localhost:8777/seo    misst eine schon laufende Adresse
// Schalter:
//   --laeufe 3            Läufe je Profil (Standard 3)
//   --profile handy,rechner
//   --port 8777           Port des eigenen Messservers (Standard 8777, nur ohne fertige Adresse)
//   --ziel ordner         dort landen die Lighthouse-Berichte als JSON (Standard: Systemordner für Zwischendateien)
//   --nur-server          startet nur den Messserver und wartet (Beenden mit Ctrl+C)
//
// Lighthouse kommt über npx (Version 13). Liegt es schon im npx-Zwischenspeicher, wird es von dort benutzt.
// Grenzen der lokalen Messung: kein echtes Netz (Lighthouse rechnet Handy-Netz und langsamen Prozessor nur nach),
// kein CDN und kein HTTP/2 wie bei Vercel, schneller Rechner statt echtes Handy. Werte sind Richtwerte zum Vergleichen.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { readFileSync, statSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, extname, normalize, dirname, resolve } from 'node:path';
import { tmpdir, homedir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, gzipSync, constants } from 'node:zlib';

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const schalter = (name, vorgabe) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : vorgabe; };
const MIT_WERT = ['--laeufe', '--profile', '--port', '--ziel'];
const ziel = args.find((a, i) => !a.startsWith('--') && !MIT_WERT.includes(args[i - 1]));
const LAEUFE = Number(schalter('laeufe', 3));
const PROFILE = schalter('profile', 'handy,rechner').split(',');
const PORT = Number(schalter('port', 8777));
// Berichte je Port in einen eigenen Ordner, damit sich gleichzeitig messende Agenten nicht überschreiben
const AUSGABE = schalter('ziel', join(tmpdir(), 'wg-tempo-' + PORT));
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// 1. Messserver: liefert den Ordner website aus wie Vercel (Brotli oder gzip für Text, Adressen ohne .html, Ordner mit index.html)
const TYPEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.ico': 'image/x-icon' };
const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.txt', '.xml']);
const gepackt = new Map();
function server() {
  return new Promise(fertig => {
    const s = createServer((req, res) => {
      const pfad = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let datei = normalize(join(WURZEL, pfad));
      if (!datei.startsWith(WURZEL)) { res.writeHead(403).end(); return; }
      // Wie Vercel mit cleanUrls: /projekte liefert projekte.html, auch wenn es daneben den Ordner projekte/ (ohne index.html) gibt
      const ohneStrich = datei.replace(/[\\/]+$/, '');
      if (existsSync(datei) && statSync(datei).isDirectory()) datei = !existsSync(join(datei, 'index.html')) && existsSync(ohneStrich + '.html') ? ohneStrich + '.html' : join(datei, 'index.html');
      else if (!existsSync(datei) && existsSync(datei + '.html')) datei += '.html';
      if (!existsSync(datei)) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('fehlt'); return; }
      const ext = extname(datei);
      const kopf = { 'Content-Type': TYPEN[ext] || 'application/octet-stream', 'Cache-Control': 'public, max-age=0, must-revalidate' };
      let inhalt = readFileSync(datei);
      const annahme = req.headers['accept-encoding'] || '';
      const art = /\bbr\b/.test(annahme) ? 'br' : /\bgzip\b/.test(annahme) ? 'gzip' : '';
      if (TEXT.has(ext) && art) {
        const schluessel = art + datei + statSync(datei).mtimeMs;
        if (!gepackt.has(schluessel)) gepackt.set(schluessel, art === 'br'
          ? brotliCompressSync(inhalt, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }) : gzipSync(inhalt, { level: 9 }));
        inhalt = gepackt.get(schluessel); kopf['Content-Encoding'] = art; kopf['Vary'] = 'Accept-Encoding';
      }
      kopf['Content-Length'] = inhalt.length;
      res.writeHead(200, kopf); res.end(inhalt);
    });
    s.on('error', e => { console.error(`Messserver kann Port ${PORT} nicht öffnen (${e.code}). Läuft dort schon etwas?`); process.exit(1); });
    s.listen(PORT, '127.0.0.1', () => fertig(s));
  });
}

if (args.includes('--nur-server')) { await server(); console.log(`Messserver läuft auf http://localhost:${PORT}/ (Brotli/gzip, Adressen ohne .html)`); await new Promise(() => {}); }
if (!ziel) { console.error('Bitte eine Adresse angeben, z. B. node werkzeug/tempo.mjs /stilprobe/'); process.exit(1); }

let laufenderServer = null;
let adresse = ziel;
if (ziel.startsWith('/')) { laufenderServer = await server(); adresse = `http://localhost:${PORT}${ziel}`; }

// 2. Lighthouse finden: zuerst im npx-Zwischenspeicher, sonst über npx
function lighthouseBefehl() {
  const npx = join(homedir(), '.npm', '_npx');
  if (existsSync(npx)) for (const d of readdirSync(npx)) {
    const cli = join(npx, d, 'node_modules', 'lighthouse', 'cli', 'index.js');
    const pkg = join(npx, d, 'node_modules', 'lighthouse', 'package.json');
    if (existsSync(cli) && /^1[3-9]\./.test(JSON.parse(readFileSync(pkg, 'utf8')).version)) return ['node', [cli]];
  }
  return ['npx', ['--yes', 'lighthouse@13']];
}
const [befehl, vorne] = lighthouseBefehl();

function lauf(profil, nr) {
  mkdirSync(AUSGABE, { recursive: true });
  const datei = join(AUSGABE, `${profil}-${nr}.json`);
  const opt = [adresse, '--output=json', `--output-path=${datei}`, '--only-categories=performance', '--quiet',
    // Fremde Rechner gesperrt: alles außer localhost/127.0.0.1 geht an einen toten Proxy (Korrektur Phase 5)
    '--chrome-flags=--headless=new --no-first-run --no-default-browser-check --disable-extensions --proxy-server=127.0.0.1:9 --proxy-bypass-list=localhost;127.0.0.1'];
  if (profil === 'rechner') opt.push('--preset=desktop');
  return new Promise((ok, no) => {
    const p = spawn(befehl, [...vorne, ...opt], { stdio: ['ignore', 'ignore', 'pipe'], env: { ...process.env, CHROME_PATH: CHROME } });
    let fehler = ''; p.stderr.on('data', d => { fehler += d; });
    p.on('close', code => code === 0 ? ok(JSON.parse(readFileSync(datei, 'utf8'))) : no(new Error('Lighthouse-Fehler:\n' + fehler.slice(-800))));
  });
}

// 3. Werte aus einem Bericht ziehen
const knoten = (obj) => { // erstes Element (type: node) in den Details
  if (!obj || typeof obj !== 'object') return null;
  if (obj.type === 'node' && (obj.selector || obj.snippet)) return obj;
  for (const v of Object.values(obj)) { const k = knoten(v); if (k) return k; }
  return null;
};
const ARTEN = { Document: 'HTML', Stylesheet: 'CSS', Script: 'JavaScript', Font: 'Schrift', Image: 'Bild', Media: 'Video', Fetch: 'Abruf', XHR: 'Abruf', Other: 'Sonstiges' };
function werte(b) {
  const a = b.audits, n = id => a[id]?.numericValue;
  const anfragen = a['network-requests']?.details?.items || [];
  const jeArt = {};
  for (const r of anfragen) { const k = ARTEN[r.resourceType] || r.resourceType || 'Sonstiges'; jeArt[k] ??= { zahl: 0, bytes: 0 }; jeArt[k].zahl++; jeArt[k].bytes += r.transferSize || 0; }
  const lcpKnoten = knoten(a['lcp-breakdown-insight']?.details) || knoten(a['largest-contentful-paint-element']?.details);
  const blockierend = (a['render-blocking-insight']?.details?.items || []).map(i => i.url).filter(Boolean);
  const lange = (a['long-tasks']?.details?.items || []).map(i => `${Math.round(i.duration)} ms ${i.url?.replace(/^https?:\/\/[^/]+/, '') || ''}`);
  const ohneGroesse = (a['unsized-images']?.details?.items || []).map(i => i.url);
  const konsole = (a['errors-in-console']?.details?.items || []).map(i => i.description);
  return {
    lcp: n('largest-contentful-paint'), fcp: n('first-contentful-paint'), tbt: n('total-blocking-time'), cls: n('cumulative-layout-shift'), si: n('speed-index'),
    punkte: Math.round((b.categories.performance.score || 0) * 100),
    bytes: anfragen.reduce((s, r) => s + (r.transferSize || 0), 0), zahl: anfragen.length, jeArt,
    lcpElement: lcpKnoten ? `${lcpKnoten.nodeLabel || ''} [${lcpKnoten.selector || ''}]` : 'unbekannt',
    blockierend, lange, ohneGroesse, konsole,
    anfragen: anfragen.map(r => ({ url: r.url.replace(/^https?:\/\/[^/]+/, ''), art: ARTEN[r.resourceType] || r.resourceType, kb: (r.transferSize || 0) / 1024, start: r.networkRequestTime, ende: r.networkEndTime })),
  };
}
const mitte = z => { const s = [...z].filter(x => x != null).sort((x, y) => x - y); return s.length ? s[Math.floor((s.length - 1) / 2)] : null; };
const sek = ms => ms == null ? '-' : (ms / 1000).toFixed(2) + ' s';
const kb = b => (b / 1024).toFixed(1) + ' KB';

// 4. Eingebettetes CSS und HTML-Größe direkt messen (roh und gepackt)
async function htmlGroessen() {
  const html = await (await fetch(adresse, { headers: { 'accept-encoding': 'identity' } })).text();
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join('');
  const br = s => brotliCompressSync(Buffer.from(s)).length;
  return { html: Buffer.byteLength(html), htmlBr: br(html), css: Buffer.byteLength(css), cssBr: br(css), styles: (html.match(/<style/g) || []).length };
}

try {
  console.log(`Messe ${adresse}  (${LAEUFE} Läufe je Profil, Lighthouse über ${befehl === 'npx' ? 'npx' : 'npx-Zwischenspeicher'})\n`);
  const g = await htmlGroessen();
  console.log(`HTML ${kb(g.html)} roh, ${kb(g.htmlBr)} mit Brotli; davon eingebettetes CSS ${kb(g.css)} roh, ${kb(g.cssBr)} mit Brotli (${g.styles} <style>-Blöcke)\n`);
  for (const profil of PROFILE) {
    const runden = [];
    for (let i = 1; i <= LAEUFE; i++) { runden.push(werte(await lauf(profil, i))); process.stdout.write(`  ${profil} Lauf ${i}: LCP ${sek(runden.at(-1).lcp)}\n`); }
    const m = k => mitte(runden.map(r => r[k]));
    const mittel = runden.find(r => r.lcp === m('lcp')) || runden[0];
    const grenze = profil === 'handy' ? 1000 : 2000;
    console.log(`\n== ${profil === 'handy' ? 'Handy (Lighthouse-Standard: Moto G Power, langsames 4G, Prozessor 4-fach gedrosselt, nachgerechnet)' : 'Rechner (Lighthouse-Vorgabe desktop)'} – Mittelwert aus ${LAEUFE} Läufen`);
    console.log(`  LCP  ${sek(m('lcp'))}  ${m('lcp') < grenze ? 'unter' : 'ÜBER'} dem Ziel von ${grenze / 1000} s`);
    console.log(`  LCP-Element: ${mittel.lcpElement}`);
    console.log(`  FCP  ${sek(m('fcp'))}   TBT ${Math.round(m('tbt'))} ms   CLS ${m('cls')?.toFixed(3)}   Speed Index ${sek(m('si'))}   Punkte ${m('punkte')}`);
    console.log(`  Übertragen ${kb(m('bytes'))} in ${m('zahl')} Abrufen`);
    for (const [art, v] of Object.entries(mittel.jeArt).sort((x, y) => y[1].bytes - x[1].bytes)) console.log(`    ${art.padEnd(11)} ${String(v.zahl).padStart(3)} Abrufe  ${kb(v.bytes)}`);
    console.log(`  Blockiert die erste Anzeige: ${mittel.blockierend.length ? mittel.blockierend.join(', ') : 'nichts'}`);
    if (mittel.lange.length) console.log(`  Lange Aufgaben: ${mittel.lange.join(' · ')}`);
    if (mittel.ohneGroesse.length) console.log(`  Bilder ohne Größenangabe: ${mittel.ohneGroesse.join(', ')}`);
    if (mittel.konsole.length) console.log(`  Konsolenfehler: ${mittel.konsole.join(' · ')}`);
    console.log('  Abrufe (Lauf mit mittlerem LCP):');
    for (const r of mittel.anfragen) console.log(`    ${r.art.padEnd(11)} ${r.kb.toFixed(1).padStart(7)} KB  ${String(Math.round(r.start)).padStart(5)} bis ${String(Math.round(r.ende)).padStart(5)} ms  ${r.url}`);
    console.log('');
  }
  console.log(`Berichte (JSON): ${AUSGABE}`);
  console.log('Grenzen: lokales Netz, Handy-Werte von Lighthouse nur nachgerechnet, kein CDN und kein HTTP/2 wie auf Vercel, schneller Rechner. Zum Vergleichen gut, nicht als Live-Wert.');
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { laufenderServer?.close(); }
