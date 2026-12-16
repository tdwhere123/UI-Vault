/** Relative-link check for published HTML: every relative href/src inside an exported .html file must resolve to a file in the output.
 *  Absolute URLs, protocol links (mailto:, data:, blob:, javascript:), pure fragments and root-relative links are out of scope.
 *  Directories named originals/ or public-source/ hold unmodified upstream source files offered for download (their links point at
 *  upstream assets that are deliberately not shipped, e.g. store badges); they are not site pages and are skipped. */
import {readdir,readFile,lstat} from 'node:fs/promises';
import {join,dirname,normalize,resolve} from 'node:path';
const ATTR=/\s(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
export function relativeTargets(html){
 const out=[];
 const stripped=html.replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'').replace(/<!--[\s\S]*?-->/g,'').replace(/<(pre|code|textarea)\b[\s\S]*?<\/\1>/gi,'');
 for(const m of stripped.matchAll(ATTR)){
  const raw=(m[1]??m[2]??'').trim();
  if(!raw||raw.startsWith('#')||raw.startsWith('/')||/^[a-z][a-z0-9+.-]*:/i.test(raw)||raw.includes('{{')||raw.includes('${'))continue;
  const path=raw.split('#')[0].split('?')[0];if(!path)continue;
  let decoded;try{decoded=decodeURIComponent(path)}catch{decoded=path}
  out.push(decoded);
 }
 return out;
}
export const SOURCE_COPY_DIRS=['originals','public-source'];
export async function findBrokenRelativeLinks(dir,{skipDirs=SOURCE_COPY_DIRS}={}){
 dir=resolve(dir);const broken=[];
 async function exists(p){try{await lstat(p);return true}catch{return false}}
 async function walk(rel){for(const name of await readdir(join(dir,rel))){const r=rel?rel+'/'+name:name,info=await lstat(join(dir,r));if(info.isDirectory()){if(!skipDirs.includes(name))await walk(r)}else if(/\.html?$/i.test(name)){const html=await readFile(join(dir,r),'utf8');for(const t of new Set(relativeTargets(html))){const target=normalize(join(dirname(join(dir,r)),t));if(!target.startsWith(normalize(dir)+'/')||!(await exists(target)))broken.push(r+' -> '+t)}}}}
 await walk('');
 return broken;
}
