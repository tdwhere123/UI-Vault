import {adaptCandidate} from './candidate-adapter.mjs';
/** X-cited picks: source entries run like local candidates; reference entries never claim code or previews. */
export function adaptPick(x){
 const citations=Array.isArray(x.citations)?x.citations:[];
 if(x.entryType==='source')return {...adaptCandidate(x),entryType:'source',citations,featured:false};
 return {...x,entryType:'reference',citations,kind:x.kind||'参考',format:'参考',preview:'',code:'',bundle:'',runtime:null,thumbnail:'',pending:true,featured:false,
  keywords:[x.title,x.id,x.source,x.website,...(x.designNotes||[])].join(' '),technology:[],styleTags:[],interactionTags:[],purposeTags:[x.category],
  dependencies:'参考条目：本站未保存源码，也不提供下载包。',behavior:'参考条目：仅记录公开页面信息、设计要点与推荐引用；标“推测”的要点未经视觉核实。',
  adaptation:(x.gaps||[]).join('；'),revision:x.revision||'参考条目：未保存源码'};
}
/** Library-level X citations attach by exact source name; existing item citations are kept. */
export function attachSourceCitations(items,bySource={}){return items.map(x=>{const extra=bySource[x.source];if(!extra?.length)return x;const own=Array.isArray(x.citations)?x.citations:[];const seen=new Set(own.map(c=>c.postUrl+'|'+c.quote));return {...x,citations:[...own,...extra.filter(c=>!seen.has(c.postUrl+'|'+c.quote))]}})}
export function loadPicks(data){const entries=Array.isArray(data?.entries)?data.entries:[];return {entries:entries.map(adaptPick),sourceCitations:data?.sourceCitations&&typeof data.sourceCitations==='object'?data.sourceCitations:{}}}
