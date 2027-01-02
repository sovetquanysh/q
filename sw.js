// Убирает старый кэш симулятора и отключает себя
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>k.startsWith('plast-')).map(k=>caches.delete(k))))
    .then(()=>self.registration.unregister())
    .then(()=>self.clients.matchAll({type:'window'}))
    .then(list=>list.forEach(c=>c.navigate(c.url)))
));
