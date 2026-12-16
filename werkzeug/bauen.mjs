#!/usr/bin/env node
// webgipfel: setzt die Seiten der neuen Website zusammen. Ohne fremde Pakete, Node 22.
//
//   node werkzeug/bauen.mjs                 alle Seiten aus quelle/seiten/ bauen
//   node werkzeug/bauen.mjs --pruefen       nur prüfen, ob das fertige HTML zu den Quellen passt (schreibt nichts)
//   node werkzeug/bauen.mjs --platzhalter   alle Stellen mit data-platzhalter auflisten
//   node werkzeug/bauen.mjs --verweise      interne Links der echten Seiten prüfen: neue Seite, alte Seite oder fehlt (schreibt nichts)
//   node werkzeug/bauen.mjs --ersetzen seo.html   eine Seite der alten Website bewusst ersetzen (Name direkt danach)
//   In Seiten: <!-- teil:knoepfe -->, <!-- teil:einstieg-szene -->, <!-- teil:projekt-karte name=schlotz --> …
//
// Aus quelle/seiten/<pfad>.html wird <pfad>.html im Wurzelordner (dort liefert Vercel aus).
// Gemeinsame Teile und Texte: quelle/teile/. Anleitung: werkzeug/LIESMICH.md
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const WURZEL = dirname(dirname(fileURLToPath(import.meta.url)));
const SEITEN = join(WURZEL, 'quelle', 'seiten');
const TEILE = join(WURZEL, 'quelle', 'teile');
const KENNZEICHEN = '<!-- Gebaut mit werkzeug/bauen.mjs';

// CSS: alles vor der Marke /* @kritisch-ende */ wird in jede Seite eingebettet (erster Bildschirm),
// alles danach kommt in assets/css/seite.css und lädt, ohne das erste Bild aufzuhalten.
// Dateien ohne Marke: „kritisch“ ganz eingebettet, „spaeter“ ganz in seite.css. Fehlt eine Datei, die nicht
// Pflicht ist, wird sie übersprungen (bausteine.css kommt von Agent F3).
const CSS_DATEIEN = [
  { datei: 'assets/css/werte.css', ohneMarke: 'kritisch', pflicht: true },
  { datei: 'assets/css/grund.css', ohneMarke: 'kritisch', pflicht: true },
  { datei: 'assets/css/geruest.css', ohneMarke: 'spaeter', pflicht: true },
  { datei: 'assets/css/bausteine.css', ohneMarke: 'spaeter', pflicht: false },
];
const CSS_SPAETER = 'assets/css/seite.css';
const JS = 'assets/js/site.js';
const MARKE_KRITISCH = '/* @kritisch-ende */';

const SCHLUESSEL = ['titel', 'beschreibung', 'sprache', 'pfad', 'art', 'andere-sprache', 'leistung', 'handyknopf', 'index', 'kopf', 'bild', 'css', 'css-spaet', 'js', 'knoepfe'];
const ARTEN = ['start', 'leistung', 'uebersicht', 'projekt', 'seite', 'kontakt', 'recht', 'fehler', 'stilprobe'];
const TEIL_NAMEN = ['knoepfe', 'knopf-anfrage', 'knopf-termin', 'sicherheiten', 'pfad'];
// Vorlagen des Seitenrahmens: Sie liegen auch in quelle/teile/, lassen sich aber nicht mit <!-- teil:… --> einsetzen.
const RAHMEN_VORLAGEN = ['seite', 'kopf', 'kopfzeile', 'pfad', 'knoepfe', 'knopf', 'handyknopf', 'fuss'];
const WEGE = ['anfrage', 'termin', 'rueckruf'];

/* ---------- Hilfen ---------- */
class Fehler extends Error {}
const fehler = (datei, text) => { throw new Fehler(`${datei ? datei + ': ' : ''}${text}`); };
const warnungen = [];
const warne = (datei, text) => warnungen.push(`${datei}: ${text}`);
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rel = p => relative(WURZEL, p).split(sep).join('/');
const hash = s => createHash('sha256').update(s).digest('hex').slice(0, 10);
const zeileVon = (text, index) => text.slice(0, index).split('\n').length;

function lies(pfad, was) {
  if (!existsSync(pfad)) fehler(null, `${was} fehlt: ${rel(pfad)}`);
  return readFileSync(pfad, 'utf8');
}

// Vorlage füllen: {{name}} wird als Text eingesetzt (maskiert), {{{name}}} als fertiges HTML.
// Kommentare „<!-- Teil: … -->“ am Anfang einer Vorlage sind nur für Menschen und fallen weg.
function fuelle(vorlage, werte, name) {
  return vorlage
    .replace(/^<!-- Teil:[\s\S]*?-->\n?/, '')
    .replace(/\{\{\{([a-z0-9-]+)\}\}\}|\{\{([a-z0-9-]+)\}\}/g, (_, roh, text) => {
      const k = roh || text;
      if (!(k in werte)) fehler(`quelle/teile/${name}`, `unbekannter Platzhalter {{${k}}} in der Vorlage`);
      return roh ? werte[k] : esc(werte[k]);
    });
}

// CSS verkleinern: Kommentare raus, Leerraum zusammenziehen. Zeichenketten bleiben unberührt.
function verkleinere(css) {
  const teile = css.split(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/);
  return teile.map((t, i) => {
    if (i % 2) return t;
    return t.replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ')
      .replace(/\s*([{};,])\s*/g, '$1')
      .replace(/:\s+/g, ':')
      .replace(/;}/g, '}');
  }).join('').trim();
}

/* ---------- Texte, Vorlagen, CSS ---------- */
// Wird erst im Ablauf (im try) geladen, damit kaputte Dateien eine deutsche Meldung statt eines Absturzes ergeben.
let texte, KENNUNGEN, cssKritisch, cssSpaeterDatei, CSS_ADRESSE, JS_ADRESSE;
const vorlage = {};
function ladeAlles() {
  try { texte = JSON.parse(lies(join(TEILE, 'texte.json'), 'Die Text-Tabelle')); }
  catch (e) { if (e instanceof Fehler) throw e; fehler('quelle/teile/texte.json', `ist kein gültiges JSON (${e.message})`); }
  if (!Array.isArray(texte.leistungen) || !texte.seiten || !texte.sprachen) fehler('quelle/teile/texte.json', 'braucht die Teile „leistungen“, „seiten“ und „sprachen“.');
  KENNUNGEN = texte.leistungen.map(l => l.kennung);
  for (const n of ['seite', 'kopf', 'kopfzeile', 'pfad', 'knoepfe', 'knopf', 'handyknopf', 'fuss']) vorlage[n] = lies(join(TEILE, n + '.html'), `Die Vorlage „${n}.html“`);

  let kritisch = '', spaeter = '';
  for (const { datei, ohneMarke, pflicht } of CSS_DATEIEN) {
    const pfad = join(WURZEL, datei);
    if (!existsSync(pfad)) { if (pflicht) fehler(null, `CSS-Datei fehlt: ${datei}`); continue; }
    const css = readFileSync(pfad, 'utf8');
    const stelle = css.indexOf(MARKE_KRITISCH);
    if (stelle >= 0) { kritisch += css.slice(0, stelle) + '\n'; spaeter += css.slice(stelle + MARKE_KRITISCH.length) + '\n'; }
    else if (ohneMarke === 'kritisch') kritisch += css + '\n';
    else spaeter += css + '\n';
  }
  cssKritisch = verkleinere(kritisch);
  cssSpaeterDatei = '/* Erzeugt von werkzeug/bauen.mjs aus dem nicht eingebetteten Teil der CSS-Dateien. Nicht von Hand ändern. */\n' + verkleinere(spaeter) + '\n';
  const jsInhalt = lies(join(WURZEL, JS), 'Das Skript');
  CSS_ADRESSE = `/${CSS_SPAETER}?v=${hash(cssSpaeterDatei)}`;
  JS_ADRESSE = `/${JS}?v=${hash(jsInhalt)}`;
}

/* ---------- Einsetzbare Teile (z. B. <!-- teil:projekt-karte name=schlotz -->) ----------
   Ein Teil ist eine Datei <name>.html in quelle/teile/ oder einem Unterordner davon (außer den Rahmen-Vorlagen).
   Texte und Daten: <name>.json daneben, sonst daten.json im selben Ordner. Aufbau:
     { "gemeinsam": { feld: wert }, "eintraege": { "<name>": { feld: wert } } }
   Ein Wert ist Text (gilt für beide Sprachen) oder { "de": "…", "en": "…" }. Mit „eintraege“ braucht der Marker name=…
   Im Teil: {{feld}} (Text, maskiert), {{{feld}}} (fertiges HTML), {{seite:…}}, {{link:…}},
   {{{einbetten:/assets/css/datei.css}}} bzw. .js (Datei wird verkleinert in die Seite gesetzt). */
let teilListe = null;
function einsetzbareTeile() {
  if (teilListe) return teilListe;
  teilListe = new Map();
  const nimm = (ordner, tiefe) => {
    for (const n of readdirSync(ordner).sort()) {
      const p = join(ordner, n);
      if (statSync(p).isDirectory()) { if (tiefe === 0) nimm(p, 1); continue; }
      if (!n.endsWith('.html')) continue;
      const name = n.slice(0, -5);
      if (tiefe === 0 && RAHMEN_VORLAGEN.includes(name)) continue;
      if (teilListe.has(name)) fehler(null, `Teil „${name}“ gibt es zweimal: ${rel(teilListe.get(name).datei)} und ${rel(p)}. Namen müssen eindeutig sein.`);
      teilListe.set(name, { datei: p, ordner });
    }
  };
  nimm(TEILE, 0);
  return teilListe;
}
const teilDatenCache = new Map();
function teilDaten(t, name) {
  const datei = [join(t.ordner, name + '.json'), join(t.ordner, 'daten.json')].find(existsSync);
  if (!datei) return null;
  if (!teilDatenCache.has(datei)) {
    try { teilDatenCache.set(datei, JSON.parse(readFileSync(datei, 'utf8'))); }
    catch (e) { fehler(rel(datei), `ist kein gültiges JSON (${e.message})`); }
  }
  return { daten: teilDatenCache.get(datei), datei: rel(datei) };
}
// {{{einbetten:/assets/…}}}: CSS verkleinert, JS ohne Kommentarzeilen und Einrückung
function einbetten(html, wo) {
  return html.replace(/\{\{\{einbetten:(\/[a-z0-9/._-]+\.(css|js))\}\}\}/g, (_, adresse, art) => {
    if (adresse.split('/').includes('..')) fehler(wo, `einbetten: „${adresse}“ enthält „..“. Nur Dateien unterhalb der Wurzel, z. B. /assets/js/szene.js.`);
    const pfad = join(WURZEL, adresse);
    if (!existsSync(pfad)) fehler(wo, `einbetten: Datei „${adresse}“ gibt es nicht.`);
    let inhalt = readFileSync(pfad, 'utf8');
    if (art === 'css') inhalt = verkleinere(inhalt);
    else {
      // Zeilen werden gekürzt: Vorlagen-Texte (`…`) über mehrere Zeilen würden dabei verändert, darum verboten.
      // Blockkommentare (/* … */) bleiben stehen; im eingebetteten Skript nur //-Kommentare auf eigener Zeile verwenden.
      const z = inhalt.split('\n').findIndex(zeile => (zeile.match(/`/g) || []).length % 2);
      if (z >= 0) fehler(wo, `einbetten: „${adresse}“ Zeile ${z + 1}: Vorlagen-Text mit \` über mehrere Zeilen geht beim Einbetten nicht. Bitte in eine Zeile schreiben.`);
      inhalt = inhalt.split('\n').map(z => z.trim()).filter(z => z && !z.startsWith('//')).join('\n');
    }
    if (/<\/(style|script)/i.test(inhalt)) fehler(wo, `einbetten: „${adresse}“ enthält </style> oder </script>.`);
    return inhalt;
  });
}

/* ---------- Seitenquellen finden ---------- */
function alleQuellen(ordner) {
  if (!existsSync(ordner)) return [];
  return readdirSync(ordner).sort().flatMap(n => {
    const p = join(ordner, n);
    if (statSync(p).isDirectory()) return alleQuellen(p);
    return n.endsWith('.html') ? [p] : [];
  });
}
const quellen = alleQuellen(SEITEN).map(p => {
  const pfad = relative(SEITEN, p).split(sep).join('/');           // z. B. „en/seo.html“
  let adresse = '/' + pfad.replace(/\.html$/, '');
  if (adresse.endsWith('/index')) adresse = adresse.slice(0, -5);    // „/en/index“ → „/en/“
  return { datei: p, pfad, adresse, name: 'quelle/seiten/' + pfad };
});
const gebauteAdressen = new Set(quellen.map(q => q.adresse));

/* ---------- Kopfblock lesen ---------- */
function leseKopfblock(q, text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) fehler(q.name, 'Der Kopfblock fehlt. Die Datei muss mit einer Zeile „---“ beginnen, dann folgen „schlüssel: wert“-Zeilen und wieder „---“.');
  const kopf = {};
  m[1].split(/\r?\n/).forEach((zeile, i) => {
    if (!zeile.trim() || zeile.trim().startsWith('#')) return;
    const t = zeile.match(/^([a-z-]+):\s*(.*)$/);
    if (!t) fehler(q.name, `Zeile ${i + 2} im Kopfblock ist nicht im Muster „schlüssel: wert“: ${zeile}`);
    if (!SCHLUESSEL.includes(t[1])) fehler(q.name, `unbekannter Schlüssel „${t[1]}“ im Kopfblock (Zeile ${i + 2}). Erlaubt: ${SCHLUESSEL.join(', ')}`);
    kopf[t[1]] = t[2].trim();
  });
  return { kopf, inhalt: text.slice(m[0].length), versatz: zeileVon(text, m[0].length) - 1 };
}

function pruefeWahl(q, kopf, schluessel, erlaubt, standard) {
  const w = kopf[schluessel] || standard;
  if (!erlaubt.includes(w)) fehler(q.name, `„${schluessel}: ${w}“ geht nicht. Erlaubt: ${erlaubt.join(', ')}`);
  return w;
}

/* ---------- Sitemap ----------
   sitemap.xml entsteht aus allen Quellen, die in Suchmaschinen sollen (ohne Stilproben, Fehlerseite und „index: nein“).
   Seiten der alten Website ohne Quelle stehen nicht darin; sie kommen mit ihrer Quelle dazu. Ohne Datum, damit
   zweimal bauen dasselbe ergibt. Seitenpaare Deutsch/Englisch bekommen dieselben Sprachverweise wie im Kopf
   (xhtml:link mit hreflang de, en, x-default; seit Phase 5). */
const inSitemap = [];
function sitemap() {
  const zeilen = [...inSitemap].sort((a, b) => a.adresse.localeCompare(b.adresse)).map(e => {
    const verweise = e.verweise.map(v => `\n    <xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${esc(texte.domain + v.adresse)}"/>`).join('');
    return `  <url><loc>${esc(texte.domain + e.adresse)}</loc>${verweise}${verweise ? '\n  ' : ''}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n${KENNZEICHEN} aus allen Quellen in quelle/seiten/. Nicht hier ändern. -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${zeilen.join('\n')}\n</urlset>\n`;
}

// Soll eine Seite in Suchmaschinen? Standard „nein“ für Stilproben und die Fehlerseite, sonst „ja“ (Kopfschlüssel index).
// Vorab für alle Quellen gelesen: Sprachverweise gibt es nur, wenn beide Fassungen in Suchmaschinen sollen.
const indexStandard = (q, art) => (art === 'stilprobe' || art === 'fehler' || q.pfad.startsWith('stilprobe/') ? 'nein' : 'ja');
let indexListe = null;
function indexierteAdressen() {
  if (!indexListe) indexListe = new Set(quellen.filter(q => {
    const { kopf } = leseKopfblock(q, readFileSync(q.datei, 'utf8'));
    return (kopf.index || indexStandard(q, kopf.art || 'seite')) === 'ja';
  }).map(q => q.adresse));
  return indexListe;
}

/* ---------- Eine Seite bauen ---------- */
function baueSeite(q) {
  const { kopf, inhalt: rohInhalt, versatz } = leseKopfblock(q, readFileSync(q.datei, 'utf8'));
  for (const s of ['titel', 'beschreibung']) if (!kopf[s]) fehler(q.name, `„${s}:“ fehlt im Kopfblock.`);
  const sprache = pruefeWahl(q, kopf, 'sprache', ['de', 'en'], q.pfad.startsWith('en/') ? 'en' : 'de');
  const T = texte.sprachen[sprache];
  const art = pruefeWahl(q, kopf, 'art', ARTEN, 'seite');
  const handyknopf = pruefeWahl(q, kopf, 'handyknopf', ['ja', 'nein'], art === 'kontakt' ? 'nein' : 'ja') === 'ja';
  // knoepfe: wie oft die Knopfgruppe stehen soll (Entscheidung der Leitung Phase 4: manche Seiten nur am Ende oder gar nicht)
  const knoepfeSoll = { beide: 2, ende: 1, keine: 0 }[pruefeWahl(q, kopf, 'knoepfe', ['beide', 'ende', 'keine'], 'beide')];
  // noindex als Standard für Stilproben und die Fehlerseite
  const index = pruefeWahl(q, kopf, 'index', ['ja', 'nein'], indexStandard(q, art)) === 'ja';
  const kopfFarbe = pruefeWahl(q, kopf, 'kopf', ['hell', 'dunkel'], 'hell');
  const leistung = kopf.leistung || '';
  if (leistung && !KENNUNGEN.includes(leistung)) fehler(q.name, `„leistung: ${leistung}“ ist keine Kennung. Erlaubt: ${KENNUNGEN.join(', ')}`);
  if (kopf.titel.length > 65) warne(q.name, `Titel hat ${kopf.titel.length} Zeichen (Google zeigt etwa 60).`);
  if (kopf.beschreibung.length > 160) warne(q.name, `Beschreibung hat ${kopf.beschreibung.length} Zeichen (Google zeigt etwa 155).`);

  // Adressen in der Sprache der Seite
  const seite = (schluessel, wo) => {
    if (schluessel.startsWith('/')) return schluessel;
    const s = texte.seiten[schluessel];
    if (!s) fehler(q.name, `${wo}: unbekannte Seite „${schluessel}“. Bekannt: ${Object.keys(texte.seiten).join(', ')}`);
    return s[sprache];
  };
  const kontakt = seite('kontakt');
  const link = (weg, mitLeistung = leistung) => {
    if (!WEGE.includes(weg)) fehler(q.name, `unbekannter Weg „${weg}“. Erlaubt: ${WEGE.join(', ')}`);
    return `${kontakt}?weg=${weg}` + (weg === 'anfrage' && mitLeistung ? `&leistung=${mitLeistung}` : '');
  };
  const knopf = (weg, mitLeistung) => fuelle(vorlage.knopf, {
    art: weg === 'anfrage' ? 'knopf-haupt' : 'knopf-ruhig',
    adresse: link(weg, mitLeistung), ziel: weg,
    text: weg === 'anfrage' ? T['knopf-anfrage'] : T['knopf-termin'],
  }, 'knopf.html').trim();

  // Einsetzbarer Teil aus quelle/teile/ mit Texten in der Sprache der Seite (siehe einsetzbareTeile)
  const setzeTeil = (name, opt, ort) => {
    const t = einsetzbareTeile().get(name);
    if (!t) fehler(q.name, `${ort}: unbekannter Teil „${name}“. Bekannt: ${[...TEIL_NAMEN, ...einsetzbareTeile().keys()].join(', ')}`);
    const teilName = rel(t.datei);
    for (const o of Object.keys(opt)) if (o !== 'name') fehler(q.name, `${ort}: unbekannte Angabe „${o}“ bei teil:${name}. Erlaubt: name=<name>`);
    const d = teilDaten(t, name);
    const werte = { sprache };
    const uebernimm = (felder, wo) => {
      for (const [k, v] of Object.entries(felder || {})) {
        if (k.startsWith('_')) continue;
        if (typeof v === 'string') werte[k] = v;
        else if (v && typeof v === 'object' && typeof v[sprache] === 'string') werte[k] = v[sprache];
        else fehler(d.datei, `${wo}: „${k}“ braucht Text oder { "de": "…", "en": "…" } (Sprache „${sprache}“ fehlt).`);
      }
    };
    if (d) uebernimm(d.daten.gemeinsam, 'gemeinsam');
    let eintraege = d?.daten.eintraege;
    // Die Fallstudie gibt es nur für echte Kundenprojekte („_fallstudie“: true in daten.json), nie für Designreferenzen
    if (eintraege && name === 'fallstudie') eintraege = Object.fromEntries(Object.entries(eintraege).filter(([, e]) => e._fallstudie === true));
    if (eintraege) {
      const bekannt = Object.keys(eintraege).join(', ');
      if (!opt.name) fehler(q.name, `${ort}: teil:${name} braucht einen Namen, z. B. <!-- teil:${name} name=${Object.keys(eintraege)[0]} -->. Bekannt: ${bekannt}`);
      if (!eintraege[opt.name]) fehler(q.name, `${ort}: unbekannter Name „${opt.name}“ bei teil:${name}. Bekannt: ${bekannt}`);
      uebernimm(eintraege[opt.name], opt.name);
      werte.kennung = opt.name;
    } else if (opt.name) fehler(q.name, `${ort}: teil:${name} kennt keine Namen (name=${opt.name} weglassen).`);
    const vorlageText = readFileSync(t.datei, 'utf8');
    const fehlt = [...vorlageText.matchAll(/\{\{\{?([a-z0-9-]+)\}?\}\}/g)].map(m => m[1]).find(k => !(k in werte));
    if (fehlt) fehler(q.name, `${ort}: teil:${name}${opt.name ? ' name=' + opt.name : ''} braucht das Feld „${fehlt}“, das es in ${d ? d.datei : rel(t.ordner) + '/' + name + '.json'} nicht gibt.`);
    let html = fuelle(vorlageText, werte, teilName.replace('quelle/teile/', ''))
      .replace(/\{\{(seite|link):([a-z0-9-]+)\}\}/g, (_, art, k) => esc(art === 'seite' ? seite(k, `${teilName} (eingesetzt in ${ort})`) : link(k)))
      .replace(/<!--[\s\S]*?-->/g, '');
    const rest = html.replace(/\{\{\{einbetten:[^}]*\}\}\}/g, '').match(/\{\{[^}]*\}\}|<!--\s*teil/);
    if (rest) fehler(teilName, `„${rest[0]}“ ist im Teil nicht erlaubt (erlaubt: {{feld}}, {{{feld}}}, {{seite:…}}, {{link:…}}, {{{einbetten:…}}}).`);
    return einbetten(html, teilName).trim();
  };

  // Andere Sprachfassung: aus dem Kopfblock, sonst aus der Seiten-Tabelle. Verweise nur, wenn es die Seite gibt.
  const andere = T.andere;
  let andereAdresse = null;
  if (kopf['andere-sprache'] && kopf['andere-sprache'] !== 'keine') {
    const a = kopf['andere-sprache'];
    andereAdresse = a.startsWith('/') ? a : (texte.seiten[a] || fehler(q.name, `andere-sprache: unbekannte Seite „${a}“`))[andere];
  } else if (!kopf['andere-sprache']) {
    const eintrag = Object.values(texte.seiten).find(s => s[sprache] === q.adresse);
    if (eintrag) andereAdresse = eintrag[andere];
  }
  const andereGibtEs = andereAdresse && gebauteAdressen.has(andereAdresse);
  if (andereAdresse && !andereGibtEs) andereAdresse = null;
  const menueSprache = andereAdresse || texte.seiten.start[andere];
  // Sprachverweise (hreflang) nur für Seitenpaare, die beide in Suchmaschinen sollen; x-default ist die deutsche Fassung
  const verweise = andereGibtEs && index && indexierteAdressen().has(andereAdresse) ? [
    { hreflang: sprache, adresse: q.adresse },
    { hreflang: andere, adresse: andereAdresse },
    { hreflang: 'x-default', adresse: sprache === 'de' ? q.adresse : andereAdresse },
  ] : [];
  if (index) inSitemap.push({ adresse: q.adresse, verweise });
  // Vorschaubild für das Teilen: eigenes „bild:“ oder das der Sprache (texte.json „vorschaubild“); Stilproben ohne
  const bild = kopf.bild || (art === 'stilprobe' ? '' : T.vorschaubild || '');
  if (bild && (!bild.startsWith('/') || !existsSync(join(WURZEL, bild)))) fehler(q.name, `bild: Datei „${bild}“ gibt es nicht (Adresse ab Wurzel, 1200 × 630, z. B. /assets/marke/vorschau-1200x630.png).`);

  // Pfad-Anzeige: „Leistungen=leistungen > SEO“; der letzte Eintrag ist die Seite selbst
  let pfad = [];
  if (kopf.pfad) {
    pfad = kopf.pfad.split(/\s*[>›]\s*/).map((e, i, alle) => {
      const [name, ziel] = e.split('=').map(x => x.trim());
      if (!name) fehler(q.name, `pfad: leerer Eintrag in „${kopf.pfad}“`);
      const adresse = ziel ? seite(ziel, 'pfad') : (i === alle.length - 1 ? q.adresse : fehler(q.name, `pfad: „${name}“ braucht eine Adresse (Name=adresse), nur der letzte Eintrag darf ohne sein.`));
      return { name, adresse };
    });
  }
  const pfadHtml = pfad.length ? fuelle(vorlage.pfad, {
    'pfad-name': T['pfad-name'],
    'pfad-liste': pfad.map((p, i) => i === pfad.length - 1
      ? `    <li class="pfad-eintrag" aria-current="page">${esc(p.name)}</li>`
      : `    <li class="pfad-eintrag"><a class="pfad-link" href="${esc(p.adresse)}">${esc(p.name)}</a></li>`).join('\n'),
  }, 'pfad.html') : '';

  // Inhalt: Teile einsetzen ({{seite:…}}, {{link:…}}, <!-- teil:… -->).
  // HTML-Kommentare (außer teil-Markern) sind Notizen: Marker darin zählen nicht, und sie fallen im fertigen HTML weg.
  // Geprüft wird auf einer Fassung, in der Kommentare durch Leerzeichen gleicher Länge ersetzt sind; so stimmen die Zeilennummern.
  const KOMMENTAR = /<!--(?!\s*teil:)[\s\S]*?-->/g;
  const MARKER = /<!--\s*teil:([a-z-]+)((?:\s+[a-z-]+(?:=[a-z0-9-]+)?)*)\s*-->|\{\{(seite|link):([a-z0-9-]+)\}\}/g;
  const geprueft = rohInhalt.replace(KOMMENTAR, m => m.replace(/[^\n]/g, ' '));
  const wo = stelle => `Zeile ${versatz + zeileVon(rohInhalt, stelle)}`;
  let pfadEingesetzt = false;
  const ersetze = (text, pruefen) => text.replace(MARKER, (ganz, name, optText, art, k, stelle) => {
    if (art) return esc(art === 'seite' ? seite(k, wo(stelle)) : link(k));
    const opt = Object.fromEntries(optText.trim().split(/\s+/).filter(Boolean).map(o => o.split('=')));
    if (!TEIL_NAMEN.includes(name)) {
      // Teil aus quelle/teile/ (auch im Prüf-Durchgang ganz einsetzen, damit Fehler mit Zeilennummer kommen)
      const html = setzeTeil(name, opt, wo(stelle));
      return pruefen ? ganz.replace(/[^\n]/g, ' ') : html;
    }
    for (const o of Object.keys(opt)) if (!['leistung', 'ohne-leistung'].includes(o)) fehler(q.name, `${wo(stelle)}: unbekannte Angabe „${o}“ bei teil:${name}. Erlaubt: leistung=<kennung>, ohne-leistung`);
    if (opt.leistung && !KENNUNGEN.includes(opt.leistung)) fehler(q.name, `${wo(stelle)}: „leistung=${opt.leistung}“ ist keine Kennung. Erlaubt: ${KENNUNGEN.join(', ')}`);
    if (name === 'pfad' && !pfad.length) fehler(q.name, `${wo(stelle)}: teil:pfad steht in der Seite, aber „pfad:“ fehlt im Kopfblock.`);
    if (pruefen) return ganz.replace(/[^\n]/g, ' ');
    const l = 'ohne-leistung' in opt ? '' : (opt.leistung || leistung);
    if (name === 'pfad') { pfadEingesetzt = true; return pfadHtml.trim(); }
    if (name === 'knopf-anfrage') return knopf('anfrage', l);
    if (name === 'knopf-termin') return knopf('termin');
    if (name === 'sicherheiten') return `<p class="sicherheiten">${esc(T.sicherheiten)}</p>`;
    return fuelle(vorlage.knoepfe, { 'knopf-anfrage': knopf('anfrage', l), 'knopf-termin': knopf('termin'), sicherheiten: T.sicherheiten }, 'knoepfe.html').trim();
  });
  // 1. Prüfen (Zeilennummern aus der Quelle), 2. Reste suchen, 3. Einsetzen ohne Kommentare
  const nachPruefung = ersetze(geprueft, true);
  const rest = nachPruefung.match(/\{\{[^}]*\}\}|<!--\s*teil[^>]*-->/);
  if (rest) fehler(q.name, `Zeile ${versatz + zeileVon(nachPruefung, rest.index)}: „${rest[0]}“ ist kein bekannter Marker.`);
  const knoepfeZahl = (geprueft.match(/<!--\s*teil:knoepfe\b/g) || []).length;
  let inhalt = ersetze(rohInhalt.replace(KOMMENTAR, ''), false);
  // Der runde Punkt ist ein inline-block; davor dürfte der Browser umbrechen. Letztes Wort und Punkt halten zusammen
  // (Klasse punkt-wort in grund.css, white-space: nowrap). Kein <nobr> in den Quellen nötig.
  inhalt = inhalt.replace(/(?<![^\s>])(?<!class="punkt-wort">)([^\s<>]+)(<span class="punkt">\.<\/span>)/g, '<span class="punkt-wort">$1$2</span>');
  if (/<main[\s>]/.test(inhalt)) fehler(q.name, 'Die Seitenquelle enthält <main>. Das setzt das Skript selbst; in die Quelle gehört nur der Inhalt.');
  if (/<h1[\s>]/.test(inhalt) && (inhalt.match(/<h1[\s>]/g) || []).length > 1) warne(q.name, 'mehr als eine Hauptüberschrift (<h1>).');

  // Menü: aktuelle Seite markieren (genau diese Seite: aria-current="page", ihr Bereich laut Pfad: aria-current="true")
  const bereich = pfad.length > 1 ? pfad[0].adresse : null;
  const menueListe = T.menue.map((m, i) => {
    const ziel = seite(m.seite, 'Menü in texte.json');
    const aktuell = ziel === q.adresse ? ' aria-current="page"' : (ziel === bereich ? ' aria-current="true"' : '');
    const schloss = m.kundenbereich ? '<svg class="schloss" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>' : '';
    return `        <li class="menue-eintrag"><a class="menue-link${m.kundenbereich ? ' menue-kundenbereich' : ''}" href="${esc(ziel)}"${aktuell}><span class="menue-nummer ziffern" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="menue-text">${schloss}${esc(m.text)}</span></a></li>`;
  }).join('\n');

  const fussLink = (ziel, text) => `        <li><a class="fuss-link" href="${esc(ziel)}"${ziel === q.adresse ? ' aria-current="page"' : ''}>${esc(text)}</a></li>`;
  const allgemein = {
    start: texte.seiten.start[sprache], 'logo-name': T['logo-name'],
    'knopf-anfrage': T['knopf-anfrage'], 'knopf-termin': T['knopf-termin'],
  };

  // Strukturdaten: auf der Startseite die Angaben zu webgipfel (nur belegbare Fakten aus texte.json),
  // sonst der Pfad als BreadcrumbList, mit der Startseite vorne
  let strukturdaten = '';
  const ld = daten => `<script type="application/ld+json">${JSON.stringify(daten).replaceAll('<', '\\u003c')}</script>`;
  if (art === 'start') {
    const [strasse, ort] = T.adresse;
    // Ein Unternehmen für beide Sprachen (gleiche @id und url), Texte in der Sprache der Seite
    strukturdaten = `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': texte.domain + '/#webgipfel',
      name: 'webgipfel', url: texte.domain + '/', description: T['fuss-satz'], email: T.email,
      ...(bild ? { image: texte.domain + bild } : {}),
      logo: texte.domain + '/assets/marke/apple-touch-icon.png',
      address: { '@type': 'PostalAddress', streetAddress: strasse, postalCode: ort.split(' ')[0], addressLocality: ort.split(' ').slice(1).join(' '), addressCountry: 'DE' },
      areaServed: { '@type': 'City', name: sprache === 'de' ? 'München' : 'Munich' }, foundingDate: '2024',
      founder: [{ '@type': 'Person', name: 'Maximilian Pfeiffer' }, { '@type': 'Person', name: 'Aleksandar Djukic' }],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: T['fuss-leistungen'], itemListElement: texte.leistungen.map(l => ({
        '@type': 'Offer', itemOffered: { '@type': 'Service', name: l[sprache], url: texte.domain + seite(l.kennung, 'Strukturdaten') } })) },
    }).replaceAll('<', '\\u003c')}</script>`;
    // Die Website selbst (Name der Website in Google), je Sprache
    strukturdaten += '\n' + ld({
      '@context': 'https://schema.org', '@type': 'WebSite', '@id': texte.domain + q.adresse + '#website',
      name: 'webgipfel', url: texte.domain + q.adresse, inLanguage: sprache, publisher: { '@id': texte.domain + '/#webgipfel' },
    });
  } else if (pfad.length) {
    const liste = [{ name: T.startseite, adresse: texte.seiten.start[sprache] }, ...pfad];
    strukturdaten = `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: liste.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, item: texte.domain + p.adresse })),
    }).replaceAll('<', '\\u003c')}</script>`;
  }
  // Leistungsseite: die Leistung als Service mit webgipfel als Anbieter (seit Phase 5). Nur Name, Beschreibung und
  // Adresse, keine Preise, Bewertungen oder Gebiete.
  if (art === 'leistung' && leistung) {
    const l = texte.leistungen.find(x => x.kennung === leistung);
    strukturdaten += (strukturdaten ? '\n' : '') + ld({
      '@context': 'https://schema.org', '@type': 'Service', '@id': texte.domain + q.adresse + '#leistung',
      name: l[sprache], serviceType: l[sprache], description: kopf.beschreibung, url: texte.domain + q.adresse,
      provider: { '@type': 'ProfessionalService', '@id': texte.domain + '/#webgipfel', name: 'webgipfel', url: texte.domain + '/' },
    });
  }
  // FAQ: Fragen als FAQPage, aus den Aufklappern der kleinen Fassung (details.aufklapper-klein). Fragen mit
  // data-platzhalter (ausgedacht, noch nicht geprüft) kommen nicht hinein; erst wenn Maxi sie freigibt.
  if (art !== 'stilprobe') {
    const text = s => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').replace(/\s([.,;:?])/g, '$1').trim();
    const fragen = [...inhalt.matchAll(/<details class="aufklapper aufklapper-klein"([^>]*)>([\s\S]*?)<\/details>/g)]
      .filter(m => !m[1].includes('data-platzhalter') && !m[2].includes('data-platzhalter'))
      .map(m => ({ frage: text((m[2].match(/<h3 class="aufklapper-titel">([\s\S]*?)<\/h3>/) || [])[1] || ''), antwort: text((m[2].match(/<div class="aufklapper-inhalt">([\s\S]*)<\/div>/) || [])[1] || '') }))
      .filter(f => f.frage && f.antwort);
    if (fragen.length) strukturdaten += `\n<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: fragen.map(f => ({ '@type': 'Question', name: f.frage, acceptedAnswer: { '@type': 'Answer', text: f.antwort } })),
    }).replaceAll('<', '\\u003c')}</script>`;
  }

  const sprachverweise = verweise.map(v => `<link rel="alternate" hreflang="${v.hreflang}" href="${esc(texte.domain + v.adresse)}">\n`).join('');
  const bildAdresse = bild ? esc(texte.domain + bild) : '';
  const ogBild = bild ? [
    `<meta property="og:image" content="${bildAdresse}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">', `<meta name="twitter:image" content="${bildAdresse}">`,
  ].join('\n') + '\n' : '';
  // css: lädt blockierend (für den ersten Bildschirm), css-spaet: wie seite.css, ohne die erste Anzeige aufzuhalten
  const cssDateien = schluessel => (kopf[schluessel] || '').split(',').map(s => s.trim()).filter(Boolean).map(c => {
    if (!c.startsWith('/') || !existsSync(join(WURZEL, c))) fehler(q.name, `${schluessel}: Datei „${c}“ gibt es nicht (Adresse ab Wurzel, z. B. /assets/css/start.css oder /assets/js/seiten/kontakt.js).`);
    return `${esc(c)}?v=${hash(readFileSync(join(WURZEL, c), 'utf8'))}`;
  });
  const extraCss = cssDateien('css').map(a => `\n<link rel="stylesheet" href="${a}">`).join('')
    + cssDateien('css-spaet').map(a => `\n<link rel="stylesheet" href="${a}" media="print" onload="this.media='all'">\n<noscript><link rel="stylesheet" href="${a}"></noscript>`).join('');
  // js: seiteneigenes Skript (seit Korrektur Phase 4), lädt mit defer nach site.js; die Prüfsumme ersetzt ?v= von Hand
  const extraJs = cssDateien('js').map(a => `\n<script src="${a}" defer></script>`).join('');

  const kopfHtml = fuelle(vorlage.kopf, {
    titel: kopf.titel, beschreibung: kopf.beschreibung, locale: T.locale,
    kanonisch: texte.domain + q.adresse,
    robots: index ? '' : '<meta name="robots" content="noindex">\n',
    sprachverweise,
    'og-locale-andere': andereGibtEs ? `<meta property="og:locale:alternate" content="${esc(texte.sprachen[andere].locale)}">\n` : '',
    'og-bild': ogBild,
    'css-kritisch': cssKritisch, 'css-spaeter': CSS_ADRESSE, js: JS_ADRESSE,
    strukturdaten,
  }, 'kopf.html').trim() + extraCss + extraJs;

  const kopfzeile = fuelle(vorlage.kopfzeile, {
    ...allgemein, sprunglink: T.sprunglink, 'kopf-klasse': kopfFarbe === 'dunkel' ? ' dunkel' : '',
    'menue-wort': T['menue-wort'], 'menue-schliessen': T['menue-schliessen'], 'menue-name': T['menue-name'], 'menue-nav': T['menue-nav'],
    'menue-liste': menueListe, 'menue-knopf': knopf('anfrage', leistung),
    'andere-adresse': menueSprache, andere, 'andere-name': T['andere-name'],
  }, 'kopfzeile.html').trim();

  const fuss = fuelle(vorlage.fuss, {
    ...allgemein, 'fuss-satz': T['fuss-satz'],
    'fuss-leistungen': T['fuss-leistungen'], 'fuss-webgipfel': T['fuss-webgipfel'], 'fuss-kontakt': T['fuss-kontakt'], 'fuss-rechtliches': T['fuss-rechtliches'],
    'fuss-leistungen-liste': texte.leistungen.map(l => fussLink(seite(l.kennung, 'Leistungen in texte.json'), l[sprache])).join('\n'),
    'fuss-webgipfel-liste': T['fuss-webgipfel-links'].map(l => fussLink(seite(l.seite, 'Fuß in texte.json'), l.text)).join('\n'),
    'link-anfrage': link('anfrage'), 'link-termin': link('termin'), email: T.email,
    adresse: T.adresse.map(esc).join('<br>'),
    impressum: T.impressum, datenschutz: T.datenschutz, 'cookie-einstellungen': T['cookie-einstellungen'], 'ihr-projekt': T['ihr-projekt'], copyright: T.copyright,
    'impressum-adresse': seite('impressum'), 'datenschutz-adresse': seite('datenschutz'), 'ihr-projekt-adresse': seite('ihr-projekt'),
    // Ohne JavaScript gibt es kein Menü: Sprachwechsel, Leistungen und Assistent stehen dann im Fuß (Phase 6)
    'andere-adresse': menueSprache, andere, 'andere-name': T['andere-name'],
    'leistungen-adresse': seite('leistungen'), 'leistungen-name': T.menue.find(m => m.seite === 'leistungen').text,
    'assistent-adresse': seite('assistent'), 'assistent-name': T.menue.find(m => m.seite === 'assistent').text,
  }, 'fuss.html').trim();

  const handy = handyknopf ? fuelle(vorlage.handyknopf, { 'knopf-anfrage': knopf('anfrage', leistung) }, 'handyknopf.html').trim() + '\n' : '';

  let html = fuelle(vorlage.seite, {
    sprache, art, kopf: kopfHtml, kopfzeile, fuss, handyknopf: handy,
    pfad: pfad.length && !pfadEingesetzt ? pfadHtml.trim() + '\n' : '',
    inhalt: inhalt.trim(),
  }, 'seite.html');
  html = html.replace('<!doctype html>\n', `<!doctype html>\n${KENNZEICHEN} aus ${q.name}. Nicht hier ändern, sondern in der Quelle. -->\n`);
  if (handyknopf) html = html.replace('<html ', '<html data-mit-handyknopf ');

  // Hinweise (brechen nicht ab): fehlende Pfad-Anzeige, fehlende Knöpfe, doppelte id, Bilder ohne alt
  const startseite = q.adresse === texte.seiten.start.de || q.adresse === texte.seiten.start.en;
  if (!startseite && !pfad.length && !['fehler', 'stilprobe'].includes(art)) warne(q.name, 'Unterseite ohne „pfad:“ im Kopfblock (Pfad-Anzeige fehlt).');
  if (knoepfeZahl !== knoepfeSoll && !['recht', 'fehler', 'stilprobe', 'kontakt'].includes(art)) warne(q.name, `<!-- teil:knoepfe --> steht ${knoepfeZahl}-mal in der Seite, erwartet ${knoepfeSoll}-mal (Kopfblock „knoepfe:“ beide, ende oder keine).`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  const doppelt = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  if (doppelt.length) warne(q.name, `doppelte id: ${doppelt.join(', ')}`);
  const ohneAlt = (html.match(/<img\b(?![^>]*\salt=)[^>]*>/g) || []).length;
  if (ohneAlt) warne(q.name, `${ohneAlt} Bild(er) ohne alt-Angabe (Schmuck: alt="").`);
  return html.replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n');
}

/* ---------- Platzhalter auflisten ---------- */
function platzhalter() {
  let n = 0;
  // Seitenquellen und einsetzbare Teile (z. B. die Fallstudien-Karte)
  const teile = [...einsetzbareTeile().values()].map(t => ({ datei: t.datei, name: rel(t.datei) }));
  for (const q of [...quellen, ...teile]) {
    const text = readFileSync(q.datei, 'utf8');
    // Nur das Element selbst zählt; der Auszug danach wird nicht verbraucht, sonst fielen nahe Treffer weg
    for (const m of text.matchAll(/<([a-z0-9-]+)\b[^>]*\bdata-platzhalter(?:="([^"]*)")?[^>]*>/gi)) {
      const nach = text.slice(m.index + m[0].length, m.index + m[0].length + 160);
      const auszug = nach.replace(/<[^>]*>?/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 70);
      console.log(`${q.name}:${zeileVon(text, m.index)}  <${m[1]}>  ${m[2] ? '„' + m[2] + '“  ' : ''}${auszug}`);
      n++;
    }
  }
  console.log(n ? `\n${n} Platzhalter. Live geht die Seite erst, wenn diese Liste leer ist (Neuaufbau/Platzhalter.md).` : 'Keine Platzhalter gefunden.');
}

/* ---------- Ablauf ---------- */
const args = process.argv.slice(2);
const bekannt = ['--pruefen', '--platzhalter', '--verweise', '--ersetzen', '--hilfe', '-h'];
try {
  // Nur das Wort direkt nach --ersetzen darf eine alte Seite freigeben; jede andere Angabe bricht ab.
  const ersetzen = new Set();
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--ersetzen') {
      const ziel = args[i + 1];
      if (!ziel || ziel.startsWith('-')) fehler(null, '--ersetzen braucht direkt danach den Namen der Seite, z. B. --ersetzen seo.html');
      ersetzen.add(ziel.replace(/^\//, ''));
      i++;
    } else if (!bekannt.includes(a)) fehler(null, `unbekannte Angabe „${a}“. Möglich: --pruefen, --platzhalter, --verweise, --ersetzen <datei>, --hilfe`);
  }
  if (args.includes('--hilfe') || args.includes('-h')) {
    console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split("\n").slice(1, 10).map(z => z.replace(/^\/\/ ?/, '')).join('\n'));
    process.exit(0);
  }
  if (args.includes('--platzhalter')) { platzhalter(); process.exit(0); }
  const pruefen = args.includes('--pruefen');
  if (!quellen.length) fehler(null, 'keine Seitenquellen in quelle/seiten/ gefunden.');
  ladeAlles();

  const ergebnis = [{ ziel: CSS_SPAETER, html: cssSpaeterDatei, name: 'CSS' }];
  for (const q of quellen) ergebnis.push({ ziel: q.pfad, html: baueSeite(q), name: q.name });
  ergebnis.push({ ziel: 'sitemap.xml', html: sitemap(), name: 'Sitemap' });

  // --verweise: Wohin führen die internen Links der echten Seiten (ohne Stilproben)? Neue Seite, alte Seite oder nichts
  if (args.includes('--verweise')) {
    const art = a => {
      if (gebauteAdressen.has(a)) return 'neu';
      const d = join(WURZEL, a);
      if (a.startsWith('/referenzen/')) return existsSync(join(d, 'index.html')) || existsSync(d + '.html') ? 'ref' : 'fehlt';
      if (a !== '/' && (existsSync(d + '.html') || existsSync(join(d, 'index.html')) || (existsSync(d) && statSync(d).isFile()))) return 'alt';
      return 'fehlt';
    };
    const liste = new Map();
    for (const e of ergebnis) {
      if (e.name === 'CSS' || e.name === 'Sitemap' || e.ziel.startsWith('stilprobe/')) continue;
      for (const m of e.html.matchAll(/href="(\/[^"#?]*)/g)) {
        const a = m[1];
        if (a.startsWith('/assets/')) continue;
        if (!liste.has(a)) liste.set(a, { art: art(a), seiten: new Set() });
        liste.get(a).seiten.add(e.ziel);
      }
    }
    const sortiert = [...liste].sort((x, y) => x[1].art.localeCompare(y[1].art) || x[0].localeCompare(y[0]));
    for (const [a, v] of sortiert) console.log(`${v.art.padEnd(5)}  ${a}  (in ${[...v.seiten].join(', ')})`);
    const zahl = k => sortiert.filter(([, v]) => v.art === k).length;
    console.log(`\n${zahl('neu')} neue Seiten, ${zahl('ref')} Referenzseiten, ${zahl('alt')} alte Seiten (alter Inhalt), ${zahl('fehlt')} ohne Ziel. Live erst, wenn nichts mehr fehlt und keine alte Seite mehr verlinkt ist.`);
    process.exit(0);
  }

  // Erst alles prüfen, dann schreiben: Seiten der alten Website bleiben unberührt
  for (const e of ergebnis) {
    const pfad = join(WURZEL, e.ziel);
    e.alt = existsSync(pfad) ? readFileSync(pfad, 'utf8') : null;
    if (e.alt !== null && !['CSS', 'Sitemap'].includes(e.name) && !e.alt.includes(KENNZEICHEN) && !ersetzen.has(e.ziel))
      fehler(e.name, `Das Ziel „${e.ziel}“ ist eine Seite der alten Website und wird nicht überschrieben. Wenn sie bewusst ersetzt werden soll: node werkzeug/bauen.mjs --ersetzen ${e.ziel}`);
  }
  let anders = 0;
  for (const { ziel, html, name, alt } of ergebnis) {
    const pfad = join(WURZEL, ziel);
    if (alt === html) continue;
    anders++;
    if (pruefen) { console.log(`${alt === null ? 'fehlt' : 'veraltet'}: ${ziel}  (Quelle: ${name})`); continue; }
    mkdirSync(dirname(pfad), { recursive: true });
    writeFileSync(pfad, html);
    console.log(`geschrieben: ${ziel}`);
  }
  // Gebaute Seiten (mit Kennzeile), zu denen es keine Quelle mehr gibt
  const ziele = new Set(quellen.map(q => q.pfad));
  const AUSLASSEN = new Set(['node_modules', '.git', 'quelle', 'werkzeug', 'planung', 'referenzen', 'archiv', '.scratch', 'Bilder Webgipfel', 'assets', 'api', 'supabase', 'brag-output', '.impeccable', '.vercel']);
  const suche = ordner => readdirSync(ordner, { withFileTypes: true }).flatMap(e => {
    const p = join(ordner, e.name);
    if (e.isDirectory()) return AUSLASSEN.has(e.name) ? [] : suche(p);
    return e.name.endsWith('.html') ? [p] : [];
  });
  for (const p of suche(WURZEL)) {
    const r = rel(p);
    if (ziele.has(r)) continue;
    if (readFileSync(p, 'utf8').slice(0, 300).includes(KENNZEICHEN)) warne(r, 'gebaute Seite ohne Quelle (Quelle gelöscht oder umbenannt?). Bitte prüfen und von Hand nach ~/Archiv verschieben.');
  }
  for (const w of warnungen) console.log('Hinweis: ' + w);
  if (pruefen) {
    console.log(anders ? `\n${anders} Datei(en) passen nicht zu den Quellen. Bauen mit: node werkzeug/bauen.mjs` : `Alles aktuell (${ergebnis.length} Dateien geprüft).`);
    process.exit(anders ? 1 : 0);
  }
  console.log(anders ? `Fertig: ${anders} Datei(en) neu geschrieben, ${ergebnis.length - anders} unverändert.` : `Fertig: alles war schon aktuell (${ergebnis.length} Dateien).`);
} catch (e) {
  if (e instanceof Fehler) { console.error('Fehler: ' + e.message); process.exit(1); }
  throw e;
}
