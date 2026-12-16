// Remove dropped entries from data/listing files (file removal itself is done with git rm on plan.units).
// Usage: node tools/curation/apply-delete.mjs <plan.json>
import fs from 'node:fs';import path from 'node:path';
const ROOT=path.resolve(new URL('../..',import.meta.url).pathname),A=path.join(ROOT,'apps/atlas-sample');
const plan=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const drop=new Set(plan.dropIds);
const indentOf=t=>{const m=t.match(/^[\[{]\n( +)/);return m?m[1].length:0};
// Remove whole entries only (objects whose id is dropped; top-level id strings). Fields inside kept records stay byte-identical.
const prune=(v,top=true)=>{if(Array.isArray(v)){const f=v.filter(e=>!(top&&typeof e==='string'&&drop.has(e))&&!(e&&typeof e==='object'&&!Array.isArray(e)&&typeof e.id==='string'&&drop.has(e.id)));return f.map(e=>e&&typeof e==='object'&&typeof e.id==='string'?e:prune(e,false))}if(v&&typeof v==='object'){const o={};for(const [k,x] of Object.entries(v))o[k]=prune(x,false);if(Number.isInteger(o.itemCount)&&Array.isArray(o.items))o.itemCount=o.items.length;return o}return v};
const log=[];
const rewriteJson=f=>{if(!fs.existsSync(f))return;const t=fs.readFileSync(f,'utf8');let d;try{d=JSON.parse(t)}catch{return}const n=prune(d);const out=JSON.stringify(n,null,indentOf(t)||undefined)+(t.endsWith('\n')?'\n':'');if(out!==t&&JSON.stringify(n)!==JSON.stringify(d)){fs.writeFileSync(f,out);log.push(path.relative(ROOT,f))}};
for(const f of ['items.json','candidate-catalog.json','x-picks.json','candidate-baseline-ids.json','COLLECTION-LEDGER.json','MEDIA-SINK-COVERAGE.json'])rewriteJson(path.join(A,f));
for(const b of plan.partialBatches){const d=path.join(A,'batches',b);for(const f of fs.readdirSync(d))if(f.endsWith('.json'))rewriteJson(path.join(d,f))}
const walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith('.json'))rewriteJson(p)}};walk(path.join(ROOT,'collections'));
// curation-rules.mjs: export default [ ...JSON... ]
{const f=path.join(A,'curation-rules.mjs'),t=fs.readFileSync(f,'utf8');const i=t.indexOf('export default ');const body=t.slice(i+15).trim().replace(/;$/,'');const arr=JSON.parse(body);const n=arr.filter(r=>!drop.has(r.id));if(n.length!==arr.length){fs.writeFileSync(f,t.slice(0,i)+'export default '+JSON.stringify(n,null,2)+'\n');log.push('curation-rules.mjs '+arr.length+'->'+n.length)}}
// legacy-featured-candidates.mjs: one quoted id per line
{const f=path.join(A,'legacy-featured-candidates.mjs'),t=fs.readFileSync(f,'utf8');const lines=t.split('\n');const n=lines.filter(l=>{const m=l.match(/^\s*"([^"]+)",?\s*$/);return !(m&&drop.has(m[1]))});if(n.length!==lines.length){let s=n.join('\n').replace(/,(\s*\]\))/,'$1');fs.writeFileSync(f,s);log.push('legacy-featured-candidates.mjs -'+(lines.length-n.length))}}
console.log(log.join('\n'));
