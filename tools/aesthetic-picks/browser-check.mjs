#!/usr/bin/env node
// Reproducible headless check for the aesthetic batch (no TCP: Chrome DevTools over --remote-debugging-pipe, file:// only).
// Usage: node tools/aesthetic-picks/browser-check.mjs <entries.json> <out-dir> [only-id,...]
// Errors = uncaught exceptions, console.error and Log errors (CSP refusals, failed loads), including child frames (srcdoc preview iframe).
// Per entry: (1) open the preview page itself at poster size, screenshot, run a scripted pointer path + click, screenshot again;
// (2) open the gallery detail route and read the site's own preview state. Writes <out-dir>/results.json and PNG screenshots.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const [entriesFile,outDir]=process.argv.slice(2,4).map(p=>resolve(p));const only=process.argv[4]?new Set(process.argv[4].split(',')):null;
const entries=JSON.parse(fs.readFileSync(entriesFile,'utf8')).entries.filter(x=>!only||only.has(x.id));
fs.mkdirSync(outDir,{recursive:true});
const profile=join(outDir,'profile');fs.rmSync(profile,{recursive:true,force:true});
const chrome=spawn('google-chrome',['--headless=new','--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-extensions','--user-data-dir='+profile,'--remote-debugging-pipe','--allow-file-access-from-files','about:blank'],{stdio:['ignore','ignore','ignore','pipe','pipe']});
const wr=chrome.stdio[3],rd=chrome.stdio[4];let buf=Buffer.alloc(0);const pending=new Map();let id=0;let events=[];const parentOf=new Map();
rd.on('data',d=>{buf=Buffer.concat([buf,d]);let i;while((i=buf.indexOf(0))>=0){const m=JSON.parse(buf.subarray(0,i).toString());buf=buf.subarray(i+1);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}else{events.push(m);if(m.method==='Target.attachedToTarget'&&m.sessionId){const c=m.params.sessionId;parentOf.set(c,m.sessionId);for(const meth of ['Runtime.enable','Log.enable'])wr.write(JSON.stringify({id:++id,method:meth,params:{},sessionId:c})+'\0');wr.write(JSON.stringify({id:++id,method:'Runtime.runIfWaitingForDebugger',params:{},sessionId:c})+'\0')}}}});
const send=(method,params={},sessionId)=>new Promise(res=>{const n=++id;pending.set(n,res);wr.write(JSON.stringify({id:n,method,params,...(sessionId?{sessionId}:{})})+'\0')});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const errorsOf=s=>events.filter(e=>(e.sessionId===s||parentOf.get(e.sessionId)===s)&&(e.method==='Runtime.exceptionThrown'||(e.method==='Runtime.consoleAPICalled'&&e.params.type==='error')||(e.method==='Log.entryAdded'&&e.params.entry.level==='error'))).map(e=>e.method==='Log.entryAdded'?('['+e.params.entry.source+'] '+e.params.entry.text+(e.params.entry.url?' '+e.params.entry.url.split('/').slice(-2).join('/'):'')).slice(0,240):e.method==='Runtime.exceptionThrown'?(e.params.exceptionDetails.exception?.description||e.params.exceptionDetails.text||'').slice(0,200):(e.params.args||[]).map(a=>a.value??a.description??'').join(' ').slice(0,200));
async function page(w,h){const t=await send('Target.createTarget',{url:'about:blank'});const a=await send('Target.attachToTarget',{targetId:t.result.targetId,flatten:true});const s=a.result.sessionId;await send('Page.enable',{},s);await send('Runtime.enable',{},s);await send('Log.enable',{},s);await send('Target.setAutoAttach',{autoAttach:true,waitForDebuggerOnStart:false,flatten:true},s);await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:false},s);return {s,targetId:t.result.targetId}}
const ev=async(s,e)=>(await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true},s)).result?.result?.value;
const shot=async(s,file)=>{const p=await send('Page.captureScreenshot',{format:'png'},s);fs.writeFileSync(file,Buffer.from(p.result.data,'base64'))};
const results=[];
try{
 for(const x of entries){
  const slug=x.id.replace(':','-'),r={id:x.id};
  {const {s,targetId}=await page(680,440);
   await send('Page.navigate',{url:pathToFileURL(join(root,'apps/atlas-sample',x.preview)).href},s);await sleep(3500);
   await shot(s,join(outDir,slug+'-a.png'));
   r.dom=await ev(s,"JSON.stringify({canvases:document.querySelectorAll('canvas').length,svgs:document.querySelectorAll('svg').length,elements:document.body.querySelectorAll('*').length,text:(document.body.innerText||'').trim().slice(0,80)})");
   r.errorsLoad=errorsOf(s);
   const pts=[[120,120],[220,180],[340,220],[460,260],[560,300],[340,220]];
   for(const [px,py] of pts){await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:px,y:py},s);await sleep(80)}
   await send('Input.dispatchMouseEvent',{type:'mousePressed',x:340,y:220,button:'left',clickCount:1},s);
   for(const [px,py] of [[360,230],[400,240],[440,250]]){await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:px,y:py,buttons:1},s);await sleep(60)}
   await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:440,y:250,button:'left',clickCount:1},s);
   const btn=await ev(s,"(()=>{const b=[...document.querySelectorAll('button, [role=button], nav a, nav li, li a, a[href]')].find(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0});if(!b)return null;const q=b.getBoundingClientRect();return JSON.stringify({x:q.left+q.width/2,y:q.top+q.height/2,text:(b.textContent||b.getAttribute('aria-label')||b.tagName).trim().slice(0,40)})})()");
   if(btn){const b=JSON.parse(btn);if(b.x>0&&b.y>0&&b.x<680&&b.y<440){await send('Input.dispatchMouseEvent',{type:'mousePressed',x:b.x,y:b.y,button:'left',clickCount:1},s);await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:b.x,y:b.y,button:'left',clickCount:1},s);r.clickedButton=b.text}}
   await sleep(1200);await shot(s,join(outDir,slug+'-b.png'));
   r.errorsInteraction=errorsOf(s).slice(r.errorsLoad.length);
   await send('Target.closeTarget',{targetId},undefined)}
  {const {s,targetId}=await page(1440,1000);
   await send('Page.navigate',{url:pathToFileURL(join(root,'apps/atlas-sample/index.html')).href+'#/item/'+encodeURIComponent(x.id)},s);await sleep(7000);
   r.site=JSON.parse(await ev(s,"JSON.stringify((()=>{const l=document.getElementById('detail-loading');const f=document.getElementById('demo');return {detailVisible:!document.getElementById('detail').hidden,title:(document.querySelector('#detail h1, #detail h2')||{}).textContent||'',state:l?.dataset.state||null,stateText:l?.textContent||'',stateHidden:!!l?.hidden,sandbox:f?.getAttribute('sandbox'),srcdocBytes:(f?.getAttribute('srcdoc')||'').length,citations:document.querySelectorAll('#citations figure').length}})())")||'null');
   r.siteErrors=errorsOf(s);
   await shot(s,join(outDir,slug+'-site.png'));
   await send('Target.closeTarget',{targetId},undefined)}
  results.push(r);process.stdout.write(x.id+' ok\n');
 }
}finally{chrome.kill('SIGKILL')}
fs.writeFileSync(join(outDir,'results.json'),JSON.stringify(results,null,1)+'\n');
