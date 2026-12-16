const cacheName="mi-nutricion-v2";
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(["./","./index.html","./manifest.webmanifest","./icon.png"]))));
self.addEventListener("fetch",event=>{
 if(event.request.method==="GET" && event.request.url.startsWith(self.registration.scope))
 event.respondWith(caches.open(cacheName).then(cache=>cache.match(event.request)).then(hit=>hit||fetch(event.request)));
});

self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('install',()=>self.skipWaiting());