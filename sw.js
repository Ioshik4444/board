/* Службовий файл: без нього Chrome не пропонує «Встановити застосунок».
   Нічого не кешує — дашборд завжди береться свіжий. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<meta charset="utf-8"><body style="background:#0e1316;color:#dde5ea;font:16px sans-serif;padding:40px">Немає зв’язку. Спробуйте пізніше.</body>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
