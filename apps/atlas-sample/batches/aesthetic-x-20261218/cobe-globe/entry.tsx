// UI Vault demo for cobe: src/ is unchanged upstream; the __GLOBE_*__/__MARKER_*__/__ARC_*__/__TEXTURE__ defines are produced from src/*.glslx and src/texture.js exactly as the upstream scripts/build.js does (glslx 0.3.1). Usage follows the upstream README example (globe with markers and arcs).
import createGlobe from './src/index.js';
const canvas = document.getElementById('cobe');
let phi = 0, theta = 0.25, drag = null, spin = true;
const globe = createGlobe(canvas, {
  devicePixelRatio: 2, width: 1000, height: 1000, phi, theta, dark: 1, diffuse: 1.2, scale: 1, mapSamples: 16000, mapBrightness: 6,
  baseColor: [0.3, 0.3, 0.3], markerColor: [1, 0.5, 1], glowColor: [0.25, 0.25, 0.35],
  markers: [ { location: [37.7595, -122.4367], size: 0.05 }, { location: [40.7128, -74.006], size: 0.07 }, { location: [35.6762, 139.6503], size: 0.06 }, { location: [51.5074, -0.1278], size: 0.05 }, { location: [25.033, 121.5654], size: 0.06 } ],
  arcs: [ { from: [37.7595, -122.4367], to: [25.033, 121.5654] }, { from: [51.5074, -0.1278], to: [35.6762, 139.6503] } ],
  arcColor: [1, 0.5, 0.5], arcWidth: 0.5, arcHeight: 0.3,
});
canvas.addEventListener('pointerdown', (e) => { drag = e.clientX; spin = false; });
addEventListener('pointerup', () => { drag = null; });
addEventListener('pointermove', (e) => { if (drag !== null) { phi += (e.clientX - drag) / 200; drag = e.clientX; } });
(function frame() { if (spin) phi += 0.005; globe.update({ phi, theta }); requestAnimationFrame(frame); })();

