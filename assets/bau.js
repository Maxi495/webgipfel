/* Leistungsseite „Websites“ (webdesign.html, en/webdesign.html): Die leere Seite. Gestaltung in bau.css, T(de, en) aus site.js.
   1. Bühne: zählt beim Scrollen data-s von 0 bis 5 hoch, im letzten Schritt wird das Blatt zum Laptop und zum Handy
   2. Tempo: gemessene Ladezeit dieses Aufrufs, nie geschätzt oder geschönt
   3. Direkter Draht: die Leitung strafft sich */
(() => {
  const bewegt = document.documentElement.classList.contains('ws-bewegt'), $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const grenze = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = t => { t = grenze(t); return t * t * (3 - 2 * t); }, misch = (a, b, t) => a + (b - a) * t;

  /* ---- 1. Bühne ---- */
  const bau = $('[data-bau]'), buehne = $('.ws-buehne', bau), blatt = $('.ws-blatt', bau), titel = $('.ws-titel', bau), linie = $('.ws-linie path', bau);
  /* Der gezeigte Code ist echt: Regeln aus bau.css und eine Funktion aus dieser Datei */
  const zeigeCode = ziel => {
    let zeilen = [];
    try {
      const blattCss = [...document.styleSheets].find(s => /assets\/bau\.css/.test(s.href || ''));
      for (const wahl of ['.ws-titel', '.ws-farbe', '.ws-knopf', '.ws-inhalt']) { const r = [...blattCss.cssRules].find(r => r.selectorText === wahl); if (r) zeilen.push(wahl + ' {', ...r.style.cssText.split(/;\s*/).filter(Boolean).map(z => '  ' + z + ';'), '}', ''); }
    } catch (e) { zeilen = []; }
    zeilen.push(...('const stelle = ' + stelle).split('\n').map(z => z.replace(/^ {4}/, '')));
    ziel.replaceChildren(...zeilen.slice(0, 44).map((z, i) => {
      const s = document.createElement('span'), m = z.match(/^(\s+)([\w-]+)(: )(.*)$/); s.style.setProperty('--n', Math.min(i, 30));
      if (m) { const b = document.createElement('i'); b.textContent = m[2]; s.append(m[1], b, m[3], m[4]); } else if (/\{$|^\}/.test(z) && z.length < 40) { const b = document.createElement('b'); b.textContent = z; s.append(b); } else s.textContent = z || ' ';
      return s;
    }));
  };
  const geraet = q => {
    const W = buehne.clientWidth, H = buehne.clientHeight, schmal = W < 768 || W / H < .8;
    const voll = [W, H, W / 2, H / 2, 0], laptop = schmal ? [W * .9, W * .58, W / 2, H * .38, 14] : [Math.min(W * .56, H * 1.02), Math.min(W * .56, H * 1.02) * .63, W * .67, H * .5, 18];
    const hh = schmal ? Math.min(H * .56, W * 1.5) : H * .74, handy = [hh * .49, hh, schmal ? W / 2 : W * .7, schmal ? H * .42 : H * .5, 34];
    const [a, b, t] = q < .5 ? [voll, laptop, weich(q / .4)] : [laptop, handy, weich((q - .52) / .36)];
    return a.map((v, i) => misch(v, b[i], t));
  };
  const stelle = () => {
    const r = bau.getBoundingClientRect(), weg = grenze(-r.top / Math.max(1, r.height - innerHeight)) * 7;
    schritt(weg < .55 ? 0 : weg < 1.6 ? 1 : weg < 2.7 ? 2 : weg < 3.7 ? 3 : weg < 4.9 ? 4 : 5);
    zug = weich((weg - 3.75) / 1.05);
    form = grenze((weg - 4.9) / 1.75);
  };
  let s = 0, zug = 0, form = 0, zugIst = 0, formIst = -1, wechsel = 0;
  const lade = () => $$('[data-srcset]', blatt).forEach(e => { e.srcset = e.dataset.srcset; e.removeAttribute('data-srcset'); });
  if (!bewegt) { linie.style.strokeDashoffset = 0; lade(); }
  else {
    const buchstaben = []; $$(':scope > span', titel).forEach(z => { const t = z.firstChild.textContent; z.firstChild.replaceWith(...[...t].map(c => { const b = document.createElement('span'); b.className = 'ws-b serif'; b.textContent = c; buchstaben.push(b); return b; })); });
    const schrift = art => { const ich = ++wechsel; buchstaben.forEach((b, i) => setTimeout(() => { if (ich === wechsel) b.className = 'ws-b ' + art; }, 120 + i * 26)); };
    const zeilen = $$('.ws-schritte li', bau); zeilen[0].classList.add('an');
    var schritt = neu => {
      if (neu === s) return; const alt = s; s = neu; buehne.dataset.s = s; zeilen.forEach((z, i) => z.classList.toggle('an', i === s));
      const art = n => n < 2 ? 'serif' : n < 3 ? 'mono' : ''; if (art(alt) !== art(s)) schrift(art(s)); lade();
    };
    const setze = () => {
      zugIst += (zug - zugIst) * .14; linie.style.strokeDashoffset = (1 - zugIst).toFixed(4); linie.style.opacity = zugIst > .004 ? 1 : 0;
      const f = formIst < 0 ? form : formIst + (form - formIst) * .16; if (Math.abs(f - formIst) < .00005) return; formIst = f;
      const [w, h, x, y, rund] = geraet(f), rahmen = weich(f / .3), kante = misch(0, buehne.clientWidth < 768 ? 7 : 11, rahmen);
      blatt.style.cssText = f < .0005 ? '' : `width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;transform:translate(${(x - w / 2).toFixed(1)}px,${(y - h / 2).toFixed(1)}px);border-radius:${rund.toFixed(1)}px;box-shadow:0 0 0 ${kante.toFixed(1)}px #0f1b2e,0 ${(26 * rahmen).toFixed(0)}px ${(60 * rahmen).toFixed(0)}px rgba(20,50,100,${(.3 * rahmen).toFixed(2)})`;
      $('.ws-leiste', blatt).classList.toggle('an', f > .08);
    };
    zeigeCode($('.ws-code', bau)); let da = false, bild = 0;
    const lauf = () => { setze(); bild = da && !document.hidden ? requestAnimationFrame(lauf) : 0; }, los = () => { if (!bild) bild = requestAnimationFrame(lauf); };
    new IntersectionObserver(([e]) => { da = e.isIntersecting; if (da) los(); }).observe(bau); document.addEventListener('visibilitychange', () => { if (da) los(); });
    addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', () => { formIst = -1; stelle(); }); stelle(); setTimeout(lade, 1500);
  }

  /* ---- 2. Tempo ----
     Vom Aufruf bis zum ersten sichtbaren Inhalt (First Contentful Paint). Lag die Seite beim Laden im Hintergrund, stimmt die Messung nicht, dann bleibt der Satz ohne Zahl. */
  const tempo = $('[data-tempo]'), sichtbar = document.visibilityState === 'visible';
  const messung = () => { const p = performance.getEntriesByType?.('paint').find(e => e.name === 'first-contentful-paint'), n = performance.getEntriesByType?.('navigation')[0]; return sichtbar && p ? Math.max(0, p.startTime - (n?.activationStart || 0)) / 1000 : 0; };
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return; o.disconnect(); const sek = messung(); if (!sek) return;
    const zahl = v => v.toFixed(2).replace('.', T(',', '.')), kopf = $('h2', tempo), teil = (n, t) => { const e = document.createElement(n); e.textContent = t; return e; }, uhr = teil('strong', zahl(bewegt ? 0 : sek));
    kopf.replaceChildren(teil('span', kopf.dataset.vor), ' ', uhr, ' ', teil('span', kopf.dataset.nach)); $('p', tempo).hidden = false;
    if (!bewegt) return; kopf.setAttribute('aria-label', `${kopf.dataset.vor} ${zahl(sek)} ${kopf.dataset.nach}`); const t0 = performance.now() + 350;
    const lauf = () => { const v = grenze((performance.now() - t0) / 1000, 0, sek); uhr.textContent = zahl(v); if (v < sek) requestAnimationFrame(lauf); }; requestAnimationFrame(lauf);
  }, { rootMargin: '0px 0px -35% 0px' }).observe(tempo);

  /* ---- 3. Direkter Draht: erst verschlungen, dann gerade ---- */
  const svg = $('[data-draht]'), draht = $('path', svg);
  const spanne = () => {
    const r = svg.getBoundingClientRect(), t = bewegt ? weich((innerHeight * .98 - r.top - r.height / 2) / (innerHeight * .42)) : 1, w = r.width, h = r.height, lose = 1 - t; if (!w) return;
    let d = ''; for (let i = 0; i <= 90; i++) { const a = i / 90, mitte = Math.sin(a * Math.PI), x = a * w + Math.sin(a * Math.PI * 6) * w * .11 * lose * mitte, y = h * .52 + (Math.cos(a * Math.PI * 6) - 1) * h * .24 * lose * mitte + Math.sin(a * Math.PI) * h * .3 * lose; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    draht.setAttribute('d', d);
  };
  addEventListener('scroll', () => { const r = svg.getBoundingClientRect(); if (r.top < innerHeight * 1.2 && r.bottom > -100) spanne(); }, { passive: true }); addEventListener('resize', spanne); spanne();
})();
