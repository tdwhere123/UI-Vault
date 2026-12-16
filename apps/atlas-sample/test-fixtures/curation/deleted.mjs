// Entries removed by the 2026-12-16 "美观特别" curation (reports/curation-20261216/DELETED.json).
// Tests whose frozen fixtures predate that deletion filter against this list instead of being dropped.
import {readFileSync} from 'node:fs';
const report=JSON.parse(readFileSync(new URL('../../../../reports/curation-20261216/DELETED.json',import.meta.url),'utf8'));
export const curationBaselineSha=report.baselineSha;
export const deletedIds=new Set(report.entries.map(e=>e.id));
export const isKept=id=>!deletedIds.has(id);
export const deletedEntries=report.entries;
// Count of deleted entries whose baseline source lived under the given atlas-relative directory.
export const deletedUnder=dir=>report.entries.filter(e=>(e.sourceAtBaseline||'').includes('/apps/atlas-sample/'+dir.replace(/\/?$/,'/'))).length;
const removedPaths=report.removedPaths.map(p=>p.replace(/^apps\/atlas-sample\//,''));
// True when an atlas-relative path (or a file under it) was git rm'd by the curation deletion.
export const isRemovedPath=rel=>removedPaths.some(p=>rel===p||rel.startsWith(p+'/'));
