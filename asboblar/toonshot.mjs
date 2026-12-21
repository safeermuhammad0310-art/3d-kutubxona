import { chromium } from 'playwright-core';
import fs from 'fs';
const items = [
  ['hayvonlar/Cow.glb', 'Eating', 0.6],
  ['animatsiyalar/UAL1_erkak_maneken_120_harakat.glb', 'Counter_Give', 0.9],
  ['ovqat/Junk_Hotdog.glb'],
  ['restoran/food_burger.gltf'],
  ['shahar/kaykit/car_taxi.gltf'],
  ['shahar/kaykit/building_C.gltf'],
];
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const pg = await b.newPage({ viewport: { width: 600, height: 600 } });
pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto('http://127.0.0.1:8765/r/toon.html'); await pg.waitForFunction(() => window.ok);
let i = 0;
for (const [f, clip, t] of items) {
  for (const mode of ['std', 'toon']) {
    const d = await pg.evaluate(([u, m, c, tt]) => window.shot(u, m, c, tt), ['/lib/' + f, mode, clip, t]);
    fs.writeFileSync(`tn_${i}_${mode}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  }
  i++;
}
await b.close();
