const assert = require('node:assert/strict');
const test = require('node:test');
const { isHiddenProduct, productSitemapUrls, renderProductPage } = require('./build_static_site');

const product = (overrides = {}) => ({
  id: 'p1', slug: 'san-pham-a', name: 'Sản phẩm A', categoryId: 'nen-thom', price: 10000,
  images: ['/assets/products/uploads/a.webp'], variants: [], ...overrides,
});

test('hidden products keep a page but are noindex and left out of the sitemap', () => {
  const visible = product();
  const hiddenBool = product({ id: 'p2', slug: 'an-bool', hidden: true });
  const hiddenString = product({ id: 'p3', slug: 'an-string', hidden: 'true' });
  assert.equal(isHiddenProduct(visible), false);
  assert.equal(isHiddenProduct(hiddenBool), true);
  assert.equal(isHiddenProduct(hiddenString), true);

  assert.deepEqual(productSitemapUrls([visible, hiddenBool, hiddenString]), ['https://phuonglam.com/san-pham/san-pham-a/']);

  const hiddenHtml = renderProductPage({ product: hiddenBool, categoryName: 'Nến thơm' });
  assert.match(hiddenHtml, /<meta name="robots" content="noindex, follow" \/>/);
  assert.match(hiddenHtml, /<link rel="canonical" href="https:\/\/phuonglam\.com\/san-pham\/an-bool\/" \/>/);
  assert.doesNotMatch(renderProductPage({ product: visible, categoryName: 'Nến thơm' }), /name="robots"/);
});

test('asset versions come from file content, so unchanged assets keep their URL', () => {
  const fs = require('node:fs');
  const os = require('node:os');
  const path = require('node:path');
  const { contentVersion } = require('./build_static_site');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'phuonglam-version-'));
  const file = path.join(dir, 'a.css');
  fs.writeFileSync(file, 'body{}');
  const first = contentVersion(file);
  assert.match(first, /^[0-9a-f]{10}$/);
  assert.equal(contentVersion(file), first);
  fs.writeFileSync(file, 'body{color:red}');
  assert.notEqual(contentVersion(file), first);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('static product pages store a slim cart item instead of the whole product', () => {
  const html = renderProductPage({ product: product({ description: 'x'.repeat(5000) }), categoryName: 'Nến thơm' });
  const script = html.slice(html.indexOf('const cartBase'));
  assert.ok(script.length > 0, 'cart script missing');
  assert.doesNotMatch(script.slice(0, script.indexOf('const readCart')), /\.\.\.product\b/);
});

test('policy and contact pages carry only confirmed facts and are listed for the sitemap', () => {
  const { INFO_PAGES, infoPageUrls, renderInfoPage } = require('./build_static_site');
  assert.deepEqual(infoPageUrls(), [
    'https://phuonglam.com/chinh-sach-doi-tra/',
    'https://phuonglam.com/chinh-sach-van-chuyen/',
    'https://phuonglam.com/chinh-sach-bao-mat/',
    'https://phuonglam.com/lien-he/',
  ]);
  const html = Object.fromEntries(INFO_PAGES.map(page => [page.path, renderInfoPage(page)]));
  assert.match(html['chinh-sach-doi-tra'], /7 ngày/);
  assert.match(html['chinh-sach-doi-tra'], /đổi trả miễn phí/i);
  assert.match(html['chinh-sach-doi-tra'], /chưa dùng/);
  assert.match(html['chinh-sach-doi-tra'], /còn nguyên bao bì/);
  assert.match(html['chinh-sach-van-chuyen'], /Hỏa tốc nội thành TP\.HCM<\/strong> trong 1 giờ/);
  assert.match(html['chinh-sach-van-chuyen'], /Miền Trung:<\/strong> 3–4 ngày/);
  assert.match(html['chinh-sach-van-chuyen'], /Miền Bắc:<\/strong> 4–5 ngày/);
  // Header cart icon carries the hover mini-cart and the script that fills it.
  assert.match(html['lien-he'], /data-static-minicart/);
  assert.match(html['lien-he'], /renderMiniCart\(cart\)/);
  assert.match(html['lien-he'], /https:\/\/zalo\.me\/0773829593/);
  // Meta requires a public privacy policy and a data-deletion instruction for the Facebook app.
  assert.match(html['chinh-sach-bao-mat'], /<section id="xoa-du-lieu">/);
  assert.match(html['chinh-sach-bao-mat'], /không bán thông tin/);
  assert.match(html['chinh-sach-bao-mat'], /fanpage/);
  for (const [dir, page] of Object.entries(html)) {
    assert.match(page, new RegExp(`<link rel="canonical" href="https://phuonglam\\.com/${dir}/" />`));
    assert.doesNotMatch(page, /name="robots"/);
  }
});

test('category order is fixed by the owner and shared by the site data, admin list and fallback names', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const expected = ['nen-thom', 'combo', 'thao-moc-xong', 'go-thom', 'tui-thom', 'bep-xong', 'nu-tram', 'nen-tru', 'nen-ly', 'phu-kien'];
  const root = path.join(__dirname, '..');
  const siteData = fs.readFileSync(path.join(root, 'assets/js/site-data.js'), 'utf8').match(/const CATEGORIES = \[([\s\S]*?)\n\];/)[1];
  assert.deepEqual([...siteData.matchAll(/id: '([^']+)'/g)].map(m => m[1]), expected);
  const admin = fs.readFileSync(path.join(root, 'admin-upload.html'), 'utf8').match(/const CATEGORIES = \[([\s\S]*?)\n    \];/)[1];
  assert.deepEqual([...admin.matchAll(/\['([^']+)'/g)].map(m => m[1]), expected);
});

test('structured content renders a fixed outline whose navigation labels equal the section titles', () => {
  const { composeDescription, normalizeProductContent } = require('./product_content');
  const content = {
    intro: 'Nến viên nhỏ, cháy khoảng 4 giờ.',
    highlights: ['Không khói', '- Không mùi'],
    specs: ['Thời gian cháy: khoảng 4 giờ', { label: 'Vỏ', value: 'nhôm' }, 'dòng sai'],
    steps: ['1. Đặt nến', 'Châm lửa'],
    care: 'Không để gần vật dễ cháy\n\nBảo quản nơi khô ráo',
  };
  const normalized = normalizeProductContent(content);
  assert.deepEqual(normalized.highlights, ['Không khói', 'Không mùi']);
  assert.deepEqual(normalized.specs, [{ label: 'Thời gian cháy', value: 'khoảng 4 giờ' }, { label: 'Vỏ', value: 'nhôm' }]);
  assert.deepEqual(normalized.steps, ['Đặt nến', 'Châm lửa']);
  assert.equal(normalizeProductContent({ intro: '  ' }), null);
  assert.match(composeDescription(content), /^Nến viên nhỏ[\s\S]*Thông số:\n- Thời gian cháy: khoảng 4 giờ[\s\S]*Cách dùng:\n1\. Đặt nến/);

  const html = renderProductPage({ product: product({ content, description: 'MÔ TẢ CŨ KHÔNG ĐƯỢC HIỆN' }), categoryName: 'Nến' });
  const nav = [...html.match(/<nav class="product-content-nav"[\s\S]*?<\/nav>/)[0].matchAll(/>([^<]+)<\/a>/g)].map(m => m[1]);
  assert.deepEqual(nav, ['Giới thiệu', 'Thông số', 'Cách dùng', 'Lưu ý &amp; bảo quản']);
  for (const title of ['Giới thiệu', 'Thông số', 'Cách dùng', 'Lưu ý &amp; bảo quản']) assert.match(html, new RegExp(`<h2[^>]*>${title}</h2>`));
  assert.match(html, /<th scope="row">Thời gian cháy<\/th><td>khoảng 4 giờ<\/td>/);
  const readingColumn = html.slice(html.indexOf('product-reading-column'), html.indexOf('</main>'));
  assert.doesNotMatch(readingColumn, /MÔ TẢ CŨ KHÔNG ĐƯỢC HIỆN/);
  assert.doesNotMatch(html.slice(html.indexOf('const product = ')), /MÔ TẢ CŨ|"content"/, 'buy script must not carry long text');

  const legacy = renderProductPage({ product: product({ description: 'Mô tả tự do cũ.' }), categoryName: 'Nến' });
  assert.match(legacy, /Mô tả tự do cũ\./);
});

test('blog posts sort newest date first, higher id first on the same day', () => {
  const { sortBlogPostsNewestFirst } = require('./build_static_site');
  const posts = [
    { id: 10, date: '25 tháng 4, 2025' },
    { id: 20, date: '17 tháng 7, 2026' },
    { id: 26, date: '13 tháng 10, 2026' },
    { id: 21, date: '17 tháng 7, 2026' },
    { id: 11, date: '26 tháng 4, 2026' },
  ];
  assert.deepEqual(sortBlogPostsNewestFirst(posts).map((post) => post.id), [26, 21, 20, 11, 10]);
  assert.deepEqual(posts.map((post) => post.id), [10, 20, 26, 21, 11]);
});

test('settings keep a clean category list for menus and /danh-muc/ pages', () => {
  const { normalizeSettings, normalizeCategories } = require('./build_static_site');
  assert.deepEqual(normalizeCategories([
    { id: 'nen-thom', name: ' Nến  Xông ', icon: '🕯️' },
    { id: 'nen-thom', name: 'Trùng id' },
    { id: 'Có Dấu', name: 'Sai id' },
    { id: 'moi', name: '' },
    { id: 'go-thom', name: 'Gỗ thơm' },
  ]), [{ id: 'nen-thom', name: 'Nến Xông', icon: '🕯️' }, { id: 'go-thom', name: 'Gỗ thơm', icon: '' }]);
  assert.equal('categories' in normalizeSettings({}), false);
  assert.deepEqual(normalizeSettings({ categories: [{ id: 'a', name: 'A' }] }).categories, [{ id: 'a', name: 'A', icon: '' }]);
});

test('category cards show the discount, old price and a sort toolbar', () => {
  const { renderCategoryPage } = require('./build_static_site');
  const html = renderCategoryPage({
    categoryId: 'nen-thom', categoryName: 'Nến', categories: [{ id: 'nen-thom', name: 'Nến' }],
    products: [product({ price: 38000, originalPrice: 60000 }), product({ id: 'p2', slug: 'b', price: 50000 })],
  });
  assert.match(html, /<span class="card-badge">-37%<\/span>/);
  assert.match(html, /class="card-price-old">60\.000/);
  assert.match(html, /data-price="38000" data-order="0"/);
  assert.match(html, /data-category-sort/);
  // the second card has no old price, so it gets no badge
  assert.equal((html.match(/class="card-badge"/g) || []).length, 1);
});

test('product page has the trust row, sticky buy bar and a "Quy cách" label for pack-size options', () => {
  const html = renderProductPage({
    product: product({
      optionGroups: [{ name: 'Số lượng', values: ['20 viên', '50 viên'] }],
      variants: [
        { id: 'v1', name: '20 viên', price: 38000, originalPrice: 60000, options: { 'Số lượng': '20 viên' } },
        { id: 'v2', name: '50 viên', price: 80000, options: { 'Số lượng': '50 viên' } },
      ],
    }),
    categoryName: 'Nến',
  });
  assert.match(html, /class="trust-row"/);
  assert.match(html, /Đổi trả trong 7 ngày/);
  assert.match(html, /data-sticky-buy hidden/);
  assert.match(html, /<div class="variant-label">Quy cách \(<span data-option-count>2<\/span>\)<\/div>/);
  assert.doesNotMatch(html, /<div class="variant-label">Số lượng/);
});

test('products retired through legacyRedirects count as hidden', () => {
  assert.equal(isHiddenProduct(product({ slug: 'la-khuynh-diep-kho-xong-nha-phuong-lam' })), true);
  assert.equal(isHiddenProduct(product({ slug: 'san-pham-a' })), false);
});

test('product schema carries the return policy and shipping details from the policy pages', () => {
  const html = renderProductPage({ product: product({ price: 10000 }), categoryName: 'Nến thơm' });
  assert.match(html, /"@type":\s*"MerchantReturnPolicy"/);
  assert.match(html, /"merchantReturnDays":\s*7/);
  assert.match(html, /"@type":\s*"OfferShippingDetails"/);
});

test('options with and without a stand sit in two columns, stand on the left', () => {
  const sizes = ['10cm - có rế', '13cm - có rế', '10cm - không rế', '13cm - không rế'];
  const html = renderProductPage({
    product: product({ code: 'S10', optionGroups: [{ name: 'Kích Thước', values: sizes }], variants: sizes.map((size, i) => ({ id: `v${i}`, name: size, price: 1000 + i, options: { 'Kích Thước': size } })) }),
    categoryName: 'Combo',
  });
  assert.match(html, /variant-options-split" style="--split-rows:2"/);
  assert.match(html, /<span class="product-code">S10<\/span>Combo/);
});

test('the photo strip leaves variant photos to the option boxes', () => {
  const html = renderProductPage({
    product: product({
      images: ['/assets/products/uploads/a.webp', '/assets/products/uploads/b.webp'],
      variants: [{ id: 'v1', name: 'Đỏ', price: 1000, image: '/assets/products/uploads/red.webp' }],
    }),
    categoryName: 'Nến thơm',
  });
  assert.equal((html.match(/data-thumb-src="/g) || []).length, 2);
  assert.match(html, /variant-pill-thumb" src="\/assets\/products\/uploads\/red\.webp"/);
});

test('display labels change only what customers read; the cart still carries the raw variant name', () => {
  const { renderProductPage } = require('./build_static_site');
  const html = renderProductPage({
    categoryName: 'Thử',
    product: {
      id: 'x', name: 'Nến', slug: 'nen', price: 1000, categoryId: 'nen-thom', description: 'Nến',
      labels: { 'Số lượng': 'Số viên', 'Hộp 10V': '10 viên' },
      optionGroups: [{ name: 'Số lượng', values: ['Hộp 10V'] }],
      variants: [{ id: 'v1', name: 'Hộp 10V', price: 1000, options: { 'Số lượng': 'Hộp 10V' } }],
    },
  });
  assert.match(html, /data-option-value="Hộp 10V"/);
  assert.match(html, /<span class="variant-pill-text">10 viên<\/span>/);
  assert.match(html, /Số viên \(/);
  assert.match(html, /"name":"Hộp 10V"[^}]*\}?,?[^}]*"label":"10 viên"/);
  assert.match(html, /choiceNames = \["số viên"\]/);
});
