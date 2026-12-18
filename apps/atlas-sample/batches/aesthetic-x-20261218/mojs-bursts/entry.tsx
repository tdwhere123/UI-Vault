// mo.js Burst positions with x/y offsets from the default center (left/top are fixed at 50% by the library).
// UI Vault demo for mo.js: src/ is the unchanged upstream source at the pinned SHA; CoffeeScript modules are compiled to JS with the upstream devDependency coffeescript (bare) only for bundling, and the upstream webpack aliases/define (build.revision, build.mode) are reproduced.
// Burst usage follows the upstream dev page (dev/index.js); each click plays a burst at the pointer.
import mojsLib from './src/mojs.babel.js';
window.mojs = window.mojs || mojsLib;
const mojs = window.mojs;
const colors = ['#F64040', '#F6D640', '#40F68A', '#40C9F6', '#A640F6'];
function burst(px, py) { const x = px - innerWidth / 2, y = py - innerHeight / 2;
  new mojs.Burst({ x: x, y: y, radius: { 0: 110 }, count: 16, children: { shape: ['circle', 'rect', 'polygon'], points: 5, fill: colors, radius: { 14: 0 }, duration: 1600, delay: 'stagger(0, 18)' } }).play();
  new mojs.Burst({ x: x, y: y, radius: { 20: 70 }, count: 6, angle: 45, children: { shape: 'line', stroke: '#fff', radius: { 18: 0 }, duration: 900 } }).play();
}
addEventListener('pointerdown', (e) => burst(e.clientX, e.clientY));
let k = 0;
const spots = [[0.5, 0.5], [0.3, 0.62], [0.7, 0.38], [0.38, 0.34], [0.64, 0.64]];
function auto() { const [x, y] = spots[k++ % spots.length]; burst(innerWidth * x, innerHeight * y); }
setTimeout(auto, 300);
setInterval(auto, 1400);

