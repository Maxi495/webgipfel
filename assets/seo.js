/* SEO-Seite: Suche tippen, Trefferliste, Rechner, SEO-Check. Gestaltung in seo.css, T(de, en) aus site.js. */
(() => {
  const bewegt = document.documentElement.classList.contains('se-bewegt');
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const grenze = v => Math.min(1, Math.max(0, v));

  /* ---- Beispiele: eine Wahl oben ändert Suche, Trefferliste und Beispielseite ---- */
  const beispiele = T({
    ort: ['webdesign münchen', 'Webdesign in München', 'Andere Agentur'],
    land: ['steuerberater für ärzte', 'Steuerberater für Ärzte', 'Andere Kanzlei'],
    shop: ['wanderschuhe damen', 'Wanderschuhe für Damen', 'Anderer Shop']
  }, {
    ort: ['web design munich', 'Web Design in Munich', 'Another agency'],
    land: ['tax advisor for doctors', 'Tax Advisor for Doctors', 'Another firm'],
    shop: ['women’s hiking shoes', 'Women’s Hiking Shoes', 'Another shop']
  });
  const feld = $('[data-tippen]'), suche = $('.se-suche'), platz1 = $('.se-platz--ich');
  let uhr;
  const zeige = (name, tippen) => {
    const [begriff, titel, andere] = beispiele[name];
    clearTimeout(uhr);
    $$('[data-beispiel]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.beispiel === name)));
    /* Beim Beispiel „Vor Ort“ steht webgipfel selbst oben, sonst die Website des Besuchers */
    const setzen = () => {
      $$('[data-begriff]').forEach(e => e.textContent = begriff);
      $$('[data-seitentitel]').forEach(e => e.textContent = titel);
      $$('[data-andere]').forEach(e => e.textContent = andere);
      platz1.toggleAttribute('data-marke', name === 'ort');
      $('[data-wer]').textContent = name === 'ort' ? 'webgipfel' : T('Ihre Website', 'Your website');
      $('[data-url]').textContent = name === 'ort' ? 'www.webgipfel.com' : T('www.ihre-website.de', 'www.your-website.com');
    };
    const fertig = () => { setzen(); void suche.offsetWidth; suche.classList.remove('tippt'); };
    if (!tippen) { feld.textContent = begriff; fertig(); return; }
    suche.classList.add('tippt'); feld.textContent = '';
    let i = 0;
    const weiter = () => { feld.textContent = begriff.slice(0, ++i); uhr = i < begriff.length ? setTimeout(weiter, 55 + (i * 37) % 60) : setTimeout(fertig, 260); };
    uhr = setTimeout(weiter, 250);
  };
  $$('[data-beispiel]').forEach(b => b.addEventListener('click', () => zeige(b.dataset.beispiel, bewegt)));
  if (bewegt) { suche.classList.add('tippt'); feld.textContent = ''; uhr = setTimeout(() => zeige('ort', true), 900); }

  /* ---- Trefferliste: der eigene Treffer steigt mit jedem Schritt, die anderen machen Platz ---- */
  const tafel = $('[data-liste]'), ich = $('.se-treffer--ich'), andere = $$('.se-treffer:not(.se-treffer--ich)'), schritte = $$('.se-schritt');
  const plaetze = [7, 7, 4, 1];
  const stelle = n => {
    if (tafel.dataset.stand === String(n)) return;
    tafel.dataset.stand = n;
    ich.style.setProperty('--platz', plaetze[n]);
    andere.forEach((t, i) => t.style.setProperty('--platz', i + (i >= plaetze[n] ? 1 : 0)));
    schritte.forEach((s, i) => s.classList.toggle('dran', i + 1 === n));
  };

  /* ---- Text, der beim Scrollen Wort für Wort dunkel wird ---- */
  const absatz = $('[data-woerter]'); let woerter = [];
  if (bewegt && absatz) {
    const teile = absatz.textContent.trim().split(/\s+/);
    absatz.replaceChildren(...teile.flatMap((t, i) => { const s = document.createElement('span'); s.className = 'wort'; s.textContent = t; return i ? [' ', s] : [s]; }));
    woerter = $$('.wort', absatz);
  }

  /* ---- Alles, was am Scrollen hängt ---- */
  const buehne = $('[data-buehne]'), rechner = $('[data-rechner]');
  const zeichnen = () => {
    const h = innerHeight;
    const b = buehne.getBoundingClientRect().top;
    buehne.style.setProperty('--s', grenze(b / (h * .55)).toFixed(3));
    rechner.style.setProperty('--r', grenze(rechner.getBoundingClientRect().top / h).toFixed(3));
    if (woerter.length) {
      const r = absatz.getBoundingClientRect(), p = grenze((h * .86 - r.top) / (r.height + h * .3)) * (woerter.length + 4);
      woerter.forEach((w, i) => w.style.setProperty('--w', grenze((p - i) / 4).toFixed(2)));
    }
    const breit = innerWidth >= 900, linie = breit ? h * .62 : tafel.getBoundingClientRect().bottom + (h - tafel.getBoundingClientRect().bottom) * .4;
    stelle(schritte.reduce((n, s, i) => s.getBoundingClientRect().top + (breit ? s.offsetHeight * .3 : 40) < linie ? i + 1 : n, 0));
  };
  if (bewegt) {
    let wartet = false;
    const an = () => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; zeichnen(); }); } };
    addEventListener('scroll', an, { passive: true }); addEventListener('resize', an); zeichnen();
  }

  /* Bilder wachsen herein, sobald ihr Platz ins Fenster kommt; Dauerbewegung nur, solange sichtbar */
  const rein = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); rein.unobserve(e.target); } }), { threshold: .22 });
  $$('[data-bild], .se-saeulen').forEach(b => rein.observe(b));
  const ruhe = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('se-ruht', !e.isIntersecting)));
  $$('.se-buehne, [data-bild]').forEach(b => ruhe.observe(b));

  /* ---- Bilder mit Ablauf: beginnen von vorn, sobald sie zu sehen sind, wiederholen sich und halten außerhalb des Fensters an ---- */
  const schleife = (el, dauer, anfang, takt, halt = () => {}) => {
    let lauf = 0, start = 0;
    const neu = () => { anfang(); start = performance.now(); };
    const bild = jetzt => { const t = (jetzt - start) / 1000; if (t > dauer) neu(); else takt(Math.max(0, t)); lauf = requestAnimationFrame(bild); };
    anfang();
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !lauf) { neu(); lauf = requestAnimationFrame(bild); }
      else if (!e.isIntersecting && lauf) { cancelAnimationFrame(lauf); lauf = 0; halt(); }
    }, { threshold: .3 }).observe(el);
    return { laeuft: () => !!lauf };
  };

  /* ---- Ladezeit: links quält sich der Balken von 0 auf 100, rechts ist die Seite sofort da und der Film läuft ---- */
  const tempo = $('[data-tempo]');
  if (bewegt && tempo) {
    const [alt, neu] = $$('.se-handy', tempo), film = $('[data-tempo-film]', tempo);
    const LANGSAM = [[0, 0], [.7, 11], [1.5, 13], [2.5, 37], [3.3, 41], [4.4, 66], [5.5, 71], [6.6, 95], [7.2, 100]], SCHNELL = [[0, 0], [.35, 100]];
    const stand = (kurve, t) => { const i = kurve.findIndex(k => k[0] > t); if (i < 0) return 100; if (!i) return 0; const [a, b] = [kurve[i - 1], kurve[i]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); };
    const lade = (handy, p) => { const z = Math.round(p); if (handy.dataset.p === String(z)) return; handy.dataset.p = z; $('[data-prozent]', handy).textContent = z + T(' %', '%'); handy.style.setProperty('--p', z / 100); };
    new IntersectionObserver(([e], io) => { if (e.isIntersecting) { film.src = film.dataset.tempoFilm; film.preload = 'auto'; io.disconnect(); } }, { rootMargin: '900px' }).observe(tempo);
    const lauf = schleife(tempo, 14.9, () => { alt.classList.remove('da'); neu.classList.remove('da', 'film'); lade(alt, 0); lade(neu, 0); film.pause(); }, zeit => {
      const t = zeit - 1.1;
      lade(alt, stand(LANGSAM, t)); lade(neu, stand(SCHNELL, t));
      alt.classList.toggle('da', t > 7.45);
      neu.classList.toggle('da', t > .45);
      if (t > 1.9 && !neu.classList.contains('film') && film.paused && film.readyState > 2) { film.currentTime = 0; film.play().then(() => { if (lauf.laeuft()) neu.classList.add('film'); }).catch(() => {}); }
    }, () => film.pause());
  }

  /* ---- Texte und Suchbegriffe: Der Begriff fliegt auf eine banale Seite, von dort breitet sich die neue Seite aus ---- */
  /* Seidenstoff als WebGL-Fläche: Höhenfeld aus verschobenen Sinuswellen, daraus Licht und Glanz. Ohne WebGL bleibt das Standbild. */
  const seide = flaeche => {
    const gl = flaeche.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return null;
    const teil = (art, text) => { const x = gl.createShader(art); gl.shaderSource(x, text); gl.compileShader(x); return x; };
    const pr = gl.createProgram();
    gl.attachShader(pr, teil(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(pr, teil(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t;
      float h(vec2 p){p*=mat2(.82,-.57,.57,.82);p.y*=.62;
        for(int i=1;i<6;i++){float k=float(i);p.x+=.62/k*sin(k*1.25*p.y+t*.32+k*1.9);p.y+=.5/k*cos(k*1.05*p.x-t*.26+k*.7);}
        return sin(p.x*1.9+p.y*.7)*.5+.22*sin(p.x*3.7-p.y*1.3+t*.2);}
      void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y*3.5;float e=.012,c=h(p),x=h(p+vec2(e,0.))-c,y=h(p+vec2(0.,e))-c;
        vec3 n=normalize(vec3(-x/e*.5,-y/e*.5,1.)),l=normalize(vec3(-.45,.6,.75)),v=vec3(0.,0.,1.),m=normalize(l+v);
        float d=max(dot(n,l),0.),g=pow(max(dot(n,m),0.),26.),s=pow(1.-n.z,1.6);
        vec3 a=mix(vec3(.20,.045,.05),vec3(.86,.40,.25),smoothstep(.12,.92,d));
        a=mix(a,vec3(.98,.74,.56),smoothstep(.78,1.,d)*.5);a+=vec3(1.,.86,.74)*g*.4;a+=vec3(.16,.22,.55)*s*.34;a*=.62+.38*smoothstep(-.8,.7,c);
        gl_FragColor=vec4(a,1.);}`));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(pr, 'r'), flaeche.width, flaeche.height);
    const zeit = gl.getUniformLocation(pr, 't');
    flaeche.addEventListener('webglcontextlost', () => { flaeche.hidden = true; });
    return t => { gl.uniform1f(zeit, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  };
  const worte = $('[data-worte]');
  if (bewegt && worte) {
    const flug = $('.se-fund__flug', worte), tab = $('[data-w-tab]', worte), titel = tab.textContent, stoff = $('[data-seide]', worte);
    let stufe = 0, male;
    schleife(worte, 13.4, () => { stufe = 0; worte.classList.remove('leuchtet', 'markiert', 'neu', 'weg'); worte.classList.add('alt', 'kommt'); tab.textContent = tab.dataset.alt; }, t => {
      const ab = (n, zeit, tun) => { if (stufe < n && t >= zeit) { stufe = n; tun(); } };
      ab(1, .5, () => { worte.classList.remove('kommt'); if (male === undefined) { male = seide(stoff); stoff.hidden = !male; } });
      ab(2, 1.9, () => worte.classList.add('leuchtet'));
      ab(3, 2.5, () => worte.classList.add('markiert'));
      /* Flug: 0 oben in der Zeile, 1 mitten auf der Seite */
      const f = grenze((t - 2.9) / .8); flug.style.setProperty('--f', (f * f * f).toFixed(3)); flug.style.opacity = f <= 0 || f >= 1 ? 0 : 1;
      ab(4, 3.68, () => { worte.classList.remove('alt'); worte.classList.add('neu'); tab.textContent = titel; });
      ab(5, 12.7, () => worte.classList.add('weg'));
      if (male && stufe >= 4) male(t + 6);
    });
  }

  /* ---- Rechner ---- */
  const r = { suchen: $('#r-suchen'), heute: $('#r-heute'), besser: $('#r-besser'), anfrage: $('#r-anfrage') };
  const zahl = n => n.toLocaleString(T('de-DE', 'en-GB'), { maximumFractionDigits: n < 10 ? 1 : 0 });
  const rechne = () => {
    Object.values(r).forEach(e => {
      e.style.setProperty('--voll', (e.value - e.min) / (e.max - e.min) * 100 + '%');
      const text = zahl(+e.value) + (e === r.suchen ? '' : T(' %', '%'));
      $('#' + e.id + '-wert').textContent = text; e.setAttribute('aria-valuetext', text);
    });
    const heute = r.suchen.value * r.heute.value * r.anfrage.value / 1e4, besser = r.suchen.value * r.besser.value * r.anfrage.value / 1e4;
    $('[data-heute]').textContent = zahl(heute); $('[data-besser]').textContent = zahl(besser);
    $('.se-saeule').style.setProperty('--h', heute / besser);
  };
  /* Die bessere Platzierung kann nie schlechter sein als heute: Die beiden Regler schieben einander mit */
  r.heute.addEventListener('input', () => { if (+r.besser.value < +r.heute.value) r.besser.value = r.heute.value; });
  r.besser.addEventListener('input', () => { if (+r.heute.value > +r.besser.value) r.heute.value = r.besser.value; });
  Object.values(r).forEach(e => e.addEventListener('input', rechne));
  rechne();

  /* ---- SEO-Check: Die Webadresse steht in der Nachricht, damit /api/kontakt unverändert bleibt ---- */
  const adresse = $('#cf-adresse'), nachricht = $('.se-form [name="nachricht"]');
  const schreibe = () => { nachricht.value = 'Kostenloser SEO-Check' + T('', ' (Anfrage über die englische Seite)') + '\nWebadresse: ' + adresse.value.trim(); };
  adresse.addEventListener('input', schreibe); adresse.addEventListener('change', schreibe); schreibe();
})();
