// UI Vault demo for Rough Notation: the copy and controls are site-written; src/ is unchanged upstream.
import { annotate, annotationGroup } from './rough-notation';
const specs = [
  ['#u', { type: 'underline', color: '#e63946', strokeWidth: 2 }],
  ['#b', { type: 'box', color: '#457b9d', padding: 4 }],
  ['#c', { type: 'circle', color: '#f4a261', padding: 6 }],
  ['#h', { type: 'highlight', color: '#ffd166' }],
  ['#s', { type: 'strike-through', color: '#e76f51' }],
  ['#x', { type: 'crossed-off', color: '#9d4edd' }],
  ['#k', { type: 'bracket', color: '#2a9d8f', brackets: ['left', 'right'], padding: 4 }],
];
const anns = specs.map(([sel, cfg]) => annotate(document.querySelector(sel), { multiline: true, ...cfg }));
const group = annotationGroup(anns);
setTimeout(() => group.show(), 300);
document.querySelector('#replay').addEventListener('click', () => { anns.forEach((a) => a.hide()); setTimeout(() => group.show(), 60); });
specs.forEach(([sel], i) => document.querySelector(sel).addEventListener('mouseenter', () => { anns[i].hide(); anns[i].show(); }));

