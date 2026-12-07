/* یادآوری روزانه: کارت کوچیک داخل برنامه + اعلان سیستمی (اختیاری) */
let _remindDismissed='';
function isDue(){
  const t=new Date(),[h,m]=S.remindAt;
  return t.getHours()>h||(t.getHours()===h&&t.getMinutes()>=m);
}
function todayLogged(){const l=S.logs[toS(todayN)];return !!(l&&l.mood)}
function fireOSNotification(){
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  try{
    const n=new Notification('نازگل',{body:`${S.name?S.name+' جان، ':''}امروز حالت چطور بود؟`,icon:'icon-192.png',tag:'nazgol-daily'});
    n.onclick=()=>{window.focus();openDay(todayN)};
  }catch(e){}
}
function checkRemind(){
  if(!S.remind||todayLogged())return;
  const key=toS(todayN);
  if(!isDue())return;
  if(S.notifiedDate!==key){S.notifiedDate=key;save();fireOSNotification()}
  if(_remindDismissed!==key)showRemindCard();
}
function showRemindCard(){
  const el=$('#remind');if(!el||el.classList.contains('show'))return;
  el.innerHTML=`<div class="rc">
    <div class="rc-top"><span>${ic('bell',16)}${S.name?S.name+' جان، ':''}امروز حالت چطور بود؟</span><button data-act="remindClose" aria-label="بستن">${ic('x',14)}</button></div>
    <div class="chips">${MOODS.map(([k,t])=>`<button class="chip" data-act="remindMood" data-k="${k}">${ic(k,16)}${t}</button>`).join('')}</div></div>`;
  el.classList.add('show');
}
function hideRemindCard(){const el=$('#remind');el.classList.remove('show');setTimeout(()=>el.innerHTML='',200)}
async function enableRemind(){
  if('Notification' in window&&Notification.permission==='default'){try{await Notification.requestPermission()}catch(e){}}
  S.remind=true;save();toast('یادآوری ساعت ۲۳:۵۵ فعال شد');renderSet();
}
function disableRemind(){S.remind=false;save();hideRemindCard();renderSet()}
setInterval(checkRemind,20000);
