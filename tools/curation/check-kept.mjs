// Every remaining gallery entry must still have all of its local files. Usage: node tools/curation/check-kept.mjs
import fs from 'node:fs';import path from 'node:path';
import {loadAll} from './load.mjs';
const A=path.resolve(new URL('../../apps/atlas-sample/',import.meta.url).pathname);
const {all}=loadAll();const missing=[];
const walk=(id,v)=>{if(Array.isArray(v))v.forEach(e=>walk(id,e));else if(v&&typeof v==='object')Object.values(v).forEach(e=>walk(id,e));else if(typeof v==='string'&&/^(batches|previews|originals|bundles|featured|thumbnails|assets|licenses)\/[^\s]+\.[a-z0-9]{2,5}$/i.test(v)&&!fs.existsSync(path.join(A,v)))missing.push(id+' '+v)};
for(const x of all)walk(x.id,{preview:x.preview,code:x.code,bundle:x.bundle,thumbnail:x.thumbnail,runtime:x.runtime,archive:x.archive});
console.log('entries',all.length,'missing',missing.length);for(const m of missing.slice(0,40))console.log(m);
process.exitCode=missing.length?1:0;
