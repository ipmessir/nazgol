/* خوش‌آمدگویی */
function showWelcome(){
  const w=$('#welcome');w.hidden=false;
  w.innerHTML=`<div class="wl"><div class="card"><div class="mark" style="width:72px"><img src="logo.svg" alt=""></div><h1>سلام، به نازگل خوش اومدی</h1><p class="muted">اسمت چیه؟</p>
    <input id="wn" maxlength="20" placeholder="اسمتو بنویس..." autocomplete="off">
    <p class="muted small" style="margin:6px 0 0">تم مورد علاقه‌ت:</p>
    <div class="wthemes">${Object.entries(THEMES).map(([k,t])=>`<button class="${S.theme===k?'on':''}" style="background:${t.c[0]}" data-act="wTheme" data-k="${k}" aria-label="${t.n}"></button>`).join('')}</div>
    <button class="btn block" data-act="wNext">ادامه</button>
    <p class="muted small" style="margin-top:14px">همه‌چیز فقط روی همین دستگاه می‌مونه و جایی فرستاده نمی‌شه.</p></div></div>`;
}
function welcomeStep2(){
  $('#welcome').innerHTML=`<div class="wl"><div class="card" style="text-align:right"><div class="center"><div class="badge">${ic('cal',32)}</div><h2>${S.name} جان، یه کم بیشتر بگو</h2></div>
    <p class="muted small">آخرین بار کی پریود شدی؟ (اگه یادت نیست رد کن)</p>${dateField('wd',todayN-S.plen)}
    <div class="setrow"><span>طول معمول چرخه</span>${stepper('cycle',20,45)}</div><div class="setrow"><span>طول معمول پریود</span>${stepper('plen',2,10)}</div>
    <button class="btn block sheetbtn" data-act="wGo">شروع کنیم</button><button class="btn ghost block sheetbtn" data-act="wSkip">بعداً وارد می‌کنم</button></div></div>`;
}
function startApp(){$('#welcome').hidden=true;$('#app').hidden=false;header();setTab('home')}
