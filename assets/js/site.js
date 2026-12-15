/* webgipfel: Grundverhalten jeder Seite. Eine Datei, keine fremden Pakete, lädt mit defer.
   Aufbau: Jeder Teil meldet sich mit teil('name', funktion) an und startet, sobald die Seite steht.
   Ein Fehler in einem Teil hält die anderen nicht auf. Weitere Teile (Nummern-Leiste, Showreel,
   Aufklapper …) werden unten nach demselben Muster angehängt. Regeln: DESIGN.md, Abschnitt „Gerüst“. */
(() => {
  'use strict';
  const html = document.documentElement;
  const ruhigAbfrage = matchMedia('(prefers-reduced-motion: reduce)');
  const mausAbfrage = matchMedia('(hover: hover) and (pointer: fine)');
  const handyAbfrage = matchMedia('(max-width: 599px)');

  // Gemeinsame Hilfen, auch für spätere Teile: webgipfel.ruhig(), webgipfel.maus(), webgipfel.teil(…)
  const wg = window.webgipfel = window.webgipfel || {};
  wg.ruhig = () => ruhigAbfrage.matches;
  wg.maus = () => mausAbfrage.matches;
  wg.handy = () => handyAbfrage.matches;
  const teile = [];
  let gestartet = false;
  const fuehreAus = (name, start) => {
    try { start(); } catch (e) { console.error(`webgipfel: Teil „${name}“ ist ausgefallen`, e); }
  };
  // Vor dem Start gesammelt, danach (z. B. aus einem späteren Skript) sofort ausgeführt
  wg.teil = (name, start) => { if (gestartet) fuehreAus(name, start); else teile.push([name, start]); };
  const teil = wg.teil;

  // Bei jedem Scrollen und jeder Größenänderung höchstens einmal je Bild rechnen
  const beimScrollen = [];
  wg.beimScrollen = fn => beimScrollen.push(fn);
  let geplant = false;
  const plane = () => {
    if (geplant) return;
    geplant = true;
    requestAnimationFrame(() => { geplant = false; beimScrollen.forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); });
  };
  addEventListener('scroll', plane, { passive: true });
  addEventListener('resize', plane, { passive: true });

  /* ---- Lokale Vorschau: Platzhalter sichtbar machen ---- */
  teil('vorschau', () => {
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.hostname.endsWith('.localhost')) html.classList.add('vorschau');
  });

  /* ---- Gescrollt: Kopfzeile zeigt nur noch das Quadrat des Menü-Knopfs ---- */
  teil('gescrollt', () => {
    const pruefe = () => html.classList.toggle('ist-gescrollt', scrollY > 8);
    wg.beimScrollen(pruefe);
    pruefe();
  });

  /* ---- Feste Teile (Menü-Knopf, Handy-Knopf) passen ihre Farbe dem Abschnitt darunter an ---- */
  const unterGrund = el => {
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    // Gemessen wird an der Endlage: Eine laufende Verschiebung (Handy-Knopf gleitet herein) wird abgezogen,
    // sonst trifft die Messung nach einem Sprung den Grund unter der Startlage.
    const t = getComputedStyle(el).transform, m = t && t !== 'none' ? new DOMMatrixReadOnly(t) : null;
    const x = r.left + r.width / 2 - (m ? m.m41 : 0), y = r.top + r.height / 2 - (m ? m.m42 : 0);
    const drunter = document.elementsFromPoint(x, y).find(n => !el.contains(n) && !n.closest('.zeiger'));
    const bereich = drunter && drunter.closest('.dunkel, .hell, .weiss');
    el.classList.toggle('dunkel', !!bereich && bereich.classList.contains('dunkel'));
  };

  /* ---- Menü: Vollbild, Fokus bleibt drin, Escape schließt, Fokus kehrt zum Menü-Knopf zurück ---- */
  teil('menue', () => {
    const menue = document.getElementById('menue');
    let auf = document.querySelector('[data-menue-auf]');
    const zu = menue && menue.querySelector('[data-menue-zu]');
    if (!menue || !auf || !zu) return;
    // Ohne Skript ist der Menü-Knopf ein Link zum Fuß. Mit Skript wird er ein echter Knopf.
    if (auf.tagName === 'A') {
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = auf.className;
      knopf.dataset.menueAuf = '';
      knopf.setAttribute('aria-expanded', 'false');
      knopf.setAttribute('aria-controls', 'menue');
      knopf.append(...auf.childNodes);
      auf.replaceWith(knopf);
      auf = knopf;
    }
    let zuletzt = null, schliessTimer = 0;
    const fokussierbar = () => [...menue.querySelectorAll('a[href], button:not([disabled])')].filter(n => n.offsetParent !== null);

    const oeffne = () => {
      clearTimeout(schliessTimer);
      zuletzt = document.activeElement && document.activeElement !== document.body ? document.activeElement : auf;
      menue.hidden = false;
      html.classList.add('menue-offen');
      for (const n of document.body.children) if (n !== menue) n.inert = true;
      auf.setAttribute('aria-expanded', 'true');
      menue.getBoundingClientRect();                     // Ausgangslage zeichnen, dann öffnen
      requestAnimationFrame(() => menue.classList.add('ist-offen'));
      zu.focus({ preventScroll: true });
      plane();
    };
    const schliesse = () => {
      if (menue.hidden) return;
      menue.classList.remove('ist-offen');
      for (const n of document.body.children) n.inert = false;
      html.classList.remove('menue-offen');
      auf.setAttribute('aria-expanded', 'false');
      (zuletzt && zuletzt.isConnected ? zuletzt : auf).focus({ preventScroll: true });
      schliessTimer = setTimeout(() => { menue.hidden = true; }, wg.ruhig() ? 0 : 320);
      plane();
    };
    wg.menue = { oeffne, schliesse };

    auf.addEventListener('click', oeffne);
    zu.addEventListener('click', schliesse);
    menue.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); schliesse(); return; }
      if (e.key !== 'Tab') return;
      const liste = fokussierbar();
      if (!liste.length) return;
      const erstes = liste[0], letztes = liste[liste.length - 1];
      if (e.shiftKey && document.activeElement === erstes) { e.preventDefault(); letztes.focus(); }
      else if (!e.shiftKey && document.activeElement === letztes) { e.preventDefault(); erstes.focus(); }
    });
    // Sprungmarken auf derselben Seite: Menü schließen, dann springen
    menue.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (a) schliesse();
    });
    // Zurück-Knopf aus dem Zwischenspeicher: Menü zu
    addEventListener('pageshow', e => { if (e.persisted && !menue.hidden) schliesse(); });

    wg.beimScrollen(() => unterGrund(auf));
    unterGrund(auf);
  });

  /* ---- Handy-Knopf: erscheint beim Scrollen, wenn die Knöpfe der Seite aus dem Bild sind.
     Versteckt sich, solange Knöpfe oder der Fuß zu sehen sind, ein Eingabefeld aktiv ist,
     das Menü offen ist oder ein Fenster (Cookie-Einstellungen, Klasse „fenster-offen“ an <html>) offen ist. ---- */
  teil('handyknopf', () => {
    const knopf = document.querySelector('[data-handyknopf]');
    if (!knopf) return;
    const gruppen = [...document.querySelectorAll('main .knopfgruppe')];
    const fuss = document.querySelector('.fuss');
    let eingabe = false;
    const imBild = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    const pruefe = () => {
      let sichtbar = false;
      if (wg.handy() && !eingabe && !html.classList.contains('menue-offen') && !html.classList.contains('fenster-offen')) {
        const weitGenug = gruppen.length ? gruppen[0].getBoundingClientRect().bottom < 0 : scrollY > innerHeight * .6;
        sichtbar = weitGenug && !gruppen.some(imBild) && !(fuss && imBild(fuss));
      }
      knopf.classList.toggle('ist-sichtbar', sichtbar);
      if (sichtbar) unterGrund(knopf);
    };
    wg.handyknopfPruefen = pruefe;
    addEventListener('focusin', e => { if (e.target.matches('input, textarea, select, [contenteditable]')) { eingabe = true; pruefe(); } });
    addEventListener('focusout', () => { eingabe = false; plane(); });
    handyAbfrage.addEventListener('change', pruefe);
    wg.beimScrollen(pruefe);
    pruefe();
  });

  /* ---- Eigener Mauszeiger: nur bei feiner Maus. Der echte Zeiger bleibt. Bei Tastatur-Bedienung
     verschwindet der Punkt, damit er den Fokus nie verdeckt. „Bewegung reduzieren“: kein Nachlauf. ---- */
  teil('zeiger', () => {
    if (!wg.maus()) return;
    const z = document.createElement('div');
    z.className = 'zeiger ist-weg';
    z.setAttribute('aria-hidden', 'true');
    z.innerHTML = '<span class="zeiger-punkt"></span><span class="zeiger-ring"></span>';
    document.body.append(z);
    let x = -100, y = -100, zx = x, zy = y, laeuft = false, farbe = '';
    const schritt = () => {
      const f = wg.ruhig() ? 1 : .2;
      zx += (x - zx) * f; zy += (y - zy) * f;
      if (Math.abs(x - zx) < .1 && Math.abs(y - zy) < .1) { zx = x; zy = y; laeuft = false; }
      z.style.transform = `translate3d(${zx}px, ${zy}px, 0)`;
      if (laeuft) requestAnimationFrame(schritt);
    };
    const setze = zustand => {
      for (const k of ['ist-link', 'ist-karte', 'ist-knopf']) z.classList.toggle(k, k === zustand);
    };
    addEventListener('mousemove', e => {
      if (z.classList.contains('ist-weg')) { zx = x = e.clientX; zy = y = e.clientY; z.classList.remove('ist-weg'); }
      x = e.clientX; y = e.clientY;
      if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); }
    }, { passive: true });
    document.addEventListener('mouseover', e => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      const f = getComputedStyle(t).getPropertyValue('--zeiger').trim();
      if (f && f !== farbe) { farbe = f; z.style.setProperty('--zeiger-farbe', f); }
      if (t.closest('input, textarea, select, [contenteditable], iframe')) { z.classList.add('ist-weg'); return; }
      if (t.closest('[data-zeiger="karte"]')) setze('ist-karte');
      else if (t.closest('.knopf, button, [role="button"], summary')) setze('ist-knopf');
      else if (t.closest('a[href], label, [data-zeiger="link"]')) setze('ist-link');
      else setze('');
    });
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) z.classList.add('ist-weg'); });
    addEventListener('mousedown', () => z.classList.add('ist-gedrueckt'));
    addEventListener('mouseup', () => z.classList.remove('ist-gedrueckt'));
    addEventListener('keydown', e => { if (!e.metaKey && !e.ctrlKey) z.classList.add('ist-weg'); });
    mausAbfrage.addEventListener('change', () => { if (!wg.maus()) z.classList.add('ist-weg'); });
  });

  /* ---- Hereingleiten: Blöcke mit data-herein (oder data-herein="gruppe" für die Kinder, gestaffelt).
     Was beim Laden schon im Bild ist, bleibt einfach stehen. Ohne JavaScript ist alles sichtbar. ---- */
  teil('herein', () => {
    if (wg.ruhig() || !('IntersectionObserver' in window)) return;
    const beobachter = new IntersectionObserver(eintraege => {
      for (const e of eintraege) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        beobachter.unobserve(el);
        el.classList.add('herein-los');
        requestAnimationFrame(() => el.classList.remove('herein-warten'));
      }
    }, { threshold: .15 });
    for (const block of document.querySelectorAll('[data-herein]')) {
      const ziele = block.dataset.herein === 'gruppe' ? [...block.children] : [block];
      ziele.forEach((el, i) => {
        if (el.getBoundingClientRect().top < innerHeight) return;
        if (ziele.length > 1) el.style.setProperty('--herein-nr', Math.min(i, 5));
        el.classList.add('herein-warten');
        beobachter.observe(el);
      });
    }
  });

  /* ---- Weiches Scrollen: nur beim Mausrad mit Rasten. Touchpad, Tastatur, Sprungmarken, Suche im
     Browser, Zurück-Knopf, Bildschirmleser und Touch laufen unverändert über den Browser. ---- */
  teil('weichesScrollen', () => {
    if (!wg.maus() || wg.ruhig()) return;
    let ziel = 0, jetzt = 0, laeuft = false, touchpadZeit = -1e9, eigenesScrollen = false;
    const ganz = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const halt = () => { laeuft = false; };
    const schritt = () => {
      if (!laeuft) return;
      jetzt += (ziel - jetzt) * .1;
      if (Math.abs(ziel - jetzt) < .5) { jetzt = ziel; laeuft = false; }
      eigenesScrollen = true;
      scrollTo(0, jetzt);
      if (laeuft) requestAnimationFrame(schritt);
    };
    addEventListener('wheel', e => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.deltaX) { halt(); return; }
      // Rad mit Rasten: Zeilen-Schritte (Firefox) oder große, ganzzahlige Schritte. Alles andere gilt als Touchpad.
      const zeilen = e.deltaMode === 1;
      const rad = zeilen || (e.deltaMode === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
      if (!rad) { touchpadZeit = e.timeStamp; halt(); return; }
      if (e.timeStamp - touchpadZeit < 800 || html.classList.contains('menue-offen')) return;
      // Eigene Scrollbereiche unter der Maus (Listen, Fenster) scrollen selbst
      for (let n = e.target instanceof Element ? e.target : null; n && n !== document.body; n = n.parentElement) {
        if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return;
      }
      e.preventDefault();
      if (!laeuft) ziel = jetzt = scrollY;
      ziel = Math.max(0, Math.min(ganz(), ziel + e.deltaY * (zeilen ? 40 : 1)));
      if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); }
    }, { passive: false });
    addEventListener('keydown', halt);
    addEventListener('mousedown', halt);
    addEventListener('touchstart', halt, { passive: true });
    addEventListener('scroll', () => {
      if (eigenesScrollen) { eigenesScrollen = false; return; }
      if (laeuft && Math.abs(scrollY - jetzt) > 2) halt();   // jemand anderes scrollt (Sprungmarke, Suche)
    }, { passive: true });
  });

  /* ================= Bausteine (F3). Regeln: DESIGN.md „Bausteine“, HTML: quelle/BAUSTEINE.md ================= */

  // Werte aus werte.css lesen, damit Dauer und Verlauf nur an einer Stelle stehen
  const wert = name => getComputedStyle(html).getPropertyValue(name).trim();
  const ms = name => parseFloat(wert(name)) || 0;
  const sparen = () => !!(navigator.connection && navigator.connection.saveData);

  /* ---- Nummern-Leiste am linken Rand (ab 1200 px): Abschnitte mit data-leiste="Name" und id. Oben die Nummer
     des aktuellen Abschnitts, unten die des letzten; dazwischen wandert der Punkt von Marke zu Marke.
     Für Bildschirmleser und Tastatur unsichtbar: Sie ist nur eine Abkürzung zu Abschnitten, die ohnehin der
     Reihe nach kommen. ---- */
  teil('nummernleiste', () => {
    const abschnitte = [...document.querySelectorAll('main [data-leiste][id]')];
    if (abschnitte.length < 2) return;
    const nummer = (a, i) => ((a.querySelector('.nummer > .ziffern') || {}).textContent || String(i + 1).padStart(2, '0')).trim();
    const leiste = document.createElement('nav');
    leiste.className = 'leiste';
    leiste.setAttribute('aria-hidden', 'true');
    leiste.innerHTML = '<span class="leiste-jetzt"></span><ol class="leiste-spur"></ol><span class="leiste-ende"></span>';
    const [jetztFeld, spur, endeFeld] = leiste.children;
    endeFeld.textContent = nummer(abschnitte[abschnitte.length - 1], abschnitte.length - 1);
    const links = abschnitte.map((a, i) => {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'leiste-link';
      link.href = '#' + a.id;
      link.tabIndex = -1;
      link.innerHTML = '<span class="leiste-name"></span>';
      link.firstChild.textContent = `${nummer(a, i)} ${a.dataset.leiste}`;
      link.addEventListener('click', e => { e.preventDefault(); a.scrollIntoView({ behavior: wg.ruhig() ? 'auto' : 'smooth' }); });
      li.append(link);
      spur.append(li);
      return link;
    });
    const punkt = document.createElement('span');
    punkt.className = 'leiste-punkt';
    spur.append(punkt);
    document.body.append(leiste);
    const fuss = document.querySelector('.fuss');
    const breit = matchMedia('(min-width: 1200px)');
    let aktiv = -1, schritt = 0;
    const pruefe = () => {
      if (!breit.matches) return;                                // ausgeblendet: nichts rechnen
      if (!schritt) schritt = links[0].offsetHeight || 24;
      const linie = innerHeight * .4;
      const oben = abschnitte.map(a => a.getBoundingClientRect().top);
      let jetzt = 0;
      oben.forEach((t, i) => { if (t < linie) jetzt = i; });
      // Anteil des aktuellen Abschnitts, der schon über der Linie liegt: so weit wandert der Punkt zur nächsten Marke
      const naechste = jetzt + 1 < oben.length ? oben[jetzt + 1] : null;
      const anteil = naechste === null ? 0 : Math.max(0, Math.min(1, (linie - oben[jetzt]) / Math.max(1, naechste - oben[jetzt])));
      punkt.style.transform = `translateY(${((jetzt + anteil) * schritt).toFixed(1)}px)`;
      if (jetzt !== aktiv) {
        jetztFeld.textContent = nummer(abschnitte[jetzt], jetzt);
        links.forEach((l, i) => l.classList.toggle('ist-aktiv', i === jetzt));
        aktiv = jetzt;
      }
      // Über dem Fuß tritt die Leiste zurück
      leiste.classList.toggle('ist-aus', !!fuss && fuss.getBoundingClientRect().top < innerHeight * .5);
      unterGrund(leiste);
    };
    wg.beimScrollen(pruefe);
    breit.addEventListener('change', () => { schritt = 0; pruefe(); });
    pruefe();
  });

  /* ---- Aufklapper (<details class="aufklapper">): Höhe und Deckkraft gleiten. Ohne Skript und bei
     „Bewegung reduzieren“ öffnet der Browser sofort. ---- */
  teil('aufklapper', () => {
    for (const d of document.querySelectorAll('details.aufklapper')) {
      const kopf = d.querySelector(':scope > summary');
      const inhalt = d.querySelector(':scope > .aufklapper-inhalt');
      if (!kopf || !inhalt || !inhalt.animate) continue;
      let lauf = null;
      kopf.addEventListener('click', e => {
        if (wg.ruhig()) return;
        e.preventDefault();
        const schliessen = d.open && !(lauf && lauf.oeffnet);
        const von = lauf ? inhalt.getBoundingClientRect().height : (schliessen ? inhalt.offsetHeight : 0);
        if (lauf) lauf.cancel();
        d.open = true;
        const bis = schliessen ? 0 : inhalt.scrollHeight;
        inhalt.style.overflow = 'hidden';
        lauf = inhalt.animate([{ height: von + 'px', opacity: schliessen ? 1 : 0 }, { height: bis + 'px', opacity: schliessen ? 0 : 1 }],
          { duration: ms('--dauer-mittel'), easing: wert('--verlauf-aus') });
        lauf.oeffnet = !schliessen;
        lauf.onfinish = () => { if (schliessen) d.open = false; inhalt.style.overflow = ''; lauf = null; };
      });
    }
  });

  /* ---- Showreel der Projekt-Karten ([data-showreel]): Maus beim Überfahren (und Tastatur-Fokus),
     Handy, sobald die Karte gut im Bild ist (immer nur eine), dort höchstens 5 Sekunden, dann wieder das
     Standbild (was von selbst startet, darf ohne Pause-Knopf nicht länger laufen, WCAG 2.2.2).
     Video lädt erst beim ersten Abspielen. „Bewegung reduzieren“ oder Datensparen: nur Standbild. ---- */
  teil('showreel', () => {
    const karten = [...document.querySelectorAll('[data-showreel]')];
    if (!karten.length || wg.ruhig() || sparen()) return;
    const spiele = k => {
      const v = k.querySelector('video');
      if (!v) return;
      if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
      v.currentTime = 0;
      const p = v.play();
      if (p) p.then(() => k.classList.add('ist-aktiv')).catch(() => {});
    };
    const halt = k => {
      const v = k.querySelector('video');
      k.classList.remove('ist-aktiv');
      if (v) v.pause();
    };
    if (wg.maus()) {
      for (const k of karten) {
        k.addEventListener('mouseenter', () => spiele(k));
        k.addEventListener('mouseleave', () => halt(k));
        k.addEventListener('focus', () => spiele(k));
        k.addEventListener('blur', () => halt(k));
      }
      return;
    }
    if (!('IntersectionObserver' in window)) return;
    let aktiv = null, uhr = 0;
    const io = new IntersectionObserver(eintraege => {
      for (const e of eintraege) {
        if (e.intersectionRatio >= .6 && aktiv !== e.target) {
          if (aktiv) halt(aktiv);
          aktiv = e.target;
          spiele(aktiv);
          clearTimeout(uhr);
          const k = aktiv;
          uhr = setTimeout(() => halt(k), 5000);
        } else if (e.intersectionRatio < .6 && aktiv === e.target) { clearTimeout(uhr); halt(aktiv); aktiv = null; }
      }
    }, { threshold: [0, .6, 1] });
    karten.forEach(k => io.observe(k));
  });

  /* ---- Videos im Medium (video[data-video]): stumm, laden und spielen erst im Bild, stoppen außerhalb.
     Ein Knopf in der Ecke hält das Video an und spielt es wieder ab (bewegte Inhalte über 5 Sekunden, WCAG 2.2.2).
     „Bewegung reduzieren“ oder Datensparen: nur das Standbild (img im Medium). ---- */
  teil('videos', () => {
    const videos = [...document.querySelectorAll('video[data-video]')];
    if (!videos.length || wg.ruhig() || sparen() || !('IntersectionObserver' in window)) return;
    const en = html.lang === 'en';
    const name = { an: en ? 'Pause video' : 'Video anhalten', aus: en ? 'Play video' : 'Video abspielen' };
    const spiele = v => {
      if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src;
      const p = v.play();
      if (p) p.catch(() => {});
    };
    for (const v of videos) {
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'medium-knopf';
      knopf.innerHTML = '<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#pause"/></svg>';
      const zeige = () => {
        knopf.setAttribute('aria-label', v.angehalten ? name.aus : name.an);
        knopf.firstChild.firstChild.setAttribute('href', `/assets/symbol/symbole.svg#${v.angehalten ? 'abspielen' : 'pause'}`);
      };
      knopf.addEventListener('click', () => {
        v.angehalten = !v.angehalten;
        if (v.angehalten) v.pause(); else spiele(v);
        zeige();
      });
      zeige();
      v.after(knopf);
    }
    const io = new IntersectionObserver(eintraege => {
      for (const e of eintraege) {
        const v = e.target;
        if (e.isIntersecting && !v.angehalten) spiele(v);
        else v.pause();
      }
    }, { threshold: .4 });
    videos.forEach(v => io.observe(v));
  });

  /* ---- Kreative Momente (data-moment="zeilen", "ausschnitt", "linie", "walze"): laufen einmal, wenn der Teil
     ins Bild kommt. Die Hauptüberschrift (h1) bewegt nur CSS. Was beim Laden schon zu sehen ist, steht. ---- */
  teil('momente', () => {
    if (wg.ruhig() || !('IntersectionObserver' in window)) return;
    // Ziffern-Walze: jede Ziffer in einen eigenen Ausschnitt, der Bildschirmleser liest die Zahl am Stück
    const walze = el => {
      const ziele = el.matches('.ziffern') ? [el] : [...el.querySelectorAll('.ziffern')];
      for (const z of ziele) {
        const text = z.textContent.trim();
        if (!text || z.querySelector('.walze')) continue;
        z.textContent = '';
        const lesen = document.createElement('span');
        lesen.className = 'nur-vorlesen';
        lesen.textContent = text;
        const sicht = document.createElement('span');
        sicht.className = 'walze';
        sicht.setAttribute('aria-hidden', 'true');
        for (const zeichen of text) {
          if (/\s/.test(zeichen)) { sicht.append(' '); continue; }
          const w = document.createElement('span');
          w.className = 'walze-ziffer';
          w.append(document.createElement('span'));
          w.firstChild.textContent = zeichen;
          sicht.append(w);
        }
        z.append(lesen, sicht);
      }
    };
    const io = new IntersectionObserver(eintraege => {
      for (const e of eintraege) {
        if (!e.isIntersecting) continue;
        const el = e.target;
        io.unobserve(el);
        el.classList.add('moment-los');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('moment-warten')));
      }
    }, { threshold: .15 });
    for (const el of document.querySelectorAll('[data-moment]')) {
      if (el.tagName === 'H1' || el.getBoundingClientRect().top < innerHeight) continue;
      if (/\bwalze\b/.test(el.dataset.moment)) walze(el);
      el.classList.add('moment-warten');
      io.observe(el);
    }
  });

  /* ---- Wahl zwischen drei Wegen ([data-wege]): zeigt den passenden Teil (data-weg-ziel="#id"), liest
     ?weg=anfrage|termin|rueckruf und kreuzt ?leistung=<kennung> bei den Leistungen an. ---- */
  teil('wege', () => {
    const p = new URLSearchParams(location.search);
    const leistung = p.get('leistung');
    if (leistung && /^[a-z0-9-]+$/.test(leistung)) {
      document.querySelectorAll(`input[name="leistungen"][value="${leistung}"]`).forEach(i => { i.checked = true; });
    }
    for (const gruppe of document.querySelectorAll('[data-wege]')) {
      const wahl = [...gruppe.querySelectorAll('input[type="radio"]')];
      const passend = wahl.find(r => r.value === p.get('weg'));
      if (passend) passend.checked = true;
      const zeige = () => wahl.forEach(r => {
        const ziel = r.dataset.wegZiel && document.querySelector(r.dataset.wegZiel);
        if (ziel) ziel.hidden = !r.checked;
      });
      gruppe.addEventListener('change', zeige);
      zeige();
    }
  });

  /* ---- Zwei-Klick-Platzhalter ([data-zweiklick]): fremde Inhalte (Kalender) laden erst nach dem Klick.
     Die Adresse steht in data-quelle. Ohne data-quelle (Stilprobe) wird nichts geladen.
     Meldet „webgipfel:zweiklick“ an document (für die Messung, nur mit Zustimmung auswerten). ---- */
  teil('zweiklick', () => {
    document.addEventListener('click', e => {
      const knopf = e.target.closest('[data-zweiklick-laden]');
      const box = knopf && knopf.closest('[data-zweiklick]');
      if (!box) return;
      const quelle = box.dataset.quelle || '';
      const ziel = box.querySelector('[data-zweiklick-ziel]') || box;
      box.querySelectorAll('[data-zweiklick-hinweis]').forEach(n => { n.hidden = true; });
      ziel.hidden = false;
      const en = html.lang === 'en';
      ziel.innerHTML = '<span class="laden" role="status"><span class="laden-punkte" aria-hidden="true"><i></i><i></i><i></i></span><span></span></span>';
      ziel.querySelector('.laden > span:last-child').textContent = box.dataset.textLaden || (en ? 'Loading calendar' : 'Kalender lädt');
      ziel.tabIndex = -1;
      ziel.focus({ preventScroll: true });
      document.dispatchEvent(new CustomEvent('webgipfel:zweiklick', { detail: { quelle } }));
      if (!/^https:\/\//.test(quelle)) {
        // Ohne Adresse wird nichts geladen. Den Hinweis gibt es nur in der lokalen Vorschau (Stilprobe).
        setTimeout(() => {
          ziel.innerHTML = html.classList.contains('vorschau') ? '<p class="zweiklick-text">In der Vorschau wird kein fremder Inhalt geladen.</p>' : '';
        }, 1600);
        return;
      }
      const rahmen = document.createElement('iframe');
      rahmen.className = 'zweiklick-rahmen';
      rahmen.title = box.dataset.titel || (en ? 'Calendar' : 'Kalender');
      rahmen.src = quelle;
      rahmen.addEventListener('load', () => { const l = ziel.querySelector('.laden'); if (l) l.remove(); }, { once: true });
      ziel.append(rahmen);
    });
  });

  /* ---- Start ---- */
  const starte = () => {
    gestartet = true;
    for (const [name, start] of teile) fuehreAus(name, start);
  };
  // Teile, die erst unter diesem Block angehängt werden, sollen auch starten: darum einen Takt warten
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', starte, { once: true });
  else queueMicrotask(starte);
})();
