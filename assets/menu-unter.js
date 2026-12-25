/* Das offene Menü (Gestaltung: assets/menu.css). Auf- und zugeklappt wird es in assets/site.js
   bzw. assets/chat.js über die Klasse „menu-open“ am <body>. Diese Datei macht zweierlei:
   1. „Leistungen“ klappt per Klick darunter auf und wieder zu (ohne JavaScript bleibt es offen).
   2. Am Rechner liegen links zu jedem Punkt ein bis drei Bilder, die sich mit der Maus neigen. */
(() => {
  const skript = document.currentScript, menue = document.getElementById('mobile-menu');
  document.querySelectorAll('.menu-gruppe').forEach((gruppe) => {
    const knopf = gruppe.querySelector('.menu-gruppe__kopf');
    if (!knopf) return;
    gruppe.classList.add('ist-zu');
    knopf.addEventListener('click', () => {
      const auf = !gruppe.classList.toggle('ist-zu');
      knopf.setAttribute('aria-expanded', String(auf));
    });
  });
  if (!menue || !skript) return;
  let offen = false;

  /* Je Punkt: [Datei in assets/menue/, Breite, Höhe, links %, oben %, Breite %, Tiefe in px].
     Der Schlüssel ist der Dateiname der verlinkten Seite, bei „index.html#projekte“ das Wort
     hinter der Raute. Das erste Bild liegt hinten, das letzte vorn. */
  const en = document.documentElement.lang === 'en';
  const BILDER = {
    leistungen: [['web-1', 900, 600, 0, 8, 86, 0], ['drei-1', 760, 860, 58, 34, 42, 70], ['logo-3', 460, 460, 12, 58, 34, 120]],
    webdesign: [['web-1', 900, 600, 0, 14, 92, 0], ['web-3', 420, 860, 70, 26, 30, 70], ['web-2', 420, 860, 10, 34, 32, 130]],
    'landing-pages': [['landing-1', 900, 600, 0, 14, 94, 0], ['landing-2', 420, 860, 62, 26, 34, 100]],
    seo: [['seo-1', 900, 700, 0, 6, 94, 0], ['seo-2', 520, 640, 58, 46, 42, 100]],
    'ki-loesungen': [['ki-1', 900, 760, 0, 6, 92, 0], ['ki-2', 420, 860, 64, 30, 34, 110]],
    '3d': [['drei-1', 760, 860, 0, 0, 76, 0], ['drei-2', 460, 510, 54, 44, 46, 100]],
    werbeanzeigen: [['anzeigen-1', 760, 860, 14, 0, 74, 0], ['anzeigen-3', 460, 460, 0, 54, 40, 80], ['anzeigen-2', 420, 700, 66, 34, 34, 130]],
    onlineshops: [['shop-1', 720, 900, 0, 0, 72, 0], ['shop-2', 480, 600, 56, 38, 44, 90]],
    logo: [['logo-1', 860, 860, 8, 0, 80, 0], ['logo-2', 480, 480, 60, 52, 40, 80], ['logo-3', 460, 460, 0, 62, 34, 130]],
    betreuung: [['pflege-1', 900, 680, 0, 8, 90, 0], ['pflege-3', 520, 400, 4, 62, 44, 80], ['pflege-2', 480, 600, 62, 38, 38, 120]],
    inhalte: [['inhalte-1', 900, 700, 0, 8, 94, 0], ['inhalte-2', 480, 480, 52, 50, 46, 100]],
    projekte: [['projekte-1', 900, 510, 0, 6, 92, 0], ['projekte-2', 640, 440, 0, 56, 58, 70], ['projekte-3', 420, 860, 64, 22, 34, 130]],
    about: [['wir-1', 900, 640, 0, 4, 94, 0], ['wir-3', 460, 580, 16, 46, 38, 80], ['wir-2', 460, 580, 60, 38, 40, 120]],
    faq: [[en ? 'faq-en-1' : 'faq-1', 900, 760, 0, 8, 100, 0]],
    assistent: [['assistent-1', 900, 640, 0, 12, 96, 0], ['assistent-2', 400, 820, 62, 24, 34, 110]],
    kontakt: [['kontakt-1', 800, 940, 7, 0, 85, 0]],
    'ihr-projekt': [[en ? 'projekt-en-1' : 'projekt-1', 900, 760, 0, 8, 100, 0]],
  };
  const name = (pfad) => (pfad.includes('#') ? pfad.split('#').pop() : pfad.split('/').pop().replace(/\.html$/, ''));
  const breit = matchMedia('(min-width: 1024px)'), ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const ordner = new URL('menue/', skript.src).href, gruppen = {};
  let rahmen, buehne, dran;

  const baue = (key) => {
    if (gruppen[key]) return gruppen[key];
    const g = document.createElement('div'); g.className = 'menu-bild';
    BILDER[key].forEach(([datei, w, h, x, y, b, z], n) => {
      const i = new Image(w, h); i.alt = ''; i.decoding = 'async'; i.src = ordner + datei + '.webp';
      i.style.cssText = `--x:${x}%;--y:${y}%;--w:${b}%;--z:${z}px;--n:${n}`;
      g.append(i);
    });
    buehne.append(g); g.offsetWidth;   // einmal messen, damit der Übergang vom Anfangszustand läuft
    return (gruppen[key] = g);
  };
  const zeige = (key) => {
    if (!buehne || !BILDER[key] || key === dran) return;
    if (dran) gruppen[dran].classList.remove('dran');
    dran = key; baue(key).classList.add('dran');
  };
  const bereite = () => {
    if (rahmen || !breit.matches) return;
    rahmen = document.createElement('div'); rahmen.className = 'menu-bilder'; rahmen.setAttribute('aria-hidden', 'true');
    buehne = document.createElement('div'); buehne.className = 'menu-bilder__buehne';
    rahmen.append(buehne); menue.prepend(rahmen);
    const hier = name(location.pathname); zeige(BILDER[hier] ? hier : 'leistungen');   // zuerst: die Seite, auf der man ist
  };

  const punkte = menue.querySelectorAll('nav a, nav button.menu-gruppe__kopf');
  punkte.forEach((p) => {
    const key = p.matches('button') ? 'leistungen' : name(p.getAttribute('href'));
    if (p.matches('.mobile-menu__lang') || !BILDER[key]) return;
    p.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') zeige(key); });
    p.addEventListener('focus', () => zeige(key));
  });

  /* Vorbereitet wird erst, wenn jemand zum Menüknopf geht; die übrigen Bilder laden bei offenem Menü nach */
  const knopf = document.getElementById('burger');
  ['pointerenter', 'focus', 'click'].forEach((e) => knopf && knopf.addEventListener(e, bereite));
  let ziel = [0, 0], ist = [0, 0], laeuft = false;
  const neige = () => {
    if (!document.body.classList.contains('menu-open')) { laeuft = false; return; }
    ist = ist.map((v, i) => v + (ziel[i] - v) * .07);
    buehne.style.setProperty('--ry', ist[0].toFixed(2) + 'deg'); buehne.style.setProperty('--rx', ist[1].toFixed(2) + 'deg');
    if (Math.abs(ziel[0] - ist[0]) + Math.abs(ziel[1] - ist[1]) > .02) requestAnimationFrame(neige); else laeuft = false;
  };
  menue.addEventListener('pointermove', (e) => {
    if (!buehne || ruhig.matches || e.pointerType === 'touch') return;
    ziel = [(e.clientX / innerWidth - .5) * 34, (.5 - e.clientY / innerHeight) * 22];
    if (!laeuft) { laeuft = true; requestAnimationFrame(neige); }
  });
  new MutationObserver(() => {
    const jetzt = document.body.classList.contains('menu-open');
    if (jetzt === offen) return;
    offen = jetzt; document.body.classList.toggle('menu-schliesst', !jetzt);
    if (!jetzt) { setTimeout(() => document.body.classList.remove('menu-schliesst'), 650); return; }
    bereite();
    if (buehne) setTimeout(() => Object.keys(BILDER).forEach((k) => { if ([...punkte].some((p) => !p.matches('button') && name(p.getAttribute('href')) === k)) baue(k); }), 900);
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
})();
