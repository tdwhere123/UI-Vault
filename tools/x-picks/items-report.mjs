// Regenerates reports/x-picks-20261216/ITEMS.md from apps/atlas-sample/x-picks.json alone (same format as build.mjs),
// so the report follows the committed data after the 2026-12-16 curation deletion without re-fetching upstream sources.
import {readFile,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=join(dirname(fileURLToPath(import.meta.url)),'../..');
const data=JSON.parse(await readFile(join(root,'apps/atlas-sample/x-picks.json'),'utf8'));
const {entries,sourceCitations,isolated}=data;
const src=entries.filter(e=>e.entryType==='source'),ref=entries.filter(e=>e.entryType==='reference');
const line=e=>'| '+e.id+' | '+e.entryType+' | '+e.title+' | '+e.license+' | '+e.licenseStatus+' | '+e.citations.map(c=>'['+c.handle+']('+c.postUrl+')：“'+c.quote.replace(/\|/g,'\\|')+'”').join('<br>')+' |';
await writeFile(join(root,'reports/x-picks-20261216/ITEMS.md'),'# X 引用批 x-picks-20261216 逐项清单\n\n本文件由 tools/x-picks/items-report.mjs 从 apps/atlas-sample/x-picks.json 逐项数据生成（2026-12-16 精选删除后；删除清单见 reports/curation-20261216/DELETED.md）。\n\n- 现存条目：'+entries.length+'（源码+站内预览 '+src.length+'，参考条目 '+ref.length+'）\n- 现有来源追加 X 引用：'+Object.keys(sourceCitations).length+' 个来源\n- 隔离：'+isolated.length+'\n- 均未做真实浏览器视觉/交互验收，不计入正式合格数（40/500 不变）。\n\n- 许可状态（逐项数据生成）：'+['明确开源','受限','不明'].map(k=>k+' '+entries.filter(e=>e.licenseStatus===k).length).join('，')+'\n\n| id | 类型 | 标题 | 许可 | 许可状态 | X 引用（原帖 / 作者 / 推荐原话） |\n|---|---|---|---|---|---|\n'+entries.map(line).join('\n')+'\n\n## 现有来源追加引用\n\n'+Object.entries(sourceCitations).map(([k,v])=>'- '+k+'：'+v.map(c=>'['+c.handle+']('+c.postUrl+')“'+c.quote+'”').join('；')).join('\n')+'\n\n## 隔离\n\n'+isolated.map(x=>'- '+x.name+'（'+x.license+'）：'+x.reason+' 引用帖 '+x.citation.postUrl).join('\n')+'\n');
console.log(JSON.stringify({entries:entries.length,source:src.length,reference:ref.length,status:Object.fromEntries(['明确开源','受限','不明'].map(k=>[k,entries.filter(e=>e.licenseStatus===k).length]))}));
