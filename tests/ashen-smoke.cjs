// Dependency-free source + VM behavior checks. Not a real browser rendering test.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
process.chdir(path.join(__dirname,'..'));
const root = 'https://example.test/tarot-archive/';
const read = p => fs.readFileSync(p,'utf8');
const html = read('index.html');
const css = read('assets/ashen-crown.css');
const appSource = read('assets/app.js');
const views = ['dashboard','library','readings','analytics','comparison','guide','about'];
const images = [...html.matchAll(/data-img="([^"]+)"/g)].map(m=>'assets/scenes/'+m[1]+'.webp');
assert.equal(images.length,12);assert.equal(new Set(images).size,12);
assert.deepEqual([...html.matchAll(/data-view="([^"]+)"/g)].map(m=>m[1]),views);
assert.deepEqual([...html.matchAll(/data-scene="([^"]+)"/g)].map(m=>m[1]),views);
assert(!/RULU|ASTRAIA|ルル・アストライア/i.test(html));
assert(css.includes('object-fit:contain'));assert(css.includes('queen-arrive-home'));assert(css.includes('queen-action'));
for(const file of images){const b=fs.readFileSync(file);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length>10000);}
assert(appSource.includes('const APP_VERSION="3.6"'));
console.log('PASS: all 7 scenes, 12 distinct local image files, markup/version/animation references');
const installHandlers = {};
let activeCache = new Map(), deleted = [], fail = false, requested = [];
const caches = {
 async open(){return {async addAll(reqs){requested=reqs.map(r=>r.url);if(fail)throw Error('asset failed');for(const r of reqs) activeCache.set(r.url,{cached:r.url})},async match(key){return activeCache.get(typeof key==='string'?key:key.url)}}},
 async keys(){return ['tarot-archive-v18','tarot-ashen-'+root+'-v34-1','tarot-ashen-'+root+'-v35-1']},
 async delete(key){deleted.push(key)}
};
let claimed=false;
const self={registration:{scope:root},clients:{async claim(){claimed=true}},addEventListener(type,fn){installHandlers[type]=fn}};
const ctx=vm.createContext({self,caches,URL,Request,fetch:async r=>({network:r.url})});
vm.runInContext(read('sw.js'),ctx);
async function lifecycle(name){let work; installHandlers[name]({waitUntil:p=>work=p});await work}
function fetchEvent(req){let work;installHandlers.fetch({request:req,respondWith:p=>work=p});return work}
function classList(initial=[]){const s=new Set(initial);return {contains:k=>s.has(k),toggle(k,v){v?s.add(k):s.delete(k)},add(...keys){keys.forEach(k=>s.add(k))},remove(...keys){keys.forEach(k=>s.delete(k))}}}
function element(initial=[]){let attrs={},events={};return {classList:classList(initial),attrs,events,offsetWidth:200,setAttribute(k,v){attrs[k]=v},removeAttribute(k){delete attrs[k]},addEventListener(k,fn){events[k]=fn}}}
async function exitTest(overrides={}){
 const button={disabled:false},app={hidden:false,inert:false},panel={hidden:true},heading={focus(){heading.focused=true}},toasts=[],calls=[];
 const c={exitBusy:false,exitOperations:0,recoveryPendingCode:null,lastSaveFailed:false,pendingSaves:0,vaultEnabled:false,vaultUnlocked:false,saveChain:Promise.resolve(),autoLockTimer:0,
  clearTimeout(){},startVaultAutoLock(){calls.push('restart-lock')},confirm(){return true},toast:m=>toasts.push(m),
  document:{getElementById:id=>({'exit-app-btn':button,'exit-screen':panel,'exit-heading':heading}[id]||null),querySelector:s=>s==='.app'?app:null},
  window:{close(){calls.push('close')}},console:{warn(){}},...overrides};
 c.lockVault=overrides.lockVault|| (async()=>{calls.push('lock');c.vaultUnlocked=false;});
 const source=appSource.slice(appSource.indexOf('async function trackExitOperation('),appSource.indexOf('document.getElementById("exit-app-btn").addEventListener'));
 vm.createContext(c);vm.runInContext(source,c);
 await c.exitArchive();
 return {c,button,app,panel,heading,toasts,calls};
}
(async()=>{
 await lifecycle('install');
 assert.equal(requested.length,14);
 for(const url of requested)assert(fs.existsSync(new URL(url).pathname.replace('/tarot-archive/','')),url);
 for(const [,url] of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))assert(requested.includes(root+url),url);
 assert.equal(claimed,false);
 await lifecycle('activate');assert(claimed);assert(!deleted.includes('tarot-archive-v18'));assert(deleted.includes('tarot-ashen-'+root+'-v34-1'));
 assert.equal((await fetchEvent({method:'GET',url:root,mode:'navigate'})).cached,root+'index.html');
 assert.equal((await fetchEvent({method:'GET',url:root+'assets/scenes-data.js'})).cached,root+'assets/scenes-data.js');
 assert.equal(fetchEvent({method:'POST',url:root}),undefined);
 assert.equal(fetchEvent({method:'GET',url:'https://example.test/other/'}),undefined);
 fail=true;await assert.rejects(lifecycle('install'));assert(deleted.includes('tarot-ashen-'+root+'-v36-1'));
 console.log('PASS: 25 offline resources, cache failure abort, scope isolation, each image and entry cached');
 // Run the actual navigation script with DOM doubles; confirm rapid transitions, paused and hidden state.
 const scenes=views.map(v=>Object.assign(element(v==='dashboard'?['is-active']:[]),{dataset:{scene:v}}));
 const buttons=views.map(v=>Object.assign(element(v==='dashboard'?['active']:[]),{dataset:{view:v},disabled:false}));
 const rail=element();rail.querySelectorAll=()=>scenes;
 const toggle=element();const nav=element();nav.querySelectorAll=()=>buttons;nav.hidden=false;
 const main=element(),motion={matches:false,addEventListener(k,fn){motion[k]=fn}},storage=new Map(),events={};
 let observer,editor=false,timer,timerCounter=0;
 const doc={hidden:false,querySelector:s=>s==='.queen-rail'?rail:nav,getElementById:id=>id==='queen-motion-toggle'?toggle:id==='main'?main:id==='reading-form'&&editor?{}:null,addEventListener(k,fn){events[k]=fn}};
 vm.runInNewContext(read('assets/ashen-crown.js'),{document:doc,window:{innerWidth:1440,scrollTo(){}},matchMedia:()=>motion,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},MutationObserver:class{constructor(fn){observer=fn}observe(){}},setTimeout:fn=>{timer=fn;return ++timerCounter},clearTimeout:()=>{timer=null}});
 const active=()=>scenes.filter(s=>s.classList.contains('is-active')).map(s=>s.dataset.scene);
 function navigate(v){for(const b of buttons)b.classList.toggle('active',b.dataset.view===v);nav.events.click({target:{closest:()=>true}});observer();}
 for(const v of views.slice(1)){navigate(v);assert.deepEqual(active(),[v]);assert.equal(buttons.find(b=>b.dataset.view===v).attrs['aria-current'],'page');assert.equal(scenes.filter(s=>s.classList.contains('is-leaving')).length,1);}
 navigate('dashboard');assert.deepEqual(active(),['dashboard']);assert(scenes[0].classList.contains('is-arriving'));timer();assert(!scenes.some(s=>s.classList.contains('is-leaving')));
 editor=true;observer();assert.deepEqual(active(),['readings']);editor=false;observer();assert.deepEqual(active(),['dashboard']);
 navigate('library');nav.hidden=true;observer();assert.deepEqual(active(),['dashboard']);nav.hidden=false;observer();assert.deepEqual(active(),['library']);
 toggle.events.click();assert(rail.classList.contains('motion-paused'));assert.equal(storage.get('tarot_ashen_motion'),'off');navigate('guide');assert.deepEqual(active(),['guide']);assert(!scenes.some(s=>s.classList.contains('is-arriving')));
 toggle.events.click();assert(!rail.classList.contains('motion-paused'));doc.hidden=true;events.visibilitychange();assert(rail.classList.contains('motion-paused'));doc.hidden=false;events.visibilitychange();assert(!rail.classList.contains('motion-paused'));
 motion.matches=true;motion.change();assert(toggle.disabled);assert(rail.classList.contains('motion-paused'));
 console.log('PASS: 7 scene transitions, rapid switching, editor/lock context, toggle, hidden tab, reduced motion');
 let result=await exitTest();assert(result.app.hidden&&result.app.inert&&!result.panel.hidden&&result.heading.focused);assert.deepEqual(result.calls,['close']);
 result=await exitTest({vaultEnabled:true,vaultUnlocked:true});assert.deepEqual(result.calls,['lock','close']);assert(!result.c.vaultUnlocked);
 result=await exitTest({lastSaveFailed:true});assert(!result.app.hidden&&!result.app.inert&&result.panel.hidden&&!result.button.disabled);assert.equal(result.calls.length,0);
 result=await exitTest({vaultEnabled:true,vaultUnlocked:true,lockVault:async()=>{}});assert(!result.app.hidden);assert.deepEqual(result.calls,['restart-lock']);
 for(const flag of [{recoveryPendingCode:'key'},{exitOperations:1},{confirm:()=>false}]){
  result=await exitTest(flag);assert(!result.app.hidden&&!result.app.inert);assert.equal(result.calls.length,0);
 }
 let readGuard=0;
 result=await exitTest({document:{getElementById(id){if(id==='exit-app-btn')return {disabled:false};if(id==='reading-form'){readGuard++;return {};}return null},querySelector(){throw Error('must not continue')}}});assert.equal(readGuard,1);assert.equal(result.calls.length,0);
 result=await exitTest({window:{close(){throw Error('blocked')}}});assert(!result.panel.hidden&&result.app.hidden);
 let saveDone=false;
 result=await exitTest({saveChain:new Promise(resolve=>setTimeout(()=>{saveDone=true;resolve()},5)),window:{close(){assert(saveDone)}}});assert(result.app.hidden&&saveDone);
 console.log('PASS: exit waits for save, locks vault, blocks failed save/active operation/recovery/editor, cancel, fallback');
})().catch(e=>{console.error(e);process.exitCode=1});
