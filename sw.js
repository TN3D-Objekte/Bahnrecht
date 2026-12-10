// BahnRecht Service Worker
// Beim Update hier hochzählen → Browser lädt alles neu
const CACHE_NAME = 'bahnrecht-v5';
// App copy (bahnrecht.html) lives in its own, unversioned cache so it survives SW updates
// (needed when auto-update is switched off). Settings are written by the page.
const APP_CACHE = 'bahnrecht-app';
const SETTINGS_CACHE = 'bahnrecht-settings';
const CACHE_STATIC = [
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(CACHE_STATIC);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  var keep = [CACHE_NAME, APP_CACHE, SETTINGS_CACHE];
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k){ return keep.indexOf(k) === -1; })
            .map(function(k){ return caches.delete(k); })
      );
    }).then(function(){
      return self.clients.matchAll({ includeUncontrolled: true });
    }).then(function(clients){
      clients.forEach(function(client){
        client.postMessage({ type: 'SW_UPDATED' });
      });
    })
  );
  self.clients.claim();
});

// Auto-update is on unless the page stored {autoUpdate:false}
function autoUpdateOn() {
  return caches.open(SETTINGS_CACHE)
    .then(function(c){ return c.match(new URL('br-settings', self.registration.scope).href); })
    .then(function(r){ return r ? r.json() : { autoUpdate: true }; })
    .then(function(s){ return s.autoUpdate !== false; })
    .catch(function(){ return true; });
}

function appKey(url) {
  return url.split('#')[0].split('?')[0];
}

function fromAppCache(key) {
  return caches.open(APP_CACHE).then(function(c){
    return c.match(key).then(function(hit){
      return hit || c.match(new URL('bahnrecht.html', self.registration.scope).href);
    });
  });
}

// Network first: newest version from GitHub, stored as app copy; offline -> stored copy
function networkFirst(request, key) {
  // no-cache: revalidate with GitHub instead of using the browser's HTTP cache (max-age 600)
  return fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function(response) {
    if (response && response.status === 200) {
      var copy = response.clone();
      caches.open(APP_CACHE).then(function(cache) { cache.put(key, copy); });
    }
    return response;
  }).catch(function() {
    return fromAppCache(key);
  });
}

self.addEventListener('fetch', function(event) {
  if (event.request.method !== 'GET') return;
  var url = event.request.url;
  var sameOrigin = url.indexOf(self.location.origin) === 0;
  // Manual update from the page ("Jetzt aktualisieren") bypasses the service worker
  if (sameOrigin && /[?&]fresh=/.test(url)) return;
  var path = new URL(url).pathname;
  var isHTML = sameOrigin && (event.request.mode === 'navigate' || /\.html$/.test(path) || /\/$/.test(path));

  if (isHTML) {
    var key = appKey(url);
    event.respondWith(
      autoUpdateOn().then(function(on) {
        if (on) return networkFirst(event.request, key);
        // Auto-update off: start from the stored copy, network only if none exists yet
        return fromAppCache(key).then(function(hit) {
          return hit || networkFirst(event.request, key);
        });
      })
    );
  } else {
    // Cache First für Icons/Manifest
    event.respondWith(
      caches.match(event.request).then(function(cached) {
        return cached || fetch(event.request).then(function(response) {
          if (response && response.status === 200) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function(cache) {
              cache.put(event.request, copy);
            });
          }
          return response;
        });
      })
    );
  }
});
