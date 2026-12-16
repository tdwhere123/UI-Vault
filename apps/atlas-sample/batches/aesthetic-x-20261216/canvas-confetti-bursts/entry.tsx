// UI Vault demo for canvas-confetti: recipes follow the upstream README examples; src/confetti.js is unchanged.
import upstream from './confetti.js';
// The preview CSP has no worker-src, so the default worker-backed instance is replaced by the upstream create() API with useWorker:false.
const confetti = Object.assign(upstream.create(null, { resize: true, useWorker: false }), { shapeFromPath: upstream.shapeFromPath, shapeFromText: upstream.shapeFromText });
const $ = (s) => document.querySelector(s);
const status = $('#status');
const say = (t) => { status.textContent = t; };
const burst = (origin) => confetti({ particleCount: 110, spread: 75, origin });
$('#basic').addEventListener('click', (e) => { e.stopPropagation(); burst({ y: 0.6 }); say('Basic cannon'); });
$('#fireworks').addEventListener('click', (e) => {
  e.stopPropagation(); say('Fireworks');
  const end = Date.now() + 2500, defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
  const iv = setInterval(() => {
    const left = end - Date.now(); if (left <= 0) return clearInterval(iv);
    const n = 50 * (left / 2500);
    confetti({ ...defaults, particleCount: n, origin: { x: 0.1 + Math.random() * 0.2, y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount: n, origin: { x: 0.7 + Math.random() * 0.2, y: Math.random() - 0.2 } });
  }, 250);
});
$('#stars').addEventListener('click', (e) => {
  e.stopPropagation(); say('Stars');
  const d = { spread: 360, ticks: 50, gravity: 0, decay: 0.94, startVelocity: 30, shapes: ['star'], colors: ['FFE400', 'FFBD00', 'E89400', 'FFCA6C', 'FDFFB8'] };
  const shoot = () => { confetti({ ...d, particleCount: 40, scalar: 1.2 }); confetti({ ...d, particleCount: 10, scalar: 0.75, shapes: ['circle'] }); };
  setTimeout(shoot, 0); setTimeout(shoot, 120); setTimeout(shoot, 240);
});
$('#pride').addEventListener('click', (e) => {
  e.stopPropagation(); say('School pride');
  const end = Date.now() + 1800, colors = ['#bb0000', '#ffffff'];
  (function frame() {
    confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors });
    confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
});
$('#emoji').addEventListener('click', (e) => {
  e.stopPropagation(); say('Emoji');
  const unicorn = confetti.shapeFromText({ text: '🦄', scalar: 2 });
  confetti({ shapes: [unicorn], scalar: 2, particleCount: 30, spread: 90, origin: { y: 0.6 } });
});
document.addEventListener('click', (e) => {
  if (e.target.closest('button')) return;
  burst({ x: e.clientX / innerWidth, y: e.clientY / innerHeight }); say('点击位置喷发');
});
setTimeout(() => burst({ y: 0.65 }), 400);

