// Kleine Hilfe: Chrome ohne Fenster starten und über DevTools steuern.
import { spawn } from 'node:child_process';
import { rmSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = ms => new Promise(r => setTimeout(r, ms));
export { sleep };

export async function starte({ breite = 1440, hoehe = 900, extra = [] } = {}) {
  const port = 9800 + Math.floor(Math.random() * 150);
  const profil = join((process.env.ARBEIT || '/tmp/wg-3d-test') + '/tmp', 'chrome-' + port);
  mkdirSync(profil, { recursive: true });
  const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profil}`, '--no-first-run',
    '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', '--disable-extensions', '--disable-background-networking',
    `--window-size=${breite},${hoehe}`, ...extra, 'about:blank'], { stdio: 'ignore' });
  let seite;
  for (let i = 0; i < 80 && !seite; i++) {
    await sleep(150);
    try { seite = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch {}
  }
  if (!seite) throw new Error('Chrome antwortet nicht');
  const ws = new WebSocket(seite.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r, { once: true }));
  let id = 0; const warte = new Map(); const hoerer = [];
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id) { const p = warte.get(m.id); warte.delete(m.id); m.error ? p.no(new Error(m.error.message)) : p.ok(m.result); }
    else hoerer.forEach(h => h(m));
  });
  const send = (method, params = {}) => new Promise((ok, no) => { warte.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params })); });
  const js = async ausdruck => {
    const r = await send('Runtime.evaluate', { expression: ausdruck, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const ende = () => { try { ws.close(); } catch {} try { proc.kill(); } catch {} setTimeout(() => { try { rmSync(profil, { recursive: true, force: true }); } catch {} }, 400); };
  return { send, js, ende, auf: h => hoerer.push(h), sleep };
}
