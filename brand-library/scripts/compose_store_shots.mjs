import fs from 'node:fs';
import {launch} from './lib.mjs';
const B='/home/user/workspace/openline-brand/public/';
const d=(f,t)=>`data:${t};base64,`+fs.readFileSync(f).toString('base64');
const font=[400,600,800].map(w=>`@font-face{font-family:I;font-weight:${w};src:url(${d(B+`fonts/inter-latin-${w}-normal.woff2`,'font/woff2')})}`).join('');
const MARK=d(B+'assets/mark.png','image/png');
const C={
 home:['All your trips,','at a glance.','See your active plan and what comes next.'],
 explore:['Where are','you headed?','Browse destinations or search by name.'],
 dest:['Find the plan','that fits.','Fixed or unlimited usage, where available.'],
 plans:['Pick your','data.','Choose the amount that suits your trip.'],
 checkout:['Pay your','way.','Choose the payment method you prefer.'],
 actwhen:['Start when','you are ready.','Your plan waits until you activate it.'],
 install:['Set up your','eSIM.','Scan the QR code or follow the steps.'],
 esim:['Track your data.','Stay in control.','See how much data remains on your plan.'],
 esims:['All your eSIMs,','one place.','Ready, active and past plans together.'],
 chat:['Help when','you need it.','Ask Gary, Openline\u2019s AI assistant.']};
const KEY={'your-trips':'home',home:'home','explore-countries':'explore',explore:'explore','choose-plan-type':'dest','pick-your-data':'plans','pay-your-way':'checkout','cart-and-payment':'checkout','activation-timing':'actwhen','install-esim':'install','after-paying':'actwhen','track-your-data':'esim','esim-details':'esim','your-esims':'esims','my-esims':'esims','support-with-gary':'chat',support:'chat'};
const b=await launch();const page=await b.newPage();const report=[];
for(const store of ['apple','google'])for(const dir of fs.readdirSync(`plain21/${store}/screenshots`).filter(x=>!x.endsWith(".md"))){
 const [W,H]=dir.match(/(\d+)x(\d+)$/).slice(1).map(Number);await page.setViewportSize({width:W,height:H});
 for(const f of fs.readdirSync(`plain21/${store}/screenshots/${dir}`).sort()){
  const n=Number(f.slice(0,2)),key=KEY[f.slice(3,-4)];if(!key)throw Error('no copy '+f);
  let [a,c,sub]=C[key];
  if(f.includes('after-paying'))[a,c,sub]=['Paid. Now','activate.','Activate now, save it or gift it.'];
  const orange=n%2===1,land=W>H,u=land?H*0.66:Math.min(W,H*0.55),tablet=/ipad|duo|tablet/.test(dir),phone=!tablet;
  const bezel=store==='apple';const tilt=phone?(orange?-3:3):0;
  await page.setContent(`<style>${font}*{margin:0;padding:0;box-sizing:border-box}body{width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:I;background:${orange?'#ff6418':'#fff5e9'};color:${orange?'#fff':'#171717'}}
  .orb{position:absolute;width:${W*(land?.55:.9)}px;aspect-ratio:1;border-radius:50%;background:${orange?'#ff8f4d':'#ffdec3'};left:${-W*(land?.22:.45)}px;top:${H*.46}px}
  .t{position:absolute;left:${W*(land?.07:.08)}px;top:${H*(land?.055:.038)}px}
  .br{display:flex;align-items:center;gap:${u*.018}px;font-weight:800;font-size:${u*.042}px;letter-spacing:-.03em;margin-bottom:${u*.038}px;width:max-content}.br img{width:${u*.058}px;height:${u*.058}px;filter:brightness(0) ${orange?'invert(1)':''}}
  h1{font-size:${u*(land?.088:.096)}px;line-height:1.05;letter-spacing:-.045em;font-weight:800;width:max-content}h1 span{color:${orange?'#171717':'#e6550c'}}
  p{font-size:${u*(land?.036:.033)}px;font-weight:600;margin-top:${u*.022}px;width:max-content}
  .d{position:absolute;background:#171717}.d img{display:block;width:100%;height:100%}</style>
  <div class=orb></div><div class=t><div class=br><img src="${MARK}">Openline</div><h1>${land?`${a} <span>${c}</span>`:`${a}<br><span>${c}</span>`}</h1><p>${sub}</p></div><div class=d><img id=s src="${d(`plain21/${store}/screenshots/${dir}/${f}`,'image/png')}"></div>`);
  const q=await page.evaluate(async({W,H,tilt,bezel,phone,land,dir})=>{await document.fonts.ready;const i=document.getElementById('s');await i.decode();
   const t=document.querySelector('.t').getBoundingClientRect(),el=document.querySelector('.d');
   const ar=i.naturalWidth/i.naturalHeight,top=t.bottom+H*(phone?.04:.038),mh=H-top-H*.035,mw=W*(land?.88:.86);
   const bz=Math.min(W,H)*(bezel?(phone?.018:.014):.004);
   const th=Math.abs(tilt)*Math.PI/180;
   let sh=Math.min((mh-2*bz)/(Math.cos(th)+ar*Math.sin(th)),(mw-2*bz)/ar),sw=sh*ar;
   const r=Math.min(sw,sh)*(phone?.12:/duo/.test(dir)?.06:.035);
   const bbh=(sh+2*bz)*Math.cos(th)+(sw+2*bz)*Math.sin(th);
   Object.assign(el.style,{width:sw+2*bz+'px',height:sh+2*bz+'px',padding:bz+'px',left:(W-sw-2*bz)/2+'px',top:top+(mh-bbh)/2+(bbh-sh-2*bz)/2+'px',borderRadius:r+bz+'px',transform:`rotate(${tilt}deg)`,boxShadow:`0 ${H*.014}px ${H*.035}px rgba(70,25,0,.28)`});
   i.style.borderRadius=r+'px';
   const box=s=>{const x=document.querySelector(s).getBoundingClientRect();return x};
   const area=['.br','h1','p'].reduce((a,s)=>a+box(s).width*box(s).height,0)/(W*H);
   const over=['.br','h1','p'].some(s=>box(s).right>W*.95);const dv=el.getBoundingClientRect();
   return {area,over,deviceH:sh/H,clear:dv.top>t.bottom&&dv.bottom<H&&dv.left>0&&dv.right<W}},{W,H,tilt,bezel,phone,land,dir});
  if(q.over||!q.clear||(store==='google'&&q.area>.2))console.log('QA',dir,f,JSON.stringify(q));
  report.push({dir,f,...q});
  await page.screenshot({path:`pkg21/${store}/screenshots/${dir}/${f}`});
 }}
await b.close();console.log(report.length,'max google text',Math.max(...report.filter(r=>/phone-1080|tablet-7/.test(r.dir)).map(r=>r.area)).toFixed(3),'min device',Math.min(...report.map(r=>r.deviceH)).toFixed(2));
fs.writeFileSync('compose-qa.json',JSON.stringify(report));
