export const isIconSeries=item=>item.kind==='图标系列';
export const isFeaturedItem=item=>Boolean(item.featured)&&item.curation?.state!=='needs-review'&&!isIconSeries(item);
export function getInventoryCounts(items){return items.reduce((counts,item)=>{counts.total++;if(isIconSeries(item))counts.iconSeries++;else if(isFeaturedItem(item))counts.featured++;else counts.basic++;return counts},{total:0,featured:0,basic:0,iconSeries:0})}
// Same-facet multi-select is OR; distinct facets and query are intersected (AND).
const asValues=value=>(Array.isArray(value)?value:[value]).filter(v=>typeof v==='string'&&v.length>0);
export const entryTypeOf=item=>item.entryType==='reference'?'reference':'source';
export const hasCitations=item=>Array.isArray(item.citations)&&item.citations.length>0;
// Whitespace-separated terms must all match (AND), so "dashboard 表格" narrows instead of failing.
export const queryTerms=query=>String(query||'').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
export const LICENSE_STATUSES=['明确开源','受限','不明'];
// Explicit data wins; otherwise infer from the license text. Restricted wording is checked before open-source names.
export function licenseStatusOf(item){if(LICENSE_STATUSES.includes(item.licenseStatus))return item.licenseStatus;const l=String(item.license||'');if(!l.trim())return '不明';if(/commons clause|source-available|pro\b|商业|付费|受限|non-commercial|nc\b|all rights reserved|premium/i.test(l))return '受限';if(/未|待核|unknown|noassertion|不明|未声明/i.test(l))return '不明';if(/\b(?:mit|apache|bsd|isc|mpl|cc0|cc-by|ofl|unlicense|0bsd|zlib|lgpl|gpl|agpl|epl)\b/i.test(l))return '明确开源';return '不明'}
export function searchTextOf(x){const primary=x.primaryCategory||x.category;const tags=[...asValues(x.styleTags),...asValues(x.interactionTags),...asValues(x.purposeTags)];const citationText=hasCitations(x)?x.citations.flatMap(c=>[c.handle,c.authorName,c.quote]):[];return [x.title,x.keywords,primary,x.description,x.curation?.scopeLabel,x.curation?.deliveredScope,x.source,x.format,x.license,licenseStatusOf(x),...asValues(x.designNotes),...citationText,...asValues(x.technology),...tags].filter(Boolean).join(' ').toLocaleLowerCase()}
export function filterItems(items,{query='',category='',kind='',source='',style='',styleTags=[],tag='',format='',entryType='',licenseStatus='',match='all'}={}){
 const terms=queryTerms(query);
 const selectedStyles=[...asValues(style),...asValues(styleTags)];
 const selectedTags=asValues(tag);
 return items.filter(x=>{
  const primary=x.primaryCategory||x.category;
  const styles=asValues(x.styleTags);
  const tags=[...styles,...asValues(x.interactionTags),...asValues(x.purposeTags)];
  const categoryMatch=!category||(category==='待复核'?x.curation?.state==='needs-review':category==='已审页面'?x.curation?.layer==='page':category==='已审组件'?(x.curation?.layer==='component'&&!isIconSeries(x)):category==='交互实验'?x.curation?.layer==='experiment':category==='Agent工作流'?tags.includes('Agent工作流'):category==='精选'?isFeaturedItem(x):category==='基础组件'?(!x.featured&&!isIconSeries(x)&&!x.pending&&(!x.curation||(x.curation.state!=='needs-review'&&x.curation.layer==='component'))):category==='图标系列'?isIconSeries(x):category==='X推荐'?hasCitations(x):primary===category);
  const searchText=terms.length?searchTextOf(x):'';
  return categoryMatch&&(!licenseStatus||licenseStatusOf(x)===licenseStatus)&&(!entryType||entryTypeOf(x)===entryType)&&(!kind||x.kind===kind)&&(!source||x.source===source)&&(!format||x.format===format)&&(!selectedStyles.length||selectedStyles.some(t=>styles.includes(t)))&&(!selectedTags.length||selectedTags.some(t=>tags.includes(t)))&&(match==='any'?!terms.length||terms.some(t=>searchText.includes(t)):terms.every(t=>searchText.includes(t)));
 });
}
export function detailHash(id){return '#/item/'+encodeURIComponent(id)}
export function resolveRoute(hash,items){if(!hash.startsWith('#/item/'))return null;try{return items.find(x=>x.id===decodeURIComponent(hash.slice(7)))??null}catch{return null}}
export function paginateItems(items,page=1,pageSize=12){const size=Math.max(1,Math.floor(pageSize));const pages=Math.max(1,Math.ceil(items.length/size));const current=Math.min(pages,Math.max(1,Math.floor(page)||1));return {items:items.slice((current-1)*size,current*size),page:current,pages,total:items.length,pageSize:size}}

// Jump input is deliberately stricter than pagination's defensive clamping.
export function parsePageJump(value,pages){const text=String(value).trim();if(!/^[0-9]+$/.test(text))return null;const n=Number(text);return Number.isSafeInteger(n)&&n>=1&&n<=pages?n:null}

// Browse state lives in the hash so a filtered view survives reload, sharing and the detail round trip.
const browseKeys=[['c','category'],['q','query'],['s','source'],['f','format'],['t','entryType'],['l','licenseStatus'],['g','tag'],['p','page']];
export function browseHash(state={}){const params=new URLSearchParams();for(const [k,name] of browseKeys){const v=state[name];if(name==='page'?Number(v)>1:typeof v==='string'&&v)params.set(k,String(v))}const text=params.toString();return text?'#/browse?'+text:'#/browse'}
export function parseBrowseHash(hash){if(typeof hash!=='string'||!hash.startsWith('#/browse'))return null;const params=new URLSearchParams(hash.slice(hash.indexOf('?')+1||hash.length));const out={};for(const [k,name] of browseKeys){const v=params.get(k);if(v===null)continue;if(name==='page'){const n=Number(v);if(Number.isSafeInteger(n)&&n>=1)out.page=n}else out[name]=v}return out}
// Historical evidence records keep their original text in data files; the page never prints machine-local paths.
export const publicEvidence=path=>typeof path==='string'&&/^(?:\/|[A-Za-z]:\\)|\/workspace\/|\/home\//.test(path)?'内部证据记录（本地路径不在公开站显示）':path;
/** All terms first; when several terms match nothing together, fall back to items matching any term, most terms first. */
export function searchItems(items,options={}){const all=filterItems(items,options);const terms=queryTerms(options.query);if(all.length||terms.length<2)return {items:all,mode:'all',terms};const scored=filterItems(items,{...options,match:'any'}).map((x,i)=>{const t=searchTextOf(x);return {x,i,n:terms.filter(term=>t.includes(term)).length}});scored.sort((a,b)=>b.n-a.n||a.i-b.i);return {items:scored.map(s=>s.x),mode:scored.length?'partial':'all',terms}}
/** A hash change to a browse URL that differs from the state the page last wrote must be applied and re-rendered. */
export function browseStateToApply(hash,lastWritten){const state=parseBrowseHash(hash);if(!state||hash===lastWritten)return null;return state}
