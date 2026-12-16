// Load every entry the gallery shows (same merge as apps/atlas-sample/app.js) for quality scoring.
import fs from 'node:fs';
import {localizeItem} from '../../apps/atlas-sample/display-names.mjs';
import {adaptCandidate} from '../../apps/atlas-sample/candidate-adapter.mjs';
import {applyCuration} from '../../apps/atlas-sample/curation-policy.mjs';
import curationRules from '../../apps/atlas-sample/curation-rules.mjs';
import {loadPicks,attachSourceCitations} from '../../apps/atlas-sample/x-picks.mjs';
const A=new URL('../../apps/atlas-sample/',import.meta.url);
const json=f=>JSON.parse(fs.readFileSync(new URL(f,A),'utf8'));
export function loadAll(){
 const items=json('items.json').map(localizeItem);
 const collected=json('candidate-catalog.json').filter(x=>x.preview).map(adaptCandidate).map(localizeItem);
 const all=[...items];const origin=new Map(items.map(x=>[x.id,'items']));
 for(const x of collected)if(!origin.has(x.id)){all.push(x);origin.set(x.id,'candidate')}
 const picks=loadPicks(json('x-picks.json'));
 for(const x of picks.entries.map(localizeItem))if(!origin.has(x.id)){all.push(x);origin.set(x.id,'x-picks')}
 return {all:attachSourceCitations(applyCuration(all,curationRules),picks.sourceCitations),origin};
}
