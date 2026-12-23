self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if(e.request.url.indexOf(self.location.origin) === 0){
    e.respondWith(fetch(e.request));
  }
});
