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

  /* ---- Bit: Pixelfigur im Raster 24 x 24, bewegt in ganzen Pixeln, ein Bild alle 90 ms ----
     Ruhe: schaut sich um, blinzelt, hebt mal einen Arm · Klick auf Leiste oder Figur: ein Sprung ·
     Tippen: tippelt mit · Warten: läuft auf der Leiste auf und ab · Antwort läuft ein: steht still */
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const puppe = el => {
    const teil = Object.fromEntries(['k', 'g', 'b1', 'b2', 'al', 'w'].map(n => [n, el.querySelector('.f-' + n)]));
    const augen = [...el.querySelectorAll('.f-a')], svg = el.firstElementChild;
    let x = 0, richtung = 1, folge = [], wunsch = '';
    const schieb = (e, dx, dy) => e.setAttribute('transform', `translate(${dx} ${dy})`);
    /* ein Bild: h Höhe, k Körper tiefer, bl Blick, l/r Arme hoch, b1/b2 Beine hoch, zu Augen geschlossen, dx Schritt */
    const bild = ({ h = 0, k = 0, bl = 0, l = 0, r = 0, b1 = 0, b2 = 0, zu = 0, dx = 0 } = {}) => {
      x += dx;
      svg.style.transform = `translate(${x / 24 * 100}%, ${-h / 24 * 100}%)`;
      schieb(teil.k, 0, k); schieb(teil.g, bl, 0); schieb(teil.al, 0, -l); schieb(teil.w, 0, -r);
      schieb(teil.b1, 0, -b1); schieb(teil.b2, 0, -b2);
      augen.forEach(a => { a.setAttribute('height', zu ? 1 : 2); a.setAttribute('y', zu ? 16 : 15); });
    };
    const mal = (n, b) => Array(n).fill(b);
    const sprung = () => [...mal(2, { k: 1 }), { h: 2, l: 2, r: 2 }, { h: 4, l: 4, r: 4 }, ...mal(2, { h: 5, l: 4, r: 4, b1: 1 }), { h: 4, l: 4, r: 4 }, { h: 2, l: 2, r: 2 }, ...mal(2, { k: 1 }), {}];
    const schritt = d => [{ b1: 1, dx: d, bl: d }, { k: -1, dx: d, bl: d }, { b2: 1, dx: d, bl: d }, { k: -1, dx: d, bl: d }];
    const ruhe = () => {
      const w = Math.random();
      if (w < .35) return [...mal(16, {}), ...mal(9, { bl: -1 }), ...mal(9, { bl: 1 })];
      if (w < .75) return [...mal(24, {}), ...mal(2, { zu: 1 })];
      return [...mal(14, {}), ...Array(3).fill([...mal(2, { r: 3 }), ...mal(2, { r: 1 })]).flat()];
    };
    const gang = () => {
      if (Math.random() < .12) return sprung();
      if (Math.random() < .12) return [...mal(5, { bl: -richtung }), ...mal(5, { bl: richtung }), ...mal(2, { zu: 1 })];
      const platz = Math.min(110, (el.parentElement.clientWidth - 2 * el.offsetLeft) / el.offsetWidth * 24 - 24);
      if (x + 4 * richtung > platz || x + 4 * richtung < 0) richtung = -richtung;
      return schritt(richtung);
    };
    return {
      wuensche: w => { wunsch = w; },
      still: () => { folge = []; wunsch = ''; bild(); },
      tick: wartet => {
        if (wunsch === 'sprung') { folge = sprung(); wunsch = ''; }
        else if (wunsch === 'tippen') { if (!folge.some(b => b.h)) folge = [{ b1: 1 }, { k: -1 }, { b2: 1 }, {}]; wunsch = ''; }
        if (!folge.length || (wartet && !folge.laeuft && !folge.some(b => b.h))) { folge = wartet ? gang() : ruhe(); folge.laeuft = wartet; }
        bild(folge.shift());
      }
    };
  };
  const gross = puppe(chat.querySelector('[data-bit]')), leiste = puppe(chat.querySelector('[data-bit-leiste]'));
  const vorn = () => chat.dataset.leer === 'nein' ? leiste : gross;
  const freue = w => { if (!ruhig.matches && chat.dataset.antwort !== 'laeuft') vorn().wuensche(w); };
  setInterval(() => { if (!document.hidden && !ruhig.matches && chat.dataset.antwort !== 'laeuft') vorn().tick(chat.dataset.antwort === 'wartet'); }, 90);
  setTimeout(() => freue('sprung'), 600);             // Begrüßung
  chat.querySelector('[data-bit]').addEventListener('click', () => freue('sprung'));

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
  feld.addEventListener('input', () => { wachse(); pruefe(); freue('tippen'); });
  feld.closest('.chat__field').addEventListener('pointerdown', () => freue('sprung'));     // Klick auf die Leiste: Bit springt
  addEventListener('resize', wachse);
  /* Eingabetaste sendet, Umschalt + Eingabe macht eine neue Zeile */
  feld.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : senden.click(); }
  });

  // Zustand einer Antwort: wartet → laeuft → fertig oder fehler
  const zeige = (a, zustand, meldung = '') => {
    a.zeile.dataset.state = zustand;
    chat.dataset.antwort = zustand;
    if (zustand === 'laeuft') leiste.still();            // die Antwort kommt: Bit bleibt stehen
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
    const a = { zeile: neu('li', 'msg msg--bot'), status: neu('p', 'msg__status'), text: neu('div', 'msg__text') };
    a.text.setAttribute('aria-live', 'polite'); a.text.setAttribute('aria-atomic', 'true');
    a.zeile.append(a.text, a.status);
    liste.append(eigene, a.zeile);
    zeige(a, 'wartet', TXT.wartet);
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
            if (a.zeile.dataset.state !== 'laeuft') zeige(a, 'laeuft');
            if (unten) nachUnten();
          } else if (m.ende) schluss = 'ende';
          else if (m.fehler) schluss = m.fehler;
        }
      }
    } catch (err) { schluss = schluss || 'technik'; }
    finally { clearTimeout(zeit); }

    if (schluss === 'abgelehnt') { a.text.textContent = ''; zeige(a, 'fehler', TXT.abgelehnt); }
    else if (schluss === 'limit') zeige(a, 'fehler', TXT.limit);
    else if (text && schluss === 'ende') zeige(a, 'fertig');
    else if (text) zeige(a, 'fertig', TXT.unterbrochen);
    else zeige(a, 'fehler', TXT.fehler);

    /* Unter jeder Antwort führt ein Knopf zum Erstgespräch (die Antworten verweisen darauf).
       Die Frage wandert mit ins Kontaktformular: über sessionStorage, nicht über die Adresse. */
    const wege = neu('div', 'msg__actions');
    wege.innerHTML = '<a class="btn btn--secondary btn--chat" href="kontakt.html"><span class="btn__fill"></span><span class="btn__label"><span></span></span></a>';
    const beschriftung = wege.querySelector('.btn__label span');
    beschriftung.textContent = TXT.gespraech; beschriftung.dataset.text = TXT.gespraech;
    wege.firstChild.addEventListener('click', () => { try { sessionStorage.setItem('wg-frage', frage); } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ } });
    a.zeile.append(wege);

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
