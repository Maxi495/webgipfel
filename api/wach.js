/**
 * Supabase wach halten und Stand für den Prüfdienst (Gesamtplan 13, Neuaufbau/Ueberwachung.md)
 * ---------------------------------------------------------------------------------------------
 *   GET /api/wach   vom täglichen Vercel-Cron (vercel.json, "crons"):
 *                   eine kleine Abfrage an Supabase (ueberwachung_wach) hält die Datenbank im
 *                   kostenlosen Tarif wach, merkt sich die Zeit und verschickt, falls nötig, die
 *                   Sammelmail mit noch nicht gemeldeten Fehlern. Scheitert das: Fehler-Meldung.
 *   GET /api/wach   von allen anderen (z. B. dem Prüfdienst):
 *                   nur der Stand, 200 {"stand":"in-ordnung"} oder 503 {"stand":"ueberfaellig"}
 *                   (der tägliche Aufruf ist seit mehr als 50 Stunden nicht gelaufen oder die
 *                   Datenbank antwortet nicht). Sonst verrät die Adresse nichts.
 *
 * Wer ist der Cron? Ist CRON_SECRET gesetzt, schickt Vercel es als "Authorization: Bearer …"
 * mit, und nur das zählt. Ohne CRON_SECRET erkennt die Funktion den Cron an der Kennung
 * "vercel-cron/1.0". Die lässt sich fälschen. Darum läuft ohne CRON_SECRET nur der Notlauf
 * (Korrektur Phase 5): eine lesende Ersatz-Abfrage hält Supabase wach, die Zeit des Laufs wird
 * NICHT gespeichert, und es kommt die Meldung „cron-secret-fehlt“. So kann ein gefälschter
 * Aufruf einen ausgefallenen Cron nicht verdecken; /api/wach meldet dann „ueberfaellig“, bis
 * CRON_SECRET gesetzt ist. Je Instanz läuft der Cron-Teil höchstens alle 10 Minuten, der Stand
 * wird 5 Minuten zwischengespeichert, keine Antwort enthält Daten, und Mails begrenzt
 * api/_meldung.js auf höchstens drei am Tag.
 *
 * Umgebungsvariablen: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY; für Mails RESEND_API_KEY,
 * CONTACT_FROM, CONTACT_TO; CRON_SECRET (neu, vor dem Live-Gang setzen, siehe Ueberwachung.md).
 */
"use strict";

const crypto = require("node:crypto");
const meldung = require("./_meldung.js");

const ZEITLIMIT_MS = 5000;
const CRON_PAUSE_MS = 10 * 60 * 1000;   // je Instanz höchstens ein Lauf in 10 Minuten
const STAND_PAUSE_MS = 5 * 60 * 1000;   // Stand je Instanz 5 Minuten zwischenspeichern

const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};

/* "geheim": Aufruf trägt das richtige CRON_SECRET. "kennung": kein CRON_SECRET gesetzt, aber die
   Kennung des Vercel-Crons (fälschbar, darum nur Notlauf). "": kein Cron. */
function cronArt(req) {
  const geheim = putze(process.env.CRON_SECRET);
  if (geheim) {
    const ist = Buffer.from(String(req.headers.authorization || ""));
    const soll = Buffer.from("Bearer " + geheim);
    return ist.length === soll.length && crypto.timingSafeEqual(ist, soll) ? "geheim" : "";
  }
  return /^vercel-cron\//i.test(String(req.headers["user-agent"] || "")) ? "kennung" : "";
}

/* Abfrage an Supabase. Ergebnis { ok, status, daten, grund }; wirft nie. */
async function supabase(pfad, methode, koerper) {
  const url = supabaseUrl();
  const key = putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) return { ok: false, status: 0, grund: "supabase-fehlt" };
  const abbruch = new AbortController();
  const zeit = setTimeout(() => abbruch.abort(), ZEITLIMIT_MS);
  try {
    const kopf = { apikey: key, "Content-Type": "application/json" };
    if (key.startsWith("eyJ")) kopf.Authorization = "Bearer " + key;
    const res = await handler.abruf(url + "/rest/v1/" + pfad, {
      method: methode, headers: kopf, body: koerper === undefined ? undefined : JSON.stringify(koerper), signal: abbruch.signal,
    });
    if (!res.ok) return { ok: false, status: res.status, grund: "supabase-" + res.status };
    const daten = await res.json().catch(() => null);
    return { ok: true, status: res.status, daten };
  } catch (e) {
    return { ok: false, status: 0, grund: e && e.name === "AbortError" ? "supabase-zeitlimit" : "supabase-verbindung" };
  } finally {
    clearTimeout(zeit);
  }
}

/* Notlauf ohne CRON_SECRET: nur lesen (hält Supabase wach), keine Zeit speichern, daran erinnern. */
async function notlauf() {
  const ersatz = await supabase("antworten?select=id&limit=1", "GET");
  await meldung.melde("wach", "cron-secret-fehlt");
  return ersatz.ok;
}

/* Der tägliche Lauf. Ergebnis true, wenn Supabase geantwortet hat (also wach ist). */
async function lauf() {
  const r = await supabase("rpc/ueberwachung_wach", "POST", {});
  if (r.ok && r.daten && r.daten.ok === true) {
    if (r.daten.senden === true) {
      const m = await meldung.sammelmail(r.daten);
      if (!m.ok) console.error("Wach: Sammelmail gescheitert:", m.grund);
    }
    return true;
  }
  if (r.status === 404) {
    // supabase/ueberwachung.sql fehlt noch: wenigstens wach halten (Tabelle des Assistenten)
    console.error("Wach: Funktion ueberwachung_wach fehlt, supabase/ueberwachung.sql ausführen.");
    const ersatz = await supabase("antworten?select=id&limit=1", "GET");
    await meldung.melde("wach", ersatz.ok ? "datenbank-funktion-fehlt" : "ersatz-" + ersatz.grund);
    return ersatz.ok;
  }
  console.error("Wach: Supabase antwortet nicht:", r.grund);
  await meldung.melde("wach", r.grund || "unbekannt");
  return false;
}

let cron = { zeit: 0, ergebnis: null };
let stand = { zeit: 0, ergebnis: null };

function antworte(req, res, status, inhalt) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Robots-Tag", "noindex");
  res.end(req.method === "HEAD" ? undefined : JSON.stringify(inhalt));
}

const handler = async function wach(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return antworte(req, res, 405, { ok: false });
  }
  const jetzt = handler.jetzt();

  const art = cronArt(req);
  if (art) {
    // Doppelte Aufrufe (Vercel kann einen Lauf zweimal schicken) teilen sich das Ergebnis.
    if (!cron.ergebnis || jetzt - cron.zeit >= CRON_PAUSE_MS) cron = { zeit: jetzt, ergebnis: (art === "geheim" ? lauf() : notlauf()).catch(() => false) };
    const ok = await cron.ergebnis;
    return antworte(req, res, ok ? 200 : 503, { ok });
  }

  if (!stand.ergebnis || jetzt - stand.zeit >= STAND_PAUSE_MS) {
    stand = {
      zeit: jetzt,
      ergebnis: supabase("rpc/ueberwachung_pruefen", "POST", {}).then((r) => r.ok && r.daten && r.daten.in_ordnung === true).catch(() => false),
    };
  }
  const inOrdnung = await stand.ergebnis;
  return antworte(req, res, inOrdnung ? 200 : 503, { stand: inOrdnung ? "in-ordnung" : "ueberfaellig" });
};

// Für lokale Tests austauschbar (.scratch/dev.mjs); auf Vercel immer fetch und die echte Uhr
handler.abruf = (url, optionen) => fetch(url, optionen);
handler.jetzt = () => Date.now();

module.exports = handler;
