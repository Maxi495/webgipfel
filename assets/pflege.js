/* Betreuung und Hosting: Launch-Schalter, Jahresablauf, Änderungen zum Ausprobieren. Gestaltung in pflege.css, T(de, en) aus site.js. */
(() => {
  const bewegt = document.documentElement.classList.contains('se-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];

  /* ---- Einstieg: aus dem Entwurf wird die fertige Website ---- */
  const launch = $('[data-launch]'), schalter = $('.pf-schalter');
  const stelle = an => { launch.classList.toggle('entwurf', !an); schalter.setAttribute('aria-checked', String(an)); };
  let selbst = false;
  schalter.addEventListener('click', () => { selbst = true; stelle(schalter.getAttribute('aria-checked') !== 'true'); });
  if (bewegt) {
    stelle(false);
    new IntersectionObserver(([e], io) => { if (!e.isIntersecting) return; io.disconnect(); setTimeout(() => { if (!selbst) stelle(true); }, 1900); }, { threshold: .25 }).observe(launch);
  }

  /* ---- Ein Jahr: der Scrollweg bestimmt den Monat ---- */
  const jahr = $('[data-jahr]'), cafe = $('.cafe', jahr), stationen = $$('.pf-monate > li', jahr), leiste = $('.pf-leiste__monate', jahr), knoepfe = $$('[data-sprung]', jahr);
  const LAGE = [0, 2, 5, 7, 9, 11], N = LAGE.length;
  if (bewegt) {
    let stand = 0;
    const weg = () => jahr.offsetHeight - innerHeight;
    const lies = () => {
      const p = Math.min(1, Math.max(0, -jahr.getBoundingClientRect().top / weg())), x = p * N, i = Math.min(N - 1, Math.floor(x));
      const von = LAGE[i], bis = i < N - 1 ? LAGE[i + 1] : 12; // Balken läuft gleichmäßig von Station zu Station
      leiste.style.setProperty('--p', (von + (bis - von) * (x - i)) / 12);
      if (i !== stand || !lies.da) {
        lies.da = true; stand = i; jahr.dataset.stand = i; cafe.dataset.monat = i;
        stationen.forEach((s, k) => s.classList.toggle('dran', k === i));
        knoepfe.forEach((k, n) => n === i ? k.setAttribute('aria-current', 'true') : k.removeAttribute('aria-current'));
      }
    };
    let wartet = false;
    const an = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; lies(); }); } };
    addEventListener('scroll', an, { passive: true }); addEventListener('resize', an); lies();
    knoepfe.forEach((k, i) => k.addEventListener('click', () => scrollTo({ top: jahr.getBoundingClientRect().top + scrollY + weg() * (i + .4) / N, behavior: 'smooth' })));
  } else cafe.dataset.monat = 5;

  /* ---- Änderungen: Nachricht antippen, die Beispielseite ändert sich, noch einmal tippen nimmt es zurück ---- */
  const seite = $('.pf-besuch'), meldung = $('[data-meldung]');
  const WO = { zeit: '.pf-besuch__zeiten', foto: '.pf-besuch__foto', job: '.pf-besuch__job', kuchen: '.pf-besuch__karte' };
  const TEXT = {
    zeit: T('Erledigt. Samstag öffnet jetzt um 8:00.', 'Done. Saturday now opens at 8:00.'), foto: T('Erledigt. Das neue Foto ist da.', 'Done. The new photo is up.'),
    job: T('Erledigt. Die Stellenanzeige steht ganz oben.', 'Done. The job ad is at the top.'), kuchen: T('Erledigt. Der Käsekuchen ist von der Karte.', 'Done. The cheesecake is off the menu.')
  };
  const wuensche = $$('[data-wunsch]');
  const setze = (k, an) => {
    const was = k.dataset.wunsch, feld = $(WO[was]);
    k.setAttribute('aria-pressed', String(an)); seite.classList.toggle(was, an);
    meldung.textContent = an ? TEXT[was] : T('Zurückgenommen.', 'Undone.');
    $$('.blinkt', seite).forEach(e => e.classList.remove('blinkt')); if (an) { void feld.offsetWidth; feld.classList.add('blinkt'); }
    /* Schmal liegt die geänderte Stelle oft über dem Bildrand: hinrollen, damit man sie sieht (Platz für die Kopfzeile lassen) */
    const oben = feld.getBoundingClientRect().top; if (an && oben < 90) scrollBy({ top: oben - 100, behavior: bewegt ? 'smooth' : 'instant' });
  };
  wuensche.forEach(k => k.addEventListener('click', () => setze(k, k.getAttribute('aria-pressed') !== 'true')));

  /* ---- Einmal hereinkommen ---- */
  const einmal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); einmal.unobserve(e.target); } }), { threshold: .5 });
  $$('[data-einmal]').forEach(e => einmal.observe(e));
})();
