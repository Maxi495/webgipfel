/* Karte „Websites“: Vom Heft zur Website (Konzepte/Websites, Konzept 1), elf Sekunden in Schleife. Aussehen in echo.css.
   Die Zeitpunkte unten sind Prozent des Durchlaufs:
   0 bis 13 Heft liegt da · 13 bis 29 klappt auf · 23 bis 35 wird zur Website · 36 bis 70 Ebenen trennen und fügen sich · 76 bis 88 Scroll */
(() => {
  const wurzel = document.querySelector('[data-echo]');
  if (!wurzel || !wurzel.animate) return;
  const DAUER = 11000, STREIFEN = 6, BREIT = 42.5 / STREIFEN, MEHR = .14;
  const WEICH = 'cubic-bezier(.58,0,.19,1)', SANFT = 'cubic-bezier(.45,0,.55,1)', GLEICH = 'linear';
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (s) => wurzel.querySelector(s), alle = (s) => [...wurzel.querySelectorAll(s)];
  const karte = wurzel.closest('.s-stapel__karte');
  let spuren = [], stand = 0, laeuft = false, sichtbar = false, bereit = false;

  /* Umschlag in Streifen schneiden: jeder hängt am vorigen, so kann sich das Papier biegen. Jeder Streifen zeigt vorn einen
     Ausschnitt des Titels und hinten einen der ersten Innenseite; sie überlappen leicht, damit keine Nähte zu sehen sind */
  const heften = () => {
    if ($('.echo__seite')) return;
    const cover = $('.echo__heft > .echo__cover'), innen = $('.echo__ebene--text .echo__titel');
    const el = (klasse, ...kinder) => { const d = document.createElement('div'); d.className = klasse; d.append(...kinder); return d; };
    const seite = el('echo__seite');
    let halter = seite;
    for (let i = 0; i < STREIFEN; i++) {
      const mehr = i < STREIFEN - 1 ? MEHR : 0;
      const vorn = el('echo__blatt', el('echo__innen', cover.cloneNode(true)));
      const text = innen.cloneNode(true);
      text.querySelector('.echo__serie').remove();
      const hinten = el('echo__blatt echo__blatt--hinten', el('echo__innen', text, el('echo__bund')));
      vorn.firstChild.style.setProperty('--v', -i * BREIT + 'cqw');
      hinten.firstChild.style.setProperty('--v', -(42.5 - (i + 1) * BREIT - mehr) + 'cqw');
      const streif = el('echo__streif', vorn, hinten);
      streif.style.setProperty('--mehr', mehr + 'cqw');
      if (i) streif.style.setProperty('--l', BREIT + 'cqw');
      halter.append(streif);
      halter = streif;
    }
    seite.querySelectorAll('img').forEach((b) => { b.loading = 'eager'; });
    $('.echo__heft').append(seite);
  };

  const spur = (ziel, wert, ...punkte) => {
    const bilder = punkte.map(([bei, w, kurve]) => ({ offset: bei / 100, [wert]: w, easing: kurve || WEICH }));
    if (bilder[0].offset > 0) bilder.unshift({ ...bilder[0], offset: 0 });
    if (bilder[bilder.length - 1].offset < 1) bilder.push({ ...bilder[bilder.length - 1], offset: 1 });
    (typeof ziel === 'string' ? alle(ziel) : [ziel]).forEach((el) => {
      const a = el.animate(bilder, { duration: DAUER, iterations: Infinity, fill: 'both' });
      a.pause();
      spuren.push(a);
    });
  };
  const deck = (z, ...p) => spur(z, 'opacity', ...p);
  const weg = (z, ...p) => spur(z, 'transform', ...p);

  const einrichten = () => {
    /* Raum: Heft schräg, Website fast gerade, für die Ebenen weit gedreht, danach gerade für den Scroll */
    const heft = 'rotateX(7deg) rotateY(-9deg) rotateZ(-5deg) scale(1.12) translateX(-25%)';
    const liegt = 'rotateX(0deg) rotateY(0deg) rotateZ(-2deg) scale(1)';
    const gerade = 'rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.05)';
    deck('.echo__szene', [0, 0, GLEICH], [4, 1], [95, 1, GLEICH], [99.6, 0]);
    weg('.echo__raum',
      [0, 'rotateX(10deg) rotateY(-13deg) rotateZ(-6deg) scale(1.07) translateX(-25%)', 'cubic-bezier(.2,.7,.3,1)'],
      [13, heft],
      [19, 'rotateX(1deg) rotateY(-2deg) rotateZ(-3deg) scale(.953) translateX(-8%)'],
      [31, liegt], [36, liegt],
      [48, 'rotateX(24deg) rotateY(-35deg) rotateZ(6deg) scale(.74)', SANFT],
      [58, 'rotateX(23deg) rotateY(-38deg) rotateZ(5.6deg) scale(.745)'],
      [70, gerade], [95, gerade], [100, liegt]);

    /* Blättern: erst hebt sich die freie Kante, dann schwingt der Umschlag herum, zuletzt legt sie sich nach */
    alle('.echo__streif').forEach((s, i) => weg(s, ...(i === 0
      ? [[0, 'rotateY(0deg)'], [10, 'rotateY(0deg)'], [14, 'rotateY(-5deg)', 'cubic-bezier(.5,0,.25,1)'], [28, 'rotateY(-180deg)']]
      : [[0, 'rotateY(0deg)'], [9, 'rotateY(0deg)', SANFT], [15.5, `rotateY(${-2 - i * 1.1}deg)`, SANFT], [21.5, `rotateY(${2 + i * 1.3}deg)`, SANFT], [28.9, 'rotateY(0deg)']])));
    weg('.echo__glanz', [5, 'translateX(-110%)'], [20, 'translateX(110%)']);
    spur('.echo__blatt:not(.echo__blatt--hinten)', 'filter', [14, 'brightness(1)'], [20, 'brightness(.66)']);   // als Filter statt als dunkle Fläche: die zeichnete in Safari helle Nähte
    spur('.echo__blatt--hinten', 'filter', [18, 'brightness(.66)', 'cubic-bezier(.2,.6,.4,1)'], [28, 'brightness(1)']);
    deck('.echo__falz', [0, 1], [19, .85], [31, 0]);
    deck('.echo__schatten--links', [22.5, 0, SANFT], [28, 1], [29, 1], [33, 0]);
    deck('.echo__schatten--rechts', [29, 1], [34, 0]);
    deck('.echo__blatt--hinten .echo__bund', [27, 1], [31, 0]);
    spur('.echo__seite', 'visibility', [0, 'visible'], [31, 'visible'], [31.1, 'hidden']);
    // bis der Umschlag liegt, ist von der Website nur die rechte Hälfte da: sie ist die Seite im Heft
    spur('.echo__ebene', 'clipPath', [29, 'inset(0 0 0 50%)'], [29.1, 'inset(0 0 0 0%)'], [29.3, 'none']);

    /* Aus der Doppelseite wird die Website. Rot steht, Grün schiebt sich darüber */
    weg('.echo__rot .echo__bild', [23, 'translate(0%, 0%) scale(1)'], [35, 'translate(0%, 14%) scale(.7)'], [76, 'translate(0%, 14%) scale(.7)'], [88, 'translate(-15.5%, 25%) scale(.59)']);
    weg('.echo__gruen', [23, 'translateX(30.7cqw)'], [35, 'translateX(17.85cqw)'], [76, 'translateX(17.85cqw)'], [88, 'translateX(0cqw)']);
    spur('.echo__gruen .echo__bild', 'clipPath', [23, 'inset(58.57% 0 0)'], [35, 'inset(34.29% 0 0)'], [76, 'inset(34.29% 0 0)'], [88, 'inset(0% 0 0)']);
    weg('.echo__gruen img', [23, 'translate(-8.93cqw, 11.25cqw) scale(.483)'], [35, 'translate(-8.93cqw, 6.25cqw) scale(.683)'], [76, 'translate(-8.93cqw, 6.25cqw) scale(.683)'], [88, 'translate(0cqw, 0cqw) scale(1)']);
    weg('.echo__rot :is(.echo__wort, .echo__pfeil)', [23, 'translateX(12.75cqw)'], [35, 'translateX(0cqw)'], [76, 'translateX(0cqw)'], [88, 'translateX(-17.85cqw)']);
    deck('.echo__rot :is(.echo__nr, .echo__pfeil), .echo__fest .echo__pfeil', [29, 0], [35, 1]);
    deck('.echo__rot :is(.echo__wort, .echo__fuss)', [29, 0], [35, 1], [76, 1], [80, 0]);
    deck('.echo__nav', [29, 0], [35, 1]);
    weg('.echo__nav', [29, 'translateY(-1.2cqw)'], [35, 'translateY(0cqw)']);
    deck('.echo__knopf', [29, 0], [35, 1], [76, 1], [80, 0]);
    weg('.echo__knopf', [29, 'scale(.4)', 'cubic-bezier(.2,.9,.3,1.2)'], [35, 'scale(1)']);

    /* Ebenen: gestaffelt, damit man sieht, wie eine auf der anderen aufbaut */
    [['grund', -21, 0], ['foto', -7, .6], ['text', 9, 1.2], ['menue', 23, 1.8]].forEach(([n, z, v]) =>
      weg('.echo__ebene--' + n, [36, 'translateZ(0cqw)'], [47 + v, `translateZ(${z}cqw)`, SANFT], [57 + v, `translateZ(${z * 1.06}cqw)`], [70, 'translateZ(0cqw)']));
    deck('.echo__glas', [36, 0], [48, 1], [57, 1], [70, 0]);
    deck('.echo__raster', [38, 0], [48, 1], [57, 1], [70, 0]);

    /* Scroll in der Website */
    weg('.echo__ebene--text .echo__logo', [76, 'translateY(0%) scale(1)'], [88, 'translateY(-2%) scale(.56)']);
    weg('.echo__ebene--text .echo__zeile', [76, 'translateY(0cqw)'], [88, 'translateY(-10cqw)']);
    deck('.echo__ebene--text .echo__zeile', [76, 1], [82, 0]);
    weg('.echo__serie', [76, 'translateY(0%)'], [88, 'translateY(-150%)']);
    deck('.echo__serie', [81, 0, SANFT], [87, 1]);                         // erst sichtbar, wenn sie über der Linie ist
    deck('.echo__gruen .echo__fuss, .echo__fest .echo__wort', [83, 0], [88, 1]);
  };

  /* Läuft nur, wenn die Karte ausreichend zu sehen und nicht verdeckt ist: start.js setzt --p (angekommen) und --q (verdeckt) */
  const wert = (n, sonst) => { const w = karte.style.getPropertyValue(n); return w === '' ? sonst : +w; };
  const pruefen = () => {
    if (!spuren.length) return;
    const an = bereit && sichtbar && !document.hidden && wert('--q', 0) < .85;
    if (an === laeuft) return;
    laeuft = an;
    if (!an) stand = spuren[0].currentTime;
    spuren.forEach((a) => { if (an) a.play(); else a.pause(); a.currentTime = stand; });   // alle Spuren im selben Takt halten
  };
  const aus = () => { spuren.forEach((a) => a.cancel()); spuren = []; laeuft = false; wurzel.classList.remove('laeuft'); };
  const an = () => {
    if (ruhig.matches || spuren.length) return;
    heften();
    wurzel.classList.add('laeuft');
    einrichten();
    stand = DAUER * .045;                                                 // beim ersten Mal liegt das Heft schon da, statt aus dem Leeren zu kommen
    spuren.forEach((a) => { a.currentTime = stand; });
    pruefen();
  };

  // aufbauen und Bilder laden, bevor die Karte kommt
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    alle('img').forEach((b) => { b.loading = 'eager'; });
    an();
    Promise.race([Promise.allSettled(alle('.echo__blende img').map((b) => b.decode())), new Promise((r) => setTimeout(r, 4000))]).then(() => { bereit = true; pruefen(); });
  }, { rootMargin: '80% 0px' }).observe(wurzel);
  new IntersectionObserver((es) => { sichtbar = es[es.length - 1].intersectionRatio >= .45; pruefen(); }, { threshold: [0, .45] }).observe(wurzel);
  new MutationObserver(pruefen).observe(karte, { attributes: true, attributeFilter: ['style'] });
  document.addEventListener('visibilitychange', pruefen);
  ruhig.addEventListener('change', () => { if (ruhig.matches) aus(); else an(); });
})();
