// UI Vault demo for Spectral.js (spectral.js is the unchanged upstream UMD file). API use follows the upstream README.
const spectral = require('./spectral.js');
const $ = (id) => document.getElementById(id);
const hex = (c) => (typeof c.toString === 'function' ? c.toString() : String(c));
function lerpRGB(a, b, t) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const x = p(a), y = p(b); return 'rgb(' + x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',') + ')'; }
function strips() {
  const a = $('a').value, b = $('b').value, n = 24;
  const pal = spectral.palette(new spectral.Color(a), new spectral.Color(b), n);
  $('pig').innerHTML = pal.map((c) => '<i style="background:' + hex(c) + '"></i>').join('');
  $('rgb').innerHTML = Array.from({ length: n }, (_, i) => '<i style="background:' + lerpRGB(a, b, i / (n - 1)) + '"></i>').join('');
}
const cv = $('blob'), ctx = cv.getContext('2d');
function resetCanvas() { ctx.fillStyle = $('b').value; ctx.fillRect(0, 0, cv.width, cv.height); }
let down = false;
function paint(e) {
  const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * cv.width / r.width, y = (e.clientY - r.top) * cv.height / r.height;
  const d = ctx.getImageData(Math.max(0, Math.min(cv.width - 1, x | 0)), Math.max(0, Math.min(cv.height - 1, y | 0)), 1, 1).data;
  const under = new spectral.Color([d[0], d[1], d[2]]);
  ctx.fillStyle = hex(spectral.mix([under, 0.7], [new spectral.Color($('a').value), 0.3]));
  ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fill();
}
cv.addEventListener('pointerdown', (e) => { down = true; paint(e); });
cv.addEventListener('pointermove', (e) => { if (down) paint(e); });
addEventListener('pointerup', () => { down = false; });
$('a').addEventListener('input', strips);
$('b').addEventListener('input', () => { strips(); resetCanvas(); });
$('rnd').addEventListener('click', () => { const r = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0'); $('a').value = r(); $('b').value = r(); strips(); resetCanvas(); });
strips(); resetCanvas();

