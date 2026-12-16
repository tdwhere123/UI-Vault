#!/usr/bin/env node
// Merge the aesthetic X batch into candidate-catalog.json (idempotent: drops this batch's old records first).
// Usage: node tools/aesthetic-picks/assemble.mjs [acceptance.json]
//   without acceptance: records go in without poster/approval so the browser check can open their detail routes;
//   with acceptance: only passing entries stay (failures are isolated), posters and editorial approval are attached.
import {currentBatch,BATCHES} from './batches.mjs';
import fs from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const CFG=currentBatch(),BATCH=CFG.batch,REPORT=CFG.report,DIR=join(root,CFG.dir);
const A=join(root,'apps/atlas-sample');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const {entries}=read(join(DIR,'entries.json'));
const meta=read(join(DIR,'features.json'));
const posts=new Map(read(join(root,REPORT,'x-posts.json')).posts.map(p=>[p.id,p]));
const acceptance=process.argv[2]?read(resolve(process.argv[2])):null;
function cite({post,quote}){const p=posts.get(post);if(!p)throw Error('missing X post '+post);if(!p.text.includes(quote))throw Error('quote not verbatim in '+post+': '+quote);return {platform:'X',postUrl:p.url,handle:p.handle,authorName:p.authorName,postedAt:p.createdAt,quote,quoteField:p.textField}}
const records=[];
for(const e of entries){
 const m=meta[e.id];if(!m)throw Error('missing features for '+e.id);
 const acc=acceptance?.entries.find(a=>a.id===e.id);
 if(acceptance&&!acc)throw Error('acceptance has no row for '+e.id);
 if(acc&&!acc.passed)continue;
 const r={id:e.id,title:m.titleZh||e.title,source:e.source,license:e.license,licenseStatus:e.licenseStatus,entryType:'source',upstream:e.upstream,website:e.website,revision:e.revision,batch:BATCH,
  category:e.category,format:'组件与效果',kind:m.kind,preview:e.preview,code:e.code,archive:e.archive,
  description:m.feature+'上游原样源码按固定 SHA 构建为站内可运行预览，ZIP 内含源码、LICENSE 与依赖许可。',
  behavior:m.behavior,styleTags:m.styleTags,interactionTags:m.interactionTags,purposeTags:m.purposeTags||[e.category],
  keywords:[e.source,e.title,...(m.keywords||[])].join(' '),
  buildStatus:'固定 SHA 源码经 esbuild 构建；站内预览挂载、脚本化指针交互、许可与本机路径检查见 '+REPORT+'/ACCEPTANCE.md',
  gaps:[...e.gaps,'独立人工验收尚未进行：本条只通过本站可复现的自动检查（源码构建、预览挂载、交互脚本、许可、本机路径），不是人工视觉/交互验收。'].concat(e.licenseStatus==='受限'?['许可受限：'+e.license+'，可免费使用与改作，不得作为商品再售；ZIP 内附上游 LICENSE。']:[]),
  thirdParty:e.thirdParty,...(e.vendored?{vendored:e.vendored}:{}),...(e.demoSource?{demoSource:e.demoSource}:{}),...(e.runtime?{runtime:e.runtime}:{}),
  citations:e.citations.map(cite)};
 if(acc){r.thumbnail=acc.poster;r.aestheticReview={rulesVersion:acc.score.rulesVersion,score:acc.score.score,threshold:acc.score.threshold,reasons:acc.score.reasons};
  r.formalAcceptance={standard:'美观特别（2026-12-16 起）',status:'passed',report:REPORT+'/ACCEPTANCE.md',independentHumanReview:'not_run'};
  r.editorialApproval={id:r.id,featured:true,evidence:'按 tools/x-picks/COLLECTING.md 新门槛打分 '+acc.score.score+'≥'+acc.score.threshold+'，并通过 '+REPORT+'/ACCEPTANCE.md 的自动检查；独立人工验收尚未进行。'}}
 records.push(r);
}
const catPath=join(A,'candidate-catalog.json');
const catalog=read(catPath).filter(x=>x.batch!==BATCH);
for(const r of records)if(catalog.some(x=>x.id===r.id))throw Error('id already in catalog: '+r.id);
fs.writeFileSync(catPath,JSON.stringify([...catalog,...records],null,2)+'\n');
console.log(JSON.stringify({batch:BATCH,records:records.length,catalog:catalog.length+records.length,withAcceptance:!!acceptance}));

if(acceptance){
 const sha=b=>createHash('sha256').update(b).digest('hex');
 const file=p=>fs.readFileSync(join(A,p));
 const passed=records;
 const ledgerPath=join(A,'COLLECTION-LEDGER.json'),ledger=read(ledgerPath);
 const keep=(ledger.aestheticFormalAcceptance?.records||[]).map(r=>({batch:'aesthetic-x-20261216',...r})).filter(r=>r.batch!==BATCH);
 ledger.aestheticFormalAcceptance={
  definition:'正式口径（新）：自 2026-12-16 起按「美观特别」新门槛（tools/x-picks/COLLECTING.md、tools/curation/rules.json）逐项打分达标，并通过可复现自动检查（源码构建、预览挂载、交互脚本可运行、许可完整、本机路径 0）的条目。旧口径的 40 条限定可计记录已于 2026-12-16 21:16 按阿黄决定删除（reports/curation-20261216/DELETED-formal.md），不并入本口径。',
  since:'2026-12-16',standard:acceptance.standard,independentHumanReview:'not_run',
  independentHumanReviewNote:'独立人工验收尚未进行：本口径只表示自动检查通过，不是人工视觉/交互验收。',
  report:BATCHES['aesthetic-x-20261216'].report+'/ACCEPTANCE.md',generatedBy:'AESTHETIC_BATCH=<batch> node tools/aesthetic-picks/assemble.mjs <report>/ACCEPTANCE.json（每批各跑一次，记录按批次累加）',
  records:[...keep,...passed.map(r=>({batch:BATCH,id:r.id,source:r.source,sourceCommit:r.revision,licenseStatus:r.licenseStatus,score:r.aestheticReview.score,threshold:r.aestheticReview.threshold,
   evidence:{archive:r.archive,archiveSha256:sha(file(r.archive)),thumbnail:r.thumbnail,thumbnailSha256:sha(file(r.thumbnail)),preview:r.preview,previewSha256:sha(file(r.preview)),runtimeJs:dirname(r.preview)+'/runtime.js',runtimeJsSha256:sha(file(dirname(r.preview)+'/runtime.js'))}}))]};
 const all=ledger.aestheticFormalAcceptance.records;
 ledger.aestheticFormalAcceptance.batches=Object.entries(BATCHES).map(([b,c])=>({batch:b,report:c.report+'/ACCEPTANCE.md',accepted:all.filter(r=>r.batch===b).length})).filter(b=>b.accepted>0);
 ledger.accounts.aestheticFormalAccepted=all.length;
 fs.writeFileSync(ledgerPath,JSON.stringify(ledger,null,2)+'\n');
 const by=(k)=>Object.entries(passed.reduce((a,r)=>(a[r[k]]=(a[r[k]]||0)+1,a),{})).map(([n,c])=>n+' '+c).join('、');
 const skipped=(fs.existsSync(join(DIR,'skipped.json'))?read(join(DIR,'skipped.json')):{isolated:[]});
 const isolatedRows=[...acceptance.isolated,...skipped.isolated];
 const Q=String.fromCharCode(96);
 const md=['# 美观特别新门槛：X 推荐批次正式验收（'+CFG.label+'，'+Q+BATCH+Q+'）','',
  '> 由 '+Q+'node tools/aesthetic-picks/accept.mjs'+Q+' 生成 ACCEPTANCE.json，再由 '+Q+'node tools/aesthetic-picks/assemble.mjs '+REPORT+'/ACCEPTANCE.json'+Q+' 生成本页；数字均由数据计算。','',
  '**独立人工验收尚未进行。** 以下“通过”只表示本站可复现的自动检查通过。','',
  '- 新增条目：'+acceptance.entries.length+'；通过正式验收：'+passed.length+'（来源：'+by('source')+'；许可状态：'+by('licenseStatus')+'）。',
  '- 隔离/未收：'+isolatedRows.length+'。',...(acceptance.diversity?['- 来源多样性（由逐项数据计算）：共 '+acceptance.diversity.total+' 条，单一来源/作者上限 floor('+acceptance.diversity.maxShare+'×'+acceptance.diversity.total+')='+acceptance.diversity.cap+'；最大来源 '+acceptance.diversity.maxSource+' 条（'+(acceptance.diversity.maxSourceShare*100).toFixed(1)+'%），最大作者 '+acceptance.diversity.maxAuthor+' 条（'+(acceptance.diversity.maxAuthorShare*100).toFixed(1)+'%）；'+(acceptance.diversity.ok?'通过':'未通过')+'。']:[]),'',
  '## 检查项','',...Object.entries(acceptance.checksDoc).map(([k,v])=>'- '+Q+k+Q+'：'+v),'',
  '## 逐项结果','','| ID | 来源 | 许可 | 分数/门槛 | score | sourceBuild | previewMount | interactionScript | license | localPaths | 交互像素差 | X 原帖 |','|---|---|---|---|---|---|---|---|---|---|---|---|',
  ...acceptance.entries.map(a=>{const e=entries.find(x=>x.id===a.id);const c=e.citations.map(cite)[0];return '| '+Q+a.id+Q+' | '+a.source+' | '+a.license+'（'+a.licenseStatus+'） | '+a.score.score+'/'+a.score.threshold+' | '+['score','sourceBuild','previewMount','interactionScript','license','localPaths'].map(k=>a.checks[k]?'✓':'✗').join(' | ')+' | '+a.interactionPixelDiff+' | ['+c.handle+']('+c.postUrl+') |'}),'',
  '## 隔离与未收','',...(isolatedRows.length?isolatedRows.map(i=>'- '+Q+i.id+Q+'：'+i.reason):['- 无']),'',
  '## 引用原话','',...[...new Map(entries.flatMap(e=>e.citations.map(cite)).map(c=>[c.postUrl+c.quote,c])).values()].map(c=>'- '+c.handle+'（'+c.postedAt+'）：「'+c.quote+'」 '+c.postUrl),''].join('\n');
 fs.writeFileSync(join(root,REPORT,'ACCEPTANCE.md'),md);
 const byAll=(k)=>Object.entries(all.reduce((a,r)=>(a[r[k]]=(a[r[k]]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]).map(([n,c])=>n+' '+c).join('、');
 const block=['<!-- aesthetic-formal:start（由 tools/aesthetic-picks/assemble.mjs 生成）-->','**正式口径（新，自 2026-12-16 起）**：按「美观特别」新门槛验收通过 '+all.length+' 条（'+byAll('source')+'；许可 '+byAll('licenseStatus')+'），分批：'+ledger.aestheticFormalAcceptance.batches.map(b=>Q+b.batch+Q+' '+b.accepted+' 条（'+Q+b.report+Q+'）').join('；')+'。旧口径 40 条已于 2026-12-16 21:16 删除，不并入。**独立人工验收尚未进行**，本口径只表示可复现自动检查通过。','<!-- aesthetic-formal:end -->'].join('\n');
 for(const f of ['apps/atlas-sample/README.md','apps/atlas-sample/COLLECTION-LEDGER.md']){const p=join(root,f);let t=fs.readFileSync(p,'utf8');const re=/<!-- aesthetic-formal:start[\s\S]*?<!-- aesthetic-formal:end -->/;t=re.test(t)?t.replace(re,block):t.replace(/\n*$/,'\n\n'+block+'\n');fs.writeFileSync(p,t)}
 console.log(JSON.stringify({formalAccepted:passed.length,isolated:isolatedRows.length}));
}
