/**
 * Fragebögen für Kunden: speichert Antworten in Supabase und meldet
 * abgesendete Themen per E-Mail.
 *
 *   GET  /kunden/<schluessel>                  Fragebogen-Seite (Weiterleitung in
 *                                              vercel.json auf ?k=…&seite=1)
 *   GET  /api/fragebogen?k=<schluessel>        gespeicherten Stand holen
 *   POST /api/fragebogen {k, art:"stand", stand}            Stand speichern
 *   POST /api/fragebogen {k, art:"senden", thema, thema_nr, text, zeilen, stand,
 *                         absender, geraet_id}
 *        Thema absenden: Zeile in fragebogen_antworten (zeilen = je Frage
 *        {nr, frage, antwort, status}; Übersicht in Supabase: Ansicht
 *        fragebogen_uebersicht), Stand speichern, E-Mail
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

/* Zeilen aus dem Fragebogen prüfen und kürzen: [{nr, frage, art, angabe, antwort, status}] */
function putzeZeilen(roh) {
  if (!Array.isArray(roh)) return null;
  return roh.slice(0, 300).map((z, i) => ({
    nr: Number.isInteger(z && z.nr) ? z.nr : i + 1,
    frage: String((z && z.frage) || "").slice(0, 500),
    art: String((z && z.art) || "").slice(0, 20),
    angabe: String((z && z.angabe) || "").slice(0, 2000),
    antwort: String((z && z.antwort) || "").slice(0, 20000),
    status: String((z && z.status) || "").slice(0, 60),
  }));
}

function supabaseLink() {
  const host = (() => { try { return new URL(supabaseUrl()).host; } catch { return ""; } })();
  const ref = host.endsWith(".supabase.co") ? host.split(".")[0] : "";
  return ref ? "https://supabase.com/dashboard/project/" + ref + "/editor" : "";
}

/* Gerät grob aus dem User-Agent: „iPhone · Safari“ */
function geraetVon(ua) {
  ua = String(ua || "");
  const system = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android"
    : /Macintosh|Mac OS X/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "unbekannt";
  const browser = /Edg\//.test(ua) ? "Edge" : /SamsungBrowser/.test(ua) ? "Samsung Internet" : /Firefox|FxiOS/.test(ua) ? "Firefox"
    : /OPR\//.test(ua) ? "Opera" : /Chrome|CriOS/.test(ua) ? "Chrome" : /Safari/.test(ua) ? "Safari" : "";
  return system + (browser ? " · " + browser : "");
}

const berlinZeit = (d) => new Intl.DateTimeFormat("de-DE", {
  timeZone: "Europe/Berlin", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
}).format(d) + " Uhr";

/* Antwortzeilen einer Frage: angekreuzte Punkte mit Haken, eigener Text extra */
function antwortTeile(z) {
  return (z.antwort || "").split("\n").filter(Boolean).map((zeile) => {
    if (zeile.startsWith("Eigener Text: ")) return { eigen: true, text: zeile.slice(14) };
    return { haken: z.art === "mehr", text: zeile };
  });
}

/* E-Mail je Thema: Zusammenfassung, Beantwortet, Noch zu bestätigen, Noch offen */
function mailInhalt(name, titel, zeilen, von) {
  const gruppe = (s) => zeilen.filter((z) => s(z.status));
  const fertig = gruppe((s) => s === "beantwortet" || s === "teilweise offen");
  const pruefen = gruppe((s) => s.startsWith("vorausgefüllt"));
  const offen = gruppe((s) => s === "noch offen");
  const grau = "#6b7a8d", linie = "#e3e7ec";

  const frageHtml = (z) => {
    const teile = antwortTeile(z);
    return '<div style="padding:14px 0;border-top:1px solid ' + linie + '">' +
      '<p style="margin:0 0 6px;font-size:15px;font-weight:600">' + z.nr + ". " + esc(z.frage) + "</p>" +
      (z.angabe ? '<p style="margin:0 0 6px;font-size:13px;color:' + grau + '">Unsere Angabe: ' + esc(z.angabe) + "</p>" : "") +
      teile.map((p) => p.eigen
        ? '<p style="margin:6px 0 0;font-size:15px;padding:8px 12px;background:#f3f5f8;border-radius:8px">Eigener Text: ' + esc(p.text) + "</p>"
        : '<p style="margin:2px 0;font-size:15px">' + (p.haken ? '<span style="color:#15803d;font-weight:700">✓</span>&nbsp; ' : "") + esc(p.text) + "</p>").join("") +
      (z.status === "teilweise offen" ? '<p style="margin:6px 0 0;font-size:13px;color:#b45309">Teilweise noch offen</p>' : "") +
      "</div>";
  };
  const abschnitt = (ueber, farbe, liste, inhalt) => liste.length
    ? '<h2 style="margin:30px 0 4px;font-size:17px;color:' + farbe + '">' + ueber + " (" + liste.length + ")</h2>" + inhalt
    : "";
  const link = supabaseLink();

  const html = '<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"></head><body>' +
    '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:#0e1a2b;max-width:640px;line-height:1.45">' +
    '<p style="margin:0 0 4px;font-size:13px;color:' + grau + '">Fragebogen ' + esc(name) + "</p>" +
    '<h1 style="margin:0 0 8px;font-size:22px">' + esc(titel) + "</h1>" +
    '<p style="margin:0 0 12px;font-size:14px;padding:10px 12px;background:#f3f5f8;border-radius:8px">' +
      "Gesendet von <strong>" + esc(von.absender || "unbekannt") + "</strong><br>" +
      esc(von.zeit) + " &nbsp;·&nbsp; " + esc(von.geraet) + (von.geraetId ? " &nbsp;·&nbsp; Gerät " + esc(von.geraetId) : "") + "</p>" +
    '<p style="margin:0;font-size:15px">' +
      '<span style="color:#15803d;font-weight:600">' + fertig.length + " beantwortet</span>" +
      (pruefen.length ? ' &nbsp;·&nbsp; <span style="color:' + grau + ';font-weight:600">' + pruefen.length + " zu bestätigen</span>" : "") +
      ' &nbsp;·&nbsp; <span style="color:#b45309;font-weight:600">' + offen.length + " offen</span>" +
      ' &nbsp;·&nbsp; <span style="color:' + grau + '">' + zeilen.length + " Fragen</span></p>" +
    abschnitt("Beantwortet", "#15803d", fertig, fertig.map(frageHtml).join("")) +
    abschnitt("Vorausgefüllt, noch nicht bestätigt", grau, pruefen, pruefen.map(frageHtml).join("")) +
    abschnitt("Noch offen", "#b45309", offen,
      '<div style="border-top:1px solid ' + linie + ';padding-top:8px">' +
      offen.map((z) => '<p style="margin:6px 0;font-size:15px">' + z.nr + ". " + esc(z.frage) + "</p>").join("") + "</div>") +
    (link ? '<p style="margin:30px 0 0;padding-top:14px;border-top:1px solid ' + linie + ';font-size:14px"><a href="' + link + '" style="color:#0e1a2b">Alle Antworten in Supabase öffnen</a> → Tabelle fragebogen_uebersicht</p>' : "") +
    "</div></body></html>";

  const zText = (z) => z.nr + ". " + z.frage + (z.angabe ? "\n   Unsere Angabe: " + z.angabe : "") + "\n" +
    antwortTeile(z).map((p) => "   " + (p.eigen ? "Eigener Text: " : p.haken ? "✓ " : "") + p.text).join("\n") +
    (z.status === "teilweise offen" ? "\n   (teilweise noch offen)" : "");
  const text = "Fragebogen " + name + "\n" + titel + "\n" +
    "Gesendet von " + (von.absender || "unbekannt") + " · " + von.zeit + " · " + von.geraet + (von.geraetId ? " · Gerät " + von.geraetId : "") + "\n" +
    fertig.length + " beantwortet · " + (pruefen.length ? pruefen.length + " zu bestätigen · " : "") + offen.length + " offen · " + zeilen.length + " Fragen\n" +
    (fertig.length ? "\nBEANTWORTET (" + fertig.length + ")\n\n" + fertig.map(zText).join("\n\n") + "\n" : "") +
    (pruefen.length ? "\nVORAUSGEFÜLLT, NOCH NICHT BESTÄTIGT (" + pruefen.length + ")\n\n" + pruefen.map(zText).join("\n\n") + "\n" : "") +
    (offen.length ? "\nNOCH OFFEN (" + offen.length + ")\n\n" + offen.map((z) => z.nr + ". " + z.frage).join("\n") + "\n" : "");
  return { html, text, betreff: titel + " · " + fertig.length + " beantwortet, " + offen.length + " offen · von " + (von.absender || "unbekannt") };
}

async function mail(name, thema, themaNr, text, zeilen, von) {
  const KEY = process.env.RESEND_API_KEY, FROM = process.env.CONTACT_FROM, TO = process.env.CONTACT_TO;
  if (!KEY || !FROM || !TO) { console.error("Fragebogen: E-Mail nicht eingerichtet"); return false; }
  const titel = (themaNr ? "Thema " + themaNr + ": " : "") + thema;
  let html, klartext = text, betreff = titel;
  if (zeilen && zeilen.length) {
    ({ html, text: klartext, betreff } = mailInhalt(name, titel, zeilen, von));
  } else {
    html = '<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.6;color:#0e1a2b">' +
      "<p><strong>Fragebogen " + esc(name) + ": " + esc(titel) + "</strong></p>" +
      '<pre style="white-space:pre-wrap;font:inherit">' + esc(text) + "</pre></div>";
  }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [TO], subject: "Fragebogen " + name + " · " + betreff, text: klartext, html }),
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
      const themaNr = Number.isInteger(d.thema_nr) && d.thema_nr > 0 && d.thema_nr < 1000 ? d.thema_nr : null;
      const zeilen = putzeZeilen(d.zeilen);
      const absender = String(d.absender || "").replace(/\s+/g, " ").trim().slice(0, 120) || null;
      const geraetId = typeof d.geraet_id === "string" && /^[A-Z0-9]{4,12}$/.test(d.geraet_id) ? d.geraet_id : null;
      const geraet = geraetVon(req.headers && req.headers["user-agent"]);
      await db("fragebogen_antworten", "POST",
        { kunde: f.kunde, thema, thema_nr: themaNr, text, zeilen, stand, absender, geraet, geraet_id: geraetId },
        { Prefer: "return=minimal" });
      if (stand) await db("fragebogen?kunde=eq." + encodeURIComponent(f.kunde), "PATCH", { stand, aktualisiert_am: jetzt }, { Prefer: "return=minimal" });
      const gemailt = await mail(f.name || f.kunde, thema, themaNr, text, zeilen,
        { absender, geraet, geraetId, zeit: berlinZeit(new Date()) });
      return res.status(200).json({ ok: true, mail: gemailt });
    }
    return res.status(400).json({ ok: false });
  } catch (e) {
    console.error("Fragebogen:", e.message);
    return res.status(502).json({ ok: false });
  }
};
