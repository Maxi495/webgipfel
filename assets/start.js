/* Startseite: leichte 3D-Bewegung (siehe assets/start.css).
   Die Karten der Leistungen ([data-kipp]) kippen leicht zur Maus hin.
   Das 3D-Logo im Einstieg steuert assets/logo3d.js.
   Nur mit Maus und nur, wenn „Bewegung reduzieren“ nicht eingestellt ist. */
(() => {
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maus = matchMedia('(pointer: fine)').matches;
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
