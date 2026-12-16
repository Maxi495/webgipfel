/**
 * Fehler-Meldungen per E-Mail, gebündelt (Überwachung, Gesamtplan 13)
 * -------------------------------------------------------------------
 * Gemeinsame Hilfsdatei für api/kontakt.js, api/anmelden.js, api/frage.js und api/wach.js.
 * Der Unterstrich im Namen sorgt dafür, dass Vercel daraus keine eigene Adresse macht;
 * mitgeliefert wird sie, weil die Funktionen sie mit require() laden.
 *
 *   const meldung = require("./_meldung.js");
 *   meldung.melde("kontakt", "mail-resend-500");   // wirft nie, hält die Antwort nicht auf
 *
 * Was in einer Meldung steht: welche Funktion, welche Art Fehler (ein fester Code aus dem
 * Programm, z. B. "mail-resend-zeitlimit"), wie oft und wann. Nie Daten aus einer Anfrage.
 *
 * Bündelung (Anleitung: Neuaufbau/Ueberwachung.md, SQL: supabase/ueberwachung.sql):
 *   - Supabase zählt alle Fehler aller Server-Instanzen (Tabelle ueberwachung_fehler) und
 *     erlaubt höchstens eine Mail je Acht-Stunden-Fenster (0–8, 8–16, 16–24 Uhr deutscher
 *     Zeit), also höchstens drei am Tag. Was im selben Fenster dazukommt, steht in der
 *     nächsten Mail (beim nächsten Fehler danach oder beim täglichen Aufruf von api/wach.js).
 *   - Je Instanz geht höchstens ein Datenbank-Aufruf je Funktion und Art und Minute hinaus;
 *     was dazwischen passiert, wird hier gezählt und beim nächsten Aufruf mitgeschickt.
 *   - Fehlt die Tabelle oder antwortet Supabase nicht: Notbetrieb mit höchstens einer Mail
 *     je Stunde und drei am Tag je Instanz. Jede Mail trägt das Fenster als Idempotency-Key;
 *     Resend verschickt je Schlüssel nur eine Mail, also auch über alle Instanzen
 *     zusammen höchstens eine Mail je Fenster.
 *
 * Umgebungsvariablen (die vorhandenen): RESEND_API_KEY, CONTACT_FROM, CONTACT_TO,
 * SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY. Fehlt eine der drei für Resend, steht der
 * Fehler nur im Vercel-Protokoll.
 */
"use strict";

const FUNKTIONEN = {
  kontakt: "Formular (api/kontakt)",
  anmelden: "Anmeldung „Ihr Projekt“ (api/anmelden)",
  frage: "KI-Assistent (api/frage)",
  wach: "Täglicher Aufruf (api/wach)",
};
const ZEITLIMIT_DB_MS = 1500;               // Zählung in Supabase
const ZEITLIMIT_MAIL_MS = 3000;             // Mail über Resend
const DB_PAUSE_MS = 60 * 1000;              // je Instanz: höchstens ein Datenbank-Aufruf je Funktion+Art und Minute
const NOTBETRIEB_ABSTAND_MS = 60 * 60 * 1000;  // ohne Datenbank: höchstens eine Mail je Stunde je Instanz
const NOTBETRIEB_JE_TAG = 3;                //   und höchstens drei am Tag je Instanz
const RESEND_URL = "https://api.resend.com/emails";
const ZEITZONE = "Europe/Berlin";

const meldung = module.exports;

/* ---- Umgebung (wie in den anderen Funktionen von Einfügefehlern befreit) ---- */
const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};
const mailBereit = () => !!(putze(process.env.RESEND_API_KEY) && putze(process.env.CONTACT_FROM) && putze(process.env.CONTACT_TO));

/* Nur feste, kurze Codes: Kleinbuchstaben, Ziffern, Binde- und Unterstrich */
function code(art) {
  return String(art || "unbekannt").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "unbekannt";
}

/* Fenster in deutscher Zeit: "2026-12-16/1" (0 = 0–8 Uhr, 1 = 8–16 Uhr, 2 = 16–24 Uhr).
   Dieselbe Schreibweise rechnet supabase/ueberwachung.sql. */
function fenster(ms) {
  const teile = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
    timeZone: ZEITZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date(ms)).map((t) => [t.type, t.value]));
  const stunde = Number(teile.hour) % 24;
  return { tag: `${teile.year}-${teile.month}-${teile.day}`, name: `${teile.year}-${teile.month}-${teile.day}/${Math.floor(stunde / 8)}` };
}

function zeitText(wert) {
  const d = new Date(wert);
  if (Number.isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("de-DE", { timeZone: ZEITZONE, day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(d);
}

/* Hält die Funktion auf Vercel am Leben, bis die Meldung fertig ist, ohne die Antwort
   aufzuhalten. Derselbe Weg, den das Paket @vercel/functions (waitUntil) benutzt; gibt
   es ihn nicht (lokal, Tests), läuft die Meldung einfach weiter. */
function imHintergrund(arbeit) {
  try {
    const kontext = globalThis[Symbol.for("@vercel/request-context")];
    const k = kontext && typeof kontext.get === "function" ? kontext.get() : null;
    if (k && typeof k.waitUntil === "function") k.waitUntil(arbeit);
  } catch { /* ohne Verlängerung */ }
  return arbeit;
}

async function mitZeitlimit(ms, arbeit) {
  const abbruch = new AbortController();
  const zeit = setTimeout(() => abbruch.abort(), ms);
  try { return await arbeit(abbruch.signal); }
  finally { clearTimeout(zeit); }
}

/* Aufruf einer SQL-Funktion. Ergebnis { ok, status, daten, grund }; wirft nie. */
async function rpc(name, koerper) {
  const url = supabaseUrl();
  const key = putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) return { ok: false, status: 0, grund: "supabase-fehlt" };
  try {
    return await mitZeitlimit(ZEITLIMIT_DB_MS, async (signal) => {
      const kopf = { apikey: key, "Content-Type": "application/json" };
      if (key.startsWith("eyJ")) kopf.Authorization = "Bearer " + key;
      const res = await meldung.abruf(url + "/rest/v1/rpc/" + name, { method: "POST", headers: kopf, body: JSON.stringify(koerper || {}), signal });
      if (!res.ok) return { ok: false, status: res.status, grund: res.status === 404 ? "tabelle-fehlt" : "supabase-" + res.status };
      const daten = await res.json().catch(() => null);
      return daten && typeof daten === "object" ? { ok: true, status: res.status, daten } : { ok: false, status: res.status, grund: "antwort-unklar" };
    });
  } catch (e) {
    return { ok: false, status: 0, grund: e && e.name === "AbortError" ? "supabase-zeitlimit" : "supabase-verbindung" };
  }
}

/* Mail an webgipfel. Der Idempotency-Key ist das Fenster: Resend schickt je Schlüssel nur eine. */
async function sendeMail(eintraege, fensterName, notbetrieb) {
  if (!mailBereit() || !eintraege.length) return { ok: false, grund: "ohne-mail" };
  const zeilen = eintraege.map((e) => {
    const zuerst = zeitText(e.erstes), zuletzt = zeitText(e.letztes);
    return `- ${FUNKTIONEN[e.funktion] || e.funktion}: ${e.art}, ${e.anzahl}-mal` + (zuerst ? `, zuerst ${zuerst}` : "") + (zuletzt && zuletzt !== zuerst ? `, zuletzt ${zuletzt}` : "");
  });
  const text = [
    "Auf webgipfel.com sind Fehler aufgetreten (seit der letzten Meldung):",
    "",
    ...zeilen,
    "",
    notbetrieb
      ? `Die Zählung in der Datenbank ging nicht (${notbetrieb}). Die Zahlen stammen deshalb nur von einem Server der Seite.`
      : "Weitere Mails kommen höchstens alle acht Stunden. Was bis dahin passiert, steht in der nächsten.",
    "Was die Codes bedeuten und was zu tun ist: Ueberwachung.md im Planungsordner (im Repository unter planung/neuaufbau/).",
    "Diese Mail enthält keine Daten von Besuchern.",
  ].join("\n");
  try {
    return await mitZeitlimit(ZEITLIMIT_MAIL_MS, async (signal) => {
      const res = await meldung.abruf(RESEND_URL, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + putze(process.env.RESEND_API_KEY),
          "Content-Type": "application/json",
          "Idempotency-Key": "webgipfel-fehler/" + fensterName,
        },
        body: JSON.stringify({
          from: putze(process.env.CONTACT_FROM),
          to: [putze(process.env.CONTACT_TO)],
          subject: "webgipfel.com: Fehler-Meldung" + (notbetrieb ? " (ohne Datenbank)" : ""),
          text,
        }),
        signal,
      });
      // 409: In diesem Fenster ging schon eine Mail hinaus (andere Instanz). Das ist gewollt.
      return res.ok ? { ok: true } : { ok: false, grund: "resend-" + res.status };
    });
  } catch (e) {
    return { ok: false, grund: e && e.name === "AbortError" ? "resend-zeitlimit" : "resend-verbindung" };
  }
}

/* ---- Zustand dieser Instanz (nur Codes, Zahlen und Zeiten) ---- */
const gepuffert = new Map();   // "funktion art" -> noch nicht an die Datenbank gegeben
const zuletztDb = new Map();   // "funktion art" -> Zeit des letzten Datenbank-Aufrufs
const notbetrieb = { letzte: 0, tag: "", heute: 0, offen: new Map() };

function zaehle(karte, funktion, art, anzahl, erstes, letztes) {
  const k = funktion + " " + art;
  const e = karte.get(k) || { funktion, art, anzahl: 0, erstes, letztes };
  e.anzahl += anzahl;
  e.letztes = letztes;
  karte.set(k, e);
  return e;
}

async function verarbeite(funktion, art) {
  const jetzt = meldung.jetzt();
  const k = funktion + " " + art;
  zaehle(gepuffert, funktion, art, 1, jetzt, jetzt);
  if (jetzt - (zuletztDb.get(k) || 0) < DB_PAUSE_MS) return;  // kommt beim nächsten Mal mit
  zuletztDb.set(k, jetzt);
  const e = gepuffert.get(k);
  gepuffert.delete(k);

  const r = await rpc("ueberwachung_fehler_melden", { p_funktion: funktion, p_art: art, p_anzahl: e.anzahl });
  if (r.ok) {
    if (r.daten.senden === true && Array.isArray(r.daten.fehler)) {
      const m = await sendeMail(r.daten.fehler, String(r.daten.fenster || fenster(jetzt).name), "");
      if (!m.ok) console.error("Meldung: Mail gescheitert:", m.grund);
    }
    return;
  }

  // Notbetrieb: Datenbank fehlt oder antwortet nicht
  zaehle(notbetrieb.offen, funktion, art, e.anzahl, e.erstes, e.letztes);
  const f = fenster(jetzt);
  if (notbetrieb.tag !== f.tag) { notbetrieb.tag = f.tag; notbetrieb.heute = 0; }
  if (jetzt - notbetrieb.letzte < NOTBETRIEB_ABSTAND_MS || notbetrieb.heute >= NOTBETRIEB_JE_TAG) return;
  notbetrieb.letzte = jetzt;
  notbetrieb.heute += 1;
  const eintraege = [...notbetrieb.offen.values()];
  notbetrieb.offen.clear();
  const m = await sendeMail(eintraege, f.name, r.grund);
  if (!m.ok) console.error("Meldung: Mail im Notbetrieb gescheitert:", m.grund);
}

/* Öffentlich: einen Fehler melden. Wirft nie und wartet nicht auf Datenbank oder Resend,
   wenn der Aufrufer das Ergebnis nicht abwartet. */
meldung.melde = function melde(funktion, art) {
  if (!Object.prototype.hasOwnProperty.call(FUNKTIONEN, funktion)) return Promise.resolve();
  const a = code(art);
  if (!mailBereit()) {
    console.error("Meldung ohne Mail (Resend nicht eingerichtet):", funktion, a);
    return Promise.resolve();
  }
  return imHintergrund(verarbeite(funktion, a).catch((e) => console.error("Meldung gescheitert:", e && e.name)));
};

/* Für api/wach.js: Sammelmail mit den offenen Fehlern, die die Datenbank freigegeben hat */
meldung.sammelmail = async function sammelmail(daten) {
  if (!daten || daten.senden !== true || !Array.isArray(daten.fehler)) return { ok: false, grund: "nichts" };
  return sendeMail(daten.fehler, String(daten.fenster || fenster(meldung.jetzt()).name), "");
};

meldung.code = code;
meldung.fenster = fenster;

// Für lokale Tests austauschbar (.scratch/dev.mjs); auf Vercel fetch und die echte Uhr
meldung.abruf = (url, optionen) => fetch(url, optionen);
meldung.jetzt = () => Date.now();
