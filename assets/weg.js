/* Leistungsseite „Landing Pages“ (landing-pages.html, en/landing-pages.html): Alles weg. Gestaltung in weg.css.
   1. Bühne: zählt beim Scrollen data-s von 0 bis 5 hoch und lässt jedes Teil an seiner Stelle (data-f) fallen, beim Hochscrollen kommt es zurück
   2. Pointe: Auch Logo und Menüknopf fallen, solange abwärts gescrollt wird
   3. Anlässe: Zeilen füllen sich */
(() => {
  const wurzel = document.documentElement;
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], grenze = x => Math.min(1, Math.max(0, x)), weich = t => { t = grenze(t); return t * t * (3 - 2 * t); };
  const bau = $('[data-weg]'), buehne = $('.lw-buehne', bau), kunde = $('.lw-kunde', bau), bild = $('img', kunde), zeilen = $$('.lw-schritte li', bau), kopf = $('.header'), anlaesse = $$('.lw-wann h3 span');
  const lade = () => $$('[data-srcset]', kunde).forEach(e => { e.srcset = e.dataset.srcset; e.removeAttribute('data-srcset'); });
  if (!wurzel.classList.contains('lw-bewegt')) return lade();

  /* Ein Teil löst sich an einer Ecke, schwingt und fällt */
  const teile = $$('.lw-teil', bau).map(e => ({ e, ab: +e.dataset.f, k: +e.dataset.k, weg: false }));
  const falle = (t, weg) => {
    if (t.weg === weg) return; t.weg = weg;
    t.lauf ||= t.e.animate([
      { transform: 'none', easing: 'cubic-bezier(.45, 0, .4, 1)' }, { transform: `rotate(${t.k * 1.5}deg)`, offset: .26, easing: 'cubic-bezier(.4, 0, .5, 1)' }, { transform: `rotate(${t.k * .8}deg)`, offset: .42, easing: 'cubic-bezier(.5, 0, .9, .55)' },
      { transform: `translateY(${innerHeight * 1.35}px) rotate(${t.k * 2.6}deg)` }], { duration: 1150, fill: 'both' });
    t.lauf.playbackRate = weg ? 1 : -1.7; t.lauf.play();
  };

  let s = 0, auf = 0, ist = -1, letzte = scrollY, runter = true, tastatur = false;
  const menue = () => { const weg = s > 2 && s < 5 && runter && !tastatur; if (s > 4 && wurzel.classList.contains('lw-menue-weg')) { wurzel.classList.add('lw-sprung'); setTimeout(() => wurzel.classList.remove('lw-sprung'), 80); } wurzel.classList.toggle('lw-oben', s < 4); wurzel.classList.toggle('lw-menue-weg', weg); };
  const stelle = () => {
    const y = scrollY; if (Math.abs(y - letzte) > 2) { runter = y > letzte; if (runter) tastatur = false; letzte = y; }
    const r = bau.getBoundingClientRect(), weg = grenze(-r.top / Math.max(1, r.height - innerHeight)) * 7, neu = weg < .55 ? 0 : weg < 1.75 ? 1 : weg < 3.1 ? 2 : weg < 3.95 ? 3 : weg < 5.15 ? 4 : 5;
    if (neu !== s) { s = neu; buehne.dataset.s = s; zeilen.forEach((z, i) => z.classList.toggle('an', i === s)); lade(); }
    teile.forEach(t => falle(t, weg > t.ab)); auf = weich((weg - 5.1) / 1.05); menue();
    anlaesse.forEach(e => { const k = e.getBoundingClientRect(); e.style.setProperty('--p', grenze((innerHeight * .86 - k.top) / (innerHeight * .4)).toFixed(3)); });
  };
  zeilen[0].classList.add('an');
  const setze = () => {
    if (ist === auf) return; const a = ist < 0 || Math.abs(auf - ist) < .002 ? auf : ist + (auf - ist) * .16; ist = a; const zu = 1 - a;
    kunde.style.clipPath = `inset(${(zu * 100).toFixed(2)}% ${(zu * 22).toFixed(2)}% 0 round ${(zu * 4).toFixed(2)}rem)`; bild.style.transform = `scale(${(1 + zu * .3).toFixed(4)})`; kunde.classList.toggle('da', a > .7); buehne.classList.toggle('voll', a > .98);
  };
  let da = false, rahmen = 0; const lauf = () => { setze(); rahmen = da && !document.hidden ? requestAnimationFrame(lauf) : 0; }, los = () => { if (!rahmen) rahmen = requestAnimationFrame(lauf); };
  new IntersectionObserver(([e]) => { da = e.isIntersecting; if (da) los(); }).observe(bau); document.addEventListener('visibilitychange', () => { if (da) los(); });
  addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', () => { teile.forEach(t => { if (!t.weg) { t.lauf?.cancel(); t.lauf = null; } }); stelle(); });
  addEventListener('keydown', e => { if (e.key === 'Tab') { tastatur = true; menue(); } }); kopf.addEventListener('focusin', () => { tastatur = true; menue(); });
  stelle(); setTimeout(lade, 1500);
})();
