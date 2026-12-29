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
  let marke = art === 'kachel' ? 'flect' : 'nuva';
  const neu = (el) => { el.classList.remove('wechselt'); void el.offsetWidth; el.classList.add('wechselt'); };

  /* ---- Film: Kachel und Logo-Seite. „will“ ist der Wunsch des Besuchers, „da“ sagt, ob der Film gerade sichtbar ist ---- */
  const film = $('film');
  let da = false, will = false, kaputt = false, schritt = 0, nochmal = 0, ziel = null, bilder = [], vorrat = [];
  const zeiten = [.1, 1.96, 4.2, 6.7, 8.85];
  const namen = en ? ['Photo', 'Outline', 'Sketch', 'Logo', 'Motif'] : ['Foto', 'Kontur', 'Skizze', 'Logo', 'Motiv'];
  const schritte = [...wurzel.querySelectorAll('[data-schritt]')];
  const stand = (t) => {
    const i = t < .55 ? 0 : t < 2.8 ? 1 : t < 5 ? 2 : t < 7.4 ? 3 : 4;
    schritte.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  };
  /* Logo-Seite: Der Film ist quadratisch. Außen geht das Originalfoto gespiegelt weiter, ohne Schrift und Linien. Wie weit
     der Film gerade vom Foto zur Papierfarbe überblendet oder abdunkelt, wird an seinen Seitenrändern abgelesen. ---- */
  const leinwand = $('rand'), stift = leinwand?.getContext('2d');
  const probe = stift && Object.assign(document.createElement('canvas'), { width: 32, height: 32 }).getContext('2d', { willReadFrequently: true });
  let laeuftRand = false, probeFoto = null, probeVon = '';
  const lies = (q) => { probe.drawImage(q, 0, 0, 32, 32); return probe.getImageData(0, 0, 32, 32).data; };
  const rand = () => {
    if (!stift) return;
    const spielt = film.classList.contains('ist-da'), q = spielt ? film : $('bild'), foto = vorrat[0], papier = marken[marke].papier;
    if ((spielt ? film.videoWidth : q.complete && q.naturalWidth) && foto?.complete && foto.naturalWidth) {
      if (probeVon !== marke) { probeFoto = lies(foto); probeVon = marke; }
      const jetzt = lies(q), blatt = [1, 3, 5].map((i) => parseInt(papier.slice(i, i + 2), 16));
      let oben = 0, unten = 0, hell = 0, ganz = 0;
      for (let y = 0; y < 32; y++) for (const x of [0, 31]) for (let f = 0; f < 3; f++) {
        const i = (y * 32 + x) * 4 + f, d = probeFoto[i] - blatt[f];
        oben += (jetzt[i] - blatt[f]) * d; unten += d * d; hell += jetzt[i]; ganz += probeFoto[i];
      }
      const anteil = Math.min(1, Math.max(0, oben / unten)), dunkel = anteil > .97 ? Math.min(.7, Math.max(0, 1 - hell / ganz)) : 0;
      const b = leinwand.width, h = leinwand.height, g = film.clientHeight / leinwand.clientHeight * h, x = (b - g) / 2, y = (h - g) / 2;
      stift.globalAlpha = 1; stift.fillStyle = papier; stift.fillRect(0, 0, b, h);
      stift.globalAlpha = anteil;
      for (const sx of [-1, 0, 1]) for (const sy of [-1, 0, 1]) {
        stift.setTransform(sx ? -1.6 : 1, 0, 0, sy ? -1 : 1, x + (sx > 0 ? 2.6 * g : 0), y + (sy > 0 ? 2 * g : 0));   // seitlich gestreckt, damit vom Motiv nichts doppelt auftaucht
        stift.drawImage(foto, 0, 0, g, g);
      }
      stift.setTransform(1, 0, 0, 1, 0, 0);
      if (dunkel) { stift.globalAlpha = dunkel; stift.fillStyle = '#000'; stift.fillRect(0, 0, b, h); }
    }
    if (!spielt || film.paused || laeuftRand) return;
    laeuftRand = true;
    const weiter = () => { laeuftRand = false; rand(); };
    if (film.requestVideoFrameCallback) film.requestVideoFrameCallback(weiter); else requestAnimationFrame(weiter);
  };
  if (stift) { $('bild').addEventListener('load', rand); film.addEventListener('seeked', rand); new ResizeObserver(rand).observe(leinwand); }
  const einzelbild = (i) => {                                             // geht auch, wenn der Film nicht laden oder spielen darf
    schritt = i;
    $('bild').src = bilder[i];
    if (art === 'logo') $('bild').alt = namen[i] + ': ' + marken[marke].motiv;
    film.classList.remove('ist-da'); rand();
    stand(zeiten[i]);
  };
  const laden = () => { if (!film.getAttribute('src') && !kaputt) { film.preload = 'auto'; film.src = ort + 'filme/' + marke + '.mp4'; } };
  const springe = (t) => { if (film.readyState) { ziel = null; film.currentTime = t; } else ziel = t; };
  const pruefen = () => {
    if (!da || document.hidden || !will || kaputt) return film.pause();
    laden();
    if (film.paused) film.play().catch((f) => { if (f.name === 'NotAllowedError' && da) { if (art === 'kachel') einzelbild(4); else will = false; } });
  };
  const halt = (i) => {                                                   // auf einem Schritt stehen bleiben
    will = false; clearTimeout(nochmal); film.pause(); einzelbild(i);
    if (!kaputt && film.hasAttribute('src')) springe(zeiten[i]);
  };
  const start = () => {                                                   // Marke neu einsetzen, Film auf Anfang
    const v = ort + 'standbilder/' + marke;
    bilder = [`${ort}fotos/${marke}.webp`, `${v}-1.webp`, `${v}-2.webp`, `${v}-3.webp`, `${ort}posts/${marke}.webp`];
    if (art === 'logo') vorrat = bilder.map((b) => { const i = new Image(); i.onload = rand; i.src = b; return i; });   // Schritte wechseln ohne Ladelücke
    film.pause(); film.removeAttribute('src'); film.load();
    kaputt = false; ziel = null; clearTimeout(nochmal);
    einzelbild(ruhig.matches ? (art === 'logo' ? 2 : 4) : 0);
    will = !ruhig.matches;
    pruefen();
  };
  if (film) {
    film.addEventListener('loadedmetadata', () => { if (ziel !== null) { film.currentTime = ziel; ziel = null; } });
    film.addEventListener('playing', () => { film.classList.add('ist-da'); rand(); });
    film.addEventListener('timeupdate', () => { if (film.classList.contains('ist-da') && ziel === null) stand(film.currentTime); });
    film.addEventListener('ended', () => {
      will = false;
      if (art === 'logo') nochmal = setTimeout(() => { springe(0); will = true; pruefen(); }, 2600);   // Motiv kurz stehen lassen, dann von vorn
    });
    film.addEventListener('error', () => {
      if (!film.hasAttribute('src')) return;
      kaputt = true; will = false; einzelbild(art === 'kachel' ? 4 : 3);
    });
    // Logo-Seite: ein Klick auf das Bild hält den Film an und lässt ihn weiterlaufen, ohne sichtbare Leiste
    if (art === 'logo') film.parentElement.addEventListener('click', () => {
      if (kaputt) return;
      clearTimeout(nochmal);
      if (!film.paused) { will = false; return film.pause(); }
      if (!film.hasAttribute('src')) { laden(); springe(zeiten[schritt]); }
      if ((ziel ?? film.currentTime) >= 8.8) springe(0);
      will = true; pruefen();
    });
    schritte.forEach((b, i) => b.addEventListener('click', () => halt(i)));
    document.addEventListener('visibilitychange', pruefen);
    ruhig.addEventListener('change', () => { if (ruhig.matches) { will = false; film.pause(); einzelbild(art === 'logo' ? 2 : 4); } else if (art === 'kachel') { will = true; pruefen(); } });
  }

  /* ---- Kachel: drei Marken in einer Szene. Vorn der Film, auf dem Plakat die nächste, auf der Eintrittskarte die übernächste Marke.
     Der Film spielt, solange die Karte vorn ist: start.js setzt --p (angekommen) und --q (verdeckt) an der Karte ---- */
  if (art === 'kachel') {
    const reihe = en ? [
      { id: 'nuva', ton: '#e6dfff', farbe: '#faff87', spruch: 'Under\nwater.', anlass: 'Aquarium night', film: 'a jellyfish turns into an n' },
      { id: 'vyro', ton: '#e6ff41', farbe: '#e6ff41', spruch: 'Run\nalong.', anlass: 'Night run', film: 'from a stride to the logo' },
      { id: 'murmur', ton: '#ffcee1', farbe: '#ffd7e5', spruch: 'All\ntogether.', anlass: 'Open air', film: 'from a flock of birds to a wave of dots' },
      { id: 'flect', ton: '#dbe9ff', farbe: '#ffffff', spruch: 'Form &\nlight.', anlass: 'Open studio', film: 'a façade turns into an F' },
      { id: 'orbita', ton: '#ffe6cc', farbe: '#ff9954', spruch: 'Full\ncircle.', anlass: 'Architecture', film: 'from light on a staircase to a circle' },
    ] : [
      { id: 'nuva', ton: '#e6dfff', farbe: '#faff87', spruch: 'Unter\nWasser.', anlass: 'Aquariumnacht', film: 'Eine Qualle wird zum n' },
      { id: 'vyro', ton: '#e6ff41', farbe: '#e6ff41', spruch: 'Lauf\nmit.', anlass: 'Nachtlauf', film: 'Vom Laufschritt zum Zeichen' },
      { id: 'murmur', ton: '#ffcee1', farbe: '#ffd7e5', spruch: 'Alle\nzusammen.', anlass: 'Open Air', film: 'Vom Vogelschwarm zur Punktwelle' },
      { id: 'flect', ton: '#dbe9ff', farbe: '#ffffff', spruch: 'Form &\nLicht.', anlass: 'Offenes Atelier', film: 'Eine Fassade wird zum F' },
      { id: 'orbita', ton: '#ffe6cc', farbe: '#ff9954', spruch: 'Im\nKreis.', anlass: 'Baukunst', film: 'Vom Treppenlicht zum Kreis' },
    ];
    const plakat = $('plakat'), schein = $('karte');
    const links = [...wurzel.closest('.s-stapel__flaeche').querySelectorAll('.s-stapel__links a')];
    const ab = (id, n) => reihe[(reihe.findIndex((m) => m.id === id) + n) % reihe.length];
    const zeigen = (id) => {
      const [a, b, c] = [0, 1, 2].map((n) => ab(id, n));
      marke = id;
      wurzel.style.setProperty('--papier', a.ton);
      $('papier').setAttribute('aria-label', `${marken[id].name}: ${a.film}`);
      $('wort').src = `${ort}logos/${id}.svg`;
      plakat.dataset.id = b.id;
      plakat.style.setProperty('--plakat', b.farbe);
      plakat.querySelector('.wg-studie__motiv').src = `${ort}fotos/${b.id}.webp`;
      plakat.querySelector('.wg-studie__hell').src = `${ort}plakatlogos/${b.id}.svg`;
      plakat.querySelector('.wg-studie__spruch').textContent = b.spruch;
      const satz = b.spruch.replace('\n', ' ');
      plakat.setAttribute('aria-label', marken[b.id].name + (en ? `, poster “${satz}”: show how the logo is made` : `, Plakat „${satz}“: Entstehung des Logos zeigen`));
      schein.dataset.id = c.id;
      schein.style.setProperty('--karton', c.ton);
      schein.querySelector('img').src = `${ort}logos/${c.id}.svg`;
      schein.querySelector('.wg-studie__anlass').textContent = c.anlass;
      schein.setAttribute('aria-label', marken[c.id].name + (en ? `, ticket “${c.anlass}”: show how the logo is made` : `, Eintrittskarte „${c.anlass}“: Entstehung des Logos zeigen`));
      links.forEach((l) => { l.search = '?studie=' + id; });
      start();
    };
    let lauf = 0;
    const waehle = async (id) => {                                        // erst laden, dann tauschen: sonst stehen kurz alte Bilder neben neuem Text
      const nr = ++lauf, b = ab(id, 1).id;
      const quellen = [`fotos/${id}.webp`, `logos/${id}.svg`, `fotos/${b}.webp`, `plakatlogos/${b}.svg`, `logos/${ab(id, 2).id}.svg`];
      await Promise.race([Promise.allSettled(quellen.map((q) => { const i = new Image(); i.src = ort + q; return i.decode(); })), new Promise((r) => setTimeout(r, 1500))]);
      if (nr !== lauf) return;
      zeigen(id);
      neu(wurzel);
    };
    plakat.addEventListener('click', () => waehle(plakat.dataset.id));
    schein.addEventListener('click', () => waehle(schein.dataset.id));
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
    zeigen(marke);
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
    // Der Umschalter oben nimmt die gewählte Marke mit auf die andere Seite
    const andere = document.querySelector('.wg-wahl a:not([aria-current])');
    if (andere) andere.href = (art === 'logo' ? 'inhalte.html' : 'logo.html') + '?studie=' + id;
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
    if (id === marke) { if (art === 'logo' && !kaputt) { halt(0); will = true; pruefen(); } return; }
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
