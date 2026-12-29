/* Das Pixelspiel am Anfang der 3D-Seite: Eine Badeente fliegt durch München und holt Münzen. Eingebunden von ente.js.
   Das Spiel läuft von selbst. Wer tippt, übernimmt für ein paar Sekunden. Verlieren kann man nicht, die Ente prallt an Türmen nur ab.
   Gezeichnet wird auf einer sehr kleinen Fläche, die hart vergrößert wird. */
const F = { nacht: '#0b1a33', dunkel: '#143a70', blau: '#2F5B95', himmel: '#4b8be0', hell: '#9cc7ff', wolke: '#6ea4ea', weiss: '#ffffff', creme: '#eef4fb', gelb: '#f7b733', rot: '#e2513b', dachrand: '#8a3a24', braun: '#5a3a26', stein: '#a5733f', sand: '#d9b382', gruen: '#3c8f4e', blatt: '#7cc36a', grau: '#7c8796' };
/* 5 mal 7 Punkte je Zeichen, nur was gebraucht wird */
const SCHRIFT = { 0: '0E11131519110E', 1: '040C040404040E', 2: '0E11010204081F', 3: '1F02040201110E', 4: '02060A121F0202', 5: '1F101E0101110E', 6: '0608101E11110E', 7: '1F010204080808', 8: '0E11110E11110E', 9: '0E11110F01020C', M: '111B1515111111', U: '1111111111110E', C: '0E11101010110E', Q: '0E11111115120D', A: '0E11111F111111', K: '11121418141211', '!': '04040404040004' };

export function baueSpiel(flaeche, figur) {
  const x = flaeche.getContext('2d', { alpha: false }); let LW = 192, LH = 120, sockel = 0, hoch = false, p = 1;
  const block = (z, f, a, b, w, h) => { z.fillStyle = f; z.fillRect(a, b, w, h); };
  const wort = (z, t, a, b, f = F.weiss, schatten = F.nacht) => [...t].forEach((c, n) => { const g = SCHRIFT[c]; if (g) for (const [d, farbe] of schatten ? [[1, schatten], [0, f]] : [[0, f]]) for (let r = 0; r < 7; r++) { const v = parseInt(g.slice(r * 2, r * 2 + 2), 16); for (let s = 0; s < 5; s++) if (v >> (4 - s) & 1) block(z, farbe, a + n * 6 + s + d, b + r + d, 1, 1); } });

  /* ---- Bauwerke, einmal vorgezeichnet. m = Mitte, y = Oberkante ---- */
  const BH = 150, male = (w, zeichne) => { const c = document.createElement('canvas'); c.width = w; c.height = BH; zeichne(c.getContext('2d')); return c; };
  const dach = (z, m, y, n, je) => { for (let i = 0; i < n; i++) { const w = 1 + Math.floor(i / je) * 2; block(z, F.gruen, m - (w >> 1), y + i, w, 1); block(z, F.blatt, m - (w >> 1), y + i, Math.max(1, w >> 2), 1); } };
  const domturm = (z, m) => {
    let y = 2; block(z, F.gelb, m, 0, 1, 2); for (const [w, h] of [[1, 2], [3, 1], [7, 2], [9, 1], [11, 4], [9, 1], [7, 1]]) { block(z, F.gruen, m - (w >> 1), y, w, h); block(z, F.blatt, m - (w >> 1), y, Math.max(1, w >> 2), h); y += h; }
    block(z, F.stein, m - 6, y, 13, BH); block(z, F.sand, m - 6, y, 3, BH); block(z, F.braun, m + 4, y, 3, BH); block(z, F.sand, m - 7, y, 15, 2); block(z, F.weiss, m - 2, y + 5, 5, 5); block(z, F.nacht, m, y + 6, 1, 2); block(z, F.nacht, m, y + 8, 2, 1); for (let i = 15; i < BH; i += 11) block(z, F.braun, m - 2, y + i, 5, 6);
  };
  const BAUTEN = [
    /* Frauenkirche */ { w: 72, h: 62, tor: [0, 33], bild: male(72, z => { for (let i = 0; i < 12; i++) block(z, i ? F.rot : F.dachrand, 30, 36 + i, 30 + (i >> 1), 1); block(z, F.stein, 30, 48, 36, BH); for (let i = 36; i < 64; i += 7) block(z, F.braun, i, 53, 2, 9); domturm(z, 8); domturm(z, 25); }) },
    /* Neues Rathaus */ { w: 66, h: 64, tor: [23, 43], bild: male(66, z => { block(z, F.dunkel, 0, 34, 66, 7); block(z, F.sand, 0, 41, 66, BH); for (let i = 2; i < 66; i += 7) { block(z, F.creme, i, 41, 3, 1); block(z, F.braun, i, 45, 3, 6); block(z, F.braun, i, 55, 3, 6); } const m = 33; dach(z, m, 0, 18, 4); block(z, F.grau, m - 7, 18, 15, BH); block(z, F.sand, m - 7, 18, 11, BH); block(z, F.creme, m - 7, 18, 3, BH); block(z, F.braun, m - 8, 18, 17, 1); block(z, F.braun, m - 8, 34, 17, 1); block(z, F.weiss, m - 2, 23, 6, 6); block(z, F.nacht, m + 1, 24, 1, 3); for (let i = 38; i < BH; i += 10) { block(z, F.braun, m - 3, i, 2, 6); block(z, F.braun, m + 2, i, 2, 6); } for (const d of [-9, 9]) { dach(z, m + d, 26, 9, 4); block(z, F.sand, m + d - 2, 35, 5, BH); } }) },
    /* Olympiaturm */ { w: 20, h: 66, tor: [3, 17], bild: male(20, z => { block(z, F.rot, 10, 0, 1, 4); block(z, F.weiss, 10, 4, 1, 4); block(z, F.rot, 9, 8, 3, 6); block(z, F.creme, 9, 14, 3, 6); block(z, F.grau, 5, 20, 11, 3); block(z, F.dunkel, 4, 23, 13, 3); block(z, F.creme, 3, 26, 15, 2); block(z, F.dunkel, 4, 28, 13, 2); block(z, F.grau, 6, 30, 9, 2); block(z, F.grau, 8, 32, 5, BH); block(z, F.creme, 8, 32, 2, BH); }) },
    /* Alter Peter */ { w: 40, h: 60, tor: [3, 21], bild: male(40, z => { for (let i = 0; i < 10; i++) block(z, i ? F.rot : F.dachrand, 14, 40 + i, 22 + (i >> 1), 1); block(z, F.creme, 14, 50, 25, BH); const m = 12; block(z, F.gelb, m, 0, 1, 2); dach(z, m, 2, 14, 5); block(z, F.gruen, m - 4, 16, 9, 2); block(z, F.creme, m - 3, 18, 7, 6); block(z, F.nacht, m - 1, 19, 3, 5); block(z, F.gruen, m - 6, 24, 13, 2); block(z, F.creme, m - 6, 26, 13, BH); block(z, F.weiss, m - 6, 26, 4, BH); block(z, F.grau, m + 4, 26, 3, BH); block(z, F.nacht, m - 2, 29, 5, 5); block(z, F.gelb, m, 30, 1, 2); for (let i = 39; i < BH; i += 11) block(z, F.dunkel, m - 1, i, 3, 6); }) }
  ];
  const HAEUSER = [[F.creme, 34, 14], [F.sand, 28, 11], [F.gelb, 32, 16], [F.creme, 30, 12], [F.sand, 34, 15], [F.creme, 26, 10], [F.gelb, 30, 13]].map(([f, w, h]) => ({ w, h, bild: male(w, z => { for (let i = 0; i < 7; i++) block(z, i ? F.rot : F.dachrand, 6 - i, i, w - 12 + i * 2, 1); block(z, f, 0, 7, w, BH); for (let i = 3; i < w - 3; i += 6) for (let j = 11; j < BH; j += 8) block(z, F.dunkel, i, j, 2, 4); }) }));
  const FERNE = [[16, 20], [12, 27], [20, 22], [9, 34], [18, 24], [14, 30], [22, 19], [10, 26], [17, 31], [20, 21]], WOLKEN = [[30, 14, 1], [120, 34, 1], [215, 8, 2], [290, 42, 1]];
  const HAEUSER_BREIT = HAEUSER.reduce((s, h) => s + h.w, 0), FERNE_BREIT = FERNE.reduce((s, f) => s + f[0], 0);

  /* ---- Welt ---- */
  let weg = 0, zeit = 0, punkte = 0, hand = 0, blitz = [], quak = 0, tuerme = [], muenzen = [];
  const ente = { x: 120, y: 50, v: 0, fluegel: 0 }, ABSTAND = 62;
  const boden = () => LH - sockel, setze = b => { const t = BAUTEN[b.art]; b.oben = boden() - t.h; b.links = b.x + t.tor[0]; b.rechts = b.x + t.tor[1]; };
  const naechster = x0 => { const art = tuerme.length ? (tuerme.at(-1).art + 1) % BAUTEN.length : 1, b = { x: x0, art }; setze(b); tuerme.push(b); const m = (b.links + b.rechts) / 2; [-1, 0, 1].forEach(i => muenzen.push({ x: m + i * 15, y: Math.max(b.oben - 21 + Math.abs(i) * 4, hoch ? 0 : Math.round(78 / p) + 15) })); const nach = b.x + BAUTEN[art].w + ABSTAND / 2; [-1, 0, 1].forEach(i => muenzen.push({ x: nach + i * 13, y: boden() - 48 - Math.abs(i) * 5 })); };
  const fuelle = () => { while (!tuerme.length || tuerme.at(-1).x + BAUTEN[tuerme.at(-1).art].w < weg + LW + 40) { const l = tuerme.at(-1); naechster(l ? l.x + BAUTEN[l.art].w + ABSTAND : LW * .78); } tuerme = tuerme.filter(b => b.x + BAUTEN[b.art].w > weg - 10); muenzen = muenzen.filter(m => m.x > weg - 10); };

  const flattern = () => { ente.v = -44; ente.fluegel = .22; };
  const schritt = dt => {
    zeit += dt; weg += 25 * dt; hand = Math.max(0, hand - dt); quak = Math.max(0, quak - dt); ente.fluegel = Math.max(0, ente.fluegel - dt); fuelle();
    const wx = weg + ente.x, vor = tuerme.find(b => b.rechts + 15 > wx), nah = vor && vor.links - 34 < wx, ziel = nah ? vor.oben - 19 : boden() - 47;
    if (!hand && ente.y > ziel && ente.v > -4) flattern();
    ente.v = Math.min(60, ente.v + 105 * dt); ente.y += ente.v * dt; if (ente.y < 14) { ente.y = 14; ente.v = 0; } if (ente.y > boden() - 24) { ente.y = boden() - 24; flattern(); }
    for (const b of tuerme) if (wx + 9 > b.links && wx - 10 < b.rechts && ente.y + 10 > b.oben + 3) { ente.v = -62; ente.y = Math.min(ente.y, b.oben + 1); quak = .8; }
    muenzen = muenzen.filter(m => { if (Math.abs(m.x - wx) < 15 && Math.abs(m.y - ente.y) < 14) { punkte = (punkte + 1) % 1000; blitz.push({ x: m.x, y: m.y, t: 0 }); return false; } return true; }); blitz = blitz.filter(b => (b.t += dt) < .35);
  };

  const reihe = (liste, breit, tempo, zeichne) => { let a = -((weg * tempo) % breit); while (a < LW) for (const e of liste) { const w = e.w || e[0]; if (a + w > 0 && a < LW) zeichne(e, Math.round(a)); a += w; } };
  const zeichne = (z = x, mitEnte = true) => {
    const B = boden(), dunst = B - 56; block(z, F.himmel, 0, 0, LW, LH); block(z, F.hell, 0, dunst, LW, LH); for (let i = 0; i < LW; i += 2) block(z, F.hell, i, dunst - 1, 1, 1);
    for (const [a, b, g] of WOLKEN) { const wx = Math.round(((a - weg * .12) % 340 + 340) % 340) - 40, wy = b + (hoch ? 14 : 0); block(z, F.wolke, wx, wy + 4 * g, 22 * g, 5 * g); block(z, F.wolke, wx + 4 * g, wy + g, 8 * g, 4 * g); block(z, F.wolke, wx + 10 * g, wy, 7 * g, 5 * g); }
    reihe(FERNE, FERNE_BREIT, .3, ([w, h], a) => { block(z, '#6fa0dc', a, B - h - 8, w, LH); }); reihe(FERNE.slice().reverse(), FERNE_BREIT, .55, ([w, h], a) => { block(z, F.blau, a, B - h * .7 - 4 | 0, w, LH); for (let i = a + 3; i < a + w - 3; i += 5) block(z, '#4676b4', i, (B - h * .7 | 0), 1, 2); });
    for (const b of tuerme) { const a = Math.round(b.x - weg); if (a < LW && a > -80) z.drawImage(BAUTEN[b.art].bild, a, b.oben); }
    reihe(HAEUSER, HAEUSER_BREIT, 1, (h, a) => z.drawImage(h.bild, a, B - h.h - 2));
    if (sockel) { const y = LH - Math.round(sockel * .42); block(z, F.gruen, 0, y - 3, LW, LH); for (let i = -((weg | 0) % 11); i < LW; i += 11) { block(z, F.gruen, i, y - 8, 8, 6); block(z, F.blatt, i + 1, y - 8, 3, 2); } block(z, F.grau, 0, y + 4, LW, LH); block(z, F.creme, 0, y + 4, LW, 1); for (let i = -((weg | 0) % 16); i < LW - 60; i += 16) block(z, F.creme, i, y + 11, 8, 1); }
    const dreh = [5, 3, 1, 3][(zeit * 6 | 0) % 4]; for (const m of muenzen) { const a = Math.round(m.x - weg), b = Math.round(m.y); if (a > LW + 6) continue; block(z, F.nacht, a - (dreh >> 1) - 1, b - 4, dreh + 2, 8); block(z, F.gelb, a - (dreh >> 1), b - 3, dreh, 6); block(z, F.weiss, a - (dreh >> 1) + (dreh > 1 ? 1 : 0), b - 2, 1, 3); }
    for (const b of blitz) { const r = 3 + b.t * 26 | 0, a = Math.round(b.x - weg), c = Math.round(b.y); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) block(z, F.weiss, a + i * r, c + j * r, 2, 2); }
    wort(z, `MUC ${String(punkte).padStart(3, '0')}`, LW - 50, hoch ? LH - 11 : Math.round(Math.max(LH * .1, 78 / p)));
    if (!mitEnte) return;
    const a = Math.round(ente.x) - 13, b = Math.round(ente.y) - 12; z.drawImage(figur, a, b);
    /* Flügel */ const oben = ente.fluegel > .1, fy = b + (oben ? 8 : 14), form = oben ? [[0, 3], [0, 6], [1, 8], [2, 8], [4, 6]] : [[4, 6], [2, 8], [1, 9], [0, 7], [1, 4]]; form.forEach(([i, w], n) => { block(z, '#d98a1c', a + 5 + i, fy + n, w + 1, oben ? 2 : 1); block(z, n % 4 ? '#ffe08a' : '#ffd257', a + 6 + i, fy + n, w - 1, 1); });
    if (quak) { const t = Math.min(a + 20, LW - 34); block(z, F.weiss, t, b - 11, 33, 11); block(z, F.weiss, t + 4, b, 3, 2); wort(z, 'QUAK!', t + 2, b - 9, F.nacht, null); }
  };

  return {
    ente, zeichne, flaeche, get p() { return p; }, get mass() { return { LW, LH }; },
    /* Punktgröße in ganzen Gerätepunkten, sonst werden die Pixel ungleich groß */
    groesse(W, H) { const dpr = devicePixelRatio || 1; hoch = W / H < .8; p = Math.max(1, Math.round(hoch ? Math.min(W * dpr / 100, H * dpr / 206) : Math.min(H * dpr / 118, W * dpr / 150))) / dpr; const nw = Math.ceil(W / p), nh = Math.ceil(H / p); if (nw === LW && nh === LH && flaeche.width === LW) return; const alt = ente.y - boden(); LW = nw; LH = nh; sockel = hoch ? Math.round(LH * .2) : 0; flaeche.width = LW; flaeche.height = LH; flaeche.style.width = LW * p + 'px'; flaeche.style.height = LH * p + 'px'; ente.x = Math.round(LW * (hoch ? .42 : .64)); ente.y = tuerme.length ? boden() + alt : boden() - 50; tuerme.length ? tuerme.forEach(setze) : fuelle(); muenzen = tuerme.length ? muenzen : []; zeichne(); },
    tipp() { hand = 3.2; flattern(); ente.v = -50; }, schritt
  };
}
