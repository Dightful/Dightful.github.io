// Run with CHROME_PATH set to a Chromium executable.
const { spawn } = require('node:child_process');
const { mkdtempSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const chrome = process.env.CHROME_PATH;
if (!chrome) throw new Error('Set CHROME_PATH to Chrome or Chromium.');
const profile = mkdtempSync(join(tmpdir(), 'portfolio-test-'));
const browser = spawn(chrome, ['--headless','--no-sandbox','--disable-gpu',
  '--remote-debugging-port=9237','--user-data-dir='+profile,'about:blank'], {windowsHide:true,stdio:'ignore'});
const sleep = ms => new Promise(r=>setTimeout(r,ms));
async function main() {
  let tabs;
  for(let i=0;i<60;i++){
    try { tabs=await (await fetch('http://127.0.0.1:9237/json/list')).json(); break; }
    catch { await sleep(250); }
  }
  if(!tabs) throw new Error('Chrome did not start.');
  const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
  await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
  let seq=0;
  const pending=new Map();
  ws.onmessage=e=>{
    const m=JSON.parse(e.data);
    if(m.id && pending.has(m.id)){
      const {r,j}=pending.get(m.id); pending.delete(m.id);
      m.error ? j(new Error(m.error.message)) : r(m.result);
    }
  };
  const send=(method,params={})=>new Promise((r,j)=>{
    const id=++seq;pending.set(id,{r,j});ws.send(JSON.stringify({id,method,params}));
  });
  const evaluate=async expression=>{
    const result=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  await send('Page.enable');
  await send('Page.navigate',{url:pathToFileURL(resolve(__dirname,'../index.html')).href});
  for(let i=0;i<60;i++){
    if(await evaluate("document.querySelectorAll('.project').length")===9) break;
    await sleep(150);
  }
  assert.equal(await evaluate("document.querySelectorAll('.project').length"),9);
  for(let i=0;i<9;i++){
    const result=await evaluate("(()=>{document.querySelectorAll('.open-project')["+i+"].click(); const d=document.querySelector('dialog'); const v={open:d.open,title:!!d.querySelector('#detail-title'),code:!!d.querySelector('pre')}; document.querySelector('#close-detail').click(); return v})()");
    assert.equal(result.open,true);assert.equal(result.title,true);assert.equal(result.code,i!==1);
  }
  assert.equal(await evaluate("document.querySelectorAll('#project-enigma .enigma-stack img').length"),3);
  assert.equal(await evaluate("!!document.querySelector('#project-sorting video[controls]')"),true);
  assert.equal(await evaluate("document.querySelectorAll('.project img').length >= 6"),true);
  assert.equal(await evaluate("document.title.includes('Matthew Dawson')"),true);
  assert.equal(await evaluate("document.querySelectorAll('.project')[3].id"),'project-cards');
  assert.equal(await evaluate("!!document.querySelector('#project-snake video[controls]')"),true);
  assert.equal(await evaluate("(()=>{const e=document.querySelector('#project-enigma .enigma-stack');return e.scrollHeight>e.clientHeight})()"),true);
  assert.equal(await evaluate("document.querySelector('#project-poetry .tags').textContent.includes('API')"),true);
  const enigma=await evaluate("(()=>{document.querySelector('#project-enigma .open-project').click();const a=document.querySelector('.enigma-detail .enigma-stack').getBoundingClientRect();const b=document.querySelector('.enigma-detail .code-panel').getBoundingClientRect();document.querySelector('#close-detail').click();return {aw:a.width,ah:a.height,bw:b.width,bh:b.height}})()");
  assert.ok(Math.abs(enigma.aw-enigma.bw)<2 && Math.abs(enigma.ah-enigma.bh)<2);
  const card=await evaluate("(()=>{document.querySelector('#project-cards .open-project').click();const a=document.querySelector('#detail-content .media-frame').getBoundingClientRect();const b=document.querySelector('#detail-content .code-panel').getBoundingClientRect();document.querySelector('#close-detail').click();return {a:a.width,b:b.width}})()");
  assert.ok(Math.abs(card.a-card.b)<2);
  const route=await evaluate("(()=>{document.querySelector('#project-route .open-project').click();const n=document.querySelectorAll('.route-sections section').length;document.querySelector('#close-detail').click();return n})()");
  assert.equal(route,4);
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.project')).display"),'flex');
  console.log('Passed: nine project views, source panels and mobile layout.');
  ws.close();
}
main().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>browser.kill());
