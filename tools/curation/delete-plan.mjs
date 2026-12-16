// Compute which repository files belong only to entries judged ordinary. Usage: node tools/curation/delete-plan.mjs <scores.json> <plan.json>
import fs from 'node:fs';import path from 'node:path';
const ROOT=path.resolve(new URL('../..',import.meta.url).pathname),A='apps/atlas-sample/';
const [scoresFile,out]=process.argv.slice(2);
const scores=JSON.parse(fs.readFileSync(scoresFile,'utf8'));const drop=new Set(scores.filter(x=>!x.keep).map(x=>x.id)),keep=new Set(scores.filter(x=>x.keep).map(x=>x.id));
const json=f=>JSON.parse(fs.readFileSync(path.join(ROOT,A,f),'utf8'));
const raw=new Map();for(const x of [...json('items.json'),...json('candidate-catalog.json'),...json('x-picks.json').entries])if(!raw.has(x.id))raw.set(x.id,[x]);else raw.get(x.id).push(x);
const toRepo=s=>{if(typeof s!=='string')return null;let m=s.match(/^https:\/\/(?:raw\.githubusercontent\.com\/tdwhere123\/UI-Vault\/main|github\.com\/tdwhere123\/UI-Vault\/(?:blob|tree)\/main)\/(.+)$/);if(m)return m[1];if(/^[A-Za-z0-9_.@+\-\/]+$/.test(s)&&/\//.test(s)&&!s.startsWith('/')&&/\.[a-z0-9]{2,5}$/i.test(s)){const p=A+s;return fs.existsSync(path.join(ROOT,p))?p:null}return null};
const refs=id=>{const set=new Set();const walk=v=>{if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.values(v).forEach(walk);else{const p=toRepo(v);if(p&&fs.existsSync(path.join(ROOT,p)))set.add(p)}};for(const r of raw.get(id)||[])walk(r);return set};
const keepRefs=new Set();for(const id of keep)for(const p of refs(id))keepRefs.add(p);
const keepDirs=new Set();for(const p of keepRefs){let d=path.dirname(p);while(d&&d!=='.'){keepDirs.add(d);d=path.dirname(d)}}
const isShared=p=>keepRefs.has(p)||keepDirs.has(p)||[...keepRefs].some(k=>k.startsWith(p+'/'));
// batch -> ids
const batchOf=p=>{const m=p.match(/^apps\/atlas-sample\/batches\/([^/]+)\//);return m?m[1]:null};
const batchIds=new Map();for(const [id] of raw)for(const p of refs(id)){const b=batchOf(p);if(b){if(!batchIds.has(b))batchIds.set(b,new Set());batchIds.get(b).add(id)}}
const units=new Set(),fullBatches=[],partialBatches=[];
for(const [b,ids] of batchIds){if([...ids].every(i=>drop.has(i))){const d=A+'batches/'+b;if(!isShared(d)){units.add(d);fullBatches.push(b)}}else if([...ids].some(i=>drop.has(i)))partialBatches.push(b)}
const covered=p=>[...units].some(u=>p===u||p.startsWith(u+'/'));
const blocked=[];
for(const id of drop)for(const p of refs(id)){if(covered(p))continue;
 // a preview at <dir>/index.html owns its directory when nothing kept points into it
 const dir=path.dirname(p);
 if(/\/index\.html$/.test(p)&&batchOf(p)&&dir.split('/').length>4&&!isShared(dir)){units.add(dir);continue}
 if(isShared(p)){blocked.push([id,p]);continue}
 units.add(p)}
const list=[...units].sort();
const plan={dropIds:[...drop].sort(),units:list,fullBatches:fullBatches.sort(),partialBatches:partialBatches.sort(),sharedKept:blocked};
fs.writeFileSync(out,JSON.stringify(plan,null,1)+'\n');
console.log('drop',drop.size,'units',list.length,'fullBatches',fullBatches.length,'partialBatches',partialBatches.length,'sharedKept',blocked.length);
