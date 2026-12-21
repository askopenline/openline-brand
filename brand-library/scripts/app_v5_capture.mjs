import fs from 'node:fs';
import {launch,BASE,clean} from './lib.mjs';
const out='raw';fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
const PH=['explore','dest','plans','checkout','actwhen','install','esim','chat'];
const b=await launch();
async function phones(page,h,tag){
 const c=await b.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:4});const p=await c.newPage();
 await p.goto(BASE+page,{waitUntil:'networkidle'});await clean(p);
 await p.addStyleTag({content:`:root{--s:1!important}.ga-screen{height:${h}px!important}`});await p.waitForTimeout(300);
 for(const [i,v] of PH.entries()){const e=p.locator(`.ga-screen[data-view="${v}"]`);await e.scrollIntoViewIfNeeded();await e.screenshot({path:`${out}/${tag}-${String(i+1).padStart(2,'0')}-${v}.png`})}
 await c.close()}
async function tablets(page,tag,sizes,modes){
 const c=await b.newContext({viewport:{width:2000,height:1600},deviceScaleFactor:2});const p=await c.newPage();
 await p.goto(BASE+page,{waitUntil:'networkidle'});await clean(p);
 await p.addStyleTag({content:'.tb-frame,.tb-dev{transform:none!important;width:auto!important;height:auto!important}'});
 for(const [mode,name,[w,h]] of sizes){
  if(mode!=='a')await p.locator(`button[data-mode="${mode}"]`).click();await p.waitForTimeout(500);
  const n=await p.locator('.tb-scr').count();
  for(let i=0;i<Math.min(n,8);i++){
   await p.evaluate(([i,w,h])=>{document.querySelectorAll('.tb-scr').forEach((e,k)=>{if(k===i){e.style.cssText+=`;width:${w}px!important;height:${h}px!important;position:fixed!important;left:0;top:0;z-index:99999;margin:0`}else if(e.style.position==='fixed'){e.style.position='';e.style.zIndex=''}})},[i,w,h]);
   await p.waitForTimeout(250);
   await p.locator('.tb-scr').nth(i).screenshot({path:`${out}/${tag}-${name}-${String(i+1).padStart(2,'0')}.png`});
  }
  await p.evaluate(()=>document.querySelectorAll('.tb-scr').forEach(e=>{e.style.position='';e.style.zIndex=''}));
 }
 await c.close()}
await phones('glass-app',847.36,'ios-phone');
await phones('android-app',845,'and-phone');
await tablets('glass-app/tablet','ipad',[['a','landscape',[1376,1032]],['b','portrait',[1032,1376]]]);
await tablets('android-app/tablet','and-tablet',[['a','landscape',[1280,720]]]);
await b.close();
