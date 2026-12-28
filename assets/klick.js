/* Werbeanzeigen-Seite: 3D-Mauszeiger, Umschalter, Suche, Auktion, Beispiele, Rechner. Gestaltung in klick.css, T(de, en) aus site.js. */
(() => {
  const bewegt = document.documentElement.classList.contains('se-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const seite = $('.kl'), buehne = $('[data-buehne]'), feld = $('[data-tippen]');

  /* ---- Suche: tippen, normale Treffer erscheinen, dann springt die Anzeige darüber ---- */
  const BEGRIFF = { ort: T('burger münchen', 'burger munich'), shop: T('scharfe soße', 'hot sauce') };
  let uhr;
  const suche = (art, vorlauf) => {
    clearTimeout(uhr);
    const wort = BEGRIFF[art];
    if (!bewegt) { feld.textContent = wort; return; }
    buehne.classList.add('tippt', 'ohne'); buehne.classList.remove('klickt'); feld.textContent = '';
    let i = 0;
    const springen = () => { buehne.classList.remove('ohne'); uhr = setTimeout(() => buehne.classList.add('klickt'), 700); };
    const treffer = () => { buehne.classList.remove('tippt'); uhr = setTimeout(springen, 900); };
    const weiter = () => { feld.textContent = wort.slice(0, ++i); uhr = setTimeout(i < wort.length ? weiter : treffer, i < wort.length ? 38 + (i * 37) % 45 : 220); };
    uhr = setTimeout(weiter, vorlauf);
  };

  /* ---- Rechner ---- */
  const zahl = (n, st = n < 10 && n % 1 ? 1 : 0) => n.toLocaleString(T('de-DE', 'en-GB'), { minimumFractionDigits: st, maximumFractionDigits: st });
  const euro = (n, st) => T(zahl(n, st) + ' €', '€' + zahl(n, st)), prozent = n => zahl(n) + T(' %', '%');
  const cent = n => euro(n, n % 1 ? 2 : 0);
  const r = id => +$('#k-' + id).value;
  const EINHEIT = { budget: euro, klick: cent, anfrage: prozent, kunde: prozent, 's-budget': euro, 's-klick': cent, 's-kauf': prozent, 's-wert': euro };
  const kreise = $('[data-kreise]');
  let gerechnet = false;
  const rechne = () => {
    const shop = seite.dataset.fuer === 'shop', w = {};
    Object.entries(EINHEIT).forEach(([id, form]) => {
      const e = $('#k-' + id), text = form(+e.value);
      e.style.setProperty('--voll', (e.value - e.min) / (e.max - e.min) * 100 + '%'); e.setAttribute('aria-valuetext', text); $('#k-' + id + '-wert').textContent = text;
    });
    let ende;
    if (shop) { w.besucher = r('s-budget') / r('s-klick'); w.mitte = w.besucher * r('s-kauf') / 100; ende = w.mitte * r('s-wert'); }
    else { w.besucher = r('budget') / r('klick'); w.mitte = w.besucher * r('anfrage') / 100; ende = w.mitte * r('kunde') / 100; }
    const werte = { besucher: zahl(w.besucher), mitte: zahl(w.mitte), ende: shop ? euro(ende, 0) : zahl(ende), je: shop ? euro(ende / r('s-budget'), 2) : cent(Math.round(r('budget') / w.mitte)) };
    Object.entries(werte).forEach(([k, v]) => { const e = $(`[data-w="${k}"]`); e.textContent = v; e.style.setProperty('--l', v.length); }); // --l: lange Zahlen werden kleiner gesetzt
    /* Kreisflächen im echten Verhältnis: Durchmesser ist die Wurzel aus dem Anteil */
    const a = w.mitte / w.besucher;
    kreise.style.setProperty('--m', Math.sqrt(a)); kreise.style.setProperty('--e', shop ? 0 : Math.sqrt(a * r('kunde') / 100));
  };
  $$('.kl-rechner input').forEach(e => e.addEventListener('input', () => { gerechnet = true; rechne(); }));

  /* Wer gerechnet hat, findet seine Werte im Nachrichtenfeld des Kontaktformulars (site.js liest wg-frage) */
  $$('[data-anfrage]').forEach(a => a.addEventListener('click', () => {
    if (!gerechnet) return;
    const w = Object.fromEntries($$('[data-w]').map(e => [e.dataset.w, e.textContent])), t = i => $('#k-' + i + '-wert').textContent;
    const text = seite.dataset.fuer === 'shop'
      ? T(`Es geht um Werbeanzeigen für einen Onlineshop.\nMeine Beispielrechnung: ${t('s-budget')} Werbebudget im Monat, ${t('s-klick')} pro Klick, ${w.mitte} Bestellungen, ${w.ende} Umsatz.\n\n`, `This is about ads for an online shop.\nMy example calculation: ${t('s-budget')} ad budget per month, ${t('s-klick')} per click, ${w.mitte} orders, ${w.ende} revenue.\n\n`)
      : T(`Es geht um Werbeanzeigen für einen Betrieb vor Ort.\nMeine Beispielrechnung: ${t('budget')} Werbebudget im Monat, ${t('klick')} pro Klick, ${w.mitte} Anfragen, ${w.ende} neue Kunden.\n\n`, `This is about ads for a local business.\nMy example calculation: ${t('budget')} ad budget per month, ${t('klick')} per click, ${w.mitte} enquiries, ${w.ende} new customers.\n\n`);
    try { sessionStorage.setItem('wg-frage', text); } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ }
  }));

  /* ---- Umschalter: ein Klick ändert die ganze Seite, der geklickte Knopf bleibt an seiner Stelle ---- */
  const knoepfe = $$('[data-ziel]');
  knoepfe.forEach(k => k.addEventListener('click', () => {
    const art = k.dataset.ziel; if (seite.dataset.fuer === art) return;
    const vorher = k.getBoundingClientRect().top;
    seite.dataset.fuer = art;
    knoepfe.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ziel === art)));
    rechne(); suche(art, 150);
    scrollBy({ top: k.getBoundingClientRect().top - vorher, behavior: 'instant' });
  }));

  /* ---- Auktion: Stand folgt dem Schritt, der gerade gelesen wird ---- */
  const auktion = $('[data-auktion]'), schritte = $$('.se-schritt');
  if (bewegt) {
    const stand = () => {
      const h = innerHeight, breit = innerWidth >= 900, unten = auktion.getBoundingClientRect().bottom, linie = breit ? h * .62 : unten + (h - unten) * .45;
      const n = schritte.reduce((a, s, i) => s.getBoundingClientRect().top + (breit ? s.offsetHeight * .3 : 40) < linie ? i + 1 : a, 0);
      if (auktion.dataset.stand === String(n)) return;
      auktion.dataset.stand = n; schritte.forEach((s, i) => s.classList.toggle('dran', i + 1 === Math.max(1, n)));
    };
    let wartet = false;
    const an = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; stand(); }); } };
    addEventListener('scroll', an, { passive: true }); addEventListener('resize', an); stand();
  }

  /* ---- Drei Aufgaben: immer genau eine offen ---- */
  const tun = $$('[data-tun] > li');
  const oeffnen = li => tun.forEach(l => { const an = l === li; l.classList.toggle('offen', an); $('button', l).setAttribute('aria-expanded', String(an)); });
  tun.forEach(li => { $('button', li).addEventListener('click', () => oeffnen(li)); $('.kl-tun__bild', li).addEventListener('click', () => oeffnen(li)); });
  oeffnen(tun[0]);

  /* ---- Einmal hereinkommen ---- */
  const einmal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); einmal.unobserve(e.target); } }), { threshold: .35 });
  $$('[data-kreise], .kl-werke').forEach(e => einmal.observe(e));
  if (bewegt) { suche('ort', 1e9); new IntersectionObserver(([e], io) => { if (e.isIntersecting) { io.disconnect(); suche(seite.dataset.fuer, 300); } }, { threshold: .45 }).observe(buehne); }
  rechne();

  /* ---- 3D-Mauszeiger hinter den dunklen Abschnitten ----
     Form: Umriss mit runden Ecken, zu einem Körper mit gewölbter Kante gezogen. Licht: gedachte blaue und weiße
     Leuchtflächen, die sich im dunklen Lack spiegeln. Gezeichnet wird nur, solange ein dunkler Abschnitt zu sehen ist. */
  const flaeche = $('[data-zeiger3d]'), gl = flaeche.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) { flaeche.remove(); return; }
  const ECKEN = [[5, 2.5], [5, 20.6], [10, 16.2], [13, 23.2], [17.2, 20.9], [13.3, 14.7], [20, 14]].map(([x, y]) => [(x - 11) / 10, (12.6 - y) / 10]);
  const rand = [];
  ECKEN.forEach((p, i) => {
    const a = ECKEN[(i + 6) % 7], b = ECKEN[(i + 1) % 7], n = (q, w) => { const d = Math.hypot(w[0] - q[0], w[1] - q[1]); return [(w[0] - q[0]) / d, (w[1] - q[1]) / d]; };
    const u = n(p, a), v = n(p, b), kreuz = u[0] * v[1] - u[1] * v[0], aussen = kreuz < 0, rad = aussen ? .17 : .05;
    const halb = Math.acos(u[0] * v[0] + u[1] * v[1]) / 2, m = n([0, 0], [u[0] + v[0], u[1] + v[1]]), mitte = [p[0] + m[0] * rad / Math.sin(halb), p[1] + m[1] * rad / Math.sin(halb)];
    const w0 = Math.atan2(p[1] + u[1] * rad / Math.tan(halb) - mitte[1], p[0] + u[0] * rad / Math.tan(halb) - mitte[0]);
    let w1 = Math.atan2(p[1] + v[1] * rad / Math.tan(halb) - mitte[1], p[0] + v[0] * rad / Math.tan(halb) - mitte[0]) - w0;
    w1 = Math.atan2(Math.sin(w1), Math.cos(w1));
    for (let k = 0; k <= 10; k++) { const w = w0 + w1 * k / 10, c = Math.cos(w), s = Math.sin(w), z = aussen ? 1 : -1; rand.push([mitte[0] + c * rad, mitte[1] + s * rad, c * z, s * z]); }
  });
  const N = rand.length, FASE = .16, DICKE = .27, STUFEN = 9, ecken = [], netz = [];
  const ring = (hoehe, w, deckel) => rand.forEach(([x, y, nx, ny]) => { const e = FASE * (1 - Math.cos(w)); ecken.push(x - nx * e, y - ny * e, hoehe + FASE * Math.sin(w), ...(deckel ? [0, 0, deckel] : [nx * Math.cos(w), ny * Math.cos(w), Math.sin(w)])); });
  for (let k = 0; k < STUFEN; k++) ring(DICKE - FASE, Math.PI / 2 * (1 - k / (STUFEN - 1)));
  for (let k = 0; k < STUFEN; k++) ring(FASE - DICKE, -Math.PI / 2 * k / (STUFEN - 1));
  for (let k = 0; k < STUFEN * 2 - 1; k++) for (let i = 0; i < N; i++) { const a = k * N + i, b = k * N + (i + 1) % N; netz.push(a, a + N, b, b, a + N, b + N); }
  /* Deckel: Ohren abschneiden */
  const start = ecken.length / 6; ring(DICKE - FASE, Math.PI / 2, 1); ring(FASE - DICKE, -Math.PI / 2, -1);
  const pkt = i => [ecken[(start + i) * 6], ecken[(start + i) * 6 + 1]], dreh = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const rest = rand.map((_, i) => i);
  for (let wache = 0; rest.length > 2 && wache < 9000; wache++) {
    const i = wache % rest.length, [x, y, z] = [rest[(i + rest.length - 1) % rest.length], rest[i], rest[(i + 1) % rest.length]], [a, b, c] = [pkt(x), pkt(y), pkt(z)], f = dreh(a, b, c);
    if (f < -1e-9) continue;
    if (f > 1e-9 && rest.some(q => q !== x && q !== y && q !== z && dreh(a, b, pkt(q)) > 0 && dreh(b, c, pkt(q)) > 0 && dreh(c, a, pkt(q)) > 0)) continue;
    netz.push(start + x, start + y, start + z, start + N + x, start + N + z, start + N + y); rest.splice(i, 1);
  }
  const VS = `attribute vec3 p,n;uniform mat3 D;uniform vec3 L;uniform vec2 A;varying vec3 N,W;varying float K;void main(){K=abs(n.z);vec3 q=D*p*L.z;W=q;vec3 m=n;m.xy+=p.xy*.24*abs(n.z);N=D*m;float t=5./(5.-q.z);gl_Position=vec4((q.x*t)/A.x+L.x,(q.y*t)/A.y+L.y,-q.z*.2,1.);}`;
  const FS = `precision highp float;varying vec3 N,W;varying float K;
  float feld(vec3 r,vec3 a,vec3 u,vec2 g,float w){float k=dot(r,a);if(k<.02)return 0.;vec3 v=cross(a,u);vec2 q=abs(vec2(dot(r,u),dot(r,v))/k)-g;return smoothstep(w,-w,max(q.x,q.y));}
  void main(){vec3 n=normalize(N),v=normalize(vec3(0.,0.,5.)-W),r=reflect(-v,n);float f=pow(1.-max(dot(n,v),0.),3.);
  vec3 c=mix(vec3(.012,.035,.085),vec3(.03,.09,.22),r.y*.5+.5);
  c+=vec3(.16,.50,1.)*1.25*feld(r,normalize(vec3(-.75,.45,.5)),normalize(vec3(.5,0.,.75)),vec2(.34,.75),.22);
  c+=vec3(.42,.80,1.)*1.2*feld(r,normalize(vec3(.85,.1,.35)),normalize(vec3(-.35,0.,.85)),vec2(.16,1.3),.1);
  c+=vec3(.05,.22,.85)*1.3*feld(r,normalize(vec3(.2,-.9,.3)),vec3(1.,0.,0.),vec2(1.2,.28),.2);
  c+=vec3(1.)*1.1*feld(r,normalize(vec3(-.35,.9,.25)),vec3(1.,0.,0.),vec2(.8,.07),.05);
  c+=vec3(.25,.55,1.)*.9*feld(r,normalize(vec3(-.9,-.2,-.4)),vec3(0.,1.,0.),vec2(1.,.3),.2);
  c+=vec3(.10,.30,.75)*f*.8;c*=(1.-.72*smoothstep(.93,1.,K))*mix(.32,1.,smoothstep(0.,.15,K));gl_FragColor=vec4(pow(c/(1.+c*.25),vec3(1./1.5)),1.);}`;
  const prog = gl.createProgram();
  for (const [art, text] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(prog, s); }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { flaeche.remove(); return; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(ecken), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(netz), gl.STATIC_DRAW);
  ['p', 'n'].forEach((name, i) => { const o = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(o); gl.vertexAttribPointer(o, 3, gl.FLOAT, false, 24, i * 12); });
  const ort = Object.fromEntries(['D', 'L', 'A'].map(n => [n, gl.getUniformLocation(prog, n)]));
  gl.enable(gl.DEPTH_TEST);

  const nacht = $$('[data-figur]').map(e => ({ e, lage: e.dataset.figur.split('|').map(s => s.split(',').map(Number)) }));
  let stellen = [], breite = 0, zu = null, maus = [0, 0], jetzt = null, schwung = 0, laeuft = 0, zuletzt = 0;
  const weich = t => { t = Math.min(1, Math.max(0, t)); return t * t * t * (t * (6 * t - 15) + 10); };
  const messen = () => {
    const w = flaeche.clientWidth, h = flaeche.clientHeight, d = Math.min(1.75, devicePixelRatio || 1);
    flaeche.width = Math.round(w * d); flaeche.height = Math.round(h * d); gl.viewport(0, 0, flaeche.width, flaeche.height);
    breite = innerWidth;
  };
  const orte = () => { stellen = nacht.map(({ e, lage }) => { const k = e.getBoundingClientRect(); return { y: k.top + scrollY + Math.min(k.height, innerHeight) / 2, w: lage[innerWidth < 768 ? 1 : 0] }; }); };
  const lage = () => {
    const y = scrollY + innerHeight / 2; let i = stellen.findIndex(s => s.y > y);
    if (i === 0) return [...stellen[0].w, 0]; if (i < 0) return [...stellen[stellen.length - 1].w, 1];
    const a = stellen[i - 1], b = stellen[i]; let t = (y - a.y) / (b.y - a.y); t = weich(t);
    return [...a.w.map((x, k) => x + (b.w[k] - x) * t), i === stellen.length - 1 ? weich((t - .45) / .45) : 0]; // letzter Wert: wie fest die Spitze am Knopf hängt
  };

  /* Am Ende der Seite klickt der Zeiger auf „Projekt anfragen“: anfliegen, drücken, loslassen, zurückschweben.
     klick.hin läuft von 0 (Ruheplatz neben dem Knopf) bis 1 (auf dem Knopf), klick.druck von 0 bis 1. Gerechnet wird
     mit der Spitze, nicht mit der Mitte: Drehung und Schweben laufen weiter, und trotzdem trifft sie genau. */
  const knopf = $('.kl-ende .btn'), spitze = rand.reduce((a, p) => p[1] - p[0] > a[1] - a[0] ? p : a);
  const HIN = 1150, AB = 150, HALT = 70, AUF = 420, ZURUECK = 1500, PAUSE = 4800;
  const klick = { zeit: -1400, hin: 0, druck: 0, neigung: 0 };
  const klicken = (dt, fest) => {
    const r = knopf.getBoundingClientRect(), frei = fest > .97 && r.top > 0 && r.bottom < innerHeight && !knopf.matches(':hover, :focus-visible');
    if (!frei && klick.zeit < HIN) klick.zeit = -1400; // Besucher ist selbst am Knopf oder scrollt weg: später neu
    const vorher = klick.zeit; klick.zeit += dt; const t = klick.zeit, los = HIN + AB + HALT;
    if (t < 0) { const k = Math.exp(-dt * .005); klick.hin *= k; klick.druck *= k; klick.neigung *= k; return; } // Ruhe, abgebrochener Klick läuft weich aus
    if (vorher < HIN && t >= HIN) { knopf.classList.remove('geklickt'); void knopf.offsetWidth; knopf.classList.add('geklickt'); }
    klick.hin = t < los ? weich(t / HIN) : 1 - weich((t - los - AUF * .45) / ZURUECK);
    klick.druck = t < los ? weich((t - HIN) / AB) : 1 - weich((t - los) / AUF);
    klick.neigung = t < HIN ? Math.sin(Math.PI * weich(t / HIN)) : -.7 * Math.sin(Math.PI * weich((t - los - AUF * .45) / ZURUECK));
    if (t > los + AUF * .45 + ZURUECK) { klick.zeit = -PAUSE; knopf.classList.remove('geklickt'); }
  };
  const malen = zeit => {
    const [x, y, g, dr, fest] = jetzt, h = flaeche.clientHeight, w = flaeche.clientWidth, s = (w < 1100 ? Math.min(w * 1.5, h, 820) : h) / h * g * .56 * (1 - .1 * klick.druck);
    const ry = dr + (bewegt ? Math.sin(zeit * .00045) * .38 : 0) + maus[0] * .35 + schwung - klick.neigung * .3, rx = -.18 + (bewegt ? Math.sin(zeit * .00061) * .14 : 0) + maus[1] * .25 + klick.druck * .28, rz = .16 + (bewegt ? Math.sin(zeit * .00037) * .06 : 0);
    const [a, b, c, d, e, f] = [Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx), Math.cos(rz), Math.sin(rz)];
    const m = [a * e, c * f + d * b * e, d * f - c * b * e, -a * f, c * e - d * b * f, d * e + c * b * f, b, -d * a, c * a];
    let lx = x * 2, ly = y * 2;
    if (bewegt && fest > .001) { // Mitte so legen, dass die Spitze am Ruheplatz oder auf dem Knopf sitzt
      const r = knopf.getBoundingClientRect(), eng = innerWidth < 768, ruhe = 1 - klick.hin;
      const px = r.right + (eng ? -6 : 34) * ruhe - r.width * .2 * klick.hin + Math.sin(zeit * .0009) * 5 * ruhe, py = (eng ? r.bottom + 16 : r.top + r.height * .72) * ruhe + (r.top + r.height * .56) * klick.hin - Math.sin(Math.PI * klick.hin) * 7 + Math.sin(zeit * .0013) * 4 * ruhe;
      const [u, v] = spitze, q = i => (m[i] * u + m[i + 3] * v) * s * 2, t = 5 / (5 - q(2));
      lx += (px / w * 2 - 1 - q(0) * t / (w / h) - lx) * fest; ly += (1 - py / h * 2 - q(1) * t - ly) * fest;
    }
    flaeche.classList.toggle('vorn', bewegt && fest > .97);
    gl.uniformMatrix3fv(ort.D, false, m);
    gl.uniform3f(ort.L, lx, ly, s * 2); gl.uniform2f(ort.A, w / h, 1);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawElements(gl.TRIANGLES, netz.length, gl.UNSIGNED_SHORT, 0);
  };
  const lauf = zeit => {
    const dt = Math.min(60, zeit - zuletzt || 16); zuletzt = zeit;
    const ziel = lage(), k = 1 - Math.exp(-dt * .006); jetzt = jetzt.map((v, i) => v + (ziel[i] - v) * k); schwung *= Math.exp(-dt * .0022);
    klicken(dt, jetzt[4]);
    if (zu) maus = maus.map((m, i) => m + (zu[i] - m) * (1 - Math.exp(-dt * .004)));
    malen(zeit); laeuft = sichtbar.size && !document.hidden ? requestAnimationFrame(lauf) : 0;
  };
  const sichtbar = new Set(), los = () => { if (bewegt && !laeuft && sichtbar.size && !document.hidden) laeuft = requestAnimationFrame(lauf); };
  new IntersectionObserver(es => { es.forEach(e => sichtbar[e.isIntersecting ? 'add' : 'delete'](e.target)); los(); }).observe(nacht[0].e);
  const seher = new IntersectionObserver(es => { es.forEach(e => sichtbar[e.isIntersecting ? 'add' : 'delete'](e.target)); los(); });
  nacht.slice(1).forEach(n => seher.observe(n.e));
  messen(); orte(); jetzt = lage(); if (bewegt) jetzt[2] *= .55;
  flaeche.classList.add('da'); malen(0);
  new ResizeObserver(() => { orte(); if (innerWidth !== breite || Math.abs(flaeche.clientHeight * Math.min(1.75, devicePixelRatio || 1) - flaeche.height) > 2) { messen(); if (!bewegt) { jetzt = lage(); malen(0); } } }).observe(seite);
  document.addEventListener('visibilitychange', los);
  if (bewegt && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { zu = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
  if (bewegt) knoepfe.forEach(k => k.addEventListener('click', () => { schwung = Math.PI * 2; }));
  flaeche.addEventListener('webglcontextlost', e => { e.preventDefault(); flaeche.remove(); });
})();
