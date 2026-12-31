/* Offline: Seite immer frisch holen, ohne Netz die letzte gespeicherte Fassung zeigen */
const C='rezepte-1',BASE=['./','fonts/mono-500.woff2','fonts/mono-600.woff2','fonts/sans-400.woff2','fonts/sans-600.woff2','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
  if(r.mode=='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
      const net=fetch(u.origin+u.pathname,{cache:'no-cache'}).then(x=>{if(x.ok)e.waitUntil(c.put('./',x.clone()));return x});
      if(!old)return net;return Promise.race([net.then(x=>x.ok?x:old),new Promise(k=>setTimeout(()=>k(old),4000))]).catch(()=>old)})());return}
  e.respondWith(caches.open(C).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok)e.waitUntil(c.put(r,x.clone()));return x})))});
