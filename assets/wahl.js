/* Wechsel über den Umschalter oben (.wg-wahl): Die Seite blendet über, der Umschalter bleibt stehen, der Kopf der
   neuen Seite ist sofort da. Alle anderen Wege bleiben, wie sie sind. Muss im <head> stehen, sonst kommt es zu spät. */
(() => {
  const gruppen = [['webdesign', 'landing-pages', 'onlineshops'], ['seo', 'werbeanzeigen'], ['logo', 'inhalte']];
  const name = u => new URL(u, location.href).pathname.split('/').pop().replace('.html', '');
  const ich = name(location.href), gruppe = gruppen.find(g => g.includes(ich)) || [];
  const nachbar = u => !!u && name(u) !== ich && gruppe.includes(name(u));
  const html = document.documentElement;   // wg-wechselt: nur während des Wechsels, wg-gewechselt: bleibt auf der neuen Seite
  const eigener = ich === 'seo' || ich === 'werbeanzeigen';   // haben einen eigenen Übergang von der Startseite
  addEventListener('pagereveal', e => {
    if (!e.viewTransition) return;
    if (nachbar(window.navigation?.activation?.from?.url || document.referrer)) {
      html.classList.add('wg-gewechselt', 'wg-wechselt');
      e.viewTransition.finished.finally(() => html.classList.remove('wg-wechselt'));
    } else if (!eigener) e.viewTransition.skipTransition();
  });
  addEventListener('pageswap', e => {
    if (!e.viewTransition) return;
    if (nachbar(e.activation?.entry?.url)) html.classList.add('wg-wechselt');
    else if (!eigener) e.viewTransition.skipTransition();
  });
  addEventListener('pageshow', e => { if (e.persisted) html.classList.remove('wg-wechselt'); });   // zurück aus dem Zwischenspeicher
  // Nachbarseite schon beim Zeigen auf den Umschalter holen (Browser ohne Unterstützung überspringen das)
  if (HTMLScriptElement.supports?.('speculationrules')) {
    const s = document.createElement('script'); s.type = 'speculationrules';
    s.textContent = JSON.stringify({ prefetch: [{ where: { selector_matches: '.wg-wahl a' }, eagerness: 'moderate' }] });
    document.head.append(s);
  }
})();
