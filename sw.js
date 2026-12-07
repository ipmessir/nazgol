/* سرویس‌ورکر: آفلاین‌شدن + کش فونت (اول از کش، بعد به‌روزرسانی در پس‌زمینه) */
const C='nazgol-v6';
const FILES=['./','index.html','manifest.webmanifest','themes.css','base.css','components.css',
'state.js','date.js','engine.js','actions.js','tips.js','content.js',
'kit.js','share.js','home.js','calendar.js','stats.js','settings.js','sheets.js','notify.js','matecal.js','onboarding.js','app.js',
'icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit||caches.match('index.html'));
    return hit||net;
  }));
});
