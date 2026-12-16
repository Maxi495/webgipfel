/**
 * Kontakt webgipfel: Projekt-Anfrage und Rückruf-Bitte
 * -----------------------------------------------------
 * Vertrag für die Kontaktseite (Felder, Kennungen, Beispiele, lokaler Test):
 * Neuaufbau/Schnittstelle-Kontakt.md
 *
 *   GET  /api/kontakt   Zeitmarke für die Mindestzeit  -> { ok, kennung: "marke", marke, warten }
 *   POST /api/kontakt   JSON mit art "anfrage" oder "rueckruf"
 *
 * Ablauf eines POST:
 *   1. eigene Seite? JSON? Honigtopf leer? Felder in Ordnung? Zeitmarke alt genug?
 *   2. Begrenzung je Absender (nur im Speicher, nur verschlüsselte Schlüssel)
 *   3. Mail an webgipfel über Resend. Scheitert sie, antwortet die Funktion "stoerung".
 *   4. Erst danach und ohne Einfluss auf die Antwort: Bestätigung an den Kunden
 *      (nur bei einer Anfrage, höchstens eine je Adresse in 24 Stunden) und eine
 *      Zeile in der Supabase-Tabelle kontakt_zaehlung. Fehler landen ohne
 *      persönliche Daten im Protokoll.
 *
 * Datenschutz: Name, E-Mail, Unternehmen, Beschreibung und Telefonnummer stehen nur
 * in der Mail an webgipfel. Die Zählung kennt Art, Leistungen, Sprache, Herkunfts-
 * Kennung und die volle Stunde. Protokolle enthalten nur feste Wörter und Fehlercodes.
 * Die Bestätigung an den Kunden enthält keinen Text aus dem Formular.
 *
 * Ohne npm-Paket: Resend und Supabase werden per fetch über ihre REST-Schnittstellen
 * aufgerufen (wie in api/anmelden.js und api/frage.js).
 *
 * Umgebungsvariablen (in Vercel setzen, nie im Repository):
 *   RESEND_API_KEY             Schlüssel aus Resend (re_…). Aus ihm wird auch der
 *                              Schlüssel der Zeitmarken abgeleitet.
 *   CONTACT_FROM               Absender. Bestätigungen an Kunden kommen nur an, wenn
 *                              das eine Adresse auf der in Resend bestätigten Domain ist.
 *   CONTACT_TO                 Postfach von webgipfel; zugleich Antwort-Adresse der Bestätigung
 *   SUPABASE_URL               für die Zählung; fehlt sie, wird nur nicht gezählt
 *   SUPABASE_SERVICE_ROLE_KEY  geheimer Server-Schlüssel (sb_secret_… oder eyJ…)
 */
"use strict";

const crypto = require("node:crypto");
const { domainToASCII } = require("node:url");
const meldung = require("./_meldung.js");  // Fehler-Meldung per Mail, gebündelt (Phase 5)

/* =====================================================================
   Einstellungen
   ===================================================================== */
const LEISTUNGEN = {
  webdesign: "Websites",
  "landing-pages": "Landing Pages",
  onlineshops: "Onlineshops",
  seo: "SEO",
  werbeanzeigen: "Werbeanzeigen",
  "ki-loesungen": "KI-Lösungen",
  "3d": "3D",
  logo: "Logo und Erscheinungsbild",
  inhalte: "Texte, Fotos, Videos",
  betreuung: "Betreuung und Hosting",
  unsicher: "Noch unsicher",
};
const MAX = { name: 120, unternehmen: 160, email: 254, beschreibung: 5000, telefon: 30, wann: 120 };

const MINDESTZEIT_MS = 3000;                     // so lange mindestens zwischen Marke und Absenden
const MARKE_GUELTIG_MS = 12 * 60 * 60 * 1000;    // danach gibt es eine neue Marke
const FENSTER_MS = 60 * 60 * 1000;               // Begrenzung: Zeitfenster
const JE_ABSENDER = 5;                           //   so viele Sendungen je Absender im Fenster
const JE_INSTANZ = 60;                           //   so viele insgesamt je Server-Instanz im Fenster
const BESTAETIGUNG_FENSTER_MS = 24 * 60 * 60 * 1000;  // höchstens eine Bestätigung je Adresse
const BESTAETIGUNGEN_JE_TAG = 30;                // Deckel: ab so vielen Anfragen in 24 Stunden keine Bestätigung mehr
const ZEITLIMIT_MAIL_MS = 6000;                  // Mail an webgipfel
const ZEITLIMIT_NACH_MS = 3500;                  // Bestätigung und Zählung (laufen gleichzeitig)
const ZEITLIMIT_DECKEL_MS = 1500;                // Nachsehen, wie viele Anfragen es heute schon gab
// Zusammen höchstens etwa 6 + 1,5 + 3,5 s; vercel.json erlaubt der Funktion 15 s.

const RESEND_URL = "https://api.resend.com/emails";
const POSTFACH = "webgipfel51@gmail.com";        // steht auch auf der Seite

/* =====================================================================
   Umgebung (Werte von Einfügefehlern befreit, wie in api/anmelden.js)
   ===================================================================== */
const putze = (wert) => (wert || "").trim().replace(/^["']|["']$/g, "").trim();
const supabaseUrl = () => {
  const roh = putze(process.env.SUPABASE_URL);
  if (!roh) return "";
  try { return new URL(/^https?:\/\//i.test(roh) ? roh : "https://" + roh).origin; }
  catch { return ""; }
};

/* =====================================================================
   Zeitmarke: Der Server stempelt die Zeit und unterschreibt sie. So lässt sich
   die Mindestzeit prüfen, ohne etwas zu speichern, auch über mehrere Instanzen.
   ===================================================================== */
function markenSchluessel() {
  const key = putze(process.env.RESEND_API_KEY);
  return key ? crypto.createHash("sha256").update("webgipfel/kontakt/zeitmarke/v1\n" + key).digest() : null;
}

function neueMarke(jetzt) {
  const schluessel = markenSchluessel();
  if (!schluessel) return "";
  const zeit = jetzt.toString(36);
  return zeit + "." + crypto.createHmac("sha256", schluessel).update("marke:" + zeit).digest("base64url");
}

/* Ergebnis: { ok: true } oder { ok: false, rest } (rest = Millisekunden bis zur Mindestzeit) */
function pruefeMarke(marke, jetzt) {
  const schluessel = markenSchluessel();
  if (!schluessel || typeof marke !== "string" || marke.length > 80) return { ok: false };
  const [zeit, unterschrift] = marke.split(".");
  if (!zeit || !unterschrift || !/^[0-9a-z]{1,12}$/.test(zeit)) return { ok: false };
  const soll = Buffer.from(crypto.createHmac("sha256", schluessel).update("marke:" + zeit).digest("base64url"));
  const ist = Buffer.from(unterschrift);
  if (soll.length !== ist.length || !crypto.timingSafeEqual(soll, ist)) return { ok: false };
  const alter = jetzt - parseInt(zeit, 36);
  if (alter < 0 || alter > MARKE_GUELTIG_MS) return { ok: false };
  if (alter < MINDESTZEIT_MS) return { ok: false, rest: MINDESTZEIT_MS - alter };
  return { ok: true };
}

/* =====================================================================
   Begrenzung, nur im Speicher dieser Instanz. Schlüssel sind HMAC-Werte mit
   einem Zufallssalz, das beim Start entsteht: Keine IP- oder Mail-Adresse
   liegt im Klartext vor, und alles verschwindet mit der Instanz.
   ===================================================================== */
const SALZ = crypto.randomBytes(32);
const verschleiere = (wert) => crypto.createHmac("sha256", SALZ).update(String(wert)).digest("base64url").slice(0, 22);

const sendungen = new Map();  // Absender -> Zeitpunkte seiner Sendungen
let alleSendungen = [];
const bestaetigt = new Map(); // Mail-Adresse -> Zeitpunkt der letzten Bestätigung
let alleBestaetigungen = [];  // Zeitpunkte der Bestätigungen dieser Instanz (Deckel, falls Supabase fehlt)

/* Gibt 0 zurück, wenn gesendet werden darf (und zählt dann mit), sonst die Wartezeit in ms */
function wartezeit(absender, jetzt) {
  const ab = jetzt - FENSTER_MS;
  // Abgelaufene Einträge bei jedem Aufruf entfernen: Nichts bleibt länger als das Fenster im Speicher.
  for (const [wer, zeiten] of sendungen) if (!zeiten.some((t) => t > ab)) sendungen.delete(wer);
  alleSendungen = alleSendungen.filter((t) => t > ab);
  const eigene = (sendungen.get(absender) || []).filter((t) => t > ab);
  if (eigene.length >= JE_ABSENDER || alleSendungen.length >= JE_INSTANZ) {
    sendungen.set(absender, eigene);
    const aeltester = eigene.length >= JE_ABSENDER ? eigene[0] : alleSendungen[0];
    return Math.max(1000, aeltester + FENSTER_MS - jetzt);
  }
  eigene.push(jetzt);
  alleSendungen.push(jetzt);
  sendungen.set(absender, eigene);
  return 0;
}

/* true, wenn an diese Adresse eine Bestätigung gehen darf; merkt sie dann vor */
function bestaetigungErlaubt(adresse, jetzt) {
  const ab = jetzt - BESTAETIGUNG_FENSTER_MS;
  for (const [wer, zeit] of bestaetigt) if (zeit <= ab) bestaetigt.delete(wer);
  alleBestaetigungen = alleBestaetigungen.filter((t) => t > ab);
  const zuletzt = bestaetigt.get(adresse);
  if (zuletzt && zuletzt > ab) return false;
  if (alleBestaetigungen.length >= BESTAETIGUNGEN_JE_TAG) return false;
  bestaetigt.set(adresse, jetzt);
  alleBestaetigungen.push(jetzt);
  return true;
}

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

function absenderVon(req) {
  const weitergereicht = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return netzVon(req.headers["x-real-ip"] || weitergereicht || (req.socket && req.socket.remoteAddress) || "unbekannt");
}

/* Nur die eigene Seite darf senden (wie in api/anmelden.js) */
function vonEigenerSeite(req) {
  if (req.headers["sec-fetch-site"] === "same-origin") return true;
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  try { return !!req.headers.origin && new URL(req.headers.origin).host === host; }
  catch { return false; }
}

/* =====================================================================
   Eingaben lesen und prüfen
   ===================================================================== */
/* Vercel liefert JSON schon ausgelesen; kaputtes JSON wirft dort beim Zugriff.
   Andere Server (die lokale Vorschau) liefern den Strom, höchstens 64 KB. */
async function liesKoerper(req) {
  let roh;
  try { roh = req.body; } catch { return {}; }
  if (roh === undefined) {
    roh = await new Promise((fertig) => {
      let inhalt = "";
      req.on("data", (stueck) => { inhalt += stueck; if (inhalt.length > 65536) { inhalt = ""; req.destroy(); } });
      req.on("end", () => fertig(inhalt));
      req.on("close", () => fertig(inhalt));
      req.on("error", () => fertig(""));
    });
  }
  if (Buffer.isBuffer(roh)) roh = roh.toString("utf8");
  if (roh && typeof roh === "object") return roh;
  if (typeof roh !== "string" || !roh) return {};
  try { const daten = JSON.parse(roh); return daten && typeof daten === "object" && !Array.isArray(daten) ? daten : {}; }
  catch { return Object.fromEntries(new URLSearchParams(roh)); }
}

// Steuerzeichen, Zeilen- und Absatztrenner, Richtungs-Steuerzeichen
const STEUERZEICHEN = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u2028\u2029\u202A-\u202E\u2066-\u2069\uFEFF]/g;

/* Eine Zeile Text. Ergebnis: { wert } oder { fehler: "fehlt" | "zu-lang" | "ungueltig" } */
function einzeilig(roh, max, pflicht) {
  if (roh === undefined || roh === null || roh === "") return pflicht ? { fehler: "fehlt" } : { wert: "" };
  if (typeof roh !== "string") return { fehler: "ungueltig" };
  const wert = roh.normalize("NFC").replace(/\t/g, " ").trim();
  if (!wert) return pflicht ? { fehler: "fehlt" } : { wert: "" };
  if (/[\r\n]/.test(wert)) return { fehler: "ungueltig" };  // Schutz der Mail-Kopfzeilen
  STEUERZEICHEN.lastIndex = 0;
  if (STEUERZEICHEN.test(wert)) return { fehler: "ungueltig" };
  if (wert.length > max) return { fehler: "zu-lang" };
  return { wert };
}

/* Mehrere Zeilen (Beschreibung): Zeilenumbrüche bleiben, unsichtbare Zeichen fallen weg */
function mehrzeilig(roh, max, pflicht) {
  if (roh === undefined || roh === null || roh === "") return pflicht ? { fehler: "fehlt" } : { wert: "" };
  if (typeof roh !== "string") return { fehler: "ungueltig" };
  const wert = roh.normalize("NFC").replace(/\r\n?/g, "\n").replace(STEUERZEICHEN, "").replace(/\n{4,}/g, "\n\n\n").trim();
  if (!wert) return pflicht ? { fehler: "fehlt" } : { wert: "" };
  if (wert.length > max) return { fehler: "zu-lang" };
  return { wert };
}

/* E-Mail: enge Form, damit nichts als zweite Adresse oder Kopfzeile durchrutscht.
   Umlaut-Domains werden in die ASCII-Form umgeschrieben. */
function pruefeEmail(roh) {
  const zeile = einzeilig(roh, MAX.email, true);
  if (zeile.fehler) return zeile;
  const at = zeile.wert.lastIndexOf("@");
  if (at < 1) return { fehler: "ungueltig" };
  const lokal = zeile.wert.slice(0, at);
  const domain = domainToASCII(zeile.wert.slice(at + 1).toLowerCase());
  if (lokal.length > 64 || !/^[A-Za-z0-9_%+'-]+(\.[A-Za-z0-9_%+'-]+)*$/.test(lokal)) return { fehler: "ungueltig" };
  if (!domain || domain.length > 253 ||
      !/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,63}|xn--[a-z0-9-]{1,59})$/.test(domain)) return { fehler: "ungueltig" };
  const wert = lokal + "@" + domain;
  return wert.length > MAX.email ? { fehler: "zu-lang" } : { wert };
}

/* Telefonnummer: Ziffern, Leerzeichen, + am Anfang, ( ) / . - ; 6 bis 17 Ziffern */
function pruefeTelefon(roh) {
  const zeile = einzeilig(roh, MAX.telefon, true);
  if (zeile.fehler) return zeile;
  if (!/^\+?[0-9 ()/.-]+$/.test(zeile.wert)) return { fehler: "ungueltig" };
  const ziffern = zeile.wert.replace(/\D/g, "").length;
  return ziffern < 6 || ziffern > 17 ? { fehler: "ungueltig" } : zeile;
}

/* Leistungen: Liste aus den elf Kennungen; ein einzelner Text gilt als Liste mit einem Eintrag */
function pruefeLeistungen(roh) {
  if (roh === undefined || roh === null || roh === "") return { wert: [] };
  const liste = Array.isArray(roh) ? roh : [roh];
  if (liste.length > 20 || liste.some((k) => typeof k !== "string" || !Object.prototype.hasOwnProperty.call(LEISTUNGEN, k))) {
    return { fehler: "ungueltig" };
  }
  // Doppelte fallen weg, Reihenfolge wie auf der Seite
  return { wert: Object.keys(LEISTUNGEN).filter((k) => liste.includes(k)) };
}

const zugestimmt = (wert) => wert === true || wert === 1 || wert === "on" || wert === "true" || wert === "1";

/* Herkunfts-Kennung: {"source","medium","campaign"}, als Objekt oder als JSON-Text
   (so, wie das Mess-Skript sie im Sitzungsspeicher ablegt). Jeder Wert höchstens
   100 Zeichen aus a-z, 0-9, _ und -; was nicht passt, fällt weg. */
function herkunftAus(roh) {
  let daten = roh;
  if (typeof daten === "string") {
    if (daten.length > 1000) return {};
    try { daten = JSON.parse(daten); } catch { return {}; }
  }
  if (!daten || typeof daten !== "object" || Array.isArray(daten)) return {};
  const aus = {};
  for (const k of ["source", "medium", "campaign"]) {
    if (typeof daten[k] === "string" && /^[a-z0-9_-]{1,100}$/.test(daten[k])) aus[k] = daten[k];
  }
  return aus;
}

/* Prüft alle Felder einer Art. Ergebnis: { werte } oder { felder } */
function pruefeFelder(daten) {
  const felder = {};
  const werte = {};
  const nimm = (name, ergebnis) => { if (ergebnis.fehler) felder[name] = ergebnis.fehler; else werte[name] = ergebnis.wert; };

  const art = daten.art;
  if (art !== "anfrage" && art !== "rueckruf") {
    return { felder: { art: art === undefined || art === null || art === "" ? "fehlt" : "ungueltig" } };
  }
  werte.art = art;
  werte.sprache = daten.sprache === "en" ? "en" : "de";
  werte.herkunft = herkunftAus(daten.herkunft);

  nimm("name", einzeilig(daten.name, MAX.name, true));
  if (art === "anfrage") {
    nimm("leistungen", pruefeLeistungen(daten.leistungen));
    nimm("beschreibung", mehrzeilig(daten.beschreibung, MAX.beschreibung, true));
    nimm("unternehmen", einzeilig(daten.unternehmen, MAX.unternehmen, true));
    nimm("email", pruefeEmail(daten.email));
  } else {
    nimm("telefon", pruefeTelefon(daten.telefon));
    nimm("wann", einzeilig(daten.wann, MAX.wann, false));
  }
  if (!zugestimmt(daten.datenschutz)) felder.datenschutz = "fehlt";

  return Object.keys(felder).length ? { felder } : { werte };
}

/* =====================================================================
   Mails
   ===================================================================== */
const escapeHtml = (s) => String(s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const SCHRIFT = "font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#111318";
const BLASS = "color:#5a5d63";

function herkunftText(h) {
  const teile = [h.source, h.medium, h.campaign].filter(Boolean);
  return teile.length ? teile.join(" / ") : "keine Angabe";
}

function tabelle(zeilen) {
  return '<table style="border-collapse:collapse"><tbody>' + zeilen.map(([k, v]) =>
    '<tr><td style="padding:3px 18px 3px 0;vertical-align:top;' + BLASS + '">' + escapeHtml(k) +
    '</td><td style="padding:3px 0">' + v + "</td></tr>").join("") + "</tbody></table>";
}

function textTabelle(zeilen) {
  return zeilen.map(([k, v]) => (k + ":").padEnd(14) + v).join("\n");
}

/* Mail an webgipfel: alle Angaben. Antworten geht bei einer Anfrage direkt an den Absender. */
function mailAnWebgipfel(w, von, an) {
  const sprache = w.sprache === "en" ? "Englisch" : "Deutsch";
  const herkunft = herkunftText(w.herkunft);

  if (w.art === "rueckruf") {
    const zeilen = [["Name", w.name], ["Telefon", w.telefon], ["Wann", w.wann || "keine Angabe"], ["Sprache", sprache], ["Herkunft", herkunft]];
    const hinweis = "Die Nummer steht nur in dieser Mail und wird nirgends sonst gespeichert. Bitte die Mail nach dem Rückruf löschen.";
    const tel = w.telefon.replace(/[^0-9+]/g, "");
    return {
      from: von,
      to: [an],
      subject: "Rückruf-Bitte: " + w.name,
      text: ["Rückruf-Bitte über webgipfel.com", "", textTabelle(zeilen), "", "Die Datenschutzerklärung wurde beim Absenden bestätigt.", hinweis].join("\n"),
      html: '<div style="' + SCHRIFT + '"><p style="margin:0 0 18px;font-size:17px"><strong>Rückruf-Bitte über webgipfel.com</strong></p>' +
        tabelle([
          ["Name", escapeHtml(w.name)],
          ["Telefon", '<a href="tel:' + escapeHtml(tel) + '" style="color:#2F5B95">' + escapeHtml(w.telefon) + "</a>"],
          ["Wann", escapeHtml(w.wann || "keine Angabe")],
          ["Sprache", sprache],
          ["Herkunft", escapeHtml(herkunft)],
        ]) +
        '<p style="margin:24px 0 0;font-size:13px;' + BLASS + '">Die Datenschutzerklärung wurde beim Absenden bestätigt. ' + hinweis + "</p></div>",
    };
  }

  const leistungen = w.leistungen.length ? w.leistungen.map((k) => LEISTUNGEN[k]).join(", ") : "keine Angabe";
  const zeilen = [["Name", w.name], ["Unternehmen", w.unternehmen], ["E-Mail", w.email], ["Leistungen", leistungen], ["Sprache", sprache], ["Herkunft", herkunft]];
  return {
    from: von,
    to: [an],
    reply_to: w.email,
    subject: ("Anfrage: " + w.name + " (" + w.unternehmen + ")").slice(0, 200),
    text: ["Neue Projekt-Anfrage über webgipfel.com", "", textTabelle(zeilen), "", "Beschreibung:", w.beschreibung, "",
      "Die Datenschutzerklärung wurde beim Absenden bestätigt. Mit „Antworten“ schreiben Sie direkt an den Absender."].join("\n"),
    html: '<div style="' + SCHRIFT + '"><p style="margin:0 0 18px;font-size:17px"><strong>Neue Projekt-Anfrage über webgipfel.com</strong></p>' +
      tabelle([
        ["Name", escapeHtml(w.name)],
        ["Unternehmen", escapeHtml(w.unternehmen)],
        ["E-Mail", '<a href="mailto:' + escapeHtml(w.email) + '" style="color:#2F5B95">' + escapeHtml(w.email) + "</a>"],
        ["Leistungen", escapeHtml(leistungen)],
        ["Sprache", sprache],
        ["Herkunft", escapeHtml(herkunft)],
      ]) +
      '<p style="margin:20px 0 6px;' + BLASS + '">Beschreibung</p>' +
      '<p style="margin:0;white-space:pre-wrap">' + escapeHtml(w.beschreibung) + "</p>" +
      '<p style="margin:24px 0 0;font-size:13px;' + BLASS + '">Die Datenschutzerklärung wurde beim Absenden bestätigt. ' +
      "Mit „Antworten“ schreiben Sie direkt an den Absender.</p></div>",
  };
}

/* Bestätigung an den Kunden: feste Texte, kein Wort aus dem Formular, kein Termin-Link */
const BESTAETIGUNG = {
  de: {
    betreff: "Ihre Anfrage bei webgipfel ist angekommen",
    absaetze: [
      "Guten Tag,",
      "danke für Ihre Anfrage. Sie ist bei webgipfel angekommen, eine Antwort bekommen Sie innerhalb von 24 Stunden.",
      "Im nächsten Schritt bietet webgipfel Ihnen ein kostenloses Erstgespräch von 30 Minuten an, per Video, am Telefon oder persönlich in München. Ein Angebot bekommen Sie innerhalb einer Woche nach dem Gespräch.",
      "Wenn Sie noch etwas ergänzen möchten, antworten Sie einfach auf diese E-Mail.",
    ],
    gruss: ["Viele Grüße", "Maximilian Pfeiffer und Aleksandar Djukic"],
    fuss: "webgipfel · Webagentur aus München · Seitzstraße 23, 80538 München",
    impressum: "Impressum",
    impressumUrl: "https://www.webgipfel.com/impressum",
  },
  en: {
    betreff: "Your enquiry has reached webgipfel",
    absaetze: [
      "Hello,",
      "Thank you for your enquiry. It has reached webgipfel, and you will get a reply within 24 hours.",
      "Next, webgipfel will offer you a free 30-minute initial consultation, by video, by phone or in person in Munich. You will receive a quote within a week of the consultation.",
      "If you would like to add anything, simply reply to this email.",
    ],
    gruss: ["Kind regards", "Maximilian Pfeiffer and Aleksandar Djukic"],
    fuss: "webgipfel · Web agency from Munich · Seitzstraße 23, 80538 München, Germany",
    impressum: "Legal notice",
    impressumUrl: "https://www.webgipfel.com/en/legal-notice",
  },
};

function bestaetigung(sprache, von, an, antwortAn) {
  const t = BESTAETIGUNG[sprache] || BESTAETIGUNG.de;
  return {
    from: von,
    to: [an],
    reply_to: antwortAn,
    subject: t.betreff,
    // Kennzeichen für Abwesenheitsnotizen: automatisch erzeugt, bitte nicht automatisch beantworten
    headers: { "Auto-Submitted": "auto-generated" },
    text: [...t.absaetze, t.gruss.join("\n"), "-- \n" + t.fuss + "\n" + t.impressum + ": " + t.impressumUrl].join("\n\n"),
    html: '<!doctype html><html lang="' + (sprache === "en" ? "en" : "de") + '"><body style="margin:0;padding:24px;background:#FAFAF8">' +
      '<div style="max-width:560px;' + SCHRIFT + '">' +
      t.absaetze.map((a) => '<p style="margin:0 0 16px">' + escapeHtml(a) + "</p>").join("") +
      '<p style="margin:24px 0 0">' + t.gruss.map(escapeHtml).join("<br>") + "</p>" +
      '<p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #dcdcd9;font-size:13px;' + BLASS + '">' +
      escapeHtml(t.fuss) + '<br><a href="' + t.impressumUrl + '" style="color:#2F5B95">' + escapeHtml(t.impressum) + "</a></p>" +
      "</div></body></html>",
  };
}

/* =====================================================================
   Abrufe nach außen. handler.abruf ist für lokale Tests austauschbar
   (.scratch/dev.mjs setzt dort eine Attrappe); auf Vercel ist es fetch.
   ===================================================================== */
async function mitZeitlimit(ms, arbeit) {
  const abbruch = new AbortController();
  const zeit = setTimeout(() => abbruch.abort(), ms);
  try { return await arbeit(abbruch.signal); }
  finally { clearTimeout(zeit); }
}

/* Ergebnis: { ok: true } oder { ok: false, grund } (grund ohne persönliche Daten) */
async function sendeMail(nachricht, ms) {
  try {
    return await mitZeitlimit(ms, async (signal) => {
      const res = await handler.abruf(RESEND_URL, {
        method: "POST",
        headers: { Authorization: "Bearer " + putze(process.env.RESEND_API_KEY), "Content-Type": "application/json" },
        body: JSON.stringify(nachricht),
        signal,
      });
      if (res.ok) return { ok: true };
      // Von der Fehlermeldung nur den Namen behalten (z. B. validation_error): Der Text kann Adressen enthalten.
      let name = "";
      try { const j = await res.json(); name = typeof j.name === "string" ? j.name.replace(/[^a-z_]/gi, "").slice(0, 40) : ""; } catch { /* ohne Namen */ }
      return { ok: false, grund: "resend-" + res.status + (name ? "-" + name : "") };
    });
  } catch (e) {
    return { ok: false, grund: e && e.name === "AbortError" ? "resend-zeitlimit" : "resend-verbindung" };
  }
}

async function zaehle(zeile) {
  const url = supabaseUrl();
  const key = putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) return { ok: false, grund: "supabase-fehlt" };
  try {
    return await mitZeitlimit(ZEITLIMIT_NACH_MS, async (signal) => {
      const kopf = { apikey: key, "Content-Type": "application/json", Prefer: "return=minimal" };
      if (key.startsWith("eyJ")) kopf.Authorization = "Bearer " + key;
      const res = await handler.abruf(url + "/rest/v1/kontakt_zaehlung", { method: "POST", headers: kopf, body: JSON.stringify(zeile), signal });
      if (res.ok) return { ok: true };
      // 404: Tabelle fehlt, supabase/kontakt-zaehlung.sql wurde noch nicht ausgeführt
      return { ok: false, grund: res.status === 404 ? "supabase-tabelle-fehlt" : "supabase-" + res.status };
    });
  } catch (e) {
    return { ok: false, grund: e && e.name === "AbortError" ? "supabase-zeitlimit" : "supabase-verbindung" };
  }
}

/* Wie viele Anfragen kamen in den letzten 24 Stunden an (alle Instanzen zusammen)?
   Liest nur die Anzahl aus kontakt_zaehlung, keine Zeilen. null: unbekannt. */
async function anfragenHeute(jetzt) {
  const url = supabaseUrl();
  const key = putze(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) return null;
  try {
    return await mitZeitlimit(ZEITLIMIT_DECKEL_MS, async (signal) => {
      const kopf = { apikey: key, Prefer: "count=exact", Range: "0-0" };
      if (key.startsWith("eyJ")) kopf.Authorization = "Bearer " + key;
      const seit = new Date(jetzt - BESTAETIGUNG_FENSTER_MS - FENSTER_MS).toISOString();
      const res = await handler.abruf(url + "/rest/v1/kontakt_zaehlung?select=id&art=eq.anfrage&zeitpunkt=gte." + encodeURIComponent(seit), { headers: kopf, signal });
      if (!res.ok && res.status !== 206) return null;
      const n = Number((String(res.headers.get("content-range") || "").split("/")[1]));
      return Number.isFinite(n) ? n : null;
    });
  } catch { return null; }
}

/* Bestätigung nur, solange es heute nicht ungewöhnlich viele Anfragen gab: So kann Spam das
   Mail-Kontingent bei Resend nicht aufbrauchen, und die Mail an webgipfel hat immer Vorrang. */
async function sendeBestaetigung(w, VON, AN, schluessel, jetzt) {
  const heute = await anfragenHeute(jetzt);
  if (heute !== null && heute >= BESTAETIGUNGEN_JE_TAG) {
    bestaetigt.delete(schluessel);
    alleBestaetigungen.pop();
    console.error("Kontakt: Bestätigung ausgelassen: Deckel erreicht (" + BESTAETIGUNGEN_JE_TAG + " Anfragen in 24 Stunden).");
    meldung.melde("kontakt", "deckel-bestaetigungen");
    return;
  }
  const r = await sendeMail(bestaetigung(w.sprache, VON, w.email, AN), ZEITLIMIT_NACH_MS);
  if (!r.ok) { bestaetigt.delete(schluessel); console.error("Kontakt: Bestätigung gescheitert:", r.grund); meldung.melde("kontakt", "bestaetigung-" + r.grund); }
}

/* =====================================================================
   Antworten
   ===================================================================== */
const STATUS = { marke: 200, gesendet: 200, eingabe: 400, zeit: 400, herkunft: 403, methode: 405, format: 415, "zu-viele": 429, stoerung: 503 };

function antworteJson(res, kennung, extra) {
  res.statusCode = STATUS[kennung] || 503;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify({ ok: STATUS[kennung] === 200, kennung, ...extra }));
}

/* Ohne JavaScript schickt der Browser das Formular als gewöhnliches Formular.
   Das Formular braucht aber die Zeitmarke, also nur ein freundlicher Hinweis. */
const OHNE_JS = {
  de: { titel: "Kontakt", kopf: "Das Formular braucht JavaScript.", text: "Schalten Sie es bitte ein und laden Sie die Seite neu, oder schreiben Sie direkt an", zurueck: "Zurück zur Kontaktseite", ziel: "/kontakt" },
  en: { titel: "Contact", kopf: "The form needs JavaScript.", text: "Please turn it on and reload the page, or write directly to", zurueck: "Back to the contact page", ziel: "/en/contact" },
};

function antworteSeite(res, sprache) {
  const t = OHNE_JS[sprache] || OHNE_JS.de;
  res.statusCode = STATUS.format;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(`<!doctype html><html lang="${sprache === "en" ? "en" : "de"}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${t.titel} | webgipfel</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:18px/1.6 "Host Grotesk",system-ui,-apple-system,"Segoe UI","Helvetica Neue",Arial,sans-serif;color:#111318;background:#F4F3F0}
main{max-width:32rem;margin:1.5rem;padding:2rem;border-radius:8px;background:#FAFAF8}h1{font-size:1.5rem;line-height:1.3;margin:0 0 .75rem}a{color:#2F5B95}a:focus-visible{outline:2px solid #2F5B95;outline-offset:3px}</style></head>
<body><main><h1>${t.kopf}</h1><p>${t.text} <a href="mailto:${POSTFACH}">${POSTFACH}</a>.</p><p><a href="${t.ziel}">${t.zurueck}</a></p></main></body></html>`);
}

/* =====================================================================
   Funktion
   ===================================================================== */
const handler = async function kontakt(req, res) {
  const jetzt = Date.now();

  // Zeitmarke für die Mindestzeit (holt die Seite, sobald jemand das Formular beginnt)
  if (req.method === "GET") {
    const marke = neueMarke(jetzt);
    if (!marke) {
      console.error("Kontakt: RESEND_API_KEY fehlt, keine Zeitmarke möglich.");
      return antworteJson(res, "stoerung");
    }
    return antworteJson(res, "marke", { marke, warten: MINDESTZEIT_MS });
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return antworteJson(res, "methode");
  }
  if (!vonEigenerSeite(req)) return antworteJson(res, "herkunft");

  const istJson = /application\/json/i.test(String(req.headers["content-type"] || ""));
  const daten = await liesKoerper(req);
  const sprache = daten.sprache === "en" ? "en" : "de";
  if (!istJson) {
    // Gewöhnliches Formular (ohne JavaScript) bekommt eine Seite, alles andere eine kurze Absage
    return /text\/html/i.test(String(req.headers.accept || "")) ? antworteSeite(res, sprache) : antworteJson(res, "format");
  }

  // Honigtopf: Menschen sehen das Feld nicht. Bots bekommen scheinbar Erfolg, gesendet wird nichts.
  if (daten.webseite !== undefined && daten.webseite !== null && daten.webseite !== "") {
    console.info("Kontakt: Falle ausgelöst, nichts gesendet.");
    return antworteJson(res, "gesendet");
  }

  const VON = putze(process.env.CONTACT_FROM);
  const AN = putze(process.env.CONTACT_TO);
  if (!putze(process.env.RESEND_API_KEY) || !VON || !AN) {
    // Nie verraten, welche Variable fehlt; im Protokoll steht es ohne Werte.
    console.error("Kontakt: Konfiguration unvollständig:", {
      RESEND_API_KEY: !!putze(process.env.RESEND_API_KEY), CONTACT_FROM: !!VON, CONTACT_TO: !!AN,
    });
    return antworteJson(res, "stoerung");
  }

  const pruefung = pruefeFelder(daten);
  if (pruefung.felder) return antworteJson(res, "eingabe", { felder: pruefung.felder });
  const w = pruefung.werte;

  const marke = pruefeMarke(daten.marke, jetzt);
  if (!marke.ok) {
    // Zu früh: dieselbe Marke nach der Restzeit noch einmal; sonst eine neue Marke
    return marke.rest
      ? antworteJson(res, "zeit", { marke: daten.marke, warten: marke.rest })
      : antworteJson(res, "zeit", { marke: neueMarke(jetzt), warten: MINDESTZEIT_MS });
  }

  const warten = wartezeit(verschleiere("absender:" + absenderVon(req)), jetzt);
  if (warten) return antworteJson(res, "zu-viele", { warten });

  // 1. Mail an webgipfel. Nur sie entscheidet, ob die Anfrage angekommen ist.
  const haupt = await sendeMail(mailAnWebgipfel(w, VON, AN), ZEITLIMIT_MAIL_MS);
  if (!haupt.ok) {
    console.error("Kontakt: Mail an webgipfel gescheitert:", w.art, haupt.grund);
    await meldung.melde("kontakt", "mail-" + haupt.grund);  // abwarten (höchstens 4,5 s), damit Vercel die Meldung nicht abbricht
    return antworteJson(res, "stoerung");
  }

  // 2. Bestätigung und Zählung, gleichzeitig; Fehler ändern die Antwort nicht.
  const arbeiten = [];
  if (w.art === "anfrage") {
    const schluessel = verschleiere("mail:" + w.email.toLowerCase());
    if (bestaetigungErlaubt(schluessel, jetzt)) arbeiten.push(sendeBestaetigung(w, VON, AN, schluessel, jetzt));
  }
  arbeiten.push(zaehle({
    art: w.art,
    leistungen: w.art === "anfrage" ? w.leistungen : [],
    sprache: w.sprache,
    herkunft_source: w.herkunft.source || null,
    herkunft_medium: w.herkunft.medium || null,
    herkunft_campaign: w.herkunft.campaign || null,
  }).then((r) => { if (!r.ok) { console.error("Kontakt: Zählung gescheitert:", w.art, r.grund); meldung.melde("kontakt", "zaehlung-" + r.grund); } }));
  await Promise.allSettled(arbeiten);

  return antworteJson(res, "gesendet");
};

// Für lokale Tests austauschbar; auf Vercel immer das eingebaute fetch
handler.abruf = (url, optionen) => fetch(url, optionen);

module.exports = handler;
