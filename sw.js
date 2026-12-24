// 離線快取：先給已存的版本，背景抓新版，下次開啟生效
const C='icd10-9d8bcfa6';
const FILES=['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('icd10-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),root=new URL(self.registration.scope);
  if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
  const home=e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===root.pathname+'index.html');
  e.respondWith(caches.open(C).then(async c=>{
    const key=home?'index.html':e.request;
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await c.put(key,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
