const CACHE_VERSION = "v2";
const PRECACHE_CACHE = `synergy-precache-${CACHE_VERSION}`;
const PAGE_CACHE = `synergy-pages-${CACHE_VERSION}`;
const ASSET_CACHE = `synergy-assets-${CACHE_VERSION}`;
const DOCUMENT_CACHE = `synergy-documents-${CACHE_VERSION}`;
const ACTIVE_CACHES = [
  PRECACHE_CACHE,
  PAGE_CACHE,
  ASSET_CACHE,
  DOCUMENT_CACHE,
];

const OFFLINE_FALLBACK_URL = "/offline.html";
const PRECACHE_URLS = [
  "/",
  "/login",
  "/signup",
  "/forgot-password",
  "/documents",
  "/offline",
  OFFLINE_FALLBACK_URL,
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-192.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
  "/documents/Synergy_Collection_Record.docx",
  "/documents/Synergy_Partnership_Agreement.docx",
  "/documents/Synergy_Registration_Form.docx",
  "/documents/Synergy_School_Proposal.docx",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(PRECACHE_CACHE);
      await cache.addAll(
        PRECACHE_URLS.map((url) => new Request(url, { cache: "reload" })),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => !ACTIVE_CACHES.includes(key))
          .map((key) => caches.delete(key)),
      );

      if ("navigationPreload" in self.registration) {
        await self.registration.navigationPreload.enable();
      }

      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.cache === "only-if-cached" && request.mode !== "same-origin") {
    return;
  }

  event.respondWith(handleRequest(event));
});

async function handleRequest(event) {
  const { request } = event;
  const url = new URL(request.url);

  if (request.mode === "navigate") {
    return handleNavigationRequest(event);
  }

  if (url.pathname.startsWith("/documents/")) {
    return cacheFirst(request, DOCUMENT_CACHE);
  }

  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.json" ||
    request.destination === "style" ||
    request.destination === "script" ||
    request.destination === "font" ||
    request.destination === "image"
  ) {
    return staleWhileRevalidate(request, ASSET_CACHE);
  }

  return networkFirst(request, PAGE_CACHE);
}

async function handleNavigationRequest(event) {
  const { request } = event;

  try {
    const preloadResponse = await event.preloadResponse;

    if (preloadResponse) {
      await putInCache(PAGE_CACHE, request, preloadResponse);
      return preloadResponse;
    }

    const networkResponse = await fetch(request);
    await putInCache(PAGE_CACHE, request, networkResponse);
    return networkResponse;
  } catch {
    const cachedResponse = await caches.match(request);
    return cachedResponse || caches.match(OFFLINE_FALLBACK_URL);
  }
}

async function networkFirst(request, cacheName) {
  try {
    const networkResponse = await fetch(request);
    await putInCache(cacheName, request, networkResponse);
    return networkResponse;
  } catch {
    const cachedResponse = await caches.match(request);
    return cachedResponse || Response.error();
  }
}

async function cacheFirst(request, cacheName) {
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    await putInCache(cacheName, request, networkResponse);
    return networkResponse;
  } catch {
    return Response.error();
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);

  const networkPromise = fetch(request)
    .then(async (response) => {
      await putInCache(cacheName, request, response);
      return response;
    })
    .catch(() => undefined);

  if (cachedResponse) {
    return cachedResponse;
  }

  const networkResponse = await networkPromise;
  return networkResponse || Response.error();
}

async function putInCache(cacheName, request, response) {
  if (!response || !response.ok) {
    return;
  }

  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
}
