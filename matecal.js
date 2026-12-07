/* صفحه‌ی تقویم شخص به‌اشتراک‌گذاشته‌شده (فقط نمایش) */
let mcv=null;
function openMateCal(){
  const m=loadMate();if(!m){toast('هنوز کسی رو اضافه نکردی');return}
  const p=parts(todayN,S.cal);mcv={y:p[0],m:p[1]};
  $('#matepage').hidden=false;renderMateCal(m);
}
function closeMateCal(){$('#matepage').hidden=true}
function renderMateCal(m){
  const backup=S;S=Object.assign(defaults(),m);
  const A=analyze(),{y,m:mm}=mcv,first=fromParts(y,mm,1,S.cal),len=mlen(y,mm,S.cal),off=dow(first);
  let cells='<div></div>'.repeat(off);
  for(let d=1;d<=len;d++){const n=first+d-1,info=A.map.get(n),c=['day'];if(info){c.push(info.t);if(info.pred)c.push('pred')}if(n===todayN)c.push('today');cells+=`<div class="${c.join(' ')}">${fa(d)}</div>`}
  const ph=phase(A),title=S.name||'یه نفر';
  const html=`<header><div class="hello"><b>تقویم ${title}</b><span class="muted small">${PH[ph.k]?PH[ph.k].t:''}${ph.k!=='none'?' · روز '+fa(ph.day)+' چرخه':''}</span></div>
    <button class="ibtn" data-act="closeMate" aria-label="بستن">${ic('x',18)}</button></header>
    <div class="card"><div class="calhead"><button class="ibtn" data-act="mcPrev" aria-label="ماه قبل">${ic('chevR')}</button><h3 style="justify-content:center">${MN(S.cal)[mm-1]} ${fa(y)}</h3><button class="ibtn" data-act="mcNext" aria-label="ماه بعد">${ic('chevL')}</button></div>
    <div class="cgrid" style="margin-bottom:6px">${WD.map(w=>`<div class="wd">${w}</div>`).join('')}</div>
    <div class="cgrid">${cells}</div>
    <div class="legend">${LEG.map(([k,t])=>`<span><span class="dot" style="background:var(${PC[k]})"></span>${t}</span>`).join('')}<span>خط‌چین = پیش‌بینی</span></div></div>
    ${A.next?`<div class="card"><div class="info"><small><span class="dot" style="background:var(--period)"></span>پریود بعدیِ ${title}</small><b>${fmt(A.next)}</b></div></div>`:''}
    <p class="muted small center">این صفحه فقط نمایشیه و از یه کد که خودِ ${title} فرستاده ساخته شده؛ زنده و لحظه‌ای نیست.</p>`;
  S=backup;
  $('#matepage').innerHTML=html;
}
