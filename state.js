const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const FA='۰۱۲۳۴۵۶۷۸۹',fa=n=>String(n).replace(/\d/g,d=>FA[d]);
const pad=n=>String(n).padStart(2,'0');
const KEY='nazgol_v1';
const defaults=()=>({name:'',theme:'pastel',mode:'auto',cal:'j',cycle:28,plen:5,luteal:14,pms:5,periods:[],logs:{},pin:'',remind:false,remindAt:[23,55],notifiedDate:''});
let S=defaults();
function load(){try{const r=localStorage.getItem(KEY);if(r){S=Object.assign(defaults(),JSON.parse(r));migrate()}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const hash=s=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(36)};

const OLDMOOD={'😊':'happy','🥰':'love','😌':'calm','🤪':'energy','😴':'tired','😢':'sad','😡':'angry','😰':'anxious'};
function migrate(){Object.values(S.logs||{}).forEach(l=>{if(l&&OLDMOOD[l.mood])l.mood=OLDMOOD[l.mood]})}
