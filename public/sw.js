// During the pause, do not serve old cached directory pages.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(fetch(event.request).catch(() => new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>EcuaCasa</title></head><body><main><h1>EcuaCasa</h1><h2>Servicio temporalmente en pausa</h2><p>El directorio y las solicitudes de servicios están temporalmente en pausa. No estamos aceptando nuevas solicitudes de servicios.</p><section lang="en"><h2>Service temporarily paused</h2><p>The directory and service requests are temporarily paused. We are not accepting new service requests.</p></section></main></body></html>`, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } })));
});
