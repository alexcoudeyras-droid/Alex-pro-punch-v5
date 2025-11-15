self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("alex-pro-punch").then(cache => {
      return cache.addAll([
        "./alex-pro-punch.html"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});