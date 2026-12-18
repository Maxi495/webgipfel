/* Neue Startseite: Einblenden beim Scrollen, Satz füllt sich Wort für Wort,
   Leiste am Rand zeigt den aktuellen Abschnitt. Ohne JavaScript ist alles sichtbar. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Einblenden */
  const ein = [...document.querySelectorAll('[data-s-ein]')];
  if (ruhig || !('IntersectionObserver' in window)) ein.forEach((el) => el.classList.add('ist-da'));
  else {
    const io = new IntersectionObserver((eintraege) => eintraege.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('ist-da'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    ein.forEach((el) => io.observe(el));
  }

  /* Satz füllt sich beim Scrollen */
  const satz = document.querySelector('[data-s-fuellen]');
  if (satz) {
    const woerter = satz.textContent.trim().split(/\s+/);
    satz.setAttribute('aria-label', woerter.join(' '));
    satz.textContent = '';
    const teile = woerter.map((w, i) => {
      const s = document.createElement('span');
      s.setAttribute('aria-hidden', 'true');
      s.textContent = w;
      satz.append(s);
      if (i < woerter.length - 1) satz.append(' ');
      return s;
    });
    if (ruhig) teile.forEach((s) => s.classList.add('voll'));
    else {
      let wartet = false;
      const rechne = () => {
        wartet = false;
        const r = satz.getBoundingClientRect();
        const hoehe = innerHeight;
        const anteil = Math.min(1, Math.max(0, (hoehe * 0.82 - r.top) / (r.height + hoehe * 0.3)));
        const n = Math.round(anteil * teile.length);
        teile.forEach((s, i) => s.classList.toggle('voll', i < n));
      };
      addEventListener('scroll', () => { if (!wartet) { wartet = true; requestAnimationFrame(rechne); } }, { passive: true });
      rechne();
    }
  }

  /* Leiste am Rand */
  const schiene = document.querySelector('.s-schiene');
  if (schiene && 'IntersectionObserver' in window) {
    const links = [...schiene.querySelectorAll('a')];
    const ziele = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const io = new IntersectionObserver((eintraege) => eintraege.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)));
      schiene.classList.toggle('auf-dunkel', e.target.hasAttribute('data-s-dunkel'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    ziele.forEach((z) => io.observe(z));
  }
})();
