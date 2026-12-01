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
 * Anfrage:  POST { frage: string, sprache: "de" | "en", webseite?: string }
 *           (webseite ist der Honigtopf und muss leer sein)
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
 * Umgebungsvariable (in Vercel setzen, NIE im Repository):
 *   ANTHROPIC_API_KEY   Schlüssel aus der Claude Console
 *
 * Die Abhängigkeit @anthropic-ai/sdk steht in package.json. Vercel installiert sie
 * beim Ausliefern selbst. Dass die Wissensdatei mit in die Funktion wandert und wie
 * lange sie laufen darf, steht in vercel.json.
 */

const fs = require("fs");
const path = require("path");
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
const JE_INSTANZ = 60;

/* Wissensdatei einmal je Instanz laden. Kommentare darin sind Hinweise für
   Menschen, das Modell bekommt sie nicht. Der Text bleibt bei jeder Anfrage
   derselbe, nur dann greift der Zwischenspeicher der API. */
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

/* Leerzeichen, Zeilenumbrüche und Anführungszeichen um den Schlüssel herum sind ein
   häufiger Fehler beim Einfügen in Vercel. Sie werden entfernt, statt daran zu scheitern. */
const schluessel = () => (process.env.ANTHROPIC_API_KEY || "").trim().replace(/^["']|["']$/g, "").trim();

let claude = null;
const verbindung = () => claude || (claude = new Anthropic({ apiKey: schluessel(), maxRetries: 1, timeout: ZEITLIMIT_MS }));

const zugriffe = new Map();  // Besucher -> Zeitpunkte seiner Fragen
let alleZugriffe = [];       // Zeitpunkte aller Fragen dieser Instanz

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
  const sprache = daten.sprache === "en" ? "Englisch" : "Deutsch";

  if (zuViele(besucherVon(req), Date.now())) return lehneAb(res, 429, "limit");

  if (!schluessel() || !WISSEN) {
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
    system: [{ type: "text", text: WISSEN, cache_control: { type: "ephemeral" } }],
    messages: [{
      role: "user",
      content: "Sprachfassung der Seite: " + sprache + "\n\n<frage>\n" + frage + "\n</frage>",
    }],
  };

  let zeichen = 0;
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

    if (nachricht.stop_reason === "refusal") schreibe({ fehler: "abgelehnt" });
    else if (!zeichen) schreibe({ fehler: "technik" });
    else schreibe({ ende: true });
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

    if (begonnen) {
      schreibe({ fehler, grund });
      return res.end();
    }
    return lehneAb(res, status, fehler, grund);
  }
};
