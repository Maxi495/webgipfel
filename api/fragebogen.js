/**
 * Fragebögen für Kunden: speichert Antworten in Supabase und meldet
 * abgesendete Themen per E-Mail.
 *
 *   GET  /kunden/<schluessel>                  Fragebogen-Seite (Weiterleitung in
 *                                              vercel.json auf ?k=…&seite=1)
 *   GET  /api/fragebogen?k=<schluessel>        gespeicherten Stand holen
 *   POST /api/fragebogen {k, art:"stand", stand}            Stand speichern
 *   POST /api/fragebogen {k, art:"senden", thema, text, stand}
 *        Thema absenden: Zeile in fragebogen_antworten, Stand speichern, E-Mail
 *
 * Fragebogen-Seite und Schlüssel liegen nur in Supabase (Tabelle fragebogen,
 * Schema in supabase/fragebogen.sql), nie im öffentlichen Repository. Der
 * Schlüssel ist der letzte Teil der Adresse. Ohne passenden Schlüssel wird
 * nichts gezeigt, gelesen oder geschrieben.
 *
 * Umgebungsvariablen (schon bei Vercel hinterlegt): SUPABASE_URL,
 * SUPABASE_SERVICE_ROLE_KEY; für die E-Mail RESEND_API_KEY, CONTACT_FROM, CONTACT_TO.
 */

const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};
const kopf = () => {
  const s = putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
  const k = { apikey: s, "Content-Type": "application/json" };
  if (s.startsWith("eyJ")) k.Authorization = "Bearer " + s;
  return k;
};

async function db(pfad, art = "GET", inhalt, extra = {}) {
  const res = await fetch(supabaseUrl() + "/rest/v1/" + pfad, {
    method: art, headers: { ...kopf(), ...extra }, body: inhalt === undefined ? undefined : JSON.stringify(inhalt),
  });
  if (!res.ok) throw new Error("Supabase " + res.status + ": " + (await res.text()).slice(0, 300));
  const t = await res.text();
  return t ? JSON.parse(t) : null;
}

const schluesselOk = (k) => typeof k === "string" && /^[A-Za-z0-9_-]{20,80}$/.test(k);
async function finde(k, felder = "kunde,name,stand") {
  if (!schluesselOk(k)) return null;
  const zeilen = await db("fragebogen?select=" + felder + "&schluessel=eq." + encodeURIComponent(k));
  return zeilen && zeilen[0] ? zeilen[0] : null;
}

async function liesKoerper(req) {
  let roh = req.body;
  if (roh === undefined) {
    roh = await new Promise((fertig) => {
      let inhalt = "";
      req.on("data", (stueck) => { inhalt += stueck; if (inhalt.length > 400000) { inhalt = ""; req.destroy(); } });
      req.on("end", () => fertig(inhalt));
      req.on("close", () => fertig(inhalt));
      req.on("error", () => fertig(""));
    });
  }
  if (Buffer.isBuffer(roh)) roh = roh.toString("utf8");
  if (roh && typeof roh === "object") return roh;
  if (typeof roh !== "string" || !roh) return {};
  try { return JSON.parse(roh) || {}; } catch { return {}; }
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

async function mail(name, thema, text) {
  const KEY = process.env.RESEND_API_KEY, FROM = process.env.CONTACT_FROM, TO = process.env.CONTACT_TO;
  if (!KEY || !FROM || !TO) { console.error("Fragebogen: E-Mail nicht eingerichtet"); return false; }
  const html = '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.6;color:#0e1a2b">' +
    "<p><strong>Fragebogen " + esc(name) + ": Thema „" + esc(thema) + "“ wurde abgesendet.</strong></p>" +
    '<pre style="white-space:pre-wrap;font:inherit">' + esc(text) + "</pre>" +
    '<p style="color:#6b7a8d;font-size:13px">Alle Antworten stehen auch in Supabase unter Table Editor → fragebogen_antworten.</p></div>';
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], subject: "Fragebogen " + name + ": " + thema, text, html }),
  });
  if (!r.ok) { console.error("Fragebogen: Resend", r.status, (await r.text()).slice(0, 200)); return false; }
  return true;
}

const NICHT_GEFUNDEN = '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">' +
  '<title>Seite nicht gefunden · webgipfel</title></head>' +
  '<body style="font-family:system-ui,-apple-system,sans-serif;max-width:32rem;margin:15vh auto;padding:0 1.5rem;color:#0e1a2b">' +
  '<h1 style="font-size:1.5rem">Seite nicht gefunden</h1><p>Bitte prüfen Sie die Adresse.</p>' +
  '<p><a href="/" style="color:inherit">Zur Startseite von webgipfel</a></p></body></html>';

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  if (!supabaseUrl() || !putze(process.env.SUPABASE_SERVICE_ROLE_KEY)) {
    console.error("Fragebogen: Supabase nicht eingerichtet");
    return res.status(500).json({ ok: false });
  }
  try {
    if (req.method === "GET" && req.query && req.query.seite) {
      const f = await finde(String(req.query.k || ""), "seite");
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Referrer-Policy", "no-referrer");
      if (!f || !f.seite) return res.status(404).send(NICHT_GEFUNDEN);
      return res.status(200).send(f.seite);
    }
    if (req.method === "GET") {
      const f = await finde(String((req.query && req.query.k) || ""));
      if (!f) return res.status(404).json({ ok: false });
      return res.status(200).json({ ok: true, stand: f.stand || {} });
    }
    if (req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return res.status(405).json({ ok: false }); }

    const d = await liesKoerper(req);
    const f = await finde(d.k);
    if (!f) return res.status(404).json({ ok: false });
    const stand = d.stand && typeof d.stand === "object" && !Array.isArray(d.stand) ? d.stand : null;
    const jetzt = new Date().toISOString();

    if (d.art === "stand") {
      if (!stand) return res.status(400).json({ ok: false });
      await db("fragebogen?kunde=eq." + encodeURIComponent(f.kunde), "PATCH", { stand, aktualisiert_am: jetzt }, { Prefer: "return=minimal" });
      return res.status(200).json({ ok: true });
    }
    if (d.art === "senden") {
      const thema = String(d.thema || "").slice(0, 200).trim();
      const text = String(d.text || "").slice(0, 200000).trim();
      if (!thema || !text) return res.status(400).json({ ok: false });
      await db("fragebogen_antworten", "POST", { kunde: f.kunde, thema, text, stand }, { Prefer: "return=minimal" });
      if (stand) await db("fragebogen?kunde=eq." + encodeURIComponent(f.kunde), "PATCH", { stand, aktualisiert_am: jetzt }, { Prefer: "return=minimal" });
      const gemailt = await mail(f.name || f.kunde, thema, text);
      return res.status(200).json({ ok: true, mail: gemailt });
    }
    return res.status(400).json({ ok: false });
  } catch (e) {
    console.error("Fragebogen:", e.message);
    return res.status(502).json({ ok: false });
  }
};
