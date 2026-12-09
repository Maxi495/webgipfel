/**
 * Kundenbereich „Ihr Projekt": Anmeldung
 * ---------------------------------------
 * Gegenstück zum Formular auf ihr-projekt.html (en/ihr-projekt.html) und zum
 * Kunden-Login-Fenster im Footer aller Seiten (Block „Kundenbereich" in
 * assets/site.js).
 *
 * Prüft Benutzername und Passwort eines Kunden und nennt bei Erfolg die Adresse
 * der Vorschau seines Projekts, zu der der Browser dann weiterleitet. Die
 * Zugänge liegen in der Supabase-Tabelle „kunden" (Schema und Anleitung in
 * supabase/kundenbereich.sql). Geprüft wird in der Datenbank mit der Funktion
 * kunden_anmelden(): Das Passwort wird dort mit dem gespeicherten bcrypt-Hash
 * verglichen, Fehlversuche werden gezählt, nach 8 Fehlversuchen ist der Zugang
 * 15 Minuten gesperrt. Gespeichert wird hier nichts, und es wird kein Cookie gesetzt.
 *
 * Anfrage:  POST, als JSON oder als normales Formular (ohne JavaScript):
 *             { username, password, webseite?, sprache? }
 *           webseite ist der Honigtopf und muss leer sein; sprache ("de" | "en")
 *           wählt nur die Sprache der Fehlerseite ohne JavaScript.
 *
 * Antwort mit „Accept: application/json":
 *             200 { ok: true, ziel, name }
 *             401 { ok: false, fehler: "zugang" }      Benutzername oder Passwort falsch
 *             423 { ok: false, fehler: "gesperrt" }    zu viele Fehlversuche
 *             403 { ok: false, fehler: "inaktiv" }     Zugang abgeschaltet
 *             409 { ok: false, fehler: "kein-ziel" }   Vorschau noch nicht freigeschaltet
 *             400 eingabe · 403 herkunft · 405 methode · 429 limit · 503 technik
 *           Bei "technik" steht ein grober Grund dabei (z. B. "datenbank-fehlt"),
 *           nie ein Wert.
 *           Ohne JavaScript: Erfolg leitet mit 303 zur Vorschau weiter, sonst kommt
 *           eine kurze Seite mit dem Grund und einem Weg zurück.
 *
 * Umgebungsvariablen (dieselben wie beim KI-Assistenten, in Vercel gesetzt):
 *   SUPABASE_URL               Adresse des Supabase-Projekts
 *   SUPABASE_SERVICE_ROLE_KEY  geheimer Server-Schlüssel (sb_secret_… oder eyJ…)
 */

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
    const res = await fetch(supabaseUrl() + "/rest/v1/rpc/kunden_anmelden", {
      method: "POST",
      headers: kopf,
      body: JSON.stringify({ p_benutzer: benutzer, p_passwort: passwort }),
      signal: abbruch.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      // 404: Die Funktion gibt es nicht, supabase/kundenbereich.sql wurde noch nicht ausgeführt.
      const grund = res.status === 404 ? "datenbank-fehlt" : "supabase-" + res.status;
      console.error("Kundenbereich: Supabase meldet einen Fehler:", res.status, text.slice(0, 200));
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
   Anfrage
   ===================================================================== */
const zugriffe = new Map();  // Besucher -> Zeitpunkte seiner Versuche
let alleZugriffe = [];

function zuViele(besucher, jetzt) {
  const ab = jetzt - FENSTER_MS;
  alleZugriffe = alleZugriffe.filter((t) => t > ab);
  const eigene = (zugriffe.get(besucher) || []).filter((t) => t > ab);
  if (alleZugriffe.length >= JE_INSTANZ || eigene.length >= JE_BESUCHER) {
    zugriffe.set(besucher, eigene);
    return true;
  }
  eigene.push(jetzt);
  alleZugriffe.push(jetzt);
  zugriffe.set(besucher, eigene);
  if (zugriffe.size > 500) {
    for (const [wer, zeiten] of zugriffe) if (!zeiten.some((t) => t > ab)) zugriffe.delete(wer);
  }
  return false;
}

function besucherVon(req) {
  const weitergereicht = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return req.headers["x-real-ip"] || weitergereicht || (req.socket && req.socket.remoteAddress) || "unbekannt";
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
  let roh = req.body;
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

const MELDUNG = {
  de: {
    zugang: "Benutzername oder Passwort stimmen nicht.",
    gesperrt: "Zu viele Fehlversuche. Bitte versuchen Sie es in 15 Minuten noch einmal.",
    inaktiv: "Ihr Zugang ist nicht mehr aktiv. Schreiben Sie uns gern, wenn Sie ihn wieder brauchen.",
    "kein-ziel": "Ihr Zugang ist eingerichtet, die Vorschau Ihres Projekts ist aber noch nicht freigeschaltet. Wir melden uns, sobald es etwas zu sehen gibt.",
    eingabe: "Bitte Benutzername und Passwort eingeben.",
    limit: "Zu viele Anmeldeversuche. Bitte warten Sie ein paar Minuten.",
    technik: "Die Anmeldung ist gerade nicht möglich. Bitte versuchen Sie es später noch einmal oder schreiben Sie uns.",
    titel: "Anmeldung", zurueck: "Zurück zur Anmeldung",
  },
  en: {
    zugang: "The username or password is incorrect.",
    gesperrt: "Too many failed attempts. Please try again in 15 minutes.",
    inaktiv: "Your access is no longer active. Feel free to write to us if you need it again.",
    "kein-ziel": "Your access is set up, but the preview of your project is not available yet. We will let you know as soon as there is something to see.",
    eingabe: "Please enter your username and password.",
    limit: "Too many sign-in attempts. Please wait a few minutes.",
    technik: "Signing in is not possible right now. Please try again later or write to us.",
    titel: "Sign in", zurueck: "Back to sign-in",
  },
};

function antworteJson(res, status, inhalt) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(inhalt));
}

/* Ohne JavaScript: kurze, eigenständige Seite mit dem Grund */
function antworteSeite(res, status, fehler, sprache) {
  const t = MELDUNG[sprache] || MELDUNG.de;
  const zurueck = sprache === "en" ? "/en/ihr-projekt" : "/ihr-projekt";
  res.statusCode = status;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(`<!doctype html><html lang="${sprache === "en" ? "en" : "de"}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${t.titel} – webgipfel</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:18px/1.5 "Helvetica Neue",Arial,sans-serif;color:#0e1a2b;background:#f5f6f8}
main{max-width:30rem;margin:2rem;padding:2rem;border-radius:20px;background:#fff}a{color:#1f5aa6;font-weight:500}</style></head>
<body><main><p>${t[fehler] || t.technik}</p><p><a href="${zurueck}">${t.zurueck}</a></p></main></body></html>`);
}

module.exports = async function handler(req, res) {
  const willJson = /application\/json/i.test(String(req.headers.accept || "")) || /application\/json/i.test(String(req.headers["content-type"] || ""));
  let sprache = "de";
  const scheitere = (fehler, extra = {}) => (willJson
    ? antworteJson(res, STATUS[fehler] || 503, { ok: false, fehler, ...extra })
    : antworteSeite(res, STATUS[fehler] || 503, fehler, sprache));

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return scheitere("methode");
  }
  if (!vonEigenerSeite(req)) return scheitere("herkunft");

  const daten = await liesKoerper(req);
  if (daten.sprache === "en") sprache = "en";

  // Honigtopf: Menschen sehen das Feld nicht. Bots bekommen eine schlichte Absage.
  if (typeof daten.webseite === "string" && daten.webseite.trim() !== "") return scheitere("zugang");

  const benutzer = feld(daten.username, 64).trim();
  const passwort = feld(daten.password, 200);
  if (!benutzer || !passwort) return scheitere("eingabe");

  if (zuViele(besucherVon(req), Date.now())) return scheitere("limit");

  const ergebnis = await pruefeInDatenbank(benutzer, passwort);
  switch (ergebnis.status) {
    case "ok": {
      const ziel = sicheresZiel(ergebnis.ziel);
      if (!ziel) {
        console.error("Kundenbereich: Die eingetragene Vorschau-Adresse ist keine https-Adresse.");
        return scheitere("kein-ziel");
      }
      if (willJson) return antworteJson(res, 200, { ok: true, ziel, name: ergebnis.name || "" });
      res.statusCode = 303;
      res.setHeader("Location", ziel);
      res.setHeader("Cache-Control", "no-store");
      return res.end();
    }
    case "falsch": return scheitere("zugang");
    case "gesperrt": return scheitere("gesperrt");
    case "inaktiv": return scheitere("inaktiv");
    case "kein-ziel": return scheitere("kein-ziel");
    default: return scheitere("technik", { grund: ergebnis.grund || "unbekannt" });
  }
};
