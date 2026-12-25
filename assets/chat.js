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

  /* ---- Bit: hüpft beim Fragen, beim Tippen und solange die Antwort entsteht (Aussehen in assets/chat.css) ---- */
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
  const gross = chat.querySelector('[data-bit]'), leiste = chat.querySelector('[data-bit-leiste]');
  const rem = () => parseFloat(getComputedStyle(root).fontSize);
  /* ein Hüpfer um dx Pixel. Der Bildstreifen dreht Bit in die Richtung; vorwärts geht es nur, solange er in der Luft ist */
  const huepfe = async (bit, dx) => {
    const von = bit._x || 0, zu = bit._x = von + dx, ab = dx < 0 ? 16 : 0, dauer = 620;
    const streifen = n => `translateY(${-n / 35 * 100}%)`, ort = x => `translateX(${x}px)`;
    const weg = bit.animate([{ transform: ort(von) }, { transform: ort(von), offset: .2 }, { transform: ort(zu), offset: .72 }, { transform: ort(zu) }], { duration: dauer, fill: 'forwards' });
    bit.firstElementChild.animate([{ transform: streifen(ab) }, { transform: streifen(ab + 16) }], { duration: dauer, easing: 'steps(16)' });
    await weg.finished.catch(() => {});
    bit.style.transform = ort(zu);
    weg.cancel();
  };
  /* Hüpfer an zufällige Stellen zwischen links und rechts, solange weiter() es will */
  const tolle = async (bit, links, rechts, weiter) => {
    if (bit._tollt || ruhig.matches || !bit.animate) return;
    bit._tollt = true;
    let richtung = Math.random() < .5 ? -1 : 1;
    while (bit.isConnected && weiter()) {
      const x = bit._x || 0, schritt = (2.4 + Math.random() * 2.6) * rem();
      if (x + richtung * schritt > rechts || x + richtung * schritt < links || Math.random() < .15) richtung = -richtung;
      const nach = Math.min(rechts, Math.max(links, x + richtung * schritt));
      await huepfe(bit, nach - x || .01 * richtung);
    }
    bit._tollt = false;
  };
  const symbol = () => {
    const b = leiste.cloneNode(true);
    b.className = 'bit';
    b.removeAttribute('data-bit-leiste'); b.removeAttribute('style');
    return b;
  };
  /* n Hüpfer für den Bit, der gerade zu sehen ist: groß über der Begrüßung oder klein auf der Leiste */
  const freue = n => {
    if (chat.dataset.laeuft === 'ja') return;
    const auf = chat.dataset.leer === 'nein';
    const bit = auf ? leiste : gross, platz = auf ? leiste.parentElement.clientWidth - 14 * rem() : 9 * rem();
    tolle(bit, auf ? 0 : -platz, platz, () => n-- > 0 && chat.dataset.laeuft !== 'ja');
  };
  setTimeout(() => freue(2), 500);                    // Begrüßung
  gross.addEventListener('click', () => freue(3));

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
  feld.addEventListener('input', () => { wachse(); pruefe(); freue(1); });
  feld.closest('.chat__field').addEventListener('pointerdown', () => freue(4));     // Klick auf die Leiste: Bit hüpft herum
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
    chat.dataset.laeuft = 'ja';
    if (feld.dataset.weiter) feld.placeholder = feld.dataset.weiter;      // ab jetzt: „Weitere Frage …", jede Frage steht für sich

    const eigene = neu('li', 'msg msg--user');
    eigene.append(neu('p', 'msg__bubble', frage));
    const a = { zeile: neu('li', 'msg msg--bot'), status: neu('p', 'msg__status'), text: neu('div', 'msg__text'), symbol: symbol() };
    a.text.setAttribute('aria-live', 'polite'); a.text.setAttribute('aria-atomic', 'true');
    a.zeile.append(a.text, a.status, a.symbol);          // Bit hüpft unter dem Text, bis die Antwort vollständig ist
    liste.append(eigene, a.zeile);
    tolle(a.symbol, 0, Math.min(26 * rem(), liste.clientWidth - 8 * rem()), () => true);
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

    a.symbol.remove();                                   // an seine Stelle tritt gleich der Knopf zum Erstgespräch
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
    chat.dataset.laeuft = 'nein';
    freue(2);                                            // zurück auf der Leiste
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
