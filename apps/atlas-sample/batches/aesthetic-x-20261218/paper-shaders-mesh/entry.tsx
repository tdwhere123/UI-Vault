// UI Vault demo for Paper Shaders (vanilla @paper-design/shaders sources are unchanged upstream files).
// Uniforms follow the upstream React wrapper (packages/shaders-react) default preset for this shader.
import { ShaderMount, getShaderColorFromString, ShaderFitOptions } from './packages/shaders/src/index.ts';
const sizing = (p = {}) => ({ u_fit: ShaderFitOptions[p.fit || 'contain'], u_scale: p.scale ?? 1, u_rotation: p.rotation ?? 0, u_offsetX: p.offsetX ?? 0, u_offsetY: p.offsetY ?? 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0 });
const col = (c) => getShaderColorFromString(c);
const host = document.getElementById('shader');
import { meshGradientFragmentShader } from './packages/shaders/src/shaders/mesh-gradient.ts';
new ShaderMount(host, meshGradientFragmentShader, { u_colors: ['#e0eaff', '#241d9a', '#f75092', '#9f50d3'].map(col), u_colorsCount: 4, u_distortion: 0.8, u_swirl: 0.1, u_grainMixer: 0, u_grainOverlay: 0, ...sizing() }, undefined, 1);

