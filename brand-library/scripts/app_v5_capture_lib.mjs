import {chromium} from '/home/user/workspace/openline-brand/node_modules/playwright/index.mjs';
export const BASE='https://openline-anims.fly.dev/delivery/';
export const launch=()=>chromium.launch({executablePath:'/home/user/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome'});
// Store-safe cleanup: price-free, plan labels per brand rules, neutral demo identity, no sticky page chrome.
export const clean=async p=>{
 await p.addStyleTag({content:'.ga-top,.ga-jump,.ga-stepper,.ga-bar,body>header,.tb-top,.tb-bar,.ga-manual{display:none!important}'});
 await p.evaluate(()=>{
  const hide=[...document.querySelectorAll('body *')].filter(e=>{const c=getComputedStyle(e);return (c.position==='sticky'||c.position==='fixed')&&!e.closest('.ga-screen,.tb-scr')});
  hide.forEach(e=>e.style.display='none');
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
  for(const n of ns){if(!n.parentElement.closest('.ga-screen,.tb-scr'))continue;let t=n.nodeValue,o=t;
   t=t.replace(/\s*(from\s+)?[$€£]\s?\d[\d.,]*(\s?\/\s?(GB|day))?/gi,'').replace(/\s*[\d.,]+\s?(€|USD|EUR)\b/g,'');
   t=t.replace(/^\s*Fixed\s*$/,'Fixed usage').replace(/^\s*Unlimited\s*$/,'Unlimited usage').replace(/^\s*FIXED\s*$/,'FIXED USAGE').replace(/^\s*UNLIMITED\s*$/,'UNLIMITED USAGE');
   t=t.replace(/Paul Fleury/g,'Alex Martin').replace(/paul@openline\.com/g,'alex@example.com').replace(/\bPaul\b/g,'Alex').replace(/^PF$/,'AM');
   if(/^\s*(from\s*)?(\/\s*(day|GB))?\s*$/i.test(t)&&/from|\//i.test(t))t='';
   if(t!==o)n.nodeValue=t}
  document.querySelectorAll('input').forEach(i=>{if(/paul/i.test(i.value)){i.value=i.value.replace(/paul@openline\.com/gi,'alex@example.com')}if(/paul/i.test(i.getAttribute('value')||''))i.setAttribute('value','alex@example.com')});
  document.querySelectorAll('.ga-screen *,.tb-scr *').forEach(e=>{if(e.children.length===0&&/SM-DP\+/.test(e.textContent)){(e.closest('pre,code,.ga-code,div')||e).style.display='none'}});
 });
 await p.waitForTimeout(400);
};
