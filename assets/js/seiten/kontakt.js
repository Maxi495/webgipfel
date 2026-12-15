/* Kontaktseite (/kontakt, später /en/contact): drei Wege, Projekt-Anfrage in vier Schritten, Rückruf, Erstgespräch.
   Server: api/kontakt.js, Vertrag: Neuaufbau/Schnittstelle-Kontakt.md.
   - Welcher Teil zu sehen ist, entscheidet CSS (kontakt.css) am gewählten Weg. Dieses Skript schreibt nur die Wahl
     in die Adresse (ohne Neuladen, ohne neuen Verlaufseintrag) und übernimmt die Frage aus dem Assistenten.
   - Zeitmarke (GET) erst, wenn jemand ein Feld berührt. Absenden als JSON, nie in der Adresse.
   - Messung nur über Ereignisse (wg:messung), keine persönlichen Daten darin. Google lädt dieses Skript nie selbst.
   - Benutzertext wird nur als Text eingesetzt (textContent), nie als HTML. */
(() => {
  'use strict';

  const html = document.documentElement;
  const anfrage = document.querySelector('form[data-kontakt="anfrage"]');
  const rueckruf = document.querySelector('form[data-kontakt="rueckruf"]');
  if (!anfrage && !rueckruf) return;

  const sprache = html.lang === 'en' ? 'en' : 'de';
  const ADRESSE = '/api/kontakt';
  const MAX = { name: 120, unternehmen: 160, email: 254, beschreibung: 5000, telefon: 30, wann: 120 };
  // Unsichtbare Steuerzeichen wie im Server (api/kontakt.js, STEUERZEICHEN)
  const STEUER = new RegExp('[\\u0000-\\u0008\\u000B-\\u001F\\u007F-\\u009F\\u2028\\u2029\\u202A-\\u202E\\u2066-\\u2069\\uFEFF]');
  const ruhig = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Texte aus der Seite (template data-kontakt-texte), damit dasselbe Skript für Deutsch und Englisch gilt */
  const T = {};
  const vorlage = document.querySelector('[data-kontakt-texte]');
  if (vorlage) vorlage.content.querySelectorAll('[data-t]').forEach(p => { T[p.dataset.t] = p; });
  const t = k => (T[k] ? T[k].textContent.trim() : '');
  const tHtml = k => (T[k] ? T[k].innerHTML.trim() : '');   // nur eigene Texte aus der Vorlage, nie Eingaben

  const melde = (name, mehr) => document.dispatchEvent(new CustomEvent('wg:messung', { detail: Object.assign({ name }, mehr) }));
  const bewegt = () => html.classList.add('s-kontakt-bewegt');
  const feld = (form, name) => form.elements.namedItem(name);
  const warte = ms => new Promise(r => setTimeout(r, ms));

  /* ---- Drei Wege: Wahl in die Adresse schreiben ---- */
  const wege = [...document.querySelectorAll('.wege input[name="weg"]')];
  const aktuellerWeg = () => { const r = wege.find(w => w.checked); return r ? r.value : 'anfrage'; };
  wege.forEach(r => r.addEventListener('change', () => {
    if (!r.checked) return;
    bewegt();
    const p = new URLSearchParams(location.search);
    p.set('weg', r.value);
    try { history.replaceState(history.state, '', location.pathname + '?' + p.toString() + location.hash); } catch (e) { /* Adresse bleibt */ }
    if (r.value === 'anfrage') uebernimmFrage();
  }));

  /* ---- Frage aus dem Assistenten (sessionStorage wg-assistent-frage, höchstens 500 Zeichen).
     Sofort aus dem Speicher genommen; sie bleibt nur in dieser Seite und geht nie an Calendly. ---- */
  let frage = '';
  try {
    frage = (sessionStorage.getItem('wg-assistent-frage') || '').trim().slice(0, 500);
    sessionStorage.removeItem('wg-assistent-frage');
  } catch (e) { frage = ''; }
  const notiz = document.querySelector('[data-frage-notiz]');
  if (frage && notiz) {
    notiz.querySelector('[data-frage]').textContent = frage;
    notiz.hidden = false;
  }
  let frageDrin = false;
  function uebernimmFrage() {
    if (!frage || frageDrin || !anfrage) return;
    frageDrin = true;
    const f = feld(anfrage, 'beschreibung');
    const alt = f.value.trim();
    if (!alt.includes(frage)) f.value = (alt ? frage + '\n\n' + alt : frage).slice(0, MAX.beschreibung);
  }
  if (aktuellerWeg() === 'anfrage') uebernimmFrage();

  /* ---- Zeitmarke: einmal holen, sobald ein Feld berührt wird. Scheitert das, bringt die Antwort „zeit“ eine mit. ---- */
  let marke = '';
  let markeHolen = null;
  const holeMarke = () => {
    if (!markeHolen) {
      markeHolen = fetch(ADRESSE, { headers: { Accept: 'application/json' }, cache: 'no-store', credentials: 'same-origin' })
        .then(r => r.json())
        .then(d => { if (d && d.kennung === 'marke' && typeof d.marke === 'string') marke = d.marke; })
        .catch(() => { /* ohne Marke senden, der Server antwortet dann mit „zeit“ und einer Marke */ });
    }
    return markeHolen;
  };
  [anfrage, rueckruf].forEach(form => {
    if (!form) return;
    form.addEventListener('focusin', holeMarke);
    form.addEventListener('input', holeMarke);
  });

  /* ---- Prüfen wie der Server (Pflicht, Länge, Form) ---- */
  const pruefeZeile = (wert, max, pflicht) => {
    const w = String(wert || '').replace(/\t/g, ' ').trim();
    if (!w) return pflicht ? 'fehlt' : '';
    if (/[\r\n]/.test(w) || STEUER.test(w)) return 'ungueltig';
    return w.length > max ? 'zu-lang' : '';
  };
  const pruefeText = (wert, max) => {
    const w = String(wert || '').replace(/\r\n?/g, '\n').trim();
    if (!w) return 'fehlt';
    return w.length > max ? 'zu-lang' : '';
  };
  const pruefeEmail = wert => {
    const z = pruefeZeile(wert, MAX.email, true);
    if (z) return z;
    const w = String(wert).trim();
    const at = w.lastIndexOf('@');
    if (at < 1) return 'ungueltig';
    const lokal = w.slice(0, at);
    const domain = w.slice(at + 1).toLowerCase();
    if (lokal.length > 64 || !/^[A-Za-z0-9_%+'-]+(\.[A-Za-z0-9_%+'-]+)*$/.test(lokal)) return 'ungueltig';
    if (!/^([^.\s@,;:<>"'()[\]\\/]+\.)+[^.\s@,;:<>"'()[\]\\/]{2,}$/.test(domain)) return 'ungueltig';
    return '';
  };
  const pruefeTelefon = wert => {
    const z = pruefeZeile(wert, MAX.telefon, true);
    if (z) return z;
    const w = String(wert).trim();
    if (!/^\+?[0-9 ()/.-]+$/.test(w)) return 'ungueltig';
    const ziffern = w.replace(/\D/g, '').length;
    return ziffern < 6 || ziffern > 17 ? 'ungueltig' : '';
  };
  const pruefeFeld = (form, name) => {
    const f = feld(form, name);
    if (!f) return '';
    switch (name) {
      case 'beschreibung': return pruefeText(f.value, MAX.beschreibung);
      case 'email': return pruefeEmail(f.value);
      case 'telefon': return pruefeTelefon(f.value);
      case 'wann': return pruefeZeile(f.value, MAX.wann, false);
      case 'datenschutz': return f.checked ? '' : 'fehlt';
      default: return pruefeZeile(f.value, MAX[name] || 200, true);
    }
  };
  const fehlerText = (name, art) => {
    if (art === 'fehlt') return t('fehlt-' + name) || t('fehlt');
    if (art === 'zu-lang') return t('zu-lang').replace('{max}', String(MAX[name] || ''));
    return t('ungueltig-' + name) || t('ungueltig');
  };

  /* ---- Fehler am Feld: Text unter dem Feld, aria-invalid, aria-describedby (Fehler zuerst vorgelesen) ---- */
  const beschrieben = (f, id, an) => {
    const ids = (f.getAttribute('aria-describedby') || '').split(/\s+/).filter(x => x && x !== id);
    if (an) ids.unshift(id);
    if (ids.length) f.setAttribute('aria-describedby', ids.join(' ')); else f.removeAttribute('aria-describedby');
  };
  const setzeFehler = (f, text) => {
    const huelle = f.closest('.feld');
    if (!huelle) return;
    const id = f.id + '-fehler';
    let p = document.getElementById(id);
    if (!p) {
      p = document.createElement('p');
      p.className = 'feld-fehler';
      p.id = id;
      p.innerHTML = '<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#hinweis"/></svg><span></span>';
      huelle.append(p);
    }
    p.lastElementChild.textContent = text;
    f.setAttribute('aria-invalid', 'true');
    beschrieben(f, id, true);
  };
  const loescheFehler = f => {
    if (!f || !f.id) return;
    const p = document.getElementById(f.id + '-fehler');
    if (p) p.remove();
    f.removeAttribute('aria-invalid');
    beschrieben(f, f.id + '-fehler', false);
  };
  const pruefeFelder = (form, namen) => {
    let erstes = null;
    for (const n of namen) {
      const f = feld(form, n);
      if (!f) continue;
      const art = pruefeFeld(form, n);
      if (art) { setzeFehler(f, fehlerText(n, art)); if (!erstes) erstes = f; } else loescheFehler(f);
    }
    return erstes;
  };
  [anfrage, rueckruf].forEach(form => {
    if (!form) return;
    const weg = e => { const f = e.target; if (f instanceof Element && f.getAttribute('aria-invalid') === 'true') loescheFehler(f); };
    form.addEventListener('input', weg);
    form.addEventListener('change', weg);
  });

  /* ---- Meldungen über dem Knopf (role="alert") und Ladesymbol (role="status") ---- */
  const leereMeldung = form => { const o = form.querySelector('[data-meldung]'); if (o) o.textContent = ''; };
  const zeigeMeldung = (form, titel, text) => {
    const o = form.querySelector('[data-meldung]');
    if (!o) return;
    o.innerHTML = '<div class="meldung meldung-fehler"><svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#hinweis"/></svg><div><p class="meldung-titel"></p><p></p></div></div>';
    o.querySelector('.meldung-titel').textContent = t(titel);
    o.querySelector('.meldung-titel + p').innerHTML = tHtml(text);
  };
  const zeigeLaden = (form, text) => {
    const s = form.querySelector('[data-status]');
    if (!s) return;
    if (!text) { s.textContent = ''; return; }
    s.innerHTML = '<span class="laden"><span class="laden-punkte" aria-hidden="true"><i></i><i></i><i></i></span><span></span></span>';
    s.querySelector('.laden > span:last-child').textContent = text;
  };

  /* ---- Projekt-Anfrage in vier Schritten ---- */
  const SCHRITT_FELDER = { 1: [], 2: ['beschreibung'], 3: ['name', 'unternehmen', 'email'], 4: ['datenschutz'] };
  const FELD_SCHRITT = { leistungen: 1, beschreibung: 2, name: 3, unternehmen: 3, email: 3, datenschutz: 4 };
  let schritt = 1;
  let zurPruefung = false;    // nach „Ändern“ führt „Weiter“ direkt zurück zu Schritt 4
  let begonnen = false;
  const erreicht = new Set();
  const beginne = () => {
    if (begonnen) return;
    begonnen = true;
    erreicht.add(1);
    melde('anfrage_begonnen');
    melde('anfrage_schritt', { schritt: 1 });
  };

  if (anfrage) {
    const teile = [...anfrage.querySelectorAll('[data-schritt]')];
    const stand = anfrage.querySelector('[data-stand]');
    const punkte = [...anfrage.querySelectorAll('.fortschritt-liste > li')];
    const zurueck = anfrage.querySelector('[data-zurueck]');
    const weiter = anfrage.querySelector('[data-weiter]');
    const senden = anfrage.querySelector('[data-senden]');
    const zeigt = name => anfrage.querySelector(`[data-zeigt="${name}"]`);

    const fuellePruefen = () => {
      const gewaehlt = [...anfrage.querySelectorAll('input[name="leistungen"]:checked')].map(i => i.closest('label').textContent.trim());
      zeigt('leistungen').textContent = gewaehlt.length ? gewaehlt.join(', ') : t('keine-leistung');
      const b = feld(anfrage, 'beschreibung').value.trim();
      zeigt('beschreibung').textContent = b.length > 400 ? b.slice(0, 400).trimEnd() + ' …' : b;
      zeigt('kontakt').textContent = ['name', 'unternehmen', 'email'].map(n => feld(anfrage, n).value.trim()).filter(Boolean).join('\n');
    };

    // Doppelklick-Schutz: Der zweite Klick eines Doppelklicks (event.detail > 1) zählt bei den Knöpfen des
    // Formulars nicht. Sonst träfe er nach „Weiter“ gleich „Zurück“ oder nach Schritt 3 gleich „Projekt anfragen“.
    // Tastatur und einzelne Klicks (detail 0 oder 1) wirken wie immer.
    anfrage.addEventListener('click', e => {
      if (e.detail > 1 && e.target.closest('[data-weiter], [data-zurueck], [data-senden], [data-geh]')) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);

    const zeigeSchritt = (n, fokus) => {
      schritt = n;
      teile.forEach(s => { s.hidden = Number(s.dataset.schritt) !== n; });
      if (stand) stand.textContent = t('stand').replace('{n}', String(n)) + ' · ' + t('schritt-' + n);
      punkte.forEach((li, i) => {
        li.classList.toggle('ist-erledigt', i + 1 < n);
        if (i + 1 === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      zurueck.hidden = n === 1;
      weiter.hidden = n === 4;
      senden.hidden = n !== 4;
      if (n === 4) { fuellePruefen(); zurPruefung = false; }
      leereMeldung(anfrage);
      if (n > 1 && !erreicht.has(n)) {
        beginne();
        erreicht.add(n);
        melde('anfrage_schritt', { schritt: n });
      }
      if (fokus === false) return;
      bewegt();
      // Formular-Anfang ins Bild holen, falls er oben herausgerutscht ist, dann Fokus auf die Überschrift des Schritts
      const oben = anfrage.getBoundingClientRect().top;
      if (oben < 0) anfrage.scrollIntoView({ block: 'start', behavior: ruhig() ? 'auto' : 'smooth' });
      const titel = teile[n - 1].querySelector('.s-kontakt-schritt-titel');
      if (titel) titel.focus({ preventScroll: true });
    };

    anfrage.addEventListener('input', beginne);
    anfrage.addEventListener('change', beginne);

    zurueck.addEventListener('click', () => { zurPruefung = false; if (schritt > 1) zeigeSchritt(schritt - 1); });
    anfrage.querySelectorAll('[data-geh]').forEach(k => k.addEventListener('click', () => {
      zurPruefung = true;
      zeigeSchritt(Number(k.dataset.geh));
    }));

    anfrage.addEventListener('submit', e => {
      e.preventDefault();
      if (sendet) return;
      const falsch = pruefeFelder(anfrage, SCHRITT_FELDER[schritt]);
      if (falsch) { falsch.focus(); return; }
      if (schritt < 4) { zeigeSchritt(zurPruefung ? 4 : schritt + 1); return; }
      // Vor dem Absenden alles noch einmal (über „Ändern“ kann ein Feld leer geworden sein)
      for (const n of [2, 3]) {
        const f = pruefeFelder(anfrage, SCHRITT_FELDER[n]);
        if (f) { zeigeSchritt(n, false); f.focus(); return; }
      }
      sende(anfrage, 'anfrage');
    });

    // Antwort „eingabe“ vom Server: zum frühesten Schritt mit Fehler, Fehler an die Felder
    anfrage.zeigeServerFehler = felder => {
      const namen = Object.keys(felder).filter(n => n in FELD_SCHRITT);
      if (!namen.length) { zeigeMeldung(anfrage, 'titel-stoerung', 'stoerung'); return; }
      const ziel = Math.min(...namen.map(n => FELD_SCHRITT[n]));
      zeigeSchritt(ziel, false);
      namen.forEach(n => { if (n !== 'leistungen') setzeFehler(feld(anfrage, n), fehlerText(n, felder[n])); });
      if (felder.leistungen) zeigeMeldung(anfrage, 'titel-stoerung', 'ungueltig-leistungen');
      const erstes = teile[ziel - 1].querySelector('[aria-invalid="true"]') || teile[ziel - 1].querySelector('.s-kontakt-schritt-titel');
      if (erstes) erstes.focus();
    };
    anfrage.nachErfolg = () => {
      melde('anfrage_gesendet');
      location.assign(anfrage.dataset.danke || '/kontakt/danke');
    };
    // Zurück-Knopf des Browsers nach dem Senden (Seite aus dem Zwischenspeicher): leeres Formular, kein zweites Senden
    addEventListener('pageshow', e => {
      if (!e.persisted || !anfrage.gesendet) return;
      anfrage.gesendet = false;
      anfrage.reset();
      zeigeSchritt(1, false);
    });
  }

  /* ---- Rückruf ---- */
  if (rueckruf) {
    rueckruf.addEventListener('submit', e => {
      e.preventDefault();
      if (sendet) return;
      const falsch = pruefeFelder(rueckruf, ['name', 'telefon', 'wann', 'datenschutz']);
      if (falsch) { falsch.focus(); return; }
      sende(rueckruf, 'rueckruf');
    });
    rueckruf.zeigeServerFehler = felder => {
      const namen = ['name', 'telefon', 'wann', 'datenschutz'].filter(n => felder[n]);
      if (!namen.length) { zeigeMeldung(rueckruf, 'titel-stoerung', 'stoerung'); return; }
      namen.forEach(n => setzeFehler(feld(rueckruf, n), fehlerText(n, felder[n])));
      feld(rueckruf, namen[0]).focus();
    };
    rueckruf.nachErfolg = () => {
      // Kein Messereignis: Der Rückruf wird nur auf dem Server gezählt
      rueckruf.reset();
      rueckruf.hidden = true;
      const fertig = document.querySelector('[data-rueckruf-erledigt]');
      if (fertig) { bewegt(); fertig.hidden = false; fertig.focus(); }
    };
  }

  /* ---- Senden (beide Formulare). Ein Klick, ein Versand: Knopf gesperrt, solange gesendet wird. ---- */
  let sendet = false;
  const post = async daten => {
    const ab = new AbortController();
    const uhr = setTimeout(() => ab.abort(), 20000);
    try {
      const r = await fetch(ADRESSE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(daten),
        cache: 'no-store',
        credentials: 'same-origin',
        signal: ab.signal,
      });
      const d = await r.json().catch(() => null);
      return d && typeof d.kennung === 'string' ? d : { kennung: 'stoerung' };
    } catch (e) {
      return { kennung: 'stoerung' };   // Netzfehler oder zu lange keine Antwort
    } finally {
      clearTimeout(uhr);
    }
  };
  const herkunft = () => { try { return sessionStorage.getItem('wg-herkunft') || ''; } catch (e) { return ''; } };
  const daten = (form, art) => {
    const d = { art, datenschutz: feld(form, 'datenschutz').checked, sprache, webseite: feld(form, 'webseite').value };
    if (art === 'anfrage') {
      d.leistungen = [...form.querySelectorAll('input[name="leistungen"]:checked')].map(i => i.value);
      ['beschreibung', 'name', 'unternehmen', 'email'].forEach(n => { d[n] = feld(form, n).value; });
    } else {
      ['name', 'telefon', 'wann'].forEach(n => { d[n] = feld(form, n).value; });
    }
    const h = herkunft();
    if (h) d.herkunft = h;   // unverändert, wie das Mess-Skript sie abgelegt hat
    return d;
  };
  async function sende(form, art) {
    sendet = true;
    const knopf = form.querySelector('[data-senden]');
    knopf.setAttribute('aria-disabled', 'true');
    leereMeldung(form);
    zeigeLaden(form, t('sendet-' + art));
    await holeMarke();
    const inhalt = daten(form, art);
    let antwort = await post(Object.assign({ marke }, inhalt));
    if (antwort.kennung === 'zeit') {
      if (typeof antwort.marke === 'string') marke = antwort.marke;
      await warte(Math.min(Math.max(Number(antwort.warten) || 0, 0), 15000) + 200);
      antwort = await post(Object.assign({ marke }, inhalt));
    }
    if (antwort.kennung === 'gesendet') {
      form.gesendet = true;
      sendet = false;
      knopf.removeAttribute('aria-disabled');
      zeigeLaden(form, '');
      form.nachErfolg();
      return;
    }
    sendet = false;
    knopf.removeAttribute('aria-disabled');
    zeigeLaden(form, '');
    if (antwort.kennung === 'eingabe' && antwort.felder && typeof antwort.felder === 'object') form.zeigeServerFehler(antwort.felder);
    else if (antwort.kennung === 'zeit') zeigeMeldung(form, 'titel-zeit', 'zeit');
    else if (antwort.kennung === 'zu-viele') zeigeMeldung(form, 'titel-zu-viele', 'zu-viele');
    else zeigeMeldung(form, 'titel-stoerung', 'stoerung');
  }

  /* ---- Erstgespräch: Calendly (Zwei-Klick aus site.js). Die Adresse steht nur in data-quelle.
     Der Link „in neuem Fenster“ erscheint nur mit echter Adresse. Calendly meldet Ereignisse an die Seite nur,
     wenn embed_domain und embed_type in der Adresse stehen. Vor dem Klick geht kein Abruf an Calendly. ---- */
  const kalender = document.querySelector('#weg-termin [data-zweiklick]');
  if (kalender) {
    const quelle = (kalender.dataset.quelle || '').trim();
    if (/^https:\/\//.test(quelle)) {
      try {
        const u = new URL(quelle);
        const link = document.querySelector('[data-kalender-link]');
        if (link) { link.querySelector('a').href = u.href; link.hidden = false; }
        if (u.hostname === 'calendly.com') {
          u.searchParams.set('embed_domain', location.hostname);
          u.searchParams.set('embed_type', 'Inline');
          kalender.dataset.quelle = u.href;
        }
      } catch (e) { /* keine gültige Adresse: Zwei-Klick lädt nichts */ }
    }
    let gebucht = false;
    addEventListener('message', e => {
      if (gebucht || e.origin !== 'https://calendly.com') return;
      const rahmen = kalender.querySelector('iframe');
      if (!rahmen || e.source !== rahmen.contentWindow) return;
      const d = e.data;
      if (!d || typeof d !== 'object' || d.event !== 'calendly.event_scheduled') return;
      gebucht = true;
      melde('termin_gebucht');   // ohne Inhalt der Buchung
    });
  }
})();
