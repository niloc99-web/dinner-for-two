// Newest page when online, last saved page when the store has no signal.
const NAME='dinner-1',FILES=['./','index.html','sync.js','config.js','manifest.webmanifest','icon-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
