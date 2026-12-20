// Minimalny service worker: wymagany, by przeglądarki na PC pokazały instalację. Nic nie cache'uje, więc zawsze działa najnowsza wersja.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
