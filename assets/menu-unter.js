/* Untermenü „Leistungen“ im Menü: am Handy auf- und zuklappen, am Rechner immer offen
   (siehe assets/menu.css). Ohne JavaScript bleibt die Liste offen. */
(() => {
  document.querySelectorAll('.menu-gruppe').forEach((gruppe) => {
    const knopf = gruppe.querySelector('.menu-gruppe__auf');
    if (!knopf) return;
    gruppe.classList.add('ist-zu');
    knopf.addEventListener('click', () => {
      const auf = !gruppe.classList.toggle('ist-zu');
      knopf.setAttribute('aria-expanded', String(auf));
      knopf.setAttribute('aria-label', auf ? 'Leistungen zuklappen' : 'Leistungen aufklappen');
    });
  });
})();
