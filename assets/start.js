/* Startseite: leichte 3D-Bewegung (siehe assets/start.css).
   Die Karten der Leistungen schieben sich beim Scrollen übereinander.
   Das 3D-Logo im Einstieg steuert assets/logo3d.js.
   Nur, wenn „Bewegung reduzieren“ nicht eingestellt ist. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (ruhig) return;

  // Isarwave: Film in der Kachel. Lädt erst, wenn die Kachel in die Nähe kommt (am Handy die kleine Fassung),
  // startet beim Überfahren von vorn und blendet danach zurück auf sein erstes Bild.
  document.querySelectorAll('[data-film]').forEach((film) => {
    const kachel = film.closest('.card'), rahmen = film.parentElement;
    let drauf = false, halt = 0;
    const laden = () => {
      if (film.src) return;
      film.src = matchMedia('(max-width: 767px)').matches ? film.dataset.filmKlein : film.dataset.film;
      film.preload = 'auto';
    };
    kachel.addEventListener('mouseenter', () => {
      drauf = true; clearTimeout(halt); laden();
      film.currentTime = 0;
      film.play().then(() => { if (drauf) rahmen.classList.add('ist-film'); }).catch(() => {});
    });
    kachel.addEventListener('mouseleave', () => {
      drauf = false; rahmen.classList.remove('ist-film');
      halt = setTimeout(() => film.pause(), 500);
    });
    new IntersectionObserver(([e], beobachter) => {
      if (!e.isIntersecting) return;
      laden(); beobachter.disconnect();
    }, { rootMargin: '300px' }).observe(kachel);
  });

  // Raster der Designprojekte: Jede Kachel startet etwas weiter rechts und gleitet beim Scrollen an
  // ihren Platz. Ab 768 px laufen Kachel 2 und 4 dazu senkrecht in eigenem Tempo (DRIFT: Weg in Prozent
  // der Fensterbreite, vom Eintritt des Rasters unten bis zum Austritt oben). Alles leicht nachgezogen.
  const raster = document.querySelector('.s-raster');
  if (raster) {
    const DRIFT = [[0, 0], [10, -10], [0, 0], [-20, 0]];
    const ANLAUF = [16, 16, 16, 8]; // so weit rechts startet jede Kachel; 4 kürzer, sonst streift sie Kachel 3
    const kacheln = [...raster.querySelectorAll('.s-kachel')].map((el) => ({ el, x: null, y: null }));
    const breit = matchMedia('(min-width: 768px)');
    const zwischen = (v) => Math.min(1, Math.max(0, v));
    let laeuft = 0, zuletzt = 0, spielt = null;
    // Handy (kein Überfahren): Es läuft nur das Showreel der Kachel, die der Bildmitte am nächsten ist
    const tippen = !matchMedia('(hover: hover) and (pointer: fine)').matches;
    const spiele = () => {
      let vorne = null, weite = innerHeight * .35;
      kacheln.forEach(({ el }) => {
        const r = el.getBoundingClientRect(), weg = Math.abs(r.top + r.height / 2 - innerHeight / 2);
        if (weg < weite) { weite = weg; vorne = el; }
      });
      if (vorne === spielt) return;
      if (spielt) spielt.dispatchEvent(new Event('mouseleave'));
      if (vorne) vorne.dispatchEvent(new Event('mouseenter'));
      spielt = vorne;
    };
    const bild = (jetzt) => {
      const zug = 1 - Math.exp(-Math.min(64, jetzt - zuletzt) / 110);
      zuletzt = jetzt;
      const e = Math.min(innerWidth, 1920) / 100, hoch = innerHeight;
      const r = raster.getBoundingClientRect();
      const lauf = zwischen((hoch - r.top) / (hoch + r.height));
      const oben = kacheln.map((k) => r.top + k.el.offsetTop);
      kacheln.forEach((k, i) => {
        const [von, bis] = breit.matches ? DRIFT[i] : [0, 0];
        const y = (von + (bis - von) * lauf) * e;
        const da = zwischen((hoch - oben[i] - y) / (hoch * .7));
        const x = (1 - da) ** 3 * (breit.matches ? ANLAUF[i] : 12) * e;
        k.x = k.x === null ? x : k.x + (x - k.x) * zug;
        k.y = k.y === null ? y : k.y + (y - k.y) * zug;
        k.el.style.transform = `translate3d(${k.x.toFixed(2)}px, ${k.y.toFixed(2)}px, 0)`;
      });
      if (tippen) spiele();
      laeuft = requestAnimationFrame(bild);
    };
    new IntersectionObserver(([s]) => {
      cancelAnimationFrame(laeuft);
      if (s.isIntersecting) { zuletzt = performance.now(); laeuft = requestAnimationFrame(bild); }
    }, { rootMargin: '30% 0px' }).observe(raster);

    // Das große Wort dreht sich beim ersten Erscheinen aus seiner Zeile hoch
    raster.classList.add('ist-bereit');
    new IntersectionObserver(([s], beobachter) => {
      if (!s.isIntersecting) return;
      raster.classList.add('ist-da');
      beobachter.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' }).observe(raster.querySelector('.s-raster__wort'));
  }

  // Nur der Klick auf ein Designprojekt bekommt den schrägen Übergang (assets/uebergang.css)
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition) return;
    const ziel = e.activation && e.activation.entry && e.activation.entry.url;
    const pfad = ziel ? new URL(ziel).pathname.replace(/\/?$/, '/') : '';
    if (![...document.querySelectorAll('.s-kachel')].some((k) => new URL(k.href).pathname === pfad)) e.viewTransition.skipTransition();
  });

  // Leistungen: Karten schieben sich übereinander.
  // --p: wie weit die Karte angekommen ist (Bilder rutschen nach), --q: wie weit die nächste sie verdeckt.
  const liste = document.querySelector('.s-stapel__liste');
  if (liste) {
    const karten = [...liste.children];
    let oben = 0, hoch = 1, abstand = 1, bild = 0;
    // Filme in den Karten „3D“ und „Logo & Inhalte“: laufen nur, solange sie im Bild und nicht von der nächsten Karte verdeckt sind
    const clips = [...liste.querySelectorAll('[data-clip]')].map((film) => ({ film, karte: film.closest('.s-stapel__karte'), da: false }));
    const abspielen = () => clips.forEach(({ film, karte, da }) => {
      const p = +(karte.style.getPropertyValue('--p') || 1), q = +(karte.style.getPropertyValue('--q') || 0);
      // der ganze Film (data-ganz) beginnt erst, wenn die Karte da ist, und jedes Mal von vorne; der Ton blendet beim Scrollen ein und aus
      const ganz = 'ganz' in film.dataset;
      const an = da && q < .9 && (!ganz || p > .7);
      if (ganz) film.volume = Math.min(1, Math.max(0, (p - .7) / .3)) * (1 - q);
      if (an === !film.paused) return;
      if (!an) { film.pause(); if (ganz) film.currentTime = 0; return; }
      if (!film.src) film.src = (film.clientWidth < film.clientHeight * 1.45 && film.dataset.clipKlein) || film.dataset.clip;
      if (ganz) return laut(film);
      film.play().then(() => film.parentElement.classList.add('ist-film')).catch(() => {});
    });
    // Ton: Browser erlauben ihn erst, wenn auf der Seite einmal geklickt oder getippt wurde (auch im Cookie-Fenster).
    // Bis dahin läuft der Film stumm, beim ersten Klick irgendwo kommt der Ton dazu. Klick auf den Film schaltet ihn aus und an.
    let stumm = false;
    const laut = (film) => {
      const zeigen = () => film.parentElement.classList.add('ist-film');
      film.muted = stumm;
      return film.play().then(zeigen).catch((f) => {
        if (f.name !== 'NotAllowedError') return;
        film.muted = true;
        return film.play().then(zeigen).catch(() => {});
      });
    };
    const orbit = liste.querySelector('[data-ganz]');
    if (orbit) {
      const umschalten = () => { stumm = !orbit.muted; laut(orbit); };
      orbit.addEventListener('click', umschalten);
      orbit.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); umschalten(); } });
      const geste = (e) => {
        if (e.target === orbit || (navigator.userActivation && !navigator.userActivation.isActive)) return;
        if (!orbit.src) orbit.load(); // Safari merkt sich die Erlaubnis je Film
        else if (!orbit.paused && orbit.muted && !stumm) laut(orbit);
      };
      ['click', 'touchend', 'keydown'].forEach((n) => document.addEventListener(n, geste, { capture: true, passive: true }));
    }
    const wache = new IntersectionObserver((es) => {
      es.forEach((e) => { clips.find((c) => c.film === e.target).da = e.isIntersecting; });
      abspielen();
    });
    clips.forEach((c) => wache.observe(c.film));
    // KI-Karte: die Minis reden reihum. Erst Punkte, dann der Satz; die vorige Blase bleibt stehen, bis die Antwort da war
    const runde = liste.querySelector('[data-runde]');
    if (runde && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const blasen = [...runde.querySelectorAll('[data-blase]')];
      const mini = (b) => runde.querySelector('.s-mini--' + b.dataset.blase);
      const karte = runde.closest('.s-stapel__karte');
      let da = false, dran = 0, uhr = 0;
      const nach = (ms, f) => { uhr = setTimeout(f, ms); };
      // Bewegung erst am Ende einer Runde anhalten, sonst springt die Figur
      runde.addEventListener('animationiteration', (e) => { const m = e.target.closest('.s-mini'); if (m && m.dataset.still) { m.classList.remove('spricht'); delete m.dataset.still; } });
      const reden = () => {
        if (!da || document.hidden || +(karte.style.getPropertyValue('--q') || 0) > .8) return nach(500, reden);
        const b = blasen[dran], m = mini(b);
        blasen.forEach((x, i) => { if (dran === 0 || i !== dran - 1) x.classList.remove('ist-da', 'tippt'); });
        b.classList.add('tippt');
        nach(650, () => {
          b.classList.replace('tippt', 'ist-da');
          delete m.dataset.still;
          m.classList.add('spricht');
          nach(1500, () => {
            m.dataset.still = 'ja';
            dran = (dran + 1) % blasen.length;
            nach(dran ? 700 : 2400, reden);
          });
        });
      };
      new IntersectionObserver(([e]) => { da = e.isIntersecting; if (da && !uhr) reden(); }, { threshold: .4 }).observe(runde);
    }
    const klebt = () => getComputedStyle(karten[0]).position === 'sticky';
    const messen = () => {
      oben = parseFloat(getComputedStyle(karten[0]).top) || 0;
      hoch = karten[0].offsetHeight;
      abstand = hoch + (parseFloat(getComputedStyle(liste).rowGap) || 0);
      zeichnen();
    };
    // Lage ohne „sticky“ aus der Liste gerechnet, sonst stünden verdeckte Karten alle gleich
    const zeichnen = () => {
      bild = 0;
      const start = liste.getBoundingClientRect().top;
      if (start > innerHeight * 1.5 || start + abstand * karten.length < -innerHeight) return;
      const fest = klebt();
      const da = karten.map((_, i) => Math.min(1, Math.max(0, 1 - (start + i * abstand - oben) / hoch)));
      karten.forEach((k, i) => {
        k.style.setProperty('--p', da[i].toFixed(3));
        k.style.setProperty('--q', (fest && i + 1 < da.length ? da[i + 1] : 0).toFixed(3));
      });
      abspielen();
    };
    addEventListener('scroll', () => { bild = bild || requestAnimationFrame(zeichnen); }, { passive: true });
    addEventListener('resize', messen);
    messen();
    // Tastatur: der Fokus holt die passende Karte nach vorn, sonst läge er unter einer anderen
    liste.addEventListener('focusin', (e) => {
      const i = karten.indexOf(e.target.closest('.s-stapel__karte'));
      if (i < 0 || !klebt() || !e.target.matches(':focus-visible')) return;
      scrollTo({ top: scrollY + liste.getBoundingClientRect().top + i * abstand - oben, behavior: 'instant' });
    });
  }
})();
