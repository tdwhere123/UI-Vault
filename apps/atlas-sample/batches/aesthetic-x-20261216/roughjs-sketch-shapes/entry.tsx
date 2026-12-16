// UI Vault demo for Rough.js: shapes and controls are site-written; src/ is unchanged upstream.
import rough from './rough';
const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const rc = rough.canvas(canvas);
const slider = document.getElementById('roughness');
const status = document.getElementById('status');
let seed = 7;
function draw() {
  const roughness = Number(slider.value);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const o = (extra) => ({ roughness, seed, stroke: '#1d3557', strokeWidth: 2, ...extra });
  rc.rectangle(40, 40, 230, 160, o({ fill: '#e63946', fillStyle: 'hachure', hachureGap: 8 }));
  rc.circle(430, 120, 170, o({ fill: '#457b9d', fillStyle: 'cross-hatch' }));
  rc.ellipse(720, 120, 250, 140, o({ fill: '#f4a261', fillStyle: 'zigzag' }));
  rc.polygon([[60, 290], [210, 255], [270, 390], [130, 440], [40, 370]], o({ fill: '#2a9d8f', fillStyle: 'dots' }));
  rc.path('M320 420 C 360 250, 480 250, 520 420 S 680 590, 720 420', o({ fill: '#ffd166', fillStyle: 'solid' }));
  rc.arc(860, 360, 200, 200, Math.PI, Math.PI * 1.85, true, o({ fill: '#9d4edd', fillStyle: 'dashed' }));
  rc.linearPath([[40, 560], [200, 505], [360, 575], [520, 515], [680, 580], [900, 505]], o({ strokeWidth: 3 }));
  status.textContent = '潦草度 ' + roughness.toFixed(1) + ' · 种子 ' + seed;
}
slider.addEventListener('input', draw);
const reseed = () => { seed = rough.newSeed(); draw(); };
document.getElementById('reseed').addEventListener('click', reseed);
canvas.addEventListener('click', reseed);
draw();

