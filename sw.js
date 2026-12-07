// Service worker di Pulcio: salva tutto il gioco per giocare anche offline.
const CACHE = 'pulcio-40b4fd2a93';
const FILES = ["./","audio/dead.mp3","audio/gameover.mp3","audio/jazzcomedy.mp3","audio/jazzyfrenchy.mp3","audio/preso.mp3","audio/reverse.mp3","audio/shift.mp3","game.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","img/getready.webp","img/introscreen.webp","img/istruzioniswipe.webp","img/istruzionitap.webp","img/livellolocked.webp","img/livellounlocked.webp","img/obj.webp","img/stella.webp","img/tassello00.webp","img/tassello01.webp","img/tassello02.webp","img/tassello03.webp","img/tassello04.webp","img/tassello05.webp","img/tassello06.webp","img/tassello07.webp","img/tassello08.webp","img/tassello09.webp","img/tassello10.webp","img/tassello11.webp","img/tassello12.webp","img/tassello13.webp","img/tassello14.webp","img/tassello15.webp","img/tassello16.webp","img/tassello17.webp","img/tassello18.webp","img/tassello19.webp","img/tassello20.webp","img/tassello21.webp","img/tassello22.webp","img/tassello23.webp","img/tassello24.webp","img/tassello25.webp","img/tassello26.webp","img/tassello27.webp","img/tassello28.webp","img/tassello29.webp","img/tassello30.webp","img/tassello31.webp","img/tassello32.webp","img/tassello33.webp","img/tassello34.webp","img/tassello35.webp","img/tassello36.webp","img/teschio.webp","index.html","manifest.webmanifest","sprites/enemy0.webp","sprites/enemy1.webp","sprites/enemy10.webp","sprites/enemy11.webp","sprites/enemy12.webp","sprites/enemy13.webp","sprites/enemy14.webp","sprites/enemy15.webp","sprites/enemy2.webp","sprites/enemy3.webp","sprites/enemy4.webp","sprites/enemy5.webp","sprites/enemy6.webp","sprites/enemy7.webp","sprites/enemy8.webp","sprites/enemy9.webp","sprites/enemyb0.webp","sprites/enemyb1.webp","sprites/enemyb10.webp","sprites/enemyb11.webp","sprites/enemyb12.webp","sprites/enemyb13.webp","sprites/enemyb14.webp","sprites/enemyb15.webp","sprites/enemyb2.webp","sprites/enemyb3.webp","sprites/enemyb4.webp","sprites/enemyb5.webp","sprites/enemyb6.webp","sprites/enemyb7.webp","sprites/enemyb8.webp","sprites/enemyb9.webp","sprites/enemyc0.webp","sprites/enemyc1.webp","sprites/enemyc10.webp","sprites/enemyc11.webp","sprites/enemyc12.webp","sprites/enemyc13.webp","sprites/enemyc14.webp","sprites/enemyc15.webp","sprites/enemyc2.webp","sprites/enemyc3.webp","sprites/enemyc4.webp","sprites/enemyc5.webp","sprites/enemyc6.webp","sprites/enemyc7.webp","sprites/enemyc8.webp","sprites/enemyc9.webp","sprites/player0.webp","sprites/player1.webp","sprites/player10.webp","sprites/player11.webp","sprites/player12.webp","sprites/player13.webp","sprites/player14.webp","sprites/player15.webp","sprites/player2.webp","sprites/player3.webp","sprites/player4.webp","sprites/player5.webp","sprites/player6.webp","sprites/player7.webp","sprites/player8.webp","sprites/player9.webp"];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('pulcio-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Le richieste con Range (audio in streaming) vanno servite dalla rete o dal file intero in cache.
  event.respondWith(
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then(hit => {
      if (hit && !req.headers.has('range')) return hit;
      return fetch(req).catch(() => hit || caches.match('./index.html'));
    })
  );
});
