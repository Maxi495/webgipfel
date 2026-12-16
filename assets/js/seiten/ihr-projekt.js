/* Kundenbereich „Ihr Projekt“ (/ihr-projekt): Anmeldung und Projektstand.
   Schickt Benutzername und Passwort an api/anmelden.js (ansicht=stand) und zeigt danach den Stand an derselben
   Stelle. Keine Sitzung, kein Cookie, nichts im Speicher des Browsers: Der Stand lebt nur in dieser Seite,
   „Abmelden“ leert ihn. Alles vom Server wird nur als Text eingesetzt. Ohne JavaScript geht das Formular direkt
   an den Server (eigene schlichte Seite). Keine Messung: Die Anmeldung ist kein Ereignis der Messung. */
(() => {
  'use strict';
  const bereich = document.querySelector('[data-anmeldung]');
  const standBereich = document.querySelector('[data-stand]');
  if (!bereich || !standBereich) return;
  const form = bereich.querySelector('form');
  const benutzer = form.elements.username;
  const passwort = form.elements.password;
  const meldung = form.querySelector('[data-meldung]');
  const laden = form.querySelector('[data-laden]');
  const knopf = form.querySelector('button[type="submit"]');
  const en = document.documentElement.lang === 'en';
  const MAIL = 'webgipfel51@gmail.com';
  form.elements.sprache.value = en ? 'en' : 'de';

  /* Texte: jede Meldung sagt, was zu tun ist (gleich wie in api/anmelden.js für die Seite ohne JavaScript) */
  /* „gesperrt“ ist Reserve: Seit Phase 6 antwortet der Server bei einer Sperre wie bei „zugang“ */
  const T = en ? {
    fehlt: { titel: 'Something is missing.', username: 'Please enter your username.', password: 'Please enter your password.' },
    zugang: ['Login failed.', 'The username or password is incorrect. Please check both; the password is case-sensitive. After several failed attempts, login is locked for 15 minutes.'],
    gesperrt: ['Account locked for a short time.', 'After several failed attempts, your account is locked for 15 minutes. Please try again after that.'],
    inaktiv: ['This account is no longer active.', 'If you need it again, write to webgipfel51@gmail.com.'],
    limit: ['Too many attempts in a short time.', 'Please wait 15 minutes and try again.'],
    technik: ['Logging in is not possible right now.', 'Please try again in a few minutes or write to webgipfel51@gmail.com.'],
    leer: 'No status has been entered for your project yet. webgipfel will add it as soon as work starts.',
    betreuung: 'Care and hosting run month by month.',
    aktuell: 'current step', projekt: 'Your project', sprache: 'en-GB',
  } : {
    fehlt: { titel: 'Eine Angabe fehlt noch.', username: 'Bitte geben Sie Ihren Benutzernamen ein.', password: 'Bitte geben Sie Ihr Passwort ein.' },
    zugang: ['Die Anmeldung hat nicht geklappt.', 'Benutzername oder Passwort stimmt nicht. Bitte prüfen Sie beides und achten Sie beim Passwort auf Groß- und Kleinschreibung. Nach mehreren falschen Versuchen ist die Anmeldung 15 Minuten gesperrt.'],
    gesperrt: ['Zugang kurz gesperrt.', 'Nach mehreren falschen Versuchen ist Ihr Zugang für 15 Minuten gesperrt. Bitte versuchen Sie es danach noch einmal.'],
    inaktiv: ['Dieser Zugang ist nicht mehr aktiv.', 'Wenn Sie ihn wieder brauchen, schreiben Sie an webgipfel51@gmail.com.'],
    limit: ['Zu viele Versuche in kurzer Zeit.', 'Bitte warten Sie 15 Minuten und versuchen Sie es dann noch einmal.'],
    technik: ['Die Anmeldung klappt gerade nicht.', 'Bitte versuchen Sie es in ein paar Minuten noch einmal oder schreiben Sie an webgipfel51@gmail.com.'],
    leer: 'Für Ihr Projekt ist noch kein Stand eingetragen. webgipfel trägt ihn ein, sobald der erste Schritt läuft.',
    betreuung: 'Betreuung und Hosting laufen Monat für Monat.',
    aktuell: 'aktueller Schritt', projekt: 'Ihr Projekt', sprache: 'de-DE',
  };

  const neu = (name, klasse, text) => {
    const el = document.createElement(name);
    if (klasse) el.className = klasse;
    if (text != null) el.textContent = text;
    return el;
  };
  const symbol = (id) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'symbol'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '/assets/symbol/symbole.svg#' + id);
    svg.append(use);
    return svg;
  };

  /* ---- Meldungen ---- */
  function feldFehler(feld, text) {
    const id = feld.id + '-fehler';
    let p = document.getElementById(id);
    if (!text) {
      if (p) p.remove();
      feld.removeAttribute('aria-invalid');
      feld.removeAttribute('aria-describedby');
      return;
    }
    if (!p) { p = neu('p', 'feld-fehler'); p.id = id; feld.after(p); }
    p.replaceChildren(symbol('hinweis'), document.createTextNode(text));
    feld.setAttribute('aria-invalid', 'true');
    feld.setAttribute('aria-describedby', id);
  }
  function zeigeMeldung(titel, text) {
    const box = neu('div', 'meldung meldung-fehler');
    const inhalt = neu('div');
    // Die Mail-Adresse im Text wird ein Link
    const zeile = neu('p');
    const teile = text.split(MAIL);
    teile.forEach((stueck, i) => {
      zeile.append(document.createTextNode(stueck));
      if (i < teile.length - 1) { const a = neu('a', null, MAIL); a.href = 'mailto:' + MAIL; zeile.append(a); }
    });
    inhalt.append(neu('p', 'meldung-titel', titel), zeile);
    box.append(symbol('hinweis'), inhalt);
    meldung.replaceChildren(box);
  }
  const leereMeldungen = () => { meldung.replaceChildren(); feldFehler(benutzer, ''); feldFehler(passwort, ''); };
  [benutzer, passwort].forEach((feld) => feld.addEventListener('input', () => {
    if (feld.getAttribute('aria-invalid') === 'true' && feld.value.trim()) feldFehler(feld, '');
  }));

  /* ---- Stand anzeigen ---- */
  function datum(iso) {
    try { return new Intl.DateTimeFormat(T.sprache, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' }).format(new Date(iso)); }
    catch { return ''; }
  }

  function zeigeStand(antwort) {
    const stand = antwort.stand && typeof antwort.stand === 'object' ? antwort.stand : null;
    const q = (sel) => standBereich.querySelector(sel);
    q('[data-stand-name]').textContent = typeof antwort.name === 'string' && antwort.name.trim() ? antwort.name : T.projekt;

    const liste = q('[data-stand-schritte]');
    const satz = q('[data-stand-satz]');
    const datumZeile = q('[data-stand-datum]');
    liste.replaceChildren();
    const schritte = stand && Array.isArray(stand.schritte) ? stand.schritte.filter((s) => typeof s === 'string').slice(0, 4) : [];
    const aktuell = stand && Number.isInteger(stand.schritt) ? stand.schritt : 0;
    const zeile = stand && typeof stand.zeile === 'string' ? stand.zeile : '';

    // Vier Schritte nur, wenn ein Schritt eingetragen ist; die Zeile steht dann unter dem aktuellen
    if (schritte.length === 4 && aktuell >= 1 && aktuell <= 4) {
      schritte.forEach((titel, i) => {
        const nr = i + 1;
        const li = neu('li', 'schritt');
        li.append(neu('span', 'schritt-nummer', String(nr).padStart(2, '0')));
        li.lastChild.setAttribute('aria-hidden', 'true');
        const h = neu('h3', 'schritt-titel', titel);
        li.append(h);
        if (nr < aktuell) li.classList.add('ist-erledigt');
        if (nr === aktuell) {
          li.setAttribute('aria-current', 'step');
          h.append(neu('span', 'nur-vorlesen', ` (${T.aktuell})`));
          if (zeile) li.append(neu('p', 'schritt-text', zeile));
        }
        liste.append(li);
      });
      liste.hidden = false;
      satz.hidden = true;
    } else {
      liste.hidden = true;
      // Betreuung (ohne Schritte) oder nur eine Zeile oder gar nichts eingetragen
      const teile = [];
      if (stand && stand.ablauf === 'betreuung') teile.push(T.betreuung);
      if (zeile) teile.push(zeile);
      satz.textContent = teile.length ? teile.join(' ') : T.leer;
      satz.hidden = false;
    }

    const tag = stand && stand.geaendert_am ? datum(stand.geaendert_am) : '';
    datumZeile.querySelector('time').textContent = tag;
    datumZeile.querySelector('time').dateTime = tag ? stand.geaendert_am : '';
    datumZeile.hidden = !tag;

    const vorschau = q('[data-stand-vorschau]');
    let ziel = '';
    try { const url = new URL(antwort.ziel); if (url.protocol === 'https:') ziel = url.href; } catch { /* keine Vorschau */ }
    vorschau.href = ziel || '/';
    vorschau.hidden = !ziel;
    q('[data-stand-ohne-vorschau]').hidden = !!ziel;

    bereich.hidden = true;
    standBereich.hidden = false;
    standBereich.classList.remove('s-ihr-projekt-neu');
    void standBereich.offsetWidth;
    standBereich.classList.add('s-ihr-projekt-neu');
    q('[data-stand-name]').focus();
  }

  /* ---- Abmelden: Anzeige leeren, zurück zum Formular ---- */
  standBereich.querySelector('[data-abmelden]').addEventListener('click', () => {
    standBereich.hidden = true;
    standBereich.querySelector('[data-stand-schritte]').replaceChildren();
    standBereich.querySelector('[data-stand-satz]').textContent = '';
    standBereich.querySelector('[data-stand-name]').textContent = T.projekt;
    const vorschau = standBereich.querySelector('[data-stand-vorschau]');
    vorschau.href = '/';
    form.reset();
    form.elements.sprache.value = en ? 'en' : 'de';
    leereMeldungen();
    bereich.hidden = false;
    benutzer.focus();
  });

  /* ---- Absenden ---- */
  let laeuft = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (laeuft) return;
    leereMeldungen();
    const fehlt = [];
    if (!benutzer.value.trim()) { feldFehler(benutzer, T.fehlt.username); fehlt.push(benutzer); }
    if (!passwort.value) { feldFehler(passwort, T.fehlt.password); fehlt.push(passwort); }
    if (fehlt.length) { fehlt[0].focus(); return; }

    laeuft = true;
    knopf.setAttribute('aria-disabled', 'true');  // nicht disabled: der Fokus bliebe sonst nicht am Knopf
    laden.hidden = false;
    form.setAttribute('aria-busy', 'true');
    let antwort = null, status = 0;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          username: benutzer.value.trim(),
          password: passwort.value,
          webseite: form.elements.webseite.value,
          sprache: en ? 'en' : 'de',
          ansicht: 'stand',
        }),
      });
      status = res.status;
      antwort = await res.json().catch(() => null);
    } catch { antwort = null; }
    laeuft = false;
    knopf.removeAttribute('aria-disabled');
    laden.hidden = true;
    form.removeAttribute('aria-busy');

    if (antwort && antwort.ok) {
      passwort.value = '';
      return zeigeStand(antwort);
    }
    const fehler = antwort && typeof antwort.fehler === 'string' ? antwort.fehler : (status === 429 ? 'limit' : 'technik');
    if (fehler === 'eingabe') {
      feldFehler(benutzer, benutzer.value.trim() ? '' : T.fehlt.username);
      feldFehler(passwort, T.fehlt.password);
      return passwort.focus();
    }
    const [titel, text] = T[fehler] && Array.isArray(T[fehler]) ? T[fehler] : T.technik;
    zeigeMeldung(titel, text);
    if (fehler === 'zugang') {
      // Beide Felder als falsch kennzeichnen und auf die Meldung verweisen (wie Kontakt und Assistent)
      if (!meldung.id) meldung.id = 'anmelde-meldung';
      [benutzer, passwort].forEach((feld) => { feld.setAttribute('aria-invalid', 'true'); feld.setAttribute('aria-describedby', meldung.id); });
      passwort.value = ''; passwort.focus();
    }
  });
})();
