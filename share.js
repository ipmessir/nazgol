/* اشتراک‌گذاری: یه کد دستی که فقط خود کاربر تصمیم می‌گیره کی بسازه و برای کی بفرسته */
const MKEY='nazgol_mate';
const xor=(s,k)=>{let o='';for(let i=0;i<s.length;i++)o+=String.fromCharCode(s.charCodeAt(i)^k.charCodeAt(i%k.length));return o};
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
function makeShareCode(pin){
  const payload={v:1,name:S.name,periods:S.periods,cycle:S.cycle,plen:S.plen,luteal:S.luteal,pms:S.pms,at:toS(todayN)};
  const raw=b64e(xor(JSON.stringify(payload),pin));
  return raw.match(/.{1,4}/g).join('-');
}
function readShareCode(code,pin){
  try{
    const raw=code.replace(/[\s-]/g,'');
    const obj=JSON.parse(xor(b64d(raw),pin));
    if(obj.v!==1||!Array.isArray(obj.periods))return null;
    return obj;
  }catch(e){return null}
}
function loadMate(){try{const r=localStorage.getItem(MKEY);return r?JSON.parse(r):null}catch(e){return null}}
function saveMate(obj){try{localStorage.setItem(MKEY,JSON.stringify(obj))}catch(e){}}
function clearMate(){try{localStorage.removeItem(MKEY)}catch(e){}}
function mateSummary(m){
  const backup=S;S=Object.assign(defaults(),m);
  const a=analyze(),p=phase(a);S=backup;
  return {a,p};
}
