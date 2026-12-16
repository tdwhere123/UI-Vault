import test from 'node:test';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,mkdtempSync,writeFileSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {adaptPick,attachSourceCitations,loadPicks} from './x-picks.mjs';
import {filterItems,browseHash,parseBrowseHash,publicEvidence,queryTerms,entryTypeOf,licenseStatusOf,searchItems,browseStateToApply,LICENSE_STATUSES} from './atlas-model.mjs';
import {composePreview,runtimeFor} from './preview-runtime.mjs';
import {validatePicks,scanLocalPaths} from '../../scripts/export-pages.mjs';
import {hasLocalPath,sanitizeLocalPaths} from '../../scripts/local-paths.mjs';
const ROOT=dirname(fileURLToPath(import.meta.url));
const text=rel=>readFileSync(join(ROOT,rel),'utf8');
const picks=JSON.parse(text('x-picks.json'));
const posts=new Map(JSON.parse(readFileSync(join(ROOT,'../../reports/x-picks-20261216/x-posts.json'),'utf8')).posts.map(p=>[p.id,p]));
const zipNames=p=>execFileSync('python3',['-c','import sys,zipfile; print("\\n".join(zipfile.ZipFile(sys.argv[1]).namelist()))',p],{encoding:'utf8'}).split('\n').filter(Boolean);
const zipRead=(p,m)=>execFileSync('python3',['-c','import sys,zipfile; sys.stdout.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]).decode())',p,m],{encoding:'utf8'});

test('every pick cites an X post whose saved text contains the quote verbatim',()=>{
 assert.ok(picks.entries.length>=30);
 const all=[...picks.entries.flatMap(x=>x.citations),...Object.values(picks.sourceCitations).flat()];
 for(const c of all){const id=c.postUrl.match(/status\/(\d+)$/)?.[1];const p=posts.get(id);assert.ok(p,'post saved '+c.postUrl);assert.equal(c.postUrl,p.url);assert.equal(c.handle,p.handle);assert.equal(c.postUrl.split('/')[3],c.handle.slice(1));assert.ok(c.quote.trim().length>0);assert.ok(p.text.includes(c.quote),'verbatim quote '+c.quote);assert.equal(c.quoteField,p.textField)}
});
test('source picks ship pinned MIT source, original, preview and ZIP that the runtime accepts',()=>{
 const source=picks.entries.filter(x=>x.entryType==='source'&&x.id.startsWith('oat:'));assert.ok(source.length>=20);
 for(const x of source){
  assert.match(x.revision,/^[0-9a-f]{40}$/);assert.ok(x.upstream.includes('/blob/'+x.revision+'/'));assert.equal(x.license,'MIT');
  for(const f of [x.preview,x.code,x.archive])assert.ok(existsSync(join(ROOT,f)),f);
  const names=zipNames(join(ROOT,x.archive));for(const n of ['original.html','preview.html','runtime.css','runtime.js','LICENSE.txt','SOURCE.txt'])assert.ok(names.includes(n),x.id+' zip '+n);
  assert.match(zipRead(join(ROOT,x.archive),'LICENSE.txt'),/^The MIT License/);
  const item=adaptPick(x),runtime=runtimeFor(item),html=text(x.preview);
  assert.doesNotMatch(html,/src="\/|\{\{|\{%/);
  assert.doesNotThrow(()=>composePreview(html,text(runtime.css),text(runtime.js),runtime));
 }
 const original=text(source.find(x=>x.id==='oat:button').code);assert.match(original,/<button data-variant="secondary">Secondary<\/button>/);
});
test('reference picks never claim code, previews, downloads or screenshots',()=>{
 const refs=picks.entries.filter(x=>x.entryType==='reference');assert.ok(refs.length>0);
 for(const x of refs){assert.ok(!x.preview&&!x.code&&!x.archive&&!x.thumbnail);assert.equal(x.screenshot.status,'pending');assert.ok(x.designNotes.length>0);const a=adaptPick(x);assert.equal(a.preview,'');assert.equal(a.bundle,'');assert.equal(a.runtime,null);assert.equal(a.format,'参考');assert.equal(entryTypeOf(a),'reference')}
 for(const x of refs)for(const n of x.designNotes)if(/推测/.test(n))assert.match(n,/^推测/);
});
test('X推荐 view, type filter and multi-term search use citation fields',()=>{
 const items=[...loadPicks(picks).entries,{id:'plain',title:'Plain card',category:'展示与媒体',source:'Other',description:'zebra quokka'}];
 const cited=filterItems(items,{category:'X推荐'});assert.equal(cited.length,picks.entries.length);assert.ok(!cited.some(x=>x.id==='plain'));
 assert.ok(filterItems(items,{entryType:'reference'}).every(x=>x.entryType==='reference'));
 assert.ok(filterItems(items,{entryType:'source'}).some(x=>x.id==='plain'));
 assert.deepEqual(filterItems(items,{query:'@RoundtableSpace 按钮'}).map(x=>x.id),['oat:button']);
 assert.ok(filterItems(items,{query:'landing page inspiration done right'}).some(x=>x.id==='xref:land-book'));
 assert.deepEqual(filterItems(items,{query:'quokka zebra'}).map(x=>x.id),['plain']);
 assert.deepEqual(filterItems(items,{query:'zebra zzzz'}),[]);
 assert.deepEqual(queryTerms('  A  b '),['a','b']);
});
test('library-level citations attach only by exact source name and are not duplicated',()=>{
 const c=picks.sourceCitations['daisyUI'][0];
 const out=attachSourceCitations([{id:'a',source:'daisyUI'},{id:'b',source:'daisyUI Pro'},{id:'c',source:'daisyUI',citations:[c]}],picks.sourceCitations);
 assert.equal(out[0].citations.length,1);assert.equal(out[1].citations,undefined);assert.equal(out[2].citations.length,1);
});
test('browse state round-trips through the hash and rejects bad pages',()=>{
 const s={category:'X推荐',query:'hero 动效',source:'Oat UI',format:'组件与效果',entryType:'source',tag:'光效',page:3};
 assert.deepEqual(parseBrowseHash(browseHash(s)),s);
 assert.equal(browseHash({page:1}),'#/browse');assert.deepEqual(parseBrowseHash('#/browse?p=0&p=x'),{});
 assert.equal(parseBrowseHash('#/item/oat%3Abutton'),null);assert.equal(parseBrowseHash(''),null);
});
test('public page masks machine-local evidence paths',()=>{
 assert.match(publicEvidence('/workspace/ui-vault/x/REVIEW.md'),/不在公开站显示/);assert.equal(publicEvidence('batches/oat-20261216/README.md'),'batches/oat-20261216/README.md');
 const app=text('app.js');assert.match(app,/box\.append\(el\('p',publicEvidence\(path\)\)\)/);
});
test('page shell exposes type filter, review-state group, citations and reference panel',()=>{
 const html=text('index.html'),app=text('app.js');
 for(const id of ['entry-type','review-states','citations','reference-panel'])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(app,/fetch\('x-picks\.json'\)/);assert.match(app,/navButton\(c,i,'review-states'\)/);assert.doesNotMatch(app,/\['X推荐','arrow-up-right'\]/);assert.match(html,/<details class="nav-group"><summary>整理状态<\/summary><nav id="review-states"/);assert.match(app,/history\.replaceState\(null,'',lastBrowse\)/);
});
test('export guard rejects uncited picks, references claiming files and internal paths',async()=>{
 const make=data=>{const d=mkdtempSync(join(tmpdir(),'picks-'));writeFileSync(join(d,'x-picks.json'),JSON.stringify(data));return d};
 const cite={postUrl:'https://x.com/a_b/status/1',handle:'@a_b',quote:'q'};
 await assert.rejects(validatePicks(make({entries:[{id:'r',entryType:'reference',citations:[]}]})),/without citation/);
 await assert.rejects(validatePicks(make({entries:[{id:'r',entryType:'reference',preview:'x.html',citations:[cite]}]})),/must not claim/);
 await assert.rejects(validatePicks(make({entries:[{id:'r',entryType:'reference',note:'/workspace/x',citations:[cite]}]})),/internal path/);
 const d=make({entries:[{id:'s',entryType:'source',preview:'b/oat/p.html',code:'b/oat/o.html',archive:'b/oat/z.zip',revision:'a'.repeat(40),citations:[cite]}]});mkdirSync(join(d,'b/oat'),{recursive:true});for(const f of ['p.html','o.html','z.zip'])writeFileSync(join(d,'b/oat',f),'ok');
 assert.deepEqual((await validatePicks(d)).batches,['b/oat']);
 writeFileSync(join(d,'b/oat','p.html'),'see /home/box/x');await assert.rejects(validatePicks(d),/Internal path/);
});

test('built React/Master entries ship pinned originals, licenses, dependency notices and a runnable bundle',()=>{
 const built=picks.entries.filter(x=>x.entryType==='source'&&!x.id.startsWith('oat:'));assert.ok(built.length>=20);
 for(const lib of ['radix:','vercel-ui:','benday:','reactbits:','master-ui:','libdev:'])assert.ok(built.some(x=>x.id.startsWith(lib)),lib);
 for(const x of built){
  assert.match(x.revision,/^[0-9a-f]{40}$/);assert.ok(x.upstream.includes('/blob/'+x.revision+'/'));
  const dir=x.preview.slice(0,x.preview.lastIndexOf('/'));const names=zipNames(join(ROOT,x.archive));
  for(const n of ['index.html','runtime.js','runtime.css','entry.tsx','THIRD-PARTY.md','SOURCE.txt'])assert.ok(names.includes(n),x.id+' '+n);
  if(x.id.startsWith('tentui:')){assert.ok(names.some(n=>/\/license\/page\.tsx$/.test(n)),x.id+' license page');assert.equal(x.licenseStatus,'不明')}else assert.ok(names.some(n=>/^(?:[^/]+\/)*LICENSE/.test(n)),x.id+' license');assert.ok(names.some(n=>n.startsWith('originals/')),x.id+' originals');
  assert.ok(existsSync(join(ROOT,x.code)),x.code);assert.ok(Array.isArray(x.thirdParty));
  assert.match(text(dir+'/THIRD-PARTY.md'),/打包进 runtime\.js 的第三方包/);
  const item=adaptPick(x),runtime=runtimeFor(item);const parts=runtime.scripts??[runtime.scriptSrc];const joined=parts.map(n=>text(dir+'/'+n)).join('\n;\n');assert.doesNotThrow(()=>composePreview(text(x.preview),text(runtime.css),joined,runtime));
  for(const n of parts)assert.ok(readFileSync(join(ROOT,dir+'/'+n)).length<700*1024,x.id+' '+n);
  assert.doesNotMatch(text(x.preview),/(?:src|href)="\/[^"\/]/,x.id+' root-relative asset');
 }
 assert.ok(picks.entries.filter(x=>x.id.startsWith('reactbits:')).every(x=>x.licenseStatus==='受限'));
});
test('licenseStatus is one of three values everywhere and filterable',()=>{
 for(const x of picks.entries)assert.ok(LICENSE_STATUSES.includes(x.licenseStatus),x.id);
 assert.equal(licenseStatusOf({license:'MIT + Commons Clause'}),'受限');assert.equal(licenseStatusOf({license:'Apache-2.0'}),'明确开源');assert.equal(licenseStatusOf({license:''}),'不明');assert.equal(licenseStatusOf({license:'帖称 MIT；许可字段 NOASSERTION，待核'}),'不明');assert.equal(licenseStatusOf({license:'MIT',licenseStatus:'受限'}),'受限');
 const items=loadPicks(picks).entries;const limited=filterItems(items,{licenseStatus:'受限'});assert.ok(limited.length>0&&limited.every(x=>licenseStatusOf(x)==='受限'));
 const html=text('index.html'),app=text('app.js');assert.match(html,/id="license-status"/);assert.match(app,/licenseStatus:\$\('license-status'\)\.value/);assert.match(app,/'许可：'\+ls/);assert.match(app,/许可状态：'\+licenseStatusOf\(x\)/);
 assert.deepEqual(parseBrowseHash(browseHash({licenseStatus:'不明'})),{licenseStatus:'不明'});
});
test('q decodes + as a space; several terms with no joint hit fall back to partial matches, most terms first',()=>{
 assert.equal(parseBrowseHash('#/browse?c=all&q=button+modal').query,'button modal');
 const items=[{id:'a',title:'button group'},{id:'b',title:'modal sheet'},{id:'c',title:'button inside modal'},{id:'d',title:'card'}];
 assert.deepEqual(searchItems(items,{query:'button modal'}),{items:[items[2]],mode:'all',terms:['button','modal']});
 const partial=searchItems(items.filter(x=>x.id!=='c'),{query:'button modal zebra'});assert.equal(partial.mode,'partial');assert.deepEqual(partial.items.map(x=>x.id),['a','b']);
 const many=searchItems([{id:'x',title:'button modal'},{id:'y',title:'button'}],{query:'button modal zzz'});assert.deepEqual(many.items.map(x=>x.id),['x','y']);
 assert.equal(searchItems(items,{query:'zebra'}).mode,'all');assert.deepEqual(searchItems(items,{query:'zebra'}).items,[]);
 assert.match(text('app.js'),/result\.mode==='partial'/);
});
test('hash navigation to a different browse URL is applied and re-rendered without reload',()=>{
 assert.deepEqual(browseStateToApply('#/browse?c=X%E6%8E%A8%E8%8D%90','#/browse'),{category:'X推荐'});
 assert.equal(browseStateToApply('#/browse?c=all','#/browse?c=all'),null);assert.equal(browseStateToApply('#/item/oat%3Abutton','#/browse'),null);
 const app=text('app.js');const route=app.slice(app.indexOf('async function route(){'),app.indexOf("$('back').onclick"));
 assert.match(route,/browseStateToApply\(location\.hash,lastBrowse\)/);assert.match(route,/applyBrowseState\(next\);render\(\{resetPage:false\}\)/);
 assert.match(app,/window\.addEventListener\('hashchange',route\)/);
});
test('local-path guard: rewrite rules, code-literal exemption and full-site scan',async()=>{
 assert.equal(sanitizeLocalPaths('/workspace/scratch/15f43349f656/ui-vault-581/apps/x.json'),'apps/x.json');assert.equal(sanitizeLocalPaths('/workspace/scratch/abc123/ui-kibo/a'),'local-scratch/ui-kibo/a');
 assert.ok(!hasLocalPath('if(i.startsWith("/workspace/"))'));assert.ok(!hasLocalPath('batches/bruno-workspace-01/workspace/index.html'));assert.ok(hasLocalPath('see /home/box/x'));
 const d=mkdtempSync(join(tmpdir(),'scan-'));mkdirSync(join(d,'a'));writeFileSync(join(d,'a','ok.json'),'{"p":"batches/x/workspace/y"}');assert.deepEqual(await scanLocalPaths(d),[]);
 writeFileSync(join(d,'a','bad.md'),'path /workspace/foo/bar');assert.deepEqual(await scanLocalPaths(d),['a/bad.md']);
 execFileSync('python3',['-c','import zipfile,sys; z=zipfile.ZipFile(sys.argv[1],"w"); z.writestr("m.txt","/home/box/secret"); z.close()',join(d,'a','b.zip')]);assert.deepEqual((await scanLocalPaths(d)).sort(),['a/b.zip!m.txt','a/bad.md']);
 const live=[];for(const f of ['curation-rules.mjs','candidate-catalog.json'])if(hasLocalPath(text(f)))live.push(f);assert.deepEqual(live,[]);
});
test('footer and about carry the personal-reference and takedown notice',()=>{
 const html=text('index.html');assert.match(html,/仅作个人参考/);assert.match(html,/github\.com\/tdwhere123\/UI-Vault\/issues/);assert.match(html,/不受本仓库 MIT 覆盖/);
});

test('assistant-ui and TentUI are source entries; assistant-ui preview is split into declared chunks each under 700KB',()=>{
 const aui=picks.entries.find(x=>x.id==='assistant-ui:local-thread');assert.ok(aui&&aui.entryType==='source');assert.deepEqual(aui.runtime.scripts,['runtime-part1.js','runtime.js']);
 const dir='batches/react-picks-20261216/assistant-ui-local-thread';const html=text(dir+'/index.html');assert.ok(html.indexOf('<script src="runtime-part1.js">')<html.indexOf('<script src="runtime.js">'));
 const joined=['runtime-part1.js','runtime.js'].map(n=>text(dir+'/'+n)).join('\n;\n');assert.ok(Buffer.byteLength(joined)>700*1024);new Script(joined);
 const tent=picks.entries.filter(x=>x.id.startsWith('tentui:'));assert.ok(tent.length>=3);assert.ok(tent.every(x=>x.entryType==='source'&&x.licenseStatus==='不明'&&x.citations.length));
 assert.ok(!picks.entries.some(x=>x.id==='xref:tentui'));assert.deepEqual(picks.isolated.map(i=>i.name),['jolyui.dev']);
});
test('Master UI demo images are inlined as data URIs and credited; license conclusion matches the pinned LICENSE texts',()=>{
 for(const id of ['master-ui-board','master-ui-messaging']){const html=text('batches/react-picks-20261216/'+id+'/index.html');assert.ok((html.match(/src="data:image\/webp;base64,/g)||[]).length>=5,id);assert.match(text('batches/react-picks-20261216/'+id+'/SOURCE.txt'),/inlined as data: URIs/);assert.ok(zipNames(join(ROOT,'batches/react-picks-20261216/'+id+'/bundle.zip')).includes('site/public/demo/CREDITS.md'))}
 const root=text('batches/react-picks-20261216/master-ui-board/LICENSE'),site=text('batches/react-picks-20261216/master-ui-board/site/LICENSE'),pkg=text('batches/react-picks-20261216/master-ui-board/packages/ui/LICENSE');
 assert.match(root,/outside site\/ are licensed\s+under the MIT License/);assert.match(site,/available under the MIT License/);assert.match(pkg,/MIT License/);
 assert.ok(picks.entries.filter(x=>x.id.startsWith('master-ui:')).every(x=>x.licenseStatus==='明确开源'&&/NOASSERTION/.test(x.licenseNote||'')));
});
test('listing cards get the recorded license: light catalog entries resolve to MIT sources, only entries without license data are 不明',async()=>{
 const cat=JSON.parse(text('catalog.json')),full=JSON.parse(text('items.json'));const byId=new Map(full.map(x=>[x.id,x.license]));
 assert.ok(cat.every(x=>x.license===undefined),'catalog.json stays frozen and light');
 const merged=cat.map(x=>({...x,license:byId.get(x.id)}));assert.ok(merged.every(x=>licenseStatusOf(x)==='明确开源'));
 assert.equal(licenseStatusOf(merged.find(x=>x.id==='magicui:warp')),'明确开源');
 const cand=JSON.parse(text('candidate-catalog.json')).filter(x=>x.preview);assert.ok(cand.filter(x=>/Uiverse/.test(x.source)).every(x=>licenseStatusOf(x)==='明确开源'));
 const oldUnknown=[...merged,...cand].filter(x=>licenseStatusOf(x)==='不明');assert.deepEqual(oldUnknown,[]);
 assert.match(text('app.js'),/licenseById=new Map/);
});
test('round 5 shell: X picks UI retired, shadcn-derived compiled CSS, gallery cards and Preview/Code detail',()=>{
 const html=text('index.html'),app=text('app.js'),css=text('style.css');
 for(const id of ['hero-stats','xpicks-banner','xpicks-summary'])assert.doesNotMatch(html,new RegExp('id="'+id+'"'));
 assert.doesNotMatch(app,/citation-badge|hero-stats|xpicks|stat\(dl/);assert.doesNotMatch(app,/nav-count/);
 assert.match(app,/state\.category==='all'\|\|state\.category==='X推荐'\?'':state\.category/);
 const listing=app.slice(app.indexOf('function render('),app.indexOf('function renderPagination'));
 assert.match(listing,/body\.append\(el\('h2',x\.title\),el\('span',x\.source,'card-source'\)\)/);assert.match(listing,/preview\.append\(badges\)/);assert.match(app,/query-term-count/);
 assert.match(html,/<div class="tabs-list" role="tablist"/);assert.match(html,/<h1>开源界面，连同源码一起收好。<\/h1>/);
 assert.equal((html.match(/<aside\b/g)||[]).length,1);assert.match(html,/<aside id="sidebar">/);
 assert.match(css,/^\/\* Generated by tools\/site-css\/build\.mjs .*tailwindcss 4\.3\.0/);assert.doesNotMatch(css,/@apply|@tailwind /);
 assert.match(css,/--sidebar-accent: oklch\(0\.97 0 0\)/);assert.match(css,/\.tabs-list button\[aria-selected="true"\]/);
 assert.match(text('../../tools/site-css/site.tailwind.css'),/shadcn-ui\/ui @ e6e247e855b0a72d056db5645541a39399ddf6da/);
 assert.match(text('licenses/shadcn-ui/LICENSE.md'),/MIT License[\s\S]*Copyright \(c\) 2023 shadcn/);
 assert.match(text('../../CREDITS.md'),/e6e247e855b0a72d056db5645541a39399ddf6da/);
 assert.doesNotMatch(html,/https?:\/\/[^"']*\.(?:js|css)/);
 assert.match(html,/<iframe id="demo" title="组件交互预览" sandbox="allow-scripts"><\/iframe>/);
});
test('TentUI previews ship compiled Tailwind utilities, not the unprocessed @tailwind directive',()=>{
 for(const s of ['tentui-animated-tabs','tentui-glass-toggle','tentui-elastic-slider']){const css=text('batches/react-picks-20261216/'+s+'/runtime.css');
  assert.doesNotMatch(css,/@tailwind\s/,s);assert.match(css,/@layer utilities/,s);assert.match(css, /\.flex\s*\{/,s);assert.match(css,/\.inline-flex\s*\{/,s);
  const zip=execFileSync('python3',['-c','import sys,zipfile; sys.stdout.write(zipfile.ZipFile(sys.argv[1]).read("runtime.css").decode())',join(ROOT,'batches/react-picks-20261216/'+s+'/bundle.zip')],{encoding:'utf8'});assert.doesNotMatch(zip,/@tailwind\s/,s+' zip')}
});
test('Master UI board and messaging preview files reference no /demo/ path; inlined images are valid WebP data URIs',()=>{
 for(const [d,n] of [['master-ui-board',14],['master-ui-messaging',5]]){const dir='batches/react-picks-20261216/'+d+'/';
  for(const f of ['index.html','runtime.js','runtime.css'])assert.ok(!text(dir+f).includes('/demo/'),d+'/'+f);
  const uris=[...text(dir+'index.html').matchAll(/src="data:image\/webp;base64,([^"]+)"/g)];assert.equal(uris.length,n,d);
  for(const m of uris){const b=Buffer.from(m[1],'base64');assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP')}}
});
test('page declares an inline favicon so /favicon.ico is not requested',()=>{assert.match(text('index.html'),/<link rel="icon" href="data:image\/svg\+xml,/)});
test('licenseStatus is derived from each record license text, never defaulted to open source',()=>{
 assert.equal(licenseStatusOf({}),'不明');assert.equal(licenseStatusOf({license:'  '}),'不明');assert.equal(licenseStatusOf({license:'see project website'}),'不明');
 const ids=new Set(JSON.parse(text('catalog.json')).map(x=>x.id));const cand=JSON.parse(text('candidate-catalog.json')).filter(x=>x.preview&&!ids.has(x.id));
 assert.ok(cand.every(x=>typeof x.license==='string'&&x.license.trim()),'every shown candidate records a license');
 assert.ok(cand.every(x=>/\b(?:mit|apache|bsd|isc|mpl|cc0|cc-by|ofl|unlicense|0bsd|zlib|lgpl|gpl|agpl|epl)\b/i.test(x.license)));
});
