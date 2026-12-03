/* Kiểm tra chuyển bản cũ và cache bằng API giả, không cần trình duyệt phụ. */
const fs = require('fs'), vm = require('vm'), assert = require('node:assert/strict');
const root = __dirname, base = 'https://example.test/course/';
const release = '20261130-9';
const keyOf = (request) => typeof request === 'string' ? request : request.url;
class MemoryCache {
  constructor() { this.items = new Map(); }
  async keys() { return [...this.items.keys()].map(url => ({ url })); }
  async match(request) { return this.items.get(keyOf(request))?.clone(); }
  async put(request, response) { this.items.set(keyOf(request), response.clone()); }
  async delete(request) { return this.items.delete(keyOf(request)); }
  async addAll(requests) { for (const r of requests) await this.put(r, new Response(r.url)); }
}
function memoryCaches() {
  const entries = new Map();
  return { entries, keys: async () => [...entries.keys()], delete: async (name) => entries.delete(name),
    async open(name) { if (!entries.has(name)) entries.set(name, new MemoryCache()); return entries.get(name); } };
}
class Channel {
  constructor() {
    this.port1 = { onmessage: null, close() {} };
    this.port2 = { postMessage: data => this.port1.onmessage?.({ data }) };
  }
}
async function testBoot({ activeRelease = null, parent = false, hash = '', fail = false, offline = false } = {}) {
  const cacheStorage = memoryCaches(), old = await cacheStorage.open('hoa-polymer-kntt-v5');
  await old.put(base + 'assets/app.js', new Response('old'));
  await old.put('https://example.test/another-course/assets/app.js', new Response('other course'));
  const math = await cacheStorage.open('toan-thptqg-2026-v6');
  await math.put('https://example.test/index.html', new Response('math'));
  let unregistered = 0, started = false, dataWrites = 0;
  const loaded = [], errors = [], startup = { isConnected: true }, retry = { hidden: true, addEventListener() {} }, status = {};
  const location = { protocol: 'https:', hash, pathname: '/course/hoc-tuong-tac.html', search: '', reload() {} };
  const registration = { scope: parent ? 'https://example.test/' : base, active: { postMessage(data, ports) {
    if (activeRelease) ports[0].postMessage({ release: activeRelease });
  } }, async unregister() { unregistered++; } };
  const sandbox = { URL, MessageChannel: Channel, Promise, Map, Set, Error, console: { error: (...args) => errors.push(args) },
    setTimeout: fn => setTimeout(fn, 0), clearTimeout, location, navigator: { onLine: !offline, serviceWorker: { getRegistration: async () => registration } },
    caches: cacheStorage, localStorage: { setItem() { dataWrites++; }, removeItem() { dataWrites++; }, clear() { dataWrites++; } },
    history: { replaceState(a, b, url) { location.hash = url.slice(url.indexOf('#')); } },
    document: {
      currentScript: { src: base + 'assets/start.js?v=' + release, dataset: { start: 'studio' } },
      getElementById: id => id === 'startup' ? started ? null : startup : id === 'startupStatus' ? status : retry,
      createElement: tag => ({ tag }),
      head: { append(element) {
        const url = new URL(element.src || element.href), path = url.pathname.slice('/course/'.length);
        loaded.push({ path, version: url.searchParams.get('v') });
        assert.ok(fs.existsSync(root + '/' + path));
        queueMicrotask(() => {
          if (fail) return element.onerror();
          if (path === 'assets/app.js') started = true;
          element.onload();
        });
      } },
    },
  };
  sandbox.window = sandbox;
  await vm.runInNewContext(fs.readFileSync(root + '/assets/start.js', 'utf8'), sandbox);
  assert.equal(dataWrites, 0, 'loader must never erase progress or saved exam');
  assert.equal(unregistered, parent || activeRelease || offline ? 0 : 1, 'only legacy worker in exact chemistry scope');
  assert.equal(location.hash, hash || '#studio');
  if (offline) {
    assert.equal(retry.hidden, false); assert.ok(errors.length);
    assert.equal(await (await old.match(base + 'assets/app.js')).text(), 'old');
    return;
  }
  if (fail) { assert.equal(retry.hidden, false); assert.ok(errors.length); return; }
  assert.equal(errors.length, 0); assert.ok(started);
  assert.ok(loaded.every(x => x.version === release));
  assert.deepEqual(loaded.filter(x => x.path.endsWith('.js')).map(x => x.path), [
    'data/content.js', 'data/guides.js', 'data/essentials.js', 'data/studio.js', 'data/question_guides.js',
    'data/high_yield_questions.js', 'data/high_yield_guides.js',
    'assets/visuals.js', 'assets/knowledge.js', 'assets/studio.js', 'assets/app.js',
  ]);
  assert.equal(await old.match(base + 'assets/app.js'), undefined);
  assert.equal(await (await old.match('https://example.test/another-course/assets/app.js')).text(), 'other course');
  assert.equal(await (await math.match('https://example.test/index.html')).text(), 'math');
}
async function testWorker() {
  const handlers = {}, caches = memoryCaches(), network = [], messages = [];
  let offline = false;
  const sandbox = { URL, Request, Response, caches, console, encodeURIComponent,
    fetch: async (request, options) => {
      network.push({ url: keyOf(request), options });
      if (offline) throw Error('offline');
      return new Response('fresh:' + keyOf(request));
    },
    self: { registration: { scope: base }, addEventListener: (event, cb) => handlers[event] = cb,
      skipWaiting: async () => {}, clients: { claim: async () => {}, matchAll: async () => [{ postMessage: data => messages.push(data) }] } },
  };
  vm.runInNewContext(fs.readFileSync(root + '/sw.js', 'utf8') + '\nself.test = { CACHE, ASSETS, RELEASE, OWN_PREFIX };', sandbox);
  const info = sandbox.self.test;
  assert.equal(info.RELEASE, release);
  assert.ok(info.ASSETS.includes('./hoc-tuong-tac.html'));
  for (const asset of info.ASSETS) assert.ok(fs.existsSync(root + '/' + new URL(asset, base).pathname.slice('/course/'.length)));
  let task;
  handlers.install({ waitUntil: p => task = p }); await task;
  const own = await caches.open(info.CACHE);
  assert.ok(await own.match(base + 'assets/app.js?v=' + release));
  const legacy = await caches.open('hoa-polymer-kntt-v6');
  await legacy.put(base + 'index.html', new Response('stale'));
  await legacy.put('https://example.test/other/index.html', new Response('other'));
  const oldOwn = info.OWN_PREFIX + '20261128-6'; await caches.open(oldOwn);
  const math = await caches.open('toan-thptqg-2026-v6'); await math.put('https://example.test/index.html', new Response('math'));
  handlers.activate({ waitUntil: p => task = p }); await task;
  assert.equal(caches.entries.has(oldOwn), false);
  assert.equal(await legacy.match(base + 'index.html'), undefined);
  assert.equal(await (await legacy.match('https://example.test/other/index.html')).text(), 'other');
  assert.equal(await (await math.match('https://example.test/index.html')).text(), 'math');
  assert.equal(messages[0].release, release);
  async function request(path, mode = 'cors') {
    let response;
    handlers.fetch({ request: { method: 'GET', mode, url: new URL(path, base).href }, respondWith: p => response = p });
    return response;
  }
  await own.put(base + 'index.html', new Response('stale page'));
  const fresh = await request('index.html?check=7', 'navigate');
  assert.equal(await fresh.text(), 'fresh:' + base + 'index.html?check=7');
  assert.equal(network.at(-1).options.cache, 'no-store');
  offline = true;
  assert.equal(await (await request('index.html', 'navigate')).text(), 'fresh:' + base + 'index.html?check=7');
  assert.ok(await request('hoc-tuong-tac.html', 'navigate'));
  await own.put(base + 'assets/app.js?v=' + release, new Response('exact release'));
  assert.equal(await (await request('assets/app.js?v=' + release)).text(), 'exact release');
  offline = false;
  assert.equal(await (await request('assets/app.js?v=older')).text(), 'fresh:' + base + 'assets/app.js?v=older');
  assert.equal(network.at(-1).options.cache, 'no-store');
  assert.equal(await request('https://example.test/math/index.html', 'navigate'), undefined);
  let reply;
  handlers.message({ data: { type: 'GET_POLYMER_RELEASE' }, ports: [{ postMessage: message => reply = message }] });
  assert.equal(reply.release, release);
}
(async () => {
  await testBoot(); await testBoot({ parent: true }); await testBoot({ activeRelease: release, hash: '#exam' }); await testBoot({ fail: true }); await testBoot({ offline: true });
  await testWorker();
  const index = fs.readFileSync(root + '/index.html', 'utf8'), entry = fs.readFileSync(root + '/hoc-tuong-tac.html', 'utf8');
  assert.ok(index.includes('assets/start.js?v=' + release));
  assert.ok(entry.includes('data-start="studio"'));
  assert.equal(index, entry.replace('<title>Học tương tác · Polymer Hóa 12</title>', '<title>Polymer · Hóa học 12</title>').replace('data-start="studio"', 'data-start="home"').replace('Đang mở Học tương tác', 'Đang mở không gian học Polymer'));
  console.log('PASS tải trực tiếp từ cache cũ; cùng phiên bản CSS/JS; giữ tiến độ và scope web Toán.');
  console.log('PASS HTML ưu tiên mạng, dự phòng offline, cache phân biệt phiên bản và nhận thông báo cập nhật.');
})().catch(error => { console.error(error); process.exitCode = 1; });
