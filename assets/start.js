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

  // Nur Designprojekte (assets/uebergang.css) sowie die SEO- und die Werbeanzeigen-Seite (assets/seo.css) bekommen einen Übergang
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition) return;
    const ziel = e.activation && e.activation.entry && e.activation.entry.url;
    const pfad = ziel ? new URL(ziel).pathname.replace(/\/?$/, '/') : '';
    if (/^(\/en)?\/(seo|werbeanzeigen)(\.html)?\/$/.test(pfad)) return;
    if (![...document.querySelectorAll('.s-kachel')].some((k) => new URL(k.href).pathname === pfad)) e.viewTransition.skipTransition();
  });

  // Leistungen: Karten schieben sich übereinander.
  // --p: wie weit die Karte angekommen ist (Bilder rutschen nach), --q: wie weit die nächste sie verdeckt.
  const liste = document.querySelector('.s-stapel__liste');
  if (liste) {
    const karten = [...liste.children];
    let oben = 0, hoch = 1, abstand = 1, bild = 0;
    // Film in der Karte „3D“ (die Karte „Logo & Inhalte“ steuert studie.js): läuft nur, solange er im Bild und nicht von der nächsten Karte verdeckt ist
    const clips = [...liste.querySelectorAll('[data-clip]')].map((film) => ({ film, karte: film.closest('.s-stapel__karte'), da: false }));
    let stadtPruefen = () => {};
    const abspielen = () => { stadtPruefen(); clips.forEach(({ film, karte, da }) => {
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
    }); };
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
    // Karte „Google & Werbung“ (Ablauf wie in Konzepte/Google-Werbung/Muenchen-3D/Vorschau.html, auf 3,5 Sekunden gedehnt):
    // Die Suche tippt, während Straßen und Häuser wachsen, dann Weg und Standortmarke, zuletzt der Treffer. Beginnt jedes Mal
    // von vorn, wenn die Karte nach vorn kommt, und wird zurückgesetzt, sobald sie verdeckt oder aus dem Bild ist.
    // SEO oder Werbeanzeigen überfahren (oder Tastaturfokus) zeigt den passenden Treffer
    const stadt = liste.querySelector('[data-stadt]');
    if (stadt) {
      const film = stadt.querySelector('video'), tippt = stadt.querySelector('[data-tippt]'), suche = tippt.textContent;
      const karte = stadt.closest('.s-stapel__karte'), wege = [...karte.querySelectorAll('a[data-treffer]')];
      const wert = (n) => +karte.style.getPropertyValue(n);                // vor dem ersten Scrollen leer, also 0
      let lauf = 0, vorn = false, sichtbar = false, gewaehlt = false, notfall = 0, spaeter = 0;
      const zeige = (art) => {
        stadt.dataset.treffer = art;
        wege.forEach((a) => a.classList.toggle('ist-dran', a.dataset.treffer === art));
      };
      wege.forEach((a) => ['pointerenter', 'focus'].forEach((n) => a.addEventListener(n, () => { gewaehlt = true; zeige(a.dataset.treffer); })));
      const zurueck = () => {                                             // leere Karte, bereit für den nächsten Aufbau
        lauf++; vorn = false; gewaehlt = false;
        clearTimeout(notfall); clearTimeout(spaeter);
        film.pause();
        if (film.currentTime) film.currentTime = 0;
        stadt.classList.remove('laeuft');
        stadt.classList.add('wartet', 'offen');
        tippt.classList.remove('tippt');
        tippt.textContent = '';
        zeige('seo');
      };
      const ende = () => {                                                // Endbild; auch, wenn das Video nicht spielen kann
        lauf++;
        clearTimeout(notfall);
        stadt.classList.remove('wartet', 'offen', 'laeuft');
        tippt.classList.remove('tippt');
        tippt.textContent = suche;
        // ohne Maus einmal von selbst zur Anzeige wechseln
        if (!matchMedia('(hover: hover)').matches) spaeter = setTimeout(() => { if (!gewaehlt) zeige('ad'); }, 3200);
      };
      const aufbauen = () => {
        const nr = ++lauf;
        vorn = true;
        if (!film.src) film.src = film.dataset.src;
        notfall = setTimeout(ende, 9000);
        const schritt = () => {
          if (nr !== lauf) return;
          const t = film.currentTime / film.duration * 2.68;              // Zeitpunkte des Konzepts, dort dauert der Film 2,68 s
          const n = Math.min(suche.length, Math.floor(t * 25));
          tippt.textContent = suche.slice(0, n);
          tippt.classList.toggle('tippt', n < suche.length);
          if (t >= 1.99) stadt.classList.remove('offen');
          if (film.ended) return ende();
          requestAnimationFrame(schritt);
        };
        film.play().then(() => { if (nr === lauf) { stadt.classList.add('laeuft'); schritt(); } }).catch(() => { if (nr === lauf) ende(); });
      };
      zurueck();
      film.addEventListener('error', () => { if (vorn) ende(); });
      // Video laden, bevor die Karte kommt
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); film.preload = 'auto'; film.src = film.src || film.dataset.src; } }, { rootMargin: '100% 0px' }).observe(liste);
      stadtPruefen = () => {
        const p = wert('--p'), q = wert('--q');
        if (vorn && (!sichtbar || p < .1 || q > .97)) zurueck();
        else if (!vorn && sichtbar && p > .8 && q < .4) aufbauen();
      };
      new IntersectionObserver((es) => { sichtbar = es[es.length - 1].isIntersecting; stadtPruefen(); }).observe(stadt);
    }
    // KI-Karte: die Minis laufen auf der weißen Karte herum. Mal reden zwei, mal drei, mal zwei Paare zugleich;
    // wer nicht mitredet, steht still oder geht spazieren (die Texte stehen im HTML in data-szenen)
    const buehne = liste.querySelector('[data-buehne]');
    if (buehne && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const figur = Object.fromEntries([...buehne.querySelectorAll('[data-fig]')].map((f) => [f.dataset.fig, f]));
      const texte = JSON.parse(buehne.dataset.szenen);
      const karte = buehne.closest('.s-stapel__karte');
      // Standplätze je Szene (Mitte und Boden in Prozent der Bühne); „weg“ geht spazieren
      const szenen = [
        { platz: { kipp: [22, 45], byte: [54, 45], flocke: [87, 68], orbit: [60, 95] }, weg: 'bit', rand: [88, 95] },
        { platz: { flocke: [17, 95], bit: [48, 95], orbit: [79, 95], byte: [76, 45] }, weg: 'kipp', rand: [20, 45] },
        { platz: { kipp: [22, 45], byte: [54, 45], bit: [36, 95], orbit: [70, 95] }, weg: 'flocke', rand: [88, 45] },
        { platz: { flocke: [18, 45], byte: [49, 45], kipp: [80, 45], bit: [52, 95] }, weg: 'orbit' },
      ];
      let da = false, los = false;
      const wert = (f, n) => +f.style.getPropertyValue(n);
      const wach = () => da && !document.hidden && +(karte.style.getPropertyValue('--q') || 0) < .8;
      const warte = async (ms) => { do { await new Promise((r) => setTimeout(r, Math.min(ms, 200))); if (wach()) ms -= 200; } while (ms > 0); };
      const blick = (f, x) => f.style.setProperty('--blick', Math.sign(x - wert(f, '--x')));
      const gehe = async (f, ...orte) => {
        for (const [x, y] of orte) {
          const b = buehne.clientWidth, h = buehne.clientHeight;
          const weit = Math.hypot((x - wert(f, '--x')) * b, (y - wert(f, '--y')) * h) / 100;
          if (weit < 2) continue;
          const dauer = Math.max(.5, weit / f.offsetWidth * 1.15);      // etwas unter einer Körperbreite je Sekunde
          blick(f, x);
          f.querySelector('.s-fig__blase').textContent = '';              // sonst ragt die unsichtbare Blase am Rand hinaus
          f.style.setProperty('--dauer', dauer + 's');
          f.style.setProperty('--x', x); f.style.setProperty('--y', y);
          f.style.zIndex = Math.round(y);
          f.classList.add('geht');
          await warte(dauer * 1000);
        }
        f.classList.remove('geht');
        f.style.setProperty('--dauer', '0s');
      };
      // Spaziergang: wenn unter dem Titel Platz ist, bis dorthin, sonst an den Rand der Bühne
      const ziel = () => {
        const r = buehne.getBoundingClientRect(), links = karte.querySelector('.s-stapel__text').getBoundingClientRect().left;
        const knopf = karte.querySelector('.s-stapel__links').getBoundingClientRect().bottom, hoch = figur.bit.offsetHeight;
        return r.left - links > hoch * 2 && r.top + r.height * .95 - hoch > knopf + 16 ? (links - r.left + hoch * 1.2) / r.width * 100 : 0;
      };
      const spaziere = async (f, rand = [88, 69]) => {
        const x = ziel();
        if (x < 0) await gehe(f, [Math.min(wert(f, '--x'), 8), 95], [x, 95], [x * .55, 95]);
        else await gehe(f, rand);
        f.style.setProperty('--blick', 0);
      };
      const sage = async (f, text) => {
        const s = f.querySelector('.s-fig__blase'), b = buehne.clientWidth, mitte = wert(f, '--x') / 100 * b;
        s.textContent = text;
        const halb = s.offsetWidth / 2;                                  // Blase bleibt in der Bühne, die Spitze zeigt weiter auf die Figur
        s.style.setProperty('--v', Math.min(0, b - mitte - halb) + Math.max(0, halb - mitte) + 'px');
        f.classList.add('spricht');
        await warte(1100 + text.length * 42);
        f.classList.remove('spricht');
      };
      const rede = async (zeilen, pause) => {
        const wer = [...new Set(zeilen.map((z) => z[0]))].map((n) => figur[n]);
        await warte(pause);
        for (const [name, text] of zeilen) {
          const f = figur[name];
          wer.forEach((w) => { if (w !== f) blick(w, wert(f, '--x')); });
          blick(f, wert(wer.find((w) => w !== f), '--x'));
          await sage(f, text);
          await warte(250);
        }
      };
      const spiele = async () => {
        await warte(900);
        for (let i = 0; ; i = (i + 1) % szenen.length) {
          const { platz, weg, rand } = szenen[i];
          Object.values(figur).forEach((f) => f.classList.remove('spricht'));
          const gang = spaziere(figur[weg], rand);
          await Promise.all(Object.entries(platz).map(async ([n, ort], k) => {
            const f = figur[n];
            await warte(k * 180);
            if (wert(f, '--x') < 0) await gehe(f, [6, 95]);               // vom Spaziergang unten herum zurück
            await gehe(f, ort);
          }));
          await Promise.all([gang, ...texte[i].map((z, k) => rede(z, k * 1300))]);
          await warte(900);
        }
      };
      new IntersectionObserver(([e]) => {
        da = e.isIntersecting;
        buehne.classList.toggle('ruht', !da);
        if (da && !los) { los = true; spiele(); }
      }, { threshold: .4 }).observe(buehne);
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
        k.classList.toggle('ist-verdeckt', fest && da[i + 1] >= .999);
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
