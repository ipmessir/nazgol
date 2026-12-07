/* تنظیمات */
function renderMateRow(){
  const m=loadMate();if(!m)return'';
  const {p}=mateSummary(m);
  return `<div class="info" style="margin-top:10px"><small>${ic('eye',15)}چرخه‌ی ${m.name||'یه نفر'}</small><b>${PH[p.k]?PH[p.k].t:''}</b></div>
    <div class="row" style="margin-top:8px"><button class="btn danger" data-act="mateDrop">${ic('trash',16)}حذف این اشتراک</button></div>`;
}
function renderSet(){
  const seg=(key,arr)=>`<div class="seg3">${arr.map(([k,t])=>`<button class="${S[key]===k?'on':''}" data-act="set${key==='cal'?'Cal':'Mode'}" data-k="${k}">${t}</button>`).join('')}</div>`;
  $('#tab-set').innerHTML=`<div class="card"><h3>${ic('user',18)}پروفایل</h3>
    <div class="row" style="align-items:center;flex-wrap:nowrap"><input id="nm" value="${S.name.replace(/"/g,'&quot;')}" maxlength="20"><button class="btn" data-act="saveName" style="flex:0 0 auto">ذخیره</button></div></div>
  <div class="card"><h3>${ic('palette',18)}ظاهر</h3>
    <div class="setrow"><span>تم</span><button class="btn ghost" data-act="themes"><span class="dot" style="background:${THEMES[S.theme].c[0]};margin:0"></span>${THEMES[S.theme].n}</button></div>
    <div class="setrow"><span>حالت</span>${modeSeg()}</div>
    <div class="setrow"><span>تقویم</span>${seg('cal',[['j','شمسی'],['g','میلادی']])}</div></div>
  <div class="card"><h3>${ic('moon',18)}چرخه (مقدار پیش‌فرض)</h3>
    <p class="muted small">وقتی دو یا چند پریود ثبت کنی، میانگین واقعی خودت جایگزین می‌شه.</p>
    <div class="setrow"><span>طول چرخه</span>${stepper('cycle',20,45)}</div><div class="setrow"><span>طول پریود</span>${stepper('plen',2,10)}</div>
    <div class="setrow"><span>فاز لوتئال</span>${stepper('luteal',10,16)}</div><div class="setrow"><span>روزهای PMS</span>${stepper('pms',2,10)}</div></div>
  <div class="card"><h3>${ic('bell',18)}یادآوری روزانه</h3>
    <p class="muted small">ساعت ۲۳:۵۵ هر روز، اگه هنوز حالتو ثبت نکرده باشی، هم تو خود برنامه و هم (در صورت اجازه) با اعلان گوشی یادت می‌ندازه.</p>
    <div class="setrow"><span>یادآوری ساعت ۲۳:۵۵</span><button class="btn ${S.remind?'':'ghost'}" data-act="remindToggle">${ic(S.remind?'check':'bell',16)}${S.remind?'فعاله':'غیرفعاله'}</button></div>
    ${S.remind&&'Notification' in window&&Notification.permission==='denied'?'<p class="muted small">اعلان گوشی رو قبلاً رد کرده‌ای؛ از تنظیمات مرورگر/آیفون باید دوباره اجازه بدی.</p>':''}</div>
  <div class="card"><h3>${ic('share',18)}اشتراک‌گذاری</h3>
    <p class="muted small">یه کد و رمز می‌سازی و خودت، فقط به هر کی خواستی، می‌دیش. بدون کد و رمز هیچ‌کس چیزی نمی‌بینه؛ لحظه‌به‌لحظه هم رد و بدل نمی‌شه، هر وقت خواستی کد تازه می‌سازی.</p>
    <div class="row"><button class="btn ghost" data-act="shareMake">${ic('share',17)}ساخت کد برای یه نفر</button><button class="btn ghost" data-act="shareOpen">${ic('eye',17)}دیدن کدی که برام فرستادن</button></div>
    ${renderMateRow()}</div>
  <div class="card"><h3>${ic('shield',18)}حریم خصوصی</h3>
    <p class="muted small">همه اطلاعات فقط توی همین مرورگر ذخیره می‌شه و هیچ‌جا ارسال نمی‌شه. قفل زیر یه پوشش ساده‌ست، رمزنگاری نیست.</p>
    <div class="row"><button class="btn ghost" data-act="setPin">${ic('lock',17)}${S.pin?'تغییر قفل':'قفل ۴ رقمی'}</button>${S.pin?'<button class="btn ghost" data-act="rmPin">برداشتن قفل</button>':''}</div></div>
  <div class="card"><h3>${ic('save',18)}پشتیبان</h3>
    <div class="row"><button class="btn ghost" data-act="export">${ic('down',17)}گرفتن فایل</button><button class="btn ghost" data-act="import">${ic('up',17)}بازگردانی</button></div>
    <input type="file" id="imp" accept="application/json" hidden>
    <button class="btn danger block" style="margin-top:12px" data-act="reset">${ic('trash',17)}پاک کردن همه اطلاعات</button></div>`;
}
