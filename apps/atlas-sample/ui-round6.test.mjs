import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPreviewPool} from './preview-runtime.mjs';
const read=rel=>readFileSync(new URL(rel,import.meta.url),'utf8');
const app=read('app.js'),html=read('index.html'),css=read('style.css');

test('hover preview pool mounts nothing until a card is preferred and releases it on leave',()=>{
 const mounted=new Set(),released=[];const loader={mount:f=>mounted.add(f),release:f=>{mounted.delete(f);released.push(f)}};
 const pool=createPreviewPool({loader,maxActive:1,Observer:null});const a={},b={},ea={dataset:{}},eb={dataset:{}};
 pool.register(a,{preview:'a.html'},ea);pool.register(b,{preview:'b.html'},eb);assert.equal(mounted.size,0);
 pool.prefer(ea);assert.deepEqual([...mounted],[a]);pool.prefer(eb);assert.deepEqual([...mounted],[b]);assert.ok(released.includes(a));
 pool.prefer(null);assert.equal(mounted.size,0);assert.equal(eb.dataset.previewState,'idle');
 pool.prefer(ea);pool.suspend(true);assert.equal(mounted.size,0);
});

test('hover preview is lazy, sandboxed, mouse-only and skipped under reduced motion',()=>{
 const fn=app.slice(app.indexOf('function hoverPreview('),app.indexOf('function syncCardPreviews('));
 assert.match(app,/createPreviewPool\(\{loader,maxActive:1,Observer:null\}\)/);
 assert.match(fn,/if\(!x\.thumbnail\|\|!x\.preview\|\|!shouldAutoPreviewCard\(x\)\)return/);
 assert.match(fn,/addEventListener\('pointerenter'/);assert.match(fn,/e\.pointerType!=='mouse'\|\|!hoverCapable\?\.matches\|\|reducedMotion\?\.matches/);
 assert.match(fn,/setAttribute\('sandbox','allow-scripts'\)/);assert.doesNotMatch(fn,/allow-same-origin|allow-forms/);
 assert.match(fn,/addEventListener\('pointerleave',\(\)=>\{clearTimeout\(hoverTimer\);hoverPool\.prefer\(null\)\}\)/);
 assert.doesNotMatch(fn,/loader\.mount/);
 const listing=app.slice(app.indexOf('function render('),app.indexOf('function renderPagination'));
 assert.match(listing,/hoverPreview\(card,preview,x\)/);assert.doesNotMatch(listing,/card-hover-frame/);
 assert.match(app,/function clearCardPreviews\(\)\{clearTimeout\(hoverTimer\);hoverPool\.clear\(\)/);
 assert.match(css,/prefers-reduced-motion/);
});

test('detail stage shows the poster or a skeleton until the frame reports, without touching the frozen mount segment',()=>{
 assert.match(html,/<iframe id="demo" title="组件交互预览" sandbox="allow-scripts"><\/iframe><img id="demo-poster" alt="" aria-hidden="true" decoding="async" hidden><div id="demo-skeleton" aria-hidden="true"><\/div>/);
 const route=app.slice(app.indexOf('async function route(){'),app.indexOf("$('back').onclick"));assert.match(route,/setDemoPoster\(summary\)/);
 const frozen=app.slice(app.indexOf("if($('demo').dataset.preview===active.preview)return;"),app.indexOf('async function loadCode('));assert.doesNotMatch(frozen,/demo-poster|setDemoPoster/);
 assert.match(css,/#demo\[data-preview-state="?unverified"?\]~#demo-poster|#demo\[data-preview-state=unverified\]~#demo-poster|#demo\[data-preview-state="unverified"\] ~ #demo-poster/);
});
