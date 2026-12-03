/* =====================================================================
   webgipfel – Intro der Startseite

   Die Wortmarke „webgipfel." baut sich als kleine 3D-Szene auf Weiß auf:
   Der Berg wächst aus der Fläche, die Buchstaben werden gesetzt, der blaue
   Punkt springt als Ball an seinen Platz. Nach knapp drei Sekunden steht
   das Logo, dann erscheint das Menü (Klasse „intro-done" am <html>).

   Eigener WebGL2-Code ohne Bibliothek: Die Buchstaben entstehen aus den
   Umrissen der Inter Tight (Tabelle GLYPHS, erzeugt mit .scratch/glyphs.swift),
   werden mit runder Kante in die Tiefe gezogen und mit weichen Schatten
   beleuchtet. Ohne WebGL2 steht die flache Wortmarke da; wer Bewegung
   reduziert hat, sieht gleich das fertige Bild.

   Zum Ausprobieren in der Konsole:  wgIntro.play()  ·  wgIntro.seek(1.5)
   ===================================================================== */
(() => {
  'use strict';

  const stage = document.querySelector('[data-intro]');
  if (!stage) return;
  const canvas = stage.querySelector('canvas');
  const root = document.documentElement;
  root.classList.add('intro-live');      // das Skript läuft: Das Menü kommt von hier aus, nicht über die Notlösung im Stylesheet

  /* ---------- Ende des Aufbaus: Menü einblenden, Cookie-Fenster darf kommen ---------- */
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    root.classList.add('intro-done');
    dispatchEvent(new Event('wg:intro-done'));
  };
  const giveUp = () => { root.classList.add('intro-flat'); finish(); };      // Ersatz: flache Wortmarke

  // Das kleine Logo der Kopfzeile kommt erst, wenn die Bühne aus dem Bild läuft
  new IntersectionObserver(([e]) => root.classList.toggle('intro-past', e.intersectionRatio < .3), { threshold: [0, .3, .6] }).observe(stage);

  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, depth: true, stencil: false });
  if (!gl) return giveUp();

  /* =====================================================================
     Maße und Ablauf (Längen in em der Wortmarke, Zeiten in Sekunden)
     ===================================================================== */
  const DEPTH = .21;            // Tiefe der Buchstaben
  const BEVEL = .026;           // Radius der runden Kante
  const TRACK = 0;              // Laufweite (das flache Logo ist enger gesetzt; in 3D braucht es Luft)
  const BALL = .086;            // Radius des Punkts

  const MOUNT_AT = 0;           // der Berg beginnt zu wachsen
  const FIRST = .2, GAP = .1, FALL = .34;      // erster Buchstabe, Abstand, Fallzeit
  const DOT_AT = 1.48;          // der Punkt fällt
  const UI_AT = 2.8;            // Menü erscheint
  const END = 3.4;              // alles steht

  const INK = [.0055, .0125, .029];      // #0e1a2b, leicht angehoben
  const BLUE = [.0137, .1022, .381];     // #1f5aa6
  const ROCK = [.69, .725, .78];         // Fels: kühles Nebelgrau
  const SNOW = [.86, .90, .96];          // Schneekappe: fast weiß, im Schatten Gletschereis
  const SUN = [-.384, .743, .548];       // Richtung zum Licht: vorn links oben

  /* GLYPHS: Zeichen, Stiftposition, Umriss (1000 Einheiten = 1 em) */
  const GLYPHS = [
    ['w', 0, 'M378.9 418.9L386.7 418.9L506.8 0L588.9 0L754.9 545.9L667 545.9L548.8 128.9L543 128.9L428.7 545.9L338.9 545.9L222.7 127.9L216.8 127.9L98.6 545.9L10.7 545.9L176.8 0L258.8 0Z'],
    ['e', 747.6, 'M381.8 5.6C411.5 17.2 436.3 33.3 456.3 54C476.3 74.6 490.6 98.6 499 126L418 149.4C411.1 130.5 401.2 114.7 388.2 101.8C375.2 88.9 359.7 79.3 341.8 73C323.9 66.7 304 63.5 282.2 63.5C248.4 63.5 218.6 70.9 192.9 85.7C167.2 100.5 147.1 122.2 132.8 150.9C119.9 176.8 112.8 207.8 111.6 244.1L507.8 244.1L507.8 280.3C507.8 331.1 501 373.9 487.3 408.7C473.6 443.5 455.3 471.5 432.4 492.7C409.4 513.8 384 529.1 356 538.6C328 548 299.8 552.7 271.5 552.7C222.3 552.7 179.4 540.7 142.8 516.6C106.2 492.5 77.8 459.1 57.6 416.5C37.4 373.9 27.3 324.5 27.3 268.6C27.3 212.9 37.6 164 58.1 121.8C78.6 79.7 108 46.9 146.2 23.4C184.5 0 229.8 -11.7 282.2 -11.7C319 -11.7 352.2 -5.9 381.8 5.6ZM111.7 316.4C113.2 341.9 119.5 366 130.4 388.7C143.1 415 161.4 436.4 185.3 452.9C209.2 469.3 238 477.5 271.5 477.5C305 477.5 333.1 469.4 355.7 453.1C378.3 436.8 395.3 414.6 406.7 386.2C415.2 365.2 420.5 341.9 422.7 316.4Z'],
    ['b', 1280.8, 'M423.3 22.9C458.2 46.1 485.4 78.9 504.9 121.3C524.4 163.8 534.2 213.9 534.2 271.5C534.2 328.8 524.3 378.5 504.6 420.7C484.9 462.8 457.7 495.4 422.9 518.3C388 541.3 347.7 552.7 301.8 552.7C266.3 552.7 238.1 546.9 217.3 535.2C196.5 523.4 180.5 510.2 169.4 495.4C158.4 480.6 149.7 468.4 143.6 459L136.7 459L136.7 727.5L53.7 727.5L53.7 0L133.8 0L133.8 84L143.6 84C149.7 74.2 158.5 61.8 169.9 46.6C181.3 31.5 197.6 18 218.8 6.1C239.9 -5.8 267.9 -11.7 302.7 -11.7C348.3 -11.7 388.5 -0.2 423.3 22.9ZM206.8 90.1C183.5 107.8 165.9 132.4 153.8 163.8C141.8 195.2 135.7 231.4 135.7 272.5C135.7 313.5 141.7 349.4 153.6 380.1C165.4 410.9 182.9 434.8 206.1 451.9C229.2 469 257.8 477.5 292 477.5C327.5 477.5 356.9 468.4 380.1 450.2C403.4 432 420.9 407.4 432.6 376.5C444.3 345.5 450.2 310.9 450.2 272.5C450.2 233.7 444.3 198.6 432.4 167C420.5 135.4 402.8 110.3 379.4 91.6C356 72.8 326.8 63.5 292 63.5C258.5 63.5 230.1 72.3 206.8 90.1Z'],
    ['g', 1842.3, 'M415.3 -193.2C453.9 -178.1 484.2 -155.3 506.4 -124.7C528.6 -94 539.6 -55.5 539.6 -9L539.6 545.9L413.9 545.9L413.9 455.5L407 455.5C400.5 468.6 391 482.7 378.6 497.8C366.2 512.9 349.6 525.9 328.8 536.6C308 547.4 281.5 552.7 249.4 552.7C207.4 552.7 169.4 542 135.3 520.6C101.1 499.1 74 467.7 54 426.3C33.9 384.9 23.8 334.2 23.8 274.2C23.8 215.1 33.9 165.8 54 126.4C74 86.9 101 57.3 135 37.6C168.9 17.9 206.8 8 248.6 8C280 8 306.1 12.7 326.9 22.2C347.7 31.7 364.4 43.4 377.1 57.3C389.8 71.2 399.2 84.7 405.5 97.9L412.5 97.9L412.5 -5.5C412.5 -45.6 400.5 -74.4 376.6 -92.1C352.7 -109.7 322.5 -118.6 285.9 -118.6C260.2 -118.6 238.9 -115.1 222 -108.1C205.1 -101.1 191.6 -92.4 181.5 -81.8C171.5 -71.2 163.9 -60.5 158.6 -49.8L43.4 -77.9C54.9 -116.2 80.5 -148.8 120.2 -175.6C159.8 -202.4 214.3 -215.8 283.6 -215.8C332.8 -215.8 376.7 -208.3 415.3 -193.2ZM213.5 129.6C194.1 143.4 179.6 162.8 169.8 187.8C160 212.9 155.1 242.1 155.1 275.4C155.1 308.3 159.9 337.7 169.6 363.6C179.3 389.5 193.8 409.9 213 424.9C232.3 440 256.1 447.5 284.6 447.5C312.4 447.5 335.8 440.2 354.9 425.8C374 411.4 388.5 391.3 398.3 365.6C408.2 339.9 413.1 309.8 413.1 275.4C413.1 223.3 401.9 182.6 379.6 153.1C357.3 123.7 325.7 109 284.6 109C256.5 109 232.8 115.9 213.5 129.6Z'],
    ['i', 2429.4, 'M164.1 643.1C178.7 656.7 186 673.3 186 692.9C186 712.1 178.7 728.5 164.1 742.2C149.4 755.9 132 762.7 111.8 762.7C91.3 762.7 73.7 755.9 59.1 742.2C44.4 728.5 37.1 711.9 37.1 692.4C37.1 673.2 44.4 656.7 59.1 643.1C73.7 629.4 91.3 622.6 111.8 622.6C132 622.6 149.4 629.4 164.1 643.1ZM175.8 545.9L47.4 545.9L47.4 0L175.8 0Z'],
    ['p', 2652.6, 'M175.8 86.3L181.1 86.3C187.8 73 197.3 59 209.8 44.1C222.2 29.2 238.8 16.5 259.5 6C280.2 -4.5 306.1 -9.8 337.1 -9.8C380.1 -9.8 418.5 1.2 452.4 23.2C486.4 45.2 513.1 77.3 532.6 119.3C552.1 161.3 561.9 212.2 561.9 271.9C561.9 332.7 551.9 384 531.9 425.7C511.9 467.5 484.9 499.1 451.1 520.6C417.2 542 379.3 552.7 337.3 552.7C305.2 552.7 278.8 547.4 258.2 536.6C237.6 525.9 221.2 512.9 209.1 497.8C197 482.7 187.6 468.6 181.1 455.5L173.2 455.5L173.2 545.9L47.5 545.9L47.5 -204.1L175.8 -204.1ZM232.1 117.8C212.9 132.7 198.3 153.4 188.3 179.9C178.3 206.5 173.2 237.3 173.2 272.5C173.2 307.9 178.2 338.7 188.1 364.9C198.1 391.1 212.6 411.4 231.6 425.8C250.7 440.2 274.1 447.5 301.8 447.5C330.3 447.5 354.1 439.9 373.1 424.8C392.1 409.7 406.4 389 416.1 362.7C425.8 336.4 430.7 306.3 430.7 272.5C430.7 238.5 425.8 208.2 416 181.5C406.2 154.8 391.7 133.8 372.7 118.5C353.6 103.2 329.9 95.5 301.8 95.5C274.5 95.5 251.3 102.9 232.1 117.8Z'],
    ['f', 3238.4, 'M211.1 446.1L324.8 446.1L324.8 545.9L211.1 545.9L211.1 588.1C211.1 609.5 216.2 626 226.3 637.6C236.4 649.3 253.5 655.1 277.3 655.1C287.8 655.1 297 654.2 305.1 652.4C313.2 650.6 320 648.8 325.4 647.1L351.4 746.7C343.2 749.5 330.5 752.7 313.1 756.3C295.8 759.9 275.8 761.7 253.3 761.7C222 761.7 193.5 755.7 167.7 743.6C141.9 731.4 121.4 713.2 106.1 688.9C90.8 664.5 83.2 634 83.2 597.3L83.2 545.9L2.7 545.9L2.7 446.1L83.2 446.1L83.2 0L211.1 0Z'],
    ['e', 3559.5, 'M401.7 8.5C434.3 21.5 461.2 39.8 482.3 63.3C503.3 86.9 517.6 114.4 525.2 145.9L405.1 160C399.4 144.6 391.1 131.6 380.2 121C369.2 110.5 356.2 102.5 341.1 97.2C326 91.9 309.2 89.3 290.8 89.3C263.1 89.3 238.7 95.5 217.7 107.9C196.6 120.3 180.3 138.2 168.7 161.8C158.2 183 152.4 208.3 151.4 237.5L531.3 237.5L531.3 277.1C531.3 325.1 524.6 366.4 511.3 401.1C498 435.8 479.8 464.3 456.5 486.7C433.2 509.1 406.5 525.7 376.4 536.5C346.2 547.3 314.4 552.7 280.9 552.7C228.8 552.7 183.6 540.8 145.1 517C106.6 493.2 76.7 460 55.6 417.6C34.4 375.1 23.8 325.8 23.8 269.7C23.8 212.8 34.5 163.2 55.8 121.1C77 79.1 107.6 46.5 147.4 23.5C187.2 0.6 234.5 -10.9 289.3 -10.9C331.5 -10.9 369 -4.4 401.7 8.5ZM151.9 323.8C153.5 344.4 158.4 363.3 166.5 380.6C176.7 402.4 191.6 419.9 211 433C230.4 446 254 452.5 281.6 452.5C309.3 452.5 332.5 446.1 351.1 433.1C369.8 420.2 383.8 402.1 393.3 379.1C400 362.6 404.3 344.2 406.2 323.8Z'],
    ['l', 4112.6, 'M175.8 727.5L47.5 727.5L47.5 0L175.8 0Z'],
    ['.', 4335.8, 'M196.9 14.4C212.1 29.5 219.7 47.9 219.7 69.8C219.7 91.7 212.1 110.2 196.9 125.2C181.7 140.3 163.1 147.9 141.1 147.9C119.1 147.9 100.5 140.3 85.3 125.2C70.1 110.2 62.5 91.7 62.5 69.8C62.5 47.9 70.1 29.5 85.3 14.4C100.5 -0.7 119.1 -8.2 141.1 -8.2C163.1 -8.2 181.7 -0.7 196.9 14.4Z']
  ];

  /* =====================================================================
     Geometrie
     ===================================================================== */
  // Umriss → geschlossene Punktzüge
  const flatten = (d, tol) => {
    const out = []; let c, x = 0, y = 0;
    d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, k, s) => {
      const n = s.trim().split(/[ ,]+/).map(v => v / 1000);
      if (k === 'M') { c = [[x = n[0], y = n[1]]]; out.push(c); }
      else if (k === 'L') c.push([x = n[0], y = n[1]]);
      else if (k === 'Q' || k === 'C') {
        const p = k === 'Q'
          ? [x, y, x + (n[0] - x) * 2 / 3, y + (n[1] - y) * 2 / 3, n[2] + (n[0] - n[2]) * 2 / 3, n[3] + (n[1] - n[3]) * 2 / 3, n[2], n[3]]
          : [x, y, n[0], n[1], n[2], n[3], n[4], n[5]];
        const bend = Math.max(Math.hypot(p[0] - 2 * p[2] + p[4], p[1] - 2 * p[3] + p[5]), Math.hypot(p[2] - 2 * p[4] + p[6], p[3] - 2 * p[5] + p[7]));
        const seg = Math.min(40, Math.max(1, Math.ceil(Math.sqrt(.75 * bend / tol))));
        for (let i = 1; i <= seg; i++) {
          const t = i / seg, u = 1 - t, a = u * u * u, b = 3 * u * u * t, e = 3 * u * t * t, f = t * t * t;
          c.push([a * p[0] + b * p[2] + e * p[4] + f * p[6], a * p[1] + b * p[3] + e * p[5] + f * p[7]]);
        }
        x = p[6]; y = p[7];
      }
    });
    // doppelte Punkte entfernen (auch den Schlusspunkt, der wieder auf dem Anfang liegt)
    return out.map(c => c.filter((p, i) => { const q = c[(i + 1) % c.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-5; })).filter(c => c.length > 2);
  };

  const area = c => { let a = 0; for (let i = 0, n = c.length; i < n; i++) { const p = c[i], q = c[(i + 1) % n]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
  const inside = (p, c) => {
    let r = false;
    for (let i = 0, n = c.length, j = n - 1; i < n; j = i++) {
      const a = c[i], b = c[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) r = !r;
    }
    return r;
  };
  // Punktzüge zu Flächen ordnen: außen gegen den Uhrzeigersinn, Löcher im Uhrzeigersinn
  const group = cs => {
    const depth = cs.map((c, i) => cs.reduce((d, o, j) => d + (i !== j && inside(c[0], o) ? 1 : 0), 0));
    const shapes = [];
    cs.forEach((c, i) => { if (depth[i] % 2 === 0) { if (area(c) < 0) c.reverse(); shapes.push({ outer: c, holes: [], size: Math.abs(area(c)) }); } });
    shapes.sort((a, b) => a.size - b.size);
    cs.forEach((c, i) => { if (depth[i] % 2) { if (area(c) > 0) c.reverse(); const s = shapes.find(s => inside(c[0], s.outer)); if (s) s.holes.push(c); } });
    return shapes;
  };

  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const hits = (p, q, a, b) => cross(p, q, a) * cross(p, q, b) < 0 && cross(a, b, p) * cross(a, b, q) < 0;
  const same = (a, b) => a[0] === b[0] && a[1] === b[1];

  // Fläche mit Löchern in Dreiecke teilen (Ohren abschneiden)
  const triangulate = (pts, rings) => {
    let poly = rings[0].slice();
    const edges = [];
    rings.forEach(r => r.forEach((v, i) => edges.push([v, r[(i + 1) % r.length]])));
    rings.slice(1).forEach(h => {
      // Loch über die kürzeste freie Verbindung an den Rand hängen
      const pairs = [];
      h.forEach((hv, hi) => poly.forEach((pv, pi) => pairs.push([(pts[hv][0] - pts[pv][0]) ** 2 + (pts[hv][1] - pts[pv][1]) ** 2, hi, pi])));
      pairs.sort((a, b) => a[0] - b[0]);
      const free = pairs.find(([, hi, pi]) => { const hv = h[hi], pv = poly[pi]; return !edges.some(e => e[0] !== hv && e[1] !== hv && e[0] !== pv && e[1] !== pv && hits(pts[hv], pts[pv], pts[e[0]], pts[e[1]])); }) || pairs[0];
      const [, hi, pi] = free;
      edges.push([h[hi], poly[pi]]);
      poly.splice(pi + 1, 0, ...h.slice(hi), ...h.slice(0, hi), h[hi], poly[pi]);
    });
    const out = [], P = i => pts[poly[i]];
    let guard = poly.length * poly.length + 99, k = 0;
    while (poly.length > 3 && guard-- > 0) {
      const n = poly.length; k %= n;
      const i0 = (k + n - 1) % n, i2 = (k + 1) % n, a = P(i0), b = P(k), c = P(i2), ar = cross(a, b, c);
      let ear = ar > 1e-12;
      if (ear) for (let m = 0; m < n; m++) {
        if (m === i0 || m === k || m === i2) continue;
        const p = P(m);
        if (same(p, a) || same(p, b) || same(p, c)) continue;
        if (cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0) { ear = false; break; }
      }
      if (ear) { out.push(poly[i0], poly[k], poly[i2]); poly.splice(k, 1); }
      else if (Math.abs(ar) <= 1e-12) poly.splice(k, 1);          // entartete Ecke fällt ohne Dreieck weg
      else k++;
    }
    if (poly.length === 3) out.push(poly[0], poly[1], poly[2]);
    return out;
  };

  // Flächen in die Tiefe ziehen, vorn und hinten mit runder Kante
  const CREASE = Math.cos(28 * Math.PI / 180);
  const solid = (shapes, D, r, K) => {
    const P = [], N = [], I = [];
    const add = (x, y, z, a, b, c) => { P.push(x, y, z); N.push(a, b, c); };
    const zf = D / 2, prof = [];
    // Profil: vordere Deckfläche → runde Kante → Wand → runde Kante → Rückseite  [Einzug, z, Anteil Seite, Anteil Tiefe]
    for (let j = 0; j <= K; j++) { const t = (1 - j / K) * Math.PI / 2; prof.push([r * (1 - Math.cos(t)), zf - r + r * Math.sin(t), Math.cos(t), Math.sin(t)]); }
    for (let j = 0; j <= K; j++) { const t = j / K * Math.PI / 2; prof.push([r * (1 - Math.cos(t)), -zf + r - r * Math.sin(t), Math.cos(t), -Math.sin(t)]); }
    for (const s of shapes) {
      const rings = [s.outer, ...s.holes], cap = [], capRings = [];
      // je Punkt: Gehrung (nach außen) und die Normalen der beiden angrenzenden Kanten
      const infos = rings.map(c => c.map((p, i) => {
        const n = c.length, a = c[(i + n - 1) % n], b = c[(i + 1) % n];
        let ax = p[0] - a[0], ay = p[1] - a[1], bx = b[0] - p[0], by = b[1] - p[1], l = Math.hypot(ax, ay);
        ax /= l; ay /= l; l = Math.hypot(bx, by); bx /= l; by /= l;
        const n0 = [ay, -ax], n1 = [by, -bx], dot = n0[0] * n1[0] + n0[1] * n1[1], k = 1 / Math.max(1 + dot, .4);
        const m = [(n0[0] + n1[0]) * k, (n0[1] + n1[1]) * k];
        if (dot > CREASE) { const sl = Math.hypot(n0[0] + n1[0], n0[1] + n1[1]), ns = [(n0[0] + n1[0]) / sl, (n0[1] + n1[1]) / sl]; return [m, ns, ns]; }
        return [m, n0, n1];             // harte Ecke: zwei Normalen
      }));
      // Die Kante wird nie breiter als knapp die halbe Strichstärke an dieser Stelle (dünne Übergänge wie im „b"):
      // Strahl vom Punkt nach innen bis zum gegenüberliegenden Rand, danach entlang des Umrisses geglättet
      const room = rings.map((c, ci) => {
        const f = c.map((p, i) => {
          const m = infos[ci][i][0], ml = Math.hypot(m[0], m[1]), dx = -m[0] / ml, dy = -m[1] / ml;
          let t = Infinity;
          rings.forEach((o, oi) => {
            for (let k = 0, n = o.length; k < n; k++) {
              const k1 = (k + 1) % n;
              if (oi === ci && (k === i || k1 === i)) continue;
              const a = o[k], ex = o[k1][0] - a[0], ey = o[k1][1] - a[1], den = dx * ey - dy * ex;
              if (Math.abs(den) < 1e-12) continue;
              const u = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den, w = ((a[0] - p[0]) * dy - (a[1] - p[1]) * dx) / den;
              if (u > 1e-6 && w >= 0 && w <= 1 && u < t) t = u;
            }
          });
          return Math.min(1, .42 * t / ml / r);
        });
        const n = c.length, step = (i, j) => { f[i] = Math.min(f[i], f[j] + .6 * Math.hypot(c[i][0] - c[j][0], c[i][1] - c[j][1]) / r); };
        for (let pass = 0; pass < 2; pass++) { for (let i = 0; i < n; i++) step(i, (i + n - 1) % n); for (let i = n - 1; i >= 0; i--) step(i, (i + 1) % n); }
        return f;
      });
      rings.forEach((c, ci) => {
        const n = c.length, inf = infos[ci], fit = room[ci], base = P.length / 3;
        for (const q of prof) c.forEach((p, i) => {
          const [m, na, nb] = inf[i], x = p[0] - m[0] * q[0] * fit[i], y = p[1] - m[1] * q[0] * fit[i];
          add(x, y, q[1], na[0] * q[2], na[1] * q[2], q[3]);
          add(x, y, q[1], nb[0] * q[2], nb[1] * q[2], q[3]);
        });
        for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < n; i++) {
          const a = base + (j * n + i) * 2 + 1, b = base + (j * n + (i + 1) % n) * 2, e = a + n * 2, f = b + n * 2;
          I.push(a, e, b, b, e, f);
        }
        capRings.push(c.map((p, i) => cap.push([p[0] - inf[i][0][0] * r * fit[i], p[1] - inf[i][0][1] * r * fit[i]]) - 1));
      });
      const tri = triangulate(cap, capRings);
      solid.missing = (solid.missing || 0) + (cap.length + 2 * s.holes.length - 2) - tri.length / 3;      // 0 = lückenlos (Kontrolle)
      for (const z of [zf, -zf]) {
        const base = P.length / 3;
        cap.forEach(p => add(p[0], p[1], z, 0, 0, z > 0 ? 1 : -1));
        for (const t of tri) I.push(base + t);
      }
    }
    // Umlaufsinn angleichen: jede Fläche zeigt mit der Vorderseite nach außen
    for (let i = 0; i < I.length; i += 3) {
      const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3;
      const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nx * (N[a] + N[b] + N[c]) + ny * (N[a + 1] + N[b + 1] + N[c + 1]) + nz * (N[a + 2] + N[b + 2] + N[c + 2]) < 0) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; }
    }
    return { P, N, I };
  };

  // Kugel, die auf dem Boden aufliegt (Drehpunkt = Auflagepunkt)
  const sphere = (r, U, V) => {
    const P = [], N = [], I = [];
    for (let v = 0; v <= V; v++) for (let u = 0; u <= U; u++) {
      const a = v / V * Math.PI, b = u / U * Math.PI * 2, x = Math.sin(a) * Math.cos(b), y = Math.cos(a), z = Math.sin(a) * Math.sin(b);
      P.push(x * r, y * r + r, z * r); N.push(x, y, z);
    }
    for (let v = 0; v < V; v++) for (let u = 0; u < U; u++) { const a = v * (U + 1) + u, b = a + U + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    return { P, N, I };
  };

  // Berg: zwei Gipfel aus wenigen großen Flächen, wie im Favicon. Von jedem Gipfel läuft ein Grat nach vorn
  // und trennt die helle linke Flanke von der schattigen rechten. Statt einer Normale trägt jeder Punkt
  // den Farbton (0 Fels, 1 Schnee) und seinen Startversatz beim Wachsen.
  const mountain = () => {
    const v = {
      a: [-1.72, 0, -.10], b: [-1.24, 0, .56], c: [-.50, 0, .96], d: [.04, 0, .62], e: [.72, 0, 1.00], f: [1.34, 0, .50], g: [1.76, 0, -.20],
      h: [1.10, 0, -.90], i: [0, 0, -1.10], j: [-1.10, 0, -.90],
      A: [-1.16, .66, .02], L: [-.58, .72, .52], V: [-.04, .46, .30], R: [.56, 1.02, .50],     // Schulter links, Grat, Rinne, Grat
      G: [.92, 1.28, -.06], H: [1.24, .94, .04],                                               // Schultern rechts
      P: [-.66, 1.44, -.06], S: [-.14, .92, -.10], T: [.46, 1.96, -.12]                        // Nebengipfel, Sattel, Hauptgipfel
    };
    const faces = 'abA AbL ALP bcL PLV PVS LcV cdV SVR TSR VdR deR TRG GRH HRf Hfg Ref Aaj PAj Pji PiS SiT Tih ThG GhH Hhg'.split(' ');
    const snow = { PA: .44, PL: .22, PV: .30, PS: .50, Pj: .25, Pi: .25, TS: .38, TR: .26, TG: .60, Th: .22, Ti: .22 };   // Schneegrenze je Grat
    const P = [], N = [];
    const tri = (pts, tone) => pts.forEach(p => { P.push(p[0], p[1], p[2]); N.push(tone, .30 * Math.min(Math.max((p[0] + 1.72) / 3.5, 0), 1) + .08 * p[1] / 1.96, 0); });
    const cut = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    faces.forEach((f, n) => {
      const top = [...f].find(k => 'PT'.includes(k)), rest = [...f].filter(k => k !== top);
      if (!top || !(top + rest[0] in snow) || !(top + rest[1] in snow)) return tri([...f].map(k => v[k]), 0);
      // Schneekappe: an beiden Graten abschneiden, dazwischen ein Zacken nach unten oder oben
      const A = v[top], x = v[rest[0]], y = v[rest[1]], cx = cut(A, x, snow[top + rest[0]]), cy = cut(A, y, snow[top + rest[1]]);
      const m = cut(A, cut(cx, cy, .5), n % 2 ? 1.34 : .68);
      tri([A, cx, m], 1); tri([A, m, cy], 1);
      tri([cx, x, m], 0); tri([x, y, m], 0); tri([y, cy, m], 0);
    });
    return { P, N };
  };

  /* =====================================================================
     WebGL
     ===================================================================== */
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\n' + src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) + '\n' + src);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const loc = {}, at = n => n in loc ? loc[n] : (loc[n] = gl.getUniformLocation(p, n));
    const api = {
      use() { gl.useProgram(p); return api; },
      tex(n, unit) { gl.uniform1i(at(n), unit); return api; },
      set(n, v) {
        const l = at(n);
        if (typeof v === 'number') gl.uniform1f(l, v);
        else if (v.length === 16) gl.uniformMatrix4fv(l, false, v);
        else if (v.length === 9) gl.uniformMatrix3fv(l, false, v);
        else gl['uniform' + v.length + 'fv'](l, v);
        return api;
      }
    };
    return api;
  };

  const V_WORLD = `
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNor;
uniform mat4 uModel, uVP;
uniform float uKind, uGrow;
vec4 world() {
  vec3 p = aPos;
  if (uKind > .5) {                       // Berg: jeder Punkt wächst mit leichtem Überschwingen aus dem Boden
    float t = clamp((uGrow - aNor.y) / .95, 0., 1.) - 1.;
    p.y *= 1. + 2.1 * t * t * t + 1.1 * t * t;
  }
  return uModel * vec4(p, 1.);
}`;

  // Weicher Schatten: erst den mittleren Abstand der Schattenwerfer suchen, dann je nach Abstand breiter filtern
  const F_SHADOW = `
precision highp float;
precision highp sampler2DShadow;
uniform highp sampler2DShadow uShadow;
uniform highp sampler2D uDepth;
uniform mat4 uLightVP;
uniform vec3 uSoft;
uniform vec2 uAsp;
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec2 disc(float i, float n, float a) { float r = sqrt((i + .5) / n), t = i * 2.3999632 + a; return r * vec2(cos(t), sin(t)); }
float shade(vec3 p, vec3 n, float push) {
  vec4 l = uLightVP * vec4(p + n * push, 1.);
  vec3 s = l.xyz * .5 + .5;
  if (s.z > 1. || s.x < 0. || s.x > 1. || s.y < 0. || s.y > 1.) return 1.;
  float a = ign(gl_FragCoord.xy) * 6.2831853, sum = 0., cnt = 0.;
  for (int i = 0; i < 12; i++) {
    float z = texture(uDepth, s.xy + disc(float(i), 12., a) * uSoft.z * uAsp).r;
    if (z < s.z - .0004) { sum += z; cnt += 1.; }
  }
  if (cnt < .5) return 1.;
  float rad = max((s.z - sum / cnt) * uSoft.x, uSoft.y), lit = 0.;
  for (int i = 0; i < 24; i++) lit += texture(uShadow, vec3(s.xy + disc(float(i), 24., a + 1.7) * rad * uAsp, s.z - .0004));
  return lit / 24.;
}`;

  let depthProg, aoProg, blurProg, floorProg, mainProg;
  let shadowFb, shadowTex, cmpSampler, rawSampler, aoFb, aoTex, tmpFb, tmpTex, floorVao, emptyVao;
  const SM = Math.min(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 2) < 1000 ? 1024 : 2048;      // Schattenkarte: am Handy reicht die halbe Kantenlänge
  const AW = 512, AH = 256;
  const things = [], letters = [];
  let ball, inkLeft = 0, inkRight = 0;

  const upload = (m) => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    [m.P, m.N].forEach((data, loc) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
    });
    if (m.I) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(m.I), gl.STATIC_DRAW); }
    gl.bindVertexArray(null);
    return { vao, count: m.I ? m.I.length : m.P.length / 3, indexed: !!m.I, model: new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), normal: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]) };
  };

  const build = () => {
    things.length = letters.length = 0;

    /* ---- Programme ---- */
    depthProg = program(V_WORLD + 'void main() { gl_Position = uVP * world(); }', 'precision mediump float; void main() {}');
    // Blick von unten: Wie nah ist die Unterseite am Boden? (Innenflächen = Körper steht auf oder im Boden)
    aoProg = program(V_WORLD + 'out float vY; void main() { vec4 w = world(); vY = w.y; gl_Position = uVP * w; }',
      'precision highp float; in float vY; uniform float uKind; out vec4 o; void main() { if (vY < 0.) discard; o = vec4(uKind > .5 || gl_FrontFacing ? exp(-vY * 7.) : 1.); }');
    blurProg = program('void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }',
      `precision mediump float; uniform sampler2D uTex; uniform vec2 uDir; out vec4 o;
void main() {
  vec2 uv = gl_FragCoord.xy / vec2(textureSize(uTex, 0));
  float s = 0., w = 0.;
  for (int i = -6; i <= 6; i++) { float g = exp(-float(i * i) / 18.); s += textureLod(uTex, uv + uDir * float(i), 0.).r * g; w += g; }
  o = vec4(s / w);
}`);
    floorProg = program('layout(location=0) in vec3 aPos; uniform mat4 uVP; out vec3 vPos; void main() { vPos = aPos; gl_Position = uVP * vec4(aPos, 1.); }',
      F_SHADOW + `
in vec3 vPos;
uniform sampler2D uAo;
uniform vec4 uAoBox, uFade;
out vec4 o;
void main() {
  // Der Boden ist reines Weiß; sichtbar wird er nur durch die Schatten, und die laufen nach außen aus
  float fade = (1. - smoothstep(.45, 1., length((vPos.xz - uFade.xy) * uFade.zw))) * smoothstep(-1.55, -.5, vPos.z);
  if (fade <= 0.) { o = vec4(1.); return; }
  float sh = (1. - shade(vPos, vec3(0., 1., 0.), .004)) * fade;
  vec2 uv = (vPos.xz - uAoBox.xy) * uAoBox.zw + .5;
  float ao = clamp(textureLod(uAo, uv, 0.).r * .55 + textureLod(uAo, uv, 2.5).r * .8, 0., 1.) * fade;
  vec3 col = (vec3(1.) - sh * vec3(.30, .26, .185)) * (vec3(1.) - ao * vec3(.46, .43, .38));
  col += (ign(gl_FragCoord.xy + 3.) - .5) / 255. * step(col.g, .997);
  o = vec4(col, 1.);
}`);
    mainProg = program(V_WORLD + `
uniform mat3 uNormal;
out vec3 vPos, vNor;
out float vTone;
void main() { vec4 w = world(); vPos = w.xyz; vNor = uNormal * aNor; vTone = aNor.x; gl_Position = uVP * w; }`,
      F_SHADOW + `
in vec3 vPos, vNor;
in float vTone;
uniform vec3 uCam, uSun, uTint, uTint2;
uniform vec4 uMat;                        // Rauheit, Glanzlicht, Dunst, Spiegelung
uniform float uKind;
out vec4 o;
void main() {
  vec3 V = normalize(uCam - vPos);
  vec3 N = uKind > .5 ? normalize(cross(dFdx(vPos), dFdy(vPos))) : normalize(vNor);
  vec3 base = uKind > .5 ? mix(uTint, uTint2, vTone) : uTint;
  float rough = uMat.x, nl = dot(N, uSun), nv = max(dot(N, V), .001);
  float lit = uKind > .5 ? 1. : nl > 0. ? shade(vPos, N, .012) : 0.;
  nl = max(nl, 0.);
  // Hauptlicht von vorn links oben, dazu kühles Himmelslicht von oben und helles Streulicht vom weißen Boden.
  // Abgestimmt auf den Boden: eine waagerechte weiße Fläche im Licht ergibt genau Weiß.
  vec3 amb = mix(vec3(.66, .64, .61), vec3(.60, .618, .645), N.y * .5 + .5);
  vec3 col = base * (amb + vec3(1., .965, .91) * .54 * nl * lit);
  // Glanzlicht des Hauptlichts
  vec3 H = normalize(uSun + V);
  float a2 = rough * rough * rough * rough, nh = max(dot(N, H), 0.), d = nh * nh * (a2 - 1.) + 1.;
  float k = (rough + 1.) * (rough + 1.) / 8.;
  float spec = a2 / (3.14159 * d * d) * .25 / ((nl * (1. - k) + k) * (nv * (1. - k) + k)) * (.04 + .96 * pow(1. - max(dot(V, H), 0.), 5.));
  col += spec * nl * lit * uMat.y * 1.5;
  // weiche Spiegelung der hellen Umgebung, zum Rand hin stärker
  vec3 R = reflect(-V, N);
  float fres = .04 + (max(1. - rough, .04) - .04) * pow(1. - nv, 5.);
  col += mix(.22, 1., smoothstep(-.15, .7, R.y)) * fres * uMat.w * vec3(.93, .96, 1.);
  if (uKind > .5) {
    col *= mix(vec3(1.), mix(vec3(.66, .71, .80), vec3(.84, .89, .97), vTone), smoothstep(-.1, .7, N.x));   // Flanken, die vom Licht wegzeigen, kühl absetzen
    col = mix(col, vec3(1.), 1. - smoothstep(0., .95, vPos.y));           // der Fuß des Bergs verliert sich im Weiß
  }
  col = mix(col, vec3(1.), uMat.z);
  o = vec4(pow(clamp(col, 0., 1.), vec3(1. / 2.2)) + (ign(gl_FragCoord.xy + 7.) - .5) / 255., 1.);
}`);

    /* ---- Buchstaben, Punkt, Berg ---- */
    const laid = GLYPHS.map(([ch, pen, d], i) => {
      const cs = flatten(d, .0005);
      let lo = Infinity, hi = -Infinity, top = 0;
      cs.forEach(c => c.forEach(p => { lo = Math.min(lo, p[0]); hi = Math.max(hi, p[0]); top = Math.max(top, p[1]); }));
      return { ch, cs, lo, hi, top, pen: pen / 1000 + i * TRACK };
    });
    inkLeft = laid[0].pen + laid[0].lo; inkRight = laid[laid.length - 1].pen + laid[laid.length - 1].hi;
    const shift = -(inkLeft + inkRight) / 2;
    laid.forEach((g, i) => {
      const mid = (g.lo + g.hi) / 2;
      let o;
      if (g.ch === '.') {
        o = upload(sphere(BALL, 40, 24));
        Object.assign(o, { tint: BLUE, mat: [.3, 1, 0, 1] });
        ball = o;
      } else {
        g.cs.forEach(c => c.forEach(p => { p[0] -= mid; }));          // Drehpunkt: Mitte unten auf der Grundlinie
        o = upload(solid(group(g.cs), DEPTH, BEVEL, 4));
        Object.assign(o, { tint: INK, mat: [.4, 1.1, 0, .55], t0: FIRST + i * GAP + [0, .012, -.008, .01, -.012, .006, -.004, .012, 0][i], dir: i % 2 ? -1 : 1 });
        letters.push(o);
      }
      Object.assign(o, { kind: 0, x: g.pen + mid + shift, top: g.top, tint2: o.tint });
      things.push(o);
    });
    const berg = upload(mountain());
    Object.assign(berg, { kind: 1, tint: ROCK, tint2: SNOW, mat: [.9, .1, .04, .08] });
    berg.model.set([0, 0, -1.25], 12);
    things.push(berg);

    /* ---- Boden (nur das Band, auf dem Schatten liegen können) und leeres Feld für die Weichzeichner ---- */
    floorVao = gl.createVertexArray(); gl.bindVertexArray(floorVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-5.4, 0, -1.6, -5.4, 0, .7, 6.2, 0, .7, 6.2, 0, -1.6]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    emptyVao = gl.createVertexArray();
    gl.bindVertexArray(null);

    /* ---- Schattenkarte ---- */
    shadowTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shadowTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
    shadowFb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadowTex, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    const sampler = (filter, compare) => {
      const s = gl.createSampler();
      gl.samplerParameteri(s, gl.TEXTURE_MIN_FILTER, filter); gl.samplerParameteri(s, gl.TEXTURE_MAG_FILTER, filter);
      gl.samplerParameteri(s, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.samplerParameteri(s, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (compare) { gl.samplerParameteri(s, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.samplerParameteri(s, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL); }
      return s;
    };
    cmpSampler = sampler(gl.LINEAR, true); rawSampler = sampler(gl.NEAREST, false);

    /* ---- Kontaktschatten: zwei kleine Flächen (Bild und Zwischenschritt) ---- */
    const target = (levels, filter) => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, levels, gl.R8, AW, AH);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return [t, f];
    };
    [tmpTex, tmpFb] = target(1, gl.LINEAR);
    [aoTex, aoFb] = target(Math.floor(Math.log2(AW)) + 1, gl.LINEAR_MIPMAP_LINEAR);
    const rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, AW, AH);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  /* =====================================================================
     Kamera, Licht, Bewegung
     ===================================================================== */
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const lookAt = (e, t, u) => {
    let fx = t[0] - e[0], fy = t[1] - e[1], fz = t[2] - e[2], l = Math.hypot(fx, fy, fz); fx /= l; fy /= l; fz /= l;
    let sx = fy * u[2] - fz * u[1], sy = fz * u[0] - fx * u[2], sz = fx * u[1] - fy * u[0]; l = Math.hypot(sx, sy, sz); sx /= l; sy /= l; sz /= l;
    const ux = sy * fz - sz * fy, uy = sz * fx - sx * fz, uz = sx * fy - sy * fx;
    return new Float32Array([sx, ux, -fx, 0, sy, uy, -fy, 0, sz, uz, -fz, 0, -(sx * e[0] + sy * e[1] + sz * e[2]), -(ux * e[0] + uy * e[1] + uz * e[2]), fx * e[0] + fy * e[1] + fz * e[2], 1]);
  };
  const frustum = (l, r, b, t, n, f) => new Float32Array([2 * n / (r - l), 0, 0, 0, 0, 2 * n / (t - b), 0, 0, (r + l) / (r - l), (t + b) / (t - b), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0]);
  const ortho = (l, r, b, t, n, f) => new Float32Array([2 / (r - l), 0, 0, 0, 0, 2 / (t - b), 0, 0, 0, 0, -2 / (f - n), 0, -(r + l) / (r - l), -(t + b) / (t - b), -(f + n) / (f - n), 1]);

  // Licht: gleichlaufende Strahlen, die Karte deckt Wortmarke, Berg und die fallenden Buchstaben ab
  const LC = [.5, 1.6, -1.6], LW = 4.4, LH = 4.3, LRANGE = 17.5;
  const lightVP = mul(ortho(-LW, LW, -LH, LH, .5, .5 + LRANGE), lookAt([LC[0] + SUN[0] * 9, LC[1] + SUN[1] * 9, LC[2] + SUN[2] * 9], LC, [0, 1, 0]));
  // Kontaktschatten: Blick von unten auf die Standfläche
  const AO = [.1, -.75, 3.5, 1.9];
  const aoVP = mul(ortho(-AO[2], AO[2], -AO[3], AO[3], .1, 6), lookAt([AO[0], -1, AO[1]], [AO[0], 0, AO[1]], [0, 0, 1]));

  const DIST = 15;
  const view = { halfW: 3, halfH: 2, targetY: .8, drop: 6 };
  const gaze = { x: 0, y: 0, tx: 0, ty: 0 };              // Maus: leichte Drehung der Kamera
  const camera = T => {
    const p = 1 - Math.pow(1 - Math.min(Math.max(T / END, 0), 1), 3);
    const yaw = .30 - .43 * p + gaze.x * .11, pitch = Math.max(.07, .33 - .165 * p - gaze.y * .05), dist = DIST * (1.24 - .24 * p);
    const t = [0, view.targetY, -.3];
    const eye = [t[0] + dist * Math.sin(yaw) * Math.cos(pitch), t[1] + dist * Math.sin(pitch), t[2] + dist * Math.cos(yaw) * Math.cos(pitch)];
    const n = 3, k = n / DIST;
    return { eye, vp: mul(frustum(-view.halfW * k, view.halfW * k, -view.halfH * k, view.halfH * k, n, 90), lookAt(eye, t, [0, 1, 0])) };
  };

  // Ein Buchstabe fällt, staucht sich beim Aufsetzen, hüpft einmal kurz und steht
  const W = 24.2, DAMP = 9.2, HOP = .21;
  const letterAt = (t, drop, dir) => {
    if (t < FALL) { const u = Math.max(t, 0) / FALL; return [drop * (1 - u * u), 1.09, dir * .09]; }
    const a = t - FALL, up = Math.PI / W, down = up + HOP;
    let s = .37 * Math.exp(-DAMP * a) * Math.sin(W * a), y = 0;
    if (a > up && a < down) { const u = (a - up) / HOP; y = .075 * 4 * u * (1 - u); }
    if (a > down) s += .14 * Math.exp(-DAMP * (a - down)) * Math.sin(W * (a - down));
    return [y, 1 + .09 * Math.max(0, 1 - a * W / (Math.PI * .5)) - s, dir * .09 * Math.exp(-11 * a) * Math.cos(W * .8 * a)];
  };
  // Der Punkt fällt als Ball auf das „l", springt von dort an seinen Platz und hüpft zweimal nach.
  // Ergebnis: [Weg vom l zum Platz (0…1), Höhe, Stauchung, liegt gerade auf dem l]
  const TOUCH = [[.07, .22], [.065, .19], [.055, .10], [.05, .04]];      // Bodenzeit, Stauchung
  const HOPS = [[.40, .56], [.20, .13], [.11, .035]];                    // Zeit in der Luft, Scheitelhöhe
  const ballAt = (t, drop, top) => {
    if (t < FALL) { const u = Math.max(t, 0) / FALL; return [0, top + (drop - top) * (1 - u * u), 1.07, 0]; }
    let at = FALL;
    for (let i = 0; i < TOUCH.length; i++) {
      const [ground, squash] = TOUCH[i];
      if (t < at + ground) { const u = (t - at) / ground; return [i ? 1 : 0, i ? 0 : top, (i ? 1 : 1 + .07 * Math.max(0, 1 - u * 3)) - squash * Math.sin(Math.PI * u), i ? 0 : 1]; }
      at += ground;
      if (i === HOPS.length) break;
      const [air, peak] = HOPS[i];
      if (t < at + air) { const u = (t - at) / air; return [i ? 1 : u, (i ? 0 : top * .94 * (1 - u)) + peak * 4 * u * (1 - u), 1, 0]; }
      at += air;
    }
    return [1, 0, 1, 0];
  };

  const place = (o, x, y, sx, sy, sz, rot) => {
    const c = Math.cos(rot), s = Math.sin(rot), m = o.model, n = o.normal;
    m[0] = c * sx; m[1] = s * sx; m[4] = -s * sy; m[5] = c * sy; m[10] = sz; m[12] = x; m[13] = y;
    n[0] = c / sx; n[1] = s / sx; n[3] = -s / sy; n[4] = c / sy; n[8] = 1 / sz;
  };

  const drawThing = o => { gl.bindVertexArray(o.vao); if (o.indexed) gl.drawElements(gl.TRIANGLES, o.count, gl.UNSIGNED_SHORT, 0); else gl.drawArrays(gl.TRIANGLES, 0, o.count); };

  const draw = T => {
    const last = letters[letters.length - 1], hit = T - DOT_AT - FALL;      // der Ball trifft das „l"
    let give = 1;
    letters.forEach(o => {
      let [y, sy, rot] = letterAt(T - o.t0, view.drop, o.dir);
      if (o === last && hit > 0) give = sy -= .11 * Math.exp(-DAMP * hit) * Math.sin(W * hit);
      const sx = 1 + (1 / Math.sqrt(sy) - 1) * .75;
      place(o, o.x, y, sx, sy, sx, rot);
    });
    const [way, by, bs, rests] = ballAt(T - DOT_AT, view.drop, last.top), bw = 1 / Math.sqrt(bs);
    place(ball, last.x + (ball.x - last.x) * way, rests ? last.top * give : by, bw, bs, bw, 0);
    const cam = camera(T), grow = T - MOUNT_AT;

    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);

    // 1) Tiefe aus Sicht des Lichts (geschlossene Körper nur mit ihrer Rückseite: kein Flimmern auf der Lichtseite)
    gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFb); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT);
    depthProg.use().set('uVP', lightVP).set('uGrow', grow);
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT);
    things.forEach(o => { if (o.kind) return; depthProg.set('uModel', o.model).set('uKind', 0); drawThing(o); });      // der Berg steht im Dunst: kein Schatten
    gl.disable(gl.CULL_FACE);

    // 2) Kontaktschatten: Standflächen von unten aufnehmen, weichzeichnen
    gl.bindFramebuffer(gl.FRAMEBUFFER, aoFb); gl.viewport(0, 0, AW, AH); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    aoProg.use().set('uVP', aoVP).set('uGrow', grow);
    things.forEach(o => { if (o.kind) return; aoProg.set('uModel', o.model).set('uKind', o.kind); drawThing(o); });
    gl.disable(gl.DEPTH_TEST);
    gl.bindVertexArray(emptyVao); gl.activeTexture(gl.TEXTURE3); gl.bindSampler(3, null);
    blurProg.use().tex('uTex', 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, tmpFb); gl.bindTexture(gl.TEXTURE_2D, aoTex); blurProg.set('uDir', [1 / AW, 0]); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, aoFb); gl.bindTexture(gl.TEXTURE_2D, tmpTex); blurProg.set('uDir', [0, 1 / AH]); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindTexture(gl.TEXTURE_2D, aoTex); gl.generateMipmap(gl.TEXTURE_2D);

    // 3) Bild: erst die Schatten auf dem weißen Boden, dann die Körper
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shadowTex); gl.bindSampler(0, cmpSampler);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shadowTex); gl.bindSampler(1, rawSampler);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, aoTex);
    const light = p => p.tex('uShadow', 0).tex('uDepth', 1).set('uLightVP', lightVP).set('uSoft', [LRANGE * .085, .006, .15]).set('uAsp', [.5 / LW, .5 / LH]).set('uVP', cam.vp);
    light(floorProg.use()).tex('uAo', 2).set('uAoBox', [AO[0], AO[1], .5 / AO[2], .5 / AO[3]]).set('uFade', [.4, -.9, 1 / 5.6, 1 / 3.6]);
    gl.bindVertexArray(floorVao); gl.drawArrays(gl.TRIANGLE_FAN, 0, 4);
    gl.enable(gl.DEPTH_TEST);
    light(mainProg.use()).set('uCam', cam.eye).set('uSun', SUN).set('uGrow', grow);
    things.forEach(o => {
      if (o.kind) gl.disable(gl.CULL_FACE); else { gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); }
      mainProg.set('uModel', o.model).set('uNormal', o.normal).set('uKind', o.kind).set('uTint', o.tint).set('uTint2', o.tint2).set('uMat', o.mat);
      drawThing(o);
    });
    gl.disable(gl.CULL_FACE);
    gl.bindSampler(0, null); gl.bindSampler(1, null);
  };

  /* =====================================================================
     Größe, Ablauf, Eingaben
     ===================================================================== */
  let quality = 1, onScreen = true, T = 0, playing = false, last = 0, raf = 0, cost = 0;

  const fit = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, 2) * quality, cw = Math.round(w * ratio), ch = Math.round(h * ratio);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }      // nur bei echter Änderung: Setzen leert das Bild
    // Breite der Wortmarke: am Handy 82 % der Bildbreite, am Rechner gut die Hälfte; nie höher als die halbe Bildhöhe
    const aspect = w / h, share = aspect < .8 ? .82 : aspect > 1.5 ? .52 : .82 - (aspect - .8) / .7 * .3;
    const px = Math.min(w * share / (inkRight - inkLeft), h * .5 / 2.3);
    view.halfW = w / 2 / px; view.halfH = h / 2 / px;
    view.targetY = .86 - view.halfH * .07;                 // das Logo sitzt etwas über der Mitte
    view.drop = (view.targetY + view.halfH) * 1.45 + 1;    // Buchstaben kommen von oberhalb des Bildrands
  };

  const request = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const frame = now => {
    raf = 0;
    const dt = Math.min((now - (last || now)) / 1000, .05);
    last = now;
    if (playing) {
      T += dt;
      if (T >= UI_AT) finish();
      if (T >= END) { T = END; playing = false; }
    }
    const ease = 1 - Math.exp(-dt * 6);
    gaze.x += (gaze.tx - gaze.x) * ease; gaze.y += (gaze.ty - gaze.y) * ease;
    const moving = Math.abs(gaze.tx - gaze.x) + Math.abs(gaze.ty - gaze.y) > .0005;
    if (onScreen) draw(T);
    if (playing || moving) request(); else last = 0;
  };

  const start = () => {
    try { build(); } catch (err) { console.warn('Intro: 3D-Aufbau nicht möglich.', err); giveUp(); return false; }
    fit();
    // Probelauf, noch bevor etwas zu sehen ist: Das erste Bild übersetzt die Programme, dann werden zwei Bilder gemessen
    // (abzüglich der reinen Wartezeit beim Auslesen). Braucht die Grafikkarte je Bild zu lange für flüssige
    // 60 Bilder in der Sekunde, rechnet die Szene mit weniger Bildpunkten.
    const px = new Uint8Array(4), wait = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);      // kehrt erst zurück, wenn alles gezeichnet ist
    draw(END); wait();
    let t = performance.now();
    wait();
    const idle = performance.now() - t;
    t = performance.now();
    draw(END); draw(END); wait();
    cost = Math.max(0, performance.now() - t - idle) / 2;
    if (cost > 11 && quality === 1 && devicePixelRatio > 1.4) { quality = cost > 22 ? .55 : .72; fit(); }
    return true;
  };
  if (!start()) return;

  // Bewegung reduziert, oder Rückkehr von einer Unterseite: gleich das fertige Bild
  const nav = performance.getEntriesByType('navigation')[0];
  const fromInside = document.referrer && new URL(document.referrer).origin === location.origin && (!nav || nav.type !== 'reload');
  const skip = matchMedia('(prefers-reduced-motion: reduce)').matches || fromInside || (nav && nav.type === 'back_forward');
  if (skip) { T = END; draw(T); finish(); }
  else { draw(0); playing = true; request(); }

  new ResizeObserver(() => { fit(); draw(T); }).observe(stage);      // sofort neu zeichnen, sonst blitzt das geleerte Bild kurz weiß auf
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) request(); }).observe(stage);

  if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('pointermove', e => {
      if (!onScreen || e.pointerType === 'touch') return;
      gaze.tx = e.clientX / innerWidth * 2 - 1; gaze.ty = e.clientY / innerHeight * 2 - 1;
      request();
    }, { passive: true });
  }

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; });
  canvas.addEventListener('webglcontextrestored', () => { if (start()) { if (playing) request(); else draw(T); } });

  window.wgIntro = {
    ready: Math.round(performance.now()),      // Millisekunden vom Seitenaufruf bis zum ersten Bild
    cost: Math.round(cost * 10) / 10,          // Millisekunden für ein Bild im Probelauf
    play() { T = 0; last = 0; playing = true; request(); },
    seek(t) { playing = false; T = t; draw(T); }
  };
})();
