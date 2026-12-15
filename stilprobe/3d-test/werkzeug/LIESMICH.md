# Werkzeuge des 3D-Tests (nur lokal)

Kopien der Hilfsskripte aus dem Arbeitsordner. Zwischendateien landen in `$ARBEIT` (Standard `/tmp/wg-3d-test`).

- `server-br.mjs`: Messserver auf Port 8774, liefert den Ordner website mit Brotli aus wie Vercel. Vorher den Vorschau-Server auf diesem Port beenden.
- `messen.mjs [läufe] [fassungen] [geräte] [ruhig]`: Messung über die DevTools-Schnittstelle, z. B. `node messen.mjs 3 css3d,three,webgl rechner,handy`. Ergebnis als JSON in `$ARBEIT/messung/`.
- `bild.mjs <adresse> <datei> <breite> <höhe> [0|1|nojs] [wartezeit] [js]`: Aufnahme einer Seite, meldet Konsolenfehler.
- `projekte-aufnehmen.mjs`: nimmt die fünf Projektseiten auf (PNG in `$ARBEIT/roh/`); Umwandlung in WebP mit `~/.local/bin/ffmpeg … -c:v libwebp -quality 80`.
- `three-packen.cjs`, `three-verkleinern.cjs`: bauen `lib/three-teil.min.js` neu aus `lib/three-eingang.js` mit Webpack und Terser aus einem `node_modules` mit Next.js (Pfad über die Umgebungsvariable `NODE_MODULES`; genutzt wurde ein vorhandenes Kundenprojekt) (Terser ohne `unsafe_arrows`, sonst bricht Three.js).
- `cdp.mjs`: kleine Hilfe zum Steuern von Chrome ohne Fenster.
