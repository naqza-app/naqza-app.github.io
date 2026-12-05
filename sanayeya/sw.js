const CACHE='sanayey-v18';
const ASSETS=['./','./index.html','./assets-1.js?v=18','./assets-2.js?v=18','./assets-3.js?v=18','./assets-4.js?v=18','./assets-5.js?v=18','./assets-6.js?v=18','./assets-7.js?v=18','./assets-8.js?v=18','./icons3d.js?v=18','./app.js?v=18','./leaflet.js?v=18','./leaflet.css?v=18','./marker-icon.png','./marker-icon-2x.png','./marker-shadow.png','./style.css?v=18','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put('./index.html',c));return res}).catch(()=>caches.match('./index.html').then(h=>h||caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c))}return res}).catch(()=>hit)));
});
