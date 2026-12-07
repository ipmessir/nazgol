/* آیکون‌های وکتوری و ابزارهای مشترک رابط */
const FACE='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z';
const ICON={
home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
cal:'M7 3v3M17 3v3M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16',
chart:'M5 20v-9M12 20V4M19 20v-6',
sliders:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4v6M9 14v6',
moon:'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4',
palette:'M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.2-1.6-.4-1 .2-2.2 1.4-2.2H17a4 4 0 0 0 4-4C21 7 17 3 12 3zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01',
drop:'M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z',
check:'M5 12.5 9.5 17 19 7.5',
pencil:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
plus:'M12 5v14M5 12h14',minus:'M5 12h14',
trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6',
lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
down:'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14',up:'M12 15V4M7.5 8.5 12 4l4.5 4.5M5 20h14',
chevL:'M15 5l-7 7 7 7',chevR:'M9 5l7 7-7 7',x:'M6 6l12 12M18 6 6 18',
sparkle:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z',
sprout:'M5 19c0-8 5-13 14-14 0 9-5 14-13 14zM5 19l7-7',
flower:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 9C10 6 11 3 12 3s2 3 0 6zM12 15c2 3 1 6 0 6s-2-3 0-6zM9 12c-3 2-6 1-6 0s3-2 6 0zM15 12c3-2 6-1 6 0s-3 2-6 0z',
clock:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
heart:'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
refresh:'M20 11a8 8 0 0 0-14-4M4 4v4h4M4 13a8 8 0 0 0 14 4M20 20v-4h-4',
target:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
save:'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6',
pulse:'M3 12h4l3-7 4 14 3-7h4',
bolt:'M13 3 5 13h6l-1 8 8-10h-6z',
share:'M7 10v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8M9 6l3-3 3 3M12 3v12',
copy:'M8 8h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zM5 16H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
bell:'M6 10a6 6 0 1 1 12 0c0 4 1.5 5.5 2 6H4c.5-.5 2-2 2-6zM10 19a2 2 0 0 0 4 0',
happy:FACE+'M9 10h.01M15 10h.01M8.5 14c1 2.2 6 2.2 7 0',
calm:FACE+'M8 10.5q1-1.3 2 0M14 10.5q1-1.3 2 0M9 14.5c1.4 1.2 4.6 1.2 6 0',
tired:FACE+'M8 10h2.5M13.5 10H16M10 15.5h4',
sad:FACE+'M9 10h.01M15 10h.01M8.5 16c1-2 6-2 7 0',
angry:FACE+'M8 9l3 1.5M16 9l-3 1.5M8.5 16.2c1-1.7 6-1.7 7 0',
anxious:FACE+'M9 10h.01M15 10h.01M8.5 15.5q1.4-1.4 2.8 0t2.7 0'};
ICON.love=ICON.heart;ICON.energy=ICON.bolt;
const ic=(n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/* تاس اختصاصی: شکل تاس با همون تعداد خال خودش */
const PIPS={1:[[12,12]],2:[[8,8],[16,16]],3:[[8,8],[12,12],[16,16]],4:[[8,8],[16,8],[8,16],[16,16]],5:[[8,8],[16,8],[12,12],[8,16],[16,16]],6:[[8,7.5],[16,7.5],[8,12],[16,12],[8,16.5],[16,16.5]]};
const diceSvg=(n,s=22)=>`<svg class="i f dice" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="6" fill="none" stroke="currentColor" stroke-width="1.9"/>${PIPS[n].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.7"/>`).join('')}</svg>`;

const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2200)}

/* تم */
const mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
const resolvedMode=()=>S.mode==='auto'?(mq&&mq.matches?'dark':'light'):S.mode;
function applyTheme(){
  const h=document.documentElement;h.dataset.theme=S.theme;h.dataset.mode=resolvedMode();
  const b=$('#btnMode');if(b)b.innerHTML=ic(resolvedMode()==='dark'?'sun':'moon');
  const m=$('meta[name=theme-color]');if(m)m.content=getComputedStyle(h).getPropertyValue('--bg').trim();
}

/* شیت */
function openSheet(html){const s=$('#sheet');s.classList.remove('closing');s.innerHTML=`<div class="box"><div class="grab"></div><button class="x" data-act="close" aria-label="بستن">${ic('x',16)}</button>${html}</div>`;s.classList.add('open')}
function closeSheet(){const s=$('#sheet');if(!s.classList.contains('open'))return;s.classList.add('closing');setTimeout(()=>{s.classList.remove('open','closing');s.innerHTML=''},200)}
function ask(msg,ok='بله'){return new Promise(res=>{openSheet(`<h3 style="font-size:1.1rem">${msg}</h3><div class="row sheetbtn"><button class="btn danger" id="askY">${ok}</button><button class="btn ghost" id="askN">نه، بی‌خیال</button></div>`);$('#askY').onclick=()=>{closeSheet();res(true)};$('#askN').onclick=()=>{closeSheet();res(false)}})}

/* فرم‌ها */
function dateField(id,n){
  const [y,m,d]=parts(n,S.cal),cy=parts(todayN,S.cal)[0];let ys='',ms='',ds='';
  for(let i=cy;i>=cy-3;i--)ys+=`<option value="${i}" ${i===y?'selected':''}>${fa(i)}</option>`;
  MN(S.cal).forEach((x,i)=>ms+=`<option value="${i+1}" ${i+1===m?'selected':''}>${x}</option>`);
  for(let i=1;i<=31;i++)ds+=`<option value="${i}" ${i===d?'selected':''}>${fa(i)}</option>`;
  return `<div class="dpick" id="${id}"><select data-k="d">${ds}</select><select data-k="m">${ms}</select><select data-k="y">${ys}</select></div>`;
}
function readDate(id){const r=$('#'+id),g=k=>+$(`[data-k=${k}]`,r).value,y=g('y'),m=g('m');return fromParts(y,m,Math.min(g('d'),mlen(y,m,S.cal)),S.cal)}
const stepper=(key,min,max)=>`<div class="step" data-key="${key}" data-min="${min}" data-max="${max}"><button data-act="stepdn" aria-label="کم">${ic('minus',16)}</button><b>${fa(S[key])}</b><button data-act="stepup" aria-label="زیاد">${ic('plus',16)}</button></div>`;
const modeSeg=(sheet)=>`<div class="seg3">${[['light','sun','روشن'],['dark','moon','تاریک'],['auto','sparkle','خودکار']].map(([k,i,t])=>`<button class="${S.mode===k?'on':''}" data-act="setMode" data-k="${k}" ${sheet?'data-sheet="1"':''}>${ic(i,15)}${t}</button>`).join('')}</div>`;
