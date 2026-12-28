/**
 * KI-Assistent im FAQ-Bereich von webgipfel
 * ------------------------------------------
 * Gegenstück zum Eingabefeld im Abschnitt #faq (index.html, en/index.html) und
 * zum Block „KI-Assistent" in assets/site.js.
 *
 * Nimmt eine Besucherfrage entgegen, schickt sie zusammen mit der Wissensdatei
 * api/_wissen.md an die Claude API und reicht die Antwort als Strom zurück.
 * Der Browser spricht nie direkt mit Claude, der Schlüssel bleibt auf dem Server.
 *
 * Zwischenspeicher und Protokoll in Supabase (seit 12/2026):
 *   Vor der Anfrage an Claude sucht die Funktion in der Tabelle „antworten", ob
 *   dieselbe Frage (normalisiert: Kleinbuchstaben, Leerzeichen zusammengezogen,
 *   Satzzeichen am Ende entfernt) in derselben Sprache und zum selben Stand der
 *   Wissensdatei schon beantwortet wurde. Treffer: Die gespeicherte Antwort geht
 *   zurück, Claude wird nicht gefragt. Kein Treffer: Claude antwortet wie bisher,
 *   Frage und Antwort werden gespeichert. Ändert sich die Wissensdatei, ändert sich
 *   ihr Hash, und alte Antworten werden nicht mehr ausgeliefert.
 *   Jede Anfrage landet außerdem in der Tabelle „anfragen" (Frage, Antwort, Sprache,
 *   Datum, aus dem Cache oder nicht, Fehler). Fällt Supabase aus oder fehlen die
 *   Variablen, antwortet der Bot wie zuvor über Claude; Supabase-Fehler stehen nur
 *   im Vercel-Log. Das Schema steht in supabase/schema.sql.
 *
 * Anfrage:  POST { frage: string, sprache: "de" | "en", webseite?: string }
 *           (webseite ist der Honigtopf und muss leer sein)
 *           Zusätzlich für das Beispielhotel auf ki-loesungen.html (seit 28.12.2026):
 *           ort: "hotel"  nimmt api/_hotel.md statt api/_wissen.md,
 *           verlauf: [{ frage, antwort }]  die letzten Nachrichten des Gesprächs.
 *           Fragen mit Verlauf laufen am Zwischenspeicher vorbei.
 *
 * Antwort:  Zeilenweise JSON, eine Zeile je Ereignis:
 *             {"text":"…"}        Textstück der Antwort
 *             {"ende":true}       Antwort vollständig
 *             {"fehler":"…"}      Abbruch nach Beginn: "abgelehnt" oder "technik"
 *           Scheitert die Anfrage vor dem ersten Textstück, kommt stattdessen ein
 *           HTTP-Status mit { ok:false, fehler }:
 *             400 eingabe · 403 herkunft · 405 methode · 429 limit · 503 technik
 *           Bei "technik" und "limit" steht zusätzlich ein grober Grund dabei, etwa
 *           "schluessel-fehlt", "schluessel-ungueltig" oder "api-400". Er dient der
 *           Fehlersuche und nennt nie einen Wert.
 *
 * Umgebungsvariablen (in Vercel setzen, NIE im Repository):
 *   ANTHROPIC_API_KEY          Schlüssel aus der Claude Console
 *   SUPABASE_URL               Adresse des Supabase-Projekts, z. B. https://abc.supabase.co
 *                              (ein Pfad wie /rest/v1 dahinter wird ignoriert)
 *   SUPABASE_SERVICE_ROLE_KEY  Geheimer Schlüssel aus Supabase → Project Settings → API Keys:
 *                              der „Secret key" (sb_secret_…) oder in der alten Ansicht der
 *                              „service_role"-Schlüssel (eyJ…). Beide umgehen Row Level
 *                              Security und gehören nur auf den Server, nie in den Browser.
 *
 * Die Abhängigkeit @anthropic-ai/sdk steht in package.json. Vercel installiert sie
 * beim Ausliefern selbst. Dass die Wissensdatei mit in die Funktion wandert und wie
 * lange sie laufen darf, steht in vercel.json.
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Anthropic = require("@anthropic-ai/sdk");

/* Modell und Aufwand: ein Wechsel ist eine Zeile. */
const MODELL = "claude-sonnet-5-5";
const AUFWAND = "low";       // low | medium | high. Startwert für kurze Antworten.
const MAX_TOKENS = 4000;     // Deckel je Antwort, Nachdenken und Text zusammen
const MAX_ZEICHEN = 500;     // wie maxlength am Eingabefeld
const ZEITLIMIT_MS = 25000;  // bleibt unter maxDuration (30 s) in vercel.json

/* Notbremse je Serverinstanz. Sie ersetzt weder die Ausgabengrenze in der Claude
   Console noch eine Firewall-Regel: Instanzen teilen sich keinen Speicher, und
   nach einem Neustart beginnt die Zählung von vorn. */
const FENSTER_MS = 10 * 60 * 1000;
const JE_BESUCHER = 6;
const JE_BESUCHER_HOTEL = 12; // ein Gespräch mit dem Beispielhotel braucht mehrere Nachrichten
const JE_INSTANZ = 60;
const MAX_VERLAUF = 4;        // so viele frühere Nachrichten gehen beim Hotel mit

/* Wissensdatei einmal je Instanz laden. Kommentare darin sind Hinweise für
   Menschen, das Modell bekommt sie nicht. Der Text bleibt bei jeder Anfrage
   derselbe, nur dann greift der Zwischenspeicher der API. */
function ladeWissen(datei) {
  const orte = [path.join(__dirname, datei), path.join(process.cwd(), "api", datei)];
  for (const ort of orte) {
    try {
      return fs.readFileSync(ort, "utf8")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
    } catch { /* nächsten Ort versuchen */ }
  }
  console.error("Wissensdatei api/" + datei + " nicht gefunden.");
  return "";
}
/* Stand der Wissensdatei. Jede Änderung am Text ergibt einen neuen Hash, und
   gespeicherte Antworten zum alten Stand werden nicht mehr ausgeliefert. */
const mitHash = (text) => ({ text, hash: crypto.createHash("sha256").update(text).digest("hex").slice(0, 16) });
const WISSEN = { webgipfel: mitHash(ladeWissen("_wissen.md")), hotel: mitHash(ladeWissen("_hotel.md")) };

/* =====================================================================
   Supabase: Zwischenspeicher und Protokoll
   Zugriff über die REST-Schnittstelle (PostgREST) mit fetch, ohne weitere
   Abhängigkeit. Jeder Aufruf hat ein kurzes Zeitlimit und wirft nie: Scheitert
   er, kommt null zurück, der Fehler steht im Log, und der Bot antwortet über
   Claude. Die Schlüssel werden wie der Claude-Schlüssel von Einfügefehlern
   befreit.
   ===================================================================== */
const SUPABASE_ZEITLIMIT_MS = 2500;
const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
/* Nur Protokoll und Host der Adresse zählen. Wer bei Vercel die REST-Adresse mit
   „/rest/v1" oder einen Schrägstrich am Ende einträgt, bekommt trotzdem die
   richtigen Pfade. */
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};
const supabaseSchluessel = () => putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
const supabaseBereit = () => !!(supabaseUrl() && supabaseSchluessel());

async function supabase(pfad, { methode = "GET", koerper, prefer } = {}) {
  if (!supabaseBereit()) return null;
  const abbruch = new AbortController();
  const zeit = setTimeout(() => abbruch.abort(), SUPABASE_ZEITLIMIT_MS);
  try {
    // Der Schlüssel geht im Kopf „apikey" mit. Nur der alte service_role-Schlüssel ist
    // ein JWT und wird zusätzlich als Bearer gesendet; ein neuer sb_secret-Schlüssel
    // würde dort als ungültiges JWT abgewiesen.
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
      console.error("Supabase meldet einen Fehler:", res.status, pfad.split("?")[0], text.slice(0, 200));
      return null;
    }
    if (res.status === 204) return [];
    const text = await res.text();
    return text ? JSON.parse(text) : [];
  } catch (e) {
    console.error("Supabase nicht erreichbar:", e && (e.name === "AbortError" ? "zeitlimit" : e.message));
    return null;
  } finally {
    clearTimeout(zeit);
  }
}

/* Vergleichsform der Frage: Kleinbuchstaben, Leerzeichen zusammengezogen,
   Leerzeichen und Satzzeichen am Ende entfernt. Keine Ähnlichkeitssuche. */
function normalisiere(frage) {
  return frage
    .normalize("NFC")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\s.,;:!?…]+$/u, "")
    .trim();
}

/* Gespeicherte Antwort zu dieser Frage, Sprache und diesem Stand der Wissensdatei. */
async function sucheAntwort(sprache, normalisiert, hash) {
  const q = new URLSearchParams({
    select: "id,antwort,gefragt",
    sprache: "eq." + sprache,
    frage_normalisiert: "eq." + normalisiert,
    wissen_hash: "eq." + hash,
    limit: "1",
  });
  const zeilen = await supabase("antworten?" + q);
  return Array.isArray(zeilen) && zeilen[0] && typeof zeilen[0].antwort === "string" ? zeilen[0] : null;
}

/* Neue Antwort ablegen. Kommt dieselbe Frage gleichzeitig zweimal an, gewinnt die
   erste Zeile, die zweite wird zusammengeführt (merge-duplicates), es gibt also nie
   einen Fehler wegen doppelter Schlüssel. Gibt die Zeile mit id zurück. */
async function speichereAntwort(eintrag, hash) {
  const zeilen = await supabase("antworten?on_conflict=sprache,frage_normalisiert,wissen_hash", {
    methode: "POST",
    koerper: { ...eintrag, wissen_hash: hash },
    prefer: "resolution=merge-duplicates,return=representation",
  });
  return Array.isArray(zeilen) && zeilen[0] ? zeilen[0] : null;
}

const zaehleTreffer = (antwortId) =>
  supabase("rpc/antwort_gefragt", { methode: "POST", koerper: { antwort_id: antwortId } });

/* Eine Zeile je Anfrage im Protokoll: auch Treffer aus dem Cache und Fehler. */
const protokolliereAnfrage = (eintrag, hash) =>
  supabase("anfragen", { methode: "POST", koerper: { ...eintrag, wissen_hash: hash }, prefer: "return=minimal" });

/* Eine gespeicherte Antwort geht in kleinen Stücken hinaus, damit sie im Chat-Fenster
   genauso erscheint wie eine frische Antwort von Claude, nur schneller. */
async function liefereStueckweise(text, schreibe) {
  const SCHRITT = 24;
  for (let i = 0; i < text.length; i += SCHRITT) {
    schreibe({ text: text.slice(i, i + SCHRITT) });
    if (i + SCHRITT < text.length) await new Promise((r) => setTimeout(r, 12));
  }
}

/* Leerzeichen, Zeilenumbrüche und Anführungszeichen um den Schlüssel herum sind ein
   häufiger Fehler beim Einfügen in Vercel. Sie werden entfernt, statt daran zu scheitern. */
const schluessel = () => (process.env.ANTHROPIC_API_KEY || "").trim().replace(/^["']|["']$/g, "").trim();

let claude = null;
const verbindung = () => claude || (claude = new Anthropic({ apiKey: schluessel(), maxRetries: 1, timeout: ZEITLIMIT_MS }));

const zugriffe = new Map();  // Besucher -> Zeitpunkte seiner Fragen
let alleZugriffe = [];       // Zeitpunkte aller Fragen dieser Instanz

function zuViele(besucher, jetzt, grenze) {
  const ab = jetzt - FENSTER_MS;
  alleZugriffe = alleZugriffe.filter((t) => t > ab);
  const eigene = (zugriffe.get(besucher) || []).filter((t) => t > ab);
  if (alleZugriffe.length >= JE_INSTANZ || eigene.length >= grenze) {
    zugriffe.set(besucher, eigene);
    return true;
  }
  eigene.push(jetzt);
  alleZugriffe.push(jetzt);
  zugriffe.set(besucher, eigene);
  // Alte Einträge aufräumen, damit die Liste nicht wächst.
  if (zugriffe.size > 500) {
    for (const [wer, zeiten] of zugriffe) if (!zeiten.some((t) => t > ab)) zugriffe.delete(wer);
  }
  return false;
}

/* Die Adresse dient nur dieser Zählung. Sie bleibt im Arbeitsspeicher und wird
   nirgends protokolliert. */
function besucherVon(req) {
  const weitergereicht = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return req.headers["x-real-ip"] || weitergereicht || (req.socket && req.socket.remoteAddress) || "unbekannt";
}

/* Nur das Formular der eigenen Seite darf fragen. Das hält fremde Seiten fern,
   die die Funktion im Browser ihrer Besucher mitbenutzen wollen. Skripte kann es
   nicht aufhalten, dafür sind Zählung und Ausgabengrenze da. */
function vonEigenerSeite(req) {
  if (req.headers["sec-fetch-site"] === "same-origin") return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try { return !!req.headers.origin && new URL(req.headers.origin).host === host; }
  catch { return false; }
}

function saeubere(wert) {
  if (typeof wert !== "string") return "";
  const text = wert
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, " ")   // die Frage steht später zwischen <frage> und </frage>
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return text.length > MAX_ZEICHEN ? "" : text;
}

function lehneAb(res, status, fehler, grund) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(grund ? { ok: false, fehler, grund } : { ok: false, fehler }));
}

/* Eine Zeile je Antwort im Vercel-Log, zum Nachmessen der Kosten. Die Frage
   selbst wird nicht protokolliert. */
function protokolliere(nachricht) {
  const u = nachricht.usage || {};
  console.log("Assistent:", JSON.stringify({
    modell: nachricht.model,
    ende: nachricht.stop_reason,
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

  let daten = req.body;
  if (typeof daten === "string") {
    try { daten = JSON.parse(daten); } catch { daten = {}; }
  }
  if (!daten || typeof daten !== "object") daten = {};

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

  // Honigtopf: Menschen sehen das Feld nicht. Ist es gefüllt, bekommt der Bot
  // eine leere Erfolgsantwort und es entstehen keine Kosten.
  if (typeof daten.webseite === "string" && daten.webseite.trim() !== "") {
    schreibe({ ende: true });
    return res.end();
  }

  const frage = saeubere(daten.frage);
  if (!frage) return lehneAb(res, 400, "eingabe");
  const sprachCode = daten.sprache === "en" ? "en" : "de";
  const sprache = sprachCode === "en" ? "Englisch" : "Deutsch";

  const hotel = daten.ort === "hotel";
  const wissen = hotel ? WISSEN.hotel : WISSEN.webgipfel;
  // Der Verlauf kommt aus dem Browser und wird behandelt wie jede andere Eingabe.
  const verlauf = (hotel && Array.isArray(daten.verlauf) ? daten.verlauf : [])
    .slice(-MAX_VERLAUF)
    .map((v) => ({ frage: saeubere(v && v.frage), antwort: saeubere(v && v.antwort) }))
    .filter((v) => v.frage && v.antwort);

  const start = Date.now();
  if (zuViele((hotel ? "hotel " : "") + besucherVon(req), start, hotel ? JE_BESUCHER_HOTEL : JE_BESUCHER)) return lehneAb(res, 429, "limit");

  /* Zwischenspeicher: Dieselbe Frage in derselben Sprache zum selben Stand der
     Wissensdatei wird aus Supabase beantwortet, ohne Anfrage an Claude. Die
     Protokollzeile wird vor dem Ende abgewartet, weil die Funktion nach dem
     Abschluss der Antwort eingefroren werden kann. */
  const normalisiert = normalisiere(frage);
  const gespeichert = verlauf.length ? null : await sucheAntwort(sprachCode, normalisiert, wissen.hash);
  if (gespeichert) {
    await liefereStueckweise(gespeichert.antwort, schreibe);
    await Promise.all([
      zaehleTreffer(gespeichert.id),
      protokolliereAnfrage({ sprache: sprachCode, frage, antwort: gespeichert.antwort, aus_cache: true, antwort_id: gespeichert.id, dauer_ms: Date.now() - start }, wissen.hash),
    ]);
    console.log("Assistent:", JSON.stringify({ cache: "treffer", gefragt: (gespeichert.gefragt || 0) + 1 }));
    schreibe({ ende: true });
    return res.end();
  }

  if (!schluessel() || !wissen.text) {
    // Der Grund sagt nur, WAS fehlt, nie einen Wert. Er steht auch im Vercel-Log.
    const grund = !schluessel() ? "schluessel-fehlt" : "wissen-fehlt";
    console.error("Assistent nicht bereit:", grund);
    return lehneAb(res, 503, "technik", grund);
  }

  const anfrage = {
    model: MODELL,
    max_tokens: MAX_TOKENS,
    output_config: { effort: AUFWAND },
    // Wissensdatei unverändert vorn und zwischengespeichert, die Frage hinten.
    system: [{ type: "text", text: wissen.text, cache_control: { type: "ephemeral" } }],
    messages: [...verlauf.flatMap((v) => [
      { role: "user", content: "<frage>\n" + v.frage + "\n</frage>" },
      { role: "assistant", content: v.antwort },
    ]), {
      role: "user",
      content: "Sprachfassung der Seite: " + sprache + "\n\n<frage>\n" + frage + "\n</frage>",
    }],
  };

  let zeichen = 0;
  let text = "";
  let lauf = null;
  // Schließt der Besucher die Seite, endet auch die Anfrage an Claude.
  res.on("close", () => { if (!res.writableEnded && lauf) lauf.abort(); });

  // Mit Ersatzmodell: Lehnt das Modell eine harmlose Frage ab, versucht die API
  // in bestimmten Fällen selbst ein anderes (derzeit Claude Sonnet 5).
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
      // Das Ersatzmodell ist eine Vorabfunktion der API. Weist die API die Anfrage
      // deshalb zurück, geht dieselbe Frage einmal ohne sie hinaus.
      if (!(e instanceof Anthropic.BadRequestError) || begonnen) throw e;
      console.error("Claude API weist die Anfrage zurück, zweiter Versuch ohne Ersatzmodell:", e.message);
      nachricht = await frageClaude(false);
    }
    protokolliere(nachricht);

    const eintrag = { sprache: sprachCode, frage, antwort: zeichen ? text : null, aus_cache: false, modell: nachricht.model, dauer_ms: Date.now() - start };
    if (nachricht.stop_reason === "refusal") {
      schreibe({ fehler: "abgelehnt" });
      await protokolliereAnfrage({ ...eintrag, antwort: null, fehler: "abgelehnt" }, wissen.hash);
    } else if (!zeichen) {
      schreibe({ fehler: "technik" });
      await protokolliereAnfrage({ ...eintrag, fehler: "technik" }, wissen.hash);
    } else {
      // Nur vollständige Antworten werden zum Zwischenspeicher. Eine am Deckel
      // (max_tokens) abgeschnittene Antwort soll kein zweites Mal ausgeliefert werden.
      let antwortId = null;
      if (nachricht.stop_reason === "end_turn" && !verlauf.length) {
        const zeile = await speichereAntwort({ sprache: sprachCode, frage_normalisiert: normalisiert, frage, antwort: text, modell: nachricht.model }, wissen.hash);
        antwortId = zeile ? zeile.id : null;
      }
      await protokolliereAnfrage({ ...eintrag, antwort_id: antwortId }, wissen.hash);
      schreibe({ ende: true });
    }
    return res.end();
  } catch (e) {
    if (e instanceof Anthropic.APIUserAbortError) return res.end();

    let status = 503;
    let fehler = "technik";
    let grund = "unbekannt";
    if (e instanceof Anthropic.RateLimitError) {
      status = 429;
      fehler = "limit";
      grund = "anfragegrenze-der-api";
      console.error("Claude API: Anfragegrenze erreicht.");
    } else if (e instanceof Anthropic.AuthenticationError) {
      grund = "schluessel-ungueltig";
      console.error("Claude API: Schlüssel ungültig.");
    } else if (e instanceof Anthropic.PermissionDeniedError) {
      grund = "keine-berechtigung";
      console.error("Claude API: Schlüssel ohne Berechtigung für diese Anfrage.", e.message);
    } else if (e instanceof Anthropic.APIConnectionError) {
      grund = "verbindung";
      console.error("Claude API nicht erreichbar:", e.message);
    } else if (e instanceof Anthropic.APIError) {
      grund = "api-" + e.status;
      console.error("Claude API meldet einen Fehler:", e.status, e.message);
    } else {
      console.error("Assistent, unerwarteter Fehler:", e && e.message);
    }

    await protokolliereAnfrage({ sprache: sprachCode, frage, antwort: zeichen ? text : null, aus_cache: false, fehler: fehler + ":" + grund, dauer_ms: Date.now() - start }, wissen.hash);
    if (begonnen) {
      schreibe({ fehler, grund });
      return res.end();
    }
    return lehneAb(res, status, fehler, grund);
  }
};
