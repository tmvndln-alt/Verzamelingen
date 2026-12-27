// Verhuisd naar /Vondsten-Hans/: deze oude versie ruimt zichzelf op.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
