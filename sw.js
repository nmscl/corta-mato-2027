/* Funciona sem internet: procura primeiro na rede e, se falhar, usa a última cópia guardada. */
const CACHE='corta-mato-copia-2027.4.0',FICHEIROS=['index.html','resultados.html','leitor.html','fita.html','consentimentos.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHEIROS)));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('corta-mato-copia-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const base=new URL('./',self.registration.scope).href,nome=u.href.split('?')[0].slice(base.length)||'index.html';
 if(!FICHEIROS.includes(nome))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copia=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(nome,copia)));}return r;}).catch(()=>caches.open(CACHE).then(c=>c.match(nome)).then(r=>r||Response.error())));
});
