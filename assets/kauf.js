/* Leistungsseite „Onlineshops“ (onlineshops.html, en/onlineshops.html): Eine Tüte Kaffee wandert durch den ganzen Kauf. Gestaltung in kauf.css.
   1. Bühne: zählt beim Scrollen data-s von 0 bis 5 hoch und öffnet die passende Szene
   2. Knöpfe im Beispiel springen nur einen Schritt weiter, gekauft wird nichts
   3. Das „o“ in „Dong.“ wird zur Tasse
   4. Zeilen unter der Bühne füllen sich */
(() => {
  const wurzel = document.documentElement;
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], grenze = x => Math.min(1, Math.max(0, x)), weich = t => { t = grenze(t); return t * t * (3 - 2 * t); }, misch = (a, b, t) => a + (b - a) * t;
  const bau = $('[data-kauf]'), buehne = $('.kf-buehne', bau), szenen = $$('.kf-szene', bau), tasse = $('.kf-tasse', bau), foto = $('picture', tasse), bild = $('img', foto), o = $('.kf-tuer b', bau), knoepfe = $$('a.kf-knopf', bau), zeilen = $$('.kf-dazu h3 span');
  const lade = () => $$('[data-srcset]', bau).forEach(e => { e.srcset = e.dataset.srcset; e.removeAttribute('data-srcset'); });
  if (!wurzel.classList.contains('kf-bewegt')) return lade();

  const LANG = 7, AB = [0, .7, 2, 3.1, 4.2, 5.15], HALT = [0, 1.3, 2.5];
  const weite = () => Math.max(1, bau.offsetHeight - innerHeight);
  /* Lage ohne laufende Verschiebungen, gemessen in der Bühne */
  const lage = e => { let x = 0, y = 0; for (let k = e; k && k !== buehne; k = k.offsetParent) { x += k.offsetLeft; y += k.offsetTop; } return { x, y, b: e.offsetWidth, h: e.offsetHeight }; };
  let O = null;
  const messe = () => {
    const B = buehne.clientWidth, H = buehne.clientHeight, rahmen = e => { const l = lage(e); return `${l.y}px ${B - l.x - l.b}px ${H - l.y - l.h}px ${l.x}px`; };
    buehne.style.setProperty('--korb', rahmen($('.kf-wagen', bau))); buehne.style.setProperty('--knopf', rahmen($('.kf-korb .kf-knopf', bau)));
    const l = lage(o), g = parseFloat(getComputedStyle(o).fontSize); O = { x: l.x + l.b / 2, y: l.y + l.h - g * .43, r: g * .2, B, H };
  };

  let s = 0, auf = 0, ist = -1;
  const setzeS = neu => {
    buehne.classList.toggle('vor', neu > s); s = neu; buehne.dataset.s = s; if (s) lade();
    szenen.forEach((z, i) => { z.classList.toggle('da', i <= s); z.classList.toggle('war', i < s); }); knoepfe.forEach((k, i) => { k.tabIndex = i === s ? 0 : -1; });
  };
  const stelle = () => {
    const weg = grenze(-bau.getBoundingClientRect().top / weite()) * LANG, neu = AB.filter(a => weg >= a).length - 1;
    if (neu !== s) setzeS(neu); auf = grenze((weg - 5) / 1.15);
    zeilen.forEach(e => { const k = e.getBoundingClientRect(); e.style.setProperty('--p', grenze((innerHeight * .86 - k.top) / (innerHeight * .4)).toFixed(3)); });
  };
  knoepfe.forEach((k, i) => k.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: bau.getBoundingClientRect().top + scrollY + HALT[i + 1] / LANG * weite(), behavior: 'smooth' }); }));

  /* Erst wächst die Tasse aus dem „o“ heraus, dann öffnet sich der Rest des Fotos */
  const setze = () => {
    if (ist === auf) return; const a = ist < 0 || Math.abs(auf - ist) < .002 ? auf : ist + (auf - ist) * .16; ist = a;
    tasse.classList.toggle('auf', a > 0); tasse.classList.toggle('voll', a > .8); if (!a || !O) return;
    const { B, H } = O, hoch = bild.naturalHeight > bild.naturalWidth, M = hoch ? { x: .527, y: .53, r: .366, v: .55 } : { x: .536, y: .475, r: .203, v: 1.5 }, fb = Math.max(B, H * M.v), fh = fb / M.v;
    const mx = B / 2 + (M.x - .5) * fb, my = H / 2 + (M.y - .5) * fh, mr = M.r * fb, t = weich(a / .6), k = misch(O.r / mr, 1, t), x = misch(O.x, mx, t), y = misch(O.y, my, t);
    const voll = Math.hypot(Math.max(mx, B - mx), Math.max(my, H - my)) + 4, r = a < .6 ? mr * k * weich(a / .07) : misch(mr, voll, weich((a - .6) / .4));
    tasse.style.clipPath = a === 1 ? 'none' : `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`; foto.style.transformOrigin = `${mx}px ${my}px`; foto.style.transform = `translate(${(x - mx).toFixed(1)}px, ${(y - my).toFixed(1)}px) scale(${k.toFixed(4)})`;
  };
  let da = false, rahmen = 0; const lauf = () => { setze(); rahmen = da && !document.hidden ? requestAnimationFrame(lauf) : 0; }, los = () => { if (!rahmen) rahmen = requestAnimationFrame(lauf); };
  new IntersectionObserver(([e]) => { da = e.isIntersecting; if (da) los(); }).observe(bau); document.addEventListener('visibilitychange', () => { if (da) los(); });
  const neu = () => { messe(); ist = -1; stelle(); };
  addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', neu); bild.addEventListener('load', () => { ist = -1; }); document.fonts?.ready.then(neu);
  setzeS(0); neu(); setTimeout(lade, 1500);
})();
