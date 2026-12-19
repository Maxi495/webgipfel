/* Startseite: leichte 3D-Bewegung (siehe assets/start.css).
   1. Die Bühne im Einstieg neigt sich sanft mit der Maus und beim Scrollen.
   2. Die Karten der Leistungen ([data-kipp]) kippen leicht zur Maus hin.
   Nur mit Maus und nur, wenn „Bewegung reduzieren“ nicht eingestellt ist. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maus = matchMedia('(pointer: fine)').matches;
  if (ruhig) return;

  // 1. Bühne
  const raum = document.querySelector('[data-raum]');
  const einstieg = document.querySelector('.s-einstieg');
  if (raum && einstieg) {
    let zielX = 0, zielY = 0, x = 0, y = 0, laeuft = false;
    const schritt = () => {
      x += (zielX - x) * 0.08;
      y += (zielY - y) * 0.08;
      const scroll = Math.min(window.scrollY / 600, 1) * 6;
      raum.style.setProperty('--rx', `${(y + scroll).toFixed(2)}deg`);
      raum.style.setProperty('--ry', `${x.toFixed(2)}deg`);
      if (Math.abs(zielX - x) > 0.02 || Math.abs(zielY - y) > 0.02) requestAnimationFrame(schritt);
      else laeuft = false;
    };
    const anstossen = () => { if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); } };
    if (maus) {
      einstieg.addEventListener('pointermove', (e) => {
        const r = einstieg.getBoundingClientRect();
        zielX = ((e.clientX - r.left) / r.width - 0.5) * 12;
        zielY = -((e.clientY - r.top) / r.height - 0.5) * 8;
        anstossen();
      });
      einstieg.addEventListener('pointerleave', () => { zielX = 0; zielY = 0; anstossen(); });
    }
    window.addEventListener('scroll', anstossen, { passive: true });
  }

  // 2. Karten
  if (!maus) return;
  document.querySelectorAll('[data-kipp]').forEach((karte) => {
    karte.addEventListener('pointermove', (e) => {
      const r = karte.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      karte.style.setProperty('--ky', `${(px * 7).toFixed(2)}deg`);
      karte.style.setProperty('--kx', `${(-py * 6).toFixed(2)}deg`);
    });
    karte.addEventListener('pointerleave', () => {
      karte.style.setProperty('--ky', '0deg');
      karte.style.setProperty('--kx', '0deg');
    });
  });
})();
