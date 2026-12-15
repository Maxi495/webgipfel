// Ordner node_modules mit Next.js (dort stecken Webpack und Terser). Pfad über die Umgebungsvariable NODE_MODULES angeben,
// z. B. NODE_MODULES=/pfad/zu/projekt/node_modules node stilprobe/3d-test/werkzeug/three-packen.cjs
const N = (process.env.NODE_MODULES || require('path').join(__dirname, '..', '..', '..', 'node_modules')).replace(/\/?$/, '/');
const webpack = require(N + 'next/dist/compiled/webpack/bundle5.js')().webpack;
webpack({
  mode: 'production', entry: __dirname + '/../lib/three-eingang.js', target: ['web', 'es2020'],
  experiments: { outputModule: true },
  output: { path: (process.env.ARBEIT || '/tmp/wg-3d-test') + '/aus', filename: 'three-teil.js', library: { type: 'module' }, module: true },
  resolve: { modules: [N] },
  optimization: { minimize: false, usedExports: true, sideEffects: true, concatenateModules: true },
  devtool: false, performance: { hints: false },
}, (err, st) => { if (err) { console.error(err); process.exit(1); } console.log(st.toString({ colors: false, modules: false })); });
