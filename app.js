/* راه‌اندازی و رویدادها */
let cur='home',cv=null;
const R={home:renderHome,cal:renderCal,stats:renderStats,set:renderSet},TABS=['home','cal','stats','set'];
const render=()=>R[cur]();
function setTab(t){
  cur=t;$$('.tab').forEach(x=>x.classList.toggle('active',x.id==='tab-'+t));
  $$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  if(t==='cal'&&!cv){const p=parts(todayN,S.cal);cv={y:p[0],m:p[1]}}
  render();scrollTo(0,0);
}
function header(){
  const h=new Date().getHours(),g=h<5?'شب بخیر':h<12?'صبح بخیر':h<17?'ظهر بخیر':h<20?'عصر بخیر':'شب بخیر';
  $('#hi').textContent=g+' '+S.name;
  $('#todayLine').textContent=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه'][dow(todayN)]+' '+fmt(todayN,true)+' • '+fmt(todayN,true,S.cal==='j'?'g':'j');
}
function step(t,dir){const bx=t.closest('.step'),k=bx.dataset.key;S[k]=Math.max(+bx.dataset.min,Math.min(+bx.dataset.max,S[k]+dir));save();$('b',bx).textContent=fa(S[k])}
const ACT={
  close:closeSheet,tab:t=>setTab(t.dataset.t),
  toggleMode:()=>{S.mode=resolvedMode()==='dark'?'light':'dark';save();applyTheme();render()},
  themes:openThemes,
  pickTheme:t=>{S.theme=t.dataset.k;save();applyTheme();openThemes();render()},
  setMode:t=>{S.mode=t.dataset.k;save();applyTheme();t.dataset.sheet?openThemes():render()},
  setCal:t=>{S.cal=t.dataset.k;save();cv=null;header();renderSet()},
  startToday:()=>{if(addStart(todayN))render()},
  endToday:()=>{endAt(todayN);render()},
  day:t=>openDay(+t.dataset.n),addPast:openAddPast,
  quick:()=>openDay(todayN),
  calPrev:()=>{cv.m===1?(cv.y--,cv.m=12):cv.m--;renderCal()},
  calNext:()=>{cv.m===12?(cv.y++,cv.m=1):cv.m++;renderCal()},
  calToday:()=>{const p=parts(todayN,S.cal);cv={y:p[0],m:p[1]};renderCal()},
  tip:()=>{
    const k=window._ph||'none',box=$('#tipbox'),el=$('#tip'),btn=$('#tipbox .ibtn.s');
    box.classList.add('rolling');el.classList.add('out');
    setTimeout(()=>{const i=pickTip(k);el.textContent=TIPS[k][i];btn.innerHTML=diceSvg(i%6+1,22);el.classList.remove('out');box.classList.remove('rolling')},180);
  },
  stepup:t=>step(t,1),stepdn:t=>step(t,-1),
  saveName:()=>{const v=$('#nm').value.trim();if(!v){toast('اسم خالیه');return}S.name=v;save();header();toast('ذخیره شد')},
  delP:async t=>{if(await ask('این پریود حذف بشه؟')){S.periods=S.periods.filter(p=>p.start!==t.dataset.s);save();toast('حذف شد');render()}},
  shareMake:openShareMake,shareOpen:openShareOpen,
  mateDrop:async()=>{if(await ask('این اشتراک حذف بشه؟')){clearMate();toast('حذف شد');renderSet()}},
  openMateCal:openMateCal,closeMate:closeMateCal,
  mcPrev:()=>{mcv.m===1?(mcv.y--,mcv.m=12):mcv.m--;renderMateCal(loadMate())},
  mcNext:()=>{mcv.m===12?(mcv.y++,mcv.m=1):mcv.m++;renderMateCal(loadMate())},
  remindToggle:()=>S.remind?disableRemind():enableRemind(),
  remindClose:()=>{_remindDismissed=toS(todayN);hideRemindCard()},
  remindMood:t=>{const ds=toS(todayN);S.logs[ds]=Object.assign({symptoms:[],flow:0,note:''},S.logs[ds],{mood:t.dataset.k});save();buzz();hideRemindCard();toast('ثبت شد');render()},
  export:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='nazgol-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)},
  import:()=>$('#imp').click(),
  reset:async()=>{if(await ask('همه اطلاعات برای همیشه پاک بشه؟','آره، پاک کن')){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}},
  wTheme:t=>{S.theme=t.dataset.k;applyTheme();$$('.wthemes button').forEach(b=>b.classList.toggle('on',b===t))},
  wNext:()=>{const i=$('#wn'),v=i.value.trim();if(!v){i.classList.remove('shake');void i.offsetWidth;i.classList.add('shake');toast('اسمتو بگو تا بشناسمت');return}S.name=v;welcomeStep2()},
  wGo:()=>{const n=readDate('wd');if(n<=todayN){S.periods=[];addStart(n,true);const p=S.periods[0],e=n+S.plen-1;if(p&&e<todayN)p.end=toS(e)}save();startApp()},
  wSkip:()=>{save();startApp()}
};
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&ACT[t.dataset.act])ACT[t.dataset.act](t,e)});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
document.addEventListener('change',e=>{
  if(e.target.id!=='imp')return;const f=e.target.files[0];if(!f)return;const r=new FileReader();
  r.onload=()=>{try{const d=JSON.parse(r.result);if(!Array.isArray(d.periods))throw 0;S=Object.assign(defaults(),d);migrate();save();applyTheme();header();render();toast('بازگردانی شد')}catch(x){toast('فایل معتبر نیست')}};
  r.readAsText(f);e.target.value='';
});
mq&&mq.addEventListener&&mq.addEventListener('change',()=>{if(S.mode==='auto')applyTheme()});
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){const t=calcToday();if(t!==todayN){todayN=t;if(!$('#app').hidden){header();render()}}checkRemind()}
});
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
/* شروع */
load();applyTheme();
$('#nav').innerHTML=[['home','home','امروز'],['cal','cal','تقویم']].map(([t,i,l])=>`<button data-act="tab" data-t="${t}" aria-label="${l}"><span class="ico">${ic(i,22)}</span>${l}</button>`).join('')
  +`<button data-act="quick" aria-label="ثبت سریع"><span class="ico">${ic('plus',22)}</span>ثبت</button>`
  +[['stats','chart','آمار'],['set','sliders','تنظیمات']].map(([t,i,l])=>`<button data-act="tab" data-t="${t}" aria-label="${l}"><span class="ico">${ic(i,22)}</span>${l}</button>`).join('');
$('#btnMode').innerHTML=ic(resolvedMode()==='dark'?'sun':'moon');$('#btnTheme').innerHTML=ic('palette');
if(!S.name)showWelcome();else{$('#app').hidden=false;header();setTab('home')}
checkRemind();
