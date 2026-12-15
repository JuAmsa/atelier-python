// Atelier Python : garde l'app en cache pour qu'elle s'ouvre vite, même hors ligne.
// Change le numéro de version quand tu modifies des fichiers, pour forcer la mise à jour.
const CACHE = 'atelier-v2';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'lib/brython.min.js',
  'lib/brython_stdlib.js',
  'lib/codemirror/codemirror.js',
  'lib/codemirror/codemirror.css',
  'lib/codemirror/python.js',
  'lib/codemirror/matchbrackets.js',
  'lib/codemirror/closebrackets.js',
  'lib/codemirror/active-line.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // La page elle-même : réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return res; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }

  // Fichiers de l'app : cache d'abord.
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
    return;
  }

  // Polices et autres fichiers externes : cache si disponible, mise à jour en arrière-plan.
  e.respondWith(
    caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }))
  );
});
