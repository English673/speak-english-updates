const V="sef-pwa-v16";
const SHELL=["./","index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","assets/index-BOrM5yEH.js","assets/style-C5YlKXN5.css"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request; if(r.method!=="GET")return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==="navigate"){e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put("index.html",y));return x}).catch(()=>caches.match("index.html")));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok&&!/\.(mp4|mp3)$/.test(u.pathname)){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})));return}
 if(/podcasts\.json|videos\.json|update\.json/.test(u.pathname)&&u.hostname.endsWith("github.io")){
  e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put(r.url.split("?")[0],y));return x}).catch(()=>caches.match(r.url.split("?")[0])))}
});
