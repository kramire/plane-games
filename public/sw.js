
const VERSION = "v2";

const STATIC_CACHE = `plane-games-static-${VERSION}`;
const PAGE_CACHE = `plane-games-pages-${VERSION}`;

const PRECACHE_URLS = [
  "/",
  "/manifest.webmanifest",
  "/icons/plane-games.svg",
  "/offline.html",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(PRECACHE_URLS);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter(
            (name) =>
              name.startsWith("plane-games-") &&
              name !== STATIC_CACHE &&
              name !== PAGE_CACHE
          )
          .map((name) => caches.delete(name))
      );
    })
  );

  self.clients.claim();
});

async function cacheResponse(cacheName, request, response) {
  if (!response || !response.ok || response.type !== "basic") {
    return;
  }

  if (response.headers.get("Cache-Control")?.includes("no-store")) {
    return;
  }

  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());

  // Keep the runtime cache from growing indefinitely.
  const keys = await cache.keys();

  if (keys.length > 100) {
    await Promise.all(
      keys.slice(0, keys.length - 100).map((key) => cache.delete(key))
    );
  }
}


async function networkFirst(request) {
  const cache = await caches.open(PAGE_CACHE);

  try {
    const response = await fetch(request);

    await cacheResponse(PAGE_CACHE, request, response);

    return response;
  } catch {
    // First check the runtime page cache.
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    // Navigation fallback: also check the static cache.
    // The home page is precached during installation.
    if (request.mode === "navigate") {
      const staticCache = await caches.open(STATIC_CACHE);

      const cachedAppPage = await staticCache.match(request, {
        ignoreVary: true,
      });

      if (cachedAppPage) {
        return cachedAppPage;
      }

      // Last resort: show the offline fallback.
      return (
        (await caches.match("/offline.html")) ||
        new Response("You are offline.", {
          status: 503,
          headers: {
            "Content-Type": "text/plain",
          },
        })
      );
    }

    throw new Error("Resource unavailable offline");
  }
}


async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    return cachedResponse;
  }

  const response = await fetch(request);

  await cacheResponse(STATIC_CACHE, request, response);

  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  // Only handle requests belonging to this application.
  if (url.origin !== self.location.origin) {
    return;
  }

  // Never cache API requests.
  if (url.pathname.startsWith("/api/")) {
    return;
  }

  // Next.js production build assets have hashed filenames.
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Pages, Next.js route data and other same-origin resources.
  event.respondWith(networkFirst(request));
});
  