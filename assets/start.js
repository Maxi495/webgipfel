/* Startseite: leichte 3D-Bewegung (siehe assets/start.css).
   Die Karten der Leistungen schieben sich beim Scrollen übereinander.
   Das 3D-Logo im Einstieg steuert assets/logo3d.js.
   Nur, wenn „Bewegung reduzieren“ nicht eingestellt ist. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (ruhig) return;

  // Isarwave: die echte Seite läuft als Rahmen in der Karte, damit man das sich drehende
  // Partikel-Gehirn sieht. Lädt erst, wenn die Karte in die Nähe kommt; skaliert auf die Kartenbreite.
  document.querySelectorAll('[data-live]').forEach((box) => {
    const rahmen = box.querySelector('iframe');
    if (!rahmen) return;
    const skalieren = () => { rahmen.style.transform = `scale(${box.clientWidth / 600})`; };
    new ResizeObserver(skalieren).observe(box);
    skalieren();
    rahmen.addEventListener('load', () => {
      try {
        const st = rahmen.contentDocument.createElement('style');
        st.textContent = 'html{scrollbar-width:none;overflow:hidden!important}::-webkit-scrollbar{display:none}';
        rahmen.contentDocument.head.appendChild(st);
      } catch (_) {}
      setTimeout(() => box.classList.add('ist-geladen'), 600);
    });
    new IntersectionObserver(([e], beobachter) => {
      if (!e.isIntersecting) return;
      rahmen.src = rahmen.dataset.src;
      beobachter.disconnect();
    }, { rootMargin: '300px' }).observe(box);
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
