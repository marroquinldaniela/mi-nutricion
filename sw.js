const cacheName="mi-nutricion-v1";
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(["./","./index.html","./manifest.webmanifest","./icon.png"]))));
self.addEventListener("fetch",event=>{
 if(event.request.method==="GET" && event.request.url.startsWith(self.registration.scope))
 event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)));
});
