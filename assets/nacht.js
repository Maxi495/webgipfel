/* Leistungsseite „KI-Assistenten“ (ki-loesungen.html, en/ki-loesungen.html): Die Nachtschicht.
   Gestaltung in nacht.css, T(de, en) aus site.js. Drei Teile:
   1. gipfel(): das webgipfel-Zeichen als leuchtender Glaskörper (WebGL, ohne Bibliothek)
   2. die Nacht: feste Bühne, beim Scrollen wechseln Licht, Uhrzeit und Gespräch
   3. „Jetzt sind Sie der Gast“: echte KI über /api/frage mit ort: "hotel" (Wissen in api/_hotel.md)
   Die Gespräche der Nacht sind fertige Szenen und nennen dieselben Angaben wie api/_hotel.md. */
(() => {
  const bewegt = document.documentElement.classList.contains('nw-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const seite = $('.nw'), grenze = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), weich = t => { t = grenze(t); return t * t * (3 - 2 * t); };

  /* ---- 1. Der Gipfel ----
     Form: die beiden Flächen aus assets/marke/logo-hell.svg (Kreis um 37/37, Radius 36,4), als Abstandsfunktion.
     Der Grat dazwischen ist die Lichtquelle. Zustände: ruht (atmet), hoert (Licht sammelt sich), denkt (Licht wandert
     am Grat entlang), antwortet (Licht strahlt nach außen). Der Schein liegt als Licht über dem Foto (Alpha 0). */
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;uniform vec2 R;uniform float Z;uniform vec4 S;uniform vec2 M;uniform float G;
  const vec2 N1=vec2(-.5547,.832),N2=vec2(.832,.5547),B1=vec2(.4368,.4975),B2=vec2(.3874,.2497);
  float eck(vec2 p){vec2 q=vec2(dot(p,N2),dot(p,N1));return length(max(q,0.))+min(max(q.x,q.y),0.);}
  float flach(vec2 p){float k=length(p)-1.;return min(max(-eck(p-B1),k),max(eck(p-B2),k));}
  float koerper(vec3 p){vec2 w=vec2(flach(p.xy)+.022,abs(p.z)-.15);return min(max(w.x,w.y),0.)+length(max(w,0.))-.022;}
  vec2 grat(vec3 p){vec3 a=vec3(-.877,-.485,0.),b=vec3(.412,.374,0.),c=vec3(.903,-.362,0.);
    vec3 u=b-a,v=c-b;float s=clamp(dot(p-a,u)/dot(u,u),0.,1.),t=clamp(dot(p-b,v)/dot(v,v),0.,1.);
    float e=length(p-a-u*s),f=length(p-b-v*t);return e<f?vec2(e,s*.64):vec2(f,.64+t*.36);}
  float hell(float s){float o=.5+.5*sin(Z*2.6),q=s-o;return 1.+S.y*2.6*exp(-q*q*26.)-S.y*.45;}
  float feld(vec3 r,vec3 a,vec3 u,vec2 g,float w){float k=dot(r,a);if(k<.02)return 0.;vec3 v=cross(a,u);vec2 q=abs(vec2(dot(r,u),dot(r,v))/k)-g;return smoothstep(w,-w,max(q.x,q.y));}
  void main(){
    vec2 uv=(gl_FragCoord.xy*2.-R)/R.y*1.72;float weg=length(uv);
    float a=cos(M.x),b=sin(M.x),c=cos(M.y),d=sin(M.y);mat3 D=mat3(a,b*d,-b*c,0.,c,d,b,-a*d,a*c);
    vec3 o=vec3(0.,0.,5.)*D,r=normalize(vec3(uv,-5.))*D;
    float puls=.5+.5*sin(Z*1.1),kraft=G*(.62+.16*puls+.35*S.x+.25*S.y+S.z*(.5+.35*sin(Z*9.)*sin(Z*5.3)));
    float nah=1.,px=3.44/R.y;vec3 licht=vec3(0.),blau=vec3(.18,.5,1.),hellblau=vec3(.72,.88,1.);float dicht=0.;
    if(weg<1.5){float t=3.7;bool da=false;vec3 p;
      for(int i=0;i<46;i++){p=o+r*t;float e=koerper(p);if(e<.002){da=true;break;}nah=min(nah,e);
        vec2 g=grat(p);float s=min(e,.05+g.x*.35);dicht+=s*hell(g.y)*.02/(.006+g.x*g.x*2.4);t+=max(s,.006);if(t>6.3)break;}
      if(da){vec2 h=vec2(.0015,-.0015);
        vec3 n=normalize(h.xyy*koerper(p+h.xyy)+h.yyx*koerper(p+h.yyx)+h.yxy*koerper(p+h.yxy)+h.xxx*koerper(p+h.xxx)),q=D*reflect(r,n);
        float f=pow(1.-max(dot(n,-r),0.),3.);vec2 g=grat(p);
        vec3 k=mix(vec3(.015,.05,.13),vec3(.05,.15,.36),q.y*.5+.5);
        k+=vec3(.2,.52,1.)*.95*feld(q,normalize(vec3(-.75,.45,.5)),normalize(vec3(.5,0.,.75)),vec2(.34,.75),.25);
        k+=vec3(.5,.82,1.)*.9*feld(q,normalize(vec3(.85,.1,.35)),normalize(vec3(-.35,0.,.85)),vec2(.16,1.3),.12);
        k+=vec3(.9,.96,1.)*.8*feld(q,normalize(vec3(-.35,.9,.25)),vec3(1.,0.,0.),vec2(.8,.09),.07);
        k+=vec3(.12,.34,.9)*f*1.1;
        k+=(blau*1.9*exp(-g.x*3.1)+vec3(.85,.94,1.)*2.6*exp(-g.x*12.))*hell(g.y)*kraft;
        licht+=k;gl_FragColor.a=1.;}
      else{float k=1.-smoothstep(0.,px*1.6,nah);gl_FragColor.a=k;licht+=vec3(.08,.25,.6)*k;}
      licht+=(blau*.8+hellblau*.45*clamp(dicht,0.,1.6))*dicht*kraft*.95;
    } else gl_FragColor.a=0.;
    float aura=exp(-weg*weg*1.2)*.3+exp(-weg*3.)*.12;
    float wellen=S.z*pow(.5+.5*sin(weg*13.-Z*7.),6.)*smoothstep(1.,1.12,weg)*exp(-(weg-1.)*5.)*.34+S.x*pow(.5+.5*sin(weg*13.+Z*6.),6.)*smoothstep(1.,1.12,weg)*exp(-(weg-1.)*5.)*.26;
    licht+=blau*(aura+wellen)*kraft*(1.-gl_FragColor.a*.7);
    float rand=smoothstep(1.7,1.15,weg);
    vec3 z=licht/(1.+licht*.32);z=pow(z,vec3(.82));
    gl_FragColor=vec4(z*mix(rand,1.,gl_FragColor.a),gl_FragColor.a);
  }`;

  const alle = []; let guete = 1, langsam = 0; // guete sinkt auf schwachen Geräten, dann rechnet der Gipfel mit weniger Bildpunkten
  const gipfel = flaeche => {
    const gl = flaeche.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
    const leer = { setze() {}, kraft() {}, dreh() {}, an() {} };
    if (!gl) { flaeche.classList.add('fehlt'); return leer; }
    const prog = gl.createProgram();
    for (const [art, text] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(art); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn('Gipfel:', gl.getShaderInfoLog(s)); gl.attachShader(prog, s); }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { flaeche.classList.add('fehlt'); return leer; }
    gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const o = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(o); gl.vertexAttribPointer(o, 2, gl.FLOAT, false, 0, 0);
    const ort = Object.fromEntries(['R', 'Z', 'S', 'M', 'G'].map(n => [n, gl.getUniformLocation(prog, n)]));
    const eng = matchMedia('(max-width: 767.98px)').matches;
    const g = { ziel: [0, 0, 0], ist: [0, 0, 0], hell: 1, hellZiel: 1, schwung: 0, sichtbar: false };
    const messen = () => { const n = Math.round(Math.min(eng ? 560 : 820, flaeche.clientWidth * grenze(devicePixelRatio || 1, 1.5, 2)) * guete); if (n && flaeche.width !== n) { flaeche.width = flaeche.height = n; gl.viewport(0, 0, n, n); } };
    g.malen = (zeit, dt) => {
      const k = 1 - Math.exp(-dt * .0045); g.ist = g.ist.map((v, i) => v + (g.ziel[i] - v) * k); g.hell += (g.hellZiel - g.hell) * k; g.schwung *= Math.exp(-dt * .002);
      gl.uniform2f(ort.R, flaeche.width, flaeche.height); gl.uniform1f(ort.Z, zeit * .001); gl.uniform4f(ort.S, ...g.ist, 0); gl.uniform1f(ort.G, g.hell);
      gl.uniform2f(ort.M, (bewegt ? Math.sin(zeit * .00045) * .42 : -.3) + maus[0] * .3 + g.schwung, (bewegt ? Math.sin(zeit * .00061) * .12 : 0) - .1 + maus[1] * .18);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    flaeche.addEventListener('webglcontextlost', e => { e.preventDefault(); g.tot = true; flaeche.classList.add('fehlt'); });
    g.messen = messen; messen(); new ResizeObserver(() => { messen(); if (!bewegt) g.malen(0, 1e4); }).observe(flaeche);
    new IntersectionObserver(([e]) => { g.sichtbar = e.isIntersecting; los(); }).observe(flaeche);
    alle.push(g); g.malen(0, 0); flaeche.classList.add('da');
    const LICHT = { ruht: [0, 0, 0], hoert: [1, 0, 0], denkt: [0, 1, 0], antwortet: [0, 0, 1] };
    return { setze: z => { g.ziel = LICHT[z]; if (!bewegt) g.malen(0, 1e4); }, kraft: k => { g.hellZiel = k; }, dreh: () => { if (bewegt) g.schwung = Math.PI * 2; } };
  };

  /* ---- gemeinsame Uhr für alles, was sich bewegt ---- */
  let maus = [0, 0], zu = null, laeuft = 0, zuletzt = 0; const jeBild = [];
  const lauf = zeit => {
    const dt = Math.min(60, zeit - zuletzt || 16); zuletzt = zeit;
    if (zu) maus = maus.map((m, i) => m + (zu[i] - m) * (1 - Math.exp(-dt * .004)));
    jeBild.forEach(f => f(dt, zeit));
    const da = alle.filter(g => g.sichtbar && !g.tot); da.forEach(g => g.malen(zeit, dt));
    langsam = da.length ? langsam * .95 + (dt > 22 ? .05 : 0) : 0; if (langsam > .5 && guete > .5) { guete *= .75; langsam = 0; alle.forEach(g => g.messen()); }
    laeuft = da.length && !document.hidden ? requestAnimationFrame(lauf) : 0;
  };
  const los = () => { if (bewegt && !laeuft && !document.hidden) laeuft = requestAnimationFrame(lauf); };
  document.addEventListener('visibilitychange', los);
  if (bewegt && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { zu = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });

  /* ---- 2. Die Nacht ---- */
  const nacht = $('[data-nacht]'), buehne = $('.nw-buehne', nacht), szenen = $$('.nw-szene', nacht), uhr = $('[data-uhr]', nacht);
  const lade = s => { if (!s) return; $$('[data-srcset]', s).forEach(e => { e.srcset = e.dataset.srcset; e.removeAttribute('data-srcset'); }); $$('img[data-src]', s).forEach(e => { e.src = e.dataset.src; e.removeAttribute('data-src'); }); };
  if (!bewegt) {
    const seher = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { lade(e.target); seher.unobserve(e.target); } }), { rootMargin: '600px 0px' });
    szenen.forEach(s => seher.observe(s)); gipfel($('[data-gipfel="nacht"]'));
  } else {
    /* Antworten Wort für Wort: Der Platz ist von Anfang an da, nichts springt */
    $$('.nw-antwort p', nacht).forEach(p => { p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span>${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' '); });
    const figur = $('[data-gipfel="nacht"]'), licht = gipfel(figur), plaetze = szenen.map(s => $('.nw-platz', s));
    const zeiten = szenen.map(s => { const [h, m] = s.dataset.zeit.split(':').map(Number); return (h < 12 ? h + 24 : h) * 60 + m; });
    let aktiv = -1, marke = 0, lage = null, minute = -1;
    const warte = ms => new Promise(r => setTimeout(r, ms));
    const spiele = async s => {
      if (s.dataset.gespielt) return; s.dataset.gespielt = '1';
      const ich = ++marke, dran = z => { if (ich === marke) licht.setze(z); };
      await warte(550);
      for (const e of $$('.nw-log > *', s)) {
        if (e.matches('.nw-frage')) { dran('hoert'); e.classList.add('an'); await warte(e.matches('.nw-frage--ton') ? 2100 : 950); }
        else {
          dran('denkt'); e.classList.add('denkt'); await warte(900); e.classList.remove('denkt'); e.classList.add('an'); dran('antwortet'); s.classList.add('antwortet');
          const w = $$('span', e); for (let i = 0; i < w.length; i++) { w[i].classList.add('an'); await warte(48); } await warte(420);
        }
      }
      s.classList.add('fertig'); dran('ruht');
    };
    const wechsle = i => {
      if (i === aktiv) return; const vor = i > aktiv; aktiv = i; marke++; licht.setze('ruht');
      szenen.forEach((s, k) => { s.classList.toggle('ist-da', k === i); s.classList.toggle('hinter', k <= i); });
      lade(szenen[i]); lade(szenen[i + 1]); licht.kraft(i === szenen.length - 1 ? .5 : i ? 1.05 : 1.3); if (vor && i > 0) licht.dreh();
      nacht.classList.toggle('ist-morgen', i === szenen.length - 1); spiele(szenen[i]);
    };
    const stelle = () => {
      const r = nacht.getBoundingClientRect(), p = grenze(-r.top / Math.max(1, r.height - innerHeight)) * (szenen.length - 1);
      const i = Math.floor(p), f = p - i; wechsle(Math.min(szenen.length - 1, f > .62 ? i + 1 : i));
      const t = weich((f - .34) / .56), m = Math.round(zeiten[i] + ((zeiten[i + 1] ?? zeiten[i]) - zeiten[i]) * t);
      if (m !== minute) { minute = m; uhr.textContent = String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }
      buehne.style.setProperty('--p', p.toFixed(4));
    };
    const setzeFigur = dt => {
      const b = buehne.getBoundingClientRect(), r = plaetze[aktiv].getBoundingClientRect(), ziel = [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2, r.width / figur.clientWidth];
      const k = 1 - Math.exp(-dt * .0052); lage = lage ? lage.map((v, i) => v + (ziel[i] - v) * k) : ziel;
      const [x, y, g] = lage; figur.style.transform = `translate3d(${(x - figur.clientWidth / 2).toFixed(2)}px,${(y - figur.clientHeight / 2).toFixed(2)}px,0) scale(${g.toFixed(4)})`;
    };
    lade(szenen[0]); stelle(); setzeFigur(16);
    jeBild.push(dt => { if (alle[0] && alle[0].sichtbar) { stelle(); setzeFigur(dt); } });
    addEventListener('scroll', stelle, { passive: true }); addEventListener('resize', () => { stelle(); lage = null; setzeFigur(16); });
  }

  /* ---- 3. Jetzt sind Sie der Gast ---- */
  const gast = $('[data-gast]'), form = $('form', gast), feld = $('input[name="frage"]', gast), log = $('.nw-gast__log', gast), senden = $('button[type="submit"]', gast), wort = gipfel($('[data-gipfel="gast"]'));
  const TXT = {
    limit: T('Das waren viele Fragen auf einmal. In ein paar Minuten geht es weiter.', 'That was a lot of questions at once. Please try again in a few minutes.'),
    abgelehnt: T('Darauf kann ich hier nicht antworten. Fragen Sie mich gern etwas zum Hotel.', 'I can’t answer that here. Feel free to ask me something about the hotel.'),
    fehler: T('Der Assistent ist gerade nicht erreichbar. Bitte versuchen Sie es gleich noch einmal.', 'The assistant can’t be reached right now. Please try again in a moment.'),
  };
  const verlauf = []; let beschaeftigt = false;
  feld.addEventListener('input', () => { if (!beschaeftigt) wort.setze(feld.value.trim() ? 'hoert' : 'ruht'); });
  const zeile = (art, text = '') => { const p = document.createElement('p'); p.className = 'nw-gast__' + art; p.textContent = text; log.append(p); requestAnimationFrame(() => p.classList.add('an')); log.scrollTo({ top: log.scrollHeight, behavior: bewegt ? 'smooth' : 'auto' }); return p; };
  const frage = async text => {
    if (beschaeftigt || !text) return;
    beschaeftigt = true; senden.disabled = true; feld.value = ''; gast.classList.add('spricht'); log.hidden = false; log.setAttribute('aria-busy', 'true');
    zeile('ich', text); const p = zeile('er'); p.classList.add('denkt'); wort.setze('denkt');
    const abbruch = new AbortController(), zeit = setTimeout(() => abbruch.abort(), 40000);
    let antwort = '', schluss = '';
    try {
      const res = await fetch('/api/frage', { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: abbruch.signal, body: JSON.stringify({ frage: text, sprache: T('de', 'en'), ort: 'hotel', verlauf: verlauf.slice(-4), webseite: form.webseite.value }) });
      if (!res.ok || !res.body) { schluss = res.status === 429 ? 'limit' : 'technik'; throw new Error(res.status); }
      const leser = res.body.getReader(), dekoder = new TextDecoder(); let rest = '';
      for (;;) {
        const { done, value } = await leser.read(); if (done) break;
        rest += dekoder.decode(value, { stream: true }); const zeilen = rest.split('\n'); rest = zeilen.pop();
        for (const z of zeilen) {
          if (!z.trim()) continue; const m = JSON.parse(z);
          if (typeof m.text === 'string') { if (!antwort) { p.classList.remove('denkt'); wort.setze('antwortet'); } antwort += m.text; p.textContent = antwort; log.scrollTop = log.scrollHeight; }
          else if (m.ende) schluss = 'ende'; else if (m.fehler) schluss = m.fehler;
        }
      }
    } catch (e) { schluss = schluss || 'technik'; }
    clearTimeout(zeit); p.classList.remove('denkt');
    if (antwort && schluss !== 'abgelehnt') verlauf.push({ frage: text, antwort });
    else { p.textContent = TXT[schluss] || TXT.fehler; p.classList.add('ist-hinweis'); }
    beschaeftigt = false; senden.disabled = false; log.setAttribute('aria-busy', 'false'); wort.setze('ruht');
    if (matchMedia('(pointer: fine)').matches) feld.focus({ preventScroll: true });
  };
  form.addEventListener('submit', e => { e.preventDefault(); const t = feld.value.trim(); if (!t) { feld.focus(); return; } frage(t); });
  $$('[data-vorschlag]', gast).forEach(k => k.addEventListener('click', () => frage(k.textContent.trim())));

  /* Foto hinter dem Schluss erst laden, wenn es gebraucht wird */
  const ende = $('.nw-ende'); new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { lade(ende); o.disconnect(); } }, { rootMargin: '900px 0px' }).observe(ende);
})();
