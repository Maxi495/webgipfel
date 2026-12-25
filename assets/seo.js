/* SEO-Seite mit dem erfundenen Magazin ÉCHO: Suche, drei Schritte, Ladezeit, Seitentitel, Rechner, SEO-Check.
   Gestaltung in seo-echo.css und seo.css, T(de, en) aus site.js. */
(() => {
  const bewegt = document.documentElement.classList.contains('se-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const grenze = v => Math.min(1, Math.max(0, v));

  /* ---- Drei Suchen, drei Seiten von ÉCHO: eine Wahl oben ändert Suche, Treffer, Website und die Schritte darunter ---- */
  const seiten = T([
    { begriff: 'modemagazin münchen', merk: ['Modemagazin', 'München'] },
    { begriff: 'écho en ville', merk: ['Fotostrecke', 'En ville'] },
    { begriff: 'écho studio münchen', merk: ['Studio', 'München'] }
  ], [
    { begriff: 'fashion magazine munich', merk: ['Fashion magazine', 'Munich'] },
    { begriff: 'écho en ville', merk: ['Photo series', 'En ville'] },
    { begriff: 'écho studio munich', merk: ['Studio', 'Munich'] }
  ]);
  const feld = $('[data-tippen]'), knoepfe = $$('[data-wahl]'), antworten = $$('[data-antwort]'), mitgehend = $$('.se-fenster .echo, .se-abbild .echo');
  let uhr;
  const tippe = text => {
    clearTimeout(uhr);
    if (!bewegt) { feld.textContent = text; return; }
    let i = 0;
    const weiter = () => { feld.textContent = text.slice(0, ++i); if (i < text.length) uhr = setTimeout(weiter, 34 + (i * 37) % 40); };
    weiter();
  };
  const zeige = n => {
    const { begriff, merk } = seiten[n], antwort = antworten[n];
    knoepfe.forEach((b, i) => { b.setAttribute('aria-pressed', String(i === n)); b.classList.toggle('s-btn--hell', i !== n); });
    antworten.forEach((a, i) => i === n ? a.removeAttribute('aria-hidden') : a.setAttribute('aria-hidden', 'true'));
    mitgehend.forEach(e => e.dataset.seite = n);
    $$('[data-begriff]').forEach(e => e.textContent = begriff);
    $$('[data-pfad]').forEach(e => e.textContent = $('small', antwort).textContent);
    $$('[data-titel]').forEach(e => e.textContent = $('strong', antwort).textContent);
    $$('[data-merk]').forEach((e, i) => e.textContent = merk[i]);
    /* Unter dem Treffer stehen andere Seiten des Magazins, nie dieselbe noch einmal */
    $('[data-verweis="ville"]').hidden = n === 1; $('[data-verweis="studio"]').hidden = n !== 1;
    tippe(begriff);
  };
  knoepfe.forEach((b, i) => b.addEventListener('click', () => zeige(i)));
  if (bewegt) { feld.textContent = ''; uhr = setTimeout(() => tippe(seiten[0].begriff), 900); }

  /* ---- Finden, Verstehen, Einsortieren: Der Stand folgt dem Scrollen, vorwärts wie rückwärts ---- */
  const tafel = $('[data-liste]'), schritte = $$('.se-schritt');
  const stelle = n => {
    if (tafel.dataset.stand === String(n)) return;
    tafel.dataset.stand = n;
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
  const rechner = $('[data-rechner]');
  const zeichnen = () => {
    const h = innerHeight;
    if (bewegt) rechner.style.setProperty('--r', grenze(rechner.getBoundingClientRect().top / h).toFixed(3));
    if (woerter.length) {
      const r = absatz.getBoundingClientRect(), p = grenze((h * .86 - r.top) / (r.height + h * .3)) * (woerter.length + 4);
      woerter.forEach((w, i) => w.style.setProperty('--w', grenze((p - i) / 4).toFixed(2)));
    }
    const breit = innerWidth >= 900, linie = breit ? h * .63 : tafel.getBoundingClientRect().bottom * .62 + h * .38;
    /* Handy quer: Die Tafel bleibt nicht stehen, dort zählt ihr eigener Weg durchs Fenster */
    if (getComputedStyle(tafel).position !== 'sticky') { const o = tafel.getBoundingClientRect().top / h; stelle(o > .3 ? 1 : o > -.1 ? 2 : 3); return; }
    stelle(schritte.reduce((n, s, i) => s.getBoundingClientRect().top + (breit ? s.offsetHeight * .3 : 40) < linie ? i + 1 : n, 1));
  };
  let wartet = false;
  const an = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; zeichnen(); }); } };
  addEventListener('scroll', an, { passive: true }); addEventListener('resize', an); zeichnen();

  /* Bilder wachsen herein, sobald ihr Platz ins Fenster kommt; Dauerbewegung nur, solange sichtbar */
  const rein = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); rein.unobserve(e.target); } }), { threshold: .22 });
  $$('[data-bild], .se-saeulen').forEach(b => rein.observe(b));
  const ruhe = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('se-ruht', !e.isIntersecting)));
  $$('[data-bild]').forEach(b => ruhe.observe(b));

  /* ---- Bilder mit Ablauf: beginnen von vorn, sobald sie zu sehen sind, wiederholen sich und halten außerhalb des Fensters an ---- */
  const schleife = (el, dauer, anfang, takt, halt = () => {}) => {
    let lauf = 0, start = 0;
    const neu = () => { anfang(); start = performance.now(); };
    const bild = jetzt => { const t = (jetzt - start) / 1000; if (t > dauer) neu(); else takt(Math.max(0, t)); lauf = requestAnimationFrame(bild); };
    anfang();
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !lauf) { neu(); lauf = requestAnimationFrame(bild); }
      else if (!e.isIntersecting && lauf) { cancelAnimationFrame(lauf); lauf = 0; halt(); }
    }, { threshold: .3 }).observe(el);
    return { laeuft: () => !!lauf };
  };

  /* ---- Ladezeit (simuliert): Rechts ist die Seite sofort da und wird schon gelesen, links quält sich der Balken. Danach zeigen beide dasselbe. ---- */
  const tempo = $('[data-tempo]');
  if (bewegt && tempo) {
    const [alt, neu] = $$('.se-handy', tempo);
    const LANGSAM = [[0, 0], [.7, 11], [1.5, 13], [2.5, 37], [3.3, 41], [4.4, 66], [5.5, 71], [6.6, 95], [7.2, 100]], SCHNELL = [[0, 0], [.35, 100]];
    const stand = (kurve, t) => { const i = kurve.findIndex(k => k[0] > t); if (i < 0) return 100; if (!i) return 0; const [a, b] = [kurve[i - 1], kurve[i]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); };
    const lade = (handy, p) => { const z = Math.round(p); if (handy.dataset.p === String(z)) return; handy.dataset.p = z; $('[data-prozent]', handy).textContent = z + T(' %', '%'); handy.style.setProperty('--p', z / 100); };
    schleife(tempo, 15.5, () => { [alt, neu].forEach(h => { h.classList.remove('da', 'weiter'); lade(h, 0); }); }, zeit => {
      const t = zeit - 1.1, zusammen = t > 9.2 && t < 12.2;
      lade(alt, stand(LANGSAM, t)); lade(neu, stand(SCHNELL, t));
      alt.classList.toggle('da', t > 7.45); neu.classList.toggle('da', t > .45);
      neu.classList.toggle('weiter', (t > 2.6 && t < 5.8) || zusammen); alt.classList.toggle('weiter', zusammen);
    });
  }

  /* ---- Texte und Suchbegriffe: Der Begriff fliegt in den Seitentitel und macht aus „Startseite“ einen sprechenden Titel ---- */
  const worte = $('[data-worte]');
  if (bewegt && worte) {
    const flug = $('.se-fund__flug', worte), ziele = $$('[data-w-titel]', worte), titel = ziele[0].textContent, echo = $('.echo', worte);
    const nenne = text => ziele.forEach(z => z.textContent = text || z.dataset.alt);
    let stufe = 0;
    schleife(worte, 14, () => { stufe = 0; worte.classList.remove('leuchtet', 'markiert', 'neu'); worte.classList.add('alt', 'kommt'); echo.dataset.seite = 0; flug.style.opacity = 0; nenne(); }, t => {
      const ab = (n, zeit, tun) => { if (stufe < n && t >= zeit) { stufe = n; tun(); } };
      ab(1, .5, () => worte.classList.remove('kommt'));
      ab(2, 1.9, () => worte.classList.add('leuchtet'));
      ab(3, 2.5, () => worte.classList.add('markiert'));
      ab(4, 2.9, () => {
        const von = flug.parentElement.querySelector('b').getBoundingClientRect(), nach = ziele[1].getBoundingClientRect();
        flug.style.setProperty('--x', nach.left - von.left + 'px'); flug.style.setProperty('--y', nach.top - von.top + 'px');
      });
      /* Flug: 0 oben in der Zeile, 1 im Seitentitel */
      const f = grenze((t - 2.9) / .8); flug.style.setProperty('--f', (f * f * (3 - 2 * f)).toFixed(3)); flug.style.opacity = f <= 0 || f >= 1 ? 0 : 1;
      ab(5, 3.68, () => { worte.classList.remove('alt'); worte.classList.add('neu'); nenne(titel); });
      ab(6, 7, () => echo.dataset.seite = 1);
      ab(7, 11, () => echo.dataset.seite = 0);
    });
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
