// UI Vault demo for Two.js: build/two.js is the unchanged upstream build. A generative lissajous ribbon drawn with Two.js paths.
const Two = require('./build/two.js');
const two = new Two({ type: Two.Types.canvas, fullscreen: true, autostart: true }).appendTo(document.body);
const N = 220;
const mk = (hue) => { const p = two.makePath(Array.from({ length: N }, () => new Two.Anchor(0, 0)), true); p.noFill(); p.stroke = hue; p.linewidth = 2; return p; };
const paths = [mk('#ff4d8d'), mk('#4dd2ff'), mk('#ffe14d')];
let t = 0, mx = 0.5, my = 0.5;
addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; });
two.bind('update', () => {
  t += 0.012;
  const w = two.width, h = two.height, R = Math.min(w, h) * 0.38;
  paths.forEach((p, k) => {
    const a = 2 + k + Math.round(mx * 4), b = 3 + k + Math.round(my * 3);
    for (let i = 0; i < N; i++) {
      const u = (i / N) * Math.PI * 2;
      p.vertices[i].set(w / 2 + Math.sin(a * u + t * (1 + k * 0.3)) * R * (1 - k * 0.12), h / 2 + Math.sin(b * u - t * 0.8) * R * (1 - k * 0.12));
    }
  });
});

