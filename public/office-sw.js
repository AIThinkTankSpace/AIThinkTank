// Keeps the steps you have opened, so they still work when the internet is slow or off.
const CACHE = "aitt-office-1";
const HOME = "/for/office-and-bank-staff";

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.add(HOME)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("aitt-office-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;

  if (request.mode === "navigate" && url.pathname.startsWith(HOME)) {
    e.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok && !res.redirected) {
            const copy = res.clone();
            e.waitUntil(caches.open(CACHE).then((c) => c.put(url.pathname, copy)));
          }
          return res;
        })
        .catch(async () => (await caches.match(url.pathname)) || (await caches.match(HOME)) || Response.error()),
    );
    return;
  }

  if (/^\/(_next\/static|_next\/image|roles|printables)/.test(url.pathname)) {
    e.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          fetch(request).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copy)));
            }
            return res;
          }),
      ),
    );
  }
});
