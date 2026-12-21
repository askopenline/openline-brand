import fs from 'node:fs';import {launch,BASE,clean} from './lib.mjs';
fs.rmSync('duo',{recursive:true,force:true});fs.mkdirSync('duo');
const PH=['explore','dest','plans','checkout','actwhen','install','esim','chat'];
const b=await launch();
{const c=await b.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:3});const p=await c.newPage();
await p.goto(BASE+'glass-app',{waitUntil:'networkidle'});await clean(p);
await p.addStyleTag({content:':root{--s:1!important}'});
for(const [i,v] of PH.entries()){
 await p.evaluate(v=>{document.querySelectorAll('.ga-screen').forEach(e=>{if(e.dataset.view===v){document.body.appendChild(e);e.style.cssText+=';position:fixed!important;left:0;top:0;z-index:99999;width:466px!important;height:678px!important;margin:0;border-radius:0!important'}else if(e.style.position==='fixed')e.remove()})},v);
 await p.waitForTimeout(300);await p.screenshot({path:`duo/outer-${i+1}.png`,clip:{x:0,y:0,width:466,height:678}})}
await c.close()}
for(const mode of ['a','b']){const c=await b.newContext({viewport:{width:2000,height:1600},deviceScaleFactor:3});const p=await c.newPage();
await p.goto(BASE+'glass-app/tablet',{waitUntil:'networkidle'});await clean(p);
await p.addStyleTag({content:'.tb-frame,.tb-dev{transform:none!important;width:auto!important;height:auto!important}'});
if(mode==='b')await p.locator('button[data-mode="b"]').click();await p.waitForTimeout(500);
for(let i=0;i<8;i++){
 await p.evaluate(i=>document.querySelectorAll('.tb-scr').forEach((e,k)=>{if(k===i)e.style.cssText+=';width:951px!important;height:669px!important;position:fixed!important;left:0;top:0;z-index:99999;margin:0;border-radius:0!important';else if(e.style.position==='fixed'){e.style.position='';e.style.zIndex=''}}),i);
 await p.waitForTimeout(300);await p.screenshot({path:`duo/inner-${mode}-${i+1}.png`,clip:{x:0,y:0,width:951,height:669}})}
await c.close()}
await b.close();
