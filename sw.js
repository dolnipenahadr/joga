// Uloží aplikaci do telefonu, aby běžela bez internetu. S internetem se vždy načte nejnovější verze.
// Hlas má vlastní úložiště, aby se s každou úpravou aplikace nestahoval znovu.
const V='joga-c878fa3c',A=['./', 'manifest.webmanifest', 'ikona-180.png', 'ikona-192.png', 'ikona-512.png', 'figtree-latin-ext.woff2', 'figtree-latin.woff2', 'gabarito-latin-ext.woff2', 'gabarito-latin.woff2'],H='hlas-1b60fc40',HA=['nikol.mp3', 'nikol.json'];
const hlas=async()=>{const c=await caches.open(H);for(const u of HA)if(!await c.match(u))await c.add(new Request(u,{cache:'no-cache'}))};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>hlas().catch(()=>{})).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>(x.startsWith('joga-')&&x!==V)||(x.startsWith('hlas-')&&x!==H)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){const net=fetch(q,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',k)));return r});
  const old=()=>caches.match('./');
  e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await old()||net));return}
 if(HA.some(u=>new URL(u,location).href===q.url)){e.respondWith(caches.open(H).then(async c=>await c.match(q)||hlas().then(()=>c.match(q))).then(r=>r||fetch(q)));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q)))});
