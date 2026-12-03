/* HTML ưu tiên bản trên mạng; mã và dữ liệu được ghép theo cùng phiên bản. */
const RELEASE = "20261130-9";
const PREFIX = "hoa-polymer-kntt-";
const OWN_PREFIX = PREFIX + encodeURIComponent(self.registration.scope) + "-";
const CACHE = OWN_PREFIX + RELEASE;
const RUNTIME = [
  "./assets/start.js", "./assets/style.css", "./assets/studio.css", "./assets/fonts.css",
  "./assets/app.js", "./assets/knowledge.js", "./assets/visuals.js", "./assets/studio.js",
  "./data/content.js", "./data/guides.js", "./data/essentials.js", "./data/studio.js", "./data/question_guides.js",
  "./data/high_yield_questions.js", "./data/high_yield_guides.js",
];
const STATIC = [
  "./", "./index.html", "./hoc-tuong-tac.html", "./manifest.json", "./assets/icon.png",
  "./assets/dm-sans-0.ttf", "./assets/dm-sans-1.ttf", "./assets/dm-sans-2.ttf", "./assets/dm-sans-3.ttf",
  "./tai-lieu/trang-8.webp", "./tai-lieu/trang-9.webp", "./tai-lieu/trang-10.webp",
  "./tai-lieu/trang-11.webp", "./tai-lieu/trang-12.webp", "./tai-lieu/trang-13.webp",
  "./tai-lieu/trang-14.webp", "./tai-lieu/trang-15.webp", "./tai-lieu/trang-16.webp",
];
const absolute = (path) => new URL(path, self.registration.scope).href;
const ASSETS = STATIC.concat(RUNTIME.map((path) => path + "?v=" + RELEASE));
const assets = new Set(ASSETS.map(absolute));
const runtimePaths = new Set(RUNTIME.map(absolute));
const documents = new Set([absolute("./"), absolute("./index.html"), absolute("./hoc-tuong-tac.html")]);
const releaseMessage = () => ({ type: "POLYMER_RELEASE", release: RELEASE });

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) =>
    cache.addAll(ASSETS.map((path) => new Request(absolute(path), { cache: "reload" }))),
  ).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(OWN_PREFIX) && name !== CACHE) await caches.delete(name);
      else if (/^hoa-polymer-kntt-v[1-6]$/.test(name)) {
        const cache = await caches.open(name);
        const requests = await cache.keys();
        await Promise.all(requests.filter((request) => request.url.startsWith(self.registration.scope)).map((request) => cache.delete(request)));
        if (!(await cache.keys()).length) await caches.delete(name);
      }
    }
    await self.clients.claim();
    for (const client of await self.clients.matchAll({ type: "window" })) client.postMessage(releaseMessage());
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "GET_POLYMER_RELEASE") return;
  if (event.ports?.[0]) event.ports[0].postMessage(releaseMessage());
  else event.source?.postMessage(releaseMessage());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url), bare = new URL(url);
  bare.search = "";
  if (documents.has(bare.href) && event.request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(event.request, { cache: "no-store" });
        if (!response.ok) throw new Error("Không tải được trang");
        await cache.put(bare.href, response.clone());
        return response;
      } catch (_) {
        return await cache.match(bare.href) || await cache.match(absolute("./index.html")) || Response.error();
      }
    })());
    return;
  }
  // Không bỏ query: mỗi phiên bản mã phải có khóa cache riêng.
  if (!assets.has(url.href)) {
    if (runtimePaths.has(bare.href)) event.respondWith(fetch(event.request, { cache: "no-store" }));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async (cache) =>
    await cache.match(url.href) || fetch(event.request),
  ));
});
