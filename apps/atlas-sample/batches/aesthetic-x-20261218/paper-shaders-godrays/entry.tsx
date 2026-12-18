// UI Vault demo for Paper Shaders (vanilla @paper-design/shaders sources are unchanged upstream files).
// Uniforms follow the upstream React wrapper (packages/shaders-react) default preset for this shader.
import { ShaderMount, getShaderColorFromString, ShaderFitOptions } from './packages/shaders/src/index.ts';
const sizing = (p = {}) => ({ u_fit: ShaderFitOptions[p.fit || 'contain'], u_scale: p.scale ?? 1, u_rotation: p.rotation ?? 0, u_offsetX: p.offsetX ?? 0, u_offsetY: p.offsetY ?? 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0 });
const col = (c) => getShaderColorFromString(c);
const host = document.getElementById('shader');
import { godRaysFragmentShader } from './packages/shaders/src/shaders/god-rays.ts';
import { getShaderNoiseTexture } from './packages/shaders/src/get-shader-noise-texture.ts';
const noise = getShaderNoiseTexture();
const start = () => new ShaderMount(host, godRaysFragmentShader, { u_colorBloom: col('#0000ff'), u_colorBack: col('#000000'), u_colors: ['#a600ff6e', '#6200fff0', '#ffffff', '#33fff5'].map(col), u_colorsCount: 4, u_density: 0.3, u_spotty: 0.3, u_midIntensity: 0.4, u_midSize: 0.2, u_intensity: 0.8, u_bloom: 0.4, u_noiseTexture: noise, ...sizing({ offsetY: -0.55 }) }, undefined, 0.75);
if (noise && !noise.complete) noise.decode().then(start, start); else start();

