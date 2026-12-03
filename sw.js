// MiniRetail - service worker minimal (syarat "Install app" di Chrome).
// Tidak menyimpan data apa pun; semua tetap diambil online.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* biarkan browser yang mengambil */ });
