// Offline support: the page from the network when it can, everything else from cache.
// The cloud forecast is kept by the page (localStorage), so the last one shows offline.
// Bump CACHE when files are added or removed.
const CACHE = 'night-v1';
const FILES = [
    './',
    'index.html',
    'manifest.webmanifest',
    'sky-data.js',
    'lights.png',
    'icons/icon.svg',
    'icons/icon-180.png',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'fonts/TAYRugPull.otf',
    'fonts/LumiosTypewriter-Old.ttf'
];

self.addEventListener('install', event => {
    // Straight from the server, not the browser's short-term cache, so a new version never
    // saves an old copy of a file (GitHub lets browsers keep files for ten minutes)
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))));
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        // All the apps share one origin (mgilvryallen.github.io), so only clear this app's old caches
        caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('night-') && key !== CACHE).map(key => caches.delete(key))))
    );
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    // Only this app's own files; the forecast and place search go straight to the network
    if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;

    // The page itself comes from the network first, so a new version shows on the next open.
    // Offline, on wifi that goes nowhere, or on a signal too slow to answer in 3s, the cached copy opens.
    if (event.request.mode === 'navigate') {
        event.respondWith(
            caches.open(CACHE).then(cache => {
                const fresh = fetch(event.request).then(response => {
                    if (!response.ok || response.redirected) throw new Error('not the page');
                    cache.put(event.request, response.clone());
                    return response;
                });
                const cached = () => cache.match(event.request, { ignoreSearch: true }).then(hit => hit || fetch(event.request));
                const slow = new Promise(resolve => setTimeout(resolve, 3000)).then(cached);
                return Promise.race([fresh.catch(cached), slow]);
            })
        );
        return;
    }

    // Everything else (star catalogue, light map, fonts, icons) from the cache, refreshed in the background
    event.respondWith(
        caches.open(CACHE).then(cache =>
            cache.match(event.request, { ignoreSearch: true }).then(cached => {
                const fresh = fetch(event.request).then(response => {
                    if (response.ok) cache.put(event.request, response.clone());
                    return response;
                }).catch(() => cached);
                return cached || fresh;
            })
        )
    );
});
