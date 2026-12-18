// UI Vault demo for Paper Shaders (vanilla @paper-design/shaders sources are unchanged upstream files).
// Uniforms follow the upstream React wrapper (packages/shaders-react) default preset for this shader.
import { ShaderMount, getShaderColorFromString, ShaderFitOptions } from './packages/shaders/src/index.ts';
const sizing = (p = {}) => ({ u_fit: ShaderFitOptions[p.fit || 'contain'], u_scale: p.scale ?? 1, u_rotation: p.rotation ?? 0, u_offsetX: p.offsetX ?? 0, u_offsetY: p.offsetY ?? 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0 });
const col = (c) => getShaderColorFromString(c);
const host = document.getElementById('shader');
import { liquidMetalFragmentShader, LiquidMetalShapes } from './packages/shaders/src/shaders/liquid-metal.ts';
import { transparentPixel } from './packages/shaders-react/src/transparent-pixel.ts';
const img = new Image(); img.src = transparentPixel;
const shapes = ['diamond', 'metaballs', 'daisy', 'circle']; let i = 0; let mount;
const start = () => { mount = new ShaderMount(host, liquidMetalFragmentShader, { u_colorBack: col('#AAAAAC'), u_colorTint: col('#ffffff'), u_image: img, u_contour: 0.4, u_distortion: 0.07, u_softness: 0.1, u_repetition: 2.0, u_shiftRed: 0.3, u_shiftBlue: 0.3, u_angle: 70, u_isImage: false, u_shape: LiquidMetalShapes.diamond, ...sizing({ scale: 0.6 }) }, undefined, 1); };
if (!img.complete) img.decode().then(start, start); else start();
host.addEventListener('click', () => { if (!mount) return; i = (i + 1) % shapes.length; mount.setUniforms({ u_shape: LiquidMetalShapes[shapes[i]] }); });

