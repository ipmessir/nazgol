/* شیت روز، ثبت پریود، تم و قفل */
const faceBtn=(k,t)=>`${ic(k,18)}${t}`;
function openDay(n){
  const ds=toS(n),A=analyze(),info=A.map.get(n),L=S.logs[ds]||{};
  const N={period:'روز پریود',ovul:'روز تخمک‌گذاری',fertile:'پنجره باروری',pms:'روزهای PMS'};
  const st=info?N[info.t]+(info.pred?' (پیش‌بینی)':''):'';
  const head=`<h2>${fmt(n,true)}</h2><p class="muted small" style="margin-top:-6px">${fmt(n,true,S.cal==='j'?'g':'j')}${st?' • '+st:''}</p>`;
  if(n>todayN){openSheet(head+`<p class="muted">این روز هنوز نرسیده؛ اینجا فقط پیش‌بینی‌ها رو می‌بینی.</p>`);return}
  const inP=inPeriod(n,A),tmp={mood:L.mood||'',sym:new Set(L.symptoms||[]),flow:L.flow||0};
  openSheet(`${head}
    ${inP?`<div class="row sheetbtn"><button class="btn" id="dEnd">${ic('check')}پایان پریود همین روز</button><button class="btn ghost" id="dDel">حذف این پریود</button></div>`:`<button class="btn block sheetbtn" id="dStart">${ic('drop')}پریودم از این روز شروع شد</button>`}
    ${inP?`<h3 style="margin-top:16px">${ic('drop',18)}شدت خونریزی</h3><div class="chips" id="flow">${['کم','متوسط','زیاد'].map((t,i)=>`<button class="chip ${tmp.flow===i+1?'on':''}" data-v="${i+1}">${t}</button>`).join('')}</div>`:''}
    <h3 style="margin-top:16px">${ic('happy',18)}حال و هوا</h3><div class="chips" id="moods">${MOODS.map(([k,t])=>`<button class="chip ${tmp.mood===k?'on':''}" data-v="${k}">${faceBtn(k,t)}</button>`).join('')}</div>
    <h3 style="margin-top:12px">${ic('pulse',18)}علائم</h3><div class="chips" id="syms">${SYM.map(s=>`<button class="chip ${tmp.sym.has(s)?'on':''}" data-v="${s}">${s}</button>`).join('')}</div>
    <h3 style="margin-top:12px">${ic('pencil',18)}یادداشت</h3><textarea id="dNote" placeholder="هرچی دلت می‌خواد...">${(L.note||'').replace(/</g,'&lt;')}</textarea>
    <button class="btn block sheetbtn" id="dSave">${ic('check')}ذخیره</button>`);
  const tog=(id,fn)=>$('#'+id)&&$('#'+id).addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)fn(c)});
  tog('moods',c=>{tmp.mood=tmp.mood===c.dataset.v?'':c.dataset.v;$$('#moods .chip').forEach(x=>x.classList.toggle('on',x.dataset.v===tmp.mood))});
  tog('syms',c=>{const v=c.dataset.v;tmp.sym.has(v)?tmp.sym.delete(v):tmp.sym.add(v);c.classList.toggle('on')});
  tog('flow',c=>{const v=+c.dataset.v;tmp.flow=tmp.flow===v?0:v;$$('#flow .chip').forEach(x=>x.classList.toggle('on',+x.dataset.v===tmp.flow))});
  $('#dSave').onclick=()=>{const o={mood:tmp.mood,symptoms:[...tmp.sym],flow:tmp.flow,note:$('#dNote').value.trim()};
    if(!o.mood&&!o.symptoms.length&&!o.flow&&!o.note)delete S.logs[ds];else S.logs[ds]=o;save();buzz();closeSheet();toast('ذخیره شد');render()};
  if($('#dStart'))$('#dStart').onclick=()=>{if(addStart(n)){closeSheet();render()}};
  if($('#dEnd'))$('#dEnd').onclick=()=>{endAt(n);closeSheet();render()};
  if($('#dDel'))$('#dDel').onclick=async()=>{if(await ask('این پریود حذف بشه؟')){S.periods=S.periods.filter(x=>x!==inP);save();toast('حذف شد');render()}};
}
function openAddPast(){
  openSheet(`<h2>ثبت پریود</h2><p class="muted small">تاریخ شروع پریودت رو انتخاب کن.</p>${dateField('pd',todayN-S.plen)}
    <div class="setrow" style="margin-top:8px"><span>طول پریود (روز)</span>${stepper('plen',2,10)}</div>
    <button class="btn block sheetbtn" id="pdOk">${ic('check')}ثبت</button>`);
  $('#pdOk').onclick=()=>{const n=readDate('pd'),e=n+S.plen-1;
    if(addStart(n,true)){const p=S.periods.find(x=>x.start===toS(n));if(e<todayN)p.end=toS(e);save();closeSheet();buzz();toast('ثبت شد');render()}};
}
function openThemes(){
  openSheet(`<h2>انتخاب تم</h2><div class="themes">${Object.entries(THEMES).map(([k,t])=>`<button class="thm ${S.theme===k?'on':''}" data-act="pickTheme" data-k="${k}"><div class="sw">${t.c.map(c=>`<i style="background:${c}"></i>`).join('')}</div><b>${t.n}</b></button>`).join('')}</div>
  <div style="margin-top:14px">${modeSeg(true)}</div>`);
}
function openPin(){
  openSheet(`<h2>قفل ۴ رقمی</h2><p class="muted small">یه رمز ۴ رقمی انتخاب کن و یادت بمونه.</p><input id="pin" type="password" inputmode="numeric" maxlength="4" placeholder="••••" style="text-align:center;letter-spacing:.6em;font-size:1.4rem"><button class="btn block sheetbtn" id="pinOk">ذخیره</button>`);
  $('#pinOk').onclick=()=>{const v=$('#pin').value;if(!/^\d{4}$/.test(v)){toast('دقیقاً ۴ رقم');return}S.pin=hash(v);save();closeSheet();toast('قفل فعال شد');render()};
}
function showLock(){
  const l=$('#lock');l.hidden=false;
  l.innerHTML=`<div class="wl"><div class="card"><div class="badge">${ic('lock',30)}</div><h2>سلام ${S.name}</h2><p class="muted">رمزت رو وارد کن</p><input id="lp" type="password" inputmode="numeric" maxlength="4" placeholder="••••" style="letter-spacing:.6em"><button class="btn block" id="lo">ورود</button></div></div>`;
  const go=()=>{if(hash($('#lp').value)===S.pin){l.hidden=true;render()}else{const c=$('#lock .card');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#lp').value=''}};
  $('#lo').onclick=go;$('#lp').addEventListener('keydown',e=>{if(e.key==='Enter')go()});
}
