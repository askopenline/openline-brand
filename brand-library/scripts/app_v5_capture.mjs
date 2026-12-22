import fs from 'node:fs';
import {chromium} from 'playwright';
// Re-captures every store screenshot from the design prototypes. Run from a scratch folder; writes ./pkg21.
const BASE='https://openline-anims.fly.dev/delivery/';
const launch=()=>chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
const R='pkg21';
const AP=['home','explore','dest','plans','checkout','actwhen','install','esim','esims','chat'];
const GO=['home','explore','dest','plans','checkout','install','esim','chat'];
const NAME={home:'your-trips',explore:'explore-countries',dest:'choose-plan-type',plans:'pick-your-data',checkout:'pay-your-way',actwhen:'activation-timing',install:'install-esim',esim:'track-your-data',esims:'your-esims',chat:'support-with-gary'};
const TB=['home','explore','choose-plan-type','cart-and-payment','after-paying','my-esims','esim-details','support'];
const n2=i=>String(i+1).padStart(2,'0');
const scrub=()=>{
 const roots=[...document.querySelectorAll('.ga-screen,.tb-scr')];
 for(const r of roots){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
  for(const n of ns){const o=n.nodeValue;let t=o
   .replace(/\$10\.00 credit/g,'Your credit').replace(/\$[\d.]+ available/g,'Credit available')
   .replace(/27 Nov 2026/g,'28 Mar 2027').replace(/27 Nov\b/g,'28 Mar').replace(/Tue 24 Nov/g,'Tue 16 Mar').replace(/Trips 2026/g,'Trips 2027').replace(/Good evening/g,'Hi,')
   .replace(/\s*(from\s+)?[$€£]\s?\d[\d.,]*(\s?\/\s?(GB|day))?/gi,'').replace(/\s*[\d.,]+\s?(€|USD|EUR)\b/g,'')
   .replace(/^\s*Fixed\s*$/,'Fixed usage').replace(/^\s*Unlimited\s*$/,o.trim()==='Unlimited'&&!n.parentElement.closest('h1')?'Unlimited usage':'Unlimited').replace(/^\s*FIXED\s*$/,'FIXED USAGE').replace(/^\s*UNLIMITED\s*$/,'UNLIMITED USAGE')
   .replace(/Paul Fleury/g,'Alex Martin').replace(/paul@openline\.com/g,'alex@example.com').replace(/\bPaul\b/g,'Alex').replace(/^PF$/,'AM');
   if(/^\s*from\s*$/i.test(t))t='';
   if(t!==o)n.nodeValue=t}
  r.querySelectorAll('input').forEach(i=>{if(/paul/i.test(i.value))i.value='alex@example.com'});
  r.querySelectorAll('*').forEach(e=>{if(/SM-DP\+/.test(e.textContent)&&![...e.children].some(c=>/SM-DP\+/.test(c.textContent)))e.style.display='none';if(/^\/\s?(day|GB)$/.test(e.textContent.trim()))e.style.display='none'});
  // price-free totals: relabel the pay bar, hide empty receipt rows
  r.querySelectorAll('*').forEach(e=>{if(e.children.length||!/^(Total|Subtotal)$/.test(e.textContent.trim()))return;
   const bar=e.closest('[class*="cta"]');
   if(bar)e.textContent='Spain · 10 GB';else{let x=e;while(x.parentElement&&x.parentElement.textContent.trim()===e.textContent.trim())x=x.parentElement;x.style.display='none'}});
 }
};
const money=[];
const note=async(loc,f)=>{const t=await loc.evaluate(e=>e.innerText);const m=t.match(/[$€£]\s?\d[^\n]*|2026[^\n]*|Nov\b[^\n]*/g);if(m)money.push(f+': '+m.join(' | '))};
const save=async(p,path)=>{fs.mkdirSync(path.replace(/\/[^/]+$/,''),{recursive:true});await p.screenshot({path})};
const b=await launch();
async function phones(page,w,h,dsf,views,dir){
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dsf});
 for(const [i,v] of views.entries()){const p=await c.newPage();await p.goto(BASE+page,{waitUntil:'networkidle'});
  await p.evaluate(([v,w,h])=>{const s=document.querySelector(`.ga-screen[data-view="${v}"]`);document.body.appendChild(s);
   [...document.body.children].forEach(x=>{if(x!==s&&!/SCRIPT|STYLE|svg/i.test(x.tagName))x.style.display='none'});
   s.style.cssText+=`;position:fixed!important;left:0;top:0;z-index:99999;width:${w}px!important;height:${h}px!important;margin:0;border-radius:0!important`},[v,w,h]);
  await p.evaluate(scrub);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(1600);await p.evaluate(scrub);
  const f=`${R}/${dir}/${n2(i)}-${NAME[v]}.png`;await note(p.locator(`.ga-screen[data-view="${v}"]`),f);await save(p,f);await p.close()}
 await c.close()}
async function tablets(page,mode,w,h,dsf,dirs){
 const c=await b.newContext({viewport:{width:2000,height:1600},deviceScaleFactor:dsf});const p=await c.newPage();
 await p.goto(BASE+page,{waitUntil:'networkidle'});
 await p.addStyleTag({content:'.tb-frame,.tb-dev{transform:none!important;width:auto!important;height:auto!important}'});
 if(mode!=='a')await p.locator(`button[data-mode="${mode}"]`).click();await p.waitForTimeout(700);
 for(let i=0;i<8;i++){
  await p.evaluate(([i,w,h])=>document.querySelectorAll('.tb-scr').forEach((e,k)=>{if(k===i)e.style.cssText+=`;width:${w}px!important;height:${h}px!important;position:fixed!important;left:0;top:0;z-index:99999;margin:0;border-radius:0!important`;else if(e.style.position==='fixed'){e.style.position='';e.style.zIndex=''}}),[i,w,h]);
  await p.evaluate(scrub);await p.waitForTimeout(900);await p.evaluate(scrub);
  if(i===7){await p.evaluate(()=>{const r=document.querySelectorAll('.tb-scr')[7];r.querySelectorAll('*').forEach(e=>{if(e.scrollTop)e.scrollTop=0})});
   if(mode==='b')await p.locator('.tb-scr').nth(i).locator('.ga-chatv').evaluate(e=>e.style.paddingTop='104px');await p.waitForTimeout(300)}
  const loc=p.locator('.tb-scr').nth(i);
  for(const d of dirs){const f=`${R}/${d}/${n2(i)}-${TB[i]}.png`;fs.mkdirSync(`${R}/${d}`,{recursive:true});await p.screenshot({path:f,clip:{x:0,y:0,width:w,height:h}});await note(loc,f)}
 }
 await c.close()}
const A='apple/screenshots/',G='google/screenshots/';
await phones('glass-app',440,956,3,AP,A+'iphone-6.9in-1320x2868');
await phones('glass-app',402,874,3,AP,A+'iphone-6.3in-1206x2622');
await phones('glass-app',466,678,3,AP,A+'iphone-duo-closed-1398x2034');
await phones('android-app',360,780,3,GO,G+'phone-1080x2340');
await tablets('glass-app/tablet','a',1376,1032,2,[A+'ipad-13in-landscape-2752x2064']);
await tablets('glass-app/tablet','b',1032,1376,2,[A+'ipad-13in-portrait-2064x2752']);
await tablets('glass-app/tablet','b',951,669,3,[A+'iphone-duo-open-2853x2007']);
await tablets('android-app/tablet','a',1280,720,2,[G+'tablet-7in-and-10in-2560x1440']);
await b.close();
console.log(money.join('\n'));
