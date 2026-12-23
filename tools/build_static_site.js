const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { getGenuineReviews, getReviewStats, starsForAverage } = require('./reviews');
const { normalizeProductContent } = require('./product_content');
const { normalizeShippingSettings } = require('./shipping_settings');

const root = path.resolve(__dirname, '..');
const siteUrl = 'https://phuonglam.com';

const paths = {
  index: path.join(root, 'index.html'),
  products: path.join(root, 'data', 'products.json'),
  settings: path.join(root, 'data', 'settings.json'),
  vouchers: path.join(root, 'data', 'vouchers.json'),
  home: path.join(root, 'data', 'home.json'),
  homeTemplate: path.join(root, 'tools', 'home_template.html'),
  cssDir: path.join(root, 'assets', 'css'),
  jsDir: path.join(root, 'assets', 'js'),
  babelStandalone: path.join(root, 'tools', 'vendor', 'babel-standalone-7.29.0.min.js'),
  generatedMediaDir: path.join(root, 'assets', 'media', 'generated'),
  generatedProductDir: path.join(root, 'assets', 'products', 'generated'),
  responsiveProductDir: path.join(root, 'assets', 'products', 'responsive'),
  productPagesDir: path.join(root, 'san-pham'),
  categoryPagesDir: path.join(root, 'danh-muc'),
};

const categoryFallback = {
  'nen-thom': 'Nến Xông',
  combo: 'Combo Xông Nhà',
  'thao-moc-xong': 'Thảo Mộc Xông',
  'bep-xong': 'Đèn Xông Tinh Dầu',
  'nu-tram': 'Nụ Trầm',
  'nen-tru': 'Nến Trụ',
  'nen-ly': 'Nến Ly',
  'phu-kien': 'Phụ Kiện Xông',
};

const categoryAliases = {
  'tinh-dau': 'bep-xong',
};

const normalizeCategoryId = (value) => categoryAliases[String(value || '')] || String(value || 'nen-thom');
const ensureDir = (dir) => fs.mkdirSync(dir, { recursive: true });

const resetDir = (dir) => {
  fs.rmSync(dir, { recursive: true, force: true });
  ensureDir(dir);
};

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const stripHtml = (value = '') => String(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const truncate = (value, max = 155) => {
  const text = stripHtml(value);
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
};

const slugify = (value) => {
  const slug = String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'san-pham';
};

const formatVnd = (value) => `${Number(value || 0).toLocaleString('vi-VN')}\u00a0đ`;

const jsonForHtml = (value) =>
  JSON.stringify(value, null, 2)
    .replace(/<\/script/gi, '<\\/script')
    .replace(/<!--/g, '<\\!--');

const jsonForInlineScript = (value) =>
  JSON.stringify(value)
    .replace(/<\/script/gi, '<\\/script')
    .replace(/<!--/g, '<\\!--');

const makeUniqueSlugs = (products) => {
  const seen = new Map();
  return products.map((product) => {
    const base = product.slug ? slugify(product.slug) : slugify(product.name);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return { ...product, slug: count ? `${base}-${count + 1}` : base };
  });
};

const dataUrlExt = (mime) => {
  if (mime === 'jpeg' || mime === 'jpg') return 'jpg';
  if (mime === 'png') return 'png';
  if (mime === 'webp') return 'webp';
  if (mime === 'gif') return 'gif';
  return 'bin';
};

const makeDataUrlExtractor = ({ dir, publicDir, prefix }) => {
  ensureDir(dir);
  const seen = new Map();
  let counter = 1;
  return (dataUrl) => {
    if (!String(dataUrl).startsWith('data:image/')) return dataUrl;
    if (seen.has(dataUrl)) return seen.get(dataUrl);

    const match = dataUrl.match(/^data:image\/([a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) return dataUrl;

    const ext = dataUrlExt(match[1].toLowerCase());
    const filename = `${prefix}-${String(counter).padStart(3, '0')}.${ext}`;
    counter += 1;
    const filePath = path.join(dir, filename);
    const publicPath = `${publicDir}/${filename}`;
    fs.writeFileSync(filePath, Buffer.from(match[2], 'base64'));
    seen.set(dataUrl, publicPath);
    return publicPath;
  };
};

const replaceDataUrlsInText = (text, extractor) =>
  text.replace(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g, (match) => extractor(match));

const replaceDataUrlsInObject = (value, extractor) => {
  if (typeof value === 'string') return extractor(value);
  if (Array.isArray(value)) return value.map((item) => replaceDataUrlsInObject(item, extractor));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, replaceDataUrlsInObject(item, extractor)])
    );
  }
  return value;
};

// Retired URLs (owner approved 2026-12-11). Each becomes an instant redirect page (canonical + meta refresh,
// which Google treats as a permanent redirect), so old links and search results land on the right page.
const legacyRedirects = {
  '/san-pham/ly-dung-nen-dat-nung-dung-bep-xong-an-toan-tien-cam/': '/san-pham/bo-phu-kien-xong-nha-dat-nung-dung-bep-nieu-tien-loi/',
  '/san-pham/la-dua-kho-tu-nhien-100g-phuong-lam/': '/san-pham/thao-moc-xong-nha-tu-nhien-tay-ue-khu-mui-xua-con-trung-nhieu-loai-tu-chon/',
  '/san-pham/la-khuynh-diep-kho-xong-nha-phuong-lam/': '/san-pham/thao-moc-xong-nha-tu-nhien-tay-ue-khu-mui-xua-con-trung-nhieu-loai-tu-chon/',
  '/san-pham/lat-cam-vang-say-kho-xong-nha-pha-tra-phuong-lam/': '/san-pham/thao-moc-xong-nha-tu-nhien-tay-ue-khu-mui-xua-con-trung-nhieu-loai-tu-chon/',
  '/san-pham/la-nguyet-que-kho-xong-nha-lam-gia-vi-phuong-lam/': '/san-pham/thao-moc-xong-nha-tu-nhien-tay-ue-khu-mui-xua-con-trung-nhieu-loai-tu-chon/',
  '/san-pham/go-xong-nha-phuong-lam-ngoc-am-xa-xi-do-palo-santo/': '/danh-muc/go-thom/',
  '/san-pham/thanh-go-xa-xi-do-10cm-de-ban-treo-phong-phuong-lam/': '/san-pham/go-xa-xi-do-dam-bao-xong-nha-phuong-lam/',
  '/san-pham/bo-xong-nha-tay-ue-thao-moc-khu-mui-thu-hut-may-man/': '/san-pham/bo-bep-xong-cao-cap-xong-thao-xong-nha-thu-gian-day-du/',
  '/san-pham/bo-xong-nha-thao-moc-mini-10cm-bep-nieu-dat-nung/': '/san-pham/bo-bep-xong-cao-cap-xong-thao-xong-nha-thu-gian-day-du/',
  '/san-pham/hot-quet-gas-thap-nen-dau-dai-an-co-the-thu-gon-tien-loi-i-phuong-lam/': '/danh-muc/phu-kien/',
  '/san-pham/tui-thom-treo-xe-treo-phong-tu-quan-ao-phuonglam-ngoc-am-xa-xi-do-hoa-dai-hoi-ca-phe-rang-ban-sao/': '/san-pham/tui-thom-treo-xe-treo-phong-tu-quan-ao-phuonglam-ngoc-am-xa-xi-do-hoa-dai-hoi-ca-phe-rang/',
  '/blog/huong-dan-xong/cach-chon-nen-tealight-4-gio-khong-khoi/': '/blog/kien-thuc/phan-biet-nen-tealight-2h-4h-8h/',
  '/blog/huong-dan-xong/bo-xong-nha-cho-nguoi-moi-dung-bep-nieu/': '/blog/huong-dan-xong/bo-xong-thao-moc-bao-gom-nhung-gi/',
};
const isRedirectedUrl = (url) => Object.hasOwn(legacyRedirects, String(url || '').replace(siteUrl, '').replace(/\/?$/, '/'));

const renderRedirectPage = (target) => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Đã chuyển trang | Phương Lâm</title>
  <link rel="canonical" href="${siteUrl}${target}" />
  <meta http-equiv="refresh" content="0; url=${target}" />
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash);</script>
</head>
<body><p>Trang đã chuyển. <a href="${target}">Mở trang mới</a>.</p></body>
</html>
`;

const writeRedirectPages = () => {
  for (const [from, to] of Object.entries(legacyRedirects)) {
    const dir = path.join(root, ...from.split('/').filter(Boolean));
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), renderRedirectPage(to));
  }
};

const extractInitialData = (dataScript) => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(dataScript, context);
  return {
    categories: context.window.CATEGORIES || [],
    blogPosts: (context.window.BLOG_POSTS || []).filter((post) => !isRedirectedUrl(post.url)),
  };
};

const firstImage = (product) => {
  const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  if (images[0]) return images[0];
  const variants = Array.isArray(product.variants) ? product.variants : [];
  return variants.map((variant) => variant.image).find(Boolean) || '';
};

const normalizeProductVariants = (product) => {
  if (!product || !Array.isArray(product.variants)) return [];
  return product.variants
    .map((variant, index) => ({
      id: variant.id || `variant_${index}`,
      name: String(variant.name || '').trim(),
      sku: String(variant.sku || '').trim(),
      price: Number(variant.price) || 0,
      originalPrice: variant.originalPrice ? Number(variant.originalPrice) : null,
      weight: variant.weight ? Number(variant.weight) : null,
      image: variant.image || '',
      options: variant.options && typeof variant.options === 'object' && !Array.isArray(variant.options) ? variant.options : {},
    }))
    .filter((variant) => variant.name && variant.price > 0);
};

const uniqueTruthy = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    if (!item || seen.has(item)) return false;
    seen.add(item);
    return true;
  });
};

const getStaticPriceInfo = (product) => {
  const variants = normalizeProductVariants(product);
  if (!variants.length) {
    return {
      price: Number(product.price) || 0,
      originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
      hasVariants: false,
    };
  }
  const cheapest = variants.reduce((best, variant) => (variant.price < best.price ? variant : best), variants[0]);
  return {
    price: cheapest.price,
    originalPrice: cheapest.originalPrice,
    hasVariants: true,
  };
};

const getStaticOptionGroups = (product, variants = normalizeProductVariants(product)) => {
  if (!Array.isArray(product.optionGroups)) return [];
  return product.optionGroups
    .filter((group) => group?.name && Array.isArray(group.values) && group.values.length)
    .map((group) => ({
      name: group.name,
      values: group.values.filter((value) =>
        variants.some((variant) => variant.options?.[group.name] === value)
      ),
    }))
    .filter((group) => group.values.length);
};

// Variant photos are left out: they sit on the option boxes and open in the main image when chosen.
const getProductGalleryImages = (product) => uniqueTruthy([
  firstImage(product),
  ...(Array.isArray(product.images) ? product.images : []),
]);

const renderStaticInlineMarkdown = (text) => escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

const renderStaticParagraphs = (text, productName = '') => {
  const lines = String(text || '').replace(/\r\n/g, '\n').trim().split('\n');
  if (!lines.length || !lines.some((line) => line.trim())) return '';
  const output = [];
  let paragraph = [];
  let bullets = [];
  let numbered = [];
  let skippedTitle = false;
  let skippedLeadTitle = false;
  const flushParagraph = () => {
    if (paragraph.length) output.push(`<p>${paragraph.map(renderStaticInlineMarkdown).join('<br>')}</p>`);
    paragraph = [];
  };
  const flushLists = () => {
    if (bullets.length) output.push(`<ul>${bullets.map((item) => `<li>${renderStaticInlineMarkdown(item)}</li>`).join('')}</ul>`);
    if (numbered.length) output.push(`<ol>${numbered.map((item) => `<li>${renderStaticInlineMarkdown(item)}</li>`).join('')}</ol>`);
    bullets = [];
    numbered = [];
  };
  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) { flushParagraph(); flushLists(); return; }
    if (/^-{3,}$/.test(line)) { flushParagraph(); flushLists(); return; }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushLists();
      if (heading[1] === '#' && !skippedTitle) { skippedTitle = true; return; }
      if (heading[2].trim().toLowerCase() === 'mô tả sản phẩm') return;
      const tag = heading[1].length === 1 ? 'h2' : 'h3';
      output.push(`<${tag}>${renderStaticInlineMarkdown(heading[2])}</${tag}>`);
      return;
    }
    const leadTitle = stripHtml(line).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi');
    const isLegacyLeadTitle = line.length <= 120
      && line === line.toLocaleUpperCase('vi')
      && !/[.!?:]$/.test(line);
    if (!skippedLeadTitle && (leadTitle === stripHtml(productName).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi') || leadTitle === 'mô tả sản phẩm' || isLegacyLeadTitle)) {
      skippedLeadTitle = true;
      return;
    }
    skippedLeadTitle = true;
    const labeledHeading = line.match(/^(?:✔|✅|📍|⚠️|📝|🔥|✨)\s*(.{2,70}):$/);
    if (labeledHeading) {
      flushParagraph(); flushLists();
      output.push(`<h3>${renderStaticInlineMarkdown(labeledHeading[1])}</h3>`);
      return;
    }
    if (line.startsWith('>')) {
      flushParagraph(); flushLists();
      output.push(`<blockquote>${renderStaticInlineMarkdown(line.replace(/^>\s?/, ''))}</blockquote>`);
      return;
    }
    const bullet = line.match(/^[-*•👉]\s+(.+)$/);
    const ordered = line.match(/^\d+[.)]\s+(.+)$/);
    if (bullet) { flushParagraph(); if (numbered.length) flushLists(); bullets.push(bullet[1]); return; }
    if (ordered) { flushParagraph(); if (bullets.length) flushLists(); numbered.push(ordered[1]); return; }
    if (bullets.length || numbered.length) flushLists();
    paragraph.push(line);
  });
  flushParagraph();
  flushLists();
  return output.join('\n      ');
};

const classifyProductContentHeading = (heading, sourceType) => {
  const normalized = stripHtml(heading).replace(/[📝📍⚠️✅✔️🔥✨🏺🫙🕯️🌿]/gu, '').trim().toLocaleLowerCase('vi');
  if (/lưu ý.*bảo quản|bảo quản.*lưu ý/.test(normalized)) return 'notes';
  if (/bảo quản/.test(normalized)) return 'storage';
  if (/lưu ý|an toàn|cảnh báo/.test(normalized)) return 'caution';
  if (/cách dùng|cách sử dụng|hướng dẫn|các bước|nấu nước|dùng với|xông khô/.test(normalized)) return 'usage';
  if (/thông số|thành phần|bộ gồm|bộ sản phẩm|trọn bộ|chi tiết sản phẩm|quy cách/.test(normalized)) return 'specs';
  if (/bảo hành|đổi trả|cam kết/.test(normalized)) return 'description';
  return sourceType === 'usage' ? 'usage' : 'description';
};

const normalizeStaticUsageSteps = (text) => {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
  const output = [];
  let step = null;
  let stepNumber = 0;
  const flushStep = () => {
    if (!step) return;
    stepNumber += 1;
    const detail = step.detail.join(' ').replace(/\s+/g, ' ').trim();
    output.push(`${stepNumber}. **${step.title}**${detail ? ` — ${detail}` : ''}`);
    step = null;
  };
  for (const line of lines) {
    const match = line.trim().match(/^\*\*Bước\s*\d+\s*[—–:-]\s*(.+?)\*\*\s*$/iu);
    if (match) {
      flushStep();
      step = { title: match[1].trim(), detail: [] };
      continue;
    }
    if (step && (/^\s*(?:#{1,6}\s|>|(?:✔|✅|📍|⚠️|📝|🔥|✨)\s*[^\n]*:)/u.test(line))) flushStep();
    if (step) step.detail.push(line.trim());
    else output.push(line);
  }
  flushStep();
  return output.join('\n');
};

const splitProductContent = (text, sourceType = 'description', productName = '') => {
  const lines = String(text || '').replace(/\r\n/g, '\n').trim().split('\n');
  const blocks = [];
  let heading = '';
  let content = [];
  let skippedTitle = false;
  let skippedLeadTitle = false;
  const flush = () => {
    const body = content.join('\n').trim();
    const normalizedHeading = stripHtml(heading).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi');
    const normalizedProductName = stripHtml(productName).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi');
    if (body && normalizedHeading !== 'mô tả sản phẩm' && normalizedHeading !== normalizedProductName) {
      blocks.push({ heading, body, type: heading ? classifyProductContentHeading(heading, sourceType) : sourceType });
    }
    content = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const inlineCaution = line.match(/^(?:>\s*)?(?:⚠️\s*)?\*\*((?:Lưu ý|Cảnh báo|An toàn)[^*]{0,70})\*\*[:：]?\s*(.*)$/iu);
    if (inlineCaution) {
      flush();
      heading = inlineCaution[1].trim();
      content = [inlineCaution[2].trim()];
      continue;
    }
    const markdownHeading = line.match(/^(#{1,6})\s+(.+)$/);
    const labelHeading = line.match(/^(?:✔|✅|📍|⚠️|📝|🔥|✨)?\s*(.{2,70}):$/u);
    const nextHeading = markdownHeading?.[2] || labelHeading?.[1];
    if (nextHeading) {
      flush();
      if (markdownHeading?.[1] === '#' && !skippedTitle) {
        skippedTitle = true;
        heading = '';
        continue;
      }
      const normalized = stripHtml(nextHeading).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi');
      const normalizedProductName = stripHtml(productName).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi');
      if (normalized === 'mô tả sản phẩm' || normalized === normalizedProductName) {
        heading = '';
        skippedLeadTitle = true;
        continue;
      }
      heading = nextHeading.trim();
      continue;
    }
    const legacyTitle = line.length <= 120
      && line === line.toLocaleUpperCase('vi')
      && !/[.!?:]$/.test(line);
    if (!skippedLeadTitle && (legacyTitle || line.toLocaleLowerCase('vi') === 'mô tả sản phẩm')) {
      skippedLeadTitle = true;
      continue;
    }
    skippedLeadTitle = true;
    content.push(rawLine);
  }
  flush();
  return blocks;
};

const renderProductContentBlock = (block, productName, allowSpecTable = false) => {
  const sourceBody = block.type === 'usage' ? normalizeStaticUsageSteps(block.body) : block.body;
  const lines = sourceBody.split('\n');
  const rows = [];
  const remaining = [];
  if (allowSpecTable) {
    for (const line of lines) {
      const match = line.trim().match(/^(?:[-*•]\s*)?\*\*([^*]{2,80})\*\*\s*(?:[—–-]\s*|\s+)(.+)$/u);
      if (match && !match[1].trim().endsWith(':')) rows.push(`<tr><th scope="row">${renderStaticInlineMarkdown(match[1].trim())}</th><td>${renderStaticInlineMarkdown(match[2].trim())}</td></tr>`);
      else remaining.push(line);
    }
  }
  const heading = block.heading ? `<h3>${renderStaticInlineMarkdown(block.heading)}</h3>` : '';
  const table = rows.length >= 2
    ? `<div class="product-spec-table-wrap"><table class="product-spec-table" aria-label="Thông tin chi tiết sản phẩm"><tbody>${rows.join('')}</tbody></table></div>`
    : '';
  const body = renderStaticParagraphs(rows.length >= 2 ? remaining.join('\n') : sourceBody, productName);
  return `${heading}${body}${table}`;
};

const renderProductContentSection = ({ id, title, blocks, productName, className = '' }) => {
  if (!blocks.length) return '';
  const normalizedTitle = stripHtml(title).trim().toLocaleLowerCase('vi');
  const content = blocks.map((block) => {
    const normalizedHeading = stripHtml(block.heading).replace(/[:.!]+$/, '').trim().toLocaleLowerCase('vi');
    const visibleBlock = normalizedHeading === normalizedTitle ? { ...block, heading: '' } : block;
    return renderProductContentBlock(visibleBlock, productName, block.type === 'specs');
  }).join('\n');
  if (!content.trim()) return '';
  if (className === 'product-caution-section') {
    return `<aside class="content product-content-section product-callout product-callout-warning" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${title}</h2>${content}</aside>`;
  }
  if (className === 'product-notes-section') {
    return `<aside class="content product-content-section product-callout product-callout-note" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${title}</h2>${content}</aside>`;
  }
  return `<section class="content product-content-section ${className}" id="${id}"><h2>${title}</h2>${content}</section>`;
};

const getStaticOptionImage = (product, variants, groupName, value) => {
  const optionImages = product.optionImages && typeof product.optionImages === 'object' ? product.optionImages : {};
  if (typeof optionImages[`${groupName}:${value}`] === 'string') return optionImages[`${groupName}:${value}`];
  if (typeof optionImages[value] === 'string') return optionImages[value];
  if (optionImages[groupName] && typeof optionImages[groupName][value] === 'string') return optionImages[groupName][value];
  return variants.find((variant) => variant.options?.[groupName] === value && variant.image)?.image || '';
};

const renderStaticVariantPill = ({ value, image = '', attrs = '' }) => {
  const thumb = image
    ? `\n          <img class="variant-pill-thumb" src="${escapeHtml(image)}"${responsiveImageAttrs(image, '(max-width: 820px) 46px, 54px')} alt="" loading="lazy" />`
    : '';
  return `<button class="variant-pill" type="button" aria-pressed="false" data-option-value="${escapeHtml(value)}"${attrs}>${thumb}
          <span class="variant-pill-text">${escapeHtml(value)}</span>
        </button>`;
};

const responsiveImageAttrs = (src, sizes) => {
  if (!src || typeof src !== 'string' || src.startsWith('data:')) return '';
  const pathOnly = src.split('?')[0];
  if (!pathOnly.startsWith('/assets/products/mirrored/') && !pathOnly.startsWith('/assets/products/uploads/')) return '';
  const fileName = pathOnly.split('/').pop() || '';
  const baseName = fileName.replace(/\.[^.]+$/, '');
  if (!baseName) return '';
  const candidates = [480, 720]
    .filter((width) => fs.existsSync(path.join(paths.responsiveProductDir, `${baseName}-${width}.webp`)))
    .map((width) => `/assets/products/responsive/${baseName}-${width}.webp ${width}w`);
  if (!candidates.length) return '';
  const srcset = [...candidates, `${src} 900w`].join(', ');
  return ` srcset="${escapeHtml(srcset)}" sizes="${escapeHtml(sizes)}"`;
};

const collectResponsiveProductImages = (value, images = new Set()) => {
  if (Array.isArray(value)) {
    value.forEach((item) => collectResponsiveProductImages(item, images));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((item) => collectResponsiveProductImages(item, images));
  } else if (typeof value === 'string') {
    const publicPath = value.split('?', 1)[0];
    if (publicPath.startsWith('/assets/products/mirrored/') || publicPath.startsWith('/assets/products/uploads/')) {
      images.add(publicPath);
    }
  }
  return images;
};

const verifyResponsiveProductImages = (products) => {
  const missing = [];
  for (const publicPath of collectResponsiveProductImages(products)) {
    const fileName = publicPath.split('/').pop() || '';
    const baseName = fileName.replace(/\.[^.]+$/, '');
    const original = path.join(root, publicPath.slice(1));
    if (!fs.existsSync(original)) {
      missing.push(publicPath);
      continue;
    }
    for (const width of [480, 720]) {
      const responsive = path.join(paths.responsiveProductDir, `${baseName}-${width}.webp`);
      if (!fs.existsSync(responsive)) missing.push(`/assets/products/responsive/${baseName}-${width}.webp`);
    }
  }
  if (missing.length) {
    throw new Error(`Missing responsive product images:\n${missing.join('\n')}`);
  }
};

const absoluteUrl = (url) => {
  if (!url) return '';
  if (/^https?:\/\//.test(url)) return url;
  if (url.startsWith('/')) return `${siteUrl}${url}`;
  return `${siteUrl}/${url.replace(/^\.\//, '')}`;
};

const writeStaticCss = () => {
  // Design tokens first, so static pages and hand-built blog posts share them with the React pages.
  const tokens = fs.readFileSync(path.join(paths.cssDir, 'tokens.css'), 'utf8').trim();
  const css = `${tokens}
:root {
  --seo-primary: var(--color-primary);
  --seo-text: var(--color-text);
  --seo-muted: var(--color-text-muted);
  --seo-border: var(--color-border);
  --seo-bg: var(--color-background);
}
* { box-sizing: border-box; }
html { width: 100%; max-width: 100%; overflow-x: clip; }
body { margin: 0; width: 100%; max-width: 100%; overflow-x: clip; font-family: var(--font-body); color: var(--seo-text); background: var(--color-background); line-height: 1.65; }
a { color: inherit; }
:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
.seo-header { position: sticky; top: 0; z-index: 20; background: #fff; border-bottom: 1px solid var(--color-border); }
.seo-header-inner { max-width: 1320px; margin: 0 auto; padding: 0 28px; min-height: 88px; display: flex; gap: 22px; align-items: center; justify-content: space-between; }
.seo-logo { display: flex; align-items: center; flex-shrink: 0; text-decoration: none; }
.seo-logo img { height: 80px; width: auto; display: block; transform: translateY(-7px); }
.seo-menu-toggle { position: absolute; opacity: 0; pointer-events: none; }
.seo-menu-btn { display: none; width: 42px; height: 42px; border: 0; background: transparent; border-radius: 10px; align-items: center; justify-content: center; cursor: pointer; }
.seo-menu-icon, .seo-menu-icon::before, .seo-menu-icon::after { display: block; width: 22px; height: 2px; border-radius: 2px; background: #333; content: ""; transition: transform .2s ease, opacity .2s ease; }
.seo-menu-icon { position: relative; }
.seo-menu-icon::before { position: absolute; top: -7px; left: 0; }
.seo-menu-icon::after { position: absolute; top: 7px; left: 0; }
.seo-menu-toggle:checked ~ .seo-actions .seo-menu-icon { background: transparent; }
.seo-menu-toggle:checked ~ .seo-actions .seo-menu-icon::before { transform: translateY(7px) rotate(45deg); }
.seo-menu-toggle:checked ~ .seo-actions .seo-menu-icon::after { transform: translateY(-7px) rotate(-45deg); }
.seo-nav { display: flex; gap: 16px; flex: 1; justify-content: center; align-items: center; flex-wrap: nowrap; font-size: 14.5px; color: var(--color-text); font-weight: 700; }
.seo-nav a { text-decoration: none; white-space: nowrap; transition: color .2s ease; }
.seo-nav a:hover { color: var(--seo-primary); }
.seo-actions { display: flex; align-items: center; gap: 10px; }
.seo-icon-link, .seo-cart { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border: 0; border-radius: 10px; color: var(--color-text-muted); text-decoration: none; background: transparent; }
.seo-cart-wrap { position: relative; display: inline-flex; }
.seo-minicart { display: none; position: absolute; top: 100%; right: 0; padding-top: 8px; z-index: 120; }
@media (hover: hover) and (min-width: 768px) {
  .seo-cart-wrap:hover .seo-minicart, .seo-cart-wrap:focus-within .seo-minicart { display: block; }
}
.seo-minicart-panel { width: 340px; background: #fff; border: 1px solid var(--color-border); border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,.16); padding: 14px; text-align: left; }
.seo-minicart-title { font-size: 15px; font-weight: 800; color: var(--color-text); margin-bottom: 10px; }
.seo-minicart-empty { font-size: 14px; color: var(--color-text-muted); margin: 6px 0 12px; }
.seo-minicart-list { max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
.seo-minicart-row { display: flex; gap: 10px; align-items: center; color: var(--color-text); text-decoration: none; }
.seo-minicart-row img { width: 52px; height: 52px; object-fit: cover; border-radius: 8px; background: var(--color-primary-tint); flex-shrink: 0; }
.seo-minicart-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.seo-minicart-name { font-size: 13.5px; font-weight: 700; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.seo-minicart-variant { font-size: 12px; color: var(--color-text-muted); }
.seo-minicart-price { font-size: 13px; font-weight: 700; color: var(--seo-primary); }
.seo-minicart-total { display: flex; justify-content: space-between; border-top: 1px solid var(--color-border); margin-top: 12px; padding-top: 10px; font-size: 14px; }
.seo-minicart-total strong { color: var(--seo-primary); }
.seo-minicart-btn { display: block; margin-top: 12px; padding: 11px 0; border-radius: 10px; background: var(--seo-primary); color: #fff; font-size: 14px; font-weight: 800; text-align: center; text-decoration: none; }
.seo-cart-count { position: absolute; top: -7px; right: -7px; min-width: 20px; height: 20px; border-radius: 999px; background: var(--seo-primary); color: #fff; font-size: 11px; font-weight: 900; display: inline-flex; align-items: center; justify-content: center; padding: 0 5px; }
.seo-footer { max-width: 1120px; margin: 50px auto 0; padding: 22px 20px; display: flex; gap: 18px; align-items: center; justify-content: space-between; border-top: 1px solid var(--seo-border); color: var(--seo-muted); font-size: 14px; }
.static-toast { position: fixed; left: 50%; bottom: 22px; transform: translate(-50%, 14px); z-index: 30; background: #15331a; color: #fff; border-radius: 999px; padding: 12px 18px; box-shadow: 0 14px 34px rgba(0,0,0,.18); opacity: 0; pointer-events: none; transition: opacity .2s ease, transform .2s ease; font-weight: 800; font-size: 14px; }
.static-toast.is-visible { opacity: 1; transform: translate(-50%, 0); }
.seo-main { width: 100%; max-width: 1120px; margin: 0 auto; padding: 20px; overflow-x: hidden; }
.category-main { max-width: 1320px; }
.product-main { max-width: 1240px; }
.breadcrumb { font-size: 14px; color: var(--seo-muted); margin: -8px 0 10px; overflow-wrap: anywhere; }
.breadcrumb a { color: var(--seo-muted); text-decoration: none; display: inline-block; padding: 10px 0; }
.breadcrumb a:hover { color: var(--color-primary-strong); text-decoration: underline; }
.category-layout { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 28px; align-items: start; margin-top: 26px; }
.category-sidebar { position: sticky; top: 108px; display: grid; gap: 8px; padding: 14px; border: 1px solid var(--seo-border); border-radius: 14px; background: #fff; box-shadow: 0 12px 30px rgba(22, 63, 22, .06); }
.category-sidebar-title { margin: 0 0 4px; color: var(--seo-text); font-size: 14px; font-weight: 900; text-transform: uppercase; }
.category-side-link { display: block; padding: 12px; min-height: 44px; box-sizing: border-box; border-radius: 9px; color: var(--color-text-muted); text-decoration: none; font-size: 14px; font-weight: 800; transition: background .16s ease, color .16s ease, transform .16s ease; }
.category-side-link:hover { background: var(--color-primary-tint); color: var(--color-primary-strong); transform: translateX(2px); }
.category-side-link.is-active { background: var(--color-primary-tint); color: var(--color-primary-strong); }
.category-content { min-width: 0; }
.product-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 36px; align-items: start; min-width: 0; }
.product-gallery { display: grid; gap: 12px; min-width: 0; }
.product-image { width: 100%; border-radius: var(--radius-md); border: 1px solid var(--seo-border); background: var(--seo-bg); aspect-ratio: 1 / 1; object-fit: cover; }
.product-thumbs-wrap { position: relative; min-width: 0; }
.product-thumbs { display: flex; gap: 8px; overflow-x: auto; overflow-y: hidden; padding: 2px; scroll-snap-type: x proximity; scrollbar-width: none; }
.product-thumbs::-webkit-scrollbar { display: none; }
.product-thumb { flex: none; width: 76px; padding: 0; border: 2px solid var(--seo-border); border-radius: var(--radius-sm); background: #fff; cursor: pointer; overflow: hidden; transition: border-color .15s ease, box-shadow .15s ease; scroll-snap-align: start; }
.product-thumb img { width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: cover; display: block; background: var(--seo-bg); }
.product-thumb.is-active { border-color: var(--seo-primary); box-shadow: 0 0 0 1px var(--color-primary); }
.thumb-arrow { position: absolute; top: 50%; transform: translateY(-50%); z-index: 2; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: #fff; color: #1f1f1f; box-shadow: 0 2px 10px rgb(0 0 0 / .2); cursor: pointer; font-size: 0; }
.thumb-arrow[hidden] { display: none; }
.thumb-arrow::before { content: ""; position: absolute; inset: 0; margin: auto; width: 7px; height: 7px; border: solid currentColor; border-width: 1.5px 1.5px 0 0; border-radius: 1px; transform: translateX(-1px) rotate(45deg); }
.thumb-arrow.prev::before { transform: translateX(1px) rotate(-135deg); }
/* Tap area stays 40px around the 28px button. */
.thumb-arrow::after { content: ""; position: absolute; inset: -6px; }
.thumb-arrow.prev { left: 0; }
.thumb-arrow.next { right: 0; }
.product-kicker { display: flex; align-items: center; gap: 10px; color: var(--color-text-muted); font-size: 14px; font-weight: 600; margin: 0 0 8px; }
.product-code { padding: 2px 10px; border-radius: 6px; background: var(--color-text); color: #fff; font-weight: 700; }
h1 { font-size: clamp(28px, 5vw, 52px); line-height: 1.08; margin: 0 0 16px; letter-spacing: 0; overflow-wrap: anywhere; }
.product-layout h1 { font-size: 28px; line-height: 1.3; font-weight: 700; margin: 0 0 14px; }
h2 { font-size: clamp(22px, 3vw, 32px); line-height: 1.18; margin: 36px 0 12px; }
.price { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; color: var(--color-price); font-size: 30px; font-weight: 800; margin: 0 0 8px; font-variant-numeric: tabular-nums; }
.original-price { color: var(--color-price-old); text-decoration: line-through; font-size: 18px; }
.summary, .content { color: var(--color-text); font-size: 17px; overflow-wrap: anywhere; }
.product-layout .summary-box { line-height: 1.6; margin: 0; padding: 0; border: 0; color: var(--color-text-muted); }
.content p { margin: 0 0 14px; }
.content h2, .content h3 { color: var(--seo-text); line-height: 1.35; margin: 24px 0 10px; }
.content h2 { font-size: 22px; }
.content h3 { font-size: 18px; }
.content ul, .content ol { margin: 0 0 18px; padding-left: 24px; }
.content li { margin: 0 0 8px; padding-left: 3px; }
.content blockquote { margin: 12px 0 18px; padding: 12px 16px; border-left: 3px solid #8ab77e; border-radius: 0 8px 8px 0; background: var(--seo-bg); color: var(--color-text-muted); }
.meta-list { display: grid; gap: 10px; padding: 18px; border: 1px solid var(--seo-border); border-radius: 14px; background: var(--seo-bg); margin: 22px 0; }
.cta { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; background: var(--color-primary); color: var(--color-on-primary); text-decoration: none; border-radius: var(--radius-md); padding: 0 20px; font-weight: 700; margin-top: 10px; transition: background-color .2s ease-out; }
.cta:hover { background: var(--color-primary-strong); }
.buy-box { display: grid; gap: 20px; margin-top: 24px; }
.buy-options { display: grid; gap: 24px; }
.buy-label { display: grid; gap: 6px; font-size: 14px; font-weight: 700; color: var(--color-text); }
.buy-select, .buy-qty { width: 100%; min-height: 48px; border: 1.5px solid var(--color-border-strong); border-radius: var(--radius-sm); padding: 12px 14px; font: inherit; font-size: 16px; background: #fff; color: var(--seo-text); }
.variant-group { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; align-items: start; }
.variant-label { color: var(--color-text); font-size: 18px; font-weight: 700; padding-top: 0; }
.variant-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; min-width: 0; }
.variant-pill { display: flex; align-items: center; gap: 10px; min-height: 68px; max-width: 100%; padding: 6px 10px 6px 6px; border: 1px solid #b9c2bc; border-radius: var(--radius-sm); background: #fff; color: var(--seo-text); font: inherit; font-size: 15px; line-height: 1.35; text-align: left; cursor: pointer; transition: border-color .15s ease, color .15s ease; }
.variant-pill:not(:has(img)) { min-height: 56px; padding-left: 12px; }
.variant-pill:hover { border-color: var(--color-primary); color: var(--color-primary-strong); }
.variant-pill.is-active { border-color: var(--color-primary); box-shadow: 0 0 0 1px var(--color-primary); color: var(--color-text); }
.variant-pill.is-hidden { display: none; }
.variant-pill-thumb { width: 54px; height: 54px; object-fit: cover; border-radius: 6px; flex-shrink: 0; background: var(--seo-bg); }
.variant-pill-text { min-width: 0; overflow-wrap: anywhere; line-height: 1.3; }
.voucher-note { margin: 0 0 12px; font-size: 14px; line-height: 1.6; color: var(--color-primary-strong); }
.voucher-note span { display: inline-block; margin-right: 10px; }
.pill-price { display: block; }
.pill-price b { color: var(--color-price); font-weight: 700; white-space: nowrap; }
.pill-price s, .pill-price i { display: inline-block; margin-left: 6px; font-size: 12px; white-space: nowrap; }
.pill-price s { color: var(--color-price-old); }
.pill-price i { padding: 1px 5px; border-radius: 6px; background: var(--color-primary-tint); color: var(--color-primary-strong); font-style: normal; font-weight: 700; }
.buy-purchase { display: grid; gap: 18px; }
.buy-zalo { margin: 0; font-size: 16px; }
.variant-options.variant-options-split { grid-template-rows: repeat(var(--split-rows), auto); grid-auto-flow: column; }
.herb-guide summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-size: 14px; font-weight: 700; color: var(--color-primary-strong); text-decoration: underline; }
.herb-guide table { width: 100%; border-collapse: collapse; font-size: 13px; line-height: 1.45; }
.herb-guide th, .herb-guide td { border: 1px solid var(--seo-border); padding: 8px 10px; text-align: left; vertical-align: top; }
.herb-guide tbody th { width: 34%; }
.herb-guide small { display: block; margin-top: 2px; font-weight: 400; font-size: 12px; opacity: .75; }
.qty-row { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 14px; align-items: center; }
.qty-label { color: var(--color-text); font-size: 14px; font-weight: 700; }
.qty-line { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.qty-stepper { display: inline-grid; grid-template-columns: 44px 56px 44px; height: 44px; border: 1.5px solid var(--color-border-strong); border-radius: var(--radius-sm); overflow: hidden; background: #fff; }
.qty-stepper button { border: 0; border-right: 1px solid var(--seo-border); background: #fff; color: var(--color-text); font-size: 22px; cursor: pointer; }
.qty-stepper button:last-child { border-right: 0; border-left: 1px solid var(--seo-border); }
.buy-qty { width: 100%; border: 0; border-radius: 0; padding: 0; text-align: center; font: inherit; font-weight: 800; color: var(--seo-text); background: #fff; appearance: textfield; -webkit-appearance: textfield; }
.buy-qty::-webkit-inner-spin-button, .buy-qty::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.stock-note { color: var(--color-text-muted); font-size: 14px; font-weight: 700; }
.buy-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; align-items: stretch; }
.buy-btn { border: 2px solid var(--color-primary); border-radius: var(--radius-md); padding: 0 18px; min-height: 52px; background: var(--color-surface); color: var(--color-primary-strong); font: inherit; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 10px; }
.buy-icon { width: 24px; height: 24px; flex: 0 0 auto; stroke: currentColor; }
.price-badge[hidden] { display: none; }
.price-badge:not([hidden]) { display: inline-flex; align-items: center; min-height: 24px; padding: 4px 8px; align-self: center; border-radius: var(--radius-pill); background: var(--color-sale); color: #fff; font-size: 13px; font-weight: 700; line-height: 1; vertical-align: middle; }
.trust-row { list-style: none; margin: 0; padding: 12px; border: 1px solid var(--color-border); display: grid; grid-template-columns: 1fr 1fr; gap: 4px 12px; background: var(--color-background); border-radius: var(--radius-md); }
.trust-row a { display: flex; align-items: center; gap: 8px; min-height: 44px; color: var(--color-text); font-size: 14px; text-decoration: none; }
.trust-row a:hover { color: var(--color-primary-strong); text-decoration: underline; }
.trust-row svg { width: 20px; height: 20px; flex-shrink: 0; color: var(--color-primary); }
.sticky-buy { display: none; }
@media (max-width: 767px) {
  .price { font-size: 26px; gap: 4px 8px; }
  .original-price { font-size: 16px; }
  .trust-row { grid-template-columns: 1fr; }
  .sticky-buy:not([hidden]) { position: fixed; left: 0; right: 0; bottom: 0; z-index: 25; display: grid; grid-template-columns: auto 1fr 1fr; gap: 8px; align-items: center; padding: 10px 12px calc(10px + env(safe-area-inset-bottom)); background: var(--color-surface); border-top: 1px solid var(--color-border); box-shadow: 0 -8px 24px rgba(31, 42, 31, .08); }
  .sticky-buy .buy-btn, .sticky-buy .buy-now-btn { min-height: 48px; padding: 0 10px; font-size: 14px; }
  .sticky-buy-price { font-size: 18px; font-weight: 800; color: var(--color-price); font-variant-numeric: tabular-nums; padding-right: 2px; }
  body.has-sticky-buy { padding-bottom: 76px; }
}
.buy-now-btn { border: 2px solid var(--color-primary); border-radius: var(--radius-md); padding: 0 18px; min-height: 52px; background: var(--color-primary); color: var(--color-on-primary); font: inherit; font-weight: 700; cursor: pointer; }
.buy-btn, .buy-now-btn { transition: background-color .2s ease-out, border-color .2s ease-out, transform .15s ease-out; }
.buy-btn:hover, .buy-now-btn:hover { transform: none; }
.buy-btn:hover { background: var(--color-primary-tint); }
.buy-now-btn:hover { background: var(--color-primary-strong); border-color: var(--color-primary-strong); }
.buy-btn:active, .buy-now-btn:active { transform: translateY(1px); }
.buy-btn:focus-visible, .buy-now-btn:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .buy-btn, .buy-now-btn { transition: none; }
  .buy-btn:hover, .buy-now-btn:hover { transform: none; }
}
.buy-link { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; border: 2px solid var(--color-primary); border-radius: var(--radius-md); padding: 0 16px; color: var(--color-primary-strong); background: var(--color-surface); text-decoration: none; font-weight: 700; }
.buy-status { min-height: 22px; color: var(--color-primary-strong); font-weight: 700; font-size: 14px; }
.buy-status:empty { display: none; }
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 24px; }
.card { border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; background: var(--color-surface); box-shadow: var(--shadow-md); text-decoration: none; display: flex; flex-direction: column; }
.category-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 18px; margin-top: 0; }
.category-grid .card { transition: transform .2s ease-out, box-shadow .2s ease-out; }
.category-grid .card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
.category-grid .card-body { padding: 12px; }
.category-grid .card-title { font-size: 15px; font-weight: 600; line-height: 1.35; }
.category-grid .card-price { font-size: 18px; }
.card img { width: 100%; height: auto; aspect-ratio: 1 / 1; object-fit: cover; background: var(--seo-bg); display: block; }
.card-body { padding: 12px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
.card-title { font-weight: 600; line-height: 1.35; margin: 0; font-size: 15px; color: var(--color-text); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.card-price { color: var(--color-price); font-weight: 800; font-variant-numeric: tabular-nums; }
.card-media { position: relative; }
.card-badge { position: absolute; top: 8px; left: 8px; display: inline-flex; align-items: center; min-height: 22px; padding: 4px 8px; border-radius: var(--radius-pill); background: var(--color-sale); color: #fff; font-size: 12px; font-weight: 700; line-height: 1; }
.card-price-prefix { font-size: 13px; font-weight: 600; color: var(--color-text-muted); }
.card-price-old { font-size: 14px; font-weight: 500; color: var(--color-price-old); text-decoration: line-through; white-space: nowrap; }
.card-cta { margin-top: auto; display: flex; align-items: center; justify-content: center; min-height: 44px; border: 2px solid var(--color-primary); border-radius: var(--radius-md); color: var(--color-primary-strong); font-size: 14px; font-weight: 700; transition: background-color .2s ease-out; }
.card:hover .card-cta { background: var(--color-primary-tint); }
.category-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin: 0 0 16px; }
.category-count { margin: 0; color: var(--color-text-muted); font-size: 14px; }
.category-sort { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: var(--color-text); }
.category-sort select { min-height: 44px; padding: 0 12px; border: 1.5px solid var(--color-border-strong); border-radius: var(--radius-sm); background: #fff; font: inherit; font-weight: 500; color: var(--color-text); }
.category-intro { max-width: 780px; color: var(--seo-muted); font-size: 17px; }
.category-empty { grid-column: 1 / -1; color: var(--seo-muted); padding: 20px 0; }
.info-page { max-width: 820px; margin: 0 auto; padding: 8px 0 20px; }
.info-page h1 { font-size: clamp(26px, 4vw, 36px); line-height: 1.15; margin: 0 0 12px; color: var(--seo-text); }
.info-page .info-lead { font-size: 17px; line-height: 1.7; color: var(--seo-muted); margin: 0 0 26px; }
.info-page h2 { font-size: 21px; margin: 28px 0 10px; color: var(--seo-text); }
.info-page p, .info-page li { font-size: 16px; line-height: 1.75; color: var(--seo-text); }
.info-page ul { padding-left: 22px; margin: 8px 0 14px; }
.info-page a { color: var(--seo-primary); font-weight: 600; }
.info-page .info-box { background: var(--seo-bg); border: 1px solid var(--seo-border); border-radius: 14px; padding: 16px 18px; margin: 16px 0; }
.seo-footer-links { display: flex; flex-wrap: wrap; gap: 6px 18px; }
.seo-footer-links a { color: var(--seo-muted); text-decoration: none; display: inline-flex; align-items: center; min-height: 44px; }
.seo-footer-links a:hover { color: var(--seo-primary); text-decoration: underline; }
.blog-hero { border-radius: 24px; padding: 42px 34px; background: linear-gradient(135deg,var(--color-primary-strong),#43a047); color: #fff; text-align: center; margin-bottom: 28px; }
.blog-hero h1 { color: #fff; font-size: clamp(28px, 4vw, 42px); line-height: 1.12; margin-bottom: 12px; }
.blog-hero p { max-width: 680px; margin: 0 auto; opacity: .9; font-size: 16px; line-height: 1.65; }
.blog-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; }
.blog-card { display: block; overflow: hidden; border: 1px solid var(--seo-border); border-radius: 16px; background: #fff; color: inherit; text-decoration: none; box-shadow: 0 2px 12px rgba(22, 63, 22, .06); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease; }
.blog-card:hover { transform: translateY(-6px); border-color: rgba(49, 130, 35, .32); box-shadow: 0 18px 34px rgba(22, 63, 22, .14); }
.blog-card img { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; background: var(--seo-bg); }
.blog-card-body { padding: 18px 18px 20px; }
.blog-tag { display: inline-flex; margin-bottom: 10px; padding: 4px 10px; border-radius: 999px; background: var(--color-primary-tint); color: var(--color-primary-strong); font-size: 12px; font-weight: 900; text-transform: uppercase; }
.blog-card-title { margin: 0 0 10px; font-size: 16px; line-height: 1.45; font-weight: 900; }
.blog-excerpt { margin: 0 0 14px; color: var(--seo-muted); font-size: 13px; line-height: 1.65; }
.blog-meta { display: flex; justify-content: space-between; gap: 12px; color: var(--color-text-muted); font-size: 12px; font-weight: 700; }
@media (max-width: 1023px) {
  .pill-price b { display: block; }
  .pill-price s { margin-left: 0; }
}
@media (max-width: 820px) {
  .seo-header-inner { min-height: 68px; padding: 0 8px 0 12px; gap: 4px; }
  .seo-logo img { height: 66px; transform: translateY(-5px); }
  .seo-menu-btn { display: inline-flex; }
  .seo-nav { position: absolute; top: 100%; left: 0; right: 0; display: none; flex-direction: column; align-items: stretch; gap: 0; background: #fff; border-top: 1px solid var(--color-border); box-shadow: 0 18px 34px rgba(28, 43, 28, .08); padding: 8px 22px 14px; font-size: 15px; }
  .seo-menu-toggle:checked ~ .seo-nav { display: flex; }
  .seo-nav a { padding: 11px 0; border-bottom: 1px solid #f5f5f5; }
  .seo-actions { gap: 4px; }
  .seo-icon-link, .seo-cart, .seo-menu-btn { width: 44px; height: 44px; }
  .seo-main { padding: 16px; }
  .category-layout { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .category-sidebar { position: static; display: flex; gap: 8px; overflow-x: auto; padding: 10px; scrollbar-width: none; }
  .category-sidebar::-webkit-scrollbar { display: none; }
  .category-sidebar-title { flex: 0 0 auto; align-self: center; margin: 0 4px 0 0; white-space: nowrap; }
  .category-side-link { flex: 0 0 auto; white-space: nowrap; }
  .product-layout { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .product-thumb { width: 64px; }
  h1 { font-size: 28px; line-height: 1.15; }
  .product-layout h1 { font-size: 22px; }
  .variant-pill { gap: 8px; padding: 5px 6px 5px 5px; font-size: 14px; }
  .variant-pill-thumb { width: 46px; height: 46px; }
  .pill-price s, .pill-price i { font-size: 11px; }
  .pill-price i { margin-left: 3px; padding: 1px 4px; }
  .buy-options, .buy-row, .qty-row { grid-template-columns: 1fr; }
  .qty-stepper { grid-template-columns: 44px 56px 44px; height: 44px; }
  .grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .category-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .blog-hero { padding: 30px 18px; border-radius: 18px; }
  .blog-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .seo-footer { align-items: flex-start; flex-direction: column; margin-top: 34px; }
}
.product-content-shell { width: 100%; max-width: 840px; margin: 36px auto 0; }
.product-reading-column { min-width: 0; max-width: 780px; margin: 0 auto; }
.product-content-nav { display: flex; gap: 8px; overflow-x: auto; margin: 0 0 28px; padding: 0 0 12px; border-bottom: 1px solid var(--color-border); scrollbar-width: thin; -webkit-overflow-scrolling: touch; }
.product-content-nav a { flex: 0 0 auto; color: var(--color-primary-strong); font-size: 14px; font-weight: 700; text-decoration: none; padding: 9px 13px; border: 1px solid var(--color-border); border-radius: 999px; white-space: nowrap; }
.product-content-nav a:hover, .product-content-nav a:focus-visible { background: var(--color-primary-tint); text-decoration: underline; outline-color: var(--color-primary); }
.product-content-section { margin: 0 0 34px; scroll-margin-top: 104px; }
.product-content-section h2 { margin: 0 0 16px; padding-bottom: 10px; border-bottom: 1px solid var(--color-border); font-size: 26px; line-height: 1.3; }
.product-content-section h3 { margin: 24px 0 10px; font-size: 19px; line-height: 1.4; }
.product-content-section p, .product-content-section li { font-size: 17px; line-height: 1.72; }
.product-content-section p { margin-bottom: 14px; }
.product-content-section ul, .product-content-section ol { margin: 0 0 18px; padding-left: 24px; }
.product-spec-table-wrap { max-width: 100%; margin: 14px 0 22px; overflow-x: auto; border: 1px solid var(--color-border); border-radius: 12px; }
.product-spec-table { width: 100%; border-collapse: collapse; font-size: 16px; line-height: 1.6; }
.product-spec-table th, .product-spec-table td { padding: 12px 14px; border-bottom: 1px solid var(--color-border); text-align: left; vertical-align: top; }
.product-spec-table tr:last-child th, .product-spec-table tr:last-child td { border-bottom: 0; }
.product-spec-table th { width: 31%; background: var(--color-background); color: var(--color-text); font-weight: 750; }
.product-usage-section ol { list-style: none; counter-reset: product-step; padding: 0; }
.product-usage-section ol li { position: relative; min-height: 40px; margin: 0 0 12px; padding: 9px 12px 9px 48px; border: 1px solid var(--color-border); border-radius: 10px; background: var(--color-background); counter-increment: product-step; }
.product-usage-section ol li::before { position: absolute; top: 7px; left: 10px; display: grid; width: 26px; height: 26px; place-items: center; border-radius: 50%; background: var(--color-primary-tint); color: var(--color-primary); content: counter(product-step); font-size: 14px; font-weight: 800; }
.product-callout-warning { padding: 18px 20px; border: 1px solid #f0dfbd; border-left: 4px solid #d4a34e; border-radius: 12px; background: var(--color-background); }
.product-callout-warning h2 { border-bottom-color: #f4e8d1; }
.product-callout-note { padding: 18px 20px; border: 1px solid var(--color-border); border-left: 4px solid #8ab77e; border-radius: 12px; background: var(--color-background); }
.product-callout-note h2 { border-bottom-color: var(--color-border); }
.product-storage-section { padding: 18px 20px; border: 1px solid var(--color-border); border-radius: 12px; background: var(--color-background); }
.product-storage-section h2 { border-bottom-color: var(--color-border); }
.product-reviews { padding-top: 10px; border-top: 1px solid var(--color-border); }
.review-summary { display: flex; align-items: center; gap: 10px; margin: 6px 0 14px; color: var(--seo-text); }
.review-summary strong { font-size: 26px; line-height: 1; }
.review-stars { color: var(--color-star); letter-spacing: 1px; white-space: nowrap; }
.review-item { border: 1px solid var(--seo-border); border-radius: 14px; padding: 14px 16px; margin: 10px 0; background: #fff; }
.review-head { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin-bottom: 6px; }
.review-name { font-weight: 700; }
.review-meta { color: var(--seo-muted); font-size: 13px; }
.review-comment { margin: 0; line-height: 1.7; white-space: pre-line; }
.review-photos { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.review-photos img { width: 88px; height: 88px; object-fit: cover; border-radius: 10px; border: 1px solid var(--seo-border); display: block; }
/* Articles carry their own inline styles; keep every page and note box white. */
body, .sapo, .tip-box, .warn-box, .comparison-box, .cta-block, .article-link-card { background: #fff !important; }
.related-products { padding-top: 10px; border-top: 1px solid var(--color-border); }
.related-products ul { padding-left: 22px; }
.related-products li { margin: 8px 0; }
.price-prefix { font-size: .56em; font-weight: 650; vertical-align: .18em; }
.price-prefix:empty { display: none; }
@media (max-width: 767px) {
  .product-content-shell { max-width: 100%; margin-top: 28px; }
  .product-content-nav { gap: 7px; margin-bottom: 22px; }
  .product-content-nav a { padding: 11px 13px; font-size: 14px; }
  .product-content-section { margin-bottom: 28px; scroll-margin-top: 80px; }
  .product-content-section h2 { margin-bottom: 13px; font-size: 23px; }
  .product-content-section h3 { margin-top: 21px; font-size: 18px; }
  .product-content-section p, .product-content-section li { font-size: 16px; line-height: 1.7; }
  .product-spec-table { font-size: 15px; }
  .product-spec-table th, .product-spec-table td { padding: 10px 11px; }
  .product-spec-table th { width: 36%; }
  .product-callout-warning, .product-storage-section { padding: 15px 14px; }
}
`;
  fs.writeFileSync(path.join(paths.cssDir, 'static-seo.css'), css);
};

const renderStaticRuntimeScript = () => `<script>
(() => {
  const countEl = document.querySelector('[data-static-cart-count]');
  const toastEl = document.querySelector('[data-static-toast]');
  let toastTimer = null;
  const readCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem('phuonglam-cart') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };
  const miniCartEl = document.querySelector('[data-static-minicart]');
  const money = (value) => Number(value || 0).toLocaleString('vi-VN') + '\u00a0đ';
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  // Hover preview under the header cart icon; built with textContent so cart data is never parsed as HTML.
  const renderMiniCart = (cart) => {
    if (!miniCartEl) return;
    const count = cart.reduce((total, item) => total + Number(item.qty || 0), 0);
    miniCartEl.replaceChildren(el('div', 'seo-minicart-title', 'Giỏ hàng (' + count + ')'));
    if (!cart.length) {
      miniCartEl.append(el('p', 'seo-minicart-empty', 'Chưa có sản phẩm nào trong giỏ.'));
    } else {
      const list = el('div', 'seo-minicart-list');
      cart.forEach((item) => {
        const row = el('a', 'seo-minicart-row');
        row.href = item.slug ? '/san-pham/' + encodeURIComponent(item.slug) + '/' : '/?cart=open';
        const imageSrc = item.selectedVariant?.image || (Array.isArray(item.images) ? item.images.find(Boolean) : item.images);
        const img = el('img');
        img.alt = '';
        img.loading = 'lazy';
        if (typeof imageSrc === 'string') img.src = imageSrc;
        const info = el('span', 'seo-minicart-info');
        info.append(el('span', 'seo-minicart-name', item.name || 'Sản phẩm'));
        if (item.selectedVariant?.name) info.append(el('span', 'seo-minicart-variant', item.selectedVariant.name));
        info.append(el('span', 'seo-minicart-price', Number(item.qty || 0) + ' × ' + money(item.price)));
        row.append(img, info);
        list.append(row);
      });
      const subtotal = cart.reduce((total, item) => total + Number(item.price || 0) * Number(item.qty || 0), 0);
      const total = el('div', 'seo-minicart-total');
      total.append(el('span', '', 'Tạm tính'), el('strong', '', money(subtotal)));
      miniCartEl.append(list, total);
    }
    const button = el('a', 'seo-minicart-btn', 'Xem giỏ hàng');
    button.href = '/?cart=open';
    miniCartEl.append(button);
  };
  const updateCartCount = () => {
    const cart = readCart();
    const count = cart.reduce((total, item) => total + Number(item.qty || 0), 0);
    if (countEl) {
      countEl.textContent = String(count);
      countEl.hidden = count <= 0;
    }
    renderMiniCart(cart);
    return count;
  };
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message || 'Đã cập nhật giỏ hàng.';
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  };
  document.addEventListener('phuonglam-cart-updated', (event) => {
    updateCartCount();
    showToast(event.detail?.message || 'Đã thêm vào giỏ hàng.');
  });
  window.addEventListener('storage', (event) => {
    if (event.key === 'phuonglam-cart') updateCartCount();
  });
  window.PhuongLamStaticCart = { updateCartCount, showToast };
  updateCartCount();
})();
</script>`;

// Hidden products keep their page so existing links and indexed URLs do not 404, but they
// should drop out of search results and the sitemap.
// Retired products (see legacyRedirects) are only redirect pages now, so they count as hidden: no card,
// no "same category" link, no catalog entry pointing at a redirect.
const isRetiredProduct = (product) => Boolean(product.slug) && isRedirectedUrl(`/san-pham/${product.slug}/`);
const isHiddenProduct = (product) => product.hidden === true || product.hidden === 'true' || isRetiredProduct(product);

const productSitemapUrls = (products) => products
  .filter((product) => !isHiddenProduct(product))
  .map((product) => `${siteUrl}/san-pham/${product.slug}/`);

// Cache-bust by content so an unchanged asset keeps the same URL and rebuilding does not
// rewrite every page.
const contentVersion = (filePath) => (fs.existsSync(filePath)
  ? crypto.createHash('sha1').update(fs.readFileSync(filePath)).digest('hex').slice(0, 10)
  : '0');

const readJson = (filePath, fallback) => (fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : fallback);
const readSettings = () => normalizeSettings(readJson(paths.settings, {}));
// Home page extras the online admin has no field for: poster links, tile order, hover photos, bestseller photos.
const readHomePhotos = () => ({ posters: {}, categoryOrder: [], categoryHover: {}, productPhotos: {}, ...readJson(paths.home, {}) });

const GOOGLE_FONT_URL = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap';
const staticCssVersion = () => contentVersion(path.join(paths.cssDir, 'static-seo.css'));

// Menu and footer groups; a category added in the admin that is not listed here joins the last group.
const MENU_GROUPS = [
  ['Xông nhà', ['combo', 'thao-moc-xong', 'bep-xong', 'phu-kien']],
  ['Nến', ['nen-thom', 'nen-tru', 'nen-ly']],
  ['Hương gỗ', ['go-thom', 'nu-tram', 'tui-thom']],
];
const renderMenuGroups = (className) => {
  const categories = readSettings().categories || [];
  const names = new Map(categories.map((category) => [category.id, category.name]));
  const listed = new Set(MENU_GROUPS.flatMap(([, ids]) => ids));
  const rest = categories.map((category) => category.id).filter((id) => !listed.has(id));
  return MENU_GROUPS.map(([title, ids], index) => {
    const links = [...ids, ...(index === MENU_GROUPS.length - 1 ? rest : [])]
      .filter((id) => names.has(id))
      .map((id) => `<a href="/danh-muc/${escapeHtml(id)}/">${escapeHtml(names.get(id))}</a>`).join('');
    return `<div class="${className}"><p>${title}</p>${links}</div>`;
  }).join('');
};

const renderThemeLinks = () => `<link rel="stylesheet" href="/assets/css/theme.css?v=${contentVersion(path.join(paths.cssDir, 'theme.css'))}" />
  <script defer src="/assets/js/theme.js?v=${contentVersion(path.join(paths.jsDir, 'theme.js'))}"></script>`;

const renderSiteHeader = () => `<header class="seo-header">
    <div class="seo-header-inner">
    <a class="seo-logo" href="/" aria-label="Phương Lâm">
      <img src="/assets/media/generated/embedded-001.png" alt="Phương Lâm" />
    </a>
    <input class="seo-menu-toggle" type="checkbox" id="seo-menu-toggle" aria-label="Mở menu" />
    <nav class="hd-nav" aria-label="Điều hướng chính">
      <div class="hd-sp"><a href="/#danh-muc-san-pham" class="hd-link">Sản phẩm <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
        <div class="hd-mega"><div class="hd-mega-in">${renderMenuGroups('hd-nhom')}
          <a class="hd-anh" href="/danh-muc/combo/"><img src="/assets/products/uploads/home-menu-bo-xong.webp" alt="" loading="lazy" width="320" height="320"><span>Bộ xông nhà</span></a></div></div></div>
      <a class="hd-link" href="/danh-muc/combo/">Bộ xông nhà</a>
      <a class="hd-link" href="/danh-muc/nen-thom/">Nến tealight</a>
      <a class="hd-link" href="/blog/">Hướng dẫn</a>
      <a class="hd-link" href="/lien-he/">Liên hệ</a>
    </nav>
    <div class="seo-actions">
      <a class="seo-icon-link" href="/?search=open" rel="nofollow" aria-label="Tìm kiếm">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </a>
      <span class="seo-cart-wrap">
      <a class="seo-cart" href="/?cart=open" rel="nofollow" aria-label="Xem giỏ hàng">
        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 01-8 0"></path>
        </svg>
        <span class="seo-cart-count" data-static-cart-count hidden>0</span>
      </a>
      <div class="seo-minicart"><div class="seo-minicart-panel" data-static-minicart></div></div>
      </span>
      <label class="seo-menu-btn" for="seo-menu-toggle" aria-label="Mở menu"><span class="seo-menu-icon"></span></label>
    </div>
    </div>
  </header>`;

const renderSiteFooter = () => `<footer class="ft"><div class="ft-in">
      <div class="ft-dau"><p class="ft-ten">Phương Lâm</p><p>Nến thơm, nến tealight và thảo mộc xông tự nhiên.</p>
        <a class="nut nut-sang" href="${ZALO_URL}" rel="noopener">Nhắn Zalo ${ZALO_PHONE}</a></div>
      ${renderMenuGroups('ft-cot')}
      <div class="ft-cot"><p>Hỗ trợ</p><a href="/chinh-sach-doi-tra/">Chính sách đổi trả</a><a href="/chinh-sach-van-chuyen/">Chính sách vận chuyển</a><a href="/chinh-sach-bao-mat/">Chính sách bảo mật</a><a href="/lien-he/">Liên hệ</a></div>
      </div><div class="ft-cuoi"><span>Phường Tân Phú, TP. Hồ Chí Minh</span><span>8:00 – 20:00 mỗi ngày</span>
      <span><a href="https://www.facebook.com/nenphuonglam" rel="noopener">Facebook</a> <a href="https://www.instagram.com/nen.phuonglam/" rel="noopener">Instagram</a></span></div></footer>`;

const renderToastAndRuntime = () => `<div class="static-toast" data-static-toast role="status" aria-live="polite"></div>
  ${renderStaticRuntimeScript()}`;

const pageShell = ({ title, description, canonical, image, schema, body, scripts = '', robots = '' }) => `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />${robots ? `
  <meta name="robots" content="${escapeHtml(robots)}" />` : ''}
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  ${image ? `<meta property="og:image" content="${escapeHtml(absoluteUrl(image))}" />` : ''}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="${GOOGLE_FONT_URL}" />
  <link rel="stylesheet" href="/assets/css/static-seo.css?v=${staticCssVersion()}" />
  ${renderThemeLinks()}
  <script type="application/ld+json">${jsonForHtml(schema)}</script>
</head>
<body>
  ${renderSiteHeader()}
  ${body}
  ${renderSiteFooter()}
  ${renderToastAndRuntime()}
${scripts ? `  ${scripts}\n` : ''}</body>
</html>
`;

const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

// Mirrors /chinh-sach-van-chuyen/: normal delivery is free from the small-order threshold, else the small-order fee;
// 1-3 days nationwide. Weight surcharges depend on the cart, so they are left out.
const offerShippingDetails = (price) => {
  const s = trustShipping();
  return {
    '@type': 'OfferShippingDetails',
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'VN' },
    shippingRate: { '@type': 'MonetaryAmount', value: price >= s.smallOrderThreshold ? 0 : s.smallOrderFee, currency: 'VND' },
    deliveryTime: { '@type': 'ShippingDeliveryTime', transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 3, unitCode: 'DAY' } },
  };
};

const productSchema = ({ product, categoryName, url, image }) => {
  const priceInfo = getStaticPriceInfo(product);
  const reviews = getGenuineReviews(product);
  const stats = getReviewStats(reviews);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumbSchema([
        { name: 'Trang chủ', url: siteUrl },
        { name: categoryName, url: `${siteUrl}/danh-muc/${product.categoryId}/` },
        { name: product.name, url },
      ]),
      {
        '@type': 'Product',
        name: product.name,
        image: image ? [absoluteUrl(image)] : undefined,
        description: stripHtml(product.description || product.shortDesc || product.name),
        sku: product.sku || String(product.id),
        brand: { '@type': 'Brand', name: 'Phương Lâm' },
        category: categoryName,
        offers: {
          '@type': 'Offer',
          url,
          priceCurrency: 'VND',
          price: priceInfo.price,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          hasMerchantReturnPolicy: {
            '@type': 'MerchantReturnPolicy',
            applicableCountry: 'VN',
            returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
            merchantReturnDays: 7,
            returnFees: 'https://schema.org/FreeReturn',
            merchantReturnLink: `${siteUrl}/chinh-sach-doi-tra/`,
          },
          shippingDetails: offerShippingDetails(priceInfo.price),
        },
        ...(reviews.length ? {
          aggregateRating: { '@type': 'AggregateRating', ratingValue: stats.average, reviewCount: stats.count, bestRating: 5, worstRating: 1 },
          review: reviews.slice(0, 10).map((review) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: review.name },
            reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5, worstRating: 1 },
            reviewBody: review.comment,
            ...(review.date ? { datePublished: review.date } : {}),
          })),
        } : {}),
      },
    ],
  };
};

const categorySchema = ({ categoryName, categoryUrl }) => ({
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbSchema([
      { name: 'Trang chủ', url: siteUrl },
      { name: categoryName, url: categoryUrl },
    ]),
    {
      '@type': 'CollectionPage',
      name: categoryName,
      url: categoryUrl,
    },
  ],
});

const blogIndexSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    breadcrumbSchema([
      { name: 'Trang chủ', url: siteUrl },
      { name: 'Hướng Dẫn & Kiến Thức', url: `${siteUrl}/blog/` },
    ]),
    {
      '@type': 'CollectionPage',
      name: 'Hướng Dẫn & Kiến Thức',
      url: `${siteUrl}/blog/`,
    },
  ],
});

const organizationSchema = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Phương Lâm',
      url: siteUrl,
      logo: `${siteUrl}/assets/media/generated/embedded-001.png`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Phường Tân Phú',
        addressRegion: 'TP. Hồ Chí Minh',
        addressCountry: 'VN',
      },
      contactPoint: [{
        '@type': 'ContactPoint',
        telephone: '+84-77-382-9593',
        contactType: 'customer service',
        areaServed: 'VN',
        availableLanguage: ['vi'],
      }],
    },
    {
      '@type': 'WebSite',
      name: 'Phương Lâm',
      url: siteUrl,
    },
  ],
});

const normalizeSettings = (value = {}) => {
  const featuredIds = [];
  for (const id of Array.isArray(value.featuredIds) ? value.featuredIds : []) {
    const normalized = String(id);
    if (normalized && !featuredIds.includes(normalized)) featuredIds.push(normalized);
  }
  const headerImages = (Array.isArray(value.headerImages) ? value.headerImages : []).filter(Boolean);
  const rawCategoryImages = value.categoryImages && typeof value.categoryImages === 'object' && !Array.isArray(value.categoryImages)
    ? value.categoryImages
    : {};
  const categoryImages = {};
  for (const [categoryId, src] of Object.entries(rawCategoryImages)) {
    if (src) categoryImages[normalizeCategoryId(categoryId)] = src;
  }
  const settings = { featuredIds, headerImages, categoryImages, shipping: normalizeShippingSettings(value.shipping) };
  const categories = normalizeCategories(value.categories);
  if (categories.length) settings.categories = categories;
  return settings;
};

// Category list shown in the menu, on the homepage and as /danh-muc/<id>/ pages.
// Stored in data/settings.json (edited in the online admin) and written into
// assets/js/site-data.js as CATEGORIES on every build.
const normalizeCategories = (value) => {
  const seen = new Set();
  const categories = [];
  for (const item of Array.isArray(value) ? value : []) {
    const id = String(item?.id || '').trim();
    const name = String(item?.name || '').replace(/\s+/g, ' ').trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !name || seen.has(id)) continue;
    seen.add(id);
    categories.push({ id, name, icon: String(item.icon || '').trim() });
  }
  return categories;
};

const replaceSiteDataCategories = (categories) => {
  const siteDataPath = path.join(paths.jsDir, 'site-data.js');
  if (!categories?.length || !fs.existsSync(siteDataPath)) return;
  const source = fs.readFileSync(siteDataPath, 'utf8');
  const block = `const CATEGORIES = [\n${categories.map((c) => `  { id: ${jsString(c.id)}, name: ${jsString(c.name)}, icon: ${jsString(c.icon)} },`).join('\n')}\n];`;
  const next = source.replace(/const CATEGORIES = \[[\s\S]*?\n\];/, block);
  if (next !== source) fs.writeFileSync(siteDataPath, next);
};

const jsString = (value) => `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

const readInlineJson = (source, marker, fallback) => {
  const pattern = new RegExp(`/\\*${marker}\\*/([\\s\\S]*?)/\\*END_${marker}\\*/`);
  const match = source.match(pattern);
  if (!match) return fallback;
  try {
    return JSON.parse(match[1]);
  } catch {
    return fallback;
  }
};

const writeInlineJson = (source, marker, value) => {
  const pattern = new RegExp(`/\\*${marker}\\*/[\\s\\S]*?/\\*END_${marker}\\*/`);
  return source.replace(pattern, `/*${marker}*/${jsonForInlineScript(value)}/*END_${marker}*/`);
};

const ensureSettingsJson = (fallbackCategories = []) => {
  const appPath = path.join(paths.jsDir, 'app.jsx');
  let settings;
  if (fs.existsSync(paths.settings)) {
    settings = normalizeSettings(JSON.parse(fs.readFileSync(paths.settings, 'utf8')));
  } else {
    const source = fs.existsSync(appPath) ? fs.readFileSync(appPath, 'utf8') : '';
    settings = normalizeSettings({ shipping: readInlineJson(source, 'BAKED_SHIPPING', {}) });
  }
  if (!settings.categories) {
    const seeded = normalizeCategories(fallbackCategories);
    if (seeded.length) settings.categories = seeded;
  }
  ensureDir(path.dirname(paths.settings));
  fs.writeFileSync(paths.settings, JSON.stringify(settings, null, 2) + '\n');
  return settings;
};

// Automatic order vouchers ({ min, off } in VND). A bad file stops the build, so a typo never reaches checkout.
const readVouchers = (file = paths.vouchers) => {
  const tiers = JSON.parse(fs.readFileSync(file, 'utf8'));
  tiers.forEach((tier, index) => {
    const ok = Number.isInteger(tier.min) && Number.isInteger(tier.off) && tier.off > 0 && tier.off < tier.min
      && (index === 0 || (tier.min > tiers[index - 1].min && tier.off > tiers[index - 1].off));
    if (!ok) throw new Error(`data/vouchers.json: tier ${index + 1} is invalid`);
  });
  return tiers;
};

const renderVoucherNote = () => {
  const tiers = readVouchers();
  if (!tiers.length) return '';
  return `<p class="voucher-note"><strong>Voucher tự trừ ở giỏ hàng:</strong> ${tiers.map((t) => `<span>đơn từ ${formatDong(t.min)} giảm ${formatDong(t.off)}</span>`).join(' ')}</p>`;
};

const bakeSettingsIntoApp = (settings) => {
  const appPath = path.join(paths.jsDir, 'app.jsx');
  let source = fs.readFileSync(appPath, 'utf8');
  source = writeInlineJson(source, 'BAKED_SHIPPING', settings.shipping);
  source = writeInlineJson(source, 'BAKED_VOUCHERS', readVouchers());
  fs.writeFileSync(appPath, source);
};

// Some products name their pack-size option "Số lượng", which clashes with the quantity stepper label.
const displayGroupName = (name) => (/^số lượng$/i.test(String(name || '').trim()) ? 'Quy cách' : name);

const sentenceCase = (text) => {
  const lower = String(text || '').trim().toLocaleLowerCase('vi');
  return lower.charAt(0).toLocaleUpperCase('vi') + lower.slice(1);
};

// Shipping settings for the trust row, read once per build.
let trustShippingCache = null;
const trustShipping = () => {
  if (!trustShippingCache) {
    let raw = {};
    try { raw = JSON.parse(fs.readFileSync(paths.settings, 'utf8')).shipping || {}; } catch { raw = {}; }
    trustShippingCache = normalizeShippingSettings(raw);
  }
  return trustShippingCache;
};

const renderTrustRow = () => {
  const s = trustShipping();
  return `<ul class="trust-row" aria-label="Chính sách mua hàng">
      <li><a href="/chinh-sach-van-chuyen/"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path><path d="M15 18H9"></path><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"></path><circle cx="17" cy="18" r="2"></circle><circle cx="7" cy="18" r="2"></circle></svg><span>Freeship đơn từ ${formatDong(s.smallOrderThreshold)}</span></a></li>
      <li><a href="/chinh-sach-doi-tra/"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"></path><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path></svg><span>Đổi trả trong 7 ngày</span></a></li>
      <li><a href="/chinh-sach-van-chuyen/"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M6 12h.01M18 12h.01"></path></svg><span>Thanh toán khi nhận hàng</span></a></li>
      <li><a href="/chinh-sach-van-chuyen/"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg><span>Hỏa tốc 1 giờ TP.HCM +${formatDong(s.expressFee)}</span></a></li>
    </ul>`;
};

// Bảng thành phần các gói thảo mộc (như bảng chọn size), giúp khách chọn phân loại.
const renderHerbGuide = (product) => {
  const rows = Array.isArray(product.herbGuide) ? product.herbGuide : [];
  if (!rows.length) return '';
  return `<details class="herb-guide">
      <summary>Xem thành phần từng gói thảo mộc</summary>
      <table>
        <thead><tr><th scope="col">Gói</th><th scope="col">Gồm có</th></tr></thead>
        <tbody>
          ${rows.map((row) => `<tr><th scope="row">${escapeHtml(row.name)}<small>${escapeHtml(row.weight)}</small></th><td>${escapeHtml(row.items)}<small>Hợp khi: ${escapeHtml(row.use)}</small></td></tr>`).join('\n          ')}
        </tbody>
      </table>
    </details>
    `;
};

// Nhóm kiểu "… có rế" / "… không rế": xếp 2 cột, mỗi bên một loại (danh sách giá trị: hết "có" rồi tới "không").
const splitColumns = (values) => {
  const half = values.length / 2;
  const split = half >= 1 && values.every((value, i) => / không rế$/.test(value) === (i >= half));
  return split ? ` variant-options-split" style="--split-rows:${half}` : '';
};

const renderStaticBuyBox = (product) => {
  const variants = normalizeProductVariants(product);
  const optionGroups = getStaticOptionGroups(product, variants);
  const optionFields = optionGroups.length ? `<div class="buy-options">
      ${optionGroups.map((group, index) => `<div class="variant-group${index > 0 ? ' variant-group-stacked' : ''}">
        <div class="variant-label">${escapeHtml(sentenceCase(displayGroupName(group.name)))} (<span data-option-count>${group.values.length}</span>)</div>
        <div class="variant-options${splitColumns(group.values)}" data-option-pills data-option-index="${index}" data-option-name="${escapeHtml(group.name)}">
          ${group.values.map((value) => renderStaticVariantPill({
            value,
            image: index === 0 && optionGroups.length > 1 ? '' : getStaticOptionImage(product, variants, group.name, value),
          })).join('\n          ')}
        </div>
      </div>`).join('\n      ')}
    </div>
    ` : '';
  const variantField = !optionGroups.length && variants.length ? `<div class="variant-group">
      <div class="variant-label">Phân loại (${variants.length})</div>
      <div class="variant-options" data-variant-pills>
        ${variants.map((variant) => renderStaticVariantPill({
          value: variant.name,
          image: variant.image,
          attrs: ` data-variant-id="${escapeHtml(variant.id)}"`,
        })).join('\n        ')}
      </div>
    </div>
    ` : '';

  return `<form class="buy-box" data-buy-box>
    ${optionFields}${variantField}${renderHerbGuide(product)}<div class="buy-purchase" data-purchase-panel hidden>
      <div class="qty-row">
        <div class="qty-label">Số lượng</div>
        <div class="qty-line">
          <div class="qty-stepper">
            <button type="button" data-qty-step="-1" aria-label="Giảm số lượng">−</button>
            <input class="buy-qty" data-buy-qty type="number" min="1" step="1" value="1" inputmode="numeric" aria-label="Số lượng" />
            <button type="button" data-qty-step="1" aria-label="Tăng số lượng">+</button>
          </div>
          <span class="stock-note">Còn hàng</span>
        </div>
      </div>
      <div class="buy-row">
        <button class="buy-btn" type="submit">
          <svg class="buy-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"></circle><circle cx="18" cy="20" r="1.5"></circle><path d="M2.5 3h3l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H7"></path><path d="M9 11h6"></path><path d="M12 8v6"></path></svg>
          <span>Thêm Vào Giỏ Hàng</span>
        </button>
        <button class="buy-now-btn" type="button" data-buy-now>Mua Ngay</button>
      </div>
      <p class="buy-zalo"><strong>Zalo:</strong> 0773829593</p>
    </div>
    <div class="buy-status" data-buy-status aria-live="polite"></div>
    ${renderVoucherNote()}
    ${renderTrustRow()}
  </form>
  <div class="sticky-buy" data-sticky-buy hidden>
    <span class="sticky-buy-price" data-sticky-price></span>
    <button class="buy-btn" type="button" data-sticky-add>Thêm vào giỏ</button>
    <button class="buy-now-btn" type="button" data-sticky-now>Mua ngay</button>
  </div>`;
};

const renderStaticBuyScript = (product) => {
  const variants = normalizeProductVariants(product);
  const optionGroups = getStaticOptionGroups(product, variants);
  const cheapestVariant = variants.length
    ? variants.reduce((best, variant) => (variant.price < best.price ? variant : best), variants[0])
    : null;
  const originalImage = firstImage(product);
  // Reviews are rendered as HTML/schema only; keep them (and template placeholders) out of the script.
  // Long text (description, usage, structured content) is already in the HTML; the buy
  // script only needs ids, prices, images and variants.
  const { reviews: _reviews, description: _description, usage: _usage, content: _content, seoDescription: _seoDescription, ...productWithoutReviews } = product;
  const payload = {
    ...productWithoutReviews,
    variants,
  };
  return `<script>
(() => {
  const product = ${jsonForInlineScript(payload)};
  const variants = ${jsonForInlineScript(variants)};
  const optionGroups = ${jsonForInlineScript(optionGroups)};
  const defaultVariant = ${jsonForInlineScript(cheapestVariant)};
  const originalImage = ${jsonForInlineScript(originalImage)};
  const form = document.querySelector('[data-buy-box]');
  if (!form) return;
  const variantPills = form.querySelector('[data-variant-pills]');
  const optionPillGroups = [...form.querySelectorAll('[data-option-pills]')];
  const qtyInput = form.querySelector('[data-buy-qty]');
  const purchasePanel = form.querySelector('[data-purchase-panel]');
  const addCartButton = form.querySelector('.buy-btn');
  const buyNowButton = form.querySelector('[data-buy-now]');
  const originalEl = document.querySelector('[data-buy-original]');
  const statusEl = form.querySelector('[data-buy-status]');
  const mainImage = document.querySelector('.product-image');
  const currentPriceEl = document.querySelector('.price-current');
  const pricePrefixEl = document.querySelector('.price-prefix');
  const thumbButtons = [...document.querySelectorAll('[data-thumb-src]')];
  const money = (value) => Number(value || 0).toLocaleString('vi-VN') + '\u00a0đ';
  const responsiveAttrs = (src) => {
    if (!src || typeof src !== 'string' || src.startsWith('data:')) return null;
    const pathOnly = src.split('?')[0];
    if (!pathOnly.startsWith('/assets/products/mirrored/') && !pathOnly.startsWith('/assets/products/uploads/')) return null;
    const fileName = pathOnly.split('/').pop() || '';
    const baseName = fileName.replace(/\\.[^.]+$/, '');
    if (!baseName) return null;
    return {
      srcset: '/assets/products/responsive/' + baseName + '-480.webp 480w, /assets/products/responsive/' + baseName + '-720.webp 720w, ' + src + ' 900w',
      sizes: '(max-width: 820px) 100vw, 580px',
    };
  };
  const getActiveValue = (container) => container?.querySelector('.variant-pill.is-active')?.dataset.optionValue || '';
  const setActiveValue = (container, value) => {
    [...(container?.querySelectorAll('.variant-pill') || [])].forEach((button) => {
      const active = button.dataset.optionValue === value;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  };
  const getSelectedOptions = () => Object.fromEntries(optionPillGroups.map((item) => [item.dataset.optionName, getActiveValue(item)]).filter(([, value]) => value));
  const getVariantByOptions = () => {
    const selected = getSelectedOptions();
    return variants.find((variant) => optionGroups.every((group) => variant.options?.[group.name] === selected[group.name])) || null;
  };
  const getVariant = () => optionGroups.length
    ? getVariantByOptions()
    : (variants.find((variant) => variant.id === variantPills?.querySelector('.variant-pill.is-active')?.dataset.variantId) || null);
  const isSelectionComplete = () => optionGroups.length
    ? optionGroups.every((group, index) => getActiveValue(optionPillGroups[index]))
    : (!variants.length || !!variantPills?.querySelector('.variant-pill.is-active'));
  const keyOf = (item) => item.cartKey || (item.selectedVariant?.id ? item.id + '__' + item.selectedVariant.id : String(item.id));
  // Keep cart entries small: only the fields the cart, shipping rules and checkout read.
  const cartBase = {
    id: product.id,
    slug: product.slug,
    sku: product.sku,
    name: product.name,
    categoryId: product.categoryId,
    price: product.price,
    originalPrice: product.originalPrice,
    weight: product.weight,
    images: Array.isArray(product.images) ? product.images.slice(0, 1) : [],
  };
  const buildItem = (variant) => {
    if (!variant) return { ...cartBase, cartKey: String(product.id) };
    return {
      ...cartBase,
      sku: variant.sku || product.sku,
      price: Number(variant.price) || Number(product.price) || 0,
      originalPrice: variant.originalPrice || product.originalPrice || null,
      weight: variant.weight || product.weight || null,
      selectedVariant: {
        id: variant.id,
        name: variant.name,
        image: variant.image || '',
      },
      cartKey: product.id + '__' + variant.id,
    };
  };
  const readCart = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem('phuonglam-cart') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };
  const writeCart = (cart) => localStorage.setItem('phuonglam-cart', JSON.stringify(cart));
  const updateActiveThumb = (src) => {
    thumbButtons.forEach((button) => {
      button.classList.toggle('is-active', button.dataset.thumbSrc === src);
    });
  };
  const scrollThumbs = (direction) => {
    const track = document.querySelector('[data-thumbs-track]');
    if (!track) return;
    const firstThumb = track.querySelector('[data-thumb-src]');
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0') || 0;
    const step = firstThumb ? (firstThumb.getBoundingClientRect().width + gap) * 5 : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };
  // Each arrow shows only while there are photos left on its side.
  const thumbsTrack = document.querySelector('[data-thumbs-track]');
  if (thumbsTrack) {
    const updateArrows = () => {
      document.querySelector('.thumb-arrow.prev').hidden = thumbsTrack.scrollLeft < 4;
      document.querySelector('.thumb-arrow.next').hidden = thumbsTrack.scrollLeft + thumbsTrack.clientWidth > thumbsTrack.scrollWidth - 4;
    };
    thumbsTrack.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
    if ('ResizeObserver' in window) new ResizeObserver(updateArrows).observe(thumbsTrack);
  }
  document.querySelectorAll('[data-thumb-scroll]').forEach((button) => {
    button.addEventListener('click', () => scrollThumbs(Number(button.dataset.thumbScroll || 1)));
  });
  thumbButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextSrc = button.dataset.thumbSrc;
      if (!mainImage || !nextSrc) return;
      mainImage.src = nextSrc;
      const attrs = responsiveAttrs(nextSrc);
      if (attrs) {
        mainImage.setAttribute('srcset', attrs.srcset);
        mainImage.setAttribute('sizes', attrs.sizes);
      } else {
        mainImage.removeAttribute('srcset');
        mainImage.removeAttribute('sizes');
      }
      updateActiveThumb(nextSrc);
    });
  });
  const initVariantPills = () => {
    if (!variantPills || optionGroups.length) return;
    [...variantPills.querySelectorAll('.variant-pill')].forEach((button) => {
      button.addEventListener('click', () => {
        setActiveValue(variantPills, '');
        button.classList.add('is-active');
        updatePrice();
      });
    });
  };
  const rebuildPillStates = () => {
    if (!optionGroups.length) return;
    optionGroups.forEach((group, index) => {
      const container = optionPillGroups[index];
      if (!container) return;
      const hasPriorSelection = optionGroups.slice(0, index).every((priorGroup, priorIndex) => getActiveValue(optionPillGroups[priorIndex]));
      container.closest('.variant-group')?.toggleAttribute('hidden', index > 0 && !hasPriorSelection);
      const priorGroups = optionGroups.slice(0, index);
      const pills = [...container.querySelectorAll('.variant-pill')];
      pills.forEach((pill) => {
        const value = pill.dataset.optionValue;
        const isValid = variants.some((variant) =>
        variant.options?.[group.name] === value &&
        priorGroups.every((priorGroup, priorIndex) => {
          const selectedValue = getActiveValue(optionPillGroups[priorIndex]);
          return !selectedValue || variant.options?.[priorGroup.name] === selectedValue;
        })
        );
        pill.hidden = !isValid;
        pill.classList.toggle('is-hidden', !isValid);
        if (!isValid) pill.classList.remove('is-active');
      });
      const countEl = container.closest('.variant-group')?.querySelector('[data-option-count]');
      if (countEl) countEl.textContent = pills.filter((pill) => !pill.hidden).length;
    });
  };
  const updateMainImage = (variant) => {
    if (!mainImage || !('src' in mainImage)) return;
    const nextSrc = variant?.image || originalImage;
    if (!nextSrc) return;
    mainImage.src = nextSrc;
    const attrs = responsiveAttrs(nextSrc);
    if (attrs) {
      mainImage.setAttribute('srcset', attrs.srcset);
      mainImage.setAttribute('sizes', attrs.sizes);
    } else {
      mainImage.removeAttribute('srcset');
      mainImage.removeAttribute('sizes');
    }
    updateActiveThumb(nextSrc);
  };
  const oldPrice = (variant) => (variant.originalPrice > variant.price ? variant.originalPrice : null);
  const priceRange = (prices) => {
    const low = Math.min(...prices);
    const high = Math.max(...prices);
    return low === high ? money(low) : money(low) + ' – ' + money(high);
  };
  // Variants a pill can still lead to, given what is chosen in the other groups.
  const variantsForPill = (pill) => (pill.dataset.variantId
    ? variants.filter((variant) => String(variant.id) === pill.dataset.variantId)
    : variants.filter((variant) => optionPillGroups.every((container) => {
      const value = container.contains(pill) ? pill.dataset.optionValue : getActiveValue(container);
      return !value || variant.options?.[container.dataset.optionName] === value;
    })));
  const updatePillPrices = () => {
    form.querySelectorAll('.variant-pill').forEach((pill) => {
      const matches = variantsForPill(pill);
      const thumb = pill.querySelector('.variant-pill-thumb');
      const image = matches.find((variant) => variant.image)?.image;
      if (thumb && image && thumb.getAttribute('src') !== image) {
        thumb.srcset = responsiveAttrs(image)?.srcset || '';
        thumb.src = image;
      }
      let box = pill.querySelector('.pill-price');
      if (!box) {
        box = document.createElement('span');
        box.className = 'pill-price';
        pill.querySelector('.variant-pill-text').append(box);
      }
      box.replaceChildren();
      if (!matches.length) return;
      const add = (tag, text) => box.append(Object.assign(document.createElement(tag), { textContent: text }));
      const cheapest = matches.reduce((best, variant) => (variant.price < best.price ? variant : best));
      const old = oldPrice(cheapest);
      const same = matches.every((variant) => variant.price === cheapest.price && oldPrice(variant) === old);
      add('b', (same ? '' : 'Từ ') + money(cheapest.price));
      if (same && old) {
        add('s', money(old));
        add('i', '-' + Math.round((1 - cheapest.price / old) * 100) + '%');
      }
    });
  };
  const updatePrice = () => {
    const variant = getVariant();
    const selectionComplete = isSelectionComplete();
    const price = variant ? variant.price : (defaultVariant?.price ?? product.price);
    const original = variant ? variant.originalPrice : (defaultVariant?.originalPrice ?? product.originalPrice);
    if (currentPriceEl) currentPriceEl.textContent = money(price);
    if (pricePrefixEl) pricePrefixEl.textContent = '';
    if (originalEl) {
      originalEl.textContent = original ? money(original) : '';
      originalEl.hidden = !original;
    }
    const badgeEl = document.querySelector('[data-buy-badge]');
    if (badgeEl) {
      const pct = original > price ? Math.round((1 - price / original) * 100) : 0;
      badgeEl.textContent = pct ? '-' + pct + '%' : '';
      badgeEl.hidden = !pct;
    }
    if (variants.length && !selectionComplete) {
      if (currentPriceEl) currentPriceEl.textContent = priceRange(variants.map((variant) => variant.price));
      if (originalEl) {
        originalEl.hidden = !variants.some(oldPrice);
        originalEl.textContent = originalEl.hidden ? '' : priceRange(variants.map(oldPrice).filter(Boolean));
      }
      if (badgeEl) badgeEl.hidden = true;
    }
    updatePillPrices();
    const stickyPrice = document.querySelector('[data-sticky-price]');
    if (stickyPrice) stickyPrice.textContent = money(price);
    if (variant) updateMainImage(variant);
    if (purchasePanel) purchasePanel.hidden = !selectionComplete;
    if (statusEl) {
      const nextGroup = optionGroups.find((group, index) => !getActiveValue(optionPillGroups[index]));
      statusEl.textContent = selectionComplete
        ? ''
        : nextGroup
          ? 'Chọn ' + nextGroup.name + ' để xem giá và tiếp tục.'
          : 'Vui lòng chọn phân loại để xem giá và tiếp tục.';
    }
  };
  form.querySelectorAll('[data-qty-step]').forEach((button) => {
    button.addEventListener('click', () => {
      const delta = Number(button.dataset.qtyStep || 0);
      const nextValue = Math.max(1, (parseInt(qtyInput?.value || '1', 10) || 1) + delta);
      if (qtyInput) qtyInput.value = String(nextValue);
    });
  });
  optionPillGroups.forEach((container, index) => {
    container.querySelectorAll('.variant-pill').forEach((button) => {
      button.addEventListener('click', () => {
        if (button.hidden || button.classList.contains('is-hidden')) return;
        setActiveValue(container, button.dataset.optionValue);
        optionPillGroups.slice(index + 1).forEach((nextContainer) => setActiveValue(nextContainer, ''));
        rebuildPillStates();
        updatePrice();
      });
    });
  });
  initVariantPills();
  rebuildPillStates();
  updatePrice();
  const addSelectedToCart = () => {
    const variant = getVariant();
    if ((variants.length || optionGroups.length) && !variant) {
      if (statusEl) statusEl.textContent = 'Vui lòng chọn đủ phân loại.';
      return false;
    }
    const qty = Math.max(1, parseInt(qtyInput?.value || '1', 10) || 1);
    const item = buildItem(variant);
    const key = keyOf(item);
    const cart = readCart();
    const existing = cart.find((cartItem) => keyOf(cartItem) === key);
    if (existing) {
      existing.qty = Number(existing.qty || 0) + qty;
    } else {
      cart.push({ ...item, qty });
    }
    writeCart(cart);
    if (statusEl) statusEl.textContent = 'Đã thêm vào giỏ hàng.';
    document.dispatchEvent(new CustomEvent('phuonglam-cart-updated', {
      detail: { message: 'Đã thêm vào giỏ hàng.' },
    }));
    return true;
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    addSelectedToCart();
  });
  addCartButton?.addEventListener('click', (event) => {
    event.preventDefault();
    addSelectedToCart();
  });
  buyNowButton?.addEventListener('click', () => {
    if (addSelectedToCart()) window.location.href = '/?checkout=open';
  });
  // Mobile sticky buy bar: shown once the buy box scrolls away; reuses the real buttons.
  const sticky = document.querySelector('[data-sticky-buy]');
  if (sticky && 'IntersectionObserver' in window) {
    const goToOptions = () => {
      form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      form.querySelector('.variant-pill:not(.is-hidden)')?.focus({ preventScroll: true });
    };
    sticky.querySelector('[data-sticky-add]').addEventListener('click', () => (purchasePanel?.hidden ? goToOptions() : addCartButton?.click()));
    sticky.querySelector('[data-sticky-now]').addEventListener('click', () => (purchasePanel?.hidden ? goToOptions() : buyNowButton?.click()));
    new IntersectionObserver(([entry]) => {
      const pastBox = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      sticky.hidden = !pastBox;
      document.body.classList.toggle('has-sticky-buy', pastBox);
    }).observe(form);
  }
})();
</script>`;
};

// Product text is plain, so the accessory page's name becomes the link customers need to buy a missing part.
const accessoryUrl = '/san-pham/bo-phu-kien-xong-nha-dat-nung-dung-bep-nieu-tien-loi/';
const linkAccessory = (html) => html.replace('Phụ kiện xông nhà Phương Lâm', `<a href="${accessoryUrl}">$&</a>`);

// Fixed outline for products that have structured content; navigation labels equal the H2s.
const renderStructuredSections = (content) => {
  const items = (lines) => lines.map((line) => `<li>${linkAccessory(escapeHtml(line))}</li>`).join('');
  const sections = [];
  const nav = [];
  sections.push(`<section class="content product-content-section product-info-section" id="product-intro"><h2>Giới thiệu</h2><p>${escapeHtml(content.intro)}</p>${content.highlights.length ? `<h3>Điểm nổi bật</h3><ul>${items(content.highlights)}</ul>` : ''}</section>`);
  nav.push(['product-intro', 'Giới thiệu']);
  if (content.specs.length) {
    const rows = content.specs.map((row) => `<tr><th scope="row">${escapeHtml(row.label)}</th><td>${escapeHtml(row.value)}</td></tr>`).join('');
    sections.push(`<section class="content product-content-section product-specs-section" id="product-specs"><h2>Thông số</h2><div class="product-spec-table-wrap"><table class="product-spec-table" aria-label="Thông số sản phẩm"><tbody>${rows}</tbody></table></div></section>`);
    nav.push(['product-specs', 'Thông số']);
  }
  if (content.steps.length) {
    sections.push(`<section class="content product-content-section product-usage-section" id="product-usage"><h2>Cách dùng</h2><ol>${items(content.steps)}</ol></section>`);
    nav.push(['product-usage', 'Cách dùng']);
  }
  if (content.care.length) {
    sections.push(`<aside class="content product-content-section product-callout product-callout-warning" id="product-care" aria-labelledby="product-care-title"><h2 id="product-care-title">Lưu ý &amp; bảo quản</h2><ul>${items(content.care)}</ul></aside>`);
    nav.push(['product-care', 'Lưu ý &amp; bảo quản']);
  }
  return { sections, nav };
};

const renderStars = (rating) => `<span class="review-stars" role="img" aria-label="${rating} trên 5 sao">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</span>`;

const formatReviewDate = (date) => (date ? date.split('-').reverse().join('/') : '');

const renderReviewsSection = (reviews) => {
  if (!reviews.length) return '';
  const { count, average } = getReviewStats(reviews);
  const items = reviews.map((review) => `<article class="review-item">
          <div class="review-head"><span class="review-name">${escapeHtml(review.name)}</span>${renderStars(review.rating)}<span class="review-meta">${escapeHtml([formatReviewDate(review.date), `Nguồn: ${review.source}`].filter(Boolean).join(' · '))}</span></div>
          <p class="review-comment">${escapeHtml(review.comment)}</p>${review.images?.length ? `<div class="review-photos">${review.images.map((src) => `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="Ảnh khách hàng đã mua ${escapeHtml(review.name)}" width="88" height="88" loading="lazy"></a>`).join("")}</div>` : ''}
        </article>`).join('\n        ');
  return `<section class="content product-reviews" id="product-reviews" aria-labelledby="product-reviews-title"><h2 id="product-reviews-title">Đánh giá từ khách hàng</h2>
        <div class="review-summary"><strong>${String(average).replace('.', ',')}</strong>${renderStars(starsForAverage(average))}<span>${count} đánh giá</span></div>
        ${items}</section>`;
};

// ---- Guide posts linked from product and category pages ----
// Topic phrases (unaccented) per category, strongest first.
const GUIDE_TOPICS = {
  'nen-thom': ['nen tealight', 'nen'],
  'nen-tru': ['nen'],
  'nen-ly': ['nen'],
  'thao-moc-xong': ['thao moc', 'bo ket', 'vo buoi', 'xong nha'],
  'tui-thom': ['xong nha', 'thao moc'],
  'go-thom': ['xong nha', 'thao moc'],
  'nu-tram': ['xong nha'],
  combo: ['bo xong', 'bep xong', 'bep nieu', 'thao moc'],
  'bep-xong': ['den xong', 'tinh dau', 'bep xong'],
  'phu-kien': ['quet gas', 'phu kien', 'bep nieu', 'an toan', 'bep xong'],
};
// Phrases that tie one product to one post (both must contain it).
const GUIDE_PRODUCT_PHRASES = ['bo ket', 'vo buoi', 'den xong', 'tinh dau', 'quet gas', 'bep nieu', 'bep xong',
  'vo nhom', 'mica', 'tiec', 'khong mui', 'khong khoi', '2 gio', '4 gio', '8 gio', 'thao moc'];
const unaccent = (value) => String(value || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
const guideTitle = (post) => String(post.title || '').replace(/\s*\|\s*(Nến\s+)?Phương Lâm\s*$/i, '');

const pickGuidePosts = ({ blogPosts = [], categoryId, text = '', limit = 3 }) => {
  const topics = GUIDE_TOPICS[categoryId] || ['xong nha'];
  const productText = unaccent(text).replace(/\b(\d+)\s*h\b/g, '$1 gio');
  const scored = sortBlogPostsNewestFirst(blogPosts.filter((post) => post.url)).map((post) => {
    const title = unaccent(guideTitle(post)).replace(/\b(\d+)\s*h\b/g, '$1 gio');
    const excerpt = unaccent(post.excerpt).replace(/\b(\d+)\s*h\b/g, '$1 gio');
    // A phrase in the post title counts far more than one in its excerpt.
    const weight = (phrase, inTitle, inExcerpt) => (title.includes(phrase) ? inTitle : (excerpt.includes(phrase) ? inExcerpt : 0));
    const topicScore = topics.reduce((sum, topic, i) => sum + (topics.length - i) * weight(topic, 20, 4), 0);
    const productScore = GUIDE_PRODUCT_PHRASES
      .filter((phrase) => productText.includes(phrase))
      .reduce((sum, phrase) => sum + weight(phrase, 30, 8), 0);
    return { post, score: topicScore + productScore };
  });
  return scored.filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((item) => item.post);
};

const renderGuideSection = (posts = []) => (posts.length
  ? `<section class="content related-products related-guides" aria-labelledby="related-guides-title"><h2 id="related-guides-title">Hướng dẫn liên quan</h2><ul>${posts.map((post) => `<li><a href="${escapeHtml(post.url)}">${escapeHtml(guideTitle(post))}</a></li>`).join('')}</ul></section>`
  : '');

const renderProductPage = ({ product, categoryName, relatedProducts = [], guidePosts = [] }) => {
  const image = firstImage(product);
  const galleryImages = getProductGalleryImages(product);
  const productUrl = `${siteUrl}/san-pham/${product.slug}/`;
  const metaSource = product.seoDescription || product.shortDesc || product.description || product.name;
  const description = truncate(stripHtml(metaSource).replace(/\s+/g, ' '));
  const priceInfo = getStaticPriceInfo(product);
  const cleanTitle = String(product.name || '').replace(/\s*(?:[|–—-]\s*Phương Lâm|\s+(?:I\s+)?Phương Lâm)\s*$/i, '').trim();
  const pageTitle = product.seoTitle || `${truncate(cleanTitle || product.name, 55)} | Phương Lâm`;
  const summary = stripHtml(product.shortDesc || '').replace(/\s+/g, ' ');
  const related = relatedProducts.filter((item) => item.id !== product.id).slice(0, 3);
  const contentBlocks = [
    ...splitProductContent(product.description || product.shortDesc || product.name, 'description', product.name),
    ...splitProductContent(product.usage, 'usage', product.name),
  ];
  const contentGroups = {
    description: contentBlocks.filter((block) => block.type === 'description'),
    specs: contentBlocks.filter((block) => block.type === 'specs'),
    usage: contentBlocks.filter((block) => block.type === 'usage'),
    caution: contentBlocks.filter((block) => block.type === 'caution'),
    notes: contentBlocks.filter((block) => block.type === 'notes'),
    storage: contentBlocks.filter((block) => block.type === 'storage'),
  };
  const productContent = [
    renderProductContentSection({ id: 'product-description', title: 'Thông tin sản phẩm', blocks: contentGroups.description, productName: product.name, className: 'product-info-section' }),
    renderProductContentSection({ id: 'product-specifications', title: 'Thông tin chi tiết', blocks: contentGroups.specs, productName: product.name, className: 'product-specs-section' }),
    renderProductContentSection({ id: 'product-usage', title: 'Cách dùng', blocks: contentGroups.usage, productName: product.name, className: 'product-usage-section' }),
    renderProductContentSection({ id: 'product-cautions', title: 'Lưu ý an toàn', blocks: contentGroups.caution, productName: product.name, className: 'product-caution-section' }),
    renderProductContentSection({ id: 'product-notes', title: 'Lưu ý và bảo quản', blocks: contentGroups.notes, productName: product.name, className: 'product-notes-section' }),
    renderProductContentSection({ id: 'product-storage', title: 'Bảo quản', blocks: contentGroups.storage, productName: product.name, className: 'product-storage-section' }),
  ].filter(Boolean);
  const reviews = getGenuineReviews(product);
  const structured = normalizeProductContent(product.content);
  const structuredView = structured ? renderStructuredSections(structured) : null;
  const legacyNavItems = [
    ['product-description', 'Giới thiệu', contentGroups.description.length > 0],
    ['product-specifications', 'Thông tin chi tiết', contentGroups.specs.length > 0],
    ['product-usage', 'Cách dùng', contentGroups.usage.length > 0],
    ['product-cautions', 'Lưu ý an toàn', contentGroups.caution.length > 0],
    ['product-notes', 'Lưu ý & bảo quản', contentGroups.notes.length > 0],
    ['product-storage', 'Bảo quản', contentGroups.storage.length > 0],
    ['product-reviews', 'Đánh giá', reviews.length > 0],
  ].filter(([, , visible]) => visible);
  const contentNavItems = structuredView
    ? [...structuredView.nav, ...(reviews.length ? [['product-reviews', 'Đánh giá']] : [])]
    : legacyNavItems;
  // A single shared photo still gets its thumbnail when option photos can replace it in the main image.
  const thumbs = galleryImages.length > 1 || (galleryImages.length && normalizeProductVariants(product).some((variant) => variant.image && variant.image !== galleryImages[0])) ? `<div class="product-thumbs-wrap">
            <button class="thumb-arrow prev" type="button" data-thumb-scroll="-1" aria-label="Xem ảnh trước">‹</button>
            <div class="product-thumbs" data-thumbs-track aria-label="Ảnh sản phẩm">
            ${galleryImages.map((src, index) => `<button class="product-thumb${index === 0 ? ' is-active' : ''}" type="button" data-thumb-src="${escapeHtml(src)}" aria-label="Xem ảnh ${index + 1}">
              <img src="${escapeHtml(src)}"${responsiveImageAttrs(src, '(max-width: 820px) 64px, 76px')} alt="${escapeHtml(`${product.name} – ảnh ${index + 1}`)}" width="88" height="88" loading="${index < 5 ? 'eager' : 'lazy'}" />
            </button>`).join('\n            ')}
            </div>
            <button class="thumb-arrow next" type="button" data-thumb-scroll="1" aria-label="Xem ảnh tiếp theo">›</button>
          </div>` : '';
  const gallery = galleryImages.length ? `<div class="product-gallery">
          <img class="product-image" src="${escapeHtml(galleryImages[0])}"${responsiveImageAttrs(galleryImages[0], '(max-width: 820px) 100vw, 580px')} alt="${escapeHtml(product.name)}" fetchpriority="high" />${thumbs ? `\n          ${thumbs}` : ''}
        </div>` : `<div class="product-image" role="img" aria-label="${escapeHtml(product.name)}"></div>`;
  const body = `<main class="seo-main product-main">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Trang chủ</a> / <a href="/danh-muc/${escapeHtml(product.categoryId)}/">${escapeHtml(categoryName)}</a> / ${escapeHtml(product.name)}
    </nav>
    <article class="product-layout">
      <div>
        ${gallery}
      </div>
      <div>
        <p class="product-kicker">${product.code ? `<span class="product-code">${escapeHtml(product.code)}</span>` : ''}${escapeHtml(categoryName)}</p>
        <h1>${escapeHtml(product.name)}</h1>
        <div class="price" data-buy-price>${priceInfo.hasVariants ? '<span class="price-prefix">Giá từ </span>' : ''}<span class="price-current">${formatVnd(priceInfo.price)}</span>${priceInfo.originalPrice ? `<span class="original-price" data-buy-original>${formatVnd(priceInfo.originalPrice)}</span>` : '<span class="original-price" data-buy-original hidden></span>'}${priceInfo.originalPrice > priceInfo.price ? `<span class="price-badge" data-buy-badge>-${Math.round((1 - priceInfo.price / priceInfo.originalPrice) * 100)}%</span>` : '<span class="price-badge" data-buy-badge hidden></span>'}</div>
        ${summary ? `<p class="meta-list summary-box">${linkAccessory(escapeHtml(summary))}</p>` : ''}
        ${renderStaticBuyBox(product)}
      </div>
    </article>
    <div class="product-content-shell">
      <nav class="product-content-nav" aria-label="Nội dung sản phẩm">
        ${contentNavItems.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('\n        ')}
      </nav>
      <div class="product-reading-column">
        ${(structuredView ? structuredView.sections : productContent).join('\n        ')}
        ${renderReviewsSection(reviews)}
        ${related.length ? `<section class="content related-products" aria-labelledby="related-products-title"><h2 id="related-products-title">Sản phẩm cùng danh mục</h2><ul>${related.map((item) => `<li><a href="/san-pham/${escapeHtml(item.slug)}/">${escapeHtml(item.name)}</a></li>`).join('')}</ul></section>` : ''}
        ${renderGuideSection(guidePosts)}
      </div>
    </div>
  </main>`;

  return pageShell({
    robots: isHiddenProduct(product) ? 'noindex, follow' : '',
    title: pageTitle,
    description,
    canonical: productUrl,
    image,
    schema: productSchema({ product, categoryName, url: productUrl, image }),
    body,
    scripts: renderStaticBuyScript(product),
  }).replace(/^[ \t]+$/gm, '');
};

// Keep existing category URLs; tailor content to the products and search intent.
const categorySeoContent = {
  "combo": {
    title: "Bộ xông nhà thảo mộc: bếp niêu, nến, thảo mộc | Phương Lâm",
    heading: "Bộ xông nhà thảo mộc dùng bếp niêu đất nung và nến tealight",
    description: "Bộ xông nhà thảo mộc Phương Lâm: bộ trải nghiệm, bộ đầy đủ, bộ cao cấp 5 món, bộ mini 10 cm và bếp niêu lẻ 10, 13 hoặc 16 cm. So sánh món đi kèm.",
    sections: [
      ["Bộ xông nhà gồm những gì?", "Mỗi bộ dùng chung một cách xông: bếp niêu đất nung, nến tealight đặt trong lòng bếp và thảo mộc khô rải trên nắp. Bộ trải nghiệm có 1 bếp, 30 g thảo mộc (hoa hồi, vỏ bưởi, vỏ quế, bồ kết, gừng) và 1 nến tealight 4 giờ. Bộ xông nhà thảo mộc có bếp, nến, đế đựng nến và gói thảo mộc theo phân loại. Bộ cao cấp có 5 món: bếp, dĩa lót, đế nến có tay cầm, 10 nến tealight 4 giờ và gói thảo mộc phối sẵn."],
      ["Chọn bộ nào?", "Lần đầu dùng thử: chọn bộ trải nghiệm. Muốn xông thường xuyên và đủ dụng cụ: chọn bộ cao cấp, lượng nến và thảo mộc trong bộ dùng được khoảng 8–10 lần. Phòng ngủ, căn hộ nhỏ, góc làm việc: xem bộ mini với bếp 10 cm. Đã có sẵn nến và thảo mộc: mua bếp niêu lẻ."],
      ["Bếp 13 cm hay 16 cm?", "Hai cỡ dùng cùng một loại nến tealight. Bếp 13 cm gọn, hợp phòng ngủ và bàn làm việc; bếp 16 cm có mặt nắp rộng hơn, rải được nhiều thảo mộc hơn cho phòng khách. Nếu chưa chắc, bắt đầu với lượng thảo mộc nhỏ rồi tăng dần."],
      ["Gói thảo mộc theo phân loại", "Tên gói như nhà mới, thư giãn, khử mùi, xua muỗi hay 12 vị là cách shop phối mùi theo dịp, không phải cam kết công dụng. Thành phần ghi trên từng gói; khi dùng hết có thể mua thảo mộc lẻ để tự phối."],
      ["Lưu ý an toàn khi xông", "Đặt bếp trên mặt phẳng chịu nhiệt, xa rèm, giấy và vật dễ cháy; luôn có người trông khi nến cháy. Mở hé cửa để không khí lưu thông. Chờ bếp nguội hẳn rồi mới đổ thảo mộc và lau bếp. Cẩn thận hơn khi nhà có trẻ nhỏ, người hen suyễn hoặc thú cưng."],
    ],
    links: [
      ["/blog/huong-dan-xong/bo-xong-thao-moc-bao-gom-nhung-gi/", "Bộ xông thảo mộc bao gồm những gì"],
      ["/blog/huong-dan-xong/cach-xong-nha-bang-thao-moc/", "Cách xông nhà bằng thảo mộc"],
      ["/blog/huong-dan-xong/cho-bao-nhieu-thao-moc-vao-bep-nieu/", "Cho bao nhiêu thảo mộc vào bếp niêu"],
      ["/danh-muc/thao-moc-xong/", "Thảo mộc xông nhà bán lẻ"],
    ],
  },
  "thao-moc-xong": {
    title: "Thảo mộc xông nhà khô: bán lẻ và phối sẵn | Phương Lâm",
    heading: "Thảo mộc xông nhà khô: bồ kết, quế, hoa hồi, khuynh diệp, lá dứa",
    description: "Thảo mộc khô xông nhà Phương Lâm: bán lẻ từng loại để tự phối hoặc combo phối sẵn. Bồ kết, quế, hoa đại hồi, lá khuynh diệp, lá dứa, nguyệt quế, cam lát.",
    sections: [
      ["Mua lẻ hay mua combo phối sẵn?", "Combo thảo mộc phối sẵn hợp người mới: mở gói là dùng, thành phần ghi trên bao bì. Thảo mộc lẻ hợp khi bạn đã biết mùi mình thích và muốn tự phối. Gói thảo mộc nhiều loại tự chọn có lá nguyệt quế, quế, vỏ quế, bồ kết, lá khuynh diệp, vỏ bưởi, hương thảo, hoa đại hồi, sả khô, hương nhu, bạc hà, oải hương, lát cam, gừng lát, hạt cà phê rang và lá dứa."],
      ["Mỗi loại cho mùi thế nào?", "Bồ kết có mùi rang đặc trưng; quế, hoa hồi, gừng cho mùi ấm; vỏ bưởi, lát cam cho mùi tươi; lá khuynh diệp, bạc hà cho mùi mát; lá dứa, sả dịu nhẹ. Lần đầu nên dùng một hai loại, ít lượng, rồi mới phối thêm."],
      ["Cách dùng với bếp xông", "Rải một lượng nhỏ thảo mộc lên mặt nắp bếp niêu, đặt 1 viên nến tealight trong lòng bếp; với lá khuynh diệp, hoa hồi có thể dùng 1–3 viên tùy cỡ bếp và phòng. Lá dứa có thể đun với nước 5–10 phút thay cho bếp. Xông xong, mở cửa cho thoáng."],
      ["Thảo mộc dùng được cho việc khác không?", "Quế thanh Yên Bái, hoa đại hồi, lá nguyệt quế dùng nấu ăn; quế và lát cam sấy pha trà được; bồ kết dùng gội đầu. Riêng gói dùng để xông nên để riêng, không dùng lại để ăn uống."],
      ["Bảo quản thảo mộc khô", "Đóng kín túi zip sau khi dùng, để nơi khô ráo, tránh nắng và ẩm. Thảo mộc ẩm dễ mốc và đổi mùi; nếu thấy mốc thì bỏ, không xông. Thảo mộc là sản phẩm tự nhiên nên màu và độ đậm mùi có thể khác nhau giữa các đợt."],
    ],
    links: [
      ["/blog/huong-dan-xong/cach-xong-nha-bang-thao-moc/", "Cách xông nhà bằng thảo mộc"],
      ["/blog/huong-dan-xong/cho-bao-nhieu-thao-moc-vao-bep-nieu/", "Cho bao nhiêu thảo mộc vào bếp niêu"],
      ["/blog/huong-dan-xong/vo-buoi-kho-xong-nha-phuong-lam-202605031028/", "Vỏ bưởi khô xông nhà"],
      ["/danh-muc/combo/", "Bộ xông nhà có sẵn bếp và nến"],
    ],
  },
  "nen-ly": {
    title: "Nến ly thờ cúng cháy 3–5 ngày, ít khói | Phương Lâm",
    heading: "Nến ly thờ cúng cháy lâu cho bàn thờ gia đình",
    description: "Nến ly thờ cúng Phương Lâm: nến ly nơ lớn cháy khoảng 3–4 ngày và nến ly nơ đại khoảng 120 giờ. Không mùi, hộp 6 ly, màu vàng, đỏ, trắng.",
    sections: [
      ["Nến ly nơ lớn hay nơ đại 120 giờ?", "Nến ly nơ lớn cao 14 cm, rộng 6 cm, cháy liên tục khoảng 3–4 ngày, không mùi, ít khói. Nến ly nơ đại cao 22 cm, rộng 7 cm, cháy liên tục khoảng 120 giờ (5 ngày), không mùi, không khói. Cả hai bán theo hộp 6 ly; loại nơ đại là 3 cặp."],
      ["Chọn theo dịp", "Thắp ngày rằm, mùng 1 hoặc giỗ trong vài ngày: nến ly nơ lớn là đủ. Cần thắp liên tục lâu hơn, như dịp Tết từ cuối năm đến rằm tháng Giêng: chọn loại 120 giờ để ít phải thay. Bàn thờ nhỏ, thấp nên chọn loại nơ lớn cho cân đối."],
      ["Màu nến", "Có màu vàng, đỏ và trắng. Chọn theo nếp nhà và màu bàn thờ; nhiều gia đình thắp một cặp cùng màu hai bên."],
      ["Thắp nến ly an toàn", "Đặt ly trên mặt phẳng vững, cách xa hoa giấy, rèm, giấy tiền vàng mã và vật dễ cháy. Không để nến cháy gần quạt hoặc nơi gió lùa. Khi cả nhà đi vắng lâu, nên tắt nến. Chờ ly nguội rồi mới di chuyển."],
      ["Bảo quản", "Cất nến nơi thoáng mát, tránh nắng và gần bếp để sáp không mềm, biến dạng. Thời gian cháy thực tế có thể thay đổi theo nhiệt độ phòng và gió."],
    ],
    links: [
      ["/blog/kien-thuc/nen-ban-tho-boc-chay/", "Nến bàn thờ bốc cháy: nguyên nhân và cách phòng"],
      ["/danh-muc/nen-tru/", "Nến trụ trắng cháy lâu"],
      ["/danh-muc/nen-thom/", "Nến tealight 2h, 4h, 8h"],
    ],
  },
  'nen-thom': {
    title: 'Nến xông tealight 2h, 4h, 8h: chọn đúng loại | Phương Lâm',
    heading: 'Nến xông tealight cho bếp xông thảo mộc, đèn tinh dầu và trang trí',
    description: 'Nến xông tealight 2h, 4h, 8h tại Phương Lâm: loại không mùi hoặc hương lài, nhiều quy cách đóng gói. Xem giá từng loại và cách chọn nến cho bếp xông.',
    sections: [
      ['Chọn nến xông theo nhu cầu', 'Khi dùng đèn xông tinh dầu hoặc bếp xông thảo mộc, bạn có thể chọn nến không mùi để tránh trộn thêm hương nến. Nếu muốn có hương từ nến, hãy xem phân loại hương lài. Kiểm tra kích thước nến và hướng dẫn của dụng cụ xông trước khi chọn.'],
      ['Nến tealight 2h, 4h hay 8h?', 'Danh mục có các loại nến mang quy cách 2 giờ, 4 giờ và 8 giờ. Chọn theo thời gian sử dụng dự kiến, số viên và loại vỏ ghi trên trang sản phẩm. Thời gian cháy thực tế còn phụ thuộc điều kiện sử dụng; không cần đốt hết một viên trong một lần.'],
      ['Kiểm tra phân loại trước khi đặt', 'Giá và số viên thay đổi theo phân loại. Mở sản phẩm, chọn loại nến và quy cách đóng gói để xem giá tương ứng. Đặt nến trên bề mặt chịu nhiệt, tránh vật dễ cháy và không để nến đang cháy mà không có người trông coi.'],
      ["Nến dùng cho bếp xông và đèn xông", "Bếp niêu đất nung và đèn xông tinh dầu bằng gốm của shop đều dùng nến tealight cỡ thường, đường kính khoảng 3,8 cm. Nến 4 giờ loại Mai và loại Trơn không khói, không mùi, hợp để xông vì không lẫn mùi với thảo mộc hay tinh dầu. Muốn xông lâu, chọn nến 8 giờ vỏ nhôm."],
      ["Vỏ nhôm hay vỏ mica?", "Vỏ nhôm hợp để đặt trong bếp xông, đèn xông. Nến 8 giờ vỏ mica trong suốt đẹp để trang trí bàn tiệc, nhưng không khuyến khích dùng xông thảo mộc hoặc tinh dầu liên tục."],
      ["Mua bao nhiêu viên?", "Nến có các gói 20, 50, 100 viên; loại 8 giờ có thêm gói 5 và 10 viên; vỉ 10 viên hợp để dùng thử. Chọn gói theo tần suất xông; không cần đốt hết một viên trong một lần."],
    ],
    links: [
      ['/blog/kien-thuc/phan-biet-nen-tealight-2h-4h-8h/', 'Phân biệt nến tealight 2h, 4h và 8h'],
      ['/blog/huong-dan-xong/cach-dung-nen-tealight-an-toan/', 'Cách dùng nến tealight an toàn'],
      ['/danh-muc/bep-xong/', 'Chọn đèn xông tinh dầu dùng nến'],
    ],
  },
  'bep-xong': {
    title: 'Bếp xông, đèn xông tinh dầu dùng nến | Phương Lâm',
    heading: 'Bếp xông và đèn xông tinh dầu dùng nến',
    description: 'Tìm bếp xông, đèn xông tinh dầu dùng nến tại Phương Lâm. Xem mẫu, giá và hướng dẫn chọn dụng cụ phù hợp với tinh dầu hoặc thảo mộc xông nhà.',
    sections: [
      ['Chọn dụng cụ theo nguyên liệu xông', 'Đèn xông tinh dầu và bếp xông thảo mộc có cách dùng khác nhau. Hãy xem mô tả từng sản phẩm để xác định dụng cụ phù hợp với tinh dầu hay thảo mộc khô. Không cho nguyên liệu vào bếp chỉ dựa trên hình dáng bên ngoài.'],
      ['Mua đèn riêng hay bộ xông nhà?', 'Nếu đã có nến và nguyên liệu, bạn có thể chọn dụng cụ riêng phù hợp. Nếu mới bắt đầu, xem danh mục combo xông nhà và kiểm tra danh sách món đi kèm của từng phân loại trước khi mua. Nến, thảo mộc và phụ kiện không mặc nhiên đi kèm mọi mẫu đèn.'],
      ['Xem hướng dẫn trước khi sử dụng', 'Tham khảo hướng dẫn dùng bếp xông và hướng dẫn riêng của sản phẩm. Đặt dụng cụ chắc chắn trên bề mặt chịu nhiệt, giữ khoảng cách với vật dễ cháy và đợi bếp nguội trước khi di chuyển hoặc vệ sinh.'],
      ["Cách dùng đèn xông tinh dầu bằng nến", "Đặt nến tealight vào khoang đốt, đổ nước ấm vào chén phía trên, nhỏ vài giọt tinh dầu, rồi châm nến. Thêm nước khi gần cạn, không để chén khô. Đèn gốm có mẫu hoa trắng nhỏ, hoa trắng to, búp sen và đài sen, không cần điện."],
      ["Đế gốm đựng nến dùng làm gì?", "Đế gốm có cán dài để đưa nến vào và lấy nến ra khỏi lòng bếp hoặc đèn mà không chạm tay vào phần nóng; có màu trắng hoặc đen."],
      ["Tinh dầu thơm phòng 8 mùi", "Chai thủy tinh 10 ml với 8 mùi như sả, trà trắng, oải hương, Hilton, Coco. Nhỏ 3–5 giọt vào đèn xông đã có nước. Dùng nơi thông thoáng; với trẻ nhỏ, phụ nữ mang thai, người hen suyễn và thú cưng nên dùng ít và hỏi ý kiến bác sĩ khi cần."],
    ],
    links: [
      ['/blog/huong-dan-xong/huong-dan-dung-bep-xong-thao-moc/', 'Hướng dẫn dùng bếp xông thảo mộc'],
      ['/danh-muc/combo/', 'Xem bộ và combo xông nhà'],
      ['/danh-muc/nen-thom/', 'Chọn nến tealight cho dụng cụ xông'],
      ['/danh-muc/thao-moc-xong/', 'Xem thảo mộc xông nhà'],
    ],
  },
  'nen-tru': {
    title: "Nến trụ trắng không khói, 3 cỡ S M L | Phương Lâm",
    heading: "Nến trụ trắng không khói cho bàn tiệc và phòng khách",
    description: "Nến trụ trắng Phương Lâm 3 cỡ S, M, L, cháy khoảng 48 đến 90 giờ, ít khói. Trang trí bàn tiệc, tiệc cưới, nhà hàng, phòng khách.",
    sections: [
      ["Chọn cỡ nào?", "Nến trụ có 3 cỡ. Size S 7 x 10 cm cháy khoảng 48 giờ, size M 7 x 15 cm cháy khoảng 68 giờ, size L cháy lâu hơn, tới khoảng 90 giờ. Bàn nhỏ, bàn ăn gia đình: chọn S hoặc M. Bàn tiệc, sảnh, nơi cần đứng lâu: chọn M hoặc L."],
      ["Dùng ở đâu?", "Dáng trụ tối giản, màu trắng hợp nhiều phong cách nên dùng được cho bàn tiệc, tiệc cưới, nhà hàng và phòng khách. Cháy sạch, không tạo khói đen, ánh sáng vàng dịu."],
      ["Lưu ý an toàn", "Đặt trên đế hoặc đĩa chịu nhiệt, xa rèm và vật dễ cháy. Không để nến cháy khi không có người. Cắt tim ngắn trước khi thắp lại."],
    ],
    links: [
      ["/blog/huong-dan-xong/trang-tri-ban-tiec-bang-nen-tealight/", "Trang trí bàn tiệc bằng nến tealight"],
    ],
  },
  'nu-tram': {
    title: "Nụ trầm hương dùng với thác khói, lư xông | Phương Lâm",
    heading: "Nụ trầm hương cho thác khói và lư xông",
    description: "Nụ trầm hương Phương Lâm hũ 40 nụ và 65 nụ, mỗi nụ cháy khoảng 20 đến 30 phút. Dùng với thác khói hoặc lư xông cho phòng khách, góc thiền.",
    sections: [
      ["Nụ trầm dùng thế nào?", "Đặt thác khói hoặc lư xông trên mặt phẳng chịu nhiệt, nơi thông thoáng, rồi đặt nụ trầm theo hướng dẫn trên sản phẩm. Mỗi nụ cháy khoảng 20 đến 30 phút, tùy điều kiện sử dụng."],
      ["Chọn hũ 40 hay 65 nụ?", "Hai quy cách hũ 40 nụ và 65 nụ. Mới thử hoặc dùng thỉnh thoảng: hũ 40 nụ. Dùng thường xuyên mỗi ngày: hũ 65 nụ."],
      ["Cần có gì kèm?", "Nụ trầm không dùng một mình, cần thác khói hoặc lư xông để đặt nụ."],
      ["Lưu ý an toàn", "Đặt xa vật dễ cháy, nơi thông thoáng, không để nụ cháy khi không có người trông. Cẩn thận hơn khi nhà có trẻ nhỏ, người hen suyễn hoặc thú cưng."],
    ],
    links: [
      ["/blog/kien-thuc/go-thom-xong-nha/", "Gỗ thơm xông nhà"],
    ],
  },
  'tui-thom': {
    title: "Túi thơm treo xe, tủ quần áo, tủ giày | Phương Lâm",
    heading: "Túi thơm gỗ và thảo mộc treo xe ô tô, tủ quần áo, tủ giày",
    description: "Túi thơm Phương Lâm làm từ gỗ và thảo mộc, mùi ngọc am, xá xị đỏ, cà phê rang. Treo xe, tủ quần áo, tủ giày, tạo hương nhẹ, không đốt.",
    sections: [
      ["Có những loại nào?", "Túi thơm vải có 3 mùi: ngọc am, xá xị đỏ, cà phê rang, khoảng 70 g mỗi túi, thơm rõ nhất khoảng 30 ngày đầu và dùng tốt trong 1 đến 2 tháng sau khi mở, có gói ruột thay thế. Túi lưới dây rút nhìn thấy nguyên liệu bên trong: cà phê rang (cỡ 7×9 cm và 9×12 cm) và gỗ xá xị (cỡ 9×12 cm)."],
      ["Treo ở đâu?", "Xe ô tô, tủ quần áo, tủ giày, phòng nhỏ, túi xách. Không cần đốt hay dùng điện, hương gỗ và thảo mộc nhẹ, không quá nồng."],
      ["Khi nào thay?", "Khi hương nhạt đi thì thay gói ruột hoặc mua túi mới. Để xa nước, tránh ngâm ướt túi."],
    ],
    links: [
      ["/blog/kien-thuc/go-xa-xi-la-go-gi/", "Gỗ xá xị là gỗ gì"],
      ["/blog/kien-thuc/go-ngoc-am-la-go-gi/", "Gỗ ngọc am là gỗ gì"],
    ],
  },
  'go-thom': {
    title: "Gỗ thơm xông nhà: xá xị đỏ, ngọc am, Palo Santo | Phương Lâm",
    heading: "Gỗ thơm xông nhà: gỗ xá xị đỏ, gỗ ngọc am, thanh Palo Santo",
    description: "Gỗ thơm Phương Lâm: dăm gỗ xá xị đỏ, ngọc am (hoàng đàn), thanh Palo Santo 10 cm và khay gốm. Dùng với bếp xông hoặc treo phòng, hương ấm dịu.",
    sections: [
      ["Ba cách dùng gỗ thơm", "Dăm gỗ xá xị đỏ và ngọc am (quy cách 50 g, 100 g): làm nóng trên bếp xông gỗ hoặc bếp xông thảo mộc cho hương gỗ ấm, dịu. Thanh Palo Santo 10 cm: đốt đầu thanh rồi thổi tắt lửa để gỗ âm ỉ tỏa khói thơm, dùng được nhiều lần; khay gốm giữ thanh đứng và hứng tro, bán riêng. Thanh gỗ xá xị đỏ 10 cm: bộ 2 thanh có lỗ và dây, đặt bàn hoặc treo phòng, tủ, nhà tắm, không cần đốt."],
      ["Chọn loại nào?", "Muốn hương gỗ ấm trong phòng bằng bếp xông: dăm gỗ. Muốn khói thơm nhanh ở góc đọc sách, thiền: Palo Santo. Không muốn dùng lửa: thanh gỗ xá xị treo."],
      ["Lưu ý an toàn", "Khi đốt, đặt trên khay chịu nhiệt, xa vật dễ cháy, chờ tro và khay nguội rồi mới dọn."],
    ],
    links: [
      ["/blog/kien-thuc/go-thom-xong-nha/", "Gỗ thơm xông nhà"],
      ["/blog/kien-thuc/go-xa-xi-la-go-gi/", "Gỗ xá xị là gỗ gì"],
      ["/blog/kien-thuc/go-ngoc-am-la-go-gi/", "Gỗ ngọc am là gỗ gì"],
    ],
  },
  'phu-kien': {
    title: "Phụ kiện bếp xông: nắp, rế lót, đế nến gốm nhôm | Phương Lâm",
    heading: "Phụ kiện cho bếp xông thảo mộc và đèn xông: nắp, rế, đế nến",
    description: "Phụ kiện bếp xông Phương Lâm bán lẻ: nắp đất nung 13 và 15 cm, rế lót đan thủ công, đế nến gốm hoặc nhôm có tay cầm, khay đốt gỗ.",
    sections: [
      ["Có những phụ kiện nào?", "Nắp đất nung cho bếp niêu (đường kính 13 cm và 15 cm), rế lót đan thủ công từ sợi tự nhiên (kê bếp, hứng vụn thảo mộc), đế đựng nến tealight có tay cầm bằng gốm hoặc nhôm (màu trắng, đen), khay gốm đốt gỗ Palo Santo. Mọi món bán lẻ để thay khi vỡ hoặc cần thêm."],
      ["Chọn đúng cỡ", "Nắp phải đúng cỡ miệng bếp: đo đường kính miệng bếp trước khi mua. Đế đựng nến có lòng 4,1 cm, dài 8,3 cm, cao 1,6 cm, vừa nến tealight."],
      ["Gốm hay nhôm?", "Gốm đẹp, hứng sáp gọn; nhôm nhẹ, bền, không sợ vỡ nhưng dẫn nhiệt nên chờ nguội rồi mới chạm vào."],
      ["Lưu ý", "Chờ bếp và phụ kiện nguội hẳn trước khi lau hoặc cất."],
    ],
    links: [
      ["/blog/huong-dan-xong/phu-kien-thap-nen-quet-gas-202604291546/", "Phụ kiện thắp nến"],
      ["/danh-muc/combo/", "Xem bộ và combo xông nhà"],
    ],
  },
};

// Product card on the home page and category pages; photos = [main, hover] overrides the first product photo.
const renderProductCard = ({ product, index, photos, priority = false }) => {
  const [image, hover] = photos || [firstImage(product)];
  const priceInfo = getStaticPriceInfo(product);
  const sizes = '(max-width: 820px) 62vw, 360px';
  const discount = priceInfo.originalPrice > priceInfo.price
    ? Math.round((1 - priceInfo.price / priceInfo.originalPrice) * 100)
    : 0;
  return `<a class="card" href="/san-pham/${escapeHtml(product.slug)}/" data-price="${priceInfo.price}" data-order="${index}">
      <div class="card-media">
      ${image ? `<img src="${escapeHtml(image)}"${responsiveImageAttrs(image, sizes)} alt="${escapeHtml(product.name)}" width="400" height="400"${priority ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"'} />` : ''}
      ${hover ? `<img class="anh2" src="${escapeHtml(hover)}"${responsiveImageAttrs(hover, sizes)} alt="" width="400" height="400" loading="lazy" />` : ''}
      ${discount > 0 ? `<span class="card-badge">-${discount}%</span>` : ''}
      </div>
      <div class="card-body">
        <p class="card-title">${escapeHtml(product.name)}</p>
        <div class="card-price">${priceInfo.hasVariants ? '<span class="card-price-prefix">Từ</span> ' : ''}${formatVnd(priceInfo.price)}${priceInfo.originalPrice > priceInfo.price ? ` <span class="card-price-old">${formatVnd(priceInfo.originalPrice)}</span>` : ''}</div>
        <span class="card-cta">${priceInfo.hasVariants ? 'Chọn phân loại' : 'Xem và mua'}</span>
      </div>
    </a>`;
};

const renderCategoryPage = ({ categoryId, categoryName, products, categories, guidePosts = [] }) => {
  const categoryUrl = `${siteUrl}/danh-muc/${categoryId}/`;
  const seo = categorySeoContent[categoryId];
  const categoryImage = readSettings().categoryImages[categoryId];
  const description = seo?.description || `${categoryName} Phương Lâm: sản phẩm chọn lọc, phù hợp cho thư giãn, xông hương và chăm sóc không gian sống tự nhiên.`;
  const guide = seo ? `<section class="content" aria-label="Hướng dẫn chọn sản phẩm">${seo.sections.map(([heading, text]) => `<h2>${escapeHtml(heading)}</h2><p>${escapeHtml(text)}</p>`).join('')}<h2>Tham khảo thêm</h2><ul>${seo.links.map(([url, label]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`).join('')}</ul></section>` : '';
  // Folded by default, but still in the HTML so search engines read it.
  const more = guide + renderGuideSection(guidePosts);
  const categoryLinks = categories.map((category) => `<a class="category-side-link${category.id === categoryId ? ' is-active' : ''}" href="/danh-muc/${escapeHtml(category.id)}/">${escapeHtml(category.name)}</a>`).join('\n        ');
  const photos = readHomePhotos().productPhotos;
  const cards = products.map((product, index) => renderProductCard({ product, index, photos: photos[product.slug], priority: index < 6 })).join('\n');

  const body = `<main class="seo-main category-main">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Trang chủ</a> / ${escapeHtml(categoryName)}</nav>
    <div class="dm-dau"><div><h1>${escapeHtml(seo?.heading || `${categoryName} Phương Lâm`)}</h1>
    <p class="category-intro">${escapeHtml(description)}</p></div>
    ${categoryImage ? `<img src="${escapeHtml(categoryImage)}"${responsiveImageAttrs(categoryImage, '340px')} alt="" width="600" height="600" />` : ''}</div>
    <div class="category-layout">
      <aside class="category-sidebar" aria-label="Danh mục sản phẩm">
        <p class="category-sidebar-title">Danh mục</p>
        ${categoryLinks}
      </aside>
      <section class="category-content">
        ${products.length > 1 ? `<div class="category-toolbar">
          <p class="category-count">${products.length} sản phẩm</p>
          <label class="category-sort">Sắp xếp
            <select data-category-sort>
              <option value="order">Nổi bật</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
            </select>
          </label>
        </div>` : ''}
        <div class="grid category-grid" aria-label="Danh sách sản phẩm" data-category-grid>${cards || '<p class="category-empty">Sản phẩm trong danh mục này đang được cập nhật.</p>'}</div>
      </section>
    </div>
    ${more ? `<details class="dm-them"><summary>Tìm hiểu thêm về ${escapeHtml(categoryName.toLowerCase())}</summary>${more}</details>` : ''}
  </main>`;

  return pageShell({
    title: seo?.title || `${categoryName} Phương Lâm | Sản phẩm tự nhiên`,
    description,
    canonical: categoryUrl,
    image: firstImage(products[0] || {}),
    schema: categorySchema({ categoryName, categoryUrl }),
    body,
    // Client-side sort only: every product stays in the HTML for crawlers; the URL does not change.
    scripts: products.length > 1 ? `<script>
(() => {
  const select = document.querySelector('[data-category-sort]');
  const grid = document.querySelector('[data-category-grid]');
  if (!select || !grid) return;
  select.addEventListener('change', () => {
    const cards = [...grid.querySelectorAll('.card')];
    const key = (card, name) => Number(card.dataset[name]) || 0;
    const sorters = {
      order: (a, b) => key(a, 'order') - key(b, 'order'),
      'price-asc': (a, b) => key(a, 'price') - key(b, 'price') || key(a, 'order') - key(b, 'order'),
      'price-desc': (a, b) => key(b, 'price') - key(a, 'price') || key(a, 'order') - key(b, 'order'),
    };
    cards.sort(sorters[select.value] || sorters.order).forEach((card) => grid.appendChild(card));
  });
})();
</script>` : '',
  });
};

// Post dates look like "26 tháng 4, 2026"; newer posts first, then higher id on the same day.
const blogPostTime = (post) => {
  const match = String(post?.date || '').match(/(\d{1,2})\s*tháng\s*(\d{1,2}),?\s*(\d{4})/i);
  return match ? Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1])) : 0;
};
const sortBlogPostsNewestFirst = (posts) => [...posts].sort((a, b) =>
  (blogPostTime(b) - blogPostTime(a)) || ((Number(b.id) || 0) - (Number(a.id) || 0)));

// The "| Phương Lâm" suffix is for search results, not for headings on the page.
const shortPostTitle = (post) => String(post.title || '').replace(/\s*\|\s*Phương Lâm\s*$/, '');

const renderBlogIndexPage = ({ blogPosts = [] }) => {
  const description = 'Hướng dẫn và kiến thức từ Phương Lâm về nến tealight, bếp xông, thảo mộc xông nhà và cách chăm sóc không gian sống tự nhiên.';
  const posts = sortBlogPostsNewestFirst(blogPosts.filter((post) => post.url)).slice(0, 24);
  const cards = posts.map((post, index) => {
    const image = post.image || '';
    const imagePriority = index < 3 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
    return `<a class="blog-card" href="${escapeHtml(post.url)}">
      ${image ? `<img src="${escapeHtml(image)}"${responsiveImageAttrs(image, '(max-width: 767px) 100vw, 360px')} alt="${escapeHtml(post.title)}"${imagePriority} />` : ''}
      <div class="blog-card-body">
        <span class="blog-tag">${escapeHtml(post.tag || 'Bài viết')}</span>
        <h2 class="blog-card-title">${escapeHtml(shortPostTitle(post))}</h2>
        <p class="blog-excerpt">${escapeHtml(post.excerpt || '')}</p>
        <div class="blog-meta">
          <span>${escapeHtml(post.date || '')}</span>
          <span>${escapeHtml(post.readTime || '')}</span>
        </div>
      </div>
    </a>`;
  }).join('\n');

  const body = `<main class="seo-main">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Trang chủ</a> / Hướng Dẫn</nav>
    <section class="blog-hero">
      <h1>Hướng Dẫn &amp; Kiến Thức</h1>
      <p>${escapeHtml(description)}</p>
    </section>
    <section class="blog-grid" aria-label="Danh sách bài viết">${cards}</section>
  </main>`;

  return pageShell({
    title: 'Hướng Dẫn & Kiến Thức | Phương Lâm',
    description,
    canonical: `${siteUrl}/blog/`,
    image: posts[0]?.image || '/assets/media/generated/embedded-001.png',
    schema: blogIndexSchema(),
    body,
  });
};

const ZALO_PHONE = '077 3829 593';
const ZALO_URL = 'https://zalo.me/0773829593';

// Plain policy/contact pages. Content states only what the owner confirmed; anything not
// confirmed (conditions, fees) is deferred to customer service instead of being invented.
const INFO_PAGES = [
  {
    path: 'chinh-sach-doi-tra',
    title: 'Chính sách đổi trả 7 ngày | Phương Lâm',
    breadcrumb: 'Chính sách đổi trả',
    description: 'Đổi trả trong 7 ngày kể từ khi nhận hàng: miễn phí đổi trả khi đổi ý (sản phẩm chưa sử dụng, còn nguyên bao bì); hàng hư hỏng, bể vỡ đổi mới nhanh chóng.',
    h1: 'Chính sách đổi trả',
    lead: 'Phương Lâm hỗ trợ đổi trả trong vòng 7 ngày kể từ khi bạn nhận hàng.',
    sections: [
      { h2: 'Thời gian đổi trả', html: '<p>Trong vòng <strong>7 ngày</strong> kể từ ngày bạn nhận được hàng.</p>' },
      { h2: 'Miễn phí đổi trả khi đổi ý', html: '<p>Phương Lâm <strong>miễn phí đổi trả</strong> trong 7 ngày nếu bạn không còn nhu cầu sử dụng hoặc muốn đổi ý, với điều kiện:</p><ul><li>Sản phẩm <strong>chưa sử dụng</strong>.</li><li>Sản phẩm <strong>còn nguyên bao bì</strong>.</li></ul>' },
      { h2: 'Hàng hư hỏng, bể vỡ', html: '<p>Nếu sản phẩm bị hư hỏng hoặc bể vỡ, Phương Lâm sẽ <strong>đổi sản phẩm mới nhanh chóng</strong>. Bạn nhắn CSKH trong vòng 7 ngày kể từ khi nhận hàng.</p>' },
      { h2: 'Cách yêu cầu đổi trả', html: `<p>Nhắn Zalo chăm sóc khách hàng <a href="${ZALO_URL}" rel="noopener">${ZALO_PHONE}</a>. Bộ phận CSKH trả lời và tiếp nhận thông tin nhanh chóng, đồng thời hướng dẫn cụ thể cho từng trường hợp.</p>` },
    ],
  },
  {
    path: 'chinh-sach-van-chuyen',
    title: 'Chính sách vận chuyển | Phương Lâm',
    breadcrumb: 'Chính sách vận chuyển',
    description: 'Phương Lâm giao hỏa tốc 1 giờ nội thành TP.HCM, giao 1–3 ngày ngoại thành và các tỉnh tùy khu vực. Phí vận chuyển hiển thị khi thanh toán.',
    h1: 'Chính sách vận chuyển',
    lead: 'Phương Lâm giao hàng nhanh tại TP.HCM và hỗ trợ giao hàng toàn quốc.',
    sections: [
      { h2: 'Giao hàng tại TP.HCM', html: '<ul><li><strong>Nội thành TP.HCM:</strong> giao hỏa tốc trong 1 giờ.</li><li><strong>Ngoại thành TP.HCM:</strong> giao từ 1–3 ngày.</li></ul>' },
      { h2: 'Các tỉnh thành khác', html: `<p>Phương Lâm giao hàng toàn quốc. Giao thường mất <strong>1–3 ngày tùy khu vực</strong>. Bạn có thể hỏi nhanh qua Zalo <a href="${ZALO_URL}" rel="noopener">${ZALO_PHONE}</a>.</p>` },
      { h2: 'Phí vận chuyển', html: '<p>{{SHIPPING_RULE}}</p><p>Phí vận chuyển cuối cùng được tính và hiển thị ở bước thanh toán.</p>' },
      { h2: 'Hàng bể vỡ khi vận chuyển', html: '<p>Nếu sản phẩm bị hư hỏng hoặc bể vỡ trong quá trình giao, Phương Lâm đổi sản phẩm mới theo <a href="/chinh-sach-doi-tra/">chính sách đổi trả</a>.</p>' },
    ],
  },
  {
    path: 'chinh-sach-bao-mat',
    title: 'Chính sách bảo mật | Phương Lâm',
    breadcrumb: 'Chính sách bảo mật',
    description: 'Phương Lâm thu thập tên, số điện thoại, địa chỉ khi bạn đặt hàng để giao hàng. Cách chúng tôi dùng, bảo vệ thông tin và cách yêu cầu xem, sửa, xóa dữ liệu.',
    h1: 'Chính sách bảo mật',
    lead: 'Phương Lâm chỉ dùng thông tin của bạn để giao hàng và hỗ trợ đơn hàng. Trang này giải thích chúng tôi thu thập gì, dùng vào việc gì và bạn có những quyền nào.',
    sections: [
      { h2: 'Thông tin chúng tôi thu thập', html: '<p>Khi bạn đặt hàng trên website, chúng tôi thu thập thông tin bạn tự nhập vào mẫu đặt hàng:</p><ul><li>Họ tên.</li><li>Số điện thoại.</li><li>Tỉnh/thành phố và địa chỉ nhận hàng.</li><li>Ghi chú đơn hàng (nếu bạn nhập).</li></ul><p>Website cũng ghi nhớ trên trình duyệt của bạn nơi đã dẫn bạn tới (ví dụ Facebook hay Google) và trang bạn mở đầu tiên. Khi bạn đặt hàng trong vòng 30 ngày, thông tin này được gửi kèm đơn để chúng tôi biết khách tìm thấy shop từ đâu.</p><p>Khi bạn nhắn tin cho Phương Lâm qua Zalo, Facebook hoặc Instagram, chúng tôi nhìn thấy nội dung tin nhắn và tên hiển thị bạn dùng trên nền tảng đó.</p>' },
      { h2: 'Chúng tôi dùng thông tin để làm gì', html: '<ul><li>Xác nhận và giao đơn hàng của bạn.</li><li>Liên hệ khi cần xác nhận địa chỉ, giờ giao hoặc tình trạng đơn.</li><li>Hỗ trợ đổi trả, bảo hành theo <a href="/chinh-sach-doi-tra/">chính sách đổi trả</a>.</li><li>Trả lời tin nhắn và câu hỏi của bạn.</li></ul><p>Chúng tôi không bán thông tin của bạn cho bên khác.</p>' },
      { h2: 'Chia sẻ thông tin', html: '<p>Chúng tôi chỉ chia sẻ thông tin cần thiết để giao hàng (họ tên, số điện thoại, địa chỉ) cho đơn vị vận chuyển thực hiện đơn của bạn. Ngoài trường hợp này, chúng tôi chỉ cung cấp thông tin khi có yêu cầu hợp pháp từ cơ quan có thẩm quyền.</p>' },
      { h2: 'Fanpage Facebook và ứng dụng đăng bài', html: '<p>Phương Lâm dùng một ứng dụng Facebook của riêng shop chỉ để đăng bài lên fanpage <a href="https://www.facebook.com/nenphuonglam" rel="noopener">Nến Phương Lâm</a>. Ứng dụng này không thu thập, không lưu và không xử lý dữ liệu cá nhân của người dùng Facebook.</p>' },
      { h2: 'Lưu trữ và bảo vệ', html: '<p>Thông tin đơn hàng được lưu trong thời gian cần thiết để giao hàng, đổi trả và đối soát đơn hàng. Chúng tôi chỉ cho phép người phụ trách đơn hàng của Phương Lâm truy cập thông tin này.</p>' },
      { id: 'xoa-du-lieu', h2: 'Quyền của bạn và yêu cầu xóa dữ liệu', html: `<p>Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin cá nhân mà Phương Lâm đang giữ. Cách làm:</p><ol><li>Nhắn Zalo <a href="${ZALO_URL}" rel="noopener">${ZALO_PHONE}</a> hoặc gọi số này.</li><li>Cho biết họ tên và số điện thoại đã dùng khi đặt hàng, và nói rõ bạn muốn xem, sửa hay xóa thông tin.</li><li>Phương Lâm xử lý yêu cầu và phản hồi cho bạn. Thông tin đơn hàng cần giữ lại theo quy định pháp luật sẽ được giữ lại, các thông tin còn lại được xóa.</li></ol>` },
      { h2: 'Liên hệ', html: `<p>Mọi câu hỏi về chính sách này, vui lòng liên hệ Zalo CSKH <a href="${ZALO_URL}" rel="noopener">${ZALO_PHONE}</a> hoặc xem trang <a href="/lien-he/">Liên hệ</a>.</p>` },
    ],
  },
  {
    path: 'lien-he',
    title: 'Liên hệ Phương Lâm | Zalo CSKH 077 3829 593',
    breadcrumb: 'Liên hệ',
    description: 'Liên hệ Phương Lâm qua Zalo CSKH 077 3829 593 để được tư vấn và tiếp nhận thông tin nhanh chóng. Cửa hàng tại phường Tân Phú, TP.HCM.',
    h1: 'Liên hệ Phương Lâm',
    lead: 'Cần tư vấn chọn sản phẩm hoặc hỗ trợ đơn hàng? Nhắn Zalo để được trả lời nhanh.',
    schemaType: 'ContactPage',
    sections: [
      { h2: 'Chăm sóc khách hàng', html: `<div class="info-box"><p><strong>Zalo CSKH:</strong> <a href="${ZALO_URL}" rel="noopener">${ZALO_PHONE}</a><br><strong>Điện thoại:</strong> <a href="tel:+84773829593">${ZALO_PHONE}</a></p><p>Zalo CSKH trả lời và tiếp nhận thông tin nhanh chóng.</p></div>` },
      { h2: 'Cửa hàng', html: '<p>Phường Tân Phú, TP. Hồ Chí Minh<br>Giờ làm việc: 8:00 – 20:00 mỗi ngày</p>' },
      { h2: 'Mạng xã hội', html: '<ul><li><a href="https://www.facebook.com/nenphuonglam" rel="noopener">Facebook</a></li><li><a href="https://www.instagram.com/nen.phuonglam/" rel="noopener">Instagram</a></li></ul>' },
      { h2: 'Xem thêm', html: '<p><a href="/chinh-sach-doi-tra/">Chính sách đổi trả</a> · <a href="/chinh-sach-van-chuyen/">Chính sách vận chuyển</a> · <a href="/chinh-sach-bao-mat/">Chính sách bảo mật</a></p>' },
    ],
  },
];

const infoPageUrls = () => INFO_PAGES.map((page) => `${siteUrl}/${page.path}/`);

const formatDong = formatVnd;

// Shipping rule in words, from data/settings.json so the policy page matches checkout.
const shippingRuleHtml = (shipping) => {
  const s = normalizeShippingSettings(shipping);
  const kg = (grams) => `${(grams / 1000).toLocaleString('vi-VN')} kg`;
  return `<strong>Miễn phí giao thường</strong> cho đơn có tiền hàng từ <strong>${formatDong(s.smallOrderThreshold)}</strong>; `
    + `đơn dưới mức này phí giao là <strong>${formatDong(s.smallOrderFee)}</strong>. `
    + `Đơn nặng trên ${kg(s.hcmFreeWeight)} (TP.HCM) hoặc ${kg(s.otherFreeWeight)} (tỉnh khác) tính thêm ${formatDong(s.firstKgFee)} cho kg đầu vượt mức và ${formatDong(s.extraKgFee)} mỗi kg tiếp theo. `
    + `Giao hỏa tốc nội thành TP.HCM cộng thêm ${formatDong(s.expressFee)}.`;
};

const renderInfoPage = (page, shipping = {}) => {
  const url = `${siteUrl}/${page.path}/`;
  const body = `<main class="seo-main">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Trang chủ</a> / ${escapeHtml(page.breadcrumb)}</nav>
    <article class="info-page">
      <h1>${escapeHtml(page.h1)}</h1>
      <p class="info-lead">${escapeHtml(page.lead)}</p>
      ${page.sections.map((section) => `<section${section.id ? ` id="${section.id}"` : ''}><h2>${escapeHtml(section.h2)}</h2>${section.html.replace('{{SHIPPING_RULE}}', shippingRuleHtml(shipping))}</section>`).join('\n      ')}
    </article>
  </main>`;
  return pageShell({
    title: page.title,
    description: page.description,
    canonical: url,
    image: '/assets/media/generated/embedded-001.png',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumbSchema([{ name: 'Trang chủ', url: siteUrl }, { name: page.breadcrumb, url }]),
        { '@type': page.schemaType || 'WebPage', name: page.h1, url, inLanguage: 'vi' },
      ],
    },
    body,
  });
};

const writeInfoPages = () => {
  const shipping = fs.existsSync(paths.settings) ? JSON.parse(fs.readFileSync(paths.settings, 'utf8')).shipping : {};
  for (const page of INFO_PAGES) {
    const dir = path.join(root, page.path);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), renderInfoPage(page, shipping));
  }
};

const writeSeoPages = ({ products, categories, blogPosts = [] }) => {
  resetDir(paths.productPagesDir);
  resetDir(paths.categoryPagesDir);
  writeStaticCss();
  ensureDir(path.join(root, 'blog'));
  fs.writeFileSync(path.join(root, 'blog', 'index.html'), renderBlogIndexPage({ blogPosts }));
  writeInfoPages();
  const categoryNameById = new Map(categories.map((category) => [category.id, category.name]));
  for (const [id, name] of Object.entries(categoryFallback)) {
    if (!categoryNameById.has(id)) categoryNameById.set(id, name);
  }

  for (const product of products) {
    const dir = path.join(paths.productPagesDir, product.slug);
    ensureDir(dir);
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      renderProductPage({
        product,
        categoryName: categoryNameById.get(product.categoryId) || product.categoryId,
        relatedProducts: products.filter((item) => !isHiddenProduct(item) && item.categoryId === product.categoryId),
        guidePosts: pickGuidePosts({ blogPosts, categoryId: product.categoryId, text: product.name }),
      })
    );
  }

  const byCategory = new Map();
  for (const product of products) {
    if (isHiddenProduct(product)) continue;
    const list = byCategory.get(product.categoryId) || [];
    list.push(product);
    byCategory.set(product.categoryId, list);
  }

  const visibleCategories = [...categoryNameById.entries()]
    .map(([id, name]) => ({ id, name }));

  for (const { id: categoryId, name: categoryName } of visibleCategories) {
    const list = byCategory.get(categoryId) || [];
    const dir = path.join(paths.categoryPagesDir, categoryId);
    ensureDir(dir);
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      renderCategoryPage({
        categoryId,
        categoryName,
        products: list,
        categories: visibleCategories,
        guidePosts: pickGuidePosts({ blogPosts, categoryId, text: categoryName }),
      })
    );
  }
};

const writeSitemapAndRobots = ({ products, categories = [], blogPosts = [] }) => {
  const urls = new Set([`${siteUrl}/`, `${siteUrl}/blog/`, ...infoPageUrls()]);
  const categoryIds = new Set();
  for (const url of productSitemapUrls(products)) urls.add(url);
  for (const product of products) {
    if (product.categoryId) categoryIds.add(product.categoryId);
  }
  for (const category of categories) {
    if (category.id) categoryIds.add(category.id);
  }
  for (const id of categoryIds) urls.add(`${siteUrl}/danh-muc/${id}/`);
  // BLOG_POSTS with explicit url field
  for (const post of blogPosts) {
    if (post.url) urls.add(absoluteUrl(post.url));
  }
  // Scan blog/ directory — picks up ALL blog posts regardless of BLOG_POSTS list
  const blogDir = path.join(root, 'blog');
  if (fs.existsSync(blogDir)) {
    for (const cat of fs.readdirSync(blogDir)) {
      const catPath = path.join(blogDir, cat);
      if (!fs.statSync(catPath).isDirectory()) continue;
      for (const slug of fs.readdirSync(catPath)) {
        if (fs.existsSync(path.join(catPath, slug, 'index.html'))) {
          urls.add(`${siteUrl}/blog/${cat}/${slug}/`);
        }
      }
    }
  }
  for (const file of ['bep-xong-thao-moc-phuong-lam_3.html', 'phan-biet-nen-tealight-nen-2h-4h-8h-phuong-lam_7.html']) {
    if (fs.existsSync(path.join(root, file))) urls.add(`${siteUrl}/${file}`);
  }

  for (const url of [...urls]) if (isRedirectedUrl(url)) urls.delete(url);
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...urls].sort().map((loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(root, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(root, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`);
};

const homeTitle = 'Phương Lâm | Nến tealight, nến ly & thảo mộc xông nhà';
const homeDescription = 'Khám phá nến tealight, nến ly, thảo mộc xông nhà và bộ xông tại Phương Lâm. Tìm hiểu phân loại sản phẩm và hướng dẫn sử dụng.';

const HOME_POSTER_SIZES = '(max-width: 820px) 100vw, min(56vw, 800px)';
const HOME_BURNER_SLUG = 'bo-bep-xong-cao-cap-xong-thao-xong-nha-thu-gian-day-du';

// The home page is static; React (app.jsx) only adds search, the shipping popup and the checkout in #root.
// Posters, category photos and bestsellers come from settings.json (online admin), extras from data/home.json.
const writeHomeContent = ({ products, categories, blogPosts, settings }) => {
  const visible = products.filter((product) => !isHiddenProduct(product));
  const photos = readHomePhotos();
  const priceOf = (product) => getStaticPriceInfo(product).price;
  const featured = settings.featuredIds.map((id) => visible.find((product) => String(product.id) === id)).filter(Boolean);
  const bestsellers = featured.length ? featured : visible.slice(0, 8);
  const posters = settings.headerImages.length ? settings.headerImages : ['/assets/media/generated/embedded-002.jpg'];
  const slides = posters.map((src, index) => {
    const { product: slug, category, alt = 'Nến và thảo mộc Phương Lâm' } = photos.posters[src] || {};
    const img = `<img src="${escapeHtml(src)}"${responsiveImageAttrs(src, HOME_POSTER_SIZES)} alt="${escapeHtml(alt)}" width="1200" height="800"${index ? ' loading="lazy"' : ' fetchpriority="high"'}>`;
    // The category is the fallback when the product is hidden or renamed.
    const href = visible.some((product) => product.slug === slug) ? `/san-pham/${slug}/` : category && `/danh-muc/${category}/`;
    return href ? `<a class="mo-tam" href="${escapeHtml(href)}">${img}</a>` : `<div class="mo-tam">${img}</div>`;
  });
  // Categories missing from categoryOrder (added later in the admin) go last.
  const place = ({ id }) => (photos.categoryOrder.indexOf(id) + 1) || Infinity;
  const tiles = [...categories].sort((a, b) => (place(a) === place(b) ? 0 : place(a) - place(b))).map(({ id, name }) => {
    const prices = visible.filter((product) => product.categoryId === id).map(priceOf).filter((price) => price > 0);
    const image = settings.categoryImages[id];
    const hover = photos.categoryHover[id];
    const picture = (src, alt, className = '') => `<img${className} src="${escapeHtml(src)}"${responsiveImageAttrs(src, '(max-width: 1000px) 46vw, 290px')} alt="${escapeHtml(alt)}" loading="lazy" width="600" height="600">`;
    return `<a class="o" href="/danh-muc/${escapeHtml(id)}/"><span class="o-anh">${image ? picture(image, name) : ''}${image && hover ? picture(hover, '', ' class="anh2"') : ''}</span><span class="o-chu"><b>${escapeHtml(name)}</b>${prices.length ? `<small>Từ ${formatVnd(Math.min(...prices))}</small>` : ''}</span></a>`;
  });
  const posts = sortBlogPostsNewestFirst(blogPosts.filter((post) => post.url)).slice(0, 3)
    .map((post) => `<a class="bv" href="${escapeHtml(post.url)}"><span class="bv-anh">${post.image ? `<img src="${escapeHtml(post.image)}" alt="" loading="lazy" width="800" height="800">` : ''}</span><span class="bv-chu"><b>${escapeHtml(shortPostTitle(post))}</b><span>${escapeHtml(post.excerpt || '')}</span></span></a>`);
  const burner = visible.find((product) => product.slug === HOME_BURNER_SLUG);
  const values = {
    POSTER: slides.join(''),
    CHAM: slides.length > 1 ? slides.map((_, index) => `<button type="button" aria-label="Xem ảnh ${index + 1}"></button>`).join('') : '',
    DANH_MUC: tiles.join(''),
    BAN_CHAY: bestsellers.map((product, index) => renderProductCard({ product, index, photos: photos.productPhotos[product.slug] })).join(''),
    NUT_BEP: burner
      ? `<a class="nut" href="/san-pham/${HOME_BURNER_SLUG}/">Bộ bếp đầy đủ, từ ${formatVnd(priceOf(burner))}</a>`
      : '<a class="nut" href="/danh-muc/combo/">Xem bộ xông nhà</a>',
    BLOG: posts.join(''),
    FREESHIP: formatVnd(settings.shipping.smallOrderThreshold),
    HOA_TOC: formatVnd(settings.shipping.expressFee),
  };
  const main = fs.readFileSync(paths.homeTemplate, 'utf8').trim().replace(/\{\{([A-Z_]+)\}\}/g, (match, key) => {
    if (!(key in values)) throw new Error(`Unknown home template field: ${match}`);
    return values[key];
  });
  const content = `<!-- HOME_STATIC_START -->
  ${renderSiteHeader()}
  <div id="root"></div>
  ${main}
  ${renderSiteFooter()}
  ${renderToastAndRuntime()}
  <!-- HOME_STATIC_END -->`;
  const html = fs.readFileSync(paths.index, 'utf8');
  const marker = /<!-- HOME_STATIC_START -->[\s\S]*?<!-- HOME_STATIC_END -->/;
  if (!marker.test(html)) throw new Error('Homepage markers missing; refusing to overwrite unexpected markup.');
  fs.writeFileSync(paths.index, html.replace(marker, () => content));
};

const updateIndexHead = (html) => {
  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(homeTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeHtml(homeDescription)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeHtml(homeTitle)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeHtml(homeDescription)}" />`);

  if (!html.includes('rel="canonical"')) {
    html = html.replace('</title>', `</title>\n  <link rel="canonical" href="${siteUrl}/" />`);
  }
  if (!html.includes('property="og:title"')) {
    const og = `  <meta property="og:type" content="website" />
  <meta property="og:title" content="Phương Lâm - Nến thơm & Thảo mộc tự nhiên" />
  <meta property="og:description" content="Cửa hàng nến thơm, nến tealight và thảo mộc xông tự nhiên. Giao hàng toàn quốc, kiểm tra trước khi nhận." />
  <meta property="og:url" content="${siteUrl}/" />
`;
    html = html.replace('</head>', `${og}</head>`);
  }
  const organizationMarkup = `<script type="application/ld+json">${jsonForHtml(organizationSchema())}</script>`;
  const organizationScript = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;
  if (organizationScript.test(html)) {
    html = html.replace(organizationScript, organizationMarkup);
  } else {
    html = html.replace('</head>', `  ${organizationMarkup}\n</head>`);
  }
  return html;
};

const compileAppJs = () => {
  if (!fs.existsSync(paths.babelStandalone)) {
    throw new Error(`Missing local Babel compiler: ${path.relative(root, paths.babelStandalone)}`);
  }
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(paths.babelStandalone, 'utf8'), sandbox);
  const appJsx = fs.readFileSync(path.join(paths.jsDir, 'app.jsx'), 'utf8');
  const result = sandbox.Babel.transform(appJsx, {
    presets: ['react'],
    comments: false,
    compact: true,
    minified: true,
    sourceType: 'script',
  });
  fs.writeFileSync(path.join(paths.jsDir, 'app.min.js'), `${result.code}\n`);
};

const externalizeIndex = () => {
  let html = fs.readFileSync(paths.index, 'utf8');
  const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
  if (styleMatch) {
    ensureDir(paths.cssDir);
    fs.writeFileSync(path.join(paths.cssDir, 'site.css'), styleMatch[1].trim() + '\n');
    html = html.replace(styleMatch[0], '<link rel="stylesheet" href="/assets/css/site.css" />');
  }

  const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
  const dataScript = scripts.find((match) => match[1].trim() === '' && match[2].includes('const CATEGORIES'));
  const appScript = scripts.find((match) => match[1].includes('text/babel') && match[2].includes('const App'));
  ensureDir(paths.jsDir);

  let dataSource = '';
  if (dataScript) {
    dataSource = dataScript[2];
    fs.writeFileSync(path.join(paths.jsDir, 'site-data.js'), dataSource.trim() + '\n');
    html = html.replace(dataScript[0], '<script src="/assets/js/site-data.js"></script>');
  } else {
    dataSource = fs.readFileSync(path.join(paths.jsDir, 'site-data.js'), 'utf8');
  }

  const initialData = extractInitialData(dataSource);

  const appExtractor = makeDataUrlExtractor({
    dir: paths.generatedMediaDir,
    publicDir: '/assets/media/generated',
    prefix: 'embedded',
  });

  if (appScript) {
    const appJsx = replaceDataUrlsInText(appScript[2], appExtractor);
    fs.writeFileSync(path.join(paths.jsDir, 'app.jsx'), appJsx.trim() + '\n');
    html = html.replace(appScript[0], '<script src="/assets/js/app.min.js"></script>');
  } else {
    const appPath = path.join(paths.jsDir, 'app.jsx');
    const appJsx = replaceDataUrlsInText(fs.readFileSync(appPath, 'utf8'), appExtractor);
    fs.writeFileSync(appPath, appJsx.trim() + '\n');
  }

  html = html
    .replace(/\n?\s*<script\s+src="https:\/\/unpkg\.com\/@babel\/standalone@[^"]+"><\/script>/, '')
    .replace(/\n?\s*<script\s+type="text\/babel"\s+src="\/assets\/js\/app\.jsx"><\/script>/, '\n<script src="/assets/js/app.min.js"></script>');

  html = updateIndexHead(html);
  fs.writeFileSync(paths.index, html);
  return initialData;
};

const replaceSiteDataProducts = (products) => {
  const siteDataPath = path.join(paths.jsDir, 'site-data.js');
  if (!fs.existsSync(siteDataPath)) return;

  let source = fs.readFileSync(siteDataPath, 'utf8');
  const startMarker = 'const PRODUCTS = [';
  const startIdx = source.indexOf(startMarker);
  if (startIdx === -1) return;

  // Find matching ]; by counting bracket depth
  let depth = 0;
  let endIdx = -1;
  for (let i = startIdx + startMarker.length - 1; i < source.length; i++) {
    if (source[i] === '[') depth++;
    else if (source[i] === ']') {
      depth--;
      if (depth === 0) {
        endIdx = i + 1;
        if (source[endIdx] === ';') endIdx++;
        break;
      }
    }
  }
  if (endIdx === -1) return;

  // Keep storefront data lean; full descriptions stay in static product pages
  // and are loaded through /api/products.php inside the local admin editor.
  const appProducts = products.map(({ description: _description, usage: _usage, content: _content, ...rest }) => rest);
  const newBlock = `const PRODUCTS = ${JSON.stringify(appProducts, null, 2)};`;
  source = source.slice(0, startIdx) + newBlock + source.slice(endIdx);
  fs.writeFileSync(siteDataPath, source);
};

const updateProductsJson = () => {
  const extractor = makeDataUrlExtractor({
    dir: paths.generatedProductDir,
    publicDir: '/assets/products/generated',
    prefix: 'product',
  });
  const original = JSON.parse(fs.readFileSync(paths.products, 'utf8'));
  const products = makeUniqueSlugs(replaceDataUrlsInObject(original, extractor).map((product) => ({
    ...product,
    categoryId: normalizeCategoryId(product.categoryId),
  })));
  fs.writeFileSync(paths.products, JSON.stringify(products, null, 2) + '\n');
  return products;
};

const bustIndexCache = () => {
  const indexPath = paths.index;
  let html = fs.readFileSync(indexPath, 'utf8');
  // Runs after site-data.js, app.min.js and site.css are final for this build.
  html = html.replace(/("\/assets\/)(css|js)\/([\w.-]+)(?:\?v=[^"]*)?"/g, (match, prefix, dir, file) =>
    `${prefix}${dir}/${file}?v=${contentVersion(path.join(root, 'assets', dir, file))}"`);
  fs.writeFileSync(indexPath, html);
};

const optimizeIndexRuntime = (settings = {}) => {
  const indexPath = paths.index;
  let html = fs.readFileSync(indexPath, 'utf8');

  const runtimeTags = `  <script defer src="/assets/vendor/react.production.min.js"></script>
  <script defer src="/assets/vendor/react-dom.production.min.js"></script>`;
  html = html
    .replace(/\n?\s*<script\s+[^>]*src="https:\/\/unpkg\.com\/react@[^"]+"[^>]*><\/script>/g, '')
    .replace(/\n?\s*<script\s+[^>]*src="https:\/\/unpkg\.com\/react-dom@[^"]+"[^>]*><\/script>/g, '')
    .replace(/\n?\s*<script\s+[^>]*src="\/assets\/vendor\/react\.production\.min\.js[^"]*"[^>]*><\/script>/g, '')
    .replace(/\n?\s*<script\s+[^>]*src="\/assets\/vendor\/react-dom\.production\.min\.js[^"]*"[^>]*><\/script>/g, '')
    .replace(/\n?\s*<link\s+rel="preconnect"\s+href="https:\/\/cf\.shopee\.vn"[^>]*>/g, '')
    .replace(/\n?\s*<link\s+rel="icon"\s+href="\/favicon\.ico"[^>]*>/g, '')
    .replace(/\n?\s*<link\s+rel="apple-touch-icon"\s+href="\/apple-touch-icon\.png"[^>]*>/g, '')
    .replace(/\n?\s*<meta\s+name="theme-color"\s+content="#318223"\s*\/?>/g, '')
    .replace(/\n?\s*<meta\s+property="og:image"\s+content="https:\/\/phuonglam\.com\/assets\/media\/generated\/embedded-002\.jpg"\s*\/?>/g, '');
  html = html.replace('</head>', `${runtimeTags}\n</head>`);

  html = html
    .replace(/<script\s+src="\/assets\/js\/site-data\.js([^"]*)"[^>]*><\/script>/g, '<script defer src="/assets/js/site-data.js$1"></script>')
    .replace(/<script\s+src="\/assets\/js\/app\.min\.js([^"]*)"[^>]*><\/script>/g, '<script defer src="/assets/js/app.min.js$1"></script>');

  const preloadLinks = [
    '<link rel="icon" href="/favicon.ico" sizes="any" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    '<meta name="theme-color" content="#318223" />',
    '<meta property="og:image" content="https://phuonglam.com/assets/media/generated/embedded-002.jpg" />',
  ];
  // Preload only the first header slide, which is the LCP image; earlier builds hard-coded
  // images that later stopped appearing above the fold.
  const heroImage = settings.headerImages?.[0] || '/assets/media/generated/embedded-002.jpg';
  html = html.replace(/\n?[ \t]*<link rel="preload" as="image"[^>]*>/g, '');
  const heroSrcset = responsiveImageAttrs(heroImage, HOME_POSTER_SIZES).replace('srcset=', 'imagesrcset=').replace('sizes=', 'imagesizes=');
  html = html.replace('</head>', `  <link rel="preload" as="image" href="${escapeHtml(heroImage)}"${heroSrcset} fetchpriority="high" />\n</head>`);
  for (const link of preloadLinks) {
    const marker = link.match(/(?:href|property|name)="([^"]+)"/)?.[1];
    if (marker && !html.includes(marker)) {
      html = html.replace('</head>', `  ${link}\n</head>`);
    }
  }

  fs.writeFileSync(indexPath, html);
};

// Receipts print only the variant name (owner's choice, full names are too long for A5). These products
// have variants like "Đỏ" or "50 Viên" that say nothing alone, so a short word goes in front.
const RECEIPT_PREFIXES = {
  shopee_57722987446: 'Socola',
  1: 'Nến Mai',
  p_1777468148980_4ztop: 'Nến Mai',
  p_1777435996053_fbofd: 'Nến Trơn',
  shopee_29011454025: 'Nến Lài',
  shopee_57058955812: 'Nến 8h mica',
  shopee_28251842874: 'Nến 8h nhôm',
  p_vi10_8h_vo_nhom: 'Nến 8h nhôm',
  shopee_54450013830: 'Nến trụ',
  shopee_6203380691: 'Nến ly nơ lớn',
  shopee_40170692234: 'Nụ trầm',
  shopee_22080262041: 'Đèn',
  shopee_24604156053: 'Tinh dầu',
  shopee_48864137960: 'Gỗ Palo',
  shopee_50267690045: 'Xá xị',
  shopee_46517698279: 'Ngọc am',
  p_tui_luoi_ca_phe: 'Túi lưới cà phê',
  p_tui_luoi_xa_xi: 'Túi lưới xá xị',
};
const receiptName = (product, variant) => {
  const clean = (value) => String(value || '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();
  const name = clean(variant?.name);
  if (!name) return clean(product.name);
  const prefix = RECEIPT_PREFIXES[product.id];
  return !prefix || name.toLocaleLowerCase('vi').includes(prefix.toLocaleLowerCase('vi')) ? name : `${prefix} ${name}`;
};

// Public price list the order Worker reads to recompute every order
// (workers/order-webhook/worker.js); the retail receipt tool shows it in its "Giá website" tab. Generated on each build, not committed.
const writeOrderPricing = (products, shipping) => {
  const catalog = {};
  for (const product of products) {
    const variants = {};
    (Array.isArray(product.variants) ? product.variants : []).forEach((variant, index) => {
      variants[variant.id || `variant_${index}`] = {
        name: variant.name || '',
        receiptName: receiptName(product, variant),
        price: Number(variant.price) || 0,
        weight: Number(variant.weight) || Number(product.weight) || 0,
      };
    });
    catalog[product.id] = {
      name: product.name || '',
      receiptName: receiptName(product),
      price: Number(product.price) || 0,
      weight: Number(product.weight) || 0,
      hidden: isHiddenProduct(product),
      variants,
    };
  }
  fs.writeFileSync(path.join(paths.jsDir, 'order-pricing.json'), `${JSON.stringify({ shipping, vouchers: readVouchers(), products: catalog })}\n`);
};

const main = () => {
  ensureDir(paths.cssDir);
  ensureDir(paths.jsDir);
  const initialData = externalizeIndex();
  const products = updateProductsJson();
  verifyResponsiveProductImages(products);
  replaceSiteDataProducts(products);
  const settings = ensureSettingsJson(initialData.categories);
  if (settings.categories) {
    replaceSiteDataCategories(settings.categories);
    initialData.categories = settings.categories;
  }
  bakeSettingsIntoApp(settings);
  writeOrderPricing(products, settings.shipping);
  writeHomeContent({ products, categories: initialData.categories, blogPosts: initialData.blogPosts, settings });
  compileAppJs();
  optimizeIndexRuntime(settings);
  bustIndexCache();
  writeSeoPages({ products, categories: initialData.categories, blogPosts: initialData.blogPosts });
  writeRedirectPages();
  writeSitemapAndRobots({ products, categories: initialData.categories, blogPosts: initialData.blogPosts });
  console.log(`Optimized index, extracted assets, and generated ${products.length} product pages.`);
};

const buildProductPagesOnly = () => {
  const products = JSON.parse(fs.readFileSync(paths.products, 'utf8'));
  writeStaticCss();
  replaceSiteDataProducts(products);
  writeOrderPricing(products, ensureSettingsJson().shipping);
  compileAppJs();
  const siteDataPath = path.join(paths.jsDir, 'site-data.js');
  const initialData = fs.existsSync(siteDataPath)
    ? extractInitialData(fs.readFileSync(siteDataPath, 'utf8'))
    : { categories: [], blogPosts: [] };
  const { categories, blogPosts } = initialData;
  const categoryNameById = new Map(categories.map((category) => [category.id, category.name]));
  for (const [id, name] of Object.entries(categoryFallback)) {
    if (!categoryNameById.has(id)) categoryNameById.set(id, name);
  }
  const visibleProducts = products.filter((product) => !isHiddenProduct(product));
  for (const product of products) {
    const dir = path.join(paths.productPagesDir, product.slug);
    ensureDir(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), renderProductPage({
      product,
      categoryName: categoryNameById.get(product.categoryId) || product.categoryId,
      relatedProducts: visibleProducts.filter((item) => item.categoryId === product.categoryId),
      guidePosts: pickGuidePosts({ blogPosts, categoryId: product.categoryId, text: product.name }),
    }));
  }
  console.log(`Generated ${products.length} product detail pages (${products.length - visibleProducts.length} hidden, noindex).`);
};

if (require.main === module) {
  if (process.argv.includes('--product-pages-only')) buildProductPagesOnly();
  else main();
}

module.exports = { readVouchers, renderSiteHeader, renderSiteFooter, renderThemeLinks, renderStaticRuntimeScript, normalizeSettings, normalizeCategories, writeOrderPricing, receiptName, contentVersion, isHiddenProduct, productSitemapUrls, renderProductPage, renderCategoryPage, INFO_PAGES, infoPageUrls, renderInfoPage, sortBlogPostsNewestFirst };
