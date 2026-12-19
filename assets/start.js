/* Startseite: leichte 3D-Bewegung (siehe assets/start.css).
   Die Karten der Leistungen ([data-kipp]) kippen leicht zur Maus hin.
   Das 3D-Logo im Einstieg steuert assets/logo3d.js.
   Nur mit Maus und nur, wenn „Bewegung reduzieren“ nicht eingestellt ist. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maus = matchMedia('(pointer: fine)').matches;
  if (ruhig) return;

  // Karten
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
