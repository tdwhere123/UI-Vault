// Compile an upstream Tailwind v4 stylesheet with the Tailwind packages installed from the upstream lockfile
// (outside this repo). Candidates are scanned from the sources esbuild actually bundled (metafile inputs).
import fs from 'node:fs';
import path from 'node:path';
async function findPkg(buildRoot,libDir,rel){
 for(const base of [buildRoot+'/'+libDir, buildRoot+'/'+libDir+'/apps/web', buildRoot+'/'+libDir+'/packages/ui']){const p=base+'/node_modules/'+rel;if(fs.existsSync(p))return p}
 const pnpm=buildRoot+'/'+libDir+'/node_modules/.pnpm';
 if(fs.existsSync(pnpm)){const name=rel.split('/').slice(0,rel.startsWith('@')?2:1).join('/');for(const d of fs.readdirSync(pnpm).sort()){const p=pnpm+'/'+d+'/node_modules/'+rel;if(fs.existsSync(p))return p}}
 throw Error('Tailwind package not found: '+rel);
}
export async function compileTailwind(buildRoot,slug,libDir,cssRel,entryDir){
 const {compile}=await import(await findPkg(buildRoot,libDir,'@tailwindcss/node/dist/index.mjs'));
 const {Scanner}=await import(await findPkg(buildRoot,libDir,'@tailwindcss/oxide/index.js'));
 const meta=JSON.parse(fs.readFileSync(buildRoot+'/_meta-'+slug+'.json','utf8'));
 const files=Object.keys(meta.inputs).map(i=>path.resolve(entryDir,i)).filter(f=>/.(tsx?|jsx?|mjs|js)$/.test(f)&&fs.existsSync(f)&&fs.statSync(f).isFile());
 const cands=new Scanner({}).scanFiles(files.map(f=>({content:fs.readFileSync(f,'utf8'),extension:path.extname(f).slice(1)})));
 const cssPath=buildRoot+'/'+libDir+'/'+cssRel;
 const c=await compile(fs.readFileSync(cssPath,'utf8'),{base:path.dirname(cssPath),onDependency(){}});
 return c.build(cands);
}
