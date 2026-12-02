// Kill switch: xoa toan bo ban cu da luu tren may nguoi dung va tu huy,
// de dien thoai khong con phuc vu ban app cu tu bo nho nua.
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll(); })
      .then(function (clients) {
        clients.forEach(function (c) { if (c.url) c.navigate(c.url); });
      })
  );
});
