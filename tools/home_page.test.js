const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const settings = JSON.parse(read('data/settings.json'));
const home = JSON.parse(read('data/home.json'));

test('home page is readable without JavaScript: H1, every category, bestsellers, header and footer', () => {
  assert.equal(html.match(/<h1\b/g).length, 1);
  assert.equal(html.match(/<header\b/g).length, 1);
  assert.equal(html.match(/<footer\b/g).length, 1);
  for (const { id } of settings.categories) assert.ok(html.includes(`<a class="o" href="/danh-muc/${id}/">`), id);
  assert.ok(html.match(/<a class="card"/g).length >= 1);
  assert.ok(html.includes('<div id="root"></div>'));
  assert.doesNotMatch(html, /\{\{[A-Z_]+\}\}/);
});

test('every photo in data/home.json exists', () => {
  const photos = [...Object.keys(home.posters), ...Object.values(home.categoryHover), ...Object.values(home.productPhotos).flat()];
  for (const src of photos) assert.ok(fs.existsSync(path.join(root, src)), src);
});

test('every poster opens its product page', () => {
  for (const src of settings.headerImages) {
    const url = `/san-pham/${home.posters[src]?.product}/`;
    assert.ok(html.includes(`<a class="mo-tam" href="${url}"><img src="${src}"`), src);
    assert.ok(fs.existsSync(path.join(root, url, 'index.html')), url);
  }
});
