
const VERSION = "v3";

const STATIC_CACHE = `plane-games-static-${VERSION}`;
const PAGE_CACHE = `plane-games-pages-${VERSION}`;
const ROUTE_CACHE = `plane-games-routes-${VERSION}`;

const PRECACHE_URLS = [
  "/manifest.webmanifest",
  "/icons/plane-games.svg",
  "/offline.html",
];

const GAME_ROUTES = [
  "/",
  "/2048",
  "/hangman",
  "/solitaire",
  "/minesweeper",
  "/sudoku",
  "/snake",
];

// Extract the Next.js JavaScript and CSS assets referenced by
// a prerendered HTML document.
function extractStaticAssets(html) {
  const matches = html.matchAll(
    /(?:src|href)=["']([^"']+)["']/g
  );

  const assets = new Set();

  for (const match of matches) {
    try {
      const url = new URL(match[1], self.location.origin);

      if (
        url.origin === self.location.origin &&
        url.pathname.startsWith("/_next/static/") &&
        /\.(js|css)$/.test(url.pathname)
      ) {
        assets.add(url.href);
      }
    } catch {
      // Ignore invalid asset URLs.
    }
  }

  return [...assets];
}

async function precacheRoute(route, routeCache, staticCache) {
  const request = new Request(
    new URL(route, self.location.origin),
    {
      headers: {
        Accept: "text/html",
      },
      credentials: "same-origin",
    }
  );

  const response = await fetch(request);

  if (
    !response.ok ||
    !response.headers.get("content-type")?.includes("text/html")
  ) {
    throw new Error(`Could not precache route: ${route}`);
  }

  await routeCache.put(request, response.clone());

  const html = await response.text();
  const assets = extractStaticAssets(html);

  await Promise.all(
    assets.map(async (assetUrl) => {
      const assetRequest = new Request(assetUrl);
      const assetResponse = await fetch(assetRequest);

      if (!assetResponse.ok) {
        throw new Error(`Could not precache asset: ${assetUrl}`);
      }

      await staticCache.put(assetRequest, assetResponse);
    })
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const staticCache = await caches.open(STATIC_CACHE);
      const routeCache = await caches.open(ROUTE_CACHE);

      await staticCache.addAll(PRECACHE_URLS);

      // Prepare every game route and its referenced JS/CSS.
      await Promise.all(
        GAME_ROUTES.map((route) =>
          precacheRoute(route, routeCache, staticCache)
        )
      );
    })()
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter(
            (name) =>
              name.startsWith("plane-games-") &&
              name !== STATIC_CACHE &&
              name !== PAGE_CACHE &&
              name !== ROUTE_CACHE
          )
          .map((name) => caches.delete(name))
      )
    )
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

  const keys = await cache.keys();

  if (keys.length > 100) {
    await Promise.all(
      keys.slice(0, keys.length - 100).map((key) =>
        cache.delete(key)
      )
    );
  }
}

async function networkFirst(request) {
  const pageCache = await caches.open(PAGE_CACHE);

  try {
    const response = await fetch(request);

    await cacheResponse(PAGE_CACHE, request, response);

    return response;
  } catch {
    // First try an exact cached response.
    let cachedResponse = await pageCache.match(request, {
      ignoreVary: true,
    });

    // Next.js RSC requests can have changing query strings
    // and router-state headers. Try the same path without
    // requiring an exact query/header match.
    if (!cachedResponse && request.headers.get("RSC") === "1") {
      cachedResponse = await pageCache.match(request, {
        ignoreSearch: true,
        ignoreVary: true,
      });
    }

    if (cachedResponse) {
      return cachedResponse;
    }

    // Full document navigation: check explicitly precached routes.
    if (request.mode === "navigate") {
      const routeCache = await caches.open(ROUTE_CACHE);

      const routeResponse = await routeCache.match(request, {
        ignoreSearch: true,
        ignoreVary: true,
      });

      if (routeResponse) {
        return routeResponse;
      }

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

  if (url.origin !== self.location.origin) {
    return;
  }

  if (url.pathname.startsWith("/api/")) {
    return;
  }

  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  event.respondWith(networkFirst(request));
});
