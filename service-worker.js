/* Banco Elettronico — Realizzata da Piergiorgio Picciau */
const CACHE='banco-elettronico-v1.5.4';
const ASSETS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','kit/indice.json','kit/01-lampada-crepuscolare.json','kit/02-frigorifero-bluetooth.json','kit/03-termostato-ventola.json','kit/04-alimentatore-stabilizzato.json','kit/05-quadro-led-animale.json','kit/06-cassaforte-tastiera.json','kit/07-antifurto-chiavetta.json','kit/08-controllo-motore.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);const fresh=url.pathname.endsWith('/')||url.pathname.endsWith('index.html')||url.pathname.endsWith('indice.json');
 if(fresh){e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))}
 else{e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r})))}});
