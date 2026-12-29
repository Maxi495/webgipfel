/* Der 3D-Teil der 3D-Seite, von ente.js erst nach dem Laden der Seite geholt.
   Alles hängt nur am Scrollweg w (0 bis 7) und läuft deshalb vor und zurück:
   0,3 bis 1,9 springt das Spiel auf · bis 3 München · bis 4,3 selbst drehen · danach Gold · ab 5,5 Glas.
   Im Raum ist die Bildhöhe bei z = 0 immer 10 Einheiten. three.js: vendor/three-ente.min.js (MIT) */
import * as T from './vendor/three-ente.min.js';
const HOEHE = 10, FOV = 30, WEIT = HOEHE / 2 / Math.tan(FOV * Math.PI / 360), PI2 = Math.PI * 2, NACHT = '#0b1a33';
const grenze = x => Math.min(1, Math.max(0, x)), stueck = (w, a, b) => grenze((w - a) / (b - a)), weich = t => t * t * (3 - 2 * t), sanft = t => t * t * t * (t * (t * 6 - 15) + 10), misch = (a, b, t) => a + (b - a) * t;

export async function baueRaum(leinwand, spiel, figur, { schwach = false } = {}) {
  const ort = n => new URL('./ente/' + n, import.meta.url).href;
  const bild = async (n, o) => createImageBitmap(await (await fetch(ort(n))).blob(), o);
  const hochkant = () => leinwand.clientWidth / leinwand.clientHeight < .8, fotoName = () => { const h = hochkant(); if (h) return 'muenchen-hoch.webp'; const b = Math.max(leinwand.clientWidth, leinwand.clientHeight * 1.5) * Math.min(devicePixelRatio || 1, 2); return `muenchen-${b > 2900 && !schwach ? 3840 : b > 1700 ? 2560 : 1600}.webp`; };
  const erstes = fotoName(), [roh, farbe, rau, relief, studio, himmel, foto1] = await Promise.all([fetch(ort('ente.bin')).then(r => r.arrayBuffer()), bild('gummi-farbe.webp'), bild('gummi-rau.webp'), bild('gummi-relief.webp'), bild('licht-studio.webp', { colorSpaceConversion: 'none' }), bild('licht-himmel.webp', { colorSpaceConversion: 'none' }), bild(erstes, { imageOrientation: 'flipY' })]);

  const r = new T.WebGLRenderer({ canvas: leinwand, antialias: true, powerPreference: 'high-performance' }); r.toneMapping = T.ACESFilmicToneMapping; r.localClippingEnabled = true; r.setClearColor(NACHT, 1); r.transmissionResolutionScale = schwach ? .5 : .8;
  const szene = new T.Scene(), auge = new T.PerspectiveCamera(FOV, 1, .5, 80); auge.position.z = WEIT;
  const haut = (b, srgb) => { const t = new T.Texture(b); t.flipY = false; t.anisotropy = 8; if (srgb) t.colorSpace = T.SRGBColorSpace; t.needsUpdate = true; return t; };

  /* ---- Licht: 8-Bit-Bilder mit gestauchten Werten, hier wieder gestreckt ---- */
  const pm = new T.PMREMGenerator(r), licht = b => { const c = new OffscreenCanvas(b.width, b.height), x = c.getContext('2d'); x.drawImage(b, 0, 0); const a = x.getImageData(0, 0, b.width, b.height).data, d = new Float32Array(a.length); for (let i = 0; i < a.length; i++) d[i] = i % 4 === 3 ? 1 : 24 * (a[i] / 255) ** 4; const t = new T.DataTexture(d, b.width, b.height, T.RGBAFormat, T.FloatType); t.flipY = true; t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.LinearSRGBColorSpace; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; const e = pm.fromEquirectangular(t).texture; t.dispose(); return e; };
  const eStudio = licht(studio), eHimmel = licht(himmel); szene.environment = eHimmel; szene.environmentRotation.y = 2.2; szene.environmentIntensity = 1;
  const sonne = new T.DirectionalLight('#fff0d8', 2.4); sonne.position.set(-9, 12, 12); sonne.castShadow = true; sonne.shadow.mapSize.set(1024, 1024); Object.assign(sonne.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 40 }); sonne.shadow.bias = -.0006; sonne.shadow.normalBias = .03; sonne.shadow.radius = 4; szene.add(sonne, sonne.target); r.shadowMap.enabled = !schwach;

  /* ---- Ente: eine Form, drei Materialien. Ein waagerechter Schnitt trennt das alte vom neuen ---- */
  const [nv, ni] = new Uint32Array(roh, 0, 2), form = new T.BufferGeometry();
  form.setAttribute('position', new T.BufferAttribute(new Int16Array(roh, 8, nv * 4), 4, true)); form.setAttribute('normal', new T.BufferAttribute(new Int8Array(roh, 8 + nv * 8, nv * 4), 4, true)); form.setAttribute('uv', new T.BufferAttribute(new Uint16Array(roh, 8 + nv * 12, nv * 2), 2, true)); form.setIndex(new T.BufferAttribute(new Uint16Array(roh, 8 + nv * 16, ni), 1));
  const ueber = () => new T.Plane(new T.Vector3(0, 1, 0), 99), unter = () => new T.Plane(new T.Vector3(0, -1, 0), 99), s1o = ueber(), s1u = unter(), s2o = ueber(), s2u = unter();
  const gummi = new T.MeshStandardMaterial({ color: new T.Color(1.5, 1.32, .55), envMapIntensity: 1, map: haut(farbe, true), roughnessMap: haut(rau), normalMap: haut(relief), roughness: .85, clippingPlanes: [s1o] });
  const gold = new T.MeshStandardMaterial({ color: '#ffb838', metalness: 1, roughness: .13, envMap: eStudio, envMapIntensity: 1.5, clippingPlanes: [s1u, s2o] });
  const glas = new T.MeshPhysicalMaterial({ color: '#ffffff', transmission: 1, thickness: 1.5, ior: 1.42, dispersion: 2.5, roughness: 0, envMap: eStudio, envMapIntensity: 1.1, clippingPlanes: [s2u] });
  const haltung = new T.Group(), koerper = new T.Group(), enten = [gummi, gold, glas].map(m => { const e = new T.Mesh(form, m); e.scale.setScalar(2); koerper.add(e); return e; }); enten[0].castShadow = enten[0].receiveShadow = true; haltung.add(koerper); szene.add(haltung);
  const NEIGUNG = .18; haltung.rotation.order = koerper.rotation.order = 'YXZ';

  /* ---- Klötzchen: die Pixelfigur, jede Spalte so tief wie die Ente an dieser Stelle ---- */
  const wuerfel = new T.BoxGeometry(1, 1, 1), flach = { value: 1 }, matt = () => { const m = new T.MeshStandardMaterial({ roughness: .55, envMapIntensity: .9 }); /* anfangs genau die Farbe des Spiels, erst beim Aufspringen mit Licht */ m.onBeforeCompile = s => { s.uniforms.flach = flach; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float flach;').replace('#include <colorspace_fragment>', '#include <colorspace_fragment>\ngl_FragColor.rgb = mix(gl_FragColor.rgb, sRGBTransferOETF(vec4(vColor.rgb, 1.)).rgb, flach);'); }; return m; }, M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), farbton = new T.Color();
  let saat = 11; const zufall = () => (saat = saat * 16807 % 2147483647) / 2147483647;
  const FB = figur.width, FH = figur.height, fc = new OffscreenCanvas(FB, FH), fx = fc.getContext('2d'); fx.drawImage(figur, 0, 0); const fd = fx.getImageData(0, 0, FB, FH).data, tiefe = new Float32Array(FB * FH).fill(.5);
  { const P = form.attributes.position, c = Math.cos(NEIGUNG), s = Math.sin(NEIGUNG); for (let i = 0; i < nv; i++) { const a = P.getX(i) * 2, b = P.getY(i) * 2, z = P.getZ(i) * 2, x = Math.floor((a * c - b * s) * 12 + FB / 2), y = Math.floor(FH / 2 - (a * s + b * c) * 12); if (x >= 0 && y >= 0 && x < FB && y < FH) tiefe[y * FB + x] = Math.max(tiefe[y * FB + x], Math.round(z * 12)); } }
  const kloetze = []; for (let y = 0; y < FH; y++) for (let x = 0; x < FB; x++) { const o = (y * FB + x) * 4; if (fd[o + 3] > 99) { const w = zufall() * PI2; kloetze.push({ x: x - FB / 2 + .5, y: FH / 2 - y - .5, t: tiefe[y * FB + x], f: `rgb(${fd[o]},${fd[o + 1]},${fd[o + 2]})`, r: [(x - FB / 2) * .12 + Math.cos(w) * .8, (FH / 2 - y) * .1 + Math.sin(w) * .8 + .3, .6 + zufall() * 1.9], d: [zufall() * 6 - 3, zufall() * 6 - 3], v: zufall() * .3 }); } }
  const pixelente = new T.InstancedMesh(wuerfel, matt(), kloetze.length); kloetze.forEach((k, i) => pixelente.setColorAt(i, farbton.set(k.f))); pixelente.frustumCulled = false; haltung.add(pixelente);

  /* ---- Das Spielbild als Tafel, davor die Pixel, die herausfliegen ---- */
  const tafel = new T.Group(), tafelbild = document.createElement('canvas'), kleinbild = document.createElement('canvas'), tb = new T.CanvasTexture(tafelbild); tb.colorSpace = T.SRGBColorSpace; tb.anisotropy = 8;
  const vorne = new T.MeshBasicMaterial({ map: tb, toneMapped: false }), platte = new T.Mesh(new T.PlaneGeometry(1, 1), vorne), rand = new T.Mesh(wuerfel, new T.MeshStandardMaterial({ color: '#143a70', roughness: .5 })); tafel.add(platte, rand); szene.add(tafel);
  const SPLITTER = schwach ? 320 : 900, splitter = new T.InstancedMesh(wuerfel, matt(), SPLITTER), teile = Array.from({ length: SPLITTER }, () => ({ x: 0, y: 0, v: zufall(), g: .8 + zufall() * 1.9, z: 3 + zufall() * 13, w: [zufall() * 9 - 4.5, zufall() * 9 - 4.5], s: zufall() * 2 - 1 })); splitter.frustumCulled = false; tafel.add(splitter); splitter.setColorAt(0, farbton.set('#fff'));

  /* ---- München: ein Foto, das sich aus groben Pixeln scharf stellt ---- */
  const foto = new T.MeshBasicMaterial({ toneMapped: false }), eigen = { raster: { value: 0 }, hell: { value: 0 }, nacht: { value: new T.Color(NACHT) } }; let fotoAlt = '';
  foto.onBeforeCompile = s => { Object.assign(s.uniforms, eigen); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float raster; uniform float hell; uniform vec3 nacht;').replace('#include <map_fragment>', `vec4 bildton; vec2 gr = vec2(textureSize(map, 0)); if (raster > 0.) { vec2 n = vec2(raster * gr.x / gr.y, raster); bildton = textureLod(map, (floor(vMapUv * n) + .5) / n, max(0., log2(gr.y / raster) - .5)); } else bildton = texture2D(map, vMapUv); diffuseColor.rgb = mix(nacht, bildton.rgb, hell);`); };
  const setzeFoto = b => { foto.map?.dispose(); const t = new T.Texture(b); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true; foto.map = t; foto.needsUpdate = true; };
  const FERN = -13, stadt = new T.Mesh(new T.PlaneGeometry(1, 1), foto); stadt.position.z = FERN; stadt.renderOrder = -1; szene.add(stadt); setzeFoto(foto1); fotoAlt = erstes;

  /* ---- Münzen ---- */
  const muenzen = [], mGold = new T.MeshStandardMaterial({ color: '#ffb52e', metalness: 1, roughness: .2, envMap: eStudio, envMapIntensity: 1.6 }), mz = new T.CylinderGeometry(.4, .4, .08, 48).rotateX(Math.PI / 2), mr = new T.TorusGeometry(.37, .05, 14, 48); for (let i = 0; i < 7; i++) { const g = new T.Group(), a = new T.Mesh(mr, mGold), b = new T.Mesh(mr, mGold); a.position.z = .035; b.position.z = -.035; g.add(new T.Mesh(mz, mGold), a, b); szene.add(g); muenzen.push(g); }

  /* ---- Größe ---- */
  let B = 16, hk = false, e = 1, dichte = Math.min(devicePixelRatio || 1, schwach ? 1.25 : 2), frisch = true;
  const groesse = () => {
    const w = leinwand.clientWidth, h = leinwand.clientHeight; if (!w || !h) return; r.setPixelRatio(dichte); r.setSize(w, h, false); auge.aspect = w / h; auge.updateProjectionMatrix(); B = HOEHE * w / h; hk = w / h < .8; e = HOEHE * spiel.p / h; frisch = true;
    const n = fotoName(); if (n !== fotoAlt) { fotoAlt = n; bild(n, { imageOrientation: 'flipY' }).then(b => { if (fotoAlt === n) { setzeFoto(b); lege(); } }); } lege();
  };
  const lege = () => { const b = foto.map.image, v = b.width / b.height, k = (WEIT - FERN) / WEIT, fh = Math.max(HOEHE * k * 1.07, B * k * 1.05 / v); stadt.scale.set(fh * v, fh, 1); stadt.userData = { rest: fh * v - B * k, y: (HOEHE * k - fh) / 2 + HOEHE * k * .02 }; };
  /* Das laufende Spiel einfrieren: Bild auf die Tafel, Farben in die fliegenden Pixel */
  let fig = { x: 0, y: 0 };
  const einfrieren = () => {
    const { LW, LH } = spiel.mass, k = Math.max(2, Math.min(8, Math.floor(2048 / Math.max(LW, LH)))); kleinbild.width = LW; kleinbild.height = LH; const z = kleinbild.getContext('2d', { willReadFrequently: true }); spiel.zeichne(z, false);
    if (tafelbild.width !== LW * k || tafelbild.height !== LH * k) { tafelbild.width = LW * k; tafelbild.height = LH * k; tb.dispose(); } const g = tafelbild.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(kleinbild, 0, 0, LW * k, LH * k); tb.needsUpdate = true;
    const bw = LW * e, bh = LH * e, mx = (bw - B) / 2, my = (HOEHE - bh) / 2; platte.scale.set(bw, bh, 1); platte.position.set(mx, my, 0); rand.scale.set(bw, bh, .35); rand.position.set(mx, my, -.18);
    fig = { x: -B / 2 + (Math.round(spiel.ente.x) + .5) * e, y: HOEHE / 2 - (Math.round(spiel.ente.y) + .5) * e };
    const d = z.getImageData(0, 0, LW, LH).data; teile.forEach((t, i) => { let x, y; if (i % 5) { const w = zufall() * PI2, q = Math.sqrt(zufall()) * 46; x = spiel.ente.x + Math.cos(w) * q * 1.25; y = spiel.ente.y + Math.sin(w) * q; } else { x = zufall() * LW; y = zufall() * LH; } x = Math.round(Math.min(LW - 1, Math.max(0, x))); y = Math.round(Math.min(LH - 1, Math.max(0, y))); const o = (y * LW + x) * 4; t.x = -B / 2 + (x + .5) * e; t.y = HOEHE / 2 - (y + .5) * e; splitter.setColorAt(i, farbton.set(`rgb(${d[o]},${d[o + 1]},${d[o + 2]})`)); }); splitter.instanceColor.needsUpdate = true;
  };

  /* ---- Drehen von Hand ---- */
  const hand = { dreh: 0, kipp: 0, v: 0, zieht: false };

  /* Ruhepunkte der Ente: Weg, x, y, Größe, Drehung, Kippen, Neigung */
  const PUNKTE = () => hk ? [[1.95, 0, 1.05, 1.62, -PI2 - .55, .06, .12], [2.9, .1, 1, 1.66, -PI2 - .8, .1, .1], [3.3, 0, 1, 1.9, -PI2 - 1.05, .06, 0], [4.25, 0, 1, 1.9, -PI2 - 1.2, .06, 0], [5.4, 0, 1.05, 1.86, -PI2 * 1.5 - .9, .1, 0], [6.4, 0, 1.05, 1.86, -PI2 * 2 - .75, .06, 0], [7, 0, 1.05, 1.9, -PI2 * 2 - .95, .06, 0]]
    : [[1.95, B * .05, .25, 2.25, -PI2 - .55, .06, .12], [2.9, B * .06, .15, 2.35, -PI2 - .8, .12, .1], [3.3, B * .075, .1, 2.75, -PI2 - 1.05, .06, 0], [4.25, B * .075, .1, 2.75, -PI2 - 1.2, .06, 0], [5.4, B * .07, .1, 2.65, -PI2 * 1.5 - .9, .1, 0], [6.4, B * .07, .1, 2.65, -PI2 * 2 - .75, .06, 0], [7, B * .075, .1, 2.75, -PI2 * 2 - .95, .06, 0]];
  const punkt = w => { const P = PUNKTE(); let i = 0; while (i < P.length - 2 && w > P[i + 1][0]) i++; const t = weich(stueck(w, P[i][0], P[i + 1][0])); return P[i].map((a, n) => misch(a, P[i + 1][n], t)); };

  const zeige = (w, zeit, dt) => {
    if (frisch) { einfrieren(); frisch = false; }
    const u = stueck(w, .3, 1.95), kipp = sanft(stueck(u, 0, .42)), ab = weich(stueck(u, .5, .92)), ruhe = stueck(w, 1.6, 2.1);
    flach.value = 1 - weich(stueck(u, .05, .4)) * .62;
    /* Tafel kippt, fällt nach hinten weg */
    tafel.rotation.set(.1 * kipp - ab * .75, -.52 * kipp - ab * .25, -.02 * kipp); tafel.position.set(-.2 * kipp * (B / 16), -ab * ab * (hk ? 22 : 19), -2.6 * kipp - ab * 7); tafel.visible = u < .93; vorne.color.setScalar(1 - ab * .75); rand.visible = kipp > .001;
    if (tafel.visible) { teile.forEach((t, i) => { const a = stueck(u, .1 + t.v * .3, .55 + t.v * .36), f = 1 - (1 - a) ** 2.2, dx = t.x - fig.x, dy = t.y - fig.y; V.set(t.x + dx * f * .9 + t.s * f, t.y + dy * f * .7 - a * a * 2.4, f * t.z + .001); S.setScalar(a ? e * misch(1, t.g, f) * (1 - weich(stueck(a, .72, 1))) : 0); splitter.setMatrixAt(i, M.compose(V, Q.setFromEuler(E.set(t.w[0] * f, t.w[1] * f, 0)), S)); }); splitter.instanceMatrix.needsUpdate = true; }

    /* Ente: erst Teil des Spielbilds, dann frei */
    const z = punkt(Math.max(w, 1.95)), los = sanft(stueck(u, .3, 1)), auf = weich(stueck(u, .04, .34)), platzt = stueck(u, .4, .78);
    tafel.updateMatrix(); V.set(fig.x, fig.y, .02 + auf * 1.4).applyMatrix4(M.compose(tafel.position.clone().multiplyScalar(1 - ab), Q.setFromEuler(E.set(.1 * kipp, -.52 * kipp, 0)), S.setScalar(1)));
    const schweben = Math.sin(zeit * 1.15) * .1 * ruhe, wiegen = Math.sin(zeit * .55) * .1 * ruhe;
    haltung.position.set(misch(V.x, z[1], los), misch(V.y, z[2], los) + Math.sin(los * Math.PI) * .5 + schweben, misch(V.z, 0, los)); haltung.scale.setScalar(misch(12 * e * (1 + auf * .25), z[3], los));
    const nurHand = stueck(w, 3.05, 3.2) * (1 - stueck(w, 4.2, 4.6)); if (!hand.zieht) { hand.dreh += hand.v * dt; hand.v *= Math.exp(-2.6 * dt); if (nurHand < .5) { const voll = Math.round(hand.dreh / PI2) * PI2; hand.dreh -= voll; hand.v = 0; hand.dreh *= Math.exp(-3 * dt); hand.kipp *= Math.exp(-3 * dt); } else hand.kipp *= Math.exp(-1.2 * dt); }
    haltung.rotation.set(misch(.1 * kipp, z[5], los) + hand.kipp * nurHand, misch(-.52 * kipp, z[4], los) + wiegen + hand.dreh * (nurHand > 0 || !hand.dreh ? 1 : weich(1 - stueck(w, 4.6, 5))), 0);
    koerper.rotation.z = misch(NEIGUNG, z[6] + Math.sin(zeit * .8) * .025 * ruhe, los); koerper.scale.set(1, 1, Math.max(.02, auf)); koerper.visible = auf > .5;
    pixelente.visible = platzt < 1; if (pixelente.visible) { kloetze.forEach((k, i) => { const a = grenze(platzt * 1.3 - k.v), f = 1 - (1 - a) ** 2; V.set(k.x / 12 + k.r[0] * f, k.y / 12 + k.r[1] * f - a * a * .7, k.r[2] * f * 1.2); const g = 1 / 12 * (1 - weich(stueck(a, .45, 1))); S.set(g * misch(1, 1.25, f), g * misch(1, 1.25, f), g * misch(1 + auf * (k.t * 2.06), 1.25, Math.min(1, f * 3))); pixelente.setMatrixAt(i, M.compose(V, Q.setFromEuler(E.set(k.d[0] * f, k.d[1] * f, 0)), S)); }); pixelente.instanceMatrix.needsUpdate = true; }

    /* Gummi, Gold, Glas: der Schnitt wandert von unten nach oben */
    const g1 = stueck(w, 4.3, 5), g2 = stueck(w, 5.5, 6.2), h = z[3] * 1.12, y = haltung.position.y, l1 = g1 <= 0 ? -99 : g1 >= 1 ? 99 : y - h + 2 * h * weich(g1), l2 = g2 <= 0 ? -99 : g2 >= 1 ? 99 : y - h + 2 * h * weich(g2);
    s1o.constant = -l1; s1u.constant = l1; s2o.constant = -l2; s2u.constant = l2; enten[0].visible = g1 < 1; enten[1].visible = g1 > 0 && g2 < 1; enten[2].visible = g2 > 0;

    /* München stellt sich scharf */
    const da = stueck(u, .5, 1), stufe = Math.floor(da * 7); stadt.visible = da > 0; eigen.hell.value = weich(stueck(u, .5, .8)); eigen.raster.value = stufe >= 7 ? 0 : 10 * 2 ** stufe;
    const lauf = stueck(w, 1.5, 7), spiel2 = stadt.userData; stadt.position.x = spiel2.rest * (hk ? .46 - lauf * .92 : .3 - lauf * .6); stadt.position.y = spiel2.y;

    /* Münzen kreisen um die Ente */
    const mAn = weich(stueck(w, 1.55, 2.05)), mAb = weich(stueck(w, 2.75, 3.25)); muenzen.forEach((m, i) => { m.visible = mAn > 0 && mAb < 1; if (!m.visible) return; const a = i / 7 * PI2 + w * 1.5 + zeit * .35, R = z[3] * (1.42 + (1 - mAn) * 1.5 + mAb * 2.5), n = haltung.position; m.position.set(n.x + Math.cos(a) * R, n.y + z[3] * .12 + Math.sin(a) * R * .3 + mAb * 3 + Math.sin(zeit * 1.4 + i) * .08, Math.sin(a) * -R * .95); m.scale.setScalar(z[3] * .43 * mAn * (1 - mAb)); m.rotation.y = zeit * 2.2 + i * .9; });
    sonne.position.set(haltung.position.x - 9, 12, 12); sonne.target.position.copy(haltung.position); r.render(szene, auge);
  };

  groesse(); /* einmal alles zeichnen, damit beim Scrollen nichts ruckelt */ for (const w of [.32, 1.2, 1.9, 2.4, 4.6, 5.8, 6.5]) zeige(w, 0, .016); frisch = true;
  /* Zu langsam: Schritt für Schritt weniger Bildpunkte */
  let summe = 0, zahl = 0; const messe = ms => { if (ms > 200) return; summe += ms; if (++zahl < 45) return; const m = summe / zahl; summe = zahl = 0; if (m > 23 && dichte > .85) { dichte = Math.max(.8, dichte * .78); r.setPixelRatio(dichte); r.setSize(leinwand.clientWidth, leinwand.clientHeight, false); } };
  return { zeige, groesse, hand, messe, neuesBild() { frisch = true; }, get dichte() { return dichte; } };
}
