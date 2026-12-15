// Nimmt den oberen Bereich der fünf Projektseiten auf (Rechner 1440x900, Handy 390x844), als PNG.
import { starte, sleep } from './cdp.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
const ZIEL = (process.env.ARBEIT || '/tmp/wg-3d-test') + '/roh';
mkdirSync(ZIEL, { recursive: true });
const PROJEKTE = (process.argv[2] || 'kontorhaus,schlotz,isarwave,ladehof,mat-elektrotechnik').split(',');
const ANSICHTEN = [['rechner', 1440, 900, false], ['handy', 390, 844, true]];

for (const [name, b, h, mobil] of ANSICHTEN) {
  const c = await starte({ breite: b, hoehe: h });
  await c.send('Page.enable');
  await c.send('Emulation.setDeviceMetricsOverride', { width: b, height: h, deviceScaleFactor: mobil ? 2 : 1, mobile: mobil });
  if (mobil) await c.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  for (const p of PROJEKTE) {
    await c.send('Page.navigate', { url: `http://localhost:8774/referenzen/${p}/` });
    for (let i = 0; i < 80; i++) { await sleep(100); if (await c.js('document.readyState === "complete"')) break; }
    await sleep(4500); // Einblend-Animationen ablaufen lassen
    // Sicherheitshalber: verbliebene Einblendungen sichtbar machen, Cookie-Hinweise ausblenden
    await c.js(`(() => {
      document.querySelectorAll('[class*="cookie" i],[id*="cookie" i],[class*="consent" i],[id*="consent" i]').forEach(e => e.style.display = 'none');
      window.scrollTo(0, 0);
    })()`);
    await sleep(600);
    const bild = await c.send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(`${ZIEL}/${p}-${name}.png`, Buffer.from(bild.data, 'base64'));
    console.log('ok', p, name);
  }
  c.ende();
}
process.exit(0);
