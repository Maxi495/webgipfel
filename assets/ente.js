/* Leistungsseite „3D“ (3d.html, en/3d.html): Ein Pixelspiel springt beim Scrollen auf und wird zu 3D. Gestaltung in ente.css.
   ente-spiel.js zeichnet das Spiel, ente-raum.js den 3D-Teil. Der wird erst nach der Seite geladen.
   Solange er fehlt oder wenn das Gerät kein 3D kann, blenden fertige Bilder ineinander. */
import { baueSpiel } from './ente-spiel.js?v=2';
const wurzel = document.documentElement, $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], grenze = x => Math.min(1, Math.max(0, x));
const bau = $('[data-ente]'), buehne = $('.et-buehne', bau), szenen = $$('.et-szene', bau), leinwand = $('.et-raum', bau), griff = $('.et-griff', bau), tippen = $('.et-tippen', bau), zeilen = $$('.et-zeile span');
const ladeBilder = () => $$('[data-srcset]', bau).forEach(e => { e.srcset = e.dataset.srcset; e.removeAttribute('data-srcset'); });
if (!wurzel.classList.contains('et-bewegt')) ladeBilder(); else los();

function los() {
  const LANG = 7, AB = [0, .34, 2, 3.1, 4.45, 5.65], START = .3, figur = new Image(); figur.src = new URL('./ente/ente-pixel.png', import.meta.url).href;
  let spiel = null, raum = null, ziel = 0, ist = 0, s = -1, da = false, rahmen = 0, letzte = 0, zeit = 0, drin = false;
  const setzeS = neu => { s = neu; buehne.dataset.s = s; szenen.forEach(z => { const n = +z.dataset.ab; z.classList.toggle('da', n <= s); z.classList.toggle('war', n < s && !(n === 0 && s === 0)); }); tippen.tabIndex = s ? -1 : 0; griff.tabIndex = s === 3 ? 0 : -1; if (s && !raum) ladeBilder(); };
  const stelle = () => { ziel = grenze(-bau.getBoundingClientRect().top / Math.max(1, bau.offsetHeight - innerHeight)) * LANG; const neu = AB.filter(a => ziel >= a).length - 1; if (neu !== s) setzeS(neu); zeilen.forEach(e => { const k = e.getBoundingClientRect(); e.style.setProperty('--p', grenze((innerHeight * .86 - k.top) / (innerHeight * .4)).toFixed(3)); }); };

  const lauf = t => {
    rahmen = da && !document.hidden ? requestAnimationFrame(lauf) : 0; const ms = t - letzte, dt = Math.min(.05, ms / 1000 || .016); letzte = t; zeit += dt;
    ist = Math.abs(ziel - ist) < .0005 ? ziel : ist + (ziel - ist) * (1 - Math.exp(-9 * dt));
    const imRaum = raum && ist > START; if (imRaum) { if (!drin) raum.neuesBild(); raum.zeige(ist, zeit, dt); if (drin) raum.messe(ms); }
    if (imRaum !== drin) { drin = imRaum; buehne.classList.toggle('im-raum', !!drin); }
    if (!drin && spiel && ziel <= AB[1]) { spiel.schritt(dt); spiel.zeichne(); }
  };
  const an = () => { if (!rahmen && da && !document.hidden) { letzte = performance.now(); rahmen = requestAnimationFrame(lauf); } };
  const neu = () => { spiel?.groesse(buehne.clientWidth, buehne.clientHeight); raum?.groesse(); stelle(); };

  figur.decode().then(() => { spiel = baueSpiel($('.et-pixel', bau), figur); neu(); buehne.classList.add('spielt'); an(); });
  const hole = async () => {
    try { const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) throw 0; g.getExtension('WEBGL_lose_context')?.loseContext(); await figur.decode(); const { baueRaum } = await import('./ente-raum.js?v=2'), schwach = (navigator.deviceMemory || 8) <= 3; /* iPhones melden immer nur wenige Kerne, deshalb zählt hier nur der Speicher */ while (!spiel) await new Promise(r => setTimeout(r, 50)); raum = await baueRaum(leinwand, spiel, figur, { schwach }); buehne.classList.add('bereit'); }
    catch (f) { if (f) console.warn('3D nicht geladen', f); raum = null; buehne.classList.add('ohne-raum'); ladeBilder(); }
  };
  document.readyState === 'complete' ? setTimeout(hole, 200) : addEventListener('load', () => setTimeout(hole, 200));
  leinwand.addEventListener('webglcontextlost', () => { raum = null; drin = false; buehne.classList.remove('bereit', 'im-raum'); buehne.classList.add('ohne-raum'); ladeBilder(); });

  /* Die Ente schaut dem Mauszeiger nach */
  addEventListener('pointermove', e => { if (raum && e.pointerType === 'mouse') Object.assign(raum.blick, { x: e.clientX / innerWidth * 2 - 1, y: 1 - e.clientY / innerHeight * 2, an: 1 }); }, { passive: true }); wurzel.addEventListener('pointerleave', () => raum && (raum.blick.an = 0));

  tippen.addEventListener('pointerdown', () => { tippen.dataset.zeiger = 1; spiel?.tipp(); }); tippen.addEventListener('click', e => { if (!e.detail) spiel?.tipp(); });

  /* Drehen: seitlich ziehen, senkrecht wischen scrollt weiter. Tastatur: Pfeile links und rechts */
  let px = 0, py = 0, pt = 0; const wert = () => griff.setAttribute('aria-valuenow', Math.round(((raum?.hand.dreh || 0) * 180 / Math.PI % 360 + 360) % 360));
  griff.addEventListener('pointerdown', e => { if (!raum || s !== 3) return; griff.setPointerCapture(e.pointerId); px = e.clientX; py = e.clientY; pt = e.timeStamp; raum.hand.zieht = true; raum.hand.v = 0; });
  griff.addEventListener('pointermove', e => { const h = raum?.hand; if (!h?.zieht) return; const dx = e.clientX - px, d = dx / Math.min(innerWidth, innerHeight) * 3.6; h.dreh += d; h.v = h.v * .6 + d / Math.max(.008, (e.timeStamp - pt) / 1000) * .4; if (e.pointerType === 'mouse') h.kipp = Math.max(-.5, Math.min(.6, h.kipp + (e.clientY - py) * .003)); px = e.clientX; py = e.clientY; pt = e.timeStamp; if (Math.abs(dx) > 1) buehne.classList.add('gedreht'); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) griff.addEventListener(n, () => { if (raum?.hand.zieht) { raum.hand.zieht = false; raum.hand.v = Math.max(-7, Math.min(7, raum.hand.v)); wert(); } });
  griff.addEventListener('keydown', e => { const r = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!r || !raum) return; e.preventDefault(); raum.hand.dreh += r * .12; raum.hand.v = r * 1.4; buehne.classList.add('gedreht'); wert(); });

  new IntersectionObserver(([e]) => { da = e.isIntersecting; an(); }).observe(bau); document.addEventListener('visibilitychange', an); addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', neu); new ResizeObserver(neu).observe(buehne); setzeS(0); stelle(); ist = ziel;
}
