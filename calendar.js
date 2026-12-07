/* تقویم */
function renderCal(){
  const A=analyze(),el=$('#tab-cal'),{y,m}=cv,other=S.cal==='j'?'g':'j';
  const first=fromParts(y,m,1,S.cal),len=mlen(y,m,S.cal),off=dow(first);let cells='<div></div>'.repeat(off);
  for(let d=1;d<=len;d++){
    const n=first+d-1,log=S.logs[toS(n)],info=log&&log.tag?{t:log.tag,pred:false}:A.map.get(n),c=['day'];
    if(info){c.push(info.t);if(info.pred)c.push('pred')}
    if(n===todayN)c.push('today');if(log)c.push('log');
    cells+=`<button class="${c.join(' ')}" data-act="day" data-n="${n}">${fa(d)}<small>${fa(parts(n,other)[2])}</small></button>`;
  }
  const gs=parts(first,other),ge=parts(first+len-1,other);
  const sub=MN(other)[gs[1]-1]+(gs[1]!==ge[1]?' / '+MN(other)[ge[1]-1]:'')+' '+fa(gs[0]);
  el.innerHTML=`<div class="card">
    <div class="calhead"><button class="ibtn" data-act="calPrev" aria-label="ماه قبل">${ic('chevR')}</button><div class="center"><h3>${MN(S.cal)[m-1]} ${fa(y)}</h3><span class="muted small">${sub}</span></div><button class="ibtn" data-act="calNext" aria-label="ماه بعد">${ic('chevL')}</button></div>
    <div class="cgrid" style="margin-bottom:6px">${WD.map(w=>`<div class="wd">${w}</div>`).join('')}</div>
    <div class="cgrid">${cells}</div>
    <div class="legend">${LEG.map(([k,t])=>`<span><span class="dot" style="background:var(${PC[k]})"></span>${t}</span>`).join('')}<span>خط‌چین = پیش‌بینی</span></div>
    <div class="row" style="margin-top:14px"><button class="btn ghost" data-act="calToday">${ic('target')}امروز</button><button class="btn" data-act="addPast">${ic('plus')}ثبت پریود</button></div></div>`;
}
