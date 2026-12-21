// usage: node shot.mjs <query> <out-prefix> t1 t2 ...   (stills)   |   node shot.mjs <query> video <out.mp4>
import { chromium } from 'playwright-core';
import { spawn } from 'child_process';
import fs from 'fs';
const [q, mode, ...rest] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
pg.on('console', m => console.log('page:', m.text())); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto('http://127.0.0.1:8765/r/hotdog.html?' + q);
await pg.waitForFunction(() => window.isReady && window.isReady(), null, { timeout: 60000 });
console.log('size', await pg.evaluate(() => window.SIZE), await pg.evaluate(() => window.CLIPS));
const grab = async (t) => {
  const d = await pg.evaluate((t) => { window.render(t); return document.querySelector('canvas').toDataURL('image/jpeg', 0.93); }, t);
  return Buffer.from(d.split(',')[1], 'base64');
};
if (mode === 'video') {
  const out = rest[0]; const dur = await pg.evaluate(() => window.DUR); const n = Math.round(dur * 30);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=1080:1920:flags=lanczos', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', out]);
  const t0 = Date.now();
  for (let i = 0; i < n; i++) { ff.stdin.write(await grab(i / 30)); if (i % 30 === 0) console.log('frame', i, '/', n, ((Date.now() - t0) / 1000).toFixed(0) + 's'); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
} else {
  for (const t of rest) fs.writeFileSync(`${mode}_${t}.jpg`, await grab(+t));
}
await b.close();
