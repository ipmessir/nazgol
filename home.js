/* صفحه امروز */
const _tipLast={};
function pickTip(k){
  const n=TIPS[k].length;if(n<2)return 0;
  let i=Math.floor(Math.random()*n);
  if(i===_tipLast[k])i=(i+1+Math.floor(Math.random()*(n-1)))%n;
  _tipLast[k]=i;return i;
}
function arcP(r,a0,a1){const p=d=>{const a=d*Math.PI/180;return [110+r*Math.cos(a),110+r*Math.sin(a)]},s=p(a0),e=p(a1);return `M${s[0].toFixed(1)} ${s[1].toFixed(1)}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`}
function ring(a){
  const C=a.cycle,o=C-S.luteal,runs=[];
  for(let i=0;i<C;i++){const k=i<a.plen?'period':i===o?'ovul':(i>=o-5&&i<=o+1)?'fertile':i>=C-S.pms?'pms':i<o-5?'fol':'lut',r=runs[runs.length-1];r&&r.k===k?r.e=i+1:runs.push({k,s:i,e:i+1})}
  const ang=i=>-90+i*360/C,m=6.6;let s='';
  runs.forEach(r=>{let a0=ang(r.s)+m,a1=ang(r.e)-m;if(a1-a0<.2){const c=(ang(r.s)+ang(r.e))/2;a0=c-.1;a1=c+.1}s+=`<path class="seg ${r.k}" d="${arcP(92,a0,a1)}"/>`});
  const ti=Math.max(0,Math.min(C-1,todayN-a.last)),d=(ang(ti+.5))*Math.PI/180;
  s+=`<circle class="mk" cx="${(110+92*Math.cos(d)).toFixed(1)}" cy="${(110+92*Math.sin(d)).toFixed(1)}" r="10"/>`;
  return `<svg viewBox="0 0 220 220">${s}</svg>`;
}
const LEG=[['period','پریود'],['fertile','باروری'],['ovul','تخمک‌گذاری'],['pms','PMS']];
function renderHome(){
  const a=analyze(),ph=phase(a),el=$('#tab-home');let h='';
  if(ph.k==='none'){
    h=`<div class="card center"><div class="mark"><img src="logo.svg" alt=""></div><h2>بیا شروع کنیم</h2><p class="muted">تاریخ شروع آخرین پریودت رو ثبت کن تا پیش‌بینی‌ها ساخته بشن.</p><button class="btn block" data-act="addPast">${ic('plus')}ثبت آخرین پریود</button></div>`;
  }else{
    const P=PH[ph.k],late=ph.k==='late',inP=ph.k==='period',toNext=a.next-todayN;
    const big=inP?[fa(ph.day),'روز پریود']:late?(todayN===a.next?['امروز','موعد پریودته']:[fa(todayN-a.next),'روز تأخیر']):[fa(toNext),'روز تا پریود بعدی'];
    const openP=S.periods.find(p=>!p.end&&inPeriod(todayN,a)===p);
    const ovN=upc(a.next-S.luteal,a.cycle),pmsN=upc(a.next-S.pms,a.cycle);
    h=`<div class="card ring center">
      <div class="ringwrap">${ring(a)}<div class="ringc"><b class="big">${big[0]}</b><span>${big[1]}</span></div></div>
      <div style="margin-top:12px"><span class="pill" style="--pc:var(${PC[ph.k]})">${ic(P.i,16)}${P.t}${inP?'':' · روز '+fa(ph.day)+' چرخه'}</span></div>
      <div class="legend">${LEG.map(([k,t])=>`<span><span class="dot" style="background:var(${PC[k]})"></span>${t}</span>`).join('')}<span><span class="dot" style="background:#fff;border:3px solid var(--pri);width:12px;height:12px;box-sizing:border-box"></span>امروز</span></div>
      <div class="row" style="margin-top:14px">
        ${openP||inP?`<button class="btn" data-act="endToday">${ic('check')}پریودم تموم شد</button>`:`<button class="btn" data-act="startToday">${ic('drop')}پریودم شروع شد</button>`}
        <button class="btn ghost" data-act="day" data-n="${todayN}">${ic('pencil')}ثبت حال امروز</button></div></div>
      <div class="card"><div class="grid2">
        <div class="info"><small><span class="dot" style="background:var(--period)"></span>پریود بعدی</small><b>${fmt(a.next)}</b></div>
        <div class="info"><small><span class="dot" style="background:var(--ovul)"></span>تخمک‌گذاری</small><b>${fmt(ovN)}</b></div>
        <div class="info"><small><span class="dot" style="background:var(--fertile)"></span>پنجره باروری</small><b>${fmt(ovN-5)} تا ${fmt(ovN+1)}</b></div>
        <div class="info"><small><span class="dot" style="background:var(--pms)"></span>شروع PMS</small><b>${fmt(pmsN)}</b></div></div></div>`;
  }
  const tips=TIPS[ph.k];window._ph=ph.k;
  const ti=pickTip(ph.k);
  h+=`<div class="card"><div class="tipbox" id="tipbox"><div class="tip" id="tip">${tips[ti]}</div><button class="ibtn s" data-act="tip" aria-label="یه نکته‌ی دیگه">${diceSvg(ti%6+1,22)}</button></div></div>
  <p class="muted small center" style="padding:0 10px">پیش‌بینی‌ها تقریبی‌ان و جای نظر پزشک رو نمی‌گیرن و برای پیشگیری از بارداری قابل اتکا نیستن.</p>`;
  el.innerHTML=h;
}
