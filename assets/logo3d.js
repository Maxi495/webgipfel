/* 3D-Logo im Einstieg der Startseite.
   Das webgipfel-Zeichen (zwei Flächen, die Lücke dazwischen ist der Grat) wird aus den
   Pfaden von assets/marke/logo-hell.svg als echter 3D-Körper ausgestanzt: Tiefe, scharfe
   Kanten wie im Logo, weiches Licht. Es dreht sich langsam und neigt sich leicht mit der Maus.
   - Bis WebGL bereit ist (oder wenn es fehlt), steht das flache Zeichen als Ersatz da.
   - „Bewegung reduzieren“: ein ruhiges Standbild, schräg gestellt.
   - Außerhalb des Bildes oder im Hintergrund-Tab wird nicht gerechnet.
   three.js: assets/vendor/three-logo.min.js (MIT, siehe LIZENZ-three.txt). */
import * as T from './vendor/three-logo.min.js';

const huelle = document.querySelector('[data-logo3d]');
const held = document.querySelector('.s-held');
if (huelle && held) starte();

function starte() {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) {
    return; // kein WebGL: das flache Zeichen bleibt stehen
  }
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maus = matchMedia('(pointer: fine)').matches;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maus ? 2 : 1.5));
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  huelle.appendChild(renderer.domElement);

  const szene = new T.Scene();
  const pmrem = new T.PMREMGenerator(renderer);
  szene.environment = pmrem.fromScene(new T.RoomEnvironment(), 0.04).texture;

  const kamera = new T.PerspectiveCamera(28, 1, 1, 1000);
  kamera.position.set(0, 0, 190); // genug Rand, damit beim Drehen nichts abgeschnitten wird

  // ---- Zeichen aus den SVG-Pfaden (viewBox um den Kreismittelpunkt 37/37, Radius 36,4) ----
  const R = 36.4, M = 37;
  const p = (x, y) => [x - M, M - y]; // SVG (y nach unten) -> 3D (y nach oben), Mitte im Ursprung
  const winkel = (x, y) => Math.atan2(M - y, x - M);
  const flaeche = (punkte, bogen) => {
    const s = new T.Shape();
    const [x0, y0] = p(...punkte[0]);
    s.moveTo(x0, y0);
    for (const schritt of punkte.slice(1)) {
      if (schritt === 'bogen') s.absarc(0, 0, R, bogen[0], bogen[1], true);
      else s.lineTo(...p(...schritt));
    }
    s.closePath();
    return s;
  };
  // Fläche oben: Bogen über den Kreis von links unten nach rechts, dann zum Grat
  const oben = flaeche([[3.45, 51.86], 'bogen', [52.9, 18.89]], [winkel(3.45, 51.86), winkel(71.35, 46.57)]);
  // Fläche unten: Grat entlang, dann Bogen unten herum zurück
  const unten = flaeche([[6.73, 57.49], [51.1, 27.91], [68.37, 53.81], 'bogen'], [winkel(68.37, 53.81), winkel(6.73, 57.49)]);

  // Ohne abgerundete Kanten: three.js versetzt die Rundung an den sehr spitzen Ecken
  // (Bogen trifft auf Grat) nach innen, dann wirken die Spitzen abgeschnitten.
  const TIEFE = 10;
  const form = new T.ExtrudeGeometry([oben, unten], { depth: TIEFE, curveSegments: 128, steps: 1, bevelEnabled: false });
  form.translate(0, 0, -TIEFE / 2);
  form.computeVertexNormals();

  const stoff = new T.MeshPhysicalMaterial({
    color: 0xcbd6e4, roughness: 0.3, metalness: 0.08,
    clearcoat: 0.55, clearcoatRoughness: 0.3, envMapIntensity: 1.1,
  });
  const koerper = new T.Mesh(form, stoff);
  const gruppe = new T.Group();
  gruppe.add(koerper);
  szene.add(gruppe);

  szene.add(new T.AmbientLight(0xffffff, 0.35));
  const licht = new T.DirectionalLight(0xffffff, 1.6);
  licht.position.set(-60, 80, 120);
  szene.add(licht);
  const gegenlicht = new T.DirectionalLight(0xbcd0ea, 0.8);
  gegenlicht.position.set(90, -40, -60);
  szene.add(gegenlicht);

  // ---- Größe ----
  const groesse = () => {
    const w = huelle.clientWidth, h = huelle.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.updateProjectionMatrix();
  };
  groesse();
  new ResizeObserver(() => { groesse(); if (ruhig) zeichne(); }).observe(huelle);

  // ---- Bewegung ----
  let drehung = -0.55, neigX = 0, neigY = 0, zielX = 0, zielY = 0, letzte = 0, laeuft = false, sichtbar = true;
  if (maus && !ruhig) {
    held.addEventListener('pointermove', (e) => {
      const r = held.getBoundingClientRect();
      zielY = ((e.clientX - r.left) / r.width - 0.5) * 0.35;
      zielX = ((e.clientY - r.top) / r.height - 0.5) * 0.22;
    });
    held.addEventListener('pointerleave', () => { zielX = 0; zielY = 0; });
  }

  function zeichne() {
    gruppe.rotation.set(-0.16 + neigX, drehung + neigY, 0);
    renderer.render(szene, kamera);
  }

  function bild(zeit) {
    if (!laeuft) return;
    const dt = letzte ? Math.min((zeit - letzte) / 1000, 0.05) : 0;
    letzte = zeit;
    drehung += dt * 0.32; // eine Umdrehung in rund 20 Sekunden
    neigX += (zielX - neigX) * 0.06;
    neigY += (zielY - neigY) * 0.06;
    zeichne();
    requestAnimationFrame(bild);
  }
  const weiter = () => {
    const soll = sichtbar && !document.hidden && !ruhig;
    if (soll && !laeuft) { laeuft = true; letzte = 0; requestAnimationFrame(bild); }
    if (!soll) laeuft = false;
  };

  new IntersectionObserver(([e]) => { sichtbar = e.isIntersecting; weiter(); }).observe(held);
  document.addEventListener('visibilitychange', weiter);

  zeichne();
  huelle.classList.add('ist-3d');
  weiter();
}
