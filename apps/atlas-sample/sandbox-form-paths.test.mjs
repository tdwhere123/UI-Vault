import assert from 'node:assert/strict';
import {execSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';

const BASE = '56d4a215487cf1ea3a07d1a50ae612d33e93cc3b';

function old(path) {
  return execSync(`git show ${BASE}:${path}`, {encoding: 'utf8', maxBuffer: 20 * 1024 * 1024});
}

function neu(path) {
  return readFileSync(path, 'utf8');
}

test('peel control is a real button with click, not only onTap/onKeyDown', () => {
  const prev = old('apps/atlas-sample/batches/aicanvas-direct-02/peel-corner-reveal/runtime.js');
  const next = neu('apps/atlas-sample/batches/aicanvas-direct-02/peel-corner-reveal/runtime.js');
  assert.match(prev, /ne\.div,\{role:"button",tabIndex:0/);
  assert.match(prev, /onTap:Be,onKeyDown:un/);
  assert.match(next, /ne\.button,\{type:"button"/);
  assert.match(next, /onClick:Be/);
  assert.doesNotMatch(next, /onTap:Be,onKeyDown:un/);
});

test('uilayout display title matches the official FAQ catalog demo', () => {
  const prev = old('apps/atlas-sample/display-names.mjs');
  const next = neu('apps/atlas-sample/display-names.mjs');
  assert.match(prev, /"uilayout:timeline-animation-index": "滚动时间线"/);
  assert.match(next, /"uilayout:timeline-animation-index": "常见问题区块滚动显现"/);
});

test('kanban arrow clicks stop parent drag and drop allows unset dataTransfer', () => {
  const prev = old('apps/atlas-sample/featured/featured.js');
  const next = neu('apps/atlas-sample/featured/featured.js');
  const arrowHook = 'onMouseDown:t=>t.stopPropagation(),onPointerDown:t=>t.stopPropagation(),onClick:()=>n(e.id,o.id,`back`)';
  const skipDrag = 't.target.closest?.(`button,[data-move]`)';
  const oldOver = 'onDragOver:e=>{i&&(e.preventDefault()';
  const newOver = 'onDragOver:e=>{e.preventDefault();try{e.dataTransfer.dropEffect=`move`}catch{}';
  assert.equal(prev.includes(arrowHook), false);
  assert.equal(next.includes(arrowHook), true);
  assert.equal(next.includes(skipDrag), true);
  assert.equal(prev.includes(oldOver), true);
  assert.equal(next.includes(newOver), true);
});

test('fancy elastic-line stroke is visible without pathLength 0 intro', () => {
  const prev = old('apps/atlas-sample/batches/fancy-next-01/runtime.js');
  const next = neu('apps/atlas-sample/batches/fancy-next-01/runtime.js');
  assert.match(prev, /initial:\{pathLength:0\},style:\{pathLength:j\}/);
  assert.doesNotMatch(next, /initial:\{pathLength:0\},style:\{pathLength:j\}/);
  assert.match(next, /stroke:"#171717",strokeWidth:Math\.max\(o,2\)/);
});

const KNOWN_NATIVE_SUBMIT_GAPS = [];

// Generic guard retargeted after the 2026-12-16 curation deleted the formity/resume/pdfjs/ai-elements samples:
// the preview iframe is sandboxed with allow-scripts only (no allow-forms), so every kept preview that ships a
// submit control must handle the submit in script instead of relying on native form submission.
test('kept previews with a submit control handle submit in script under the allow-scripts-only sandbox', async () => {
  const atlas = new URL('./', import.meta.url);
  const at = (rel) => new URL(rel, atlas);
  const index = readFileSync(at('index.html'), 'utf8');
  assert.match(index, /<iframe id="demo" title="组件交互预览" sandbox="allow-scripts"><\/iframe>/);
  assert.doesNotMatch(index, /allow-forms/);
  const {adaptCandidate} = await import('./candidate-adapter.mjs');
  const {adaptPick} = await import('./x-picks.mjs');
  const {runtimeFor} = await import('./preview-runtime.mjs');
  const items = JSON.parse(readFileSync(at('items.json'), 'utf8'));
  const candidates = JSON.parse(readFileSync(at('candidate-catalog.json'), 'utf8')).filter((x) => x.preview).map(adaptCandidate);
  const picks = JSON.parse(readFileSync(at('x-picks.json'), 'utf8')).entries.filter((x) => x.preview).map(adaptPick);
  const checked = [];
  const offenders = [];
  for (const item of [...items, ...candidates, ...picks]) {
    if (!item.preview || !existsSync(at(item.preview))) continue;
    const html = readFileSync(at(item.preview), 'utf8');
    for (const action of html.matchAll(/<form\b[^>]*\baction=["']([^"']*)["']/gi)) {
      assert.doesNotMatch(action[1], /^(?:https?:)?\/\//i, item.id + ' form posts off-site');
    }
    if (!/<form\b/i.test(html) || !/type=["']submit["']|<button(?![^>]*\btype=)[^>]*>/i.test(html)) continue;
    const runtime = runtimeFor(item);
    const dir = item.preview.slice(0, item.preview.lastIndexOf('/') + 1);
    const scripts = [runtime?.js, ...(runtime?.scripts || []).map((n) => dir + n), dir + 'runtime.js'].filter((p) => p && p.endsWith('.js') && existsSync(at(p)));
    const code = [html, ...scripts.map((p) => readFileSync(at(p), 'utf8'))].join('\n');
    const handled = /addEventListener\(\s*[\w$.]*\s*,?\s*["']submit["']|\blisten\(\s*[^,()]+,\s*["']submit["']|on\(\s*[\w$.]+\s*,\s*["']submit["']|\bonsubmit\s*=/.test(code);
    if (!handled) offenders.push(item.id);
    checked.push(item.id);
  }
  assert.ok(checked.length >= 3, 'the guard must still cover real kept previews: ' + checked.join(', '));
  // Known pre-existing gaps found when this guard was generalised (submit is inert in the sandbox; listed in
  // docs/CURATION.md). The list is exact so no new preview can join it silently.
  assert.deepEqual(offenders.sort(), KNOWN_NATIVE_SUBMIT_GAPS);
});

// The three previews whose submit used to do nothing now answer in script with a visible status; sandbox stays allow-scripts only.
test('formerly inert submit previews show a visible status and the known-gap list is empty', () => {
  assert.deepEqual(KNOWN_NATIVE_SUBMIT_GAPS, []);
  for (const rel of ['batches/system-controls-01/runtime.js', 'batches/uiverse-galaxy-20261112/runtime.js']) {
    const js = readFileSync(new URL(rel, import.meta.url), 'utf8');
    assert.match(js, /preventDefault\(\)/, rel);
    assert.match(js, /atlas-submit-status/, rel);
    assert.match(js, /role','status'/, rel);
  }
  const sys = readFileSync(new URL('batches/system-controls-01/runtime.js', import.meta.url), 'utf8');
  assert.match(sys, /label!=='Submit'/);
  assert.doesNotMatch(readFileSync(new URL('index.html', import.meta.url), 'utf8'), /allow-forms/);
});
