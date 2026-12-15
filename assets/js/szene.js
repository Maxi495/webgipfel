// webgipfel: 3D-Szene im Einstieg der Startseite (Fassung CSS-3D, übernommen aus stilprobe/3d-test).
// Wird von werkzeug/bauen.mjs über den Teil „einstieg-szene“ direkt in die Seite gesetzt (inline, type="module").
// Das Skript setzt nur drei Werte an der Gruppe: --dgx, --dgy (Neigung in Grad) und --spreizung (Tiefe).
// Sie sind in szene.css mit @property angemeldet (inherits: false), deshalb rechnet der Browser beim Bewegen
// nur die Gruppe neu und nicht jedes Gerät.
// Regeln: startet erst nach der ersten Anzeige (die Überschrift steht vorher), bei „Bewegung reduzieren“ gar nicht.
// Bewegt sich nur auf Maus (Rechner) und Scrollen, am Handy halb so viel und nur beim Scrollen.
// Kein Schweben im Leerlauf. Pause außerhalb des Bildes und in verdeckten Tabs.
const szeneBuehne = document.querySelector('[data-szene]');
const szeneRuhig = matchMedia('(prefers-reduced-motion: reduce)');
let szeneLaeuft = false;
if (szeneBuehne && !szeneRuhig.matches) requestAnimationFrame(() => requestAnimationFrame(() => szeneStarten(szeneBuehne)));
// Schaltet jemand „Bewegung reduzieren“ während des Besuchs wieder aus: Szene starten
szeneRuhig.addEventListener('change', () => { if (szeneBuehne && !szeneRuhig.matches && !szeneLaeuft) szeneStarten(szeneBuehne); });

function szeneStarten(buehne) {
  szeneLaeuft = true;
  const gruppe = buehne.querySelector('.szene-gruppe');
  const einstieg = buehne.closest('section') || buehne.parentElement;
  const fein = matchMedia('(pointer: fine)').matches;
  const ruhiger = matchMedia('(max-width: 599px)').matches || !fein;
  const anteil = ruhiger ? .5 : 1;
  const ziel = { mx: 0, my: 0, p: 0 }, ist = { mx: 0, my: 0, p: 0 };
  let sichtbar = true, raf = 0, zuletzt = 0, hoehe = einstieg.offsetHeight;

  // Haltung aus Zeiger (mx, my: -1 bis 1) und Scrollen (p: 0 bis 1)
  const zeichne = () => {
    gruppe.style.setProperty('--dgx', ((-ist.my * 4 + ist.p * 9) * anteil).toFixed(3));
    gruppe.style.setProperty('--dgy', ((ist.mx * 7 - ist.p * 7) * anteil).toFixed(3));
    gruppe.style.setProperty('--spreizung', (ist.p * .55 * anteil).toFixed(4));
  };
  // Weich nachführen; steht still, sobald das Ziel erreicht ist
  const bild = t => {
    raf = 0;
    const dt = Math.min(.05, (t - zuletzt) / 1000) || .016;
    zuletzt = t;
    const k = 1 - Math.exp(-dt * 5);
    let rest = 0;
    for (const n in ist) { ist[n] += (ziel[n] - ist[n]) * k; rest = Math.max(rest, Math.abs(ziel[n] - ist[n])); }
    if (rest < .0005) Object.assign(ist, ziel);
    zeichne();
    if (rest >= .0005) anstossen();
  };
  const anstossen = () => {
    if (!sichtbar || document.hidden || raf) return;
    if (!zuletzt || performance.now() - zuletzt > 100) zuletzt = performance.now();
    raf = requestAnimationFrame(bild);
  };
  const halt = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  const zeiger = e => {
    if (e.pointerType !== 'mouse') return;
    ziel.mx = e.clientX / innerWidth * 2 - 1;
    ziel.my = e.clientY / innerHeight * 2 - 1;
    anstossen();
  };
  const rollen = () => { ziel.p = Math.min(1, Math.max(0, scrollY / hoehe)); anstossen(); };
  const tab = () => (document.hidden ? halt() : anstossen());
  const sicht = new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; sichtbar ? anstossen() : halt(); });
  const groesse = new ResizeObserver(() => { hoehe = einstieg.offsetHeight || 1; rollen(); });
  // Schaltet jemand „Bewegung reduzieren“ während des Besuchs ein: zurück in die Ausgangslage und anhalten
  const ruhigWechsel = () => {
    if (!szeneRuhig.matches) return;
    halt();
    removeEventListener('pointermove', zeiger);
    removeEventListener('scroll', rollen);
    document.removeEventListener('visibilitychange', tab);
    sicht.disconnect(); groesse.disconnect();
    szeneRuhig.removeEventListener('change', ruhigWechsel);
    szeneLaeuft = false;
    for (const n of ['--dgx', '--dgy', '--spreizung']) gruppe.style.removeProperty(n);
  };

  if (fein) addEventListener('pointermove', zeiger, { passive: true });
  addEventListener('scroll', rollen, { passive: true });
  document.addEventListener('visibilitychange', tab);
  szeneRuhig.addEventListener('change', ruhigWechsel);
  sicht.observe(buehne);
  groesse.observe(einstieg);
  rollen();
  performance.mark('szene-live');
}
