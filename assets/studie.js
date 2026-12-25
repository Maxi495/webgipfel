/* Markenstudien „Logo & Inhalte“ (Konzepte/Logo-Inhalte-Studio): Kachel auf der Startseite, Einstieg von logo.html und
   inhalte.html. Die fünf Marken sind erfunden, keine Kundenarbeiten. Aussehen in studie.css. */
(() => {
  const wurzel = document.querySelector('[data-studie]');
  if (!wurzel) return;
  const ort = new URL('bild/studien/', document.currentScript.src).href;
  const art = wurzel.dataset.studie;                                      // kachel, logo oder inhalte
  const en = document.documentElement.lang === 'en';
  const $ = (n) => wurzel.querySelector(`[data-st="${n}"]`);
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const marken = {
    nuva: { name: 'nuva', foto: 'w7WVYjY8c5w', von: 'Karan Karnik', papier: '#e6dfff', akzent: '#faff87', motiv: 'Leuchtende Qualle', idee: 'Die Glocke der Qualle gibt den Bogen vor. Eine zweite Linie folgt den Tentakeln und biegt nach innen ab. So entsteht das kleine n von nuva.', zeile: 'Leben in Bewegung.', unter: 'Ein Blick ins Plankton', text: 'Die Qualle leuchtet schon von selbst. Wir greifen ihr Gelb für die Überschrift auf und setzen den Text dorthin, wo das Wasser dunkel bleibt.' },
    vyro: { name: 'VYRO', foto: '6XWZ30w-p28', von: 'Nikita Pishchugin', papier: '#e6ff41', akzent: '#e6ff41', motiv: 'Läufer vor einer Wand', idee: 'Wir verbinden Hüfte, Knie und Fuß. Aus dem Winkel eines einzigen Schritts entstehen die drei schrägen Flächen von VYRO.', zeile: 'Dein Tempo.', unter: 'Lauftreff am Donnerstag', text: 'Der Läufer gibt die Richtung vor. Ein kurzer Satz in Signalgelb hebt sich vom Schwarzweißfoto ab. Die zweite Zeile lädt zum gemeinsamen Lauf ein.' },
    orbita: { name: 'Orbita', foto: 'zaM9LhySx_0', von: 'Rémy Penet', papier: '#fff9ed', akzent: '#ff8a4c', motiv: 'Wendeltreppe von unten', idee: 'Durch die Stufen fällt Licht. Wir verschieben die einzelnen Flächen auf zwei Kreise, bis sich die ganze Form um eine offene Mitte dreht.', zeile: 'Rund gedacht.', unter: 'Die Architekturserie von Orbita', text: 'Die Treppe führt den Blick im Kreis. Die Überschrift greift diese Bewegung auf. Für jedes Format rücken wir den Text aus dem hellen Mittelpunkt.' },
    flect: { name: 'Flect', foto: '-6zFVL4YuaM', von: 'Erik Eastman', papier: '#f8faff', akzent: '#f1ffaf', motiv: 'Geschwungene Fassade', idee: 'Vier Rippen der Fassade drehen sich in die Waagerechte. Jede endet etwas früher als die darüber. Das Auge ergänzt den Stamm des F.', zeile: 'Form folgt Licht.', unter: 'Flect über Fassaden', text: 'Die Fassade wirkt je nach Ausschnitt wie eine Welle oder ein enger Fächer. Die gleiche kurze Zeile verbindet die drei Perspektiven.' },
    murmur: { name: 'murmur', foto: 'b7MZ6iGIoSI', von: 'James Wainscoat', papier: '#ffcee1', akzent: '#ffdee9', motiv: 'Vogelschwarm am Abend', idee: 'Aus einzelnen Vögeln werden Punkte. Verändern wir Größe und Abstand, bleibt die Welle des Schwarms selbst im kleinen Zeichen sichtbar.', zeile: 'Alle zusammen.', unter: 'Ein Abend mit murmur', text: 'Der Schwarm füllt den Himmel. Die Einladung steht im ruhigen Teil des Fotos. Ihr Rosa stammt aus dem Abendlicht.' },
  };
  let marke = 'nuva';
  const neu = (el) => { el.classList.remove('wechselt'); void el.offsetWidth; el.classList.add('wechselt'); };

  /* ---- Film: Kachel und Logo-Seite. „will“ ist der Wunsch des Besuchers, „da“ sagt, ob der Film gerade sichtbar ist ---- */
  const film = $('film');
  let da = false, will = false, kaputt = false, schritt = 0, ziel = null, bilder = [], vorrat = [];
  const zeiten = [.1, 1.96, 4.2, 6.7, 8.85];
  const namen = en ? ['Photo', 'Outline', 'Sketch', 'Logo', 'Motif'] : ['Foto', 'Kontur', 'Skizze', 'Logo', 'Motiv'];
  const knopf = $('knopf'), regler = $('regler'), schritte = [...wurzel.querySelectorAll('[data-schritt]')];
  const taste = (an) => {
    if (!knopf) return;                                                   // die Kachel hat keine Leiste
    knopf.classList.toggle('laeuft', an);
    knopf.setAttribute('aria-label', en ? (an ? 'Pause film' : 'Play film') : (an ? 'Film pausieren' : 'Film abspielen'));
  };
  const stand = (t) => {
    if (!regler) return;
    const i = t < .55 ? 0 : t < 2.8 ? 1 : t < 5 ? 2 : t < 7.4 ? 3 : 4;
    regler.value = t;
    regler.setAttribute('aria-valuetext', `${namen[i]}, ${t.toFixed(1)} ${en ? 'seconds' : 'Sekunden'}`);
    regler.parentElement.style.setProperty('--stand', Math.min(100, t / 8.95 * 100) + '%');
    $('uhr').textContent = String(Math.floor(t)).padStart(2, '0') + ' / 09';
    schritte.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  };
  const einzelbild = (i) => {                                             // geht auch, wenn der Film nicht laden oder spielen darf
    schritt = i;
    $('bild').src = bilder[i];
    if (art === 'logo') $('bild').alt = namen[i] + ': ' + marken[marke].motiv;
    film.classList.remove('ist-da');
    stand(zeiten[i]);
  };
  const laden = () => { if (!film.getAttribute('src') && !kaputt) { film.preload = 'auto'; film.src = ort + 'filme/' + marke + '.mp4'; } };
  const springe = (t) => { if (film.readyState) { ziel = null; film.currentTime = t; } else ziel = t; };
  const pruefen = () => {
    if (!da || document.hidden || !will || kaputt) return film.pause();
    laden();
    if (film.paused) film.play().catch((f) => { if (f.name === 'NotAllowedError' && da) { will = false; taste(false); if (art === 'kachel') einzelbild(4); } });
  };
  const halt = (t, i) => {
    will = false; film.pause(); taste(false);
    if (i !== undefined) einzelbild(i); else stand(t);
    if (kaputt) return;
    if (i === undefined) { laden(); springe(t); film.classList.add('ist-da'); } else if (film.hasAttribute('src')) springe(t);
  };
  const start = () => {                                                   // Marke neu einsetzen, Film auf Anfang
    const v = ort + 'standbilder/' + marke;
    bilder = [`${ort}fotos/${marke}.webp`, `${v}-1.webp`, `${v}-2.webp`, `${v}-3.webp`, `${ort}posts/${marke}.webp`];
    if (art === 'logo') vorrat = bilder.map((b) => { const i = new Image(); i.src = b; return i; });   // Schritte wechseln ohne Ladelücke
    film.pause(); film.removeAttribute('src'); film.load();
    kaputt = false; ziel = null; if (knopf) knopf.disabled = regler.disabled = false;
    taste(false);
    einzelbild(ruhig.matches ? (art === 'logo' ? 2 : 4) : 0);
    will = !ruhig.matches;
    pruefen();
  };
  if (film) {
    film.addEventListener('loadedmetadata', () => { if (ziel !== null) { film.currentTime = ziel; ziel = null; } });
    film.addEventListener('playing', () => { film.classList.add('ist-da'); taste(true); });
    film.addEventListener('pause', () => taste(false));
    film.addEventListener('timeupdate', () => { if (film.classList.contains('ist-da') && ziel === null) stand(film.currentTime); });
    film.addEventListener('ended', () => { will = false; taste(false); });
    film.addEventListener('error', () => {
      if (!film.hasAttribute('src')) return;
      kaputt = true; will = false; taste(false); einzelbild(3);
      if (knopf) knopf.disabled = regler.disabled = true;
    });
    (knopf || film.parentElement).addEventListener('click', () => {      // Kachel: Tippen auf den Film hält ihn an
      if (!film.paused) { will = false; return film.pause(); }
      if (kaputt) return;
      if (!film.hasAttribute('src')) { laden(); springe(zeiten[schritt]); }
      if ((ziel ?? film.currentTime) >= 8.8) springe(0);
      will = true; pruefen();
    });
    regler?.addEventListener('input', () => halt(+regler.value));
    schritte.forEach((b, i) => b.addEventListener('click', () => halt(zeiten[i], i)));
    document.addEventListener('visibilitychange', pruefen);
    ruhig.addEventListener('change', () => { if (ruhig.matches) { will = false; film.pause(); einzelbild(art === 'logo' ? 2 : 4); } });
  }

  /* ---- Kachel: spielt, solange die Karte vorn ist. start.js setzt --p (angekommen) und --q (verdeckt) an der Karte ---- */
  if (art === 'kachel') {
    const karte = wurzel.closest('.s-stapel__karte');
    const wert = (n, sonst) => { const w = karte.style.getPropertyValue(n); return w === '' ? sonst : +w; };
    let imBild = false, gezeigt = ruhig.matches;
    if (!gezeigt) wurzel.classList.add('wartet');
    const lage = () => {
      const jetzt = imBild && wert('--p', 1) > .35 && wert('--q', 0) < .9;
      if (jetzt === da) return;
      da = jetzt;
      if (da && !gezeigt) { gezeigt = true; wurzel.classList.remove('wartet'); neu(wurzel); }
      pruefen();
    };
    start();
    new MutationObserver(lage).observe(karte, { attributes: true, attributeFilter: ['style'] });
    new IntersectionObserver((es) => { imBild = es[es.length - 1].isIntersecting; lage(); }, { threshold: .05 }).observe(wurzel);
    return;
  }

  /* ---- Unterseiten: die Marke steht in der Adresse (?studie=nuva) und wandert über den Querverweis mit ---- */
  const motive = [...wurzel.querySelectorAll('[data-marke]')];
  const setze = (id) => {
    marke = id;
    const m = marken[id];
    wurzel.dataset.jetzt = id;
    wurzel.style.setProperty('--papier', m.papier);
    wurzel.style.setProperty('--akzent', m.akzent);
    motive.forEach((b) => b.setAttribute('aria-pressed', b.dataset.marke === id));
    $('name').textContent = m.name;
    $('text').textContent = art === 'logo' ? m.idee : m.text;
    $('weiter').href = (art === 'logo' ? 'inhalte.html' : 'logo.html') + '?studie=' + id;
    $('quelle').textContent = `Foto von ${m.von} auf Unsplash ↗`;
    $('quelle').href = 'https://unsplash.com/photos/' + m.foto;
    if (art === 'logo') start();
    else {
      $('foto').src = `${ort}fotos/${id}.webp`; $('foto').alt = m.motiv;
      $('marke').src = `${ort}logos/${id}.svg`; $('marke').alt = m.name;
      $('zeile').textContent = m.zeile; $('unterzeile').textContent = m.unter;
    }
    neu(wurzel);
  };
  motive.forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.marke;
    if (id === marke) { if (art === 'logo' && !kaputt) { halt(0, 0); will = true; pruefen(); } return; }
    const u = new URL(location); u.searchParams.set('studie', id); history.replaceState(history.state, '', u);
    setze(id);
  }));
  const formate = [...wurzel.querySelectorAll('[data-format-wahl]')];
  formate.forEach((b) => b.addEventListener('click', () => {
    $('entwurf').dataset.format = b.dataset.formatWahl;
    formate.forEach((x) => x.setAttribute('aria-pressed', x === b));
    neu($('entwurf'));
  }));
  if (film) new IntersectionObserver((es) => { const e = es[es.length - 1]; da = e.isIntersecting && e.intersectionRatio >= .2; pruefen(); }, { threshold: [0, .2] }).observe(film.parentElement);
  const wunsch = new URLSearchParams(location.search).get('studie');
  setze(Object.hasOwn(marken, wunsch) ? wunsch : 'nuva');
})();
