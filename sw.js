// Uloží aplikaci do telefonu, aby běžela bez internetu. S internetem se vždy načte nejnovější verze.
const V='joga-e5bb7ad4',A=['./', 'manifest.webmanifest', 'ikona-180.png', 'ikona-192.png', 'ikona-512.png', 'figtree-latin-ext.woff2', 'figtree-latin.woff2', 'gabarito-latin-ext.woff2', 'gabarito-latin.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('joga-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){const net=fetch(q,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',k)));return r});
  const old=()=>caches.match('./');
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await old()||net));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
