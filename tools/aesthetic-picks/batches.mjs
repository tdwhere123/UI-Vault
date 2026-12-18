// Aesthetic X batches under the 2026-12-16 「美观特别」 standard. Select one with AESTHETIC_BATCH=<batch> (default: the first batch).
export const BATCHES={
 'aesthetic-x-20261216':{dir:'tools/aesthetic-picks',report:'reports/aesthetic-20261216',label:'2026-12-16'},
 'aesthetic-x-20261216b':{dir:'tools/aesthetic-picks/b',report:'reports/aesthetic-20261216b',label:'2026-12-16 第二批',maxShare:0.3},
 'aesthetic-x-20261218':{dir:'tools/aesthetic-picks/c',report:'reports/aesthetic-20261218',label:'2026-12-18 第三批',maxShare:0.3},
};
export function currentBatch(env=process.env){const batch=env.AESTHETIC_BATCH||'aesthetic-x-20261216';const c=BATCHES[batch];if(!c)throw Error('unknown aesthetic batch '+batch);return {batch,...c}}
/** Owner (GitHub user/org) of an upstream blob/tree URL. */
export function upstreamOwner(url){const m=/^https:\/\/github\.com\/([^/]+)\//.exec(url||'');if(!m)throw Error('not a GitHub upstream: '+url);return m[1].toLowerCase()}
/** Per-source and per-author counts computed from the rows themselves; cap = floor(maxShare × total). */
export function diversity(rows,maxShare){
 const count=key=>Object.entries(rows.reduce((a,r)=>(a[key(r)]=(a[key(r)]||0)+1,a),{})).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
 const total=rows.length,cap=Math.floor(maxShare*total),bySource=count(r=>r.source),byAuthor=count(r=>upstreamOwner(r.upstream));
 const maxSource=bySource[0]?.[1]||0,maxAuthor=byAuthor[0]?.[1]||0;
 return {total,maxShare,cap,bySource:Object.fromEntries(bySource),byAuthor:Object.fromEntries(byAuthor),maxSource,maxAuthor,
  maxSourceShare:total?maxSource/total:0,maxAuthorShare:total?maxAuthor/total:0,ok:total>0&&maxSource<=cap&&maxAuthor<=cap};
}
