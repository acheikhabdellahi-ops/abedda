/* Hors connexion : répond depuis le téléphone, puis met à jour en arrière-plan. */
const C='leouin-v14',F=['./','index.html','contenu.js','contenu-3as.js','contenu-4as.js','animations.js','animations2.js','plus-1as.js','plus-2as.js','plus-3as.js','plus-4as.js','plus-7d.js','livres.js','cahier-i1.js','couv-i1.jpg','cahier-t1.js','couv-t1.jpg','cahier-p2.js','couv-p2.jpg','cahier-t2.js','couv-t2.jpg','cahier-i2.js','couv-i2.jpg','cahier-t3.js','couv-t3.jpg','cahier-i3.js','couv-i3.jpg','videos.js','simulations.js','figures.js','resumes.js','couv-m3.jpg','couv-m4.jpg','couv-p3.jpg','couv-p4.jpg','katex.js','katex.css','manifest.json','logo.png','prof.jpg','cachet.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('leouin-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin||q.url.includes('.mp4')||q.headers.has('range'))return; /* vidéos : lues en ligne */
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(q,{ignoreSearch:true});
  if(hit&&q.url.endsWith('.bin'))return hit; /* livres : gardés sur le téléphone */
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(q,r.clone());return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
