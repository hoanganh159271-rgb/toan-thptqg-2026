/* Tải đồng bộ một bản phát hành; chuyển bộ đệm cũ mà không đụng tiến độ. */
(async function () {
  "use strict";
  const entry = document.currentScript;
  const base = new URL("../", entry.src);
  const release = new URL(entry.src).searchParams.get("v");
  const files = [
    "data/content.js", "data/guides.js", "data/essentials.js", "data/studio.js", "data/question_guides.js",
    "data/high_yield_questions.js", "data/high_yield_guides.js",
    "assets/visuals.js", "assets/knowledge.js", "assets/studio.js", "assets/app.js",
  ];
  const styles = ["assets/style.css", "assets/studio.css"];
  const startup = document.getElementById("startup");
  const say = (text) => {
    const label = document.getElementById("startupStatus");
    if (label) label.textContent = text;
  };
  function workerRelease(worker) {
    if (!worker || typeof MessageChannel === "undefined") return Promise.resolve(null);
    return new Promise((resolve) => {
      const channel = new MessageChannel();
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        channel.port1.close();
        resolve(value);
      };
      const timeout = setTimeout(() => finish(null), 1000);
      channel.port1.onmessage = (event) => finish(event.data?.release || null);
      try { worker.postMessage({ type: "GET_POLYMER_RELEASE" }, [channel.port2]); }
      catch (_) { finish(null); }
    });
  }
  async function migrateLegacy() {
    if (location.protocol === "file:" || !("serviceWorker" in navigator)) return;
    let registration;
    try { registration = await navigator.serviceWorker.getRegistration(base.href); }
    catch (_) { return; }
    // Giữ nguyên worker của web Toán ở scope cha.
    if (registration?.scope !== base.href) registration = null;
    const activeRelease = await workerRelease(registration?.active);
    if (activeRelease && activeRelease !== release) return;
    if (navigator.onLine === false && registration?.active && !activeRelease) {
      throw new Error("Cần Internet để chuyển từ bản cũ sang bản mới lần đầu");
    }
    if (registration?.active && !activeRelease) {
      say("Đang nạp bản mới của Học tương tác. Tiến độ của bạn được giữ nguyên…");
      await registration.unregister();
    }
    if (!("caches" in window)) return;
    for (const name of await caches.keys()) {
      if (!/^hoa-polymer-kntt-v[1-6]$/.test(name)) continue;
      const cache = await caches.open(name);
      const requests = await cache.keys();
      // Chỉ bỏ tệp của khóa học này; không xóa tệp của scope khác.
      await Promise.all(requests.filter((request) => request.url.startsWith(base.href)).map((request) => cache.delete(request)));
      if (!(await cache.keys()).length) await caches.delete(name);
    }
  }
  function loadFile(path, type) {
    return new Promise((resolve, reject) => {
      const element = document.createElement(type === "style" ? "link" : "script");
      const url = new URL(path, base);
      url.searchParams.set("v", release);
      if (type === "style") { element.rel = "stylesheet"; element.href = url.href; }
      else { element.src = url.href; element.async = false; }
      element.onload = resolve;
      element.onerror = () => reject(new Error("Không tải được " + path));
      document.head.append(element);
    });
  }
  try {
    if (!release) throw new Error("Thiếu phiên bản tải trang");
    window.POLYMER_RELEASE = release;
    if ((!location.hash || location.hash === "#") && entry.dataset.start === "studio") {
      history.replaceState(null, "", location.pathname + location.search + "#studio");
    }
    await migrateLegacy();
    say("Đang mở bài học và các mô hình tương tác…");
    await Promise.all(styles.map((path) => loadFile(path, "style")));
    for (const path of files) await loadFile(path, "script");
    if (document.getElementById("startup")) throw new Error("Bài học chưa khởi động xong");
  } catch (error) {
    if (startup?.isConnected) {
      say("Chưa tải xong bài học. Kiểm tra kết nối rồi bấm Tải lại trang.");
      const retry = document.getElementById("startupRetry");
      retry.hidden = false;
      retry.addEventListener("click", () => location.reload());
    }
    console.error("Polymer startup:", error);
  }
})();
