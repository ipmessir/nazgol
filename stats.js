/* آمار */
function renderStats(){
  const A=analyze(),el=$('#tab-stats');
  if(A.starts.length<1){el.innerHTML=`<div class="card center"><div class="badge">${ic('chart',32)}</div><h3 style="justify-content:center">هنوز داده‌ای نداریم</h3><p class="muted">با ثبت پریودها، اینجا آمارت ساخته می‌شه.</p></div>`;return}
  const rec=A.diffs.slice(-6),sd=rec.length>1?Math.sqrt(mean(rec.map(x=>(x-mean(rec))**2))):0;
  const reg=rec.length<2?'داده کافی نیست':sd<=2?'منظم':sd<=5?'نسبتاً منظم':'نامنظم‌تر',mx=Math.max(...rec,1);
  const bars=rec.length?`<div class="bars">${rec.map(v=>`<div class="bar"><b>${fa(v)}</b><i style="height:${Math.max(18,v/mx*100)}%"></i></div>`).join('')}</div><p class="muted small center">طول چرخه‌های اخیر (روز)</p>`:`<p class="muted">برای نمودار حداقل دو پریود لازمه.</p>`;
  const cnt={},mc={};Object.values(S.logs).forEach(l=>{(l.symptoms||[]).forEach(s=>cnt[s]=(cnt[s]||0)+1);if(l.mood)mc[l.mood]=(mc[l.mood]||0)+1});
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,5),tm=Object.entries(mc).sort((a,b)=>b[1]-a[1]).slice(0,4),mxs=top.length?top[0][1]:1;
  const hist=[...A.P].reverse().map(p=>{const s=toN(p.start),e=p.end?toN(p.end):null;return `<div class="hist"><div><b>${fmt(s,true)}</b><div class="muted small">${e?fa(e-s+1)+' روز':'در جریان'}</div></div><button class="ibtn" style="width:36px;height:36px" data-act="delP" data-s="${p.start}" aria-label="حذف">${ic('trash',17)}</button></div>`}).join('');
  el.innerHTML=`<div class="card"><div class="grid2">
    <div class="info"><small>میانگین چرخه</small><b>${fa(A.cycle)} روز</b></div><div class="info"><small>میانگین پریود</small><b>${fa(A.plen)} روز</b></div>
    <div class="info"><small>پریودهای ثبت‌شده</small><b>${fa(A.starts.length)}</b></div><div class="info"><small>نظم چرخه</small><b>${reg}</b></div></div></div>
    <div class="card"><h3>${ic('chart',18)}چرخه‌ها</h3>${bars}</div>
    ${top.length?`<div class="card"><h3>${ic('pulse',18)}شایع‌ترین علائم</h3>${top.map(([s,c])=>`<div>${s} <span class="muted small">(${fa(c)} بار)</span></div><div class="meter"><i style="width:${c/mxs*100}%"></i></div>`).join('')}${tm.length?`<div class="moodrow">${tm.filter(([m])=>ICON[m]).map(([m,c])=>`<span>${ic(m,20)}${fa(c)}</span>`).join('')}</div>`:''}</div>`:''}
    <div class="card"><h3>${ic('cal',18)}تاریخچه</h3>${hist}</div>`;
}
