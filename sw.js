// A simple service worker to allow installation
self.addEventListener('install', (event) => {
    console.log('Service Worker Installed');
});

self.addEventListener('fetch', (event) => {
    // This allows the app to fetch your live Google API data
});