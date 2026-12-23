const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { withArticleShell } = require('./article_shell');

const root = path.join(__dirname, '..');
const shell = {
  header: '<header class="seo-header">new header</header>',
  footer: '<footer class="ft">new footer</footer>',
  themeLinks: '<link rel="stylesheet" href="/assets/css/theme.css">',
  runtime: '<script>new runtime</script>',
};
const pages = ['blog', 'scheduled-posts'].flatMap((dir) => fs.readdirSync(path.join(root, dir), { recursive: true })
  .filter((file) => /^[^/]+\/[^/]+\/index\.html$/.test(file)).map((file) => `${dir}/${file}`))
  .map((file) => ({ file, html: fs.readFileSync(path.join(root, file), 'utf8') }));
const articles = pages.filter(({ html }) => html.includes('class="article-wrap"'));

const all = (html, pattern) => [...html.matchAll(pattern)].map((m) => m[0]);
const brandless = (text) => text.replace(/\s*\|\s*Phương Lâm(?=<\/h1>)/, '');
// Links of the article itself, without the header and footer that are replaced on purpose.
const links = (html) => all(html
  .replace(/<header class="seo-header"[\s\S]*?<\/header>/, '')
  .replace(/<footer class="(?:seo-footer|ft)"[\s\S]*?<\/footer>/, ''), /<a\b[^>]*href="[^"]*"/g);

test('every article keeps its SEO tags, title and links under one new header and footer', () => {
  assert.ok(articles.length > 0);
  for (const { file, html } of articles) {
    const out = withArticleShell(html, shell);
    for (const pattern of [/<title>[\s\S]*?<\/title>/g, /<meta\b[^>]*>/g, /<link rel="canonical"[^>]*>/g,
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/g]) {
      assert.deepEqual(all(out, pattern), all(html, pattern), file);
    }
    assert.deepEqual(all(out, /<h1\b[\s\S]*?<\/h1>/g), all(html, /<h1\b[\s\S]*?<\/h1>/g).map(brandless), file);
    assert.deepEqual(links(out), links(html), file);
    assert.equal(all(out, /<header class="seo-header"/g).length, 1, file);
    assert.equal(all(out, /<footer\b/g).length, 1, file);
    for (const part of [...Object.values(shell), 'class="doc-toi"']) assert.equal(out.split(part).length, 2, `${file}: ${part}`);
    assert.doesNotMatch(out, /phuonglam-article-static-runtime|noel\.css|<footer class="seo-footer"/, file);
    const h1 = out.indexOf('<h1');
    assert.ok(h1 >= 0 && h1 < out.search(/<(?:p|div) class="(?:article-meta|sapo)"/), `${file}: title is not above the date and intro`);
    assert.equal(withArticleShell(out, shell), out, `${file}: second run changes it`);
  }
});

test('redirect pages are left exactly as they are', () => {
  const redirects = pages.filter(({ html }) => !html.includes('class="article-wrap"'));
  for (const { file, html } of redirects) assert.equal(withArticleShell(html, shell), html, file);
});

test('brand suffix goes from visible titles only, and missing parts do not break the page', () => {
  const out = withArticleShell('<html><head><title>A | Phương Lâm</title><link rel="stylesheet" href="/assets/css/noel.css?v=1"></head><body>'
    + '<header class="seo-header">old</header><article class="article-wrap"><p class="sapo">intro</p><h1>A | Phương Lâm</h1>'
    + '<span class="article-related-title">B | Phương Lâm</span></article></body></html>', { ...shell, runtime: undefined });
  assert.match(out, /<title>A \| Phương Lâm<\/title>/);
  assert.match(out, /<h1>A<\/h1>\s*<p class="sapo">/);
  assert.match(out, /article-related-title">B<\/span>/);
  assert.doesNotMatch(out, /noel\.css/);
});
