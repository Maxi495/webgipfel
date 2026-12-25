/* Werbeanzeigen-Seite: Umschalter, Suche, Auktion, Beispiele, Rechner. Gestaltung in klick.css, T(de, en) aus site.js. */
(() => {
  const bewegt = document.documentElement.classList.contains('se-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const seite = $('.kl'), buehne = $('[data-buehne]'), feld = $('[data-tippen]'), mosaik = $('[data-mosaik]');

  /* ---- Mosaik hinter der Suche: quadratische Felder, Farben fest verteilt ---- */
  const FARBEN = { a: 'var(--kl-apricot)', o: 'var(--kl-orange)', g: 'var(--kl-gelb)', p: 'var(--kl-pfirsich)', h: 'var(--kl-gelb-hell)' };
  const MUSTER = 'o..p.g..' + '.g....h.' + 'p..a...o' + '..h...p.' + 'a..g..a.' + '...p.o.g' + 'g.a...h.' + '.p...g.a';
  let breite = 0;
  const legen = () => {
    const w = buehne.clientWidth, h = buehne.clientHeight, sp = w > 560 ? 8 : 6;
    if (w === breite) return;
    breite = w;
    const seitenlaenge = w / sp, zeilen = Math.ceil(h / seitenlaenge);
    buehne.style.setProperty('--feld', seitenlaenge + 'px'); buehne.style.setProperty('--sp', sp); buehne.style.setProperty('--zeilen', Math.floor(h / seitenlaenge));
    mosaik.replaceChildren(...Array.from({ length: sp * zeilen }, (_, i) => {
      const x = i % sp, y = Math.floor(i / sp), f = FARBEN[MUSTER[(y % 8) * 8 + x]], e = document.createElement('i');
      if (f) e.style.setProperty('--f', f); else e.className = 'leer';
      e.style.setProperty('--v', Math.round(Math.hypot(x - sp / 2 + .5, y - zeilen / 2 + .5) * 75) + 'ms');
      return e;
    }));
  };
  legen(); addEventListener('resize', legen);

  /* ---- Suche: tippen, drei Treffer erscheinen, dann springt die Anzeige darüber ---- */
  const BEGRIFF = { ort: T('badsanierung münchen', 'new bathroom munich'), shop: T('festes shampoo', 'solid shampoo') };
  let uhr;
  const suche = (art, vorlauf) => {
    clearTimeout(uhr);
    const wort = BEGRIFF[art];
    if (!bewegt) { feld.textContent = wort; return; }
    buehne.classList.add('tippt', 'ohne'); buehne.classList.remove('blitz'); feld.textContent = '';
    let i = 0;
    const springen = () => { buehne.classList.remove('ohne'); uhr = setTimeout(() => buehne.classList.add('blitz'), 180); };
    const treffer = () => { buehne.classList.remove('tippt'); uhr = setTimeout(springen, 950); };
    const weiter = () => { feld.textContent = wort.slice(0, ++i); uhr = setTimeout(i < wort.length ? weiter : treffer, i < wort.length ? 38 + (i * 37) % 45 : 220); };
    uhr = setTimeout(weiter, vorlauf);
  };

  /* ---- Rechner ---- */
  const zahl = (n, st = n < 10 && n % 1 ? 1 : 0) => n.toLocaleString(T('de-DE', 'en-GB'), { minimumFractionDigits: st, maximumFractionDigits: st });
  const euro = (n, st) => T(zahl(n, st) + ' €', '€' + zahl(n, st)), prozent = n => zahl(n) + T(' %', '%');
  const cent = n => euro(n, n % 1 ? 2 : 0);
  const r = id => +$('#k-' + id).value;
  const EINHEIT = { budget: euro, klick: cent, anfrage: prozent, kunde: prozent, 's-budget': euro, 's-klick': cent, 's-kauf': prozent, 's-wert': euro };
  const flaeche = $('[data-felder]'), stift = flaeche.getContext('2d'), farbe = n => getComputedStyle(seite).getPropertyValue(n).trim();
  const TON = [farbe('--kl-pfirsich'), farbe('--kl-tief'), farbe('--ds-ink')];
  let ziel = [300, 12, 3], jetzt = [0, 0, 0], bild = 0, sichtbar = !bewegt, gerechnet = false;
  /* Jeder Besucher ist ein Kästchen, bei vielen Besuchern steht eines für mehrere. Angefangene Kästchen werden nur zum Teil gefüllt. */
  const malen = () => {
    const [n, m, e] = jetzt, px = flaeche.width, sp = Math.max(1, Math.ceil(Math.sqrt(ziel[0]))), k = px / sp, luecke = Math.max(1, k * .14);
    stift.clearRect(0, 0, px, px);
    [n, m, e].forEach((menge, t) => { stift.fillStyle = TON[t]; for (let i = 0; i < menge; i++) stift.fillRect(i % sp * k, Math.floor(i / sp) * k, (k - luecke) * Math.min(1, menge - i), k - luecke); });
  };
  const laufen = () => {
    let fertig = true;
    jetzt = jetzt.map((j, i) => { const d = ziel[i] - j; if (Math.abs(d) < .02) return ziel[i]; fertig = false; return j + d * .16; });
    malen(); bild = fertig ? 0 : requestAnimationFrame(laufen);
  };
  const zeigen = () => { if (!sichtbar) return; if (!bewegt) { jetzt = ziel; malen(); } else if (!bild) bild = requestAnimationFrame(laufen); };
  const rechne = () => {
    const shop = seite.dataset.fuer === 'shop', w = {};
    Object.entries(EINHEIT).forEach(([id, form]) => {
      const e = $('#k-' + id), text = form(+e.value);
      e.style.setProperty('--voll', (e.value - e.min) / (e.max - e.min) * 100 + '%'); e.setAttribute('aria-valuetext', text); $('#k-' + id + '-wert').textContent = text;
    });
    let ende;
    if (shop) { w.besucher = r('s-budget') / r('s-klick'); w.mitte = w.besucher * r('s-kauf') / 100; ende = w.mitte * r('s-wert'); }
    else { w.besucher = r('budget') / r('klick'); w.mitte = w.besucher * r('anfrage') / 100; ende = w.mitte * r('kunde') / 100; }
    const werte = { besucher: zahl(w.besucher), mitte: zahl(w.mitte), ende: shop ? euro(ende, 0) : zahl(ende), je: shop ? euro(ende / r('s-budget'), 2) : cent(Math.round(r('budget') / w.mitte)) };
    Object.entries(werte).forEach(([k, v]) => { $(`[data-w="${k}"]`).textContent = v; });
    const mal = Math.max(1, Math.ceil(w.besucher / 1000)); // höchstens 1.000 Kästchen
    ziel = [w.besucher / mal, w.mitte / mal, shop ? 0 : ende / mal];
    const mehr = mal > 1 ? T(`1 Kästchen = ${mal} Besucher`, `1 square = ${mal} visitors`) : T('1 Kästchen = 1 Besucher', '1 square = 1 visitor');
    $('[data-massstab]').textContent = mehr + (shop ? T('. Orange: hat bestellt.', '. Orange: ordered.') : T('. Orange: fragt an. Dunkel: wird Kunde.', '. Orange: enquires. Dark: becomes a customer.'));
    zeigen();
  };
  const groesse = () => { flaeche.width = flaeche.height = Math.min(1200, Math.round(flaeche.clientWidth * Math.min(2, devicePixelRatio || 1))) || 600; malen(); };
  $$('.kl-rechner input').forEach(e => e.addEventListener('input', () => { gerechnet = true; rechne(); }));
  addEventListener('resize', groesse);

  /* Wer gerechnet hat, findet seine Werte im Nachrichtenfeld des Kontaktformulars (site.js liest wg-frage) */
  $$('[data-anfrage]').forEach(a => a.addEventListener('click', () => {
    if (!gerechnet) return;
    const w = Object.fromEntries($$('[data-w]').map(e => [e.dataset.w, e.textContent])), t = i => $('#k-' + i + '-wert').textContent;
    const text = seite.dataset.fuer === 'shop'
      ? T(`Es geht um Werbeanzeigen für einen Onlineshop.\nMeine Beispielrechnung: ${t('s-budget')} Werbebudget im Monat, ${t('s-klick')} pro Klick, ${w.mitte} Bestellungen, ${w.ende} Umsatz.\n\n`, `This is about ads for an online shop.\nMy example calculation: ${t('s-budget')} ad budget per month, ${t('s-klick')} per click, ${w.mitte} orders, ${w.ende} revenue.\n\n`)
      : T(`Es geht um Werbeanzeigen für einen Betrieb vor Ort.\nMeine Beispielrechnung: ${t('budget')} Werbebudget im Monat, ${t('klick')} pro Klick, ${w.mitte} Anfragen, ${w.ende} neue Kunden.\n\n`, `This is about ads for a local business.\nMy example calculation: ${t('budget')} ad budget per month, ${t('klick')} per click, ${w.mitte} enquiries, ${w.ende} new customers.\n\n`);
    try { sessionStorage.setItem('wg-frage', text); } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ }
  }));

  /* ---- Umschalter: ein Klick ändert die ganze Seite, der geklickte Knopf bleibt an seiner Stelle ---- */
  const knoepfe = $$('[data-ziel]');
  knoepfe.forEach(k => k.addEventListener('click', () => {
    const art = k.dataset.ziel; if (seite.dataset.fuer === art) return;
    const vorher = k.getBoundingClientRect().top;
    seite.dataset.fuer = art;
    knoepfe.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ziel === art)));
    rechne(); suche(art, 150);
    scrollBy({ top: k.getBoundingClientRect().top - vorher, behavior: 'instant' });
  }));

  /* ---- Auktion: Stand folgt dem Schritt, der gerade gelesen wird ---- */
  const auktion = $('[data-auktion]'), schritte = $$('.se-schritt');
  if (bewegt) {
    const stand = () => {
      const h = innerHeight, breit = innerWidth >= 900, unten = auktion.getBoundingClientRect().bottom, linie = breit ? h * .62 : unten + (h - unten) * .45;
      const n = schritte.reduce((a, s, i) => s.getBoundingClientRect().top + (breit ? s.offsetHeight * .3 : 40) < linie ? i + 1 : a, 0);
      if (auktion.dataset.stand === String(n)) return;
      auktion.dataset.stand = n; schritte.forEach((s, i) => s.classList.toggle('dran', i + 1 === Math.max(1, n)));
    };
    let wartet = false;
    const an = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; stand(); }); } };
    addEventListener('scroll', an, { passive: true }); addEventListener('resize', an); stand();
  }

  /* ---- Einmal hereinkommen, danach nur bewegen, was zu sehen ist ---- */
  const einmal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); einmal.unobserve(e.target); } }), { threshold: .35 });
  $$('[data-monate], [data-euro]').forEach(e => einmal.observe(e));
  const sicht = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('sicht', e.isIntersecting)), { threshold: .15 });
  $$('[data-bild]').forEach(e => sicht.observe(e));
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); sichtbar = true; zeigen(); } }, { threshold: .3 }).observe(flaeche);

  groesse(); rechne(); if (bewegt) suche('ort', 900);
})();
