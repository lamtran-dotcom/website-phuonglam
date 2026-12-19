// Puts an article written by Dot into scheduled-posts/ with publishAt = now. Nobody reviews it, so checkArticle is the only gate.
const fs = require('fs');
const path = require('path');
const { auditBlogSeo, buildBlogHtmlUpload, detectImageExtension, extractImagePrompts } = require('./local_admin_server');
const { readBlogPosts, readScheduledHistory } = require('./publish_scheduled_posts');

const root = path.resolve(__dirname, '..');
const siteUrl = 'https://phuonglam.com';
const dotOrigin = process.env.DOT_ORIGIN || 'https://phuonglam-dot.tranquanglam1998.workers.dev';
const categories = ['kien-thuc', 'huong-dan-xong'];
const MAX_JSON = 50 * 1024;
const MAX_HTML = 500 * 1024;
const MAX_IMAGE = 8 * 1024 * 1024;

const allowedTags = new Set((
  'html head meta title link body main article section nav div span p h1 h2 h3 h4 a ul ol li strong em b i u small sup sub br hr '
  + 'table caption thead tbody tfoot tr th td figure figcaption img blockquote'
).split(' '));
const inlineTags = new Set('a span strong em b i u small sup sub'.split(' '));
const urlAttributes = new Set(['href', 'src', 'srcset', 'ping', 'background', 'poster']);
const fontHosts = new Set(['fonts.googleapis.com', 'fonts.gstatic.com']);

const jsonLdPattern = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
const tagPattern = /<(\/?)([a-z][^\s\/>]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/gi;
// Only quoted attributes without < or >, so these regexes and a browser always read a tag the same way.
const attributesPattern = /^(?:\s+[a-z][\w:-]*(?:\s*=\s*(?:"[^"<>]*"|'[^'<>]*'))?)*\s*\/?$/i;
const attributePattern = /([a-z][\w:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/gi;

const claimPattern = /(?<!\p{L})(?:chữa bệnh|trị bệnh|diệt khuẩn|kháng khuẩn|khử khuẩn|thanh lọc không khí|trừ tà|đuổi tà)(?!\p{L})/giu;
// "không khí", "không gian", "không chỉ", "chưa kể", "chẳng hạn" contain a negative word but do not negate the claim.
const negationPattern = /(?<!\p{L})(?:không(?! (?:khí|gian|chỉ|những)(?!\p{L}))|chưa(?! kể(?!\p{L}))|chẳng(?! (?:hạn|những)(?!\p{L}))|đừng)(?!\p{L})/iu;
const pricePattern = /(?<![\p{L}\d])\d[\d.,]*\s*(?:k|đ|₫|vnđ|vnd|đồng|nghìn|ngàn)(?![\p{L}\d])/giu;

const decodeText = (value) => value
  .replace(/&#(x[\da-f]+|\d+);/gi, (match, code) => {
    const point = code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : Number(code);
    return point <= 0x10ffff ? String.fromCodePoint(point) : match;
  })
  .replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&');

const checkText = (text) => {
  const errors = [];
  for (const sentence of text.normalize('NFC').split(/\n|(?<=[.!?…])\s+/).map((part) => part.replace(/\s+/g, ' ').trim())) {
    for (const match of sentence.matchAll(claimPattern)) {
      const before = sentence.slice(Math.max(0, match.index - 80), match.index);
      if (!negationPattern.test(before)) errors.push(`Câu có claim bị cấm "${match[0]}": ${sentence.slice(0, 160)}`);
    }
    for (const match of sentence.matchAll(pricePattern)) errors.push(`Bài không được ghi giá "${match[0]}": ${sentence.slice(0, 160)}`);
  }
  return errors;
};

// Image blocks become a figure whose only visible text is the alt; the prompts themselves are dropped.
const publicText = (html) => {
  let text = html;
  for (const prompt of extractImagePrompts(html).reverse()) {
    const alt = prompt.block.match(/image-prompt-alt[^>]*>([\s\S]*?)<\/div>/i)?.[1] || '';
    text = `${text.slice(0, prompt.start)}\n${prompt.alt}\n${alt}\n${text.slice(prompt.end)}`;
  }
  const jsonText = [];
  text = text.replace(jsonLdPattern, (match, json) => {
    jsonText.push(json.replace(/\\?"/g, '\n'));
    return '\n';
  });
  text = text.replace(tagPattern, (tag, close, name) => {
    const hidden = [...tag.matchAll(/\s(?:content|alt|title|aria-label)=(?:"([^"]*)"|'([^']*)')/gi)].map((match) => match[1] ?? match[2]);
    return hidden.length ? `\n${hidden.join('\n')}\n` : inlineTags.has(name.toLowerCase()) ? '' : '\n';
  });
  return decodeText(`${text}\n${jsonText.join('\n')}`);
};

// pageExists(pathname) tells whether phuonglam.com serves that path; takenSlugs holds every live, queued or past slug.
const checkArticle = ({ category, slug, html, imageCount, takenSlugs = new Set(), pageExists }) => {
  if (!categories.includes(category)) return [`Danh mục không hợp lệ, chỉ nhận: ${categories.join(', ')}`];
  if (typeof slug !== 'string' || slug.length > 80 || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return ['Slug không hợp lệ: chỉ dùng chữ thường không dấu, số, gạch ngang, tối đa 80 ký tự'];
  }
  if (takenSlugs.has(slug)) return [`Slug "${slug}" đã có bài đăng, đang hẹn hoặc từng đăng`];

  const errors = [];
  const ownPath = `/blog/${category}/${slug}/`;
  const canonical = `${siteUrl}${ownPath}`;

  const promptIds = extractImagePrompts(html).map((prompt) => prompt.block.match(/^[^>]*\sdata-image-id=["']([^"']*)["']/i)?.[1]);
  if (promptIds.length !== imageCount) errors.push(`Bài có ${promptIds.length} ô ảnh nhưng gửi ${imageCount} ảnh`);
  if (promptIds.some((id, index) => id !== `image-${index + 1}`)) errors.push('Ô ảnh phải có data-image-id lần lượt là image-1, image-2... theo thứ tự trong bài');

  const markup = html.replace(jsonLdPattern, (match, json) => {
    try {
      JSON.parse(json);
      if (json.includes('<')) throw new Error();
    } catch {
      errors.push('Khối JSON-LD sai cú pháp JSON hoặc có ký tự <');
    }
    return '';
  });
  for (const required of ['<head>', '</head>', '<body>', '</body>', '</article>', 'class="article-wrap"']) {
    if (!markup.includes(required)) errors.push(`Bài thiếu ${required}`);
  }
  if (/<!--/.test(markup)) errors.push('Bài không được có comment HTML');
  if (/</.test(markup.replace(/<!doctype html>/i, '').replace(tagPattern, ''))) errors.push('Có thẻ HTML viết hỏng hoặc ký tự < chưa đổi thành &lt;');

  const checkUrl = (value) => {
    let url;
    try {
      if (/&(?!amp;)/i.test(value)) throw new Error();
      url = new URL(value.replace(/&amp;/gi, '&'), canonical);
    } catch {
      return errors.push(`Link không đọc được: ${value}`);
    }
    if (url.origin !== siteUrl) return errors.push(`Link hoặc ảnh ra ngoài phuonglam.com: ${value}`);
    if (url.pathname !== ownPath && !pageExists(url.pathname)) return errors.push(`Link tới trang không tồn tại: ${value}`);
  };

  let h1Count = 0;
  const canonicals = [];
  for (const [, close, rawName, rawAttributes] of markup.matchAll(tagPattern)) {
    const name = rawName.toLowerCase();
    if (!allowedTags.has(name)) {
      if (!close) errors.push(`Thẻ <${name}> không được dùng trong bài`);
      continue;
    }
    if (close) continue;
    if (!attributesPattern.test(rawAttributes)) {
      errors.push(`Thẻ <${name}> có thuộc tính viết sai: ${rawAttributes.trim().slice(0, 100)}`);
      continue;
    }
    if (name === 'h1') h1Count += 1;
    const attributes = [...rawAttributes.matchAll(attributePattern)].map((match) => [match[1].toLowerCase(), match[2] ?? match[3] ?? '']);
    const get = (key) => attributes.find(([attribute]) => attribute === key)?.[1] || '';
    for (const [key] of attributes) {
      if (key.startsWith('on')) errors.push(`Thuộc tính ${key}= không được dùng`);
      if (key === 'http-equiv') errors.push('Thẻ meta http-equiv không được dùng');
    }
    if (name === 'link') {
      const href = get('href');
      const font = /^https:\/\/([^/]+)/.exec(href)?.[1];
      if (get('rel') === 'canonical') canonicals.push(href);
      else if (!['stylesheet', 'preconnect'].includes(get('rel')) || !fontHosts.has(font)) errors.push(`Thẻ <link> không được dùng: ${href}`);
      continue;
    }
    for (const [key, value] of attributes) {
      if (urlAttributes.has(key) && !value.startsWith('#')) checkUrl(value);
    }
  }
  if (h1Count !== 1) errors.push(`Bài phải có đúng 1 H1, đang có ${h1Count}`);
  if (canonicals.length !== 1 || canonicals[0] !== canonical) errors.push(`Canonical phải là ${canonical}`);

  // Catches hosts the attribute check does not look at, such as style="", og: tags and JSON-LD.
  for (const [, host] of html.matchAll(/\/\/([\w.-]+\.[a-z]+)/gi)) {
    if (!['phuonglam.com', 'schema.org', ...fontHosts].includes(host.toLowerCase())) errors.push(`Link hoặc ảnh ra ngoài phuonglam.com: ${host}`);
  }
  return [...new Set([...errors, ...checkText(publicText(html))])];
};

const readSite = (siteRoot = root) => {
  const sitemap = fs.readFileSync(path.join(siteRoot, 'sitemap.xml'), 'utf8');
  // The sitemap, not the folders: retired pages still have a redirect stub on disk.
  const pages = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname));
  const takenSlugs = new Set([
    ...readBlogPosts(path.join(siteRoot, 'assets', 'js', 'site-data.js')),
    ...readScheduledHistory(siteRoot),
  ].map((post) => String(post.slug)));
  for (const folder of ['blog', 'scheduled-posts']) {
    for (const category of categories) {
      const dir = path.join(siteRoot, folder, category);
      if (fs.existsSync(dir)) fs.readdirSync(dir).forEach((slug) => takenSlugs.add(slug));
    }
  }
  const pageExists = (pathname) => pages.has(pathname)
    || (/^\/assets\/[\w./-]+$/.test(pathname) && fs.existsSync(path.join(siteRoot, pathname)));
  return { takenSlugs, pageExists };
};

const download = async (url, maxBytes) => {
  if (typeof url !== 'string' || !URL.canParse(url) || new URL(url).origin !== dotOrigin) throw new Error(`Chỉ nhận link từ ${dotOrigin}`);
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(60000) });
  if (!response.ok) throw new Error(`Tải file của Dot lỗi HTTP ${response.status}`);
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > maxBytes) throw new Error(`File của Dot lớn hơn ${Math.round(maxBytes / 1024)} KB`);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
};

const publishDotArticle = async (source) => {
  const { category, slug, html: htmlUrl, images: imageUrls } = JSON.parse((await download(source, MAX_JSON)).toString('utf8'));
  if (!Array.isArray(imageUrls) || imageUrls.length < 4 || imageUrls.length > 6) throw new Error('Bài phải có từ 4 đến 6 ảnh');
  const html = (await download(htmlUrl, MAX_HTML)).toString('utf8');
  const errors = checkArticle({ category, slug, html, imageCount: imageUrls.length, ...readSite() });
  if (errors.length) throw new Error(`Bài của Dot bị từ chối:\n- ${errors.join('\n- ')}`);

  const fields = {
    category,
    slug,
    // The builder reads the alt only when it is quoted; Dot writes "Alt: ..." without quotes.
    html: html.replace(/(image-prompt-alt[^>]*>\s*Alt:\s*)([^<"“”]+?)\s*(?=<\/div>)/gi, '$1“$2”'),
  };
  for (const [index, url] of imageUrls.entries()) {
    const data = await download(url, MAX_IMAGE);
    if (!['.jpg', '.png', '.webp'].includes(detectImageExtension(data))) throw new Error(`Ảnh ${index + 1} không phải jpg, png hoặc webp`);
    // Always named .jpg: the converter reads the bytes, while a .webp name would be copied without resizing.
    fields[`blogImage${index}`] = { data, filename: `image-${index + 1}.jpg`, type: 'image/jpeg' };
  }

  const { normalized } = buildBlogHtmlUpload({ fields, persist: true });
  // When Pillow cannot read an image the builder silently keeps the original file.
  const figures = [...normalized.html.matchAll(/<figure class="article-figure">\s*<img src="([^"]+)"/g)];
  if (figures.length !== imageUrls.length || figures.some(([, src]) => !src.endsWith('.webp'))) throw new Error('Có ảnh hỏng, không chuyển được sang webp');
  const seoErrors = auditBlogSeo({ html: normalized.html }).filter((item) => item.level === 'error');
  if (seoErrors.length) throw new Error(`Bài của Dot lỗi SEO:\n- ${seoErrors.map((item) => `${item.label}: ${item.message}`).join('\n- ')}`);

  const now = new Date().toISOString();
  const outDir = path.join(root, 'scheduled-posts', category, slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), normalized.html);
  const manifest = { version: 1, category, slug, publishAt: now, createdAt: now, title: normalized.meta.title, meta: normalized.meta };
  fs.writeFileSync(path.join(outDir, 'article.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  return manifest;
};

if (require.main === module) {
  publishDotArticle(process.argv[2])
    .then(({ meta }) => console.log(`Đã nhận bài ${meta.url}`))
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = { checkArticle, checkText, publicText, publishDotArticle, readSite };
