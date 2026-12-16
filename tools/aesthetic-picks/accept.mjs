#!/usr/bin/env node
// Formal acceptance for the aesthetic X batch (new standard since 2026-12-16). Automated, reproducible checks only;
// independent human review has NOT been run and every row says so.
// Usage: node tools/aesthetic-picks/accept.mjs <react-build-root> <check-dir>
import {currentBatch,diversity} from './batches.mjs';
import fs from 'node:fs';
import {join,resolve,dirname,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {hasLocalPath} from '../../scripts/local-paths.mjs';
import {scoreAll,rules} from '../curation/score.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const [buildRoot,checkDir]=process.argv.slice(2).map(p=>resolve(p));
const CFG=currentBatch(),REPORT=CFG.report,DIR=join(root,CFG.dir);
const A=join(root,'apps/atlas-sample');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const specs=read(join(DIR,'specs.json'));
const {entries,isolated:buildIsolated}=read(join(DIR,'entries.json'));
const results=new Map(read(join(checkDir,'results.json')).map(r=>[r.id,r]));
const stats=JSON.parse(execFileSync('python3',[join(root,'tools/aesthetic-picks/posters.py'),checkDir,join(A,'thumbnails')],{encoding:'utf8'}));
const scores=new Map(scoreAll().rows.map(r=>[r.id,r]));
const sha=b=>createHash('sha256').update(b).digest('hex');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):[join(d,e.name)]);
function zipMembers(zip){return JSON.parse(execFileSync('python3',['-c',"import sys,json,zipfile,hashlib\nz=zipfile.ZipFile(sys.argv[1])\nprint(json.dumps({i.filename:hashlib.sha256(z.read(i.filename)).hexdigest() for i in z.infolist()}))",zip],{encoding:'utf8'}))}
const rows=[];
for(const e of entries){
 const spec=specs.items.find(s=>s.id===e.id),lib=specs.libs[spec.lib],repoDir=join(buildRoot,lib.dir);
 const dir=join(A,dirname(e.preview)),checks={},notes=[];
 const sc=scores.get(e.id);
 checks.score=!!sc&&sc.score>=rules.threshold;
 // Source build: originals are byte-identical to the upstream blob at the fixed SHA, and the build produced runtime.js.
 const origDir=join(dir,'originals');const originals=walk(origDir).map(f=>relative(origDir,f));
 let srcOk=originals.length>0&&fs.statSync(join(dir,'runtime.js')).size>0&&e.revision===execFileSync('git',['rev-parse','HEAD'],{cwd:repoDir,encoding:'utf8'}).trim();
 for(const f of originals){const up=execFileSync('git',['show',e.revision+':'+f],{cwd:repoDir,maxBuffer:64<<20});if(sha(up)!==sha(fs.readFileSync(join(origDir,f)))){srcOk=false;notes.push('original differs from upstream: '+f)}}
 checks.sourceBuild=srcOk;
 const zm=zipMembers(join(A,e.archive));
 const zipOk=originals.every(f=>zm['originals/'+f]===sha(fs.readFileSync(join(origDir,f))))&&['index.html','runtime.css','THIRD-PARTY.md','SOURCE.txt'].every(n=>zm[n]);
 const r=results.get(e.id),st=stats[e.id];
 const dom=r?.dom?JSON.parse(r.dom):null;
 checks.previewMount=!!r&&r.errorsLoad.length===0&&!!dom&&dom.elements>2&&st.posterStddev>3&&r.site?.detailVisible===true&&r.site?.state!=='error'&&r.site?.srcdocBytes>0&&r.site?.sandbox==='allow-scripts'&&r.site?.citations>=1&&r.siteErrors.length===0;
 checks.interactionScript=!!r&&r.errorsInteraction.length===0;
 const licFiles=lib.licenseFiles.every(l=>fs.existsSync(join(dir,l))&&zm[l]);
 const third=fs.readFileSync(join(dir,'THIRD-PARTY.md'),'utf8');
 checks.license=licFiles&&zipOk&&!!e.licenseStatus&&e.thirdParty.every(d=>d.license&&d.license!=='UNKNOWN'&&third.includes('| '+d.name+' | '+d.version+' |'))&&(e.vendored||[]).every(v=>third.includes(v.file));
 const leaks=walk(dir).filter(f=>/\.(html|css|js|json|md|txt|tsx?|jsx?)$/.test(f)&&hasLocalPath(fs.readFileSync(f,'utf8'))).map(f=>relative(A,f));
 checks.localPaths=leaks.length===0;if(leaks.length)notes.push('local paths: '+leaks.join(', '));
 const passed=Object.values(checks).every(Boolean);
 rows.push({id:e.id,title:e.title,source:e.source,license:e.license,licenseStatus:e.licenseStatus,revision:e.revision,passed,checks,
  score:{rulesVersion:rules.version,score:sc?.score??null,threshold:rules.threshold,reasons:sc?.reasons||[]},
  poster:st.poster,posterStddev:st.posterStddev,interactionPixelDiff:st.interactionPixelDiff,clicked:r?.clickedButton||null,
  site:r?.site?{state:r.site.state,stateText:r.site.stateText,sandbox:r.site.sandbox}:null,
  errors:{load:r?.errorsLoad||[],interaction:r?.errorsInteraction||[],site:r?.siteErrors||[]},notes});
}
const passedRows=rows.filter(r=>r.passed).map(r=>({...r,upstream:entries.find(e=>e.id===r.id).upstream}));
const div=CFG.maxShare?diversity(passedRows,CFG.maxShare):null;
const out={batch:CFG.batch,...(div?{diversity:div}:{}),standard:'美观特别（tools/x-picks/COLLECTING.md，2026-12-16 起）',generatedBy:'node tools/aesthetic-picks/accept.mjs <react-build-root> <check-dir>',
 independentHumanReview:'not_run',checksDoc:{score:'tools/curation/score.mjs 分数 ≥ rules.threshold',sourceBuild:'originals/ 每个文件与上游固定 SHA 的 git blob 字节相同；esbuild 构建产物 runtime.js 非空',previewMount:'headless Chrome（--remote-debugging-pipe，仅 file://）直接打开预览：无脚本异常、DOM 非空、截图非纯色；再打开站内详情路由：详情可见、iframe 仅 allow-scripts、srcdoc 非空、显示 X 引用、无异常',interactionScript:'脚本化指针移动、按下拖动、点击首个可点控件后无脚本异常（像素变化另记，不作门槛）',license:'上游 LICENSE 在目录与 ZIP 中；THIRD-PARTY.md 列出 esbuild metafile 中全部第三方包及许可，无 UNKNOWN；ZIP 内原件与 originals/ 字节相同',localPaths:'预览目录内文本文件无本机路径'},
 entries:rows,isolated:[...buildIsolated,...rows.filter(r=>!r.passed).map(r=>({id:r.id,reason:'未通过：'+Object.entries(r.checks).filter(([,v])=>!v).map(([k])=>k).join(', ')+(r.notes.length?'；'+r.notes.join('；'):'')}))]};
fs.mkdirSync(join(root,REPORT),{recursive:true});fs.writeFileSync(join(root,REPORT,'ACCEPTANCE.json'),JSON.stringify(out,null,1)+'\n');
if(div&&!div.ok){console.error('diversity cap violated: '+JSON.stringify(div));process.exitCode=2}
console.log(JSON.stringify({entries:rows.length,passed:rows.filter(r=>r.passed).length,failed:rows.filter(r=>!r.passed).map(r=>r.id+' '+JSON.stringify(r.checks)+' '+r.notes.join(';'))},null,1));
