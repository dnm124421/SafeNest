import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching';
import { registerRoute, NavigationRoute } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate, NetworkFirst } from 'workbox-strategies';
import { ExpirationPlugin } from 'workbox-expiration';

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST || []);

// App shell navigation — NetworkFirst with quick fallback to precached index.html
registerRoute(
  new NavigationRoute(
    new NetworkFirst({
      cacheName: 'safenest-pages',
      networkTimeoutSeconds: 4,
    })
  )
);

// Map tiles (CartoDB / OpenStreetMap) — CacheFirst so visited map areas work offline
registerRoute(
  ({ url }) =>
    url.hostname.endsWith('basemaps.cartocdn.com') ||
    url.hostname.endsWith('tile.openstreetmap.org'),
  new CacheFirst({
    cacheName: 'safenest-map-tiles',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 250,
        maxAgeSeconds: 30 * 24 * 60 * 60,
        purgeOnQuotaError: true,
      }),
    ],
  })
);

// Images & Google Fonts: StaleWhileRevalidate
registerRoute(
  ({ request }) => request.destination === 'image' || request.destination === 'font',
  new StaleWhileRevalidate({ cacheName: 'safenest-assets' })
);

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
