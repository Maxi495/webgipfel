// Fassung Three.js: dieselbe Szene mit der Bibliothek (Teilpaket in ../lib/three-teil.min.js, MIT-Lizenz).
// Schnittstelle wie alle Fassungen: erstelleSzene(buehne) -> { starten, anhalten, abbauen }
import { WebGLRenderer, Scene, PerspectiveCamera, Mesh, PlaneGeometry, ShaderMaterial, Texture } from '../lib/three-teil.min.js';
import { leseAufbau, steuerung, geraetMatrix, canvasMasse, legeCanvas } from './kern.js';
import { FLAECHE, FARBE_RAHMEN } from './geraet-shader.js';

const ECKEN = /* glsl */ `
uniform vec2 uGroesse;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy * uGroesse, 0.0, 1.0); }`;

export function erstelleSzene(buehne) {
  let aufbau = leseAufbau(buehne);
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  } catch { return { starten() {}, anhalten() {}, abbauen() {} }; } // kein WebGL: Standbild bleibt
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  renderer.setClearColor(0x000000, 0);
  const szene = new Scene();
  const kamera = new PerspectiveCamera();
  const flaeche = new PlaneGeometry(1, 1);
  const anis = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  let steuer = null, bereit = false, kaputt = false, erstes = true;

  const teile = aufbau.geraete.map(g => {
    const bild = new Texture(g.img);
    bild.anisotropy = anis;
    const stoff = new ShaderMaterial({
      vertexShader: ECKEN, fragmentShader: FLAECHE,
      transparent: true, premultipliedAlpha: true,
      uniforms: {
        uBild: { value: bild }, uGroesse: { value: [g.w, g.h] }, uRahmen: { value: g.rahmen },
        uEcke: { value: g.ecke }, uEckeInnen: { value: g.eckeInnen }, uFarbe: { value: FARBE_RAHMEN },
      },
    });
    const netz = new Mesh(flaeche, stoff);
    netz.matrixAutoUpdate = false;
    szene.add(netz);
    return { netz, stoff, bild };
  });

  const groesse = () => {
    const { P } = aufbau, { b: W, h: H } = canvasMasse(aufbau);
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, steuer?.ruhiger ? 1.5 : 2));
    renderer.setSize(W, H, false);
    legeCanvas(canvas, aufbau);
    kamera.fov = 2 * Math.atan(H / 2 / P) * 180 / Math.PI;
    kamera.aspect = W / H; kamera.near = P * .2; kamera.far = P * 4;
    kamera.position.set(0, 0, P);
    kamera.updateProjectionMatrix();
    aufbau.geraete.forEach((g, i) => {
      const u = teile[i].stoff.uniforms;
      u.uGroesse.value = [g.w, g.h]; u.uRahmen.value = g.rahmen;
    });
  };
  const zeichne = h => {
    if (!bereit || kaputt) return;
    aufbau.geraete.forEach((g, i) => teile[i].netz.matrix.fromArray(geraetMatrix(aufbau, g, h)));
    renderer.render(szene, kamera);
    if (erstes) { erstes = false; buehne.classList.add('ist-live'); performance.mark('szene-live'); }
  };
  const neu = () => { aufbau = leseAufbau(buehne); groesse(); };

  canvas.addEventListener('webglcontextlost', () => { kaputt = true; buehne.classList.remove('ist-live'); steuer?.anhalten(); });
  steuer = steuerung(buehne, zeichne, neu);

  return {
    starten() {
      if (kaputt) return;
      // Eigenes Bild-Objekt je Gerät (aus dem Zwischenspeicher, kein zweiter Download): Bei srcset meldet das
      // sichtbare <img> eine umgerechnete naturalWidth, mit der Three.js die Textur in falscher Größe anlegt.
      Promise.all(aufbau.geraete.map(g => { const b = new Image(); b.src = g.img.currentSrc || g.img.src; return b.decode().then(() => b); })).then(bilder => {
        if (kaputt) return;
        teile.forEach((t, i) => { t.bild.image = bilder[i]; t.bild.needsUpdate = true; });
        groesse();
        buehne.append(canvas);
        bereit = true;
        steuer.starten();
      }).catch(() => {}); // Bild fehlt: Standbild bleibt
    },
    anhalten() { steuer.anhalten(); },
    abbauen() {
      steuer.abbauen(); bereit = false;
      buehne.classList.remove('ist-live'); canvas.remove();
      teile.forEach(t => { t.bild.dispose(); t.stoff.dispose(); });
      flaeche.dispose(); renderer.dispose(); renderer.forceContextLoss();
    },
  };
}
