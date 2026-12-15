// Gemeinsamer Kern aller Fassungen: liest die Lage der Geräte aus dem CSS, rechnet die Haltung
// aus Zeiger und Scrollen und steuert, wann gezeichnet wird (nur bei Bedarf, nie außerhalb des Bildes).

const zahl = (stil, name) => parseFloat(stil.getPropertyValue(name)) || 0;
export const istRuhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Lage aus den CSS-Variablen von einstieg.css. Längen in CSS-Pixeln, Ursprung = Mitte der Bühne, y nach unten.
export function leseAufbau(buehne) {
  const raum = buehne.querySelector('.szene__raum');
  const W = raum.clientWidth, H = raum.clientHeight, cq = W / 100;
  const s = getComputedStyle(buehne);
  // Ausgeblendete Geräte (am Handy: die zwei Rechner Kontorhaus und Isarwave) gehören nicht zur Szene
  const geraete = [...buehne.querySelectorAll('.geraet')].filter(el => getComputedStyle(el).display !== 'none').map(el => {
    const g = getComputedStyle(el);
    const w = zahl(g, '--b') * cq, rahmen = w * zahl(g, '--rahmen');
    return {
      el, img: el.querySelector('img'),
      x: zahl(g, '--x') * cq, y: zahl(g, '--y') * cq, z: zahl(g, '--z') * cq,
      ry: zahl(g, '--ry'), rx: zahl(g, '--rx'),
      w, h: w / zahl(g, '--seite'), rahmen,
      ecke: parseFloat(g.borderTopLeftRadius) || 8,
      eckeInnen: parseFloat(getComputedStyle(el.querySelector('img')).borderTopLeftRadius) || 4,
    };
  });
  // Rand: Das Canvas ragt rundum über die Bühne hinaus, damit Geräte beim Drehen nicht an der Kante abgeschnitten werden
  const rand = Math.round(W * .25);
  return { W, H, rand, P: zahl(s, '--p') * cq, gx0: zahl(s, '--gx0'), gy0: zahl(s, '--gy0'), geraete };
}

// Haltung der Gruppe aus Zeiger (mx, my: −1 bis 1) und Scrollen (p: 0 bis 1). Am Handy halb so viel.
export function haltung(z, ruhiger) {
  const a = ruhiger ? .5 : 1;
  return {
    dgx: (-z.my * 4 + z.p * 9) * a,
    dgy: (z.mx * 7 - z.p * 7) * a,
    spreizung: z.p * .55 * a,
  };
}

// ---- Matrizen wie in CSS (Spalten-Reihenfolge, Punkt = M · v) ----
const rad = g => g * Math.PI / 180;
export function mal(a, b) {
  const o = new Float32Array(16);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k];
    o[i * 4 + j] = s;
  }
  return o;
}
const einheit = () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
const schieb = (x, y, z) => { const m = einheit(); m[12] = x; m[13] = y; m[14] = z; return m; };
const drehX = g => { const c = Math.cos(rad(g)), s = Math.sin(rad(g)); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
const drehY = g => { const c = Math.cos(rad(g)), s = Math.sin(rad(g)); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
const spiegelY = new Float32Array([1, 0, 0, 0, 0, -1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

// Modell-Matrix eines Geräts in WebGL-Lage (y nach oben): Gruppe · Gerät, wie die CSS-Transformation
export function geraetMatrix(aufbau, g, h) {
  const gruppe = mal(drehX(aufbau.gx0 + h.dgx), drehY(aufbau.gy0 + h.dgy));
  const eigen = mal(mal(schieb(g.x, g.y, g.z * (1 + h.spreizung)), drehY(g.ry)), drehX(g.rx));
  return mal(mal(spiegelY, mal(gruppe, eigen)), spiegelY);
}
// Kamera wie CSS-perspective: Betrachter im Abstand P vor der Bühne; das Bild ist rundum um den Rand größer,
// die Mitte bleibt gleich, deshalb liegt jeder Punkt genau dort, wo CSS ihn hinsetzt.
export const canvasMasse = a => ({ b: a.W + 2 * a.rand, h: a.H + 2 * a.rand });
export function legeCanvas(canvas, a) {
  const m = canvasMasse(a);
  Object.assign(canvas.style, { left: -a.rand + 'px', top: -a.rand + 'px', width: m.b + 'px', height: m.h + 'px', maxWidth: 'none' });
}
export function projektion(aufbau) {
  const { b: W, h: H } = canvasMasse(aufbau), { P } = aufbau, nah = P * .2, fern = P * 4;
  const f = 1 / Math.tan(Math.atan(H / 2 / P)), q = 1 / (nah - fern);
  const pro = new Float32Array([f * H / W, 0, 0, 0, 0, f, 0, 0, 0, 0, (nah + fern) * q, -1, 0, 0, 2 * nah * fern * q, 0]);
  return mal(pro, schieb(0, 0, -P));
}

// ---- Steuerung: Eingaben sammeln, weich nachführen, nur zeichnen, wenn sich etwas ändert ----
export function steuerung(buehne, zeichne, neuAufbauen) {
  const fein = matchMedia('(pointer: fine)').matches;
  const ruhiger = matchMedia('(max-width: 599px)').matches || !fein;
  const einstieg = buehne.closest('section') || buehne.parentElement;
  const ziel = { mx: 0, my: 0, p: 0 }, ist = { mx: 0, my: 0, p: 0 };
  let aktiv = false, sichtbar = true, raf = 0, zuletzt = 0, hoehe = einstieg.offsetHeight;

  const bild = t => {
    raf = 0;
    const dt = Math.min(.05, (t - zuletzt) / 1000) || .016; zuletzt = t;
    const k = 1 - Math.exp(-dt * 5);
    let rest = 0;
    for (const n in ist) { ist[n] += (ziel[n] - ist[n]) * k; rest = Math.max(rest, Math.abs(ziel[n] - ist[n])); }
    if (rest < .0005) Object.assign(ist, ziel);
    zeichne(haltung(ist, ruhiger));
    if (rest >= .0005) anstossen();
  };
  const anstossen = () => {
    if (!aktiv || !sichtbar || document.hidden || raf) return;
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
  const sicht = new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; sichtbar ? anstossen() : halt(); });
  const tab = () => (document.hidden ? halt() : anstossen());
  const groesse = new ResizeObserver(() => { hoehe = einstieg.offsetHeight; if (aktiv) { neuAufbauen?.(); zeichne(haltung(ist, ruhiger)); } });
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const ruhigWechsel = () => { if (ruhig.matches) { Object.assign(ziel, { mx: 0, my: 0, p: 0 }); Object.assign(ist, ziel); zeichne(haltung(ist, ruhiger)); steuer.anhalten(); } };

  const steuer = {
    ruhiger,
    starten() {
      if (aktiv || ruhig.matches) return;
      aktiv = true;
      if (fein) addEventListener('pointermove', zeiger, { passive: true });
      addEventListener('scroll', rollen, { passive: true });
      document.addEventListener('visibilitychange', tab);
      sicht.observe(buehne); groesse.observe(buehne);
      ruhig.addEventListener('change', ruhigWechsel);
      rollen();
      zeichne(haltung(ist, ruhiger));
    },
    anhalten() {
      aktiv = false; halt();
      removeEventListener('pointermove', zeiger); removeEventListener('scroll', rollen);
      document.removeEventListener('visibilitychange', tab);
      sicht.disconnect(); groesse.disconnect();
    },
    abbauen() { steuer.anhalten(); ruhig.removeEventListener('change', ruhigWechsel); },
  };
  return steuer;
}
