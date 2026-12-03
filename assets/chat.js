/* =====================================================================
   KI-Assistent als Chat-Fenster (assistent.html)

   Zeigt Fragen und Antworten als Verlauf, unten die Eingabeleiste. Jede
   Frage geht einzeln an api/frage.js, dieselbe Funktion wie bisher im
   FAQ-Bereich (dort nichts geändert):
     POST { frage, sprache, webseite }  →  Zeilen aus JSON: {text} · {ende} · {fehler}
   Die Antwort wird als reiner Text eingesetzt, nie als HTML. Der Assistent
   sieht immer nur die eine Frage, nicht den Verlauf.

   Kommt der Besucher vom Feld im FAQ-Bereich der Startseite, steht seine
   Frage im Sitzungsspeicher (Eintrag „wg-chat-frage", siehe assets/site.js)
   und wird hier sofort gestellt.
   ===================================================================== */
(() => {
  'use strict';

  const chat = document.querySelector('[data-chat]');
  if (!chat) return;
  const root = document.documentElement;
  const T = (de, en) => root.lang === 'en' ? en : de;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Menü (diese Seite lädt assets/site.js nicht) ---- */
  const burger = document.getElementById('burger');
  const menue = offen => {
    document.body.classList.toggle('menu-open', offen);
    burger.setAttribute('aria-expanded', offen);
    burger.setAttribute('aria-label', offen ? T('Menü schließen', 'Close menu') : T('Menü öffnen', 'Open menu'));
    chat.inert = offen;                               // das Fenster dahinter ist so lange nicht bedienbar
  };
  burger.addEventListener('click', () => menue(!document.body.classList.contains('menu-open')));
  document.querySelectorAll('#mobile-menu a').forEach(a => a.addEventListener('click', () => menue(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menue(false); burger.focus(); } });

  /* ---- Sichtbare Höhe: Die Eingabeleiste sitzt am Handy direkt über der Tastatur ---- */
  const lauf = chat.querySelector('[data-chat-scroll]');
  let unten = true;                                   // steht der Verlauf am Ende? Dann folgt er der Antwort
  const nachUnten = () => { lauf.scrollTop = lauf.scrollHeight; };
  lauf.addEventListener('scroll', () => { unten = lauf.scrollHeight - lauf.scrollTop - lauf.clientHeight < 90; }, { passive: true });
  const sicht = window.visualViewport;
  if (sicht) {
    const passe = () => {
      if (sicht.scale > 1.01) return;                 // hineingezoomt: Maße in Ruhe lassen
      root.style.setProperty('--vvh', sicht.height + 'px');
      if (sicht.offsetTop) scrollTo(0, 0);            // iPhone schiebt die Seite unter die Tastatur
      if (unten) nachUnten();
    };
    sicht.addEventListener('resize', passe);
    sicht.addEventListener('scroll', passe);
    passe();
  }

  /* =====================================================================
     Bildmarke und Lade-Symbol: Der blaue Punkt umkreist den Berg
     ===================================================================== */
  const BAHN_X = 19.5, BAHN_Y = 6;                    // Halbachsen der Bahn, in den 48 Einheiten der Marke
  const RUHE = 14 * Math.PI / 180;                    // Ruheplatz: unten rechts, wie der Punkt der Wortmarke
  const TEMPO = Math.PI * 2 / 1.25;                   // eine Runde in 1,25 Sekunden
  const BERG = '<svg class="gipfel__berg" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 36 18.1 17 23.4 24.2 29.9 12.3 40 36Z" fill="currentColor" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/><path d="M18.1 17 20.8 21 18.1 19.9 16.2 20.7ZM29.9 12.3 33.1 18.5 30.2 17.4 27.1 18Z" fill="#fff"/></svg>';
  const unterwegs = new Set();
  let bild = 0, zuvor = 0;

  const marke = el => {
    el = el || document.createElement('span');
    el.classList.add('gipfel');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = BERG + '<i class="gipfel__dot"></i>' + [.34, .2, .1].map(o => `<i class="gipfel__dot gipfel__dot--tail" style="--o:${o}"></i>`).join('');
    return { el, punkte: [...el.querySelectorAll('.gipfel__dot')], winkel: RUHE, schwung: 0, ziel: 0 };
  };
  // Punkt und Schweif auf die Bahn setzen: vorn (untere Hälfte) größer und vor dem Berg, hinten kleiner und dahinter
  const setze = m => m.punkte.forEach((p, k) => {
    const w = m.winkel - k * .36 * m.schwung, s = Math.sin(w);
    p.style.setProperty('--x', (Math.cos(w) * BAHN_X).toFixed(2));
    p.style.setProperty('--y', (s * BAHN_Y).toFixed(2));
    p.style.setProperty('--s', ((1 + .24 * s) * (1 - k * .17)).toFixed(3));
    p.style.zIndex = s >= 0 ? 2 : 0;
  });
  const schritt = jetzt => {
    const dt = Math.min((jetzt - (zuvor || jetzt)) / 1000, .05);
    zuvor = jetzt;
    unterwegs.forEach(m => {
      m.schwung = Math.min(1, m.schwung + dt / .35);                 // weich anlaufen
      m.winkel += dt * TEMPO * (.25 + .75 * m.schwung);
      if (m.ziel && m.winkel >= m.ziel) { m.winkel = RUHE; m.schwung = 0; m.ziel = 0; unterwegs.delete(m); }
      setze(m);
    });
    if (unterwegs.size) bild = requestAnimationFrame(schritt); else { bild = 0; zuvor = 0; }
  };
  const kreise = m => {
    m.ziel = 0;
    m.el.classList.add('is-busy');
    if (ruhig) return;                                // ohne Bewegung zeigt allein der Text, dass gewartet wird
    unterwegs.add(m);
    if (!bild) bild = requestAnimationFrame(schritt);
  };
  // Die laufende Runde noch zu Ende drehen, dann bleibt der Punkt an seinem Platz
  const ruhe = m => {
    m.el.classList.remove('is-busy');
    if (unterwegs.has(m)) m.ziel = RUHE + Math.PI * 2 * Math.max(1, Math.ceil((m.winkel - RUHE) / (Math.PI * 2)));
  };

  // Begrüßung: Die große Marke dreht beim Öffnen eine Runde
  const gross = marke(chat.querySelector('[data-gipfel]'));
  if (!ruhig) setTimeout(() => { kreise(gross); ruhe(gross); }, 500);

  /* =====================================================================
     Verlauf und Senden
     ===================================================================== */
  const TXT = {
    wartet: T('Wir formulieren Ihre Antwort …', 'We are preparing your answer …'),
    fehler: T('Das hat gerade nicht geklappt. Schreiben Sie uns gern direkt.', 'That did not work just now. Feel free to write to us directly.'),
    limit: T('Gerade sind zu viele Fragen eingegangen. Bitte versuchen Sie es in ein paar Minuten noch einmal oder schreiben Sie uns direkt.', 'Too many questions have come in right now. Please try again in a few minutes or write to us directly.'),
    abgelehnt: T('Diese Frage kann der Assistent nicht beantworten. Schreiben Sie uns gern direkt.', 'The assistant cannot answer this question. Feel free to write to us directly.'),
    unterbrochen: T('Die Verbindung wurde unterbrochen. Die Antwort ist möglicherweise unvollständig.', 'The connection was interrupted. The answer may be incomplete.'),
    gespraech: T('Erstgespräch anfragen', 'Request an initial consultation')
  };

  const liste = chat.querySelector('[data-chat-log]'), form = chat.querySelector('[data-chat-form]');
  const feld = form.querySelector('textarea'), senden = form.querySelector('[type="submit"]'), zaehler = chat.querySelector('[data-chat-count]');
  const neu = (art, klasse, text) => { const e = document.createElement(art); if (klasse) e.className = klasse; if (text != null) e.textContent = text; return e; };
  let beschaeftigt = false;

  /* Das Feld wächst mit dem Text; der Senden-Knopf ist nur mit Text und außerhalb einer laufenden Antwort aktiv */
  const wachse = () => { feld.style.height = 'auto'; feld.style.height = feld.scrollHeight + 'px'; };
  const pruefe = () => {
    senden.disabled = beschaeftigt || !feld.value.trim();
    const n = feld.value.length;
    zaehler.hidden = n < 400;
    zaehler.textContent = n + ' / ' + feld.maxLength;
  };
  feld.addEventListener('input', () => { wachse(); pruefe(); });
  addEventListener('resize', wachse);
  /* Eingabetaste sendet, Umschalt + Eingabe macht eine neue Zeile */
  feld.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : senden.click(); }
  });

  // Zustand einer Antwort: wartet → laeuft → fertig oder fehler
  const zeige = (a, zustand, meldung = '') => {
    a.zeile.dataset.state = zustand;
    a.status.setAttribute('role', zustand === 'fehler' ? 'alert' : 'status');   // Fehler werden sofort vorgelesen
    a.status.textContent = meldung;
    a.text.setAttribute('aria-busy', String(zustand === 'wartet' || zustand === 'laeuft'));   // vorgelesen wird erst die fertige Antwort
  };

  const stelle = async frage => {
    frage = frage.trim();
    if (!frage || beschaeftigt) return;
    beschaeftigt = true;
    pruefe();
    chat.dataset.leer = 'nein';
    if (feld.dataset.weiter) feld.placeholder = feld.dataset.weiter;      // ab jetzt: „Weitere Frage …", jede Frage steht für sich

    const eigene = neu('li', 'msg msg--user');
    eigene.append(neu('p', 'msg__bubble', frage));
    const a = { zeile: neu('li', 'msg msg--bot'), koerper: neu('div', 'msg__body'), status: neu('p', 'msg__status'), text: neu('div', 'msg__text'), marke: marke() };
    a.text.setAttribute('aria-live', 'polite'); a.text.setAttribute('aria-atomic', 'true');
    a.koerper.append(a.text, a.status);
    a.zeile.append(a.marke.el, a.koerper);
    liste.append(eigene, a.zeile);
    zeige(a, 'wartet', TXT.wartet);
    kreise(a.marke);
    unten = true; nachUnten();

    const abbruch = new AbortController();
    const zeit = setTimeout(() => abbruch.abort(), 40000);
    let text = '', schluss = '';
    try {
      const res = await fetch('/api/frage', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: abbruch.signal,
        body: JSON.stringify({ frage, sprache: T('de', 'en'), webseite: form.webseite.value })
      });
      if (!res.ok) {
        /* Der grobe Grund aus der Serverantwort hilft bei der Fehlersuche in der Konsole */
        const info = await res.json().catch(() => ({}));
        console.warn('KI-Assistent:', res.status, info.grund || info.fehler || '');
        if (res.status === 429) schluss = 'limit';
        throw new Error(res.status);
      }
      if (!res.body) throw new Error('kein Strom');
      const leser = res.body.getReader(), dekoder = new TextDecoder();
      let rest = '';
      for (;;) {
        const { done, value } = await leser.read();
        if (done) break;
        rest += dekoder.decode(value, { stream: true });
        const zeilen = rest.split('\n');
        rest = zeilen.pop();
        for (const zeile of zeilen) {
          if (!zeile.trim()) continue;
          const m = JSON.parse(zeile);
          if (typeof m.text === 'string') {
            text += m.text;
            a.text.textContent = text;
            if (a.zeile.dataset.state !== 'laeuft') { zeige(a, 'laeuft'); ruhe(a.marke); }
            if (unten) nachUnten();
          } else if (m.ende) schluss = 'ende';
          else if (m.fehler) schluss = m.fehler;
        }
      }
    } catch (err) { schluss = schluss || 'technik'; }
    finally { clearTimeout(zeit); }

    ruhe(a.marke);
    if (schluss === 'abgelehnt') { a.text.textContent = ''; zeige(a, 'fehler', TXT.abgelehnt); }
    else if (schluss === 'limit') zeige(a, 'fehler', TXT.limit);
    else if (text && schluss === 'ende') zeige(a, 'fertig');
    else if (text) zeige(a, 'fertig', TXT.unterbrochen);
    else zeige(a, 'fehler', TXT.fehler);

    /* Unter jeder Antwort führt ein Knopf zum Erstgespräch (die Antworten verweisen darauf).
       Die Frage wandert mit ins Kontaktformular: über sessionStorage, nicht über die Adresse. */
    const wege = neu('div', 'msg__actions');
    wege.innerHTML = '<a class="btn btn--secondary btn--chat" href="kontakt.html"><span class="btn__fill"></span><span class="btn__label"><span></span></span></a>';
    const marke2 = wege.querySelector('.btn__label span');
    marke2.textContent = TXT.gespraech; marke2.dataset.text = TXT.gespraech;
    wege.firstChild.addEventListener('click', () => { try { sessionStorage.setItem('wg-frage', frage); } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ } });
    a.koerper.append(wege);

    beschaeftigt = false;
    pruefe();
    if (unten) nachUnten();
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (beschaeftigt || !feld.value.trim()) { feld.focus(); return; }
    const frage = feld.value;
    feld.value = '';
    wachse();
    /* Auf dem Handy die Tastatur schließen, sonst verdeckt sie die Antwort */
    if (matchMedia('(pointer: coarse)').matches) feld.blur();
    stelle(frage);
  });
  chat.querySelectorAll('.chat__idea').forEach(b => b.addEventListener('click', () => stelle(b.textContent)));

  /* Das Formular ist im HTML zunächst hidden: Ohne JavaScript würde es die Frage sonst in die Adresse schreiben */
  form.hidden = false;
  chat.querySelector('[data-chat-ideas]').hidden = false;
  pruefe();
  if (matchMedia('(pointer: fine)').matches) feld.focus({ preventScroll: true });

  /* Frage aus dem FAQ-Bereich der Startseite übernehmen und gleich stellen */
  try {
    const mitgebracht = sessionStorage.getItem('wg-chat-frage');
    sessionStorage.removeItem('wg-chat-frage');
    if (mitgebracht) stelle(mitgebracht);
  } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ }
})();
