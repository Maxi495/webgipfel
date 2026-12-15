#!/usr/bin/env node
// webgipfel: Aufnahmen einer Seite mit Chrome ohne Fenster (gesteuert über DevTools), ohne fremde Pakete.
// Voraussetzung: lokale Vorschau läuft, z. B. „node .scratch/dev.mjs 8772“ im Ordner website.
//
//   node werkzeug/aufnahme.mjs <adresse> [Angaben]
//     --breiten 390,1440   Fensterbreiten (Standard 390 und 1440; unter 600 gilt als Handy mit Touch)
//     --hoehe 900          Fensterhöhe (Standard: 844 am Handy, 900 sonst)
//     --dichte 1           Pixeldichte (Standard 1, hält die Bilder klein)
//     --ruhig              „Bewegung reduzieren“ einschalten
//     --ziel <ordner>      wohin die Bilder kommen (Standard: <tmp>/webgipfel-aufnahmen)
//     --schritte '<json>'  statt der ganzen Seite eigene Schritte, Liste aus
//                          { "js": "…", "taste": "Tab" | "Shift+Tab" | "Enter" | "Escape" | " ", "warte": 300,
//                            "maus": [x, y], "bild": "name", "voll": true }
//                          (maus = Maus dorthin bewegen, voll = ganze Seite in einem Bild)
//
// Ohne --schritte: wartet auf die Schriften, scrollt einmal durch die Seite (löst das Hereingleiten aus)
// und nimmt dann die ganze Seitenlänge als Folge von Bildern auf (<breite>-01.png, <breite>-02.png …).
// Am Ende stehen Konsolenfehler, fehlgeschlagene Abrufe und Abrufe von fremden Servern in der Ausgabe.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const wert = (name, standard) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : standard; };
const adresse = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.match(/^--(breiten|hoehe|dichte|ziel|schritte)$/));
if (!adresse) { console.error('Fehler: Adresse fehlt. Beispiel: node werkzeug/aufnahme.mjs http://localhost:8772/stilprobe/geruest'); process.exit(1); }
const breiten = wert('--breiten', '390,1440').split(',').map(Number);
if (breiten.some(b => !(b > 100))) { console.error('Fehler: --breiten braucht Zahlen, z. B. 390,1440'); process.exit(1); }
const dichte = +wert('--dichte', '1');
const ruhig = args.includes('--ruhig');
const ziel = wert('--ziel', join(tmpdir(), 'webgipfel-aufnahmen'));
let schritte = null;
try { schritte = args.includes('--schritte') ? JSON.parse(wert('--schritte')) : null; }
catch (e) { console.error('Fehler: --schritte ist kein gültiges JSON: ' + e.message); process.exit(1); }
mkdirSync(ziel, { recursive: true });

const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) { console.error('Fehler: Google Chrome nicht gefunden unter ' + chrome); process.exit(1); }
const port = 9200 + Math.floor(Math.random() * 600);
const profil = join(tmpdir(), 'wg-aufnahme-' + port);
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profil}`, '--no-first-run', '--no-default-browser-check',
  '--hide-scrollbars', '--mute-audio', '--disable-extensions', '--disable-background-networking', 'about:blank'], { stdio: 'ignore' });
const stop = () => { try { proc.kill(); } catch {} setTimeout(() => { try { rmSync(profil, { recursive: true, force: true }); } catch {} }, 300); };
process.on('exit', stop);
const sleep = ms => new Promise(r => setTimeout(r, ms));

let seite;
for (let i = 0; i < 80 && !seite; i++) {
  await sleep(150);
  try { seite = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {}
}
if (!seite) { console.error('Fehler: Chrome antwortet nicht.'); process.exit(1); }
const ws = new WebSocket(seite.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const offen = new Map(); const meldungen = [];
const anfragen = new Map();
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id) { const p = offen.get(m.id); offen.delete(m.id); m.error ? p.nein(new Error(m.error.message)) : p.ja(m.result); return; }
  const p = m.params;
  if (m.method === 'Runtime.exceptionThrown') meldungen.push('Skriptfehler: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text).split('\n')[0]);
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning', 'assert'].includes(p.type)) meldungen.push(`Konsole (${p.type}): ` + p.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 300));
  if (m.method === 'Log.entryAdded' && p.entry.level === 'error') meldungen.push('Browser: ' + p.entry.text.slice(0, 300) + (p.entry.url ? ' ' + p.entry.url : ''));
  if (m.method === 'Network.requestWillBeSent') anfragen.set(p.requestId, p.request.url);
  if (m.method === 'Network.responseReceived' && p.response.status >= 400) meldungen.push(`Abruf ${p.response.status}: ${p.response.url}`);
  if (m.method === 'Network.loadingFailed' && !p.canceled) meldungen.push(`Abruf fehlgeschlagen (${p.errorText}): ${anfragen.get(p.requestId)}`);
});
const send = (method, params = {}) => new Promise((ja, nein) => { offen.set(++id, { ja, nein }); ws.send(JSON.stringify({ id, method, params })); });
const js = async ausdruck => {
  const r = await send('Runtime.evaluate', { expression: ausdruck, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const bild = async (name, voll) => {
  const p = { format: 'png' };
  if (voll) {
    const { cssContentSize: g } = await send('Page.getLayoutMetrics');
    p.captureBeyondViewport = true;
    p.clip = { x: 0, y: 0, width: g.width, height: Math.min(g.height, 16000), scale: 1 };
  }
  const datei = join(ziel, name + '.png');
  writeFileSync(datei, Buffer.from((await send('Page.captureScreenshot', p)).data, 'base64'));
  console.log('Bild: ' + datei);
};
const TASTEN = { Tab: 9, Enter: 13, Escape: 27, ' ': 32, ArrowDown: 40, ArrowUp: 38 };
const taste = async angabe => {
  const shift = angabe.startsWith('Shift+');
  const key = shift ? angabe.slice(6) : angabe;
  if (!(key in TASTEN)) throw new Error(`Taste „${angabe}“ kenne ich nicht. Möglich: ${Object.keys(TASTEN).join(', ')}, mit Shift+ davor`);
  const code = key === ' ' ? 'Space' : key;
  const text = key === 'Enter' ? '\r' : key === ' ' ? ' ' : undefined;
  const basis = { key, code, windowsVirtualKeyCode: TASTEN[key], nativeVirtualKeyCode: TASTEN[key], modifiers: shift ? 8 : 0 };
  await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', ...basis, ...(text ? { text, unmodifiedText: text } : {}) });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', ...basis });
};

await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable'); await send('Network.enable');
await send('Network.setCacheDisabled', { cacheDisabled: true });
if (ruhig) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
const herkunft = new URL(adresse).origin;

for (const breite of breiten) {
  const handy = breite < 600;
  const hoehe = +wert('--hoehe', handy ? 844 : 900);
  await send('Emulation.setDeviceMetricsOverride', { width: breite, height: hoehe, deviceScaleFactor: dichte, mobile: handy });
  await send('Emulation.setTouchEmulationEnabled', handy ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
  anfragen.clear();
  await send('Page.navigate', { url: adresse });
  for (let i = 0; i < 150; i++) { await sleep(100); if (await js('document.readyState === "complete"').catch(() => false)) break; }
  await js('document.fonts.ready.then(() => document.fonts.size)');
  await sleep(300);
  if (schritte) {
    for (const s of schritte) {
      if (s.taste) await taste(s.taste);
      if (s.maus) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: s.maus[0], y: s.maus[1] });
      if (s.js) console.log(`js → ${JSON.stringify(await js(s.js))}`);
      if (s.warte) await sleep(s.warte);
      if (s.bild) await bild(`${breite}-${s.bild}`, s.voll);
    }
  } else {
    // einmal durchscrollen, damit alles hereingleitet, dann von oben nach unten aufnehmen
    const gesamt = await js('document.documentElement.scrollHeight');
    for (let y = 0; y < gesamt; y += Math.round(hoehe * .6)) { await js(`scrollTo({ top: ${y}, behavior: 'instant' })`); await sleep(120); }
    await js(`scrollTo({ top: 0, behavior: 'instant' })`);
    await sleep(900);
    let n = 0;
    for (let y = 0; y < gesamt; y += hoehe) {
      await js(`scrollTo({ top: ${y}, behavior: 'instant' })`);
      await sleep(450);
      await bild(`${breite}-${String(++n).padStart(2, '0')}`);
    }
  }
  const fremd = [...new Set([...anfragen.values()].filter(u => /^https?:/.test(u) && new URL(u).origin !== herkunft))];
  for (const u of fremd) meldungen.push('Abruf von fremdem Server: ' + u);
}

console.log(meldungen.length ? '\nMeldungen:\n' + [...new Set(meldungen)].map(m => '  ' + m).join('\n') : '\nKeine Konsolenfehler, keine fehlgeschlagenen Abrufe, nichts von fremden Servern.');
ws.close(); stop();
setTimeout(() => process.exit(0), 400);
