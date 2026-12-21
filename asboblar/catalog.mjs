// node catalog.mjs <libdir> <outdir>  -> renders a 320px thumb per model into outdir/<category>/<name>.jpg + index.json
import { chromium } from 'playwright-core';
import fs from 'fs'; import path from 'path';
const [lib, out] = process.argv.slice(2);
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (f.startsWith('.') || f === 'katalog') continue;
  if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(glb|gltf)$/i.test(f) && !/^UAL/.test(f)) files.push(path.relative(lib, p)); } })(lib);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage({ viewport: { width: 400, height: 400 } });
await pg.goto('http://127.0.0.1:8765/r/thumb.html'); await pg.waitForFunction(() => window.ok);
const idx = {}; let i = 0;
for (const f of files) {
  const res = await pg.evaluate((u) => window.thumb(u), '/lib/' + encodeURI(f));
  i++; if (i % 100 === 0) console.log(i, '/', files.length);
  if (!res) { console.log('FAIL', f); continue; }
  const o = path.join(out, f.replace(/\.(glb|gltf)$/i, '.jpg')); fs.mkdirSync(path.dirname(o), { recursive: true });
  fs.writeFileSync(o, Buffer.from(res[0].split(',')[1], 'base64')); idx[f] = { anims: res[1] };
}
fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(idx, null, 1));
await b.close(); console.log('done', Object.keys(idx).length);
