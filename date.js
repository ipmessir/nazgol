/* ---------- تاریخ ---------- */
//<jal
function g2j(gy,gm,gd){var g_d_m=[0,31,59,90,120,151,181,212,243,273,304,334];var gy2=(gm>2)?(gy+1):gy;var days=355666+(365*gy)+~~((gy2+3)/4)-~~((gy2+99)/100)+~~((gy2+399)/400)+gd+g_d_m[gm-1];var jy=-1595+(33*~~(days/12053));days%=12053;jy+=4*~~(days/1461);days%=1461;if(days>365){jy+=~~((days-1)/365);days=(days-1)%365}var jm=(days<186)?1+~~(days/31):7+~~((days-186)/30);var jd=1+((days<186)?(days%31):((days-186)%30));return [jy,jm,jd]}
function j2g(jy,jm,jd){jy+=1595;var days=-355668+(365*jy)+(~~(jy/33))*8+~~(((jy%33)+3)/4)+jd+((jm<7)?(jm-1)*31:((jm-7)*30)+186);var gy=400*~~(days/146097);days%=146097;if(days>36524){gy+=100*~~(--days/36524);days%=36524;if(days>=365)days++}gy+=4*~~(days/1461);days%=1461;if(days>365){gy+=~~((days-1)/365);days=(days-1)%365}var gd=days+1;var sal_a=[0,31,((gy%4==0&&gy%100!=0)||(gy%400==0))?29:28,31,30,31,30,31,31,30,31,30,31];var gm;for(gm=0;gm<13;gm++){var v=sal_a[gm];if(gd<=v)break;gd-=v}return [gy,gm,gd]}
//</jal
const JM=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const GM=['ژانویه','فوریه','مارس','آوریل','مه','ژوئن','ژوئیه','اوت','سپتامبر','اکتبر','نوامبر','دسامبر'];
const WD=['ش','ی','د','س','چ','پ','ج'];
const MN=c=>c==='j'?JM:GM;
const toN=s=>{const [y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const toS=n=>{const t=new Date(n*864e5);return t.getUTCFullYear()+'-'+pad(t.getUTCMonth()+1)+'-'+pad(t.getUTCDate())};
const calcToday=()=>{const d=new Date();return toN(d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()))};
let todayN=calcToday();
const parts=(n,cal)=>{const g=toS(n).split('-').map(Number);return cal==='j'?g2j(g[0],g[1],g[2]):g};
const fromParts=(y,m,d,cal)=>{if(cal==='j'){const g=j2g(y,m,d);return toN(g[0]+'-'+pad(g[1])+'-'+pad(g[2]))}return toN(y+'-'+pad(m)+'-'+pad(d))};
const mlen=(y,m,cal)=>(m===12?fromParts(y+1,1,1,cal):fromParts(y,m+1,1,cal))-fromParts(y,m,1,cal);
const dow=n=>(new Date(n*864e5).getUTCDay()+1)%7;
const fmt=(n,yr,cal=S.cal)=>{const [y,m,d]=parts(n,cal);return fa(d)+' '+MN(cal)[m-1]+(yr?' '+fa(y):'')};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;

