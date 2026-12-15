// Messung der drei Fassungen über die DevTools-Schnittstelle (Chrome ohne Fenster, leerer Zwischenspeicher je Lauf).
// Aufruf: node messen.mjs [läufe=3] [fassungen=css3d,three,webgl] [geraete=rechner,handy]
// Voraussetzung: server-br.mjs läuft auf Port 8774.
import { starte, sleep } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
const [LAEUFE = '3', FASS = 'css3d,three,webgl', GER = 'rechner,handy', RUHIG = '0'] = process.argv.slice(2);
const AUS = (process.env.ARBEIT || '/tmp/wg-3d-test') + '/messung';
mkdirSync(AUS, { recursive: true });

const BEOBACHTER = `
window.__m = { lcp: [], lt: [] };
try { new PerformanceObserver(l => l.getEntries().forEach(e => __m.lcp.push({ t: Math.round(e.startTime), groesse: e.size,
  el: e.element ? e.element.tagName.toLowerCase() + (e.element.className ? '.' + String(e.element.className).split(' ').join('.') : '') : '', url: e.url || '' })))
  .observe({ type: 'largest-contentful-paint', buffered: true }); } catch {}
try { new PerformanceObserver(l => l.getEntries().forEach(e => __m.lt.push({ s: Math.round(e.startTime), d: Math.round(e.duration) })))
  .observe({ type: 'longtask', buffered: true }); } catch {}`;

async function lauf(fassung, geraet, ruhig) {
  const handy = geraet === 'handy';
  const c = await starte({ breite: handy ? 390 : 1440, hoehe: handy ? 844 : 900, extra: ['--enable-gpu', '--use-angle=metal', '--disable-renderer-backgrounding'] });
  const netz = new Map(); const fehler = [];
  c.auf(m => {
    const p = m.params;
    if (m.method === 'Network.responseReceived') netz.set(p.requestId, { url: p.response.url, typ: p.type, roh: 0, uebertragen: 0, kodiert: p.response.headers['content-encoding'] || p.response.headers['Content-Encoding'] || '' });
    if (m.method === 'Network.dataReceived' && netz.has(p.requestId)) netz.get(p.requestId).roh += p.dataLength;
    if (m.method === 'Network.loadingFinished' && netz.has(p.requestId)) netz.get(p.requestId).uebertragen = p.encodedDataLength;
    if (m.method === 'Runtime.exceptionThrown') fehler.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && p.type === 'error') fehler.push(p.args.map(a => a.value ?? a.description).join(' '));
  });
  for (const d of ['Network', 'Page', 'Runtime', 'Performance']) await c.send(d + '.enable');
  await c.send('Network.setCacheDisabled', { cacheDisabled: false });
  await c.send('Emulation.setDeviceMetricsOverride', { width: handy ? 390 : 1440, height: handy ? 844 : 900, deviceScaleFactor: handy ? 3 : 2, mobile: handy });
  if (handy) {
    await c.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    // Langsames Mobilnetz: Lighthouse-Werte für Drosselung in den DevTools (562,5 ms, 1,47 Mbit/s runter, 675 kbit/s hoch)
    await c.send('Network.emulateNetworkConditions', { offline: false, latency: 562.5, downloadThroughput: 1474.56 * 1024 / 8, uploadThroughput: 675 * 1024 / 8 });
  }
  if (ruhig) await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await c.send('Page.addScriptToEvaluateOnNewDocument', { source: BEOBACHTER });

  const geladen = new Promise(r => c.auf(m => { if (m.method === 'Page.loadEventFired') r(); }));
  await c.send('Page.navigate', { url: `http://localhost:8774/stilprobe/3d-test/${fassung}.html` });
  await Promise.race([geladen, sleep(30000)]);
  // auf die lebende Szene warten (bei „Bewegung reduzieren“ gibt es keine)
  let live = null;
  for (let i = 0; i < 150 && !ruhig; i++) {
    live = await c.js(`(performance.getEntriesByName('szene-live')[0] || {}).startTime ?? null`);
    if (live != null) break;
    await sleep(100);
  }
  await sleep(1000);
  const lade = await c.js(`({ lcp: __m.lcp, lt: __m.lt, fcp: Math.round((performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime || 0),
    last: Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd), live: document.querySelector('[data-szene]').classList.contains('ist-live') })`);
  const anfragen = [...netz.values()].map(n => ({ ...n, url: n.url.replace('http://localhost:8774', '') }));

  // Feste Folge aus Zeigerbewegung und Scrollen, dabei Bilder zählen
  let bewegung = null;
  if (!ruhig) {
    const vorher = Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
    await c.js(`window.__f = []; (function z(t) { __f.push(t); if (!window.__stopp) requestAnimationFrame(z); })(performance.now()); 1`);
    const t0 = Date.now();
    if (!handy) {
      for (let i = 0; Date.now() - t0 < 6000; i++) {
        const t = (Date.now() - t0) / 1000;
        await c.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 720 + 600 * Math.sin(t * 1.7), y: 450 + 350 * Math.sin(t * 2.3) });
        if (i % 8 === 0) await c.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 1000, y: 500, deltaX: 0, deltaY: t < 3 ? 90 : -90 });
        await sleep(16);
      }
    } else {
      for (const [dy, dauer] of [[-450, 1500], [450, 1500], [-300, 1000], [300, 1000]])
        await c.send('Input.synthesizeScrollGesture', { x: 195, y: 600, yDistance: dy, speed: Math.round(Math.abs(dy) / dauer * 1000), gestureSourceType: 'touch', repeatCount: 1 });
    }
    const dauer = Date.now() - t0;
    const f = await c.js(`window.__stopp = true; __f`);
    const nachher = Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
    const abst = f.slice(1).map((t, i) => t - f[i]).sort((a, b) => a - b);
    const lang = await c.js(`__m.lt.filter(e => e.s > ${Math.round(live ?? 0) + 900}).length`);
    bewegung = {
      dauer, bilder: f.length, fps: +((f.length - 1) / ((f.at(-1) - f[0]) / 1000)).toFixed(1),
      p95: +abst[Math.floor(abst.length * .95)].toFixed(1), ueber20: +(abst.filter(a => a > 20).length / abst.length * 100).toFixed(1),
      cpuAnteil: +(((nachher.TaskDuration - vorher.TaskDuration) / (dauer / 1000)) * 100).toFixed(1),
      skript: +((nachher.ScriptDuration - vorher.ScriptDuration) * 1000).toFixed(0),
      stil: +(((nachher.RecalcStyleDuration - vorher.RecalcStyleDuration) + (nachher.LayoutDuration - vorher.LayoutDuration)) * 1000).toFixed(0),
      langeAufgaben: lang,
    };
  }
  const metr = Object.fromEntries((await c.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
  const gpu = await c.js(`(() => { const g = document.createElement('canvas').getContext('webgl2'); if (!g) return 'kein WebGL2';
    const i = g.getExtension('WEBGL_debug_renderer_info'); return i ? g.getParameter(i.UNMASKED_RENDERER_WEBGL) : g.getParameter(g.RENDERER); })()`);
  c.ende();
  const letzte = lade.lcp.at(-1) || {};
  const blockiert = lade.lt.filter(e => live == null || e.s < live + 1000);
  return {
    fassung, geraet, ruhig: !!ruhig, gpu, fehler,
    fcp: lade.fcp, lcp: letzte.t, lcpElement: letzte.el || letzte.url, lcpGroesse: letzte.groesse, last: lade.last,
    live: live == null ? null : Math.round(live), istLive: lade.live,
    langeAufgabenLaden: blockiert.length, blockiert: blockiert.reduce((s, e) => s + Math.max(0, e.d - 50), 0), laengste: Math.max(0, ...blockiert.map(e => e.d)),
    anfragen: anfragen.length, uebertragen: anfragen.reduce((s, a) => s + a.uebertragen, 0), roh: anfragen.reduce((s, a) => s + a.roh, 0),
    liste: anfragen.map(a => `${a.url} ${a.uebertragen}/${a.roh}${a.kodiert ? ' ' + a.kodiert : ''}`),
    heapMB: +(metr.JSHeapUsedSize / 1048576).toFixed(2), knoten: metr.Nodes, bewegung,
  };
}

const ergebnisse = [];
for (const geraet of GER.split(',')) for (const fassung of FASS.split(',')) for (let i = 0; i < +LAEUFE; i++) {
  const r = await lauf(fassung, geraet, RUHIG === '1');
  ergebnisse.push(r);
  console.log(JSON.stringify({ f: r.fassung, g: r.geraet, fcp: r.fcp, lcp: r.lcp, el: r.lcpElement, live: r.live, tbt: r.blockiert, kb: (r.uebertragen / 1024).toFixed(1), fps: r.bewegung?.fps, cpu: r.bewegung?.cpuAnteil, err: r.fehler.length }));
}
const name = `${AUS}/ergebnis-${GER.replace(/,/g, '-')}-${FASS.replace(/,/g, '-')}${RUHIG === '1' ? '-ruhig' : ''}.json`;
writeFileSync(name, JSON.stringify(ergebnisse, null, 1));
console.log('gespeichert', name);
process.exit(0);
