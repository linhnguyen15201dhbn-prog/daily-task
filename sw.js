const CACHE = "daily-task-8cfe211d85ef";
const FILES = ["./","assets/index-uYXC5-l7.js","assets/en-Cs5aTWQw.js","assets/ja-uCIQA_tC.js","assets/ko-jh-7HBm3.js","assets/pinyin-CQmbcv0M.js","assets/zh-hJyUKUdp.js","assets/index-BoPR_J97.css","mic.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("daily-task-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate" && u.pathname.endsWith("/privacy.html")) return;
  const key = e.request.mode === "navigate" ? new URL("./", self.registration.scope).href : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key).then((hit) => hit ?? fetch(e.request).then((r) => {
    // Phông viết tay không nằm trong FILES vì gồm nhiều phần nhỏ, nên giữ lại từng phần sau lần tải đầu.
    if (r.ok && u.pathname.endsWith(".woff2")) void c.put(e.request, r.clone());
    return r;
  }))));
});
