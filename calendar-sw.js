// Legacy Calendar Saver service worker cleanup: unregister and remove its old cache.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("saver-calendar")).map(k=>caches.delete(k)));await self.registration.unregister();const clients=await self.clients.matchAll({type:"window"});for(const client of clients)client.navigate(client.url).catch(()=>{});})()));
