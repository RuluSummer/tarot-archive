// Optional real Chromium E2E. Install Playwright + Chromium in a development copy first.
// node tests/ashen-browser.cjs
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'};
const server = http.createServer((req,res)=>{
 const url = new URL(req.url,'http://127.0.0.1');
 const file=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':url.pathname));
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404).end();return;}
 res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
 fs.createReadStream(file).pipe(res);
});
(async()=>{
 let browser;
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+'/';
  browser=await chromium.launch({headless:true});
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const context=await browser.newContext({viewport});
   try{
    const page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('dialog',d=>d.accept());
    await page.goto(url);
    await page.locator('#exit-app-btn:enabled').waitFor();
    await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.waitForFunction(()=>[...document.querySelectorAll('.queen-art')].every(i=>i.complete&&i.naturalWidth===512&&i.naturalHeight===768));
    for(const view of ['library','readings','comparison','guide','about','analytics','dashboard']){
     await page.locator('.nav-btn[data-view="'+view+'"]').click();
     await page.waitForFunction(v=>document.querySelector('.queen-scene.is-active')?.dataset.scene===v,view);
     assert.equal(await page.locator('.queen-scene.is-active').count(),1);
     assert.equal(await page.locator('.nav-btn[aria-current="page"]').getAttribute('data-view'),view);
    }
    await page.locator('#queen-motion-toggle').click();
    assert(await page.locator('.queen-rail').evaluate(e=>e.classList.contains('motion-paused')));
    await page.locator('#queen-motion-toggle').click();
    await page.emulateMedia({reducedMotion:'reduce'});
    assert(await page.locator('#queen-motion-toggle').isDisabled());
    await context.setOffline(true);
    await page.reload();await page.locator('#exit-app-btn:enabled').waitFor();
    await page.locator('.nav-btn[data-view="library"]').click();
    await page.waitForFunction(()=>document.querySelector('.queen-scene.is-active')?.dataset.scene==='library');
    await page.waitForFunction(()=>[...document.querySelectorAll('.queen-art')].every(i=>i.complete&&i.naturalWidth===512));
    assert.deepEqual(errors,[]);
    await context.setOffline(false);
    // Ordinary tabs may reject window.close. Force the fallback for deterministic E2E.
    await page.evaluate(()=>{window.close=()=>{};});
    await page.locator('#exit-app-btn').click();
    await page.locator('#exit-screen').waitFor({state:'visible'});
    assert(await page.locator('.app').isHidden());
    await page.locator('#restart-app-btn').click();
    await page.locator('#exit-app-btn:enabled').waitFor();
    console.log('PASS real Chromium:',viewport.width+'x'+viewport.height,'navigation, all artwork, motion, offline, exit/restart');
   }finally{await context.close();}
  }
 }finally{if(browser)await browser.close();server.close();}
})().catch(err=>{console.error(err);process.exitCode=1});
