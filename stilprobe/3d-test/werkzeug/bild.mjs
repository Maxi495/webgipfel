// Aufnahme einer Fassung: node bild.mjs <url> <datei> <breite> <hoehe> [reduce] [wartezeit] [js]
import { starte, sleep } from './cdp.mjs';
import { writeFileSync } from 'node:fs';
const [url, datei, B = '1440', H = '900', ruhig = '0', warte = '2500', extra = ''] = process.argv.slice(2);
const c = await starte({ breite: +B, hoehe: +H, extra: ['--enable-gpu', '--use-angle=metal'] });
const meldungen = [];
c.auf(m => {
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) meldungen.push(m.params.type + ': ' + m.params.args.map(a => a.value ?? a.description).join(' '));
  if (m.method === 'Runtime.exceptionThrown') meldungen.push('Ausnahme: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') meldungen.push('Log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
await c.send('Page.enable'); await c.send('Runtime.enable'); await c.send('Log.enable');
const mobil = +B < 600;
await c.send('Emulation.setDeviceMetricsOverride', { width: +B, height: +H, deviceScaleFactor: mobil ? 2 : 1, mobile: mobil });
if (mobil) await c.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
if (ruhig === 'nojs') await c.send('Emulation.setScriptExecutionDisabled', { value: true });
if (ruhig === '1') await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await c.send('Page.navigate', { url });
await sleep(+warte);
if (extra) { await c.js(extra); await sleep(1200); }
const info = await c.js(`({ live: document.querySelector('[data-szene]').classList.contains('ist-live'), marks: performance.getEntriesByType('mark').map(m => m.name + '@' + Math.round(m.startTime)) })`);
writeFileSync(datei, Buffer.from((await c.send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
console.log(JSON.stringify(info), meldungen.length ? '\n' + meldungen.join('\n') : 'Konsole leer');
c.ende(); process.exit(0);
