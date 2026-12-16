import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync,statSync,mkdtempSync,mkdirSync,writeFileSync,rmSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {hasLocalPath} from '../../scripts/local-paths.mjs';
import {findBrokenRelativeLinks,relativeTargets} from '../../scripts/relative-links.mjs';
import {collectionAccountingFrom} from './collection-accounting.mjs';
import {adaptCandidate} from './candidate-adapter.mjs';
import {isFeaturedItem} from './atlas-model.mjs';
const ROOT=new URL('.',import.meta.url).pathname;
const REPO=join(ROOT,'../..');
const BATCH='aesthetic-x-20261216';
const json=f=>JSON.parse(readFileSync(join(ROOT,f),'utf8'));
const sha=p=>createHash('sha256').update(readFileSync(join(ROOT,p))).digest('hex');
const catalog=json('candidate-catalog.json');
const ledger=json('COLLECTION-LEDGER.json');
const batch=catalog.filter(x=>x.batch===BATCH);
const acceptance=JSON.parse(readFileSync(join(REPO,'reports/aesthetic-20261216/ACCEPTANCE.json'),'utf8'));
const posts=new Map(JSON.parse(readFileSync(join(REPO,'reports/aesthetic-20261216/x-posts.json'),'utf8')).posts.map(p=>[p.id,p]));
const zipNames=p=>execFileSync('python3',['-c','import sys,zipfile;print("\\n".join(zipfile.ZipFile(sys.argv[1]).namelist()))',join(ROOT,p)],{encoding:'utf8'}).trim().split('\n');

test('aesthetic batch: every entry is X-cited with a verbatim quote, a fixed SHA, source, license, preview, ZIP and poster', () => {
  assert.ok(batch.length>0);
  for(const x of batch){
    assert.ok(x.citations?.length, x.id);
    for(const c of x.citations){
      const id=c.postUrl.split('/status/')[1];const p=posts.get(id);
      assert.ok(p, x.id+' post saved');assert.ok(p.text.includes(c.quote), x.id+' verbatim quote');
      assert.equal(c.handle,p.handle);assert.match(c.postUrl,/^https:\/\/x\.com\/[^/]+\/status\/\d+$/);
    }
    assert.match(x.revision,/^[0-9a-f]{40}$/, x.id);
    assert.ok(x.upstream.includes('/blob/'+x.revision+'/'), x.id);
    assert.ok(['明确开源','受限'].includes(x.licenseStatus), x.id);
    const dir=dirname(x.preview);
    for(const f of [x.preview,x.code,x.archive,x.thumbnail,dir+'/runtime.js',dir+'/runtime.css',dir+'/THIRD-PARTY.md',dir+'/SOURCE.txt'])assert.ok(existsSync(join(ROOT,f)), x.id+' '+f);
    assert.match(x.thumbnail,/^thumbnails\/[a-zA-Z0-9_-]+\.webp$/);
    const names=zipNames(x.archive);
    for(const n of ['index.html','runtime.css','THIRD-PARTY.md','SOURCE.txt'])assert.ok(names.includes(n), x.id+' zip '+n);
    assert.ok(names.some(n=>/^LICENSE/.test(n)), x.id+' zip license');
    assert.ok(names.some(n=>n.startsWith('originals/')), x.id+' zip originals');
    const third=readFileSync(join(ROOT,dir,'THIRD-PARTY.md'),'utf8');
    for(const d of x.thirdParty){assert.notEqual(d.license,'UNKNOWN', x.id+' '+d.name);assert.ok(third.includes('| '+d.name+' | '+d.version+' |'), x.id+' '+d.name)}
    assert.ok(x.gaps.some(g=>g.includes('独立人工验收尚未进行')), x.id);
    if(x.licenseStatus==='受限')assert.ok(x.gaps.some(g=>g.startsWith('许可受限')), x.id);
  }
});

test('aesthetic batch: preview folders carry no machine-local paths and only the preview runtime script', () => {
  const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):[join(d,e.name)]);
  for(const f of walk(join(ROOT,'batches',BATCH)))if(/\.(html|css|js|json|md|txt|tsx?|jsx?)$/.test(f))assert.equal(hasLocalPath(readFileSync(f,'utf8')),false,f);
  for(const x of batch){const html=readFileSync(join(ROOT,x.preview),'utf8');assert.equal((html.match(/<script\b/gi)||[]).length,1,x.id);assert.match(html,/<script src="runtime\.js"><\/script>/)}
});

test('formal count under the new standard is generated from named records and says human review has not run', () => {
  const aes=ledger.aestheticFormalAcceptance;
  assert.ok(aes);
  assert.match(aes.definition,/2026-12-16/);assert.match(aes.definition,/美观特别/);assert.match(aes.definition,/40 条/);assert.match(aes.definition,/删除/);
  assert.equal(aes.independentHumanReview,'not_run');assert.match(aes.independentHumanReviewNote,/独立人工验收尚未进行/);
  assert.equal(ledger.accounts.aestheticFormalAccepted,aes.records.length);
  const passed=acceptance.entries.filter(e=>e.passed).map(e=>e.id).sort();
  assert.deepEqual(aes.records.map(r=>r.id).sort(),passed);
  assert.deepEqual(batch.map(x=>x.id).sort(),passed,'only passing entries are published');
  for(const r of aes.records){
    const x=batch.find(y=>y.id===r.id);
    assert.equal(r.sourceCommit,x.revision);assert.ok(r.score>=r.threshold,r.id);
    for(const k of ['archive','thumbnail','preview','runtimeJs'])assert.equal(sha(r.evidence[k]),r.evidence[k+'Sha256'],r.id+' '+k);
    assert.equal(x.formalAcceptance.status,'passed');assert.equal(x.formalAcceptance.independentHumanReview,'not_run');
    const a=acceptance.entries.find(e=>e.id===r.id);
    for(const k of ['score','sourceBuild','previewMount','interactionScript','license','localPaths'])assert.equal(a.checks[k],true,r.id+' '+k);
  }
  assert.equal(acceptance.independentHumanReview,'not_run');
  // legacy limited-countable account stays separate and unchanged by this batch
  assert.equal(collectionAccountingFrom(catalog,ledger).verifiedNewIndependentUIs,0);
});

test('accepted entries open in 精选 through an explicit editorial decision; failures are isolated, not published', () => {
  for(const x of batch){const a=adaptCandidate(x);assert.equal(a.featured,true,x.id);assert.equal(isFeaturedItem(a),true,x.id);assert.equal(x.editorialApproval.id,x.id)}
  for(const i of acceptance.isolated)assert.equal(catalog.some(x=>x.id===i.id),false,i.id);
  const docs=readFileSync(join(ROOT,'README.md'),'utf8')+readFileSync(join(ROOT,'COLLECTION-LEDGER.md'),'utf8');
  assert.ok(docs.includes('验收通过 '+ledger.aestheticFormalAcceptance.records.length+' 条'));
  assert.match(docs,/独立人工验收尚未进行/);
});

test('relative-link guard: published pages have no dead relative links; the guard catches one', async () => {
  assert.deepEqual(await findBrokenRelativeLinks(ROOT),[]);
  assert.deepEqual(relativeTargets('<a href="a.html#x">a</a><img src="https://x/y.png"><a href="#top"></a><script>"<a href=no.html>"</script><code><a href="c.html"></a></code>'),['a.html']);
  const d=mkdtempSync(join(tmpdir(),'rel-links-'));
  try{mkdirSync(join(d,'p'));writeFileSync(join(d,'p','ok.html'),'');writeFileSync(join(d,'p','index.html'),'<a href="ok.html">ok</a><a href="../gone/x.html">x</a>');
    assert.deepEqual(await findBrokenRelativeLinks(d),['p/index.html -> ../gone/x.html'])}finally{rmSync(d,{recursive:true,force:true})}
});
