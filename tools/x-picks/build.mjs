#!/usr/bin/env node
// Build the X-cited picks batch: Oat (MIT) source previews + reference-only entries.
// Usage: node tools/x-picks/build.mjs <path-to-knadh-oat-checkout>
import {readFile,writeFile,mkdir,readdir,rm,copyFile} from 'node:fs/promises';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {licenseStatusOf} from '../../apps/atlas-sample/atlas-model.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const oat=resolve(process.argv[2]||'');
const sources=JSON.parse(await readFile(join(root,'tools/x-picks/sources.json'),'utf8'));
const xposts=JSON.parse(await readFile(join(root,'reports/x-picks-20261216/x-posts.json'),'utf8')).posts;
const pageMeta=JSON.parse(await readFile(join(root,'reports/x-picks-20261216/page-meta.json'),'utf8'));
const postById=new Map(xposts.map(p=>[p.id,p]));
function cite({post,quote}){const p=postById.get(post);if(!p)throw Error('Missing X post '+post);if(!p.text.includes(quote))throw Error('Quote is not verbatim in post '+post+': '+quote);return {platform:'X',postUrl:p.url,handle:p.handle,authorName:p.authorName,postedAt:p.createdAt,quote,quoteField:p.textField}}
const sha=execFileSync('git',['rev-parse','HEAD'],{cwd:oat,encoding:'utf8'}).trim();
const license=await readFile(join(oat,'LICENSE'),'utf8');if(!/^The MIT License/.test(license))throw Error('Oat license changed');
const repo='https://github.com/knadh/oat',blob=p=>repo+'/blob/'+sha+'/'+p;
const out=join(root,'apps/atlas-sample/batches/oat-20261216'),rel='batches/oat-20261216';
await rm(out,{recursive:true,force:true});for(const d of ['','originals','bundles','kitchensink'])await mkdir(join(out,d),{recursive:true});
const makefile=await readFile(join(oat,'Makefile'),'utf8');
const cssFiles=[...makefile.slice(makefile.indexOf('CSS_FILES'),makefile.indexOf('dist:')).matchAll(/src\/css\/[\w-]+\.css/g)].map(m=>m[0]);
const css=(await Promise.all(cssFiles.map(f=>readFile(join(oat,f),'utf8')))).join('\n');
// Same module order as src/js/index.js; esbuild is not installed here, so ES module syntax is stripped into one IIFE.
const jsOrder=['base','tabs','dropdown','upload','tooltip','sidebar','taginput','toast','index'];
let js='';for(const n of jsOrder){let s=await readFile(join(oat,'src/js',n+'.js'),'utf8');s=s.replace(/^import[^\n]*\n/gm,'').replace(/^export (?=class|function|const)/gm,'');js+='// --- src/js/'+n+'.js\n'+s+'\n'}
const guard="document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(a&&!a.getAttribute('href').startsWith('#'))e.preventDefault()});document.addEventListener('submit',e=>{if(e.target.method!=='dialog')e.preventDefault()});\n";
const runtimeJs='(()=>{\n'+js+'\n})();\n'+guard;
await writeFile(join(out,'runtime.css'),css);await writeFile(join(out,'runtime.js'),runtimeJs);await writeFile(join(out,'LICENSE.txt'),license);
const placeholder="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Crect width='32' height='32' rx='6' fill='%23a8a29e'/%3E%3C/svg%3E";
const meta={accordion:['折叠问答','导航与组织'],alert:['提示横幅','数据与状态'],avatar:['头像与头像组','展示与媒体'],badge:['徽标标签','数据与状态'],breadcrumb:['面包屑路径','导航与组织'],button:['按钮变体、尺寸与按钮组','输入与选择'],card:['信息卡片','展示与媒体'],dialog:['原生模态对话框','输入与选择'],dropdown:['下拉菜单与弹层','输入与选择'],form:['表单控件全集','输入与选择'],meter:['度量条','数据与状态'],pagination:['分页器','导航与组织'],progress:['进度条','数据与状态'],sidebar:['可折叠侧边栏布局','导航与组织'],skeleton:['骨架屏占位','数据与状态'],spinner:['加载指示器','数据与状态'],switch:['开关','输入与选择'],table:['数据表格','数据与状态'],tabs:['标签页切换','导航与组织'],taginput:['标签输入','输入与选择'],toast:['通知 Toast','数据与状态'],tooltip:['悬停提示','展示与媒体'],typography:['排版基线','展示与媒体'],upload:['文件上传区','输入与选择']};
const oatCite=[cite(sources.oat)];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function page(title,body,prefix=''){return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(title)+'</title>\n<link rel="stylesheet" href="runtime.css">\n</head>\n<body>\n'+body+'\n<script src="runtime.js"><\/script>\n</body>\n</html>\n'}
function zip(target,files){execFileSync('python3',['-c',"import sys,json,zipfile\nfiles=json.loads(sys.stdin.read())\nwith zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_DEFLATED) as z:\n  for name,path in files:\n    info=zipfile.ZipInfo(name,(2026,12,16,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o644<<16\n    z.writestr(info,open(path,'rb').read())",target],{input:JSON.stringify(files)})}
const entries=[];
for(const file of (await readdir(join(oat,'docs/content/components'))).sort()){
 const name=file.replace(/\.md$/,'');if(!meta[name])continue;
 const md=await readFile(join(oat,'docs/content/components',file),'utf8');
 const demos=[];let heading=md.match(/^title = "([^"]+)"/m)?.[1]||name;
 for(const block of md.split(/\n(?=#{2,4} )/)){const h=block.match(/^#{2,4} (.+)/)?.[1];if(h)heading=h;for(const m of block.matchAll(/\{% <demo> %\}\s*\x60\x60\x60html\n([\s\S]*?)\x60\x60\x60\s*\{% <\/demo> %\}/g))demos.push({heading,html:m[1]})}
 if(!demos.length)continue;
 const external=demos.some(d=>/src="https?:/.test(d.html));
 const staticRefs=[...new Set(demos.flatMap(d=>[...d.html.matchAll(/src="\/([\w-]+\.svg)"/g)].map(m=>m[1])))];
 const inlineStatic={};for(const f of staticRefs)inlineStatic[f]='data:image/svg+xml;base64,'+(await readFile(join(oat,'docs/static',f))).toString('base64');
 const original=demos.map(d=>'<!-- '+d.heading+' -->\n'+d.html).join('\n');
 const body='<main style="max-width:880px;margin:0 auto;padding:24px;display:grid;gap:28px">\n'+demos.map(d=>'<section>\n<h6 style="margin:0 0 12px;opacity:.6">'+esc(d.heading)+'</h6>\n'+d.html.replace(/src="https?:[^"]*"/g,'src="'+placeholder+'"').replace(/src="\/([\w-]+\.svg)"/g,(m,f)=>'src="'+inlineStatic[f]+'"')+'</section>').join('\n')+'\n</main>';
 await writeFile(join(out,'originals',name+'.html'),original);await copyFile(join(oat,'docs/content/components',file),join(out,'originals',name+'.md'));await writeFile(join(out,name+'.html'),page('Oat · '+meta[name][0],body));
 const source='Source: '+blob('docs/content/components/'+file)+'\nRepository: '+repo+' @ '+sha+'\nLicense: MIT (LICENSE.txt)\nruntime.css = src/css/* concatenated in Makefile CSS_FILES order (not minified).\nruntime.js = src/js/* concatenated in src/js/index.js order as one IIFE (ES import/export lines removed; upstream uses esbuild) + a local guard that blocks outbound links and non-dialog form submits.\n'+(external?'External demo images were replaced with a local grey placeholder.\n':'')+(staticRefs.length?'Site-root images ('+staticRefs.join(', ')+') from docs/static at the same revision are inlined as data URIs.\n':'');
 await writeFile(join(out,'bundles',name+'.SOURCE.txt'),source);
 zip(join(out,'bundles',name+'.zip'),[['original.md',join(out,'originals',name+'.md')],['original.html',join(out,'originals',name+'.html')],['preview.html',join(out,name+'.html')],['runtime.css',join(out,'runtime.css')],['runtime.js',join(out,'runtime.js')],['LICENSE.txt',join(out,'LICENSE.txt')],['SOURCE.txt',join(out,'bundles',name+'.SOURCE.txt')]]);
 entries.push({id:'oat:'+name,title:'Oat '+meta[name][0],source:'Oat UI',license:'MIT',entryType:'source',upstream:blob('docs/content/components/'+file),website:'https://oat.ink/components/'+name+'/',revision:sha,category:meta[name][1],format:'组件与效果',kind:'组件',preview:rel+'/'+name+'.html',code:rel+'/originals/'+name+'.html',archive:rel+'/bundles/'+name+'.zip',description:'Oat 官方文档 '+demos.length+' 段示例原样标记，零依赖语义化 HTML/CSS（'+demos.map(d=>d.heading).join('、')+'）。',behavior:'按上游 Oat 样式与脚本运行官方示例；外链与普通表单提交在本地拦截。',gaps:['尚未做真实浏览器视觉与交互验收；不计入正式合格数。','runtime.js 为按 index.js 顺序手工拼接的 IIFE，未用上游 esbuild 产物。'].concat(external?['外链示例图已换为本地灰色占位，不是原图。']:[]).concat(staticRefs.length?['官网根路径图片（'+staticRefs.join('、')+'）取同修订 docs/static 原件内联为 data URI。']:[]),citations:oatCite});
}
// Kitchensink dashboard page.
const tpl=await readFile(join(oat,'docs/templates/demo.html'),'utf8');
const content=tpl.slice(tpl.indexOf('{% block content %}')+19,tpl.lastIndexOf('{% endblock %}'));
const inline=[...content.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
let demoCss='';try{demoCss=await readFile(join(oat,'docs/static/demo.css'),'utf8')}catch{}
const ksBody=content.replace(/<link href="\/demo.css" rel="stylesheet" \/>\n?/,'').replace(/<script>[\s\S]*?<\/script>/g,'');
if(/\{\{|\{%/.test(ksBody))throw Error('Unrendered template syntax in kitchensink');
await writeFile(join(out,'kitchensink','runtime.css'),css+'\n'+demoCss);await writeFile(join(out,'kitchensink','runtime.js'),runtimeJs+'\n'+inline);
await writeFile(join(out,'kitchensink','index.html'),page('Oat kitchensink dashboard demo',ksBody));await writeFile(join(out,'kitchensink','original.html'),tpl);
await writeFile(join(out,'kitchensink','SOURCE.txt'),'Source: '+blob('docs/templates/demo.html')+(demoCss?' + '+blob('docs/static/demo.css'):' (docs/static/demo.css not present at this revision)')+'\nLicense: MIT\nThe Tera wrapper (extends/block) was removed; the inline script moved into runtime.js.\n');
zip(join(out,'kitchensink','bundle.zip'),[['original.html',join(out,'kitchensink','original.html')],['preview.html',join(out,'kitchensink','index.html')],['runtime.css',join(out,'kitchensink','runtime.css')],['runtime.js',join(out,'kitchensink','runtime.js')],['LICENSE.txt',join(out,'LICENSE.txt')],['SOURCE.txt',join(out,'kitchensink','SOURCE.txt')]]);
entries.push({id:'oat:kitchensink-dashboard',title:'Oat 组件全家桶仪表盘页',source:'Oat UI',license:'MIT',entryType:'source',upstream:blob('docs/templates/demo.html'),website:'https://oat.ink/demo/',revision:sha,category:'数据与状态',format:'完整页面',kind:'完整页面',preview:rel+'/kitchensink/index.html',code:rel+'/kitchensink/original.html',archive:rel+'/kitchensink/bundle.zip',description:'Oat 官方 kitchensink 仪表盘演示整页：侧栏、统计卡、表格、表单、对话框等组合。'+(demoCss?'':'（该修订无 demo.css，页面局部样式可能缺失）'),behavior:'运行官方演示页标记与内联脚本；无真实后台。',gaps:['尚未做真实浏览器视觉与交互验收；不计入正式合格数。','模板外壳 base.html 未带入，仅取 content 块。'].concat(demoCss?[]:['上游 docs/static/demo.css 在该修订缺失，局部样式可能与官网不同。']),citations:oatCite});
for(const r of sources.references){const m=pageMeta[r.website]||pageMeta[r.website.replace(/\/$/,'')]||null;entries.push({id:r.id,title:r.title,source:r.source,license:r.license,entryType:'reference',upstream:'',website:r.website,revision:'参考条目：未保存源码',category:r.category,format:'参考',kind:r.kind,description:r.designNotes[0],designNotes:r.designNotes,pageMeta:m&&{status:m.status,title:m.title,description:m.description,fetchedAt:m.fetchedAt},screenshot:{status:'pending',note:'公开页面截图待安排；未伪造图片。'},gaps:['参考条目：只记录公开页面信息与设计要点，标“推测”者未经视觉核实；不保存代码，不计入合格数。'],citations:r.citations.map(cite)})}
const react=JSON.parse(await readFile(join(root,'tools/x-picks/react-entries.json'),'utf8'));
for(const e of react.entries)entries.push({...e,citations:e.citations.map(cite)});
// 2026-12-16 curation: entries listed in the deletion report stay deleted on rebuild (their generated batch files must not be re-added).
const curationDeleted=new Set(JSON.parse(await readFile(join(root,'reports/curation-20261216/DELETED.json'),'utf8')).entries.map(e=>e.id));
for(let i=entries.length-1;i>=0;i--)if(curationDeleted.has(entries[i].id))entries.splice(i,1);
for(const e of entries){e.licenseStatus=e.licenseStatus||licenseStatusOf(e)}
const sourceCitations=Object.fromEntries(Object.entries(sources.sourceCitations).map(([k,v])=>[k,v.map(cite)]));
const isolated=[...sources.isolated,...react.isolated].map(x=>({...x,citation:{platform:'X',postUrl:postById.get(x.post).url,handle:postById.get(x.post).handle}}));
const data={batch:sources.batch,oatRevision:sha,entries,sourceCitations,isolated};
await writeFile(join(root,'apps/atlas-sample/x-picks.json'),JSON.stringify(data,null,1)+'\n');
const src=entries.filter(e=>e.entryType==='source'),ref=entries.filter(e=>e.entryType==='reference');
const line=e=>'| '+e.id+' | '+e.entryType+' | '+e.title+' | '+e.license+' | '+e.licenseStatus+' | '+e.citations.map(c=>'['+c.handle+']('+c.postUrl+')：“'+c.quote.replace(/\|/g,'\\|')+'”').join('<br>')+' |';
await writeFile(join(root,'reports/x-picks-20261216/ITEMS.md'),'# X 引用批 x-picks-20261216 逐项清单\n\n本文件由 tools/x-picks/build.mjs 从 apps/atlas-sample/x-picks.json 同源数据生成。\n\n- 新条目：'+entries.length+'（源码+站内预览 '+src.length+'，参考条目 '+ref.length+'）\n- 现有来源追加 X 引用：'+Object.keys(sourceCitations).length+' 个来源\n- 隔离：'+isolated.length+'\n- 均未做真实浏览器视觉/交互验收，不计入正式合格数（40/500 不变）。\n\n- 许可状态（逐项数据生成）：'+['明确开源','受限','不明'].map(k=>k+' '+entries.filter(e=>e.licenseStatus===k).length).join('，')+'\n\n| id | 类型 | 标题 | 许可 | 许可状态 | X 引用（原帖 / 作者 / 推荐原话） |\n|---|---|---|---|---|---|\n'+entries.map(line).join('\n')+'\n\n## 现有来源追加引用\n\n'+Object.entries(sourceCitations).map(([k,v])=>'- '+k+'：'+v.map(c=>'['+c.handle+']('+c.postUrl+')“'+c.quote+'”').join('；')).join('\n')+'\n\n## 隔离\n\n'+isolated.map(x=>'- '+x.name+'（'+x.license+'）：'+x.reason+' 引用帖 '+x.citation.postUrl).join('\n')+'\n');
console.log(JSON.stringify({status:Object.fromEntries(['明确开源','受限','不明'].map(k=>[k,entries.filter(e=>e.licenseStatus===k).length])),sha,entries:entries.length,source:src.length,reference:ref.length,sourceCitations:Object.keys(sourceCitations).length,isolated:isolated.length}));
