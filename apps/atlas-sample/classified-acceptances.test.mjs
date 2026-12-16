import test from 'node:test';
import {deletedIds, isKept, deletedUnder} from './test-fixtures/curation/deleted.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {adaptCandidate} from './candidate-adapter.mjs';
import {runtimeFor,composePreview} from './preview-runtime.mjs';
import {filterItems,detailHash,resolveRoute} from './atlas-model.mjs';
import {applyCuration} from './curation-policy.mjs';
import curationRules from './curation-rules.mjs';

const ROOT=new URL('./',import.meta.url);
const read=name=>JSON.parse(readFileSync(new URL(name,ROOT),'utf8'));
const text=name=>readFileSync(new URL(name,ROOT),'utf8');
const sha=value=>createHash('sha256').update(value).digest('hex');
const input=read('test-fixtures/curation/qualified-inventory-scopes.json');
const fromBase=name=>JSON.parse(execFileSync('git',['show',`${input.base}:apps/atlas-sample/${name}`],{cwd:new URL('../../',ROOT),maxBuffer:32*1024*1024}));
const items=read('items.json'),catalog=read('catalog.json'),candidates=read('candidate-catalog.json');
const originalItems=fromBase('items.json').filter(x=>isKept(x.id)),originalCandidates=fromBase('candidate-catalog.json');
const qualifiedIds=input.qualified.map(x=>x.id).filter(isKept); // the 35 qualified inventory entries were deleted on 2026-12-16 (DELETED-formal)

test('only named qualified inventory entries are appended and the earlier inventory is untouched',()=>{
 assert.equal(input.qualified.length,35);
 assert.equal(input.notQualified.length,20);
 assert.deepEqual(items.slice(0,originalItems.length),originalItems);
 assert.deepEqual(items.slice(originalItems.length).map(x=>x.id),qualifiedIds);
 assert.deepEqual(catalog.map(x=>x.id),items.map(x=>x.id));
 for(const {id} of input.notQualified)assert(!items.some(x=>x.id===id),id);
 const oldAccepted=fromBase('COLLECTION-LEDGER.json').verifiedNewIndependentRecords;
 for(const {id} of oldAccepted)assert(!items.some(x=>x.id===id),id);
});

