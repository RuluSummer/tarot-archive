// Dependency-free checks of the new animation controls and offline shell logic.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
process.chdir(path.join(__dirname,'..'));
const root = 'https://example.test/tarot-archive/';
const installHandlers = {}, fetchHandlers = {};
let activeCache = new Map(), deleted = [], fail = false, requested = [];
const caches = {
 async open(){return {async addAll(reqs){requested=reqs.map(r=>r.url);if(fail)throw Error('asset failed');for(const r of reqs) activeCache.set(r.url,{cached:r.url})},async match(key){return activeCache.get(typeof key==='string'?key:key.url)}}},
 async keys(){return ['tarot-archive-v18','tarot-ashen-'+root+'-old','tarot-ashen-'+root+'-v34-1']},
 async delete(key){deleted.push(key)}
};
let claimed=false;
const self={registration:{scope:root},clients:{async claim(){claimed=true}},addEventListener(type,fn){installHandlers[type]=fn}};
const ctx=vm.createContext({self,caches,URL,Request,fetch:async r=>({network:r.url})});
vm.runInContext(fs.readFileSync('sw.js','utf8'),ctx);
async function lifecycle(name){let work; installHandlers[name]({waitUntil:p=>work=p});await work}
function fetchEvent(req){let work;installHandlers.fetch({request:req,respondWith:p=>work=p});return work}
(async()=>{
 await lifecycle('install');
 assert.equal(requested.length,14);
 for(const url of requested){assert(fs.existsSync(new URL(url).pathname.replace('/tarot-archive/','')),url)}
 assert(requested.includes(root+'assets/ashen-queen.webp'));
 assert(requested.includes(root+'assets/app.js?v=34'));
 assert.equal(claimed,false);
 await lifecycle('activate');
 assert(claimed);assert(!deleted.includes('tarot-archive-v18'));
 assert.equal((await fetchEvent({method:'GET',url:root,mode:'navigate'})).cached,root+'index.html');
 assert.equal((await fetchEvent({method:'GET',url:root+'assets/ashen-queen.webp'})).cached,root+'assets/ashen-queen.webp');
 assert.equal(fetchEvent({method:'POST',url:root}),undefined);
 assert.equal(fetchEvent({method:'GET',url:'https://example.test/other/'}),undefined);
 fail=true;await assert.rejects(lifecycle('install'));assert(deleted.includes('tarot-ashen-'+root+'-v34-1'));
 console.log('PASS: cache completeness, failure abort, scope isolation, cached image/navigation');
 // Simulate the actual UI event handlers with a small DOM test double.
 const listeners={}, handlers={}, storage=new Map(), classes=new Set(), attrs={};let observer;
 const rail={classList:{toggle(k,v){v?classes.add(k):classes.delete(k)},remove(k){classes.delete(k)},add(k){classes.add(k)}},offsetWidth:200,addEventListener(type,fn){handlers[type]=fn}};
 const toggle={setAttribute(k,v){attrs[k]=v},addEventListener(type,fn){handlers[type]=fn}};
 const motion={matches:false,addEventListener(type,fn){listeners[type]=fn}};
 const nav={querySelectorAll(){return []},addEventListener(type,fn){handlers.nav=fn}};
 const doc={hidden:false,querySelector(s){return s==='.queen-rail'?rail:nav},getElementById(){return toggle},addEventListener(type,fn){listeners[type]=fn}};
 vm.runInNewContext(fs.readFileSync('assets/ashen-crown.js','utf8'),{document:doc,matchMedia:()=>motion,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},MutationObserver:class{constructor(fn){observer=fn}observe(){}}});
 assert.equal(toggle.textContent,'演出を停止');assert(!classes.has('motion-paused'));
 handlers.nav({target:{closest:()=>true}});assert(classes.has('queen-react'));
 handlers.click();assert(classes.has('motion-paused'));assert.equal(storage.get('tarot_ashen_motion'),'off');
 handlers.click();assert(!classes.has('motion-paused'));
 doc.hidden=true;listeners.visibilitychange();assert(classes.has('motion-paused'));
 doc.hidden=false;listeners.visibilitychange();assert(!classes.has('motion-paused'));
 motion.matches=true;listeners.change();assert(toggle.disabled);assert(classes.has('motion-paused'));
 console.log('PASS: motion toggle, menu reaction, tab visibility, reduced motion');
})().catch(e=>{console.error(e);process.exitCode=1});
