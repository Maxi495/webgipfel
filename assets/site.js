/* Sprache: deutsche Seiten liegen im Hauptordner, englische unter /en/ (lang="en") */
const T = (de, en) => document.documentElement.lang === 'en' ? en : de;
/* ---- Header: Glas ab Scroll, ausblenden runter / einblenden hoch ---- */
const header = document.getElementById('header');
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY;
  header.classList.toggle('is-glass', y > 40);
  header.classList.toggle('is-hidden', y > lastY && y > 300 && !document.body.classList.contains('menu-open'));
  lastY = y;
}, { passive: true });

/* ---- Mobiles Menü ---- */
const burger = document.getElementById('burger');
const inhalt = document.querySelector('main');
const toggleMenu = open => {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? T('Menü schließen', 'Close menu') : T('Menü öffnen', 'Open menu'));
  if (inhalt) inhalt.inert = open;   // die Seite hinter dem offenen Menü ist so lange nicht bedienbar
};
burger.addEventListener('click', () => toggleMenu(!document.body.classList.contains('menu-open')));
document.querySelectorAll('#mobile-menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
/* Escape schließt das Menü und gibt den Fokus an den Knopf zurück (wie in assets/chat.js) */
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { toggleMenu(false); burger.focus(); } });

/* ---- Kundenbereich „Ihr Projekt": Anmeldung ----
   Gilt für das Formular auf ihr-projekt.html (en/ihr-projekt.html) und für das
   Kunden-Login-Fenster, das der Footer jeder Seite öffnet. Geprüft wird auf dem Server
   (api/anmelden.js, Zugänge in Supabase); stimmt die Anmeldung, leitet der Browser zur
   Vorschau des Projekts weiter. Es wird kein Cookie gesetzt. Ohne JavaScript schickt das
   Formular auf ihr-projekt.html die Daten direkt an api/anmelden.js. */
const login = document.getElementById('login');
if (login) {
  document.querySelectorAll('[data-open-login]').forEach(b => b.addEventListener('click', () => {
    toggleMenu(false);
    login.querySelector('.login__msg').textContent = '';
    login.showModal();
    document.getElementById('login-user').focus();
  }));
  document.querySelectorAll('[data-close-login]').forEach(b => b.addEventListener('click', () => login.close()));
  login.addEventListener('click', e => { if (e.target === login) login.close(); });
}
const ANMELDUNG = {
  eingabe: T('Bitte Benutzername und Passwort eingeben.', 'Please enter your username and password.'),
  prueft: T('Einen Moment, wir prüfen Ihre Zugangsdaten …', 'One moment, we are checking your details …'),
  weiter: T('Angemeldet. Sie werden zu Ihrem Projekt weitergeleitet …', 'Signed in. Taking you to your project …'),
  zugang: T('Benutzername oder Passwort stimmen nicht.', 'The username or password is incorrect.'),
  gesperrt: T('Zu viele Fehlversuche. Bitte versuchen Sie es in 15 Minuten noch einmal.', 'Too many failed attempts. Please try again in 15 minutes.'),
  inaktiv: T('Ihr Zugang ist nicht mehr aktiv. Schreiben Sie uns gern, wenn Sie ihn wieder brauchen.', 'Your access is no longer active. Feel free to write to us if you need it again.'),
  'kein-ziel': T('Ihr Zugang ist eingerichtet, die Vorschau Ihres Projekts ist aber noch nicht freigeschaltet. Wir melden uns, sobald es etwas zu sehen gibt.', 'Your access is set up, but the preview of your project is not available yet. We will let you know as soon as there is something to see.'),
  limit: T('Zu viele Anmeldeversuche. Bitte warten Sie ein paar Minuten.', 'Too many sign-in attempts. Please wait a few minutes.'),
  technik: T('Die Anmeldung ist gerade nicht möglich. Bitte versuchen Sie es später noch einmal oder schreiben Sie uns.', 'Signing in is not possible right now. Please try again later or write to us.')
};
document.querySelectorAll('#login-form, form[data-login]').forEach(form => {
  const msg = form.querySelector('.login__msg'), knopf = form.querySelector('[type="submit"]');
  const zeige = (text, art = 'fehler') => { msg.textContent = text; msg.dataset.art = art; };
  const frei = () => { delete form.dataset.busy; knopf.disabled = false; };
  /* Zurück aus der Vorschau (Seite aus dem Zwischenspeicher des Browsers): wieder bereit */
  addEventListener('pageshow', e => { if (e.persisted) { frei(); zeige('', 'info'); } });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.dataset.busy) return;
    const benutzer = form.username.value.trim(), passwort = form.password.value;
    if (!benutzer || !passwort) { zeige(ANMELDUNG.eingabe); (benutzer ? form.password : form.username).focus(); return; }
    form.dataset.busy = '1';
    knopf.disabled = true;
    zeige(ANMELDUNG.prueft, 'info');
    let antwort;
    try {
      const res = await fetch('/api/anmelden', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ username: benutzer, password: passwort, webseite: form.webseite ? form.webseite.value : '' })
      });
      antwort = await res.json().catch(() => ({ fehler: 'technik' }));
      /* Der grobe Grund hilft bei der Fehlersuche in der Konsole, er nennt nie einen Wert */
      if (antwort.grund) console.warn('Kundenbereich:', res.status, antwort.grund);
    } catch (err) { antwort = { fehler: 'technik' }; }
    if (antwort.ok && /^https:\/\//i.test(antwort.ziel || '')) {
      zeige(ANMELDUNG.weiter, 'info');
      location.assign(antwort.ziel);
      return;   // bleibt gesperrt, bis die Vorschau lädt
    }
    frei();
    /* Kein Fehler im eigentlichen Sinn: Zugang stimmt, ist aber (noch) nicht freigeschaltet */
    zeige(ANMELDUNG[antwort.fehler] || ANMELDUNG.technik, antwort.fehler === 'kein-ziel' || antwort.fehler === 'inaktiv' ? 'hinweis' : 'fehler');
    if (antwort.fehler === 'zugang') { form.password.value = ''; form.password.focus(); }
  });
});

/* ---- FAQ (nach cuberto) ----
   <details> bleibt zugänglich; das Auf- und Zuklappen wird weich animiert:
   beim Öffnen erst open setzen, dann die Klasse; beim Schließen erst die Klasse
   entfernen und open nach der Animation zurücknehmen. */
document.querySelectorAll('.faq__item').forEach(d => {
  const summary = d.querySelector('summary');
  let timer;
  summary.addEventListener('click', e => {
    e.preventDefault();
    clearTimeout(timer);
    if (!d.classList.contains('is-open')) {
      d.open = true;
      void d.offsetHeight;                                  // Layout mit geschlossenem Zustand erzwingen
      d.classList.add('is-open');
    } else {
      d.classList.remove('is-open');
      timer = setTimeout(() => { d.open = false; }, 650);
    }
  });
});

/* Linien und Fragen erscheinen nacheinander, wenn das FAQ ins Bild kommt */
const faqList = document.querySelector('.faq__items');
if (faqList) {
  const parts = [...faqList.children];
  parts.forEach((el, i) => { el.style.transitionDelay = (i * 70) + 'ms'; });
  const fio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { parts.forEach(el => el.classList.add('in')); fio.disconnect(); }
  }), { threshold: .15 });
  fio.observe(faqList);
}

/* ---- KI-Assistent im FAQ-Bereich ----
   Auf der deutschen Startseite führt das Feld ins Chat-Fenster (assistent.html, assets/chat.js).
   Ohne data-ask-chat (englische Fassung) antwortet der Assistent direkt unter dem Feld:
   Schickt die eigene Frage an api/frage.js. Die Antwort kommt als Strom aus
   JSON-Zeilen ({text}, {ende}, {fehler}) und wird als reiner Text eingesetzt,
   nie als HTML. Zustand am Block: leer → wartet → laeuft → fertig oder fehler. */
const ask = document.querySelector('[data-ask]');
if (ask) {
  ask.hidden = false;   // im HTML zunächst hidden, damit das Feld ohne JavaScript nicht ins Leere führt
  const form = ask.querySelector('.ask__form'), feld = ask.querySelector('.ask__input'), send = ask.querySelector('.ask__send');
  const out = ask.querySelector('.ask__out'), status = ask.querySelector('.ask__status');
  const antwort = ask.querySelector('.ask__answer'), aktionen = ask.querySelector('.ask__actions');

  /* Beispielfragen: Solange das Feld leer ist und niemand hineingeklickt hat, tippt sich
     darin eine Frage nach der anderen, bleibt kurz stehen und wird wieder gelöscht. Die
     Fragen stehen im HTML an .ask__demo; wann sie zu sehen sind, regelt assets/site.css.
     Reiner Schmuck: Vorleseprogramme überspringen ihn, und wer weniger Bewegung
     eingestellt hat, sieht stattdessen den festen Platzhalter. Getippt wird nur, solange
     die Kachel im Bild ist. */
  const demo = ask.querySelector('.ask__demo');
  const fragen = demo ? (demo.dataset.askBeispiele || '').split('|').map(f => f.trim()).filter(Boolean) : [];
  const demoAn = fragen.length > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let imBild = false, demoLaeuft = false, demoZeit = 0, demoNr = 0, demoStand = 0, demoVor = true;
  if (demoAn) ask.classList.add('ask--demo');
  const demoSchritt = () => {
    const frage = fragen[demoNr];
    let pause;
    if (demoVor) {
      demoStand++;
      if (demoStand < frage.length) pause = 34 + Math.random() * 56;   // unregelmäßig wie von Hand
      else { demoVor = false; pause = 2200; }                           // die fertige Frage bleibt kurz stehen
    } else {
      demoStand--;
      if (demoStand > 0) pause = 20;
      else { demoVor = true; demoNr = (demoNr + 1) % fragen.length; pause = 600; }
    }
    demo.textContent = frage.slice(0, demoStand);
    demo.classList.toggle('ask__demo--tippt', pause < 200);   // die Schreibmarke blinkt nur in den Pausen
    demoZeit = setTimeout(demoSchritt, pause);
  };
  /* Startet oder stoppt das Tippen, je nachdem, ob gerade alle Bedingungen erfüllt sind.
     Der Fokus wird wie im Stylesheet über :focus geprüft, damit beide dasselbe meinen. */
  const demoPruefen = (verzug = 700) => {
    const soll = demoAn && imBild && ask.dataset.state === 'leer' && !feld.value && !feld.matches(':focus');
    if (soll === demoLaeuft) return;
    demoLaeuft = soll;
    clearTimeout(demoZeit);
    if (soll) { demoZeit = setTimeout(demoSchritt, verzug); return; }
    /* Unterbrochen: beim nächsten Mal beginnt die nächste Frage von vorn */
    if (demoStand) demoNr = (demoNr + 1) % fragen.length;
    demoStand = 0; demoVor = true;
    demo.textContent = '';
    demo.classList.remove('ask__demo--tippt');
  };
  ['focus', 'blur', 'input'].forEach(ereignis => feld.addEventListener(ereignis, () => demoPruefen()));

  /* Kommt die Kachel ins Bild, baut sie sich gestaffelt auf, und der blaue Schein wischt
     einmal über die Umrandung des Feldes (beides in assets/site.css). Erst bei rund einem
     Drittel Sichtbarkeit, damit man den Aufbau auch sieht. Die Klasse für den Schein fällt
     danach wieder weg, sonst liefe er nach jedem Warten noch einmal. Die erste
     Beispielfrage beginnt, wenn der Schein durch ist; verlässt die Kachel das Bild, ruht
     das Tippen. */
  new IntersectionObserver(es => es.forEach(e => {
    const neu = e.isIntersecting && !ask.classList.contains('in');
    if (neu) ask.classList.add('in', 'ask--wisch');
    imBild = e.isIntersecting;
    demoPruefen(neu ? 2300 : 700);
  }), { threshold: .3 }).observe(ask);
  ask.addEventListener('animationend', e => { if (e.animationName === 'ask-wisch') ask.classList.remove('ask--wisch'); });

  const TXT = {
    wartet: T('Wir formulieren Ihre Antwort …', 'We are preparing your answer …'),
    fehler: T('Das hat gerade nicht geklappt. Schreiben Sie uns gern direkt.', 'That did not work just now. Feel free to write to us directly.'),
    limit: T('Gerade sind zu viele Fragen eingegangen. Bitte versuchen Sie es in ein paar Minuten noch einmal oder schreiben Sie uns direkt.', 'Too many questions have come in right now. Please try again in a few minutes or write to us directly.'),
    abgelehnt: T('Diese Frage kann der Assistent nicht beantworten. Schreiben Sie uns gern direkt.', 'The assistant cannot answer this question. Feel free to write to us directly.'),
    unterbrochen: T('Die Verbindung wurde unterbrochen. Die Antwort ist möglicherweise unvollständig.', 'The connection was interrupted. The answer may be incomplete.')
  };

  /* Das Feld wächst mit dem Text, statt zu scrollen */
  const wachse = () => { feld.style.height = 'auto'; feld.style.height = feld.scrollHeight + 'px'; };
  feld.addEventListener('input', wachse);
  /* Wer die Frage ganz löscht, bekommt wieder das leere Feld ohne die alte Antwort */
  feld.addEventListener('input', () => {
    if (feld.value === '' && (ask.dataset.state === 'fertig' || ask.dataset.state === 'fehler')) { antwort.textContent = ''; zeige('leer'); }
  });
  addEventListener('resize', wachse);
  /* Eingabetaste sendet, Umschalt + Eingabe macht eine neue Zeile */
  feld.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : send.click(); }
  });

  const zeige = (zustand, meldung = '') => {
    const beschaeftigt = zustand === 'wartet' || zustand === 'laeuft';
    ask.dataset.state = zustand;
    /* Gesperrt ist das Feld nur, solange eine Antwort läuft. Danach lässt sich die Frage
       ändern, löschen und erneut senden, auch nach einem Fehler. */
    feld.readOnly = beschaeftigt;
    send.disabled = beschaeftigt;
    out.hidden = zustand === 'leer';
    aktionen.hidden = beschaeftigt || zustand === 'leer';
    /* Fehler werden sofort vorgelesen, alles andere erst in einer Pause */
    status.setAttribute('role', zustand === 'fehler' ? 'alert' : 'status');
    status.textContent = meldung;
    /* Vorleseprogramme lesen die Antwort erst vor, wenn sie vollständig ist */
    antwort.setAttribute('aria-busy', String(beschaeftigt));
    demoPruefen();
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const frage = feld.value.trim();
    if (!frage) { feld.focus(); return; }
    if (ask.dataset.state === 'wartet' || ask.dataset.state === 'laeuft') return;
    /* Seiten mit Chat-Fenster (data-ask-chat="assistent.html"): Das Feld ist dort nur der Einstieg.
       Die Frage wandert über den Sitzungsspeicher, nicht über die Adresse, ins Chat-Fenster und
       wird dort gestellt (assets/chat.js). Das unsichtbare Feld für Bots bleibt dabei die Sperre. */
    if (ask.dataset.askChat) {
      if (form.webseite.value.trim()) return;
      try { sessionStorage.setItem('wg-chat-frage', frage); } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ }
      location.href = ask.dataset.askChat;
      return;
    }
    antwort.textContent = '';
    zeige('wartet', TXT.wartet);
    /* Auf dem Handy die Tastatur schließen, sonst verdeckt sie die Antwort.
       Dann den Antwortbereich ins Bild holen, falls er unter dem Rand liegt. */
    if (matchMedia('(pointer: coarse)').matches) feld.blur();
    out.scrollIntoView({ block: 'nearest' });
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
        if (res.status === 429) { zeige('fehler', TXT.limit); return; }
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
            antwort.textContent = text;
            if (ask.dataset.state !== 'laeuft') zeige('laeuft');
          } else if (m.ende) schluss = 'ende';
          else if (m.fehler) schluss = m.fehler;
        }
      }
    } catch (err) { schluss = schluss || 'technik'; }
    finally { clearTimeout(zeit); }

    if (schluss === 'abgelehnt') { antwort.textContent = ''; zeige('fehler', TXT.abgelehnt); }
    else if (text && schluss === 'ende') zeige('fertig');
    else if (text) zeige('fertig', TXT.unterbrochen);
    else zeige('fehler', TXT.fehler);
  });

  ask.querySelector('.ask__again').addEventListener('click', () => {
    antwort.textContent = '';
    feld.value = '';
    zeige('leer');
    wachse();
    feld.focus();
  });

  /* Die Frage wandert mit ins Kontaktformular: über sessionStorage, nicht über die Adresse */
  ask.querySelector('[data-ask-kontakt]').addEventListener('click', () => {
    try { sessionStorage.setItem('wg-frage', feld.value.trim()); } catch (e) { /* Speicher gesperrt: dann ohne Übernahme */ }
  });
}

/* Saiten-Linien: biegen sich unter der Maus und federn elastisch zurück */
document.querySelectorAll('.faq__divider').forEach(div => {
  const svg = div.querySelector('svg'), path = svg.querySelector('path');
  let w = 1000, cx = 500, off = 0, vel = 0, target = 0, hovering = false, raf = 0;
  const draw = () => path.setAttribute('d', `M0,100 Q${cx.toFixed(1)},${(100 + off).toFixed(1)} ${w},100`);
  const resize = () => { w = svg.clientWidth || 1000; if (!hovering) cx = w / 2; draw(); };
  const spring = () => {
    vel += (target - off) * .14; vel *= .78; off += vel;
    draw();
    if (hovering || Math.abs(vel) > .05 || Math.abs(target - off) > .05) raf = requestAnimationFrame(spring);
    else { off = target; draw(); raf = 0; }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(spring); };
  if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    div.addEventListener('pointermove', e => {
      const r = div.getBoundingClientRect();
      hovering = true; cx = e.clientX - r.left; target = (e.clientY - r.top) * 2.4; kick();
    });
    div.addEventListener('pointerleave', () => { hovering = false; target = 0; kick(); });
  }
  addEventListener('resize', resize);
  resize();
});

/* ---- Schreibmaschine per Scroll: Das Zitat steht fest (Scroll-Pin), und der
   Scrollfortschritt durch den Pin-Bereich bestimmt, wie viele Zeichen sichtbar
   sind. Bei 85 % ist es fertig, der Rest der Strecke hält es kurz stehen.
   Rückwärts scrollen nimmt die Zeichen wieder weg. ---- */
document.querySelectorAll('[data-typewriter]').forEach(el => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pin = el.closest('[data-pin]');
  el.setAttribute('aria-label', el.textContent.trim());
  const chars = [];
  const split = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      for (const c of n.textContent) {
        const span = document.createElement('span');
        span.className = 'ch';
        span.setAttribute('aria-hidden', 'true');
        span.textContent = c;
        frag.appendChild(span);
        chars.push(span);
      }
      n.replaceWith(frag);
    } else if (n.nodeType === 1) split(n);
  });
  split(el);
  let shown = 0;
  const render = n => {
    if (n === shown) return;
    if (n > shown) for (let i = shown; i < n; i++) chars[i].classList.add('on');
    else for (let i = n; i < shown; i++) chars[i].classList.remove('on');
    if (shown > 0) chars[shown - 1].classList.remove('cur');
    if (n > 0) chars[n - 1].classList.add('cur');
    shown = n;
    const done = n === chars.length;
    el.classList.toggle('is-done', done);
    if (pin) pin.classList.toggle('is-done', done);
  };
  if (!pin) { render(chars.length); return; }
  const update = () => {
    const dist = pin.offsetHeight - innerHeight;
    const p = Math.min(Math.max(-pin.getBoundingClientRect().top / (dist * .85), 0), 1);
    render(Math.round(p * chars.length));
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
});

/* ---- Reveal beim Scrollen ---- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .15 });
/* Text in Wörter zerlegen; Inline-Elemente (em, Zeilen-Spans) bleiben erhalten */
document.querySelectorAll('[data-split]').forEach(el => {
  el.style.setProperty('--d', (+el.dataset.splitDelay || 0) + 'ms');
  if (el.dataset.splitStep) el.style.setProperty('--s', el.dataset.splitStep + 'ms');
  let i = 0;
  const walk = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 1) return walk(n);
    if (n.nodeType !== 3) return;
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
      const w = document.createElement('span'); w.className = 'w';
      const inner = document.createElement('span'); inner.className = 'w__i'; inner.textContent = part;
      inner.style.setProperty('--i', i++);
      w.appendChild(inner); frag.appendChild(w);
    });
    n.replaceWith(frag);
  });
  walk(el);
});
document.querySelectorAll('.reveal, .fade-up, [data-split]').forEach(el => io.observe(el));

/* ---- Cursor ---- */
const cur = document.getElementById('cursor');
if (matchMedia('(pointer: fine)').matches) {
  let x = innerWidth/2, y = innerHeight/2, cx = x, cy = y;
  addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
  addEventListener('mousedown', () => cur.classList.add('-active'));
  addEventListener('mouseup', () => cur.classList.remove('-active'));
  (function loop(){ cx += (x-cx)*.18; cy += (y-cy)*.18; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); })();
  const set = s => { cur.classList.remove('-pointer','-opaque','-hidden','-ansehen'); if (s) cur.classList.add('-'+s); };
  document.addEventListener('mouseover', e => {
    const t = e.target.closest('[data-cursor], a, button, label');
    set(t ? (t.dataset.cursor || 'pointer') : null);
  });
}

/* ---- Parallax: Elemente mit data-parallax="0.1" laufen beim Scrollen langsamer/schneller ---- */
const parallax = [...document.querySelectorAll('[data-parallax]')];
if (parallax.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const tick = () => {
    const vh = innerHeight;
    parallax.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const progress = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${progress * parseFloat(el.dataset.parallax) * -100}%, 0)` + (el.dataset.parallaxScale ? ` scale(${el.dataset.parallaxScale})` : '');
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---- Scroll-Sequenz für Leistungen und Kennzahlen ----
   Runter: Karte wird aktiv (.is-open), sobald ihre Oberkante über 65 % der
   Bildschirmhöhe steigt. Hoch: wieder inaktiv, sobald sie unter 45 % fällt –
   solange sie noch gut sichtbar ist. Je Richtung wird nur geöffnet bzw. nur
   geschlossen, deshalb flackert nichts. Beides läuft nacheinander im selben
   Takt (450 ms): öffnen von oben/links, schließen von unten/rechts. */
const scrollSequence = (items, onOpen) => {
  if (!items.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { items.forEach(el => el.classList.add('is-open')); return; }
  const want = items.map(() => false);
  let busy = false, lastY = scrollY;
  const step = () => {
    if (busy) return;
    for (let i = items.length - 1; i >= 0; i--) {
      if (!want[i] && items[i].classList.contains('is-open')) {
        items[i].classList.remove('is-open');
        busy = true; setTimeout(() => { busy = false; step(); }, 450); return;
      }
    }
    for (let i = 0; i < items.length; i++) {
      if (want[i] && !items[i].classList.contains('is-open')) {
        items[i].classList.add('is-open');
        if (onOpen) onOpen(items[i]);
        busy = true; setTimeout(() => { busy = false; step(); }, 450); return;
      }
    }
  };
  const update = () => {
    const vh = innerHeight, y = scrollY, down = y >= lastY;
    lastY = y;
    items.forEach((el, i) => {
      const top = el.getBoundingClientRect().top;
      if (down && top < vh * .65) want[i] = true;
      if (!down && top > vh * .45) want[i] = false;
    });
    for (let i = 1; i < want.length; i++) if (!want[i - 1]) want[i] = false;
    step();
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
};

/* Zahlen zählen beim Aktivieren von 0 hoch; ein Projekt-Raster füllt sich mit */
const countUp = card => card.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count, t0 = performance.now(), dur = 1400;
  const cells = [...card.querySelectorAll('.stat__grid i')];
  const tick = now => {
    const p = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 4), v = Math.round(target * eased);
    el.textContent = v;
    cells.forEach((c, i) => c.classList.toggle('on', i < v));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
});

scrollSequence([...document.querySelectorAll('.svc__item')]);
/* ---- Kennzahlen: Scroll-Pin, Kacheln fliegen nacheinander ein ----
   Die Scrollstrecke durch den Pin wird in drei Abschnitte geteilt; im eigenen
   Abschnitt fliegt eine Kachel von unten (leicht gedreht) an ihren Platz. Ist sie
   gelandet, wird sie aktiv (Blau, Icon, Zahl zählt hoch). Bei 85 % sind alle drin,
   danach geht es weiter. Rückwärts fliegen sie wieder hinaus. */
const cardPin = document.querySelector('[data-pin-cards]');
if (cardPin) {
  const slots = [...cardPin.querySelectorAll('.stat-slot')];
  const cards = slots.map(s => s.querySelector('.stat'));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) cards.forEach(c => c.classList.add('is-open'));
  else {
    const update = () => {
      // Start schon, wenn der Bereich zu 10 % von unten im Bild ist – so gibt es
      // beim Übergang vom Zitat keinen leeren Bildschirm.
      const vh = innerHeight, lead = vh * .9, dist = cardPin.offsetHeight - vh;
      const p = Math.min(Math.max((lead - cardPin.getBoundingClientRect().top) / ((dist + lead) * .85), 0), 1);
      slots.forEach((slot, i) => {
        const t = Math.min(Math.max(p * slots.length - i, 0), 1);
        const e = 1 - Math.pow(1 - t, 3);
        // steigt aus der Tiefe: nach hinten gekippt, klein, Maske öffnet von unten nach oben
        slot.style.opacity = Math.min(t * 2.5, 1);
        slot.style.transform = `translate3d(0, ${(1 - e) * 42}vh, 0) rotateX(${(1 - e) * 38}deg) scale(${.86 + e * .14})`;
        slot.style.clipPath = `inset(${((1 - e) * 40).toFixed(1)}% 0 0 0 round 1.2rem)`;
        const card = cards[i];
        if (t >= 1 && !card.classList.contains('is-open')) { card.classList.add('is-open'); countUp(card); }
        if (t < 1 && card.classList.contains('is-open')) { card.classList.remove('is-open'); card.querySelectorAll('.stat__grid i').forEach(c => c.classList.remove('on')); }
      });
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }
}

/* ---- Ablauf: Seilbahn im Scroll-Pin ----
   Die Scrollstrecke ist in 4 Halte- und 3 Fahrtabschnitte geteilt:
   halten (Karte 1) – fahren – halten (Karte 2) – fahren – halten (3) – fahren – Gipfel (4).
   Die Gondel läuft auf dem Seil (gerade Abschnitte zwischen den Stationen),
   Karten poppen beim Halten auf und verschwinden beim Weiterfahren. */
const gp = document.querySelector('[data-gondola]');
if (gp) {
  const svg = gp.querySelector('.gp-svg'), stage = gp.querySelector('.gp__stage'), view = gp.querySelector('.gp__view');
  const gondola = svg.querySelector('#gp-gondola');
  const S = [[170, 752], [620, 592], [1040, 412], [1420, 202]];
  const segLen = S.slice(1).map((p, i) => Math.hypot(p[0] - S[i][0], p[1] - S[i][1]));
  const stops = [0]; segLen.forEach(l => stops.push(stops[stops.length - 1] + l));
  const cards = [...gp.querySelectorAll('.gp-card')], labels = [...svg.querySelectorAll('.gp-label')], rail = [...gp.querySelectorAll('.gp__rail li')];
  const D = .12, T = (1 - 4 * D) / 3;                      // Halten / Fahren (Anteil der Strecke)
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const pointAt = d => {                                    // Punkt auf dem Seil nach Strecke d
    let i = 0; while (i < segLen.length - 1 && d > stops[i + 1]) i++;
    const f = Math.min(Math.max((d - stops[i]) / segLen[i], 0), 1);
    return [S[i][0] + (S[i + 1][0] - S[i][0]) * f, S[i][1] + (S[i + 1][1] - S[i][1]) * f];
  };
  const toStage = (x, y) => {                               // SVG-Koordinate -> Pixel in der Bühne
    const w = stage.clientWidth, h = stage.clientHeight, k = Math.max(w / 1600, h / 900);
    return [(w - 1600 * k) / 2 + x * k, h - (900 - y) * k];
  };
  let current = -1;
  const update = () => {
    // Bühne: mindestens 16:9 breit, Kamera folgt der Gondel
    const vw = view.clientWidth, vh = view.clientHeight, sw = Math.max(vw, vh * 16 / 9);
    stage.style.width = sw + 'px';
    const dist = gp.offsetHeight - innerHeight;
    const p = Math.min(Math.max(-gp.getBoundingClientRect().top / (dist * .92), 0), 1);
    // Abschnitt bestimmen: Halt k liegt bei [k·(D+T), k·(D+T)+D], danach Fahrt zu k+1
    let at = 3, d = stops[3], halting = true;
    for (let k = 0; k < 4; k++) {
      const he = k * (D + T) + D;
      if (p <= he) { at = k; d = stops[k]; halting = true; break; }
      if (k < 3 && p < he + T) { at = k; d = stops[k] + segLen[k] * ease((p - he) / T); halting = false; break; }
    }
    const [gx, gy] = pointAt(d);
    gondola.setAttribute('transform', `translate(${gx.toFixed(1)} ${gy.toFixed(1)})`);
    const [sx] = toStage(gx, gy);
    const pan = Math.min(Math.max(sx - vw * .45, 0), sw - vw);
    stage.style.transform = `translate3d(${-pan}px,0,0)`;
    gp.classList.toggle('is-moving', p > 0.01);
    // erreichte Stationen, aktuelle Karte
    // beim Fahren gilt die zuletzt verlassene Station als erreicht
    labels.forEach((l, i) => { l.classList.toggle('is-reached', i <= at); l.classList.toggle('is-current', halting && i === at); });
    rail.forEach((r, i) => r.classList.toggle('is-active', i === at));
    const show = halting ? at : -1;
    if (show !== current) { cards.forEach((c, i) => c.classList.toggle('is-on', i === show)); current = show; }
    if (show >= 0) {
      const c = cards[show];
      if (innerWidth < 768) {                                 // Handy: volle Breite unten im sichtbaren Ausschnitt
        c.style.width = (vw - 32) + 'px';
        c.style.left = (pan + 16) + 'px';
        c.style.top = (vh - c.offsetHeight - 20) + 'px';
      } else {                                                // Desktop: neben der Station
        c.style.width = '';
        const [cx, cy] = toStage(S[show][0], S[show][1]);
        const cw = c.offsetWidth, ch = c.offsetHeight;
        // rechts unterhalb der Station, über dem Berg; am Gipfel links unten, damit
        // die Karte weder Bergstation noch deren Beschriftung verdeckt
        const k = stage.clientHeight / 900;
        let left = cx + 36, top = cy + (show === 3 ? 260 : 56) * k;
        if (left + cw > pan + vw - 24) left = cx - cw - 36;
        left = Math.min(Math.max(left, pan + 24), pan + vw - cw - 24);
        top = Math.min(Math.max(top, 24), vh - ch - 24);
        c.style.left = left + 'px'; c.style.top = top + 'px';
      }
    }
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---- Stimmen: Wort-Highlight per Scroll (wie „Unsere Mission“ auf linksderisar.com) ----
   Der Text ist in Wörter zerlegt (13 % Deckkraft). Der Scrollfortschritt durch den
   Pin bestimmt, wie viele Wörter voll sichtbar sind; bei 80 % ist alles gelesen. */
const stmt = document.querySelector('[data-stmt]');
if (stmt) {
  const el = stmt.querySelector('[data-stmt-text]');
  const words = el.textContent.trim().split(/\s+/);
  const esc = w => w.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  el.innerHTML = words.map(w => `<span class="sw">${esc(w)} </span>`).join('');
  const spans = [...el.children];
  let lit = -1;
  const update = () => {
    const dist = stmt.offsetHeight - innerHeight;
    const p = Math.min(Math.max(-stmt.getBoundingClientRect().top / (dist * .8), 0), 1);
    const n = Math.round(p * spans.length);
    if (n === lit) return;
    spans.forEach((s, i) => s.classList.toggle('on', i < n));
    lit = n;
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---- Kontaktformular ----
   FORM_ENDPOINT: Adresse, an die das Formular gesendet wird (z. B. eine Vercel-
   Funktion, die eine E-Mail verschickt). Solange sie leer ist, wird NICHTS
   gesendet und es erscheint ein ehrlicher Hinweis – keine falsche Erfolgsmeldung.
   Vorschau der Erfolgs-Animation: Seite mit ?formdemo aufrufen. */
const FORM_ENDPOINT = '/api/kontakt';
const cf = document.querySelector('[data-contact-form]');
if (cf) {
  /* Kommt der Besucher vom KI-Assistenten der Startseite, steht seine Frage schon im Nachrichtenfeld */
  try {
    const frage = sessionStorage.getItem('wg-frage'), nachricht = cf.querySelector('[name="nachricht"]');
    if (frage && nachricht && !nachricht.value) nachricht.value = frage;
    sessionStorage.removeItem('wg-frage');
  } catch (e) { /* Speicher gesperrt: Feld bleibt leer */ }
  /* Von einer Leistungsseite kommend (kontakt.html?thema=Betreuung) ist das Thema schon angekreuzt */
  const thema = new URLSearchParams(location.search).get('thema');
  cf.querySelectorAll('[name="thema"]').forEach(c => { if (c.value === thema) c.checked = true; });
  const msg = cf.querySelector('.cf__msg'), btn = cf.querySelector('.cf__submit');
  const consent = cf.querySelector('[name="datenschutz"]'), consentErr = cf.querySelector('.cf__err--consent');
  const fields = [...cf.querySelectorAll('.cf__field')];
  const valid = el => el.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) : el.value.trim() !== '';
  /* Fehlertext mit dem Feld verknüpfen, damit Screenreader ihn vorlesen */
  fields.forEach((f, i) => { const err = f.querySelector('.cf__err'); if (err) err.id = err.id || 'cf-err-' + i; });
  const mark = (el, err, bad) => { el.setAttribute('aria-invalid', String(bad)); if (bad && err) el.setAttribute('aria-describedby', err.id); else el.removeAttribute('aria-describedby'); };
  const check = f => { const el = f.querySelector('[required]'); if (!el) return true; const ok = valid(el); f.classList.toggle('is-invalid', !ok); mark(el, f.querySelector('.cf__err'), !ok); return ok; };
  fields.forEach(f => f.querySelector('input, textarea').addEventListener('input', () => { if (f.classList.contains('is-invalid')) check(f); }));
  consentErr.id = 'cf-err-consent';
  consent.addEventListener('change', () => { consentErr.classList.toggle('is-shown', !consent.checked); mark(consent, consentErr, !consent.checked); });
  const demo = new URLSearchParams(location.search).has('formdemo');
  cf.addEventListener('submit', async e => {
    e.preventDefault();
    msg.textContent = '';
    const ok = fields.map(check).every(Boolean) & consent.checked;
    consentErr.classList.toggle('is-shown', !consent.checked); mark(consent, consentErr, !consent.checked);
    if (!ok) { const first = cf.querySelector('.is-invalid input, .is-invalid textarea') || consent; first.focus(); return; }
    if (!FORM_ENDPOINT && !demo) {
      msg.textContent = T('Das Kontaktformular wird gerade freigeschaltet und sendet noch nicht. Bitte versuchen Sie es in Kürze erneut.', 'The contact form is being activated and cannot send yet. Please try again shortly.');
      return;
    }
    btn.classList.add('is-busy');
    try {
      if (FORM_ENDPOINT) {
        const data = Object.fromEntries(new FormData(cf));
        data.thema = [...cf.querySelectorAll('[name="thema"]:checked')].map(c => c.value);
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(res.status);
      }
      cf.classList.add('is-sent');
    } catch (err) {
      msg.textContent = T('Das hat leider nicht geklappt. Bitte versuchen Sie es noch einmal.', 'Unfortunately that did not work. Please try again.');
    } finally { btn.classList.remove('is-busy'); }
  });
}

/* Kundenstimmen: Karten ploppen nacheinander auf, danach reagiert der Stapel auf Hover */
const trust = document.querySelector('[data-trust]');
if (trust) {
  trust.querySelectorAll('.tc').forEach((c, i) => c.style.setProperty('--i', i));
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return;
    trust.classList.add('is-in'); o.disconnect();
    setTimeout(() => trust.classList.add('is-done'), 1700);
  }), { threshold: .2 }).observe(trust);
}

/* Projektkarten-Videos (Monitor-Vorschau) nur abspielen, solange sie sichtbar sind */
/* Bewegung in den Projektkarten nur beim Überfahren mit der Maus (UI/UX-Prüfung: keine Endlosschleifen
   ohne Pause). Auf Touch-Geräten bleibt das Standbild stehen. */
const hoverMotion = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Videos auf den Leistungsseiten: Standbild, Bewegung nur beim Überfahren mit der Maus */
if (hoverMotion) document.querySelectorAll('video[data-hover-video]').forEach(v => {
  const area = v.closest('.lp-video, .ld-media') || v.parentElement;
  area.addEventListener('mouseenter', () => { v.preload = 'auto'; v.play().catch(() => {}); });
  area.addEventListener('mouseleave', () => v.pause());
});
const cardVideos = document.querySelectorAll('[data-card-video]');
/* Standbild der Projektvideos erst laden, wenn die Karte in die Nähe kommt (Technik-Audit) */
const posterIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; posterIO.unobserve(e.target); } }), { rootMargin: '600px 0px' });
document.querySelectorAll('video[data-poster]').forEach(v => posterIO.observe(v));
if (cardVideos.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  cardVideos.forEach(v => {
    const card = v.closest('.card'); let want = false;
    card.addEventListener('mouseenter', () => { want = true; v.preload = 'auto'; v.currentTime = 0; v.play().catch(() => {}); });
    card.addEventListener('mouseleave', () => { want = false; v.pause(); v.currentTime = 0; v.closest('[data-sca]')?.classList.remove('is-moving'); });
    // Falls play() vor dem Laden scheiterte: starten, sobald genug Daten da sind
    v.addEventListener('canplay', () => { if (want && v.paused) v.play().catch(() => {}); });
  });
}

/* Isarwave-Karte (nach Cuberto SCA): Kamerafahrt startet mit dem Website-Video und bei jedem Neubeginn */
document.querySelectorAll('[data-sca]').forEach(card => {
  const v = card.querySelector('video'); if (!v) return;
  let last = 0;
  const restart = () => { card.classList.remove('is-moving'); void card.offsetWidth; card.classList.add('is-moving'); };
  v.addEventListener('playing', () => { if (v.currentTime < .3) restart(); });
  v.addEventListener('timeupdate', () => { if (!v.paused && v.currentTime < last - 1) restart(); last = v.currentTime; });
  v.addEventListener('ended', () => { const c = card.closest('.card'); if (c.matches(':hover') || c.dataset.playing) { v.currentTime = 0; v.play().catch(() => {}); } });
});

/* MAT-Karte: die Startseite gleitet im Browserfenster beim Überfahren (Maus) bzw. sobald sichtbar (Touch) */
document.querySelectorAll('[data-page]').forEach(scene => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = scene.closest('.card');
  card.addEventListener('mouseenter', () => scene.classList.add('is-playing'));
  card.addEventListener('mouseleave', () => scene.classList.remove('is-playing'));
});

/* Isometrische Projektkarte: Website auf dem iPad gleitet beim Überfahren (Maus) bzw. sobald sichtbar (Touch) */
document.querySelectorAll('[data-iso]').forEach(scene => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = scene.closest('.card');
  const on = () => scene.classList.add('is-playing'), off = () => scene.classList.remove('is-playing');
  card.addEventListener('mouseenter', on); card.addEventListener('mouseleave', off);
});

/* SCHLOTZ-Karte: auf Geräten mit Maus läuft im iPad die echte Seite (alle Original-Animationen).
   Sie lädt erst in der Nähe des Viewports und scrollt beim Überfahren sanft hinunter und wieder hinauf. */
document.querySelectorAll('[data-iso-live]').forEach(scene => {
  if (!matchMedia('(pointer: fine) and (min-width: 768px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const frame = scene.querySelector('.ipad__live'), screen = scene.querySelector('.ipad__screen'), card = scene.closest('.card');
  if (!frame || !screen) return;
  const fit = () => frame.style.setProperty('--k', screen.offsetWidth / 1180);
  new ResizeObserver(fit).observe(screen); fit();
  let lenis = null, hovering = false, timer = 0;
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    frame.src = frame.dataset.src;
    frame.addEventListener('load', () => {
      const w = frame.contentWindow;
      const ready = () => { lenis = w.SCHLOTZ_LENIS; if (!lenis) return setTimeout(ready, 200); frame.classList.add('is-ready'); scene.classList.add('has-live'); if (hovering) loop(); };
      ready();
    });
  }), { rootMargin: '400px' }).observe(scene);
  // hinunter, kurz halten, wieder hinauf, kurz halten – solange die Maus auf der Karte ist
  const ease = t => 1 - Math.pow(1 - t, 3);
  const loop = () => {
    if (!lenis || !hovering) return;
    lenis.scrollTo(1500, { duration: 4.2, easing: ease });
    timer = setTimeout(() => { if (!hovering) return; lenis.scrollTo(0, { duration: 3.4, easing: ease }); timer = setTimeout(loop, 4600); }, 5400);
  };
  card.addEventListener('mouseenter', () => { hovering = true; clearTimeout(timer); loop(); });
  card.addEventListener('mouseleave', () => { hovering = false; clearTimeout(timer); });
});

/* Projektkarten mit lebender Vorschau (Tonwert, Ladehof): in Ruhe liegt das gebaute
   Bild, beim Überfahren blendet die echte Seite darüber und gleitet hinunter und
   wieder hinauf. Gleiche Mechanik wie bei der SCHLOTZ-Karte - nur haben diese beiden
   Seiten kein Lenis, also tweene ich scrollTo selbst per rAF. */
document.querySelectorAll('[data-live]').forEach(medium => {
  if (!matchMedia('(pointer: fine) and (min-width: 768px)').matches
      || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rahmen = medium.querySelector('.live'), karte = medium.closest('.card');
  if (!rahmen) return;
  // Der Rahmen steht fest auf 1024 px; --k rechnet ihn auf die Kartenbreite herunter
  const passen = () => medium.style.setProperty('--k', medium.clientWidth / 1024);
  new ResizeObserver(passen).observe(medium); passen();

  let bereit = false, drauf = false, lauf = 0, halt = 0;
  // Erst laden, wenn die Karte in die Nähe kommt - sonst zieht die Startseite zwei
  // komplette Projektseiten mit, die vielleicht nie jemand zu sehen bekommt
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    rahmen.src = rahmen.dataset.src;
    rahmen.addEventListener('load', () => {
      // Gleiche Quelle, also darf ich hineingreifen. Zwei Dinge müssen weg:
      // die Bildlaufleiste (stünde als grauer Streifen am rechten Kartenrand) und
      // scroll-behavior:smooth - beide Projektseiten setzen das, und dann biegt der
      // Browser jeden rAF-Schritt in eine eigene weiche Fahrt um, die sich mit der
      // nächsten überschreibt. Die Vorschau bliebe fast stehen.
      try {
        const d = rahmen.contentDocument, st = d.createElement('style');
        st.textContent = 'html{scroll-behavior:auto!important;scrollbar-width:none}::-webkit-scrollbar{display:none}';
        d.head.appendChild(st);
      } catch (_) {}
      bereit = true; if (drauf) starten();
    });
  }), { rootMargin: '400px' }).observe(medium);

  const weich = t => 1 - Math.pow(1 - t, 3);
  const tief = () => {
    try { return Math.min(1400, Math.max(0, rahmen.contentDocument.documentElement.scrollHeight - 1178)); }
    catch (_) { return 1400; }
  };
  const gleiten = (von, bis, dauer, danach) => {
    const t0 = performance.now();
    const schritt = jetzt => {
      if (!drauf) return;
      const p = Math.min(1, (jetzt - t0) / dauer);
      try { rahmen.contentWindow.scrollTo(0, von + (bis - von) * weich(p)); } catch (_) {}
      if (p < 1) lauf = requestAnimationFrame(schritt);
      else if (danach) halt = setTimeout(danach, 900);
    };
    lauf = requestAnimationFrame(schritt);
  };
  const runde = () => { const u = tief(); gleiten(0, u, 4200, () => gleiten(u, 0, 3400, runde)); };
  const starten = () => { medium.classList.add('is-live'); runde(); };
  karte.addEventListener('mouseenter', () => { drauf = true; clearTimeout(halt); if (bereit) starten(); });
  karte.addEventListener('mouseleave', () => {
    drauf = false; cancelAnimationFrame(lauf); clearTimeout(halt);
    medium.classList.remove('is-live');
    // Erst zurücksetzen, wenn die Blende durch ist - sonst sieht man den Sprung
    halt = setTimeout(() => {
      if (drauf) return;
      try { rahmen.contentWindow.scrollTo(0, 0); } catch (_) {}
    }, 650);
  });
});

/* Kontorhaus-Karte: Showreel startet beim Überfahren jedes Mal von vorn (Maus) bzw. läuft, solange sichtbar (Touch) */
document.querySelectorAll('[data-reel]').forEach(reel => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = reel.closest('.card');
  const start = () => { reel.classList.add('has-fonts'); reel.classList.remove('is-playing'); void reel.offsetWidth; reel.classList.add('is-playing'); };
  const stop = () => reel.classList.remove('is-playing');
  card.addEventListener('mouseenter', start); card.addEventListener('mouseleave', stop);
});

/* Projektkarten am Handy (kein Überfahren möglich): Bewegung läuft, solange die Karte gut im Bild ist,
   und stoppt sofort, wenn sie es verlässt – so läuft immer nur eine Karte, nichts ruckelt nach.
   Dieselben Signale wie mit der Maus, damit jede Karte genau ihr Hover-Verhalten zeigt. */
if (!matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cardIO = new IntersectionObserver(es => es.forEach(e => {
    const on = e.intersectionRatio >= .6, card = e.target;
    if (on === !!card.dataset.playing) return;
    card.dataset.playing = on ? '1' : '';
    card.dispatchEvent(new Event(on ? 'mouseenter' : 'mouseleave'));
  }), { threshold: [0, .6, 1] });
  document.querySelectorAll('.work-grid > .card').forEach(c => cardIO.observe(c));
}

/* ---- Wie wir arbeiten: Abschnitt bleibt stehen, Kacheln laufen nach links (nach linksderisar.com) ---- */
const hw = document.querySelector('[data-hw]');
if (hw) {
  const track = hw.querySelector('.hw__track'), bar = hw.querySelector('.hw__bar i'), count = hw.querySelector('.hw__count');
  const panels = [...hw.querySelectorAll('[data-hw-panel]')];
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoverDev = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let extra = 0;
  const size = () => {
    if (still()) { hw.style.height = ''; extra = 0; track.style.transform = ''; return; }
    const head = document.querySelector('.hw__head'), cs = getComputedStyle(head);
    const pad = Math.max(16, head.getBoundingClientRect().left + parseFloat(cs.paddingLeft));   // bündig mit der Überschrift
    track.style.setProperty('--hw-pad', pad + 'px');
    extra = Math.max(0, track.scrollWidth - innerWidth);
    hw.style.height = (extra * .5 + innerHeight * 1.3) + 'px';   // halbe Strecke: Kacheln laufen schneller seitwärts
  };
  const tick = () => {
    if (still()) return;
    const r = hw.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    track.style.transform = `translate3d(${-p * extra}px,0,0)`;
    bar.style.width = (p * 100) + '%';
    const n = panels.length, i = Math.min(n, Math.round(p * (n - 1)) + 1);
    count.textContent = String(i).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    // Handy: die Kachel in der Mitte spielt ihre Animation, solange der Abschnitt steht
    if (!hoverDev) { const pinned = r.top <= 1 && r.bottom >= innerHeight - 1; panels.forEach((pn, k) => pn.classList.toggle('is-on', pinned && k === i - 1)); }
  };
  size(); tick();
  let lw = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== lw) { lw = innerWidth; size(); tick(); } });
  addEventListener('load', () => { size(); tick(); });
  addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true });
  // Mini-Animation läuft nur beim Überfahren mit der Maus (keine Endlosschleife ohne Pause)
  if (hoverDev) panels.forEach(p => {
    p.addEventListener('mouseenter', () => p.classList.add('is-on'));
    p.addEventListener('mouseleave', () => p.classList.remove('is-on'));
  });
}

/* ---- Footer-Panorama (Aufbau nach airlst.com): Schnee, Fensterlichter gehen an und aus, die Isar fließt.
   Ein Canvas liegt deckungsgleich über dem Bild (object-fit: cover wird nachgerechnet).
   Läuft nur, solange das Panorama sichtbar ist; bei „weniger Bewegung“ bleibt das Bild still. ---- */
(() => {
  const stage = document.querySelector('[data-sky]');
  if (!stage || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const img = stage.querySelector('img'), cv = stage.querySelector('.footer__fx'), ctx = cv.getContext('2d');
  // Isar als Polygon in Bildkoordinaten (0–1), gemessen am 2400 × 595-Bild
  const RIVER = [[930,452],[1200,446],[1500,444],[1700,446],[1900,448],[2100,446],[2400,446],[2400,494],[2100,496],[1800,496],[1500,497],[1200,495],[1000,493],[930,488]].map(([x, y]) => [x / 2400, y / 595]);
  const RY0 = 444 / 595, RY1 = 497 / 595;
  let lights = [], flakes = [], glints = [], W = 0, H = 0, dpr = 1, map = null, running = false, raf = 0, last = 0;
  // Eigene Bildkopie ohne srcset: drawImage rechnet in echten Bildpixeln, naturalWidth des <img> ist dichte-korrigiert
  let bmp = new Image();

  const layout = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = stage.clientWidth; H = stage.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const iw = 2400, ih = 595;                              // Seitenverhältnis des Panoramas
    if (img.currentSrc && bmp.src !== img.currentSrc) bmp.src = img.currentSrc;
    const s = Math.max(W / iw, H / ih), dw = iw * s, dh = ih * s;
    const pos = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100);
    map = { ox: (W - dw) * (pos[0] ?? .5), oy: (H - dh) * (pos[1] ?? .5), dw, dh, iw, ih };
    const n = Math.round(W * H / (W < 768 ? 3800 : 2600));
    flakes = Array.from({ length: n }, () => newFlake(true));
    glints = Array.from({ length: W < 768 ? 14 : 34 }, () => newGlint(true));
  };
  const X = u => map.ox + u * map.dw, Y = v => map.oy + v * map.dh;
  const newFlake = init => {
    const z = Math.random();                               // Tiefe: nahe Flocken größer und schneller
    return { x: Math.random() * W, y: init ? Math.random() * H : -6, r: .5 + z * 1.7, v: 14 + z * 34, a: .35 + z * .55, p: Math.random() * 6.3, w: .6 + Math.random() * 1.2 };
  };
  const newGlint = init => ({ u: init ? Math.random() : -.02, v: RY0 + .1 * (RY1 - RY0) + Math.random() * .8 * (RY1 - RY0), len: 6 + Math.random() * 22, sp: .004 + Math.random() * .01, ph: Math.random() * 6.3, warm: Math.random() < .35 });

  const riverPath = () => { ctx.beginPath(); RIVER.forEach(([u, v], i) => i ? ctx.lineTo(X(u), Y(v)) : ctx.moveTo(X(u), Y(v))); ctx.closePath(); };

  const frame = t => {
    raf = requestAnimationFrame(frame);
    if (t - last < 33) return;                              // ~30 Bilder pro Sekunde reichen
    const dt = Math.min(.1, (t - last) / 1000); last = t;
    const T = t / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    // 1) Isar: Bildstreifen leicht wellenförmig versetzt, darüber treibende Lichtreflexe
    ctx.save(); riverPath(); ctx.clip();
    const y0 = Math.floor(Y(RY0)), y1 = Math.ceil(Y(RY1)), bw = bmp.naturalWidth, sy = bmp.naturalHeight / map.dh;
    for (let y = y0; y < y1; y += 2) {
      const off = Math.sin(T * 1.6 + y * .45) * 1.4 + Math.sin(T * .9 + y * .13) * .8;
      if (bw) ctx.drawImage(bmp, 0, (y - map.oy) * sy, bw, 2 * sy, map.ox + off, y, map.dw, 2);
    }
    ctx.globalCompositeOperation = 'lighter';
    for (const g of glints) {
      g.u += g.sp * dt; if (g.u > 1.02) Object.assign(g, newGlint(false));
      const a = .1 + .14 * (.5 + .5 * Math.sin(T * 2.2 + g.ph));
      ctx.fillStyle = g.warm ? `rgba(255,196,120,${a})` : `rgba(170,200,255,${a})`;
      ctx.fillRect(X(g.u), Y(g.v), g.len, 1);
    }
    ctx.restore();

    // 2) Fensterlichter: einzelne gehen aus und wieder an, andere glimmen kurz auf
    for (const L of lights) {
      if (T > L.next) { L.off = !L.off; L.next = T + (L.off ? 1.5 + Math.random() * 5 : 6 + Math.random() * 18); }
      L.k += ((L.off ? 1 : 0) - L.k) * Math.min(1, dt * 6);
      const x = X(L.u), y = Y(L.v), r = Math.max(1.2, L.r * map.dw * 1.7);
      if (L.k > .02) { ctx.globalAlpha = L.k; ctx.fillStyle = L.bg; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill(); }
      else if (L.glow) {
        const a = .22 * (.5 + .5 * Math.sin(T * L.glow + L.ph));
        ctx.globalAlpha = a; ctx.fillStyle = '#ffd08a'; ctx.beginPath(); ctx.arc(x, y, r * 1.8, 0, 6.283); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    // 3) Schnee
    ctx.fillStyle = '#fff';
    for (const f of flakes) {
      f.y += f.v * dt; f.x += Math.sin(T * f.w + f.p) * .35 + .12;
      if (f.y > H + 4 || f.x > W + 4) Object.assign(f, newFlake(false), { x: Math.random() * W });
      ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  const start = () => { if (running || !map) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  let ready = false, visible = false;
  const boot = () => {
    if (ready) return; ready = true;
    fetch(stage.dataset.sky).then(r => r.json()).then(list => {
      // nur ein Teil der Fenster schaltet – sonst wirkt es unruhig
      lights = list.filter(() => Math.random() < .32).map(([u, v, r, bg]) => ({ u, v, r, bg, off: false, k: 0,
        next: performance.now() / 1000 + Math.random() * 14, glow: Math.random() < .3 ? 1 + Math.random() * 2.5 : 0, ph: Math.random() * 6.3 }));
    }).catch(() => {});
    const go = () => { layout(); if (visible) start(); };
    img.complete && img.naturalWidth ? go() : img.addEventListener('load', go, { once: true });
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { boot(); start(); } else stop(); }, { rootMargin: '200px 0px' }).observe(stage);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : visible && start());
  let lw = innerWidth;
  addEventListener('resize', () => { if (ready && innerWidth !== lw) { lw = innerWidth; layout(); } });
  img.addEventListener('load', () => ready && layout());     // srcset kann später eine größere Datei nachladen
})();
