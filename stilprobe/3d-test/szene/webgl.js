// Fassung WebGL2 ohne Bibliothek: fünf Flächen, ein Shader, gezeichnet nur bei Bedarf.
// Schnittstelle wie alle Fassungen: erstelleSzene(buehne) -> { starten, anhalten, abbauen }
import { leseAufbau, steuerung, geraetMatrix, projektion, mal, canvasMasse, legeCanvas } from './kern.js';
import { FLAECHE, FARBE_RAHMEN } from './geraet-shader.js';

const ECKEN = `#version 300 es
in vec2 aPos;
uniform mat4 uMVP;
uniform vec2 uGroesse;
out vec2 vUv;
void main() { vUv = aPos + 0.5; gl_Position = uMVP * vec4(aPos * uGroesse, 0.0, 1.0); }`;
// Derselbe Flächen-Shader wie bei Three.js, umgesetzt auf GLSL ES 3.00
const PIXEL = `#version 300 es
#define varying in
#define texture2D texture
#define gl_FragColor ausgabe
out highp vec4 ausgabe;
` + FLAECHE;

export function erstelleSzene(buehne) {
  let aufbau = leseAufbau(buehne);
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  let steuer = null, bereit = false, kaputt = !gl;
  if (kaputt) return { starten() {}, anhalten() {}, abbauen() {} }; // kein WebGL2: Standbild bleibt

  const shader = (art, text) => {
    const s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, ECKEN));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, PIXEL));
  gl.linkProgram(prog);
  const ort = n => gl.getUniformLocation(prog, n);
  const u = { mvp: ort('uMVP'), groesse: ort('uGroesse'), rahmen: ort('uRahmen'), ecke: ort('uEcke'), eckeInnen: ort('uEckeInnen'), farbe: ort('uFarbe'), bild: ort('uBild') };

  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5]), gl.STATIC_DRAW);
  const lage = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(lage);
  gl.vertexAttribPointer(lage, 2, gl.FLOAT, false, 0, 0);

  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const texturen = new Map();
  const lade = img => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    texturen.set(img, t);
  };

  const groesse = () => {
    const dpr = Math.min(devicePixelRatio || 1, steuer?.ruhiger ? 1.5 : 2);
    const m = canvasMasse(aufbau);
    canvas.width = Math.round(m.b * dpr); canvas.height = Math.round(m.h * dpr);
    legeCanvas(canvas, aufbau);
  };
  let erstes = true;
  const zeichne = h => {
    if (!bereit || kaputt) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(prog); gl.bindVertexArray(vao);
    gl.uniform3fv(u.farbe, FARBE_RAHMEN); gl.uniform1i(u.bild, 0); gl.activeTexture(gl.TEXTURE0);
    const pro = projektion(aufbau);
    // von hinten nach vorn, damit die geglätteten Kanten richtig mischen
    const liste = aufbau.geraete.map(g => ({ g, m: geraetMatrix(aufbau, g, h) })).sort((a, b) => a.m[14] - b.m[14]);
    for (const { g, m } of liste) {
      gl.uniformMatrix4fv(u.mvp, false, mal(pro, m));
      gl.uniform2f(u.groesse, g.w, g.h);
      gl.uniform1f(u.rahmen, g.rahmen); gl.uniform1f(u.ecke, g.ecke); gl.uniform1f(u.eckeInnen, g.eckeInnen);
      gl.bindTexture(gl.TEXTURE_2D, texturen.get(g.img));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    if (erstes) { erstes = false; buehne.classList.add('ist-live'); performance.mark('szene-live'); }
  };
  const neu = () => { aufbau = leseAufbau(buehne); groesse(); };

  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); kaputt = true; buehne.classList.remove('ist-live'); steuer?.anhalten(); });
  steuer = steuerung(buehne, zeichne, neu);

  return {
    starten() {
      if (kaputt) return;
      Promise.all(aufbau.geraete.map(g => g.img.decode().then(() => g.img))).then(bilder => {
        if (kaputt) return;
        bilder.forEach(lade);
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
      texturen.forEach(t => gl.deleteTexture(t)); texturen.clear();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
