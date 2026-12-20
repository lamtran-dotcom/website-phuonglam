const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { VISIT_SOURCE_SCRIPT, withVisitSource } = require('./visit_source');

const visit = (url, referrer = '', store = {}) => {
  const localStorage = { setItem: (key, value) => { store[key] = value; } };
  vm.runInNewContext(VISIT_SOURCE_SCRIPT, { location: new URL(url), document: { referrer }, localStorage, URL, URLSearchParams, JSON, Date });
  return store['phuonglam-visit-source'] ? JSON.parse(store['phuonglam-visit-source']) : null;
};

test('a visit remembers the outside source, and inner or direct pages do not overwrite it', () => {
  const store = {};
  const page = 'https://phuonglam.com/san-pham/x/';
  const tagged = visit(`${page}?utm_source=facebook&utm_medium=reels&utm_content=bep-13-v1`, 'https://l.facebook.com/', store);
  assert.deepEqual({ ...tagged, at: 0 }, { source: 'facebook', medium: 'reels', content: 'bep-13-v1', landing: '/san-pham/x/', at: 0 });
  assert.equal(visit('https://phuonglam.com/?cart=open', page, store).content, 'bep-13-v1');
  assert.equal(visit('https://phuonglam.com/', '', store).content, 'bep-13-v1');
  assert.equal(visit(page, 'https://www.google.com/', store).source, 'google.com');
  assert.equal(visit(`${page}?fbclid=abc`).source, 'facebook');
  assert.equal(visit(page), null);
});

test('blocked storage never breaks the page, and every page gets the script once', () => {
  const blocked = { setItem: () => { throw new Error('blocked'); } };
  vm.runInNewContext(VISIT_SOURCE_SCRIPT, { location: new URL('https://phuonglam.com/?utm_source=a'), document: { referrer: '' }, localStorage: blocked, URL, URLSearchParams, JSON, Date });
  assert.equal(withVisitSource('<html><head lang="vi"><title>$&</title></head><header></header></html>').split('phuonglam-visit-source').length, 2);
});

test('the order message shows the source, escapes it, and says unknown when missing', async () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'order-worker-')), 'worker.mjs');
  fs.writeFileSync(file, `${fs.readFileSync(path.join(__dirname, '..', 'workers', 'order-webhook', 'worker.js'), 'utf8')}\nexport { visitLine };\n`);
  const { visitLine } = await import(file);
  assert.equal(visitLine({ source: 'facebook', medium: '', content: '<b>x', landing: '/a/' }), '📍 Khách từ: facebook · &lt;b&gt;x\nVào trang: /a/');
  for (const bad of [undefined, null, 'x', {}, { source: 5 }]) assert.equal(visitLine(bad), '📍 Khách từ: không xác định');
});
