/**
 * KI-Assistent von webgipfel (Seiten /assistent und /en/assistant)
 * -----------------------------------------------------------------
 * Gegenstück zu assets/js/seiten/assistent.js. Nimmt eine Besucherfrage samt dem
 * bisherigen Gespräch entgegen, schickt sie mit der Wissensdatei api/_wissen.md an
 * die Claude API und reicht die Antwort als Strom zurück. Der Browser spricht nie
 * direkt mit Claude, der Schlüssel bleibt auf dem Server.
 *
 * Gedächtnis (seit dem Neustart): Die Seite schickt die bisherigen Fragen und
 * Antworten des Gesprächs mit (höchstens VERLAUF_PAARE, Längen geprüft). Wissen und
 * Regeln stehen im Systemteil; was im Gespräch steht, kann sie nicht ändern.
 *
 * Zwischenspeicher und Protokoll in Supabase:
 *   Nur die ERSTE Frage eines Gesprächs (ohne Verlauf) wird im Zwischenspeicher
 *   „antworten“ gesucht und dort abgelegt (normalisiert: Kleinbuchstaben, Leerzeichen
 *   zusammengezogen, Satzzeichen am Ende entfernt; je Sprache und Stand des
 *   Systemteils). Folgefragen hängen vom Gespräch ab und gehen immer an Claude.
 *   Jede Anfrage landet im Protokoll „anfragen“ (Frage, Antwort, Sprache, Datum,
 *   Gespräch, Schritt, Fehler). Fällt Supabase aus, antwortet der Assistent trotzdem.
 *   Gespeichert wird 12 Monate (supabase/assistent.sql löscht danach).
 *
 * Anfrage A, Frage stellen:
 *   POST { frage: string, sprache: "de" | "en", webseite?: string,
 *          verlauf?: [{ frage: string, antwort: string }, …], gespraech?: uuid }
 *   (webseite ist der Honigtopf und muss leer sein)
 * Antwort: Zeilenweise JSON, eine Zeile je Ereignis:
 *   {"text":"…"}                                    Textstück der Antwort
 *   {"ende":true,"gespraech":"…","kennung":"…"}     Antwort vollständig
 *   {"fehler":"abgelehnt"|"technik"}                Abbruch nach Beginn
 *   Scheitert die Anfrage vor dem ersten Textstück, kommt ein HTTP-Status mit
 *   { ok:false, fehler }: 400 eingabe · 403 herkunft · 405 methode · 429 limit ·
 *   503 technik. Der genaue Grund steht nur im Vercel-Log, nie in der Antwort.
 *
 * Anfrage B, Klick auf „Kostenloses Erstgespräch“ unter einer Antwort vermerken:
 *   POST { zur_anfrage: kennung }  →  { ok:true } (auch wenn die Kennung unbekannt ist)
 *   Setzt in der Protokollzeile nur den Zeitpunkt, ohne persönliche Daten.
 *
 * Umgebungsvariablen (in Vercel setzen, NIE im Repository), Namen wie bisher:
 *   ANTHROPIC_API_KEY          Schlüssel aus der Claude Console
 *   SUPABASE_URL               Adresse des Supabase-Projekts, z. B. https://abc.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY  geheimer Server-Schlüssel (sb_secret_… oder service_role)
 *
 * Die Abhängigkeit @anthropic-ai/sdk steht in package.json. Dass die Wissensdatei mit
 * in die Funktion wandert und wie lange sie laufen darf, steht in vercel.json.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Anthropic = require("@anthropic-ai/sdk");
const meldung = require("./_meldung.js");  // Fehler-Meldung per Mail, gebündelt (Phase 5)

/* Modell und Aufwand wie bisher: ein Wechsel ist eine Zeile. */
const MODELL = "claude-sonnet-5-5";
const AUFWAND = "low";       // low | medium | high. Kurze Antworten im Gespräch.
const MAX_TOKENS = 4000;     // Deckel je Antwort, Nachdenken und Text zusammen
const ZEITLIMIT_MS = 25000;  // ein Aufruf bei Claude
const FRIST_MS = 27000;      // alle Versuche zusammen, bleibt unter maxDuration (30 s) in vercel.json

/* Grenzen für Frage und Verlauf. Die Seite hält sich selbst daran (assistent.js). */
const MAX_ZEICHEN = 500;            // eine Frage, wie maxlength am Eingabefeld
const MAX_ANTWORT_ZEICHEN = 3000;   // eine frühere Antwort im Verlauf
const VERLAUF_PAARE = 6;            // so viele frühere Fragen mit Antwort gehen mit
const VERLAUF_ZEICHEN = 16000;      // alle früheren Fragen und Antworten zusammen

/* Notbremse je Serverinstanz. Sie ersetzt weder die Ausgabengrenze in der Claude
   Console noch eine Firewall-Regel: Instanzen teilen sich keinen Speicher, und nach
   einem Neustart beginnt die Zählung von vorn. */
const FENSTER_MS = 10 * 60 * 1000;
const JE_BESUCHER = 8;       // Fragen je Besucher und Fenster (Folgefragen zählen mit)
const JE_INSTANZ = 60;
const KLICKS_JE_BESUCHER = 20;

/* Wissensdatei einmal je Instanz laden. Kommentare darin sind Hinweise für Menschen,
   das Modell bekommt sie nicht. Der Text bleibt bei jeder Anfrage derselbe, nur dann
   greift der Zwischenspeicher der API. */
function ladeWissen() {
  const orte = [path.join(__dirname, "_wissen.md"), path.join(process.cwd(), "api", "_wissen.md")];
  for (const ort of orte) {
    try {
      return fs.readFileSync(ort, "utf8")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    } catch { /* nächsten Ort versuchen */ }
  }
  console.error("Wissensdatei api/_wissen.md nicht gefunden.");
  return "";
}
const WISSEN = ladeWissen();

/* Sprache der Seite: steht als zweiter Teil im Systemteil, hinter dem
   zwischengespeicherten Wissen. So kann keine Frage sie ändern. */
const SPRACHE = {
  de: "Sprache der Seite: Deutsch. Antworte auf Deutsch, auch wenn eine Frage in einer anderen Sprache gestellt ist.",
  en: "Sprache der Seite: Englisch. Antworte auf Englisch, auch wenn eine Frage in einer anderen Sprache gestellt ist.",
};

/* Stand des Systemteils. Jede Änderung an Wissen oder Sprachzeilen ergibt einen
   neuen Hash, und gespeicherte Antworten zum alten Stand werden nicht mehr ausgeliefert. */
const WISSEN_HASH = crypto.createHash("sha256")
  .update(WISSEN + "\n" + SPRACHE.de + "\n" + SPRACHE.en)
  .digest("hex").slice(0, 16);

/* =====================================================================
   Supabase: Zwischenspeicher und Protokoll
   Zugriff über die REST-Schnittstelle (PostgREST) mit fetch, ohne weitere
   Abhängigkeit. Jeder Aufruf hat ein kurzes Zeitlimit und wirft nie.
   ===================================================================== */
const SUPABASE_ZEITLIMIT_MS = 2500;
const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
/* Nur Protokoll und Host der Adresse zählen (ein „/rest/v1“ dahinter wird ignoriert). */
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};
const supabaseSchluessel = () => putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
const supabaseBereit = () => !!(supabaseUrl() && supabaseSchluessel());

/* Gibt { status, daten } zurück; status 0 heißt: nicht erreichbar oder nicht eingerichtet. */
async function supabaseRoh(pfad, { methode = "GET", koerper, prefer } = {}) {
  if (!supabaseBereit()) return { status: 0, daten: null };
  const abbruch = new AbortController();
  const zeit = setTimeout(() => abbruch.abort(), SUPABASE_ZEITLIMIT_MS);
  try {
    // Nur der alte service_role-Schlüssel ist ein JWT und geht zusätzlich als Bearer mit.
    const kopf = { apikey: supabaseSchluessel(), "Content-Type": "application/json" };
    if (supabaseSchluessel().startsWith("eyJ")) kopf.Authorization = "Bearer " + supabaseSchluessel();
    if (prefer) kopf.Prefer = prefer;
    const res = await fetch(supabaseUrl() + "/rest/v1/" + pfad, {
      method: methode,
      headers: kopf,
      body: koerper === undefined ? undefined : JSON.stringify(koerper),
      signal: abbruch.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      // Nur Status, Tabelle und Fehlercode ins Log, keine Inhalte
      const code = (text.match(/"code"\s*:\s*"([^"]{1,20})"/) || [])[1] || "";
      console.error("Supabase meldet einen Fehler:", res.status, pfad.split("?")[0], code);
      if (res.status >= 500) meldung.melde("frage", "supabase-" + res.status);
      return { status: res.status, daten: null };
    }
    if (res.status === 204) return { status: 204, daten: [] };
    const text = await res.text();
    return { status: res.status, daten: text ? JSON.parse(text) : [] };
  } catch (e) {
    console.error("Supabase nicht erreichbar:", e && (e.name === "AbortError" ? "zeitlimit" : e.name));
    meldung.melde("frage", e && e.name === "AbortError" ? "supabase-zeitlimit" : "supabase-verbindung");
    return { status: 0, daten: null };
  } finally {
    clearTimeout(zeit);
  }
}
const supabase = async (pfad, optionen) => (await supabaseRoh(pfad, optionen)).daten;

/* Vergleichsform der Frage. Keine Ähnlichkeitssuche. */
function normalisiere(frage) {
  return frage
    .normalize("NFC")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\s.,;:!?…]+$/u, "")
    .trim();
}

/* Gespeicherte Antwort zu dieser Frage, Sprache und diesem Stand des Systemteils. */
async function sucheAntwort(sprache, normalisiert) {
  const q = new URLSearchParams({
    select: "id,antwort,gefragt",
    sprache: "eq." + sprache,
    frage_normalisiert: "eq." + normalisiert,
    wissen_hash: "eq." + WISSEN_HASH,
    limit: "1",
  });
  const zeilen = await supabase("antworten?" + q);
  return Array.isArray(zeilen) && zeilen[0] && typeof zeilen[0].antwort === "string" ? zeilen[0] : null;
}

/* Neue Antwort ablegen; kommt dieselbe Frage gleichzeitig zweimal, wird zusammengeführt. */
async function speichereAntwort(eintrag) {
  const zeilen = await supabase("antworten?on_conflict=sprache,frage_normalisiert,wissen_hash", {
    methode: "POST",
    koerper: { ...eintrag, wissen_hash: WISSEN_HASH },
    prefer: "resolution=merge-duplicates,return=representation",
  });
  return Array.isArray(zeilen) && zeilen[0] ? zeilen[0] : null;
}

const zaehleTreffer = (antwortId) =>
  supabase("rpc/antwort_gefragt", { methode: "POST", koerper: { antwort_id: antwortId } });

/* Eine Zeile je Anfrage im Protokoll, auch Treffer aus dem Cache und Fehler.
   Fehlen die neuen Spalten (supabase/assistent.sql noch nicht ausgeführt), meldet
   PostgREST 400; dann geht die Zeile ein zweites Mal ohne sie hinaus. */
const NEUE_SPALTEN = ["gespraech", "schritt", "kennung"];
async function protokolliereAnfrage(eintrag) {
  const zeile = { ...eintrag, wissen_hash: WISSEN_HASH };
  const erst = await supabaseRoh("anfragen", { methode: "POST", koerper: zeile, prefer: "return=minimal" });
  if (erst.status === 400) {
    for (const spalte of NEUE_SPALTEN) delete zeile[spalte];
    await supabaseRoh("anfragen", { methode: "POST", koerper: zeile, prefer: "return=minimal" });
  }
}

/* Klick zum Erstgespräch: nur der Zeitpunkt, nur einmal je Zeile. */
const vermerkeKlick = (kennung) => {
  const q = new URLSearchParams({ kennung: "eq." + kennung, zur_anfrage_am: "is.null" });
  return supabaseRoh("anfragen?" + q, { methode: "PATCH", koerper: { zur_anfrage_am: new Date().toISOString() }, prefer: "return=minimal" });
};

/* Eine gespeicherte Antwort geht in kleinen Stücken hinaus, wie eine frische. */
async function liefereStueckweise(text, schreibe) {
  const SCHRITT = 24;
  for (let i = 0; i < text.length; i += SCHRITT) {
    schreibe({ text: text.slice(i, i + SCHRITT) });
    if (i + SCHRITT < text.length) await new Promise((r) => setTimeout(r, 12));
  }
}

/* Leerzeichen und Anführungszeichen um den Schlüssel herum werden entfernt. */
const schluessel = () => (process.env.ANTHROPIC_API_KEY || "").trim().replace(/^["']|["']$/g, "").trim();

let claude = null;
// Keine stillen Wiederholungen: Jeder Versuch zählt gegen die Frist (FRIST_MS).
const verbindung = () => claude || (claude = new Anthropic({ apiKey: schluessel(), maxRetries: 0, timeout: ZEITLIMIT_MS }));

/* Unterschrift für den Verlauf. Frühere Antworten kommen aus dem Browser zurück; ohne
   Prüfung ließen sich erfundene „Antworten des Assistenten“ unterschieben. Der Server
   unterschreibt deshalb jedes Paar (HMAC über Gespräch, Frage und Antwort in der Form,
   in der die Seite sie zurückschickt) und nimmt im Verlauf nur unterschriebene Paare an.
   Der Schlüssel wird aus ANTHROPIC_API_KEY abgeleitet (keine neue Umgebungsvariable,
   nichts gespeichert). Ohne Schlüssel gilt ein Zufallswert dieser Instanz. */
const ZUFALL = crypto.randomBytes(32);
const verlaufSchluessel = () => crypto.createHmac("sha256", schluessel() || ZUFALL).update("webgipfel-assistent-verlauf-1").digest();
const unterschrift = (gespraech, frage, antwort) => crypto
  .createHmac("sha256", verlaufSchluessel())
  .update(gespraech + "\u0000" + saeubere(frage, Infinity) + "\u0000" + saeubere(String(antwort).slice(0, MAX_ANTWORT_ZEICHEN), Infinity))
  .digest("hex");
function unterschriftStimmt(soll, ist) {
  if (typeof ist !== "string" || !/^[0-9a-f]{64}$/.test(ist)) return false;
  return crypto.timingSafeEqual(Buffer.from(soll, "hex"), Buffer.from(ist, "hex"));
}

/* Zählung je Besucher und Art (frage, klick) im Arbeitsspeicher dieser Instanz. */
const zugriffe = new Map();  // "art|besucher" -> Zeitpunkte
let alleFragen = [];         // Zeitpunkte aller Fragen dieser Instanz

function zuViele(art, besucher, jetzt) {
  const ab = jetzt - FENSTER_MS;
  // Abgelaufene Einträge bei jedem Aufruf entfernen: Nichts bleibt länger als das Fenster im Speicher.
  for (const [wer, zeiten] of zugriffe) if (!zeiten.some((t) => t > ab)) zugriffe.delete(wer);
  const schluesselZaehlung = art + "|" + besucher;
  const eigene = (zugriffe.get(schluesselZaehlung) || []).filter((t) => t > ab);
  const grenze = art === "klick" ? KLICKS_JE_BESUCHER : JE_BESUCHER;
  if (art === "frage") alleFragen = alleFragen.filter((t) => t > ab);
  if (eigene.length >= grenze || (art === "frage" && alleFragen.length >= JE_INSTANZ)) {
    zugriffe.set(schluesselZaehlung, eigene);
    return true;
  }
  eigene.push(jetzt);
  if (art === "frage") alleFragen.push(jetzt);
  zugriffe.set(schluesselZaehlung, eigene);
  return false;
}

/* Die Adresse dient nur dieser Zählung. Sie wird nur als HMAC mit einem Zufallswert
   dieser Instanz im Arbeitsspeicher gehalten (ohne den Zufallswert nicht umkehrbar),
   nirgends gespeichert und nie protokolliert. */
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

/* Nur die eigene Seite darf fragen. Das hält fremde Seiten fern, die die Funktion im
   Browser ihrer Besucher mitbenutzen wollen. Skripte hält es nicht auf, dafür sind
   Zählung und Ausgabengrenze da. */
function vonEigenerSeite(req) {
  if (req.headers["sec-fetch-site"] === "same-origin") return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try { return !!req.headers.origin && new URL(req.headers.origin).host === host; }
  catch { return false; }
}

/* Text säubern: Steuerzeichen raus, spitze Klammern raus (Fragen stehen zwischen
   <frage> und </frage>), Leerraum zusammenziehen. Zu lang: leer (abgelehnt). */
function saeubere(wert, hoechstens) {
  if (typeof wert !== "string") return "";
  const text = wert
    .normalize("NFC")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F‪-‮⁦-⁩]/g, "")
    .replace(/[<>]/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return text.length > hoechstens ? "" : text;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/* Verlauf prüfen. Gibt die Paare zurück oder null, wenn etwas nicht stimmt. Jedes Paar
   braucht die Unterschrift, die der Server zu diesem Gespräch ausgegeben hat. */
function pruefeVerlauf(roh, gespraech) {
  if (roh === undefined || roh === null) return [];
  if (!Array.isArray(roh) || roh.length > VERLAUF_PAARE) return null;
  const paare = [];
  let summe = 0;
  for (const eintrag of roh) {
    if (!eintrag || typeof eintrag !== "object") return null;
    const frage = saeubere(eintrag.frage, MAX_ZEICHEN);
    const antwort = saeubere(eintrag.antwort, MAX_ANTWORT_ZEICHEN);
    if (!frage || !antwort) return null;
    if (!gespraech || !unterschriftStimmt(unterschrift(gespraech, frage, antwort), eintrag.signatur)) return null;
    summe += frage.length + antwort.length;
    if (summe > VERLAUF_ZEICHEN) return null;
    paare.push({ frage, antwort });
  }
  return paare;
}

const alsFrage = (text) => "<frage>\n" + text + "\n</frage>";

function lehneAb(res, status, fehler) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify({ ok: false, fehler }));
}

/* Eine Zeile je Antwort im Vercel-Log, zum Nachmessen der Kosten. Die Frage selbst
   wird nicht protokolliert. */
function protokolliere(nachricht, schritt) {
  const u = nachricht.usage || {};
  console.log("Assistent:", JSON.stringify({
    modell: nachricht.model,
    ende: nachricht.stop_reason,
    schritt,
    eingabe: u.input_tokens,
    cache_neu: u.cache_creation_input_tokens,
    cache_gelesen: u.cache_read_input_tokens,
    ausgabe: u.output_tokens,
  }));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return lehneAb(res, 405, "methode");
  }
  if (!vonEigenerSeite(req)) return lehneAb(res, 403, "herkunft");

  let daten;
  try { daten = req.body; } catch { daten = {}; }  // Vercel wirft bei kaputtem JSON schon beim Lesen
  if (typeof daten === "string") {
    try { daten = JSON.parse(daten); } catch { daten = {}; }
  }
  if (!daten || typeof daten !== "object" || Array.isArray(daten)) daten = {};

  const start = Date.now();
  const besucher = besucherVon(req);

  /* ---- Anfrage B: Klick zum Erstgespräch vermerken ---- */
  if (daten.zur_anfrage !== undefined) {
    if (typeof daten.zur_anfrage !== "string" || !UUID.test(daten.zur_anfrage)) return lehneAb(res, 400, "eingabe");
    if (zuViele("klick", besucher, start)) return lehneAb(res, 429, "limit");
    await vermerkeKlick(daten.zur_anfrage.toLowerCase());
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.end('{"ok":true}');
  }

  // Der Kopf geht erst mit der ersten Zeile hinaus. Bis dahin kann ein Fehler
  // noch als sauberer HTTP-Status gemeldet werden.
  let begonnen = false;
  const schreibe = (ereignis) => {
    if (!begonnen) {
      begonnen = true;
      res.writeHead(200, {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
        "X-Content-Type-Options": "nosniff",
        "X-Accel-Buffering": "no",
      });
    }
    res.write(JSON.stringify(ereignis) + "\n");
  };

  // Honigtopf: Menschen sehen das Feld nicht. Ist es gefüllt, gibt es eine leere
  // Erfolgsantwort, und es entstehen keine Kosten.
  if (typeof daten.webseite === "string" && daten.webseite.trim() !== "") {
    schreibe({ ende: true });
    return res.end();
  }

  /* ---- Anfrage A: Frage stellen ---- */
  const frage = saeubere(daten.frage, MAX_ZEICHEN);
  // Gesprächs-Kennung: bei Folgefragen die mitgeschickte (falls gültig), sonst neu.
  const mitgeschickt = typeof daten.gespraech === "string" && UUID.test(daten.gespraech) ? daten.gespraech.toLowerCase() : null;
  const verlauf = pruefeVerlauf(daten.verlauf, mitgeschickt);
  if (!frage || !verlauf) {
    console.error("Assistent: Eingabe abgelehnt,", !frage ? "frage" : "verlauf");
    return lehneAb(res, 400, "eingabe");
  }
  const sprachCode = daten.sprache === "en" ? "en" : "de";
  const schritt = verlauf.length + 1;
  const gespraech = schritt > 1 ? mitgeschickt : crypto.randomUUID();
  const kennung = crypto.randomUUID();
  const zeile = { sprache: sprachCode, frage, gespraech, schritt, kennung };

  if (zuViele("frage", besucher, start)) return lehneAb(res, 429, "limit");

  /* Zwischenspeicher nur für die erste Frage eines Gesprächs. Die Protokollzeile
     wird vor dem Ende abgewartet, weil die Funktion danach eingefroren werden kann. */
  const normalisiert = normalisiere(frage);
  if (schritt === 1) {
    const gespeichert = await sucheAntwort(sprachCode, normalisiert);
    if (gespeichert) {
      await liefereStueckweise(gespeichert.antwort, schreibe);
      await Promise.all([
        zaehleTreffer(gespeichert.id),
        protokolliereAnfrage({ ...zeile, antwort: gespeichert.antwort, aus_cache: true, antwort_id: gespeichert.id, dauer_ms: Date.now() - start }),
      ]);
      console.log("Assistent:", JSON.stringify({ cache: "treffer", gefragt: (gespeichert.gefragt || 0) + 1 }));
      schreibe({ ende: true, gespraech, kennung, signatur: unterschrift(gespraech, frage, gespeichert.antwort) });
      return res.end();
    }
  }

  if (!schluessel() || !WISSEN) {
    console.error("Assistent nicht bereit:", !schluessel() ? "schluessel-fehlt" : "wissen-fehlt");
    await meldung.melde("frage", !schluessel() ? "schluessel-fehlt" : "wissen-fehlt");  // abwarten, damit Vercel die Meldung nicht abbricht
    return lehneAb(res, 503, "technik");
  }

  // Bisheriges Gespräch als abwechselnde Züge, die neue Frage zuletzt.
  const messages = [];
  for (const paar of verlauf) {
    messages.push({ role: "user", content: alsFrage(paar.frage) });
    messages.push({ role: "assistant", content: paar.antwort });
  }
  messages.push({ role: "user", content: alsFrage(frage) });

  const anfrage = {
    model: MODELL,
    max_tokens: MAX_TOKENS,
    output_config: { effort: AUFWAND },
    // Wissen unverändert vorn und zwischengespeichert, dann die Sprache, dann das Gespräch.
    system: [
      { type: "text", text: WISSEN, cache_control: { type: "ephemeral" } },
      { type: "text", text: SPRACHE[sprachCode] },
    ],
    messages,
  };

  let zeichen = 0;
  let text = "";
  let lauf = null;
  // Gesamtfrist für alle Versuche: Danach wird abgebrochen, bevor Vercel die Funktion beendet.
  let fristVorbei = false;
  const frist = setTimeout(() => { fristVorbei = true; if (lauf) lauf.abort(); }, Math.max(1000, FRIST_MS - (Date.now() - start)));
  // Schließt der Besucher die Seite, endet auch die Anfrage an Claude.
  res.on("close", () => { if (!res.writableEnded && lauf) lauf.abort(); });

  // Mit Ersatzmodell: Lehnt das Modell eine harmlose Frage ab, versucht die API in
  // bestimmten Fällen selbst ein anderes.
  const frageClaude = (mitErsatz) => {
    lauf = mitErsatz
      ? verbindung().beta.messages.stream({ ...anfrage, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
      : verbindung().messages.stream(anfrage);
    lauf.on("text", (stueck) => {
      zeichen += stueck.length;
      text += stueck;
      schreibe({ text: stueck });
    });
    return lauf.finalMessage();
  };

  try {
    let nachricht;
    try {
      nachricht = await frageClaude(true);
    } catch (e) {
      // Das Ersatzmodell ist eine Vorabfunktion. Weist die API die Anfrage deshalb
      // zurück, geht dieselbe Frage einmal ohne sie hinaus.
      if (!(e instanceof Anthropic.BadRequestError) || begonnen || FRIST_MS - (Date.now() - start) < 5000) throw e;
      console.error("Claude API weist die Anfrage zurück, zweiter Versuch ohne Ersatzmodell:", e.status);
      nachricht = await frageClaude(false);
    }
    protokolliere(nachricht, schritt);

    const eintrag = { ...zeile, antwort: zeichen ? text : null, aus_cache: false, modell: nachricht.model, dauer_ms: Date.now() - start };
    if (nachricht.stop_reason === "refusal") {
      schreibe({ fehler: "abgelehnt" });
      await protokolliereAnfrage({ ...eintrag, antwort: null, fehler: "abgelehnt" });
    } else if (!zeichen) {
      meldung.melde("frage", "claude-leere-antwort");
      schreibe({ fehler: "technik" });
      await protokolliereAnfrage({ ...eintrag, fehler: "technik" });
    } else {
      // Nur vollständige erste Antworten werden zum Zwischenspeicher.
      let antwortId = null;
      if (schritt === 1 && nachricht.stop_reason === "end_turn") {
        const gespeichert = await speichereAntwort({ sprache: sprachCode, frage_normalisiert: normalisiert, frage, antwort: text, modell: nachricht.model });
        antwortId = gespeichert ? gespeichert.id : null;
      }
      await protokolliereAnfrage({ ...eintrag, antwort_id: antwortId });
      schreibe({ ende: true, gespraech, kennung, signatur: unterschrift(gespraech, frage, text) });
    }
    clearTimeout(frist);
    return res.end();
  } catch (e) {
    clearTimeout(frist);
    if (e instanceof Anthropic.APIUserAbortError && !fristVorbei) return res.end();

    let status = 503;
    let fehler = "technik";
    let grund = "unbekannt";
    if (fristVorbei) {
      grund = "frist";
    } else if (e instanceof Anthropic.RateLimitError) {
      status = 429;
      fehler = "limit";
      grund = "anfragegrenze-der-api";
    } else if (e instanceof Anthropic.AuthenticationError) {
      grund = "schluessel-ungueltig";
    } else if (e instanceof Anthropic.PermissionDeniedError) {
      grund = "keine-berechtigung";
    } else if (e instanceof Anthropic.APIConnectionError) {
      grund = "verbindung";
    } else if (e instanceof Anthropic.APIError) {
      grund = "api-" + e.status;
    }
    // Der Grund steht nur im Log, nie in der Antwort an den Browser.
    console.error("Assistent, Fehler bei Claude:", grund);
    meldung.melde("frage", "claude-" + grund);  // läuft im Hintergrund weiter

    await protokolliereAnfrage({ ...zeile, antwort: zeichen ? text : null, aus_cache: false, fehler: fehler + ":" + grund, dauer_ms: Date.now() - start });
    if (begonnen) {
      schreibe({ fehler });
      return res.end();
    }
    return lehneAb(res, status, fehler);
  }
};

/* Nur für Tests: dieselbe Unterschrift, die die Seite im Verlauf zurückschickt. */
module.exports.unterschrift = unterschrift;
