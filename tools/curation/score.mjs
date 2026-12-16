// Reproducible quality score for every gallery entry. Usage: node tools/curation/score.mjs [--json out.json]
import fs from 'node:fs';
import {loadAll} from './load.mjs';
import {entryTypeOf} from '../../apps/atlas-sample/atlas-model.mjs';
export const rules=JSON.parse(fs.readFileSync(new URL('./rules.json',import.meta.url),'utf8'));
const protectedIds=new Set(JSON.parse(fs.readFileSync(new URL('../../'+rules.protectedLedger.file,import.meta.url),'utf8')).verifiedNewIndependentRecords.map(r=>r.id));
const lower=s=>String(s||'').toLowerCase();
export function scoreEntry(x,sourceCount){
 const parts=[];let score=0;const add=(n,why)=>{if(n){score+=n;parts.push((n>0?'+':'')+n+' '+why)}};
 const t=rules.sourceTier;
 if(t.showcase.sources.includes(x.source))add(t.showcase.score,'展示型来源 '+x.source);
 else if(t.template.sources.includes(x.source))add(t.template.score,'组件库/模板来源 '+x.source);
 else if((sourceCount.get(x.source)||0)<=rules.singletonSourceBonus.maxEntries&&x.category!=='图标系列'&&entryTypeOf(x)!=='reference')add(rules.singletonSourceBonus.score,'独立项目展示件');
 if(x.category==='图标系列'||x.format==='图标系列')add(rules.iconSeries.score,'静态图标集');
 if(entryTypeOf(x)==='reference'&&!x.preview&&!x.thumbnail)add(rules.referenceWithoutPreview.score,'参考条目无预览');
 add(rules.categoryBonus[x.category]||0,'类别 '+x.category);
 const tags=[...(x.styleTags||[])];
 if(tags.some(g=>rules.styleTagBonus.tags.includes(g)))add(rules.styleTagBonus.score,'风格标签 '+tags.filter(g=>rules.styleTagBonus.tags.includes(g)).join('/'));
 if(tags.some(g=>rules.styleTagPenalty.tags.includes(g)))add(rules.styleTagPenalty.score,'克制产品风格');
 const text=lower([x.title,x.originalTitle,x.description,x.keywords,x.behavior,x.kind,(x.interactionTags||[]).join(' ')].join(' '));
 const mh=rules.motionWords.words.filter(w=>text.includes(lower(w)));add(Math.min(rules.motionWords.max,mh.length*rules.motionWords.perHit),'动效/质感词 '+mh.slice(0,4).join(','));
 const bh=rules.basicWords.words.filter(w=>text.includes(lower(w)));add(Math.max(rules.basicWords.max,bh.length*rules.basicWords.perHit),'基础组件词 '+bh.slice(0,4).join(','));
 const o=rules.overrides[x.id];
 const ordinary=!(o?o.keep:score>=rules.threshold);
 const hold=ordinary&&protectedIds.has(x.id);
 return {id:x.id,title:x.title,source:x.source,category:x.category,score,keep:!ordinary||hold,hold,reasons:parts,override:o?.reason};
}
export function scoreAll(){
 const {all,origin}=loadAll();const sourceCount=new Map();for(const x of all)sourceCount.set(x.source,(sourceCount.get(x.source)||0)+1);
 return {rows:all.map(x=>({...scoreEntry(x,sourceCount),origin:origin.get(x.id)})),all};
}
if(import.meta.url==='file://'+process.argv[1]){
 const {rows}=scoreAll();const i=process.argv.indexOf('--json');if(i>0)fs.writeFileSync(process.argv[i+1],JSON.stringify(rows,null,1)+'\n');
 console.log('total',rows.length,'keep',rows.filter(r=>r.keep).length,'drop',rows.filter(r=>!r.keep).length,'hold',rows.filter(r=>r.hold).length);
}
