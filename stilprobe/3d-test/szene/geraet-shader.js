// Ein Gerät als eine flache Fläche: dunkelblauer Rahmen mit 8-px-Ecken, darin die Projektansicht mit 4-px-Ecken.
// Kanten werden über den Abstand zur Form geglättet. Keine Lichter, keine Schatten. Gilt für Three.js und WebGL2.
export const FARBE_RAHMEN = [26 / 255, 35 / 255, 51 / 255]; // Dunkelblau #1A2333

export const FLAECHE = /* glsl */ `
precision highp float;
uniform sampler2D uBild;
uniform vec2 uGroesse;
uniform float uRahmen, uEcke, uEckeInnen;
uniform vec3 uFarbe;
varying vec2 vUv;
float kasten(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = (vUv - 0.5) * uGroesse;
  float aussen = kasten(p, uGroesse * 0.5, uEcke);
  float breite = max(fwidth(aussen), 1e-4);
  float deckung = clamp(0.5 - aussen / breite, 0.0, 1.0);
  if (deckung <= 0.0) discard;
  vec2 innen = uGroesse * 0.5 - uRahmen;
  float d = kasten(p, innen, uEckeInnen);
  vec3 bild = texture2D(uBild, p / (innen * 2.0) + 0.5).rgb;
  vec3 farbe = mix(uFarbe, bild, clamp(0.5 - d / breite, 0.0, 1.0));
  gl_FragColor = vec4(farbe * deckung, deckung);
}`;
