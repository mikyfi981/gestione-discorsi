const CACHE='gestione-discorsi-shell-v16';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gestione-discorsi-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const u=new URL(event.request.url);if(u.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){
  event.respondWith(fetch(event.request).then(resp=>{const c=resp.clone();caches.open(CACHE).then(x=>x.put(event.request,c));return resp}).catch(()=>caches.match(event.request).then(x=>x||caches.match('./index.html'))));return;
 }
 event.respondWith(caches.match(event.request).then(x=>x||fetch(event.request).then(resp=>{const c=resp.clone();caches.open(CACHE).then(y=>y.put(event.request,c));return resp})));
});
