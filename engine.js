/* ---------- محاسبات ---------- */
function analyze(){
  const P=[...S.periods].sort((a,b)=>a.start<b.start?-1:a.start>b.start?1:0);
  const starts=P.map(p=>toN(p.start));
  const diffs=[];for(let i=1;i<starts.length;i++){const d=starts[i]-starts[i-1];if(d>=15&&d<=60)diffs.push(d)}
  const rec=diffs.slice(-6);
  const cycle=rec.length?Math.round(mean(rec)):S.cycle;
  const lens=P.filter(p=>p.end).map(p=>toN(p.end)-toN(p.start)+1).filter(l=>l>=1&&l<=15).slice(-6);
  const plen=lens.length?Math.round(mean(lens)):S.plen;
  const map=new Map(),pri={period:4,ovul:3,fertile:2,pms:1};
  const mark=(n,t,pred)=>{const c=map.get(n);if(!c||pri[t]>pri[c.t])map.set(n,{t,pred})};
  P.forEach((p,i)=>{const s=starts[i],e=p.end?toN(p.end):s+plen-1;for(let n=s;n<=e;n++)mark(n,'period',!p.end&&n>todayN)});
  const all=starts.slice();
  if(starts.length){const l=starts[starts.length-1];for(let k=1;k<=12;k++)all.push(l+k*cycle)}
  for(let i=starts.length;i<all.length;i++)for(let j=0;j<plen;j++)mark(all[i]+j,'period',true);
  for(let i=0;i<all.length-1;i++){
    const s0=all[i],s1=all[i+1];if(s1-s0>60)continue;
    const ov=s1-S.luteal;if(ov<=s0+1)continue;
    for(let d=ov-5;d<=ov+1;d++)if(d>s0)mark(d,d===ov?'ovul':'fertile',d>todayN);
    for(let d=s1-S.pms;d<s1;d++)if(d>s0)mark(d,'pms',d>todayN);
  }
  const last=starts.length?starts[starts.length-1]:null;
  return {P,starts,cycle,plen,map,last,next:last!==null?last+cycle:null,diffs};
}
function phase(a){
  if(a.last===null||todayN<a.last)return {k:'none'};
  const t=todayN,day=t-a.last+1,info=a.map.get(t),ov=a.next-S.luteal;
  let k;
  if(info&&info.t==='period'&&!info.pred)k='period';
  else if(t>=a.next)k='late';
  else if(t===ov)k='ovul';
  else if(t>=ov-5&&t<=ov+1)k='fertile';
  else if(t>=a.next-S.pms)k='pms';
  else if(t<ov-5)k='fol';
  else k='lut';
  return {k,day,ov};
}
const upc=(n,c)=>n<todayN?n+c*Math.ceil((todayN-n)/c):n;
function inPeriod(n,A){return S.periods.find(p=>{const s=toN(p.start),e=p.end?toN(p.end):s+A.plen-1;return n>=s&&n<=e})}

