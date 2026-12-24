const CACHE = "daily-task-7f15441e9b4e";
const FILES = ["./","assets/index-CLEKQi5J.js","assets/en-DOtsxpwq.js","assets/ja-CVs3TsoV.js","assets/ko-BquBZcrh.js","assets/zh-DC5j1n-a.js","assets/index-Bradyt7U.css","mic.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("daily-task-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate" && u.pathname.endsWith("/privacy.html")) return;
  const key = e.request.mode === "navigate" ? new URL("./", self.registration.scope).href : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key)).then((hit) => hit ?? fetch(e.request)));
});
