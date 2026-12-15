// Messserver: liefert den Ordner website aus wie Vercel (Brotli für Text, Ordner mit index.html). Port 8774.
import { createServer } from 'node:http';
import { readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, constants } from 'node:zlib';
// Ordner website: drei Ebenen über diesem Werkzeug (stilprobe/3d-test/werkzeug)
const WURZEL = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const TYPEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8' };
const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.json', '.svg', '.md', '.txt']);
const speicher = new Map();
createServer((req, res) => {
  let pfad = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let datei = normalize(join(WURZEL, pfad));
  if (!datei.startsWith(WURZEL)) { res.writeHead(403).end(); return; }
  if (existsSync(datei) && statSync(datei).isDirectory()) datei = join(datei, 'index.html');
  else if (!existsSync(datei) && existsSync(datei + '.html')) datei += '.html';
  if (!existsSync(datei)) { res.writeHead(404).end('fehlt'); return; }
  const ext = extname(datei);
  const kopf = { 'Content-Type': TYPEN[ext] || 'application/octet-stream', 'Cache-Control': 'public, max-age=0, must-revalidate' };
  let inhalt = readFileSync(datei);
  if (TEXT.has(ext) && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
    const schluessel = datei + statSync(datei).mtimeMs;
    if (!speicher.has(schluessel)) speicher.set(schluessel, brotliCompressSync(inhalt, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } }));
    inhalt = speicher.get(schluessel); kopf['Content-Encoding'] = 'br'; kopf['Vary'] = 'Accept-Encoding';
  }
  kopf['Content-Length'] = inhalt.length;
  res.writeHead(200, kopf); res.end(inhalt);
}).listen(8774, () => console.log('Messserver auf 8774'));
