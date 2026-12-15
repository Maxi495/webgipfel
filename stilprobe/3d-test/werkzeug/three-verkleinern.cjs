const N = '/Users/maximilianpfeiffer/Projekte/Kunden/MAT-elektro technik/node_modules/';
const { minify } = require(N + 'next/dist/compiled/terser/bundle.min.js');
const fs = require('fs'), zlib = require('zlib');
(async () => {
  const code = fs.readFileSync((process.env.ARBEIT || '/tmp/wg-3d-test') + '/aus/three-teil.js', 'utf8');
  const r = await minify(code, { module: true, ecma: 2020, compress: { passes: 2 }, mangle: true, format: { comments: /^!|@license|Copyright/ } });
  fs.writeFileSync(__dirname + '/../lib/three-teil.min.js', r.code);
  const b = Buffer.from(r.code);
  console.log('roh', b.length, 'gzip', zlib.gzipSync(b, { level: 9 }).length, 'brotli', zlib.brotliCompressSync(b).length);
})();
