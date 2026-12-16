/** Publish the current atlas only. Historical assets remain recoverable in Git. */
import { mkdir, readdir, copyFile, lstat, readFile, writeFile } from 'node:fs/promises';
import { resolve, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import {hasLocalPath} from './local-paths.mjs';
import {findBrokenRelativeLinks} from './relative-links.mjs';
import {collectionAccountingFrom} from '../apps/atlas-sample/collection-accounting.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
export async function exportPages(output,basePath='/UI-Vault/') {
  output=resolve(output);
  if(!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(basePath))throw Error('Invalid base path');
  await mkdir(output,{recursive:true});
  if((await readdir(output)).length)throw Error('Output must be empty');
  const sha=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
  const worktreeDirty=!!execFileSync('git',['status','--porcelain','--untracked-files=no'],{cwd:root,encoding:'utf8'}).trim();
  const source=join(root,'apps/atlas-sample');
  const files=['index.html','app.js','atlas-model.mjs','preview-runtime.mjs','preview-media.mjs','preview-adapters.mjs','collection-accounting.mjs','COLLECTION-LEDGER.json','COLLECTION-LEDGER.md','style.css','items.json','catalog.json','shell-icons.mjs','README.md','LICENSES.md','candidates.html','candidates.js','candidates.css','candidate-catalog.json','candidate-adapter.mjs','display-names.mjs','curation-policy.mjs','curation-rules.mjs','legacy-featured-candidates.mjs','x-picks.json','x-picks.mjs'];
  async function copy(relative){const s=join(source,relative),d=join(output,relative),info=await lstat(s);if(info.isSymbolicLink())throw Error('Symlinks not permitted');if(info.isDirectory()){await mkdir(d);for(const child of await readdir(s))await copy(relative+'/'+child)}else if(info.isFile())await copyFile(s,d);else throw Error('Unsupported input');}
  const present=new Set(await readdir(source));for(const name of [...files,'assets','previews','originals','bundles','featured','thumbnails','licenses'])if(files.includes(name)||present.has(name))await copy(name);
  if((await readdir(source)).includes('batches'))await copy('batches');
  const items=JSON.parse(await readFile(join(output,'items.json'),'utf8'));
  if(!items.length||new Set(items.map(x=>x.id)).size!==items.length)throw Error('Expected nonempty, unique atlas materials');
  for(const x of items)for(const value of [x.preview,x.code,x.bundle,...(x.runtime?[x.runtime.css,x.runtime.js]:[])]){if(typeof value!=='string'||value.includes('..')||value.startsWith('/')||value.includes(':'))throw Error('Invalid material path');await lstat(join(output,value));}
  const posters=items.filter(x=>x.thumbnail).length;
  if(posters!==items.length)throw Error('Every published material needs a reviewed real poster');
  for(const x of items){if(!/^thumbnails\/[a-zA-Z0-9_-]+\.webp$/.test(x.thumbnail))throw Error('Invalid poster path');await lstat(join(output,x.thumbnail));}
  const candidates=JSON.parse(await readFile(join(output,'candidate-catalog.json'),'utf8'));
  for(const x of candidates)if(x.preview)await lstat(join(output,x.preview));
  const picksSummary=await validatePicks(output);
  const leaks=await scanLocalPaths(output);if(leaks.length)throw Error('Internal path in published files: '+leaks.slice(0,5).join(', ')+(leaks.length>5?' …+'+(leaks.length-5):''));
  const broken=await findBrokenRelativeLinks(output);if(broken.length)throw Error('Broken relative links in published pages: '+broken.slice(0,5).join(', ')+(broken.length>5?' …+'+(broken.length-5):''));
  const ledger=JSON.parse(await readFile(join(output,'COLLECTION-LEDGER.json'),'utf8'));
  const accounting=collectionAccountingFrom(candidates,ledger);
  if(accounting.oldSourceReconnects!==ledger.accounts.oldSourceReconnects||accounting.duplicateOriginalExclusions!==ledger.accounts.duplicateOriginalExclusions||accounting.novelSourceIdentityUpperBound!==ledger.accounts.novelSourceIdentityUpperBound||accounting.verifiedNewIndependentUIs!==ledger.accounts.verifiedNewIndependentUIs)throw Error('Export collection accounting does not match ledger');
  const version={candidates:candidates.length,unverifiedPreviews:candidates.filter(x=>x.preview).length,codeSha:sha,basePath,materials:items.length,posters,listPreviewMode:'poster-or-bounded-live',maxLiveCards:1,worktreeDirty,collectionAccounting:{newCatalogConnects:accounting.newCatalogConnects,oldSourceReconnects:accounting.oldSourceReconnects,duplicateOriginalExclusions:accounting.duplicateOriginalExclusions,novelSourceIdentityUpperBound:accounting.novelSourceIdentityUpperBound,verifiedNewIndependentUIs:accounting.verifiedNewIndependentUIs,verifiedNewIndependentRecords:accounting.verifiedNewIndependentRecords.map((r)=>({id:r.id,sourceCommit:r.sourceCommit,scope:r.scope,exclusions:r.exclusions})),covers:accounting.covers,browserVisualQA:accounting.browserVisualQA,note:'candidates and unverifiedPreviews are catalog record counts, not the new-original identity upper bound; verifiedNewIndependentUIs counts named limited-scope records only'}};
  version.xPicks=picksSummary;
  const aes=ledger.aestheticFormalAcceptance;if(aes){const ids=new Set(candidates.map(x=>x.id));if(!Array.isArray(aes.records)||aes.records.length!==ledger.accounts.aestheticFormalAccepted||aes.records.some(r=>!ids.has(r.id)))throw Error('aesthetic formal acceptance does not match its records');version.formalAcceptance={standard:aes.standard,since:aes.since,accepted:aes.records.length,independentHumanReview:aes.independentHumanReview,report:aes.report,batches:aes.batches||[],note:'formal count under the 2026-12-16 aesthetic standard: automated reproducible checks passed; independent human review not run'}}
  version.brokenRelativeLinks=0;
  await writeFile(join(output,'version.json'),JSON.stringify(version,null,2)+'\n');
  await writeFile(join(output,'.nojekyll'),'');
  return version;
}
/** X-cited picks: every entry cites a post; source entries ship real files; references ship none; no internal paths. */
/** Every published text file, and every text member of every ZIP, must be free of machine-local paths. */
export async function scanLocalPaths(output){const leaks=[];const zips=[];async function walk(rel){for(const name of await readdir(join(output,rel))){const r=rel?rel+'/'+name:name,info=await lstat(join(output,r));if(info.isDirectory())await walk(r);else if(/.zip$/i.test(name))zips.push(r);else if(/.(?:html|css|js|mjs|json|md|txt|svg|xml|map|ts|tsx|jsx)$/i.test(name)&&hasLocalPath(await readFile(join(output,r),'utf8')))leaks.push(r)}}await walk('');
 if(zips.length){const out=execFileSync('python3',[join(root,'scripts/zip-local-paths.py')],{input:zips.map(z=>join(output,z)).join('\n'),encoding:'utf8',maxBuffer:64*1024*1024});leaks.push(...out.split('\n').filter(Boolean).map(l=>l.slice(output.length+1)))}
 return leaks}
export async function validatePicks(output){
  const text=await readFile(join(output,'x-picks.json'),'utf8');
  if(hasLocalPath(text))throw Error('x-picks.json contains an internal path or index link');
  const data=JSON.parse(text);const ids=new Set();
  for(const x of data.entries){
    if(ids.has(x.id))throw Error('Duplicate pick '+x.id);ids.add(x.id);
    if(!Array.isArray(x.citations)||!x.citations.length)throw Error('Pick without citation '+x.id);
    for(const c of x.citations)if(!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(c.postUrl)||!/^@[A-Za-z0-9_]+$/.test(c.handle)||typeof c.quote!=='string'||!c.quote.trim())throw Error('Invalid citation '+x.id);
    if(x.entryType==='source'){for(const value of [x.preview,x.code,x.archive]){if(typeof value!=='string'||value.includes('..')||value.startsWith('/')||value.includes(':'))throw Error('Invalid pick path '+x.id);await lstat(join(output,value))}if(!/^[0-9a-f]{40}$/.test(x.revision))throw Error('Source pick needs a pinned revision '+x.id)}
    else if(x.entryType==='reference'){if(x.preview||x.code||x.archive||x.thumbnail)throw Error('Reference pick must not claim files '+x.id)}
    else throw Error('Unknown pick type '+x.id);
  }
  const batches=[...new Set(data.entries.filter(x=>x.entryType==='source').map(x=>x.preview.split('/').slice(0,2).join('/')))];
  async function scan(dir){for(const name of await readdir(join(output,dir))){const rel=dir+'/'+name,info=await lstat(join(output,rel));if(info.isDirectory())await scan(rel);else if(/\.(?:html|css|js|json|md|txt)$/.test(name)&&hasLocalPath(await readFile(join(output,rel),'utf8')))throw Error('Internal path in published pick file '+rel)}}
  for(const b of batches)await scan(b);
  return {entries:data.entries.length,source:data.entries.filter(x=>x.entryType==='source').length,reference:data.entries.filter(x=>x.entryType==='reference').length,batches,note:'X-cited candidates; none visually or interactively accepted'};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [output,basePath]=process.argv.slice(2);if(!output)throw Error('Usage: node scripts/export-pages.mjs OUTPUT [BASE_PATH]');console.log(await exportPages(output,basePath));
}
