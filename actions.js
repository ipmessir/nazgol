/* ثبت و ویرایش پریود */
function addStart(n,silent){
  const A=analyze();
  if(n>todayN){toast('تاریخ آینده رو نمی‌شه ثبت کرد');return false}
  if(inPeriod(n,A)){toast('این روز توی یه پریود ثبت‌شده هست');return false}
  S.periods.forEach(p=>{if(!p.end&&toN(p.start)<n)p.end=toS(Math.min(n-1,toN(p.start)+A.plen-1))});
  S.periods.push({start:toS(n),end:null});
  S.periods.sort((a,b)=>a.start<b.start?-1:1);save();
  if(!silent){buzz();toast('ثبت شد')}
  return true;
}
function endAt(n){
  const p=S.periods.find(p=>{const s=toN(p.start);return n>=s&&n<=s+20&&(!p.end||n<=toN(p.end))});
  if(!p){toast('اول شروع پریود رو ثبت کن');return}
  p.end=toS(n);save();buzz();toast('پایان پریود ثبت شد');
}
