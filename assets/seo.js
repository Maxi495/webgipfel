/* SEO-Seite: Suche tippen, Trefferliste, Rechner, SEO-Check. Gestaltung in seo.css, T(de, en) aus site.js. */
(() => {
  const bewegt = document.documentElement.classList.contains('se-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const grenze = v => Math.min(1, Math.max(0, v));

  /* ---- Beispiele: eine Wahl oben ändert Suche, Trefferliste und Beispielseite ---- */
  const beispiele = T({
    ort: ['webdesign münchen', 'Webdesign in München', 'Andere Agentur'],
    land: ['steuerberater für ärzte', 'Steuerberater für Ärzte', 'Andere Kanzlei'],
    shop: ['wanderschuhe damen', 'Wanderschuhe für Damen', 'Anderer Shop']
  }, {
    ort: ['web design munich', 'Web Design in Munich', 'Another agency'],
    land: ['tax advisor for doctors', 'Tax Advisor for Doctors', 'Another firm'],
    shop: ['women’s hiking shoes', 'Women’s Hiking Shoes', 'Another shop']
  });
  const feld = $('[data-tippen]'), suche = $('.se-suche'), platz1 = $('.se-platz--ich');
  let uhr;
  const zeige = (name, tippen) => {
    const [begriff, titel, andere] = beispiele[name];
    clearTimeout(uhr);
    $$('[data-beispiel]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.beispiel === name)));
    /* Beim Beispiel „Vor Ort“ steht webgipfel selbst oben, sonst die Website des Besuchers */
    const setzen = () => {
      $$('[data-begriff]').forEach(e => e.textContent = begriff);
      $$('[data-seitentitel]').forEach(e => e.textContent = titel);
      $$('[data-andere]').forEach(e => e.textContent = andere);
      platz1.toggleAttribute('data-marke', name === 'ort');
      $('[data-wer]').textContent = name === 'ort' ? 'webgipfel' : T('Ihre Website', 'Your website');
      $('[data-url]').textContent = name === 'ort' ? 'www.webgipfel.com' : T('www.ihre-website.de', 'www.your-website.com');
    };
    const fertig = () => { setzen(); void suche.offsetWidth; suche.classList.remove('tippt'); };
    if (!tippen) { feld.textContent = begriff; fertig(); return; }
    suche.classList.add('tippt'); feld.textContent = '';
    let i = 0;
    const weiter = () => { feld.textContent = begriff.slice(0, ++i); uhr = i < begriff.length ? setTimeout(weiter, 55 + (i * 37) % 60) : setTimeout(fertig, 260); };
    uhr = setTimeout(weiter, 250);
  };
  $$('[data-beispiel]').forEach(b => b.addEventListener('click', () => zeige(b.dataset.beispiel, bewegt)));
  if (bewegt) { suche.classList.add('tippt'); feld.textContent = ''; uhr = setTimeout(() => zeige('ort', true), 900); }

  /* ---- Trefferliste: der eigene Treffer steigt mit jedem Schritt, die anderen machen Platz ---- */
  const tafel = $('[data-liste]'), ich = $('.se-treffer--ich'), andere = $$('.se-treffer:not(.se-treffer--ich)'), schritte = $$('.se-schritt');
  const plaetze = [7, 7, 4, 1];
  const stelle = n => {
    if (tafel.dataset.stand === String(n)) return;
    tafel.dataset.stand = n;
    ich.style.setProperty('--platz', plaetze[n]);
    andere.forEach((t, i) => t.style.setProperty('--platz', i + (i >= plaetze[n] ? 1 : 0)));
    schritte.forEach((s, i) => s.classList.toggle('dran', i + 1 === n));
  };

  /* ---- Text, der beim Scrollen Wort für Wort dunkel wird ---- */
  const absatz = $('[data-woerter]'); let woerter = [];
  if (bewegt && absatz) {
    const teile = absatz.textContent.trim().split(/\s+/);
    absatz.replaceChildren(...teile.flatMap((t, i) => { const s = document.createElement('span'); s.className = 'wort'; s.textContent = t; return i ? [' ', s] : [s]; }));
    woerter = $$('.wort', absatz);
  }

  /* ---- Alles, was am Scrollen hängt ---- */
  const buehne = $('[data-buehne]'), rechner = $('[data-rechner]');
  const zeichnen = () => {
    const h = innerHeight;
    const b = buehne.getBoundingClientRect().top;
    buehne.style.setProperty('--s', grenze(b / (h * .55)).toFixed(3));
    rechner.style.setProperty('--r', grenze(rechner.getBoundingClientRect().top / h).toFixed(3));
    if (woerter.length) {
      const r = absatz.getBoundingClientRect(), p = grenze((h * .86 - r.top) / (r.height + h * .3)) * (woerter.length + 4);
      woerter.forEach((w, i) => w.style.setProperty('--w', grenze((p - i) / 4).toFixed(2)));
    }
    const breit = innerWidth >= 900, linie = breit ? h * .62 : tafel.getBoundingClientRect().bottom + (h - tafel.getBoundingClientRect().bottom) * .4;
    stelle(schritte.reduce((n, s, i) => s.getBoundingClientRect().top + (breit ? s.offsetHeight * .3 : 40) < linie ? i + 1 : n, 0));
  };
  if (bewegt) {
    let wartet = false;
    const an = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; zeichnen(); }); } };
    addEventListener('scroll', an, { passive: true }); addEventListener('resize', an); zeichnen();
  }

  /* Bilder wachsen herein, sobald ihr Platz ins Fenster kommt; Dauerbewegung nur, solange sichtbar */
  const rein = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); rein.unobserve(e.target); } }), { threshold: .22 });
  $$('[data-bild], .se-saeulen').forEach(b => rein.observe(b));
  const ruhe = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('se-ruht', !e.isIntersecting)));
  $$('.se-buehne, [data-bild]').forEach(b => ruhe.observe(b));

  /* ---- Ladezeit: links quält sich der Balken von 0 auf 100, rechts ist die Seite sofort da und der Film läuft.
     Startet von vorn, sobald das Bild zu sehen ist, und wiederholt sich, solange es zu sehen bleibt ---- */
  const tempo = $('[data-tempo]');
  if (bewegt && tempo) {
    const [alt, neu] = $$('.se-handy', tempo), film = $('[data-tempo-film]', tempo);
    const LANGSAM = [[0, 0], [.7, 11], [1.5, 13], [2.5, 37], [3.3, 41], [4.4, 66], [5.5, 71], [6.6, 95], [7.2, 100]], SCHNELL = [[0, 0], [.35, 100]];
    const START = 1.1, ENDE = 14.6;
    const stand = (kurve, t) => { const i = kurve.findIndex(k => k[0] > t); if (i < 0) return 100; if (!i) return 0; const [a, b] = [kurve[i - 1], kurve[i]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); };
    const lade = (handy, p) => { const z = Math.round(p); if (handy.dataset.p === String(z)) return; handy.dataset.p = z; $('[data-prozent]', handy).textContent = z + T(' %', '%'); handy.style.setProperty('--p', z / 100); };
    let lauf = 0, null_ = 0;
    const zurueck = () => { alt.classList.remove('da'); neu.classList.remove('da', 'film'); lade(alt, 0); lade(neu, 0); film.pause(); };
    const takt = jetzt => {
      const t = (jetzt - null_) / 1000 - START;
      lade(alt, stand(LANGSAM, t)); lade(neu, stand(SCHNELL, t));
      alt.classList.toggle('da', t > 7.45);
      neu.classList.toggle('da', t > .45);
      if (t > 1.9 && !neu.classList.contains('film') && film.paused && film.readyState > 2) { film.currentTime = 0; film.play().then(() => { if (lauf) neu.classList.add('film'); }).catch(() => {}); }
      if (t > ENDE - .8) { zurueck(); null_ = jetzt; }
      lauf = requestAnimationFrame(takt);
    };
    zurueck();
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { film.src = film.dataset.tempoFilm; film.preload = 'auto'; io.disconnect(); } }, { rootMargin: '900px' }).observe(tempo);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !lauf) { zurueck(); null_ = performance.now(); lauf = requestAnimationFrame(takt); }
      else if (!e.isIntersecting && lauf) { cancelAnimationFrame(lauf); lauf = 0; film.pause(); }
    }, { threshold: .3 }).observe(tempo);
  }

  /* ---- Rechner ---- */
  const r = { suchen: $('#r-suchen'), heute: $('#r-heute'), besser: $('#r-besser'), anfrage: $('#r-anfrage') };
  const zahl = n => n.toLocaleString(T('de-DE', 'en-GB'), { maximumFractionDigits: n < 10 ? 1 : 0 });
  const rechne = () => {
    Object.values(r).forEach(e => {
      e.style.setProperty('--voll', (e.value - e.min) / (e.max - e.min) * 100 + '%');
      const text = zahl(+e.value) + (e === r.suchen ? '' : T(' %', '%'));
      $('#' + e.id + '-wert').textContent = text; e.setAttribute('aria-valuetext', text);
    });
    const heute = r.suchen.value * r.heute.value * r.anfrage.value / 1e4, besser = r.suchen.value * r.besser.value * r.anfrage.value / 1e4;
    $('[data-heute]').textContent = zahl(heute); $('[data-besser]').textContent = zahl(besser);
    $('.se-saeule').style.setProperty('--h', heute / besser);
  };
  /* Die bessere Platzierung kann nie schlechter sein als heute: Die beiden Regler schieben einander mit */
  r.heute.addEventListener('input', () => { if (+r.besser.value < +r.heute.value) r.besser.value = r.heute.value; });
  r.besser.addEventListener('input', () => { if (+r.heute.value > +r.besser.value) r.heute.value = r.besser.value; });
  Object.values(r).forEach(e => e.addEventListener('input', rechne));
  rechne();

  /* ---- SEO-Check: Die Webadresse steht in der Nachricht, damit /api/kontakt unverändert bleibt ---- */
  const adresse = $('#cf-adresse'), nachricht = $('.se-form [name="nachricht"]');
  const schreibe = () => { nachricht.value = 'Kostenloser SEO-Check' + T('', ' (Anfrage über die englische Seite)') + '\nWebadresse: ' + adresse.value.trim(); };
  adresse.addEventListener('input', schreibe); adresse.addEventListener('change', schreibe); schreibe();
})();
