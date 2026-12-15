/* KI-Assistent (/assistent, /en/assistant)
   Stellt Fragen an api/frage.js und zeigt das Gespräch. Antworten werden immer als Text eingesetzt (textContent),
   nie als HTML. Das Gedächtnis liegt nur hier im Arbeitsspeicher der Seite: Mit jeder Folgefrage gehen höchstens
   sechs frühere Fragen mit Antwort mit (der Server prüft dieselben Grenzen).
   Anfrage:  POST { frage, sprache, webseite, verlauf: [{frage, antwort, signatur}], gespraech }
   Antwort:  Zeilen aus JSON: {text} · {ende, gespraech, kennung, signatur} · {fehler}
   Unter jeder Antwort führt „Kostenloses Erstgespräch“ zur Kontaktseite. Die Frage wandert über den
   Sitzungsspeicher mit (Schlüssel wg-assistent-frage, nie in der Adresse), der Klick wird ohne persönliche
   Daten im Protokoll vermerkt ({zur_anfrage: kennung}) und als Ereignis assistent_zur_anfrage gemeldet. */
(() => {
  'use strict';

  const kasten = document.querySelector('[data-assistent]');
  if (!kasten) return;

  const sprache = document.documentElement.lang === 'en' ? 'en' : 'de';
  const ADRESSE = '/api/frage';
  const MAX_FRAGE = 500, PAARE = 6, MAX_ANTWORT = 3000, MAX_SUMME = 16000;

  /* Texte stehen in der Seite (Vorlage), damit dasselbe Skript für Deutsch und Englisch gilt */
  const T = {};
  const texte = document.querySelector('[data-assistent-texte]');
  if (texte) texte.content.querySelectorAll('[data-t]').forEach(p => { T[p.dataset.t] = p.textContent.trim(); });
  const knopfVorlage = document.querySelector('[data-assistent-knopf]');

  const verlaufListe = kasten.querySelector('[data-assistent-verlauf]');
  const formular = kasten.querySelector('[data-assistent-formular]');
  const sperre = kasten.querySelector('[data-assistent-sperre]');
  const feld = formular.querySelector('textarea');
  const falle = formular.querySelector('[name="webseite"]');
  const feldName = kasten.querySelector('[data-assistent-name]');
  const fehler = kasten.querySelector('[data-assistent-fehler]');
  const fehlerText = kasten.querySelector('[data-assistent-fehlertext]');
  const zaehler = kasten.querySelector('[data-assistent-zaehler]');
  const neuZeile = kasten.querySelector('[data-assistent-neu-zeile]');
  const ansage = kasten.querySelector('[data-assistent-ansage]');
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const fein = matchMedia('(pointer: fine)');
  const ersterName = feldName.textContent;

  let paare = [];          // frühere Fragen mit vollständiger Antwort
  let gespraech = null;    // Kennung vom Server, ab der ersten Antwort
  let beschaeftigt = false;
  let lauf = null;         // AbortController der laufenden Anfrage

  const neu = (art, klasse, text) => {
    const el = document.createElement(art);
    if (klasse) el.className = klasse;
    if (text != null) el.textContent = text;
    return el;
  };

  /* Lade-Symbol: zwei gegenläufige Bögen um den Punkt (Aussehen in assets/css/seiten/assistent.css) */
  const orb = () => {
    const huelle = document.createElement('span');
    huelle.innerHTML = '<svg class="s-assistent-orb ist-am-drehen" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle class="s-assistent-orb-aussen" cx="24" cy="24" r="21" pathLength="100"/><circle class="s-assistent-orb-innen" cx="24" cy="24" r="13" pathLength="100"/><circle class="s-assistent-orb-kern" cx="24" cy="24" r="4.5"/></svg>';
    return huelle.firstChild;
  };
  const hinweisSymbol = () => {
    const huelle = document.createElement('span');
    huelle.innerHTML = '<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#hinweis"/></svg>';
    return huelle.firstChild;
  };

  /* ---- Formular freischalten (ohne JavaScript bleibt es gesperrt) ---- */
  sperre.disabled = false;
  const hallo = kasten.querySelector('[data-assistent-hallo]');
  if (hallo && !ruhig.matches) hallo.classList.add('ist-hallo');

  /* Das Feld wächst mit dem Text; der Zähler erscheint kurz vor der Grenze */
  const wachse = () => {
    feld.style.height = 'auto';
    feld.style.height = (feld.scrollHeight + 2) + 'px';
  };
  const zaehle = () => {
    const n = feld.value.length;
    zaehler.hidden = n < 400;
    zaehler.textContent = n + ' / ' + MAX_FRAGE;
  };
  const zeigeFehler = text => {
    fehlerText.textContent = text;
    fehler.hidden = false;
    feld.setAttribute('aria-invalid', 'true');
    feld.setAttribute('aria-describedby', 'assistent-fehler assistent-hinweis');
  };
  const versteckeFehler = () => {
    if (fehler.hidden) return;
    fehler.hidden = true;
    feld.removeAttribute('aria-invalid');
    feld.setAttribute('aria-describedby', 'assistent-hinweis');
  };
  feld.addEventListener('input', () => { wachse(); zaehle(); versteckeFehler(); });
  /* Eingabetaste sendet, Umschalt + Eingabe macht eine neue Zeile */
  feld.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      formular.requestSubmit ? formular.requestSubmit() : formular.dispatchEvent(new Event('submit', { cancelable: true }));
    }
  });

  /* Verlauf für den Server: die letzten sechs Paare, jede Antwort gekürzt, insgesamt begrenzt */
  const verlaufFuerServer = () => {
    let liste = paare.slice(-PAARE).map(p => ({ frage: p.frage.slice(0, MAX_FRAGE), antwort: p.antwort.slice(0, MAX_ANTWORT), signatur: p.signatur }));
    const summe = () => liste.reduce((s, p) => s + p.frage.length + p.antwort.length, 0);
    while (liste.length && summe() > MAX_SUMME) liste = liste.slice(1);
    return liste;
  };

  /* Knopf „Kostenloses Erstgespräch“ unter einer Antwort */
  const knopfZumGespraech = (frage, kennung) => {
    if (!knopfVorlage) return null;
    const knopf = knopfVorlage.content.firstElementChild.cloneNode(true);
    knopf.addEventListener('click', () => {
      try { sessionStorage.setItem('wg-assistent-frage', frage.slice(0, MAX_FRAGE)); } catch (e) { /* Speicher gesperrt: ohne Übernahme */ }
      document.dispatchEvent(new CustomEvent('wg:messung', { detail: { name: 'assistent_zur_anfrage' } }));
      if (kennung) {
        fetch(ADRESSE, {
          method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ zur_anfrage: kennung })
        }).catch(() => {});
      }
    });
    return knopf;
  };

  /* Liest die Antwort zeilenweise; ruft fuerText bei jedem Stück auf */
  const leseStrom = async (res, fuerText) => {
    const leser = res.body.getReader(), dekoder = new TextDecoder();
    let rest = '', ende = null, abbruch = '';
    for (;;) {
      const { done, value } = await leser.read();
      if (done) break;
      rest += dekoder.decode(value, { stream: true });
      const zeilen = rest.split('\n');
      rest = zeilen.pop();
      for (const zeile of zeilen) {
        if (!zeile.trim()) continue;
        const m = JSON.parse(zeile);
        if (typeof m.text === 'string') fuerText(m.text);
        else if (m.ende) ende = m;
        else if (m.fehler) abbruch = String(m.fehler);
      }
    }
    return { ende, abbruch };
  };

  const stelle = async roh => {
    const frage = roh.trim();
    if (!frage) { zeigeFehler(T.leer); feld.focus(); return; }
    if (beschaeftigt) return;
    beschaeftigt = true;
    formular.setAttribute('aria-busy', 'true');
    versteckeFehler();
    kasten.dataset.leer = 'nein';
    if (feldName.dataset.weiter) feldName.textContent = feldName.dataset.weiter;

    /* Frage und Platz für die Antwort */
    const eintrag = neu('li');
    const frageBlock = neu('div', 's-assistent-frage dunkel');
    frageBlock.append(neu('p', 's-assistent-wer', T.du), neu('p', null, frage));
    const antwort = neu('div', 's-assistent-antwort');
    const text = neu('p', 's-assistent-text');
    const status = neu('p', 's-assistent-status');
    const symbol = orb();
    status.append(symbol, neu('span', null, T.schreibt));
    antwort.append(neu('p', 's-assistent-wer', T.ich), text, status);
    eintrag.append(frageBlock, antwort);
    verlaufListe.append(eintrag);
    ansage.textContent = T.schreibt;
    eintrag.scrollIntoView({ block: 'nearest', behavior: ruhig.matches ? 'auto' : 'smooth' });

    lauf = new AbortController();
    const eigenerLauf = lauf;
    const zeit = setTimeout(() => eigenerLauf.abort(), 45000);
    let antwortText = '', ergebnis = { ende: null, abbruch: '' }, httpStatus = 0;
    try {
      const res = await fetch(ADRESSE, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: eigenerLauf.signal,
        body: JSON.stringify({ frage, sprache, webseite: falle.value, verlauf: verlaufFuerServer(), gespraech })
      });
      httpStatus = res.status;
      if (!res.ok || !res.body) throw new Error('status');
      ergebnis = await leseStrom(res, stueck => {
        antwortText += stueck;
        text.textContent = antwortText;
      });
    } catch (e) {
      if (eigenerLauf !== lauf) return;   // Gespräch wurde neu begonnen
    } finally {
      clearTimeout(zeit);
    }
    if (eigenerLauf !== lauf) return;

    /* Ergebnis zeigen */
    symbol.remove();
    status.textContent = '';
    const meldeFehler = meldung => {
      status.dataset.art = 'fehler';
      status.append(hinweisSymbol(), neu('span', null, meldung));
      ansage.textContent = meldung;
    };
    const { ende, abbruch } = ergebnis;
    if (abbruch === 'abgelehnt') {
      text.textContent = '';
      meldeFehler(T.abgelehnt);
    } else if (antwortText && ende) {
      // Die Unterschrift des Servers geht mit dem Paar zurück (sonst nimmt der Server den Verlauf nicht an)
      paare.push({ frage, antwort: antwortText, signatur: ende.signatur || '' });
      if (ende.gespraech) gespraech = ende.gespraech;
      ansage.textContent = T.fertig + ' ' + antwortText;
    } else if (antwortText) {
      meldeFehler(T.unterbrochen);
    } else if (httpStatus === 429 || abbruch === 'limit') {
      meldeFehler(T.limit);
    } else if (httpStatus === 400 && paare.length) {
      meldeFehler(T.zulang);
    } else if (!navigator.onLine) {
      meldeFehler(T.offline);
    } else {
      meldeFehler(T.technik);
    }
    // Ohne vollständige Antwort steht die Frage wieder im Feld, zum erneuten Senden
    if (!(antwortText && ende) && !feld.value.trim()) { feld.value = frage; wachse(); zaehle(); }

    const knopf = knopfZumGespraech(frage, ende && ende.kennung);
    if (knopf) antwort.append(knopf);
    neuZeile.hidden = false;

    beschaeftigt = false;
    lauf = null;
    formular.removeAttribute('aria-busy');
    if (fein.matches) feld.focus({ preventScroll: true });
  };

  formular.addEventListener('submit', e => {
    e.preventDefault();
    if (beschaeftigt) return;
    const frage = feld.value;
    if (!frage.trim()) { zeigeFehler(T.leer); feld.focus(); return; }
    feld.value = '';
    wachse();
    zaehle();
    /* Am Handy die Tastatur schließen, sonst verdeckt sie die Antwort */
    if (!fein.matches) feld.blur();
    stelle(frage);
  });

  kasten.querySelectorAll('.s-assistent-idee').forEach(b => b.addEventListener('click', () => stelle(b.textContent)));

  /* Neues Gespräch: Verlauf und Gedächtnis leeren */
  kasten.querySelector('[data-assistent-neu]').addEventListener('click', () => {
    if (lauf) lauf.abort();
    lauf = null;
    beschaeftigt = false;
    formular.removeAttribute('aria-busy');
    paare = [];
    gespraech = null;
    verlaufListe.replaceChildren();
    kasten.dataset.leer = 'ja';
    neuZeile.hidden = true;
    feldName.textContent = ersterName;
    ansage.textContent = '';
    versteckeFehler();
    feld.focus();
  });

  zaehle();
})();
