const CACHE_NAME = 'webq-cache-v1';
const ASSETS_TO_CACHE = [
    '/',
    '/favicon.ico',
    '/manifest.json'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

self.addEventListener('fetch', event => {
    const url = new URL(event.request.url);
    
    // Only cache GET requests and skip certain routes
    if (event.request.method !== 'GET' || 
        url.pathname.startsWith('/admin') || 
        url.pathname.startsWith('/livewire') || 
        url.pathname.startsWith('/login') || 
        url.pathname.startsWith('/logout')) {
        return;
    }

    // Stale-while-revalidate strategy
    event.respondWith(
        caches.open(CACHE_NAME).then(cache => {
            return cache.match(event.request).then(response => {
                const fetchPromise = fetch(event.request).then(networkResponse => {
                    if (networkResponse.status === 200) {
                        // Only cache http/https requests
                        if (url.protocol === 'http:' || url.protocol === 'https:') {
                            cache.put(event.request, networkResponse.clone());
                        }
                    }
                    return networkResponse;
                }).catch(() => response);

                return response || fetchPromise;
            });
        })
    );
});
