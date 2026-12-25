/* Untermenü „Leistungen“ im Menü: Ein Klick auf „Leistungen“ klappt die Leistungen
   darunter auf, ein zweiter wieder zu (siehe assets/menu.css). Ohne JavaScript bleibt
   die Liste offen. */
(() => {
  document.querySelectorAll('.menu-gruppe').forEach((gruppe) => {
    const knopf = gruppe.querySelector('.menu-gruppe__kopf');
    if (!knopf) return;
    gruppe.classList.add('ist-zu');
    knopf.addEventListener('click', () => {
      const auf = !gruppe.classList.toggle('ist-zu');
      knopf.setAttribute('aria-expanded', String(auf));
    });
  });
})();
