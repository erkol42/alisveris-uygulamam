
self.addEventListener('push', function(event) {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: 'Alışverişim', body: 'Listenizde değişiklik yapıldı.' };
  }

  event.waitUntil(
    self.registration.showNotification(data.title || 'Alışverişim', {
      body: data.body || 'Listenizde değişiklik yapıldı.',
      icon: '/alisveris-uygulamam/icon.png',
      badge: '/alisveris-uygulamam/icon.png'
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/alisveris-uygulamam/')
  );
});
