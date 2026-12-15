// Baut die drei Fassungen aus vorlage.html. Das CSS wird in die Seite gelegt (wie später auf der Startseite).
// Aufruf im Ordner website:  node stilprobe/3d-test/bauen.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = dirname(fileURLToPath(import.meta.url));
const website = join(hier, '..', '..');
const klein = css => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').trim();
const stil = ['assets/css/werte.css', 'assets/css/grund.css'].map(d => readFileSync(join(website, d), 'utf8'))
  .concat(readFileSync(join(hier, 'einstieg.css'), 'utf8')).map(klein).join('\n');
const vorlage = readFileSync(join(hier, 'vorlage.html'), 'utf8');

const FASSUNGEN = [
  ['three.html', 'Three.js', './szene/three.js'],
  ['css3d.html', 'CSS-3D', './szene/css3d.js'],
  ['webgl.html', 'WebGL2', './szene/webgl.js'],
];
for (const [datei, titel, modul] of FASSUNGEN) {
  const nav = FASSUNGEN.map(([d, t]) => `<a href="${d}"${d === datei ? ' aria-current="page"' : ''}>${t}</a>`).join('')
    + '<a class="lang" href="./">Übersicht</a>';
  const html = vorlage.replaceAll('{{TITEL}}', titel).replace('{{STIL}}', stil).replace('{{NAV}}', nav).replace('{{MODUL}}', modul);
  writeFileSync(join(hier, datei), html);
  console.log(datei, html.length, 'Zeichen');
}
