import {execSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('out/qa');
fs.mkdirSync(outDir, {recursive: true});

const fps = 60;
const samples = [
  {name: '01_poster_3d', sec: 2.5},
  {name: '02_spotify_macro', sec: 8.5},
  {name: '03_instagram_white', sec: 15.8},
  {name: '04_iphone_imessage', sec: 22.0},
  {name: '05_apple_notes', sec: 28.5},
  {name: '06_kinetic_wall', sec: 33.5},
  {name: '07_studio_audio', sec: 40.0},
  {name: '08_stepper_card', sec: 46.5},
  {name: '08b_star_punch', sec: 48.8},
  {name: '09_cold_phone', sec: 53.0},
  {name: '10_cloud_stack', sec: 61.2},
  {name: '11_yellow_flash', sec: 64.0},
  {name: '12_white_snap', sec: 66.2},
  {name: '13_x_fire_qa', sec: 73.0},
  {name: '14_golden_system', sec: 80.5},
  {name: '15_clapperboard_hud', sec: 87.5},
];

for (const s of samples) {
  const frame = Math.round(s.sec * fps);
  const outPath = path.join(outDir, `${s.name}.png`);
  console.log(`Rendering QA still ${s.name} @ frame ${frame} (${s.sec}s)...`);
  execSync(
    `npx remotion still src/index.ts KhaledGoogleSystem-60fps "${outPath}" --frame=${frame}`,
    {stdio: 'inherit'}
  );
}
console.log('\nAll 16 QA stills rendered into out/qa/!');
