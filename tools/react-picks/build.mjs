#!/usr/bin/env node
// Bundle upstream React sources (installed from each upstream lockfile, outside this repo) into static site previews.
// Usage: node tools/react-picks/build.mjs <react-build-root> [specs.json] [batch-dir-name] [entries-out.json]
// Defaults rebuild the original react-picks-20261216 batch from tools/react-picks/specs.json.
import {readFile,writeFile,mkdir,rm,copyFile,readdir,stat} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,dirname,relative,basename} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {splitBundle} from './split-bundle.mjs';
import {execFileSync} from 'node:child_process';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const buildRoot=resolve(process.argv[2]||'');
const specs=JSON.parse(await readFile(process.argv[3]?resolve(process.argv[3]):join(root,'tools/react-picks/specs.json'),'utf8'));
const batchName=process.argv[4]||'react-picks-20261216',entriesOut=process.argv[5]?resolve(process.argv[5]):join(root,'tools/x-picks/react-entries.json');
if(!/^[a-z0-9-]+$/.test(batchName))throw Error('bad batch name');
const esbuild=join(buildRoot,'ui/node_modules/.bin/esbuild');
const outRoot=join(root,'apps/atlas-sample/batches',batchName),rel='batches/'+batchName;
await rm(outRoot,{recursive:true,force:true});await mkdir(outRoot,{recursive:true});
const entries=[],isolated=[];
function zip(target,files){execFileSync('python3',['-c',"import sys,json,zipfile\nfiles=json.loads(sys.stdin.read())\nwith zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED) as z:\n  for name,path in files:\n    info=zipfile.ZipInfo(name,(2026,12,16,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o644<<16\n    z.writestr(info,open(path,'rb').read())",target],{input:JSON.stringify(files)})}
async function listDir(dir){return (await readdir(dir)).filter(n=>!n.startsWith('__uivault'))}
async function pkgLicense(file){let d=dirname(file);while(d.length>1){const p=join(d,'package.json');if(existsSync(p)&&d.includes('node_modules')){try{const j=JSON.parse(await readFile(p,'utf8'));if(j.name&&j.version)return {name:j.name,version:j.version,license:typeof j.license==='string'?j.license:(j.license?.type||'UNKNOWN')}}catch{}}d=dirname(d)}return null}
for(const s of specs.items){
 const lib=specs.libs[s.lib],repoDir=join(buildRoot,lib.dir),sha=execFileSync('git',['rev-parse','HEAD'],{cwd:repoDir,encoding:'utf8'}).trim();
 const slug=s.id.replace(':','-'),out=join(outRoot,slug);
 try{
  if(s.customFile)s.custom=await readFile(join(root,s.customFile),'utf8');
  if(s.entryCode)s.custom=s.entryCode;
  if(s.allScriptsFromHtml){const h=await readFile(join(repoDir,s.allScriptsFromHtml),'utf8');const m=[...h.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].filter(x=>!/\ssrc=/.test(x[1]));if(!m.length)throw Error('no inline scripts in '+s.allScriptsFromHtml);s.custom=m.map(x=>x[1]).join('\n;\n');s.noReactMount=true;s.extraOriginals=[...new Set([...(s.extraOriginals||[]),s.allScriptsFromHtml])]}
  if(s.scriptFromHtml){const h=await readFile(join(repoDir,s.scriptFromHtml),'utf8');const m=[...h.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];if(m.length!==1)throw Error('expected one inline module script in '+s.scriptFromHtml);s.custom=m[0][1];s.extraOriginals=[...new Set([...(s.extraOriginals||[]),s.scriptFromHtml])]}
  let srcFiles=s.files||[];
  for(const f of srcFiles)if(!existsSync(join(repoDir,f)))throw Error('missing upstream file '+f);
  let entryDir,entrySrc;
  if(s.custom){entryDir=join(repoDir,s.entryDir||'');entrySrc=s.custom+(s.noReactMount?'\n':"\nimport {createRoot} from 'react-dom/client';\ncreateRoot(document.getElementById('root')).render(<"+s.exportName+"/>);\n")}
  else{entryDir=dirname(join(repoDir,s.module));const mod='./'+basename(s.module);const imp=s.exportName==='default'?"import C from '"+mod+"';":"import {"+s.exportName+" as C} from '"+mod+"';";
   entrySrc=(s.css||[]).map(c=>"import '"+relative(entryDir,join(repoDir,c)).replace(/^(?!\.)/,'./')+"';").join('\n')+"\n"+imp+"\nimport {createRoot} from 'react-dom/client';\nconst props="+(s.props||'{}')+";\ncreateRoot(document.getElementById('root')).render(<C {...props}/>);\n"}
  const entry=join(entryDir,'__uivault_entry_'+slug+'.tsx');await writeFile(entry,entrySrc);
  await mkdir(join(out,'originals'),{recursive:true});
  const meta=join(buildRoot,'_meta-'+slug+'.json');
  execFileSync(esbuild,[entry,'--bundle','--format=iife','--minify','--jsx=automatic','--target=es2020','--loader:.svg=dataurl','--loader:.png=dataurl','--loader:.woff2=dataurl','--define:process.env.NODE_ENV="production"','--legal-comments=eof','--metafile='+meta,'--outfile='+join(out,'runtime.js'),...(lib.esbuildArgs||[]).map(a=>a.replaceAll('{repo}',repoDir).replaceAll('{build}',buildRoot))],{cwd:entryDir,stdio:['ignore','pipe','pipe']});
  if(!existsSync(join(out,'runtime.css')))await writeFile(join(out,'runtime.css'),'');
  if(lib.tailwind){const {compileTailwind}=await import('./tailwind-css.mjs');const tw=await compileTailwind(buildRoot,slug,lib.dir,lib.tailwind.css,entryDir);if(/@tailwind\s/.test(tw))throw Error('Tailwind directives left uncompiled');await writeFile(join(out,'runtime.css'),tw)}
  const jsBytes=(await stat(join(out,'runtime.js'))).size;let chunks=null;
  if(jsBytes>=700*1024){const acorn=await import(pathToFileURL(join(buildRoot,'ui/node_modules/acorn/dist/acorn.mjs')).href);const parts=splitBundle(await readFile(join(out,'runtime.js'),'utf8'),640*1024,acorn);if(parts.length>16||parts.some(p=>Buffer.byteLength(p)>=700*1024))throw Error('bundle '+jsBytes+' bytes cannot be split under the 700KB preview script limit');
   chunks=[...parts.slice(0,-1).map((_,i)=>'runtime-part'+(i+1)+'.js'),'runtime.js'];for(let i=0;i<parts.length-1;i++)await writeFile(join(out,chunks[i]),parts[i]);await writeFile(join(out,'runtime.js'),parts.at(-1))}
  const m=JSON.parse(await readFile(meta,'utf8'));const deps=new Map();
  for(const input of Object.keys(m.inputs)){if(!input.includes('node_modules'))continue;const info=await pkgLicense(join(entryDir,input));if(info)deps.set(info.name+'@'+info.version,info)}
  const depList=[...deps.values()].sort((a,b)=>a.name.localeCompare(b.name));
  const firstParty=Object.keys(m.inputs).filter(i=>!i.includes('node_modules')&&!i.includes('__uivault_entry')).map(i=>relative(repoDir,join(entryDir,i)));
  if(!s.files)srcFiles=firstParty.filter(f=>!f.startsWith('..'));
  if(s.extraOriginals)srcFiles=[...new Set([...srcFiles,...s.extraOriginals])];
  if(s.cssFromHtml){const h=await readFile(join(repoDir,s.cssFromHtml),'utf8');await writeFile(join(out,'runtime.css'),[...h.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(x=>x[1]).join('\n'));if(!srcFiles.includes(s.cssFromHtml))srcFiles.push(s.cssFromHtml)}
  if(s.upstreamCss){let c=await readFile(join(out,'runtime.css'),'utf8');for(const f of s.upstreamCss){c+=(c?'\n':'')+'/* upstream '+f+' */\n'+await readFile(join(repoDir,f),'utf8');if(!srcFiles.includes(f))srcFiles.push(f)}if(s.dropFontFaces)c=c.replace(/@font-face\s*\{[^}]*\}/g,'/* @font-face removed: font file not redistributed */');await writeFile(join(out,'runtime.css'),c)}
  if(s.extraCss){const prev=existsSync(join(out,'runtime.css'))?await readFile(join(out,'runtime.css'),'utf8'):'';await writeFile(join(out,'runtime.css'),prev+(prev?'\n':'')+'/* UI Vault demo styles: '+s.extraCss+' */\n'+await readFile(join(root,s.extraCss),'utf8'))}
  if(s.inlineAssets){for(const a of s.inlineAssets){const uri='data:'+a.mime+';base64,'+(await readFile(join(repoDir,a.file))).toString('base64');const ref=a.ref||a.file;const esc=ref.replace(/[.*+?^$()|[\]\\{}]/g,'\\$&');let hits=0;for(const f of (await readdir(out)).filter(n=>/^runtime(-part\d+)?\.(js|css)$/.test(n))){const fp=join(out,f);const t=await readFile(fp,'utf8');const re=f.endsWith('.css')?new RegExp('url\\(([\'"]?)'+esc+'\\1\\)','g'):new RegExp('([\'"])'+esc+'\\1','g');const u=t.replace(re,(m,q)=>{hits++;return f.endsWith('.css')?'url('+q+uri+q+')':q+uri+q});if(u!==t)await writeFile(fp,u)}if(hits!==a.expect)throw Error('inlineAssets '+a.file+': expected '+a.expect+' references, replaced '+hits);if(!srcFiles.includes(a.file))srcFiles.push(a.file)}}
  for(const f of srcFiles){const d=join(out,'originals',f);await mkdir(dirname(d),{recursive:true});await copyFile(join(repoDir,f),d)}
  for(const l of [...lib.licenseFiles,...(s.assetLicenseFiles||[])]){await mkdir(dirname(join(out,l)),{recursive:true});await copyFile(join(repoDir,l),join(out,l))}
  await writeFile(join(out,'entry.tsx'),entrySrc);
  const third='# 构建产物依赖许可（由 esbuild metafile 生成）\n\n上游 '+lib.repo+' @ '+sha+'，许可 '+lib.license+'（见 '+lib.licenseFiles.join(', ')+'）。\n\n## 打包进 runtime.js 的第三方包\n\n| 包 | 版本 | 许可（package.json） |\n|---|---|---|\n'+depList.map(d=>'| '+d.name+' | '+d.version+' | '+d.license+' |').join('\n')+(s.vendored?.length?'\n\n## 上游仓库自带的第三方文件（随上游一方源码打包）\n\n| 文件 | 项目 | 许可 |\n|---|---|---|\n'+s.vendored.map(v=>'| '+v.file+' | '+v.name+' | '+v.license+' |').join('\n'):'')+'\n\n## 打包进的上游一方源码\n\n'+firstParty.map(f=>'- '+f).join('\n')+'\n';
  await writeFile(join(out,'THIRD-PARTY.md'),third);
  if(s.bodyFromHtml){const h=await readFile(join(repoDir,s.bodyFromHtml),'utf8');const m=/<body[^>]*>([\s\S]*?)(<\/body>|$)/i.exec(h.replace(/^[\s\S]*?<\/head>/i,'<body>'));s.body=(m?m[1]:'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<link[^>]*>/gi,'').trim();if(!srcFiles.includes(s.bodyFromHtml))srcFiles.push(s.bodyFromHtml)}
  let bodyHtml=s.body!==undefined?s.body:s.bodyFile?(await readFile(join(repoDir,s.bodyFile),'utf8')).trim():'<div id="root"'+(s.wrapStyle?' style="'+s.wrapStyle+'"':'')+'></div>';
  const inlined=[];const publicDir=s.publicDir?join(repoDir,s.publicDir):null;
  if(publicDir){const refs=[...new Set([...bodyHtml.matchAll(/(?:src|href)="(\/[^"\/][^"]*)"/g)].map(m=>m[1]))];
   for(const ref of refs){const file=join(publicDir,ref);if(!existsSync(file))throw Error('root-relative asset not found upstream: '+ref);const ext=ref.split('.').pop().toLowerCase();const mime={webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',svg:'image/svg+xml',gif:'image/gif',avif:'image/avif'}[ext];if(!mime)throw Error('unsupported asset '+ref);
    bodyHtml=bodyHtml.replaceAll('"'+ref+'"','"data:'+mime+';base64,'+(await readFile(file)).toString('base64')+'"');inlined.push('site/public'+ref===file.slice(repoDir.length+1)?file.slice(repoDir.length+1):file.slice(repoDir.length+1))}}
  const left=[...bodyHtml.matchAll(/(?:src|href)="\/[^"\/]/g)];if(left.length)throw Error('root-relative asset left in preview html: '+left.length);
  const scriptTags=(chunks||['runtime.js']).map(n=>'<script src="'+n+'"><\/script>').join('\n');
  const html='<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+s.title+'</title>\n<link rel="stylesheet" href="runtime.css">\n</head>\n<body style="margin:0'+(s.wrapStyle?';'+s.wrapStyle:'')+'">\n'+bodyHtml+'\n'+scriptTags+'\n</body>\n</html>\n';
  await writeFile(join(out,'index.html'),html);
  const source='Upstream: '+lib.repo+' @ '+sha+'\nLicense: '+lib.license+'\nBuilt from the upstream lockfile install (frozen) with esbuild '+execFileSync(esbuild,['--version'],{encoding:'utf8'}).trim()+' as one IIFE.\nentry.tsx is the local mount wrapper'+(s.props&&s.props!=='{}'?' (demo props written here)':'')+'.\n'+(s.note?s.note+'\n':'')+'Original sources: originals/; bundled third-party licenses: THIRD-PARTY.md.\n'+(inlined.length?'Root-relative demo images inlined as data: URIs (preview CSP allows img-src data: blob: only), unchanged bytes from upstream: '+inlined.join(', ')+(s.assetCredit?' ('+s.assetCredit+')':'')+'.\n':'')+(chunks?'runtime.js ('+jsBytes+' bytes) exceeded the 700KB per-script preview limit and was split into ordered classic-script chunks '+chunks.join(', ')+'; the preview runtime loads them in that order and joins them with a newline, semicolon and newline.\n':'');
  await writeFile(join(out,'SOURCE.txt'),source);
  for(const f of inlined){const d=join(out,'originals',f);await mkdir(dirname(d),{recursive:true});await copyFile(join(repoDir,f),d)}
  const zipFiles=[['index.html',join(out,'index.html')],...(chunks||['runtime.js']).map(n=>[n,join(out,n)]),['runtime.css',join(out,'runtime.css')],['entry.tsx',join(out,'entry.tsx')],['THIRD-PARTY.md',join(out,'THIRD-PARTY.md')],['SOURCE.txt',join(out,'SOURCE.txt')],...lib.licenseFiles.map(l=>[l,join(out,l)]),...srcFiles.map(f=>['originals/'+f,join(out,'originals',f)]),...(s.assetLicenseFiles||[]).map(l=>[l,join(out,l)]),...inlined.map(f=>['originals/'+f,join(out,'originals',f)])];
  zip(join(out,'bundle.zip'),zipFiles);
  const code=srcFiles.find(f=>/\.(tsx|jsx)$/.test(f))||srcFiles[0];
  entries.push({id:s.id,title:s.title,source:lib.source,license:lib.license,licenseStatus:lib.licenseStatus,...(lib.licenseNote?{licenseNote:lib.licenseNote}:{}),...(chunks?{runtime:{scripts:chunks}}:{ }),...(inlined.length?{inlinedAssets:inlined}:{}),entryType:'source',upstream:lib.repo+'/blob/'+sha+'/'+code,website:lib.repo,revision:sha,category:s.category,format:'组件与效果',kind:'组件',preview:rel+'/'+slug+'/index.html',code:rel+'/'+slug+'/originals/'+code,archive:rel+'/'+slug+'/bundle.zip',description:s.title+'：上游原样源码经其锁文件安装后用 esbuild 打包的站内可操作预览（'+depList.length+' 个第三方包随包，许可见 THIRD-PARTY.md）。',behavior:'运行上游组件的构建产物；'+(s.props&&s.props!=='{}'?'演示参数为本站填写。':'使用上游示例默认内容。'),gaps:(specs.gapsBase||['尚未做真实浏览器视觉与交互验收；不计入正式合格数。','构建为本站用 esbuild 单文件打包，非上游官方发布产物。']).concat(lib.licenseStatus==='受限'?['许可受限：'+lib.license+'，仅作个人参考，不得作为商品再售。']:[]).concat(s.note?[s.note]:[]),thirdParty:depList,...(s.vendored?.length?{vendored:s.vendored}:{}),...(s.customFile?{demoSource:s.customFile}:{}),citations:s.cite?[s.cite]:[lib.cite]});
 }catch(e){isolated.push({id:s.id,name:s.title,repo:lib.repo,license:lib.license,post:(s.cite||lib.cite).post,reason:'构建失败：'+String(e.stderr||e.message).replace(/\s+/g,' ').slice(0,300)})}
}
await writeFile(entriesOut,JSON.stringify({entries,isolated},null,1)+'\n');
console.log(JSON.stringify({built:entries.map(e=>e.id),isolated:isolated.map(i=>i.id+': '+i.reason.slice(0,160))},null,1));
