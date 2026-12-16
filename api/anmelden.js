/**
 * Kundenbereich „Ihr Projekt": Anmeldung und Projektstand
 * --------------------------------------------------------
 * Gegenstück zum Formular auf /ihr-projekt (Quelle quelle/seiten/ihr-projekt.html,
 * Verhalten assets/js/seiten/ihr-projekt.js) und zur englischen Seite /en/your-project.
 * (Das Login-Fenster der alten Seite, assets/site.js, liegt seit Phase 6 im Archiv.)
 *
 * Prüft Benutzername und Passwort eines Kunden. Die Zugänge liegen in der
 * Supabase-Tabelle „kunden" (supabase/kundenbereich.sql), der Projektstand in
 * denselben Zeilen (supabase/kundenbereich-projektstand.sql, Anleitung in
 * supabase/LIESMICH-kundenbereich.md). Geprüft wird in der Datenbank mit
 * kunden_anmelden(): bcrypt-Vergleich, gleiche Antwort für unbekannten Benutzer
 * und falsches Passwort, nach 8 Fehlversuchen 15 Minuten Sperre. Gespeichert wird
 * hier nichts, es wird kein Cookie gesetzt und keine Sitzung angelegt.
 *
 * Anfrage:  POST, als JSON oder als normales Formular (ohne JavaScript):
 *             { username, password, webseite?, sprache?, ansicht? }
 *           webseite ist der Honigtopf und muss leer sein; sprache ("de" | "en")
 *           wählt die Sprache der Seiten ohne JavaScript und der Schrittnamen.
 *           ansicht = "stand" schickt die neue Seite: Dann ist auch ein Zugang ohne
 *           Vorschau-Adresse ein Erfolg (Stand ohne Link), und ohne JavaScript kommt
 *           eine Seite mit dem Stand statt der Weiterleitung zur Vorschau.
 *
 * Antwort mit „Accept: application/json":
 *             200 { ok: true, ziel, name, stand }   ziel ist "" ohne Vorschau (nur mit ansicht)
 *             401 { ok: false, fehler: "zugang" }      Benutzername oder Passwort falsch
 *             (gesperrt antwortet seit Phase 6 wie „zugang“ mit 401, damit niemand erkennt, ob es einen Benutzer gibt)
 *             403 { ok: false, fehler: "inaktiv" }     Zugang abgeschaltet
 *             409 { ok: false, fehler: "kein-ziel" }   Vorschau fehlt (nur ohne ansicht, wie bisher)
 *             400 eingabe · 403 herkunft · 405 methode · 429 limit · 503 technik
 *           stand ist null (nichts eingetragen) oder
 *             { ablauf, schritt, schritte: [vier Namen | leer bei Betreuung], zeile, geaendert_am }
 *           Bei "technik" steht der Grund (z. B. "datenbank-fehlt") nur im Vercel-Log, nie in der Antwort.
 *           Ohne JavaScript: Erfolg leitet mit 303 zur Vorschau weiter (alte Seiten) oder
 *           zeigt den Stand (ansicht = stand); sonst kommt eine kurze Seite mit dem Grund
 *           und einem Weg zurück.
 *
 * Umgebungsvariablen (dieselben wie beim KI-Assistenten, in Vercel gesetzt):
 *   SUPABASE_URL               Adresse des Supabase-Projekts
 *   SUPABASE_SERVICE_ROLE_KEY  geheimer Server-Schlüssel (sb_secret_… oder eyJ…)
 */

const crypto = require("crypto");
const meldung = require("./_meldung.js");  // Fehler-Meldung per Mail, gebündelt (Phase 5)

/* Notbremse je Serverinstanz, zusätzlich zur Sperre je Zugang in der Datenbank.
   Instanzen teilen sich keinen Speicher; die Adresse bleibt im Arbeitsspeicher
   und wird nirgends gespeichert oder protokolliert. */
const FENSTER_MS = 15 * 60 * 1000;
const JE_BESUCHER = 20;
const JE_INSTANZ = 300;
const ZEITLIMIT_MS = 6000;

/* =====================================================================
   Supabase (wie in api/frage.js: REST-Schnittstelle mit fetch, Schlüssel
   von Einfügefehlern befreit, nur Protokoll und Host der Adresse zählen)
   ===================================================================== */
const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};
const supabaseSchluessel = () => putze(process.env.SUPABASE_SERVICE_ROLE_KEY);

/* Ruft kunden_anmelden() auf. Ergebnis: das JSON der Datenbank oder
   { status: "technik", grund } – die Funktion wirft nie. */
async function pruefeInDatenbank(benutzer, passwort) {
  if (!supabaseUrl() || !supabaseSchluessel()) return { status: "technik", grund: "supabase-fehlt" };
  const abbruch = new AbortController();
  const zeit = setTimeout(() => abbruch.abort(), ZEITLIMIT_MS);
  try {
    // Der Schlüssel geht im Kopf „apikey" mit; nur der alte service_role-Schlüssel
    // (ein JWT) zusätzlich als Bearer.
    const kopf = { apikey: supabaseSchluessel(), "Content-Type": "application/json" };
    if (supabaseSchluessel().startsWith("eyJ")) kopf.Authorization = "Bearer " + supabaseSchluessel();
    const res = await handler.abruf(supabaseUrl() + "/rest/v1/rpc/kunden_anmelden", {
      method: "POST",
      headers: kopf,
      body: JSON.stringify({ p_benutzer: benutzer, p_passwort: passwort }),
      signal: abbruch.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      // 404: Die Funktion gibt es nicht, supabase/kundenbereich.sql wurde noch nicht ausgeführt.
      const grund = res.status === 404 ? "datenbank-fehlt" : "supabase-" + res.status;
      // Nur Status und Fehlercode ins Log, keine Inhalte (wie in api/frage.js)
      const code = (text.match(/"code"\s*:\s*"([^"]{1,20})"/) || [])[1] || "";
      console.error("Kundenbereich: Supabase meldet einen Fehler:", res.status, code);
      return { status: "technik", grund };
    }
    const daten = await res.json();
    return daten && typeof daten.status === "string" ? daten : { status: "technik", grund: "antwort-unklar" };
  } catch (e) {
    console.error("Kundenbereich: Supabase nicht erreichbar:", e && (e.name === "AbortError" ? "zeitlimit" : e.message));
    return { status: "technik", grund: "verbindung" };
  } finally {
    clearTimeout(zeit);
  }
}

/* =====================================================================
   Projektstand: Namen der Schritte wie auf /ablauf (Gesamtplan 9).
   Betreuung läuft monatlich und hat keine Schritte.
   ===================================================================== */
const SCHRITTE = {
  de: {
    website: ["Erstgespräch und Analyse", "Konzept und Design", "Entwicklung", "Launch"],
    seo: ["Erstgespräch und Analyse", "Konzept", "Umsetzung", "Überprüfung"],
    werbeanzeigen: ["Erstgespräch", "Einrichtung", "Laufen und optimieren", "Auswertung"],
    ki: ["Erstgespräch und Analyse", "Konzept", "Umsetzung", "Start und Betreuung"],
    betreuung: [],
  },
  en: {
    website: ["Initial consultation and analysis", "Concept and design", "Development", "Launch"],
    seo: ["Initial consultation and analysis", "Concept", "Implementation", "Review"],
    werbeanzeigen: ["Initial consultation", "Setup", "Running and optimising", "Reporting"],
    ki: ["Initial consultation and analysis", "Concept", "Implementation", "Launch and care"],
    betreuung: [],
  },
};

/* Macht aus der Angabe der Datenbank einen geprüften Stand oder null (nichts eingetragen).
   Alles wird geprüft, auch wenn es aus der eigenen Datenbank kommt. */
function standVon(roh, sprache) {
  if (!roh || typeof roh !== "object") return null;  // SQL zum Projektstand noch nicht ausgeführt
  const namen = SCHRITTE[sprache] || SCHRITTE.de;
  const ablauf = Object.prototype.hasOwnProperty.call(namen, roh.ablauf) ? roh.ablauf : "website";
  const schritt = ablauf !== "betreuung" && Number.isInteger(roh.schritt) && roh.schritt >= 1 && roh.schritt <= 4 ? roh.schritt : null;
  let zeile = typeof roh.zeile === "string" ? roh.zeile.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim() : "";
  if (zeile.length > 200) zeile = zeile.slice(0, 200);
  const zeit = typeof roh.geaendert_am === "string" ? new Date(roh.geaendert_am) : null;
  const geaendertAm = zeit && !Number.isNaN(zeit.getTime()) ? zeit.toISOString() : null;
  if (ablauf !== "betreuung" && !schritt && !zeile) return null;
  return { ablauf, schritt, schritte: namen[ablauf], zeile: zeile || null, geaendert_am: geaendertAm };
}

/* =====================================================================
   Anfrage
   ===================================================================== */
const zugriffe = new Map();  // Besucher -> Zeitpunkte seiner Versuche
let alleZugriffe = [];

function zuViele(besucher, jetzt) {
  const ab = jetzt - FENSTER_MS;
  // Abgelaufene Einträge bei jedem Aufruf entfernen: Nichts bleibt länger als das Fenster im Speicher.
  for (const [wer, zeiten] of zugriffe) if (!zeiten.some((t) => t > ab)) zugriffe.delete(wer);
  alleZugriffe = alleZugriffe.filter((t) => t > ab);
  const eigene = (zugriffe.get(besucher) || []).filter((t) => t > ab);
  if (alleZugriffe.length >= JE_INSTANZ || eigene.length >= JE_BESUCHER) {
    zugriffe.set(besucher, eigene);
    return true;
  }
  eigene.push(jetzt);
  alleZugriffe.push(jetzt);
  zugriffe.set(besucher, eigene);
  return false;
}

/* Die Adresse dient nur der Begrenzung. Im Speicher steht nur ein HMAC mit einem Zufallswert
   dieser Instanz (wie in api/kontakt.js), nie die Adresse im Klartext. */
const SALZ = crypto.randomBytes(32);
/* IPv6: Ein Anschluss hat meist ein ganzes /64-Netz. Gezählt wird darum das Netz,
   nicht die einzelne Adresse (sonst umgeht jede neue Adresse die Grenze). */
function netzVon(adresse) {
  let a = String(adresse).trim().split("%")[0];
  if (/^::ffff:\d+\.\d+\.\d+\.\d+$/i.test(a)) return a.slice(7);
  if (!a.includes(":")) return a;
  const [vorne, hinten] = a.split("::");
  const v = vorne ? vorne.split(":") : [];
  const h = hinten === undefined ? null : (hinten ? hinten.split(":") : []);
  const gruppen = h === null ? v : [...v, ...Array(Math.max(8 - v.length - h.length, 0)).fill("0"), ...h];
  return gruppen.slice(0, 4).map((g) => (parseInt(g, 16) || 0).toString(16)).join(":") + "::/64";
}
function besucherVon(req) {
  const weitergereicht = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const adresse = netzVon(req.headers["x-real-ip"] || weitergereicht || (req.socket && req.socket.remoteAddress) || "unbekannt");
  return crypto.createHmac("sha256", SALZ).update(adresse).digest("hex").slice(0, 24);
}

/* Nur die eigene Seite darf anmelden (wie in api/frage.js) */
function vonEigenerSeite(req) {
  if (req.headers["sec-fetch-site"] === "same-origin") return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try { return !!req.headers.origin && new URL(req.headers.origin).host === host; }
  catch { return false; }
}

/* Inhalt der Anfrage: Vercel liefert JSON und Formulare schon ausgelesen; sonst
   (etwa bei anderen Servern) wird der Strom selbst gelesen, höchstens 8 KB. */
async function liesKoerper(req) {
  let roh;
  try { roh = req.body; } catch { return {}; }  // Vercel wirft bei kaputtem JSON schon beim Lesen
  if (roh === undefined) {
    roh = await new Promise((fertig) => {
      let inhalt = "";
      req.on("data", (stueck) => { inhalt += stueck; if (inhalt.length > 8192) { inhalt = ""; req.destroy(); } });
      req.on("end", () => fertig(inhalt));
      req.on("close", () => fertig(inhalt));
      req.on("error", () => fertig(""));
    });
  }
  if (Buffer.isBuffer(roh)) roh = roh.toString("utf8");
  if (roh && typeof roh === "object") return roh;
  if (typeof roh !== "string" || !roh) return {};
  try { const daten = JSON.parse(roh); return daten && typeof daten === "object" ? daten : {}; }
  catch { return Object.fromEntries(new URLSearchParams(roh)); }
}

const feld = (wert, max) => (typeof wert === "string" && wert.length <= max ? wert : "");

/* Nur https-Adressen werden als Ziel ausgeliefert */
function sicheresZiel(ziel) {
  try { const url = new URL(ziel); return url.protocol === "https:" ? url.href : ""; }
  catch { return ""; }
}

/* =====================================================================
   Antworten
   ===================================================================== */
const STATUS = { zugang: 401, gesperrt: 423, inaktiv: 403, "kein-ziel": 409, eingabe: 400, herkunft: 403, methode: 405, limit: 429, technik: 503 };

/* Texte der Seiten ohne JavaScript. Jede Meldung sagt, was zu tun ist.
   Die Seite mit JavaScript hat dieselben Texte in assets/js/seiten/ihr-projekt.js. */
const MELDUNG = {
  de: {
    zugang: "Benutzername oder Passwort stimmt nicht. Bitte prüfen Sie beides und achten Sie beim Passwort auf Groß- und Kleinschreibung. Nach mehreren falschen Versuchen ist die Anmeldung 15 Minuten gesperrt.",
    gesperrt: "Nach mehreren falschen Versuchen ist Ihr Zugang für 15 Minuten gesperrt. Bitte versuchen Sie es danach noch einmal.",
    inaktiv: "Ihr Zugang ist nicht mehr aktiv. Wenn Sie ihn wieder brauchen, schreiben Sie an webgipfel51@gmail.com.",
    "kein-ziel": "Ihr Zugang ist eingerichtet, die Vorschau Ihres Projekts ist aber noch nicht freigeschaltet. webgipfel meldet sich, sobald es etwas zu sehen gibt.",
    eingabe: "Bitte geben Sie Benutzername und Passwort ein.",
    herkunft: "Bitte melden Sie sich direkt auf webgipfel.com unter „Ihr Projekt“ an.",
    methode: "Bitte melden Sie sich über das Formular unter „Ihr Projekt“ an.",
    limit: "Zu viele Anmeldeversuche in kurzer Zeit. Bitte warten Sie 15 Minuten und versuchen Sie es dann noch einmal.",
    technik: "Die Anmeldung klappt gerade nicht. Bitte versuchen Sie es in ein paar Minuten noch einmal oder schreiben Sie an webgipfel51@gmail.com.",
    titel: "Ihr Projekt", zurueck: "Zurück zur Anmeldung", fehlerTitel: "Die Anmeldung hat nicht geklappt.",
    stand: "Stand vom", vorschau: "Vorschau Ihrer Seite öffnen", abmelden: "Abmelden",
    leer: "Für Ihr Projekt ist noch kein Stand eingetragen. webgipfel trägt ihn ein, sobald der erste Schritt läuft.",
    betreuung: "Betreuung und Hosting laufen Monat für Monat.",
    ohneVorschau: "Eine Vorschau Ihrer Seite gibt es noch nicht. webgipfel schaltet sie frei, sobald es etwas zu sehen gibt.",
    projekt: "Ihr Projekt", aktuell: "aktueller Schritt", schritte: "Schritte Ihres Projekts",
  },
  en: {
    zugang: "The username or password is incorrect. Please check both; the password is case-sensitive. After several failed attempts, login is locked for 15 minutes.",
    gesperrt: "After several failed attempts, your account is locked for 15 minutes. Please try again after that.",
    inaktiv: "Your account is no longer active. If you need it again, write to webgipfel51@gmail.com.",
    "kein-ziel": "Your account is set up, but the preview of your project is not available yet. webgipfel will get in touch as soon as there is something to see.",
    eingabe: "Please enter your username and password.",
    herkunft: "Please log in directly on webgipfel.com under “Your project”.",
    methode: "Please log in using the form under “Your project”.",
    limit: "Too many login attempts in a short time. Please wait 15 minutes and try again.",
    technik: "Logging in is not possible right now. Please try again in a few minutes or write to webgipfel51@gmail.com.",
    titel: "Your project", zurueck: "Back to login", fehlerTitel: "Login failed.",
    stand: "Status as of", vorschau: "Open the preview of your site", abmelden: "Log out",
    leer: "No status has been entered for your project yet. webgipfel will add it as soon as work starts.",
    betreuung: "Care and hosting run month by month.",
    ohneVorschau: "There is no preview of your site yet. webgipfel will make it available as soon as there is something to see.",
    projekt: "Your project", aktuell: "current step", schritte: "Steps of your project",
  },
};

const symbol = (id) => `<svg class="symbol" aria-hidden="true" focusable="false"><use href="/assets/symbol/symbole.svg#${id}"/></svg>`;
const maskiere = (text) => String(text).replace(/[&<>"']/g, (z) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]));

function datumText(iso, sprache) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(sprache === "en" ? "en-GB" : "de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(new Date(iso));
  } catch { return ""; }
}

function antworteJson(res, status, inhalt) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(inhalt));
}

/* Ohne JavaScript: kurze, eigenständige Seite im Design der Website (Werte und
   Bausteine als CSS-Dateien, kein Skript). */
function seitenRahmen(sprache, inhalt) {
  const t = MELDUNG[sprache] || MELDUNG.de;
  const css = ["werte", "grund", "geruest", "bausteine", "seiten/ihr-projekt"]
    .map((name) => `<link rel="stylesheet" href="/assets/css/${name}.css">`).join("");
  return `<!doctype html><html lang="${sprache === "en" ? "en" : "de"}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${t.titel} | webgipfel</title><link rel="icon" href="/assets/marke/favicon.svg" type="image/svg+xml">${css}</head>
<body><main id="inhalt"><section class="abschnitt weiss s-ihr-projekt-ohne-skript"><div class="breite stapel">${inhalt}</div></section></main></body></html>`;
}

function antworteSeite(res, status, html) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(html);
}

function fehlerSeite(fehler, sprache) {
  const t = MELDUNG[sprache] || MELDUNG.de;
  const zurueck = sprache === "en" ? "/en/your-project" : "/ihr-projekt";
  return seitenRahmen(sprache, `<header class="abschnittskopf"><h1 class="h2">${t.titel}</h1></header>
<div class="meldung meldung-fehler" role="alert">${symbol("hinweis")}<div><p class="meldung-titel">${t.fehlerTitel}</p><p>${maskiere(t[fehler] || t.technik)}</p></div></div>
<p><a href="${zurueck}">${t.zurueck}</a></p>`);
}

/* Stand als HTML (Baustein Schritte, der aktuelle mit aria-current) */
function standSeite(name, ziel, stand, sprache) {
  const t = MELDUNG[sprache] || MELDUNG.de;
  const zurueck = sprache === "en" ? "/en/your-project" : "/ihr-projekt";
  let teile = `<header class="abschnittskopf"><p class="label">${t.projekt}</p><h1 class="h2">${maskiere(name || t.projekt)}</h1></header>`;
  if (!stand) {
    teile += `<p class="vorspann">${t.leer}</p>`;
  } else if (stand.schritt && stand.schritte.length === 4) {
    // Vier Schritte, der aktuelle mit aria-current und der kurzen Zeile darunter (wie die Seite mit JavaScript)
    teile += `<ol class="schritte s-ihr-projekt-schritte" aria-label="${t.schritte}">` + stand.schritte.map((titel, i) => {
      const nr = i + 1;
      const jetzt = nr === stand.schritt;
      const art = nr < stand.schritt ? ' class="schritt ist-erledigt"' : jetzt ? ' class="schritt" aria-current="step"' : ' class="schritt"';
      return `<li${art}><span class="schritt-nummer" aria-hidden="true">0${nr}</span><h2 class="schritt-titel">${maskiere(titel)}${jetzt ? `<span class="nur-vorlesen"> (${t.aktuell})</span>` : ""}</h2>`
        + (jetzt && stand.zeile ? `<p class="schritt-text">${maskiere(stand.zeile)}</p>` : "") + "</li>";
    }).join("") + "</ol>";
  } else {
    // Betreuung (ohne Schritte) oder nur eine Zeile
    const satz = [stand.ablauf === "betreuung" ? t.betreuung : "", stand.zeile ? maskiere(stand.zeile) : ""].filter(Boolean).join(" ");
    teile += `<p class="vorspann">${satz || t.leer}</p>`;
  }
  if (stand) {
    const datum = datumText(stand.geaendert_am, sprache);
    if (datum) teile += `<p class="klein nebentext">${t.stand} <time datetime="${maskiere(stand.geaendert_am)}">${maskiere(datum)}</time></p>`;
  }
  teile += ziel
    ? `<p><a class="pfeillink" href="${maskiere(ziel)}" rel="noopener noreferrer"><span class="rollen"><span data-text="${t.vorschau}">${t.vorschau}</span></span>${symbol("pfeil-schraeg")}</a></p>`
    : `<p>${t.ohneVorschau}</p>`;
  teile += `<p><a href="${zurueck}">${t.abmelden}</a></p>`;
  return seitenRahmen(sprache, teile);
}

async function handler(req, res) {
  const willJson = /application\/json/i.test(String(req.headers.accept || "")) || /application\/json/i.test(String(req.headers["content-type"] || ""));
  let sprache = "de";
  const scheitere = (fehler, extra = {}) => (willJson
    ? antworteJson(res, STATUS[fehler] || 503, { ok: false, fehler, ...extra })
    : antworteSeite(res, STATUS[fehler] || 503, fehlerSeite(fehler, sprache)));

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return scheitere("methode");
  }
  if (!vonEigenerSeite(req)) return scheitere("herkunft");

  const daten = await liesKoerper(req);
  if (daten.sprache === "en") sprache = "en";
  const mitStand = daten.ansicht === "stand";

  // Honigtopf: Menschen sehen das Feld nicht. Bots bekommen eine schlichte Absage.
  if (typeof daten.webseite === "string" && daten.webseite.trim() !== "") return scheitere("zugang");

  const benutzer = feld(daten.username, 64).trim();
  const passwort = feld(daten.password, 200);
  if (!benutzer || !passwort) return scheitere("eingabe");

  if (zuViele(besucherVon(req), Date.now())) return scheitere("limit");

  const ergebnis = await pruefeInDatenbank(benutzer, passwort);
  switch (ergebnis.status) {
    case "ok":
    case "kein-ziel": {
      const ziel = ergebnis.status === "ok" ? sicheresZiel(ergebnis.ziel) : "";
      if (ergebnis.status === "ok" && !ziel) console.error("Kundenbereich: Die eingetragene Vorschau-Adresse ist keine https-Adresse.");
      // Alte Seiten (ohne ansicht) kennen nur die Weiterleitung: ohne Vorschau wie bisher eine Absage
      if (!ziel && !mitStand) return scheitere("kein-ziel");
      const name = typeof ergebnis.name === "string" ? ergebnis.name.slice(0, 120) : "";
      const stand = standVon(ergebnis.stand, sprache);
      if (willJson) return antworteJson(res, 200, { ok: true, ziel, name, stand });
      if (mitStand) return antworteSeite(res, 200, standSeite(name, ziel, stand, sprache));
      res.statusCode = 303;
      res.setHeader("Location", ziel);
      res.setHeader("Cache-Control", "no-store");
      return res.end();
    }
    case "falsch": return scheitere("zugang");
    case "gesperrt": return scheitere("zugang");  // wie falsch: verrät nicht, ob es den Benutzer gibt
    case "inaktiv": return scheitere("inaktiv");
    default:
      // Der Grund geht nur ins Log, die Antwort an den Browser bleibt ohne Interna
      console.error("Kundenbereich: technischer Fehler:", ergebnis.grund || "unbekannt");
      await meldung.melde("anmelden", ergebnis.grund || "unbekannt");  // abwarten (höchstens 4,5 s), damit Vercel die Meldung nicht abbricht
      return scheitere("technik");
  }
}

/* Abrufe nach außen; für lokale Tests austauschbar (wie in api/kontakt.js) */
handler.abruf = (url, optionen) => fetch(url, optionen);

module.exports = handler;
