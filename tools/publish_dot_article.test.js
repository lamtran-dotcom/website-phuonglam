const assert = require('assert/strict');
const { spawn } = require('child_process');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');
const test = require('node:test');
const { applyEdits, checkArticle, checkText, editCategoryText, editDotArticle } = require('./publish_dot_article');
const { runScheduledPublish } = require('./publish_scheduled_posts');

const slug = 'bai-cua-dot';
const canonical = `https://phuonglam.com/blog/kien-thuc/${slug}/`;
const block = (n) => `<div class="image-prompt" data-image-id="image-${n}"><div class="image-prompt-label">Ảnh ${n}</div><div class="image-prompt-text">No smoke. 120k</div><div class="image-prompt-alt">Alt: Bếp xông số ${n} trên bàn.</div></div>`;
const article = (extra = '') => `<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8">
<title>Cách xông nhà bằng thảo mộc mùa mưa | Phương Lâm</title>
<meta name="description" content="Cách xông nhà bằng thảo mộc khi trời mưa.">
<link rel="canonical" href="${canonical}">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[]}</script>
</head><body><article class="article-wrap">
<h1>Cách xông nhà bằng thảo mộc mùa mưa</h1>
${[1, 2, 3, 4].map(block).join('\n')}
<p class="sapo">Mở cửa rồi mới xông, xem <a href="https://phuonglam.com/danh-muc/combo/">bộ xông nhà</a>.</p>
${extra}
</article></body></html>`;

const check = (options = {}) => checkArticle({
  category: 'kien-thuc',
  slug,
  html: article(options.extra),
  imageCount: 4,
  takenSlugs: new Set(['bai-cu']),
  pageExists: (pathname) => pathname === '/danh-muc/combo/',
  ...options,
});

test('a clean article has no errors', () => {
  assert.deepEqual(check(), []);
});

test('rejects a bad category, slug, duplicate or image count', () => {
  assert.match(check({ category: 'khac' })[0], /Danh mục/);
  assert.match(check({ slug: '../x' })[0], /Slug không hợp lệ/);
  assert.match(check({ slug: 'a'.repeat(81) })[0], /Slug không hợp lệ/);
  assert.match(check({ slug: 'bai-cu' })[0], /đã có bài/);
  assert.match(check({ imageCount: 5 })[0], /4 ô ảnh nhưng gửi 5/);
  assert.match(check({ html: article().replace('"image-2"', '"image-3"') })[0], /data-image-id/);
});

for (const [name, extra, message] of [
  ['script', '<script>alert(1)</script>', /<script>/],
  ['script in an odd type', '<script type="text/javascript" src="/a.js"></script>', /<script>/],
  ['script split by a comment', '<scr<!-- ảnh 1 -->ipt>alert(1)</script>', /comment HTML/],
  ['iframe', '<iframe src="/"></iframe>', /<iframe>/],
  ['object', '<object data="/"></object>', /<object>/],
  ['embed', '<embed src="/">', /<embed>/],
  ['form', '<form action="/"></form>', /<form>/],
  ['base', '<base href="/">', /<base>/],
  ['style', '<style>body{display:none}</style>', /<style>/],
  ['meta refresh', '<meta http-equiv="refresh" content="0">', /http-equiv/],
  ['event handler', '<p onclick="x()">a</p>', /onclick/],
  ['event handler after a slash', '<img src="/danh-muc/combo/"/onerror="x()">', /thuộc tính viết sai/],
  ['unquoted attribute', '<a href=javascript:x>a</a>', /thuộc tính viết sai/],
  ['unclosed tag', '<img src="/a" onerror="x()"', /viết hỏng|không được dùng|viết sai/],
  ['javascript url', '<a href="javascript:x()">a</a>', /ra ngoài/],
  ['encoded javascript url', '<a href="java&#115;cript:x()">a</a>', /không đọc được/],
  ['other host', '<a href="https://shopee.vn/x">a</a>', /ra ngoài/],
  ['protocol-relative host', '<img src="//evil.com/a.jpg" alt="a">', /ra ngoài/],
  ['lookalike host', '<a href="https://phuonglam.com.evil.com/">a</a>', /ra ngoài/],
  ['host in inline css', '<p style="background:url(https://evil.com/a.png)">a</p>', /ra ngoài/],
  ['stylesheet from another host', '<link rel="stylesheet" href="https://evil.com/a.css">', /<link>/],
  ['missing page', '<a href="/san-pham/khong-co/">a</a>', /không tồn tại/],
  ['second H1', '<h1>Hai</h1>', /đúng 1 H1/],
  ['second canonical', '<link rel="canonical" href="https://phuonglam.com/">', /Canonical/],
  ['broken JSON-LD', '<script type="application/ld+json">{</script>', /JSON-LD/],
  ['claim', '<p>Khói giúp <strong>diệt</strong> khuẩn.</p>', /claim bị cấm/],
  ['claim in an alt', '<img src="/danh-muc/combo/" alt="Trừ tà">', /claim bị cấm/],
  ['price', '<p>Giá 120k một bộ.</p>', /ghi giá/],
]) {
  test(`rejects ${name}`, () => {
    const errors = check({ extra });
    assert.ok(errors.some((error) => message.test(error)), JSON.stringify(errors));
  });
}

test('rejects a wrong canonical', () => {
  assert.match(check({ html: article().replace(canonical, 'https://phuonglam.com/blog/kien-thuc/khac/') })[0], /Canonical/);
});

test('claims pass only when the same sentence negates them', () => {
  assert.deepEqual(checkText('Xông nhà không có tác dụng chữa bệnh hay diệt khuẩn.'), []);
  assert.deepEqual(checkText('Chưa có căn cứ để nói khói kháng khuẩn.'), []);
  assert.equal(checkText('Không cần lo. Khói diệt khuẩn tốt.').length, 1);
  assert.equal(checkText('Không khí trong lành hơn nhờ khử khuẩn.').length, 1);
  assert.equal(checkText('Khói không chỉ thơm mà còn diệt khuẩn.').length, 1);
  assert.equal(checkText('CHỮA BỆNH'.normalize('NFD')).length, 1);
});

test('prices are caught, other numbers are not', () => {
  for (const text of ['120k', '50.000đ', '99.000 VNĐ', '40.000 đồng', '30 nghìn']) assert.equal(checkText(text).length, 1, text);
  for (const text of ['4 giờ', '13 cm', '2 đèn', '10 khay', '900 độ']) assert.deepEqual(checkText(text), [], text);
});

test('a good article goes through the queue to blog/, a bad one writes nothing', async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'phuonglam-dot-test-'));
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
  let html = article();
  const server = http.createServer((req, res) => {
    const origin = `http://127.0.0.1:${server.address().port}`;
    if (req.url === '/bai.json') res.end(JSON.stringify({ category: 'kien-thuc', slug, html: `${origin}/bai.html`, images: [1, 2, 3, 4].map((n) => `${origin}/${n}`) }));
    else if (req.url === '/ngoai.json') res.end(JSON.stringify({ category: 'kien-thuc', slug, html: 'https://phuonglam.com/', images: [1, 2, 3, 4] }));
    else res.end(req.url === '/bai.html' ? html : png);
  });
  try {
    fs.mkdirSync(path.join(root, 'tools'));
    for (const name of fs.readdirSync(__dirname).filter((file) => file.endsWith('.js') && !file.endsWith('.test.js'))) {
      fs.copyFileSync(path.join(__dirname, name), path.join(root, 'tools', name));
    }
    fs.mkdirSync(path.join(root, 'assets', 'js'), { recursive: true });
    fs.writeFileSync(path.join(root, 'assets', 'js', 'site-data.js'), 'const BLOG_POSTS = [];\nwindow.BLOG_POSTS = BLOG_POSTS;\n');
    fs.writeFileSync(path.join(root, 'sitemap.xml'), '<loc>https://phuonglam.com/danh-muc/combo/</loc>');
    // Stands in for Python + Pillow, which the deploy job does not install.
    const fakePython = path.join(root, 'python');
    fs.writeFileSync(fakePython, '#!/bin/sh\ncp "$3" "$4"\n', { mode: 0o755 });

    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const origin = `http://127.0.0.1:${server.address().port}`;
    const run = (url) => new Promise((resolve) => {
      const child = spawn(process.execPath, [path.join(root, 'tools', 'publish_dot_article.js'), url], {
        env: { ...process.env, DOT_ORIGIN: origin, PHUONGLAM_PYTHON: fakePython },
      });
      let stderr = '';
      child.stderr.on('data', (data) => { stderr += data; });
      child.on('close', (code) => resolve({ code, stderr }));
    });

    html = article('<script>alert(1)</script>');
    for (const url of [`${origin}/bai.json`, `${origin}/ngoai.json`, 'https://phuonglam.com/bai.json']) {
      const bad = await run(url);
      assert.equal(bad.code, 1);
      assert.match(bad.stderr, /từ chối|Chỉ nhận link/);
    }
    assert.ok(!fs.existsSync(path.join(root, 'scheduled-posts')));
    assert.ok(!fs.existsSync(path.join(root, 'assets', 'blog')));

    html = article();
    assert.deepEqual(await run(`${origin}/bai.json`), { code: 0, stderr: '' });
    assert.ok(!fs.existsSync(path.join(root, '.admin-backups')));
    const { promoted } = runScheduledPublish({ siteRoot: root, build: false });
    assert.deepEqual(promoted.map((post) => post.slug), [slug]);
    const published = fs.readFileSync(path.join(root, 'blog', 'kien-thuc', slug, 'index.html'), 'utf8');
    assert.equal(published.match(/<figure class="article-figure">/g).length, 4);
    assert.match(published, /alt="Bếp xông số 1 trên bàn\."/);
    assert.doesNotMatch(published, /image-prompt/);
    assert.equal(fs.readdirSync(path.join(root, 'assets', 'blog')).length, 4);

    assert.match((await run(`${origin}/bai.json`)).stderr, /đã có bài/);
  } finally {
    server.close();
    fs.rmSync(root, { recursive: true, force: true });
  }
});

const live = `<html><head><title>Cũ</title><meta name="description" content="Mô tả cũ."><script type="application/ld+json">{"@type":"FAQPage","a":"Đốt bốn viên là vừa."}</script></head><body><header class="seo-header"></header><h1>Cách xông nhà</h1>
<figure class="article-figure"><img src="/a.webp" alt="Bếp xông trên bàn"></figure><p>Mở cửa rồi mới xông.</p><p>Đốt bốn viên là vừa.</p><p>Không dùng để chữa bệnh.</p><p>Câu này lặp lại.</p><p>Câu này lặp lại.</p>
<section class="article-link-panel"><p>Khối sản phẩm tự thêm.</p></section></body></html>`;
const edit = (thay, them = {}) => applyEdits({ html: live, category: 'kien-thuc', slug, sua: { thay, ...them }, pageExists: (p) => p === '/danh-muc/combo/' });

test('an edit changes only the named text, the title and the FAQ copy', () => {
  const { errors, html } = edit([{ cu: '<p>Đốt bốn viên là vừa.</p>', moi: '<p>Đốt hai viên là vừa.</p><p>Xem <a href="/danh-muc/combo/">bộ xông</a>, $& thôi.</p>' }], { tieu_de: 'Tiêu đề mới', mo_ta: 'Mô tả mới.' });
  assert.deepEqual(errors, []);
  assert.match(html, /<title>Tiêu đề mới<\/title><meta name="description" content="Mô tả mới\.">/);
  assert.match(html, /"a":"Đốt hai viên là vừa\./);
  assert.equal(html.includes('$& thôi'), true);
  assert.equal(html.split('<h1>')[1].split('<p>Đốt')[0], live.split('<h1>')[1].split('<p>Đốt')[0]);
});

for (const [name, thay, message] of [
  ['missing text', [{ cu: 'Không hề có câu này', moi: 'x' }], /không có trong bài/],
  ['repeated text', [{ cu: 'Câu này lặp lại.', moi: 'x' }], /nhiều hơn một lần/],
  ['the product panel', [{ cu: 'Khối sản phẩm tự thêm.', moi: 'x' }], /không có trong bài/],
  ['an image', [{ cu: '<img src="/a.webp" alt="Bếp xông trên bàn">', moi: '' }], /đụng tới ảnh/],
  ['text inside a tag', [{ cu: 'Bếp xông trên bàn', moi: 'Bếp khác' }], /giữa một thẻ/],
  ['unbalanced tags', [{ cu: 'Mở cửa rồi mới xông.</p>', moi: 'Mở cửa.' }], /lệch thẻ/],
  ['a script', [{ cu: 'Mở cửa rồi mới xông.', moi: '<script>x()</script>' }], /<script>/],
  ['a dead link', [{ cu: 'Mở cửa rồi mới xông.', moi: '<a href="/khong-co/">a</a>' }], /không tồn tại/],
  ['a price', [{ cu: 'Mở cửa rồi mới xông.', moi: 'Bộ này 120k.' }], /ghi giá/],
  ['a removed negation', [{ cu: 'Không dùng để ', moi: 'Dùng để ' }], /claim bị cấm/],
]) {
  test(`an edit is rejected for ${name}`, () => {
    const { errors } = edit(thay);
    assert.ok(errors.some((error) => message.test(error)), JSON.stringify(errors));
  });
}

test('a real article is edited in place once, keeping its publish date and place in the list', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'phuonglam-dot-edit-'));
  const real = path.join(__dirname, '..');
  const [category, name] = ['kien-thuc', 'phan-biet-nen-tealight-2h-4h-8h'];
  const file = path.join(root, 'blog', category, name, 'index.html');
  try {
    for (const item of [`blog/${category}/${name}/index.html`, 'assets/js/site-data.js', 'sitemap.xml']) {
      fs.mkdirSync(path.dirname(path.join(root, item)), { recursive: true });
      fs.copyFileSync(path.join(real, item), path.join(root, item));
    }
    const old = fs.readFileSync(file, 'utf8');
    const cu = old.slice(old.indexOf('<h1')).match(/<p[^>]*>[^<]{60,}<\/p>/)[0];
    const run = () => editDotArticle({ category, slug: name, gio: Date.now() - 60000, siteRoot: root, build: false, sua: { tieu_de: 'Nến tealight 2h, 4h, 8h khác nhau chỗ nào?', thay: [{ cu, moi: `${cu}\n<p>Câu thêm của Dot.</p>` }] } });
    assert.equal(run().meta.title, 'Nến tealight 2h, 4h, 8h khác nhau chỗ nào?');
    const now = fs.readFileSync(file, 'utf8');
    assert.equal(now.match(/Câu thêm của Dot/g).length, 1);
    assert.equal(now.match(/"datePublished":"[^"]+"/)[0], old.match(/"datePublished":"[^"]+"/)[0]);
    const slugs = (dir) => [...fs.readFileSync(path.join(dir, 'assets/js/site-data.js'), 'utf8').split('const BLOG_POSTS')[1].matchAll(/"slug": "([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(slugs(root), slugs(real));
    assert.throws(run, /đã được sửa/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('category text is edited once, in plain text only', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'phuonglam-dot-category-'));
  const file = path.join(root, 'data', 'category-content.json');
  const before = { 'nen-ly': { title: 'T', heading: 'H', description: 'D', sections: [['An toàn', 'Khi đi vắng lâu, nên tắt nến. Chờ ly nguội.'], ['Màu', 'Có màu vàng và đỏ.']], links: [] }, combo: { sections: [] } };
  try {
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, JSON.stringify(before));
    const run = (cu, moi, slug = 'nen-ly') => editCategoryText({ slug, sua: { thay: [{ cu, moi }] }, siteRoot: root, build: false });
    for (const [cu, moi, message] of [
      ['Không có câu này', 'x', /không có trong/],
      ['Chờ ly nguội.', '<b>Chờ</b>', /chữ thường/],
      ['Chờ ly nguội.', 'Hộp này 120k.', /ghi giá/],
      ['Có màu vàng và đỏ.', '', /bỏ trống/],
    ]) assert.throws(() => run(cu, moi), message);
    assert.throws(() => run('Chờ ly nguội.', 'x', 'khong-co'), /Không có danh mục/);
    assert.throws(() => run('Chờ ly nguội.', 'x', 'constructor'), /Không có danh mục/);
    assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')), before);
    run('Khi đi vắng lâu, nên tắt nến.', 'Tắt nến trước khi rời phòng.');
    run('Chờ ly nguội.', 'Chờ ly nguội. Thêm $ thôi');
    assert.throws(() => run('Chờ ly nguội.', 'Chờ ly nguội. Thêm $ thôi'), /đã được sửa/);
    const after = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(after['nen-ly'].sections[0][1], 'Tắt nến trước khi rời phòng. Chờ ly nguội. Thêm $ thôi');
    assert.deepEqual(after['nen-ly'].sections[1], before['nen-ly'].sections[1]);
    assert.deepEqual(after.combo, before.combo);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
