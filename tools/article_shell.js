// Blog articles are hand-checked HTML files with their own old header and footer. Deploy puts the shared
// site shell on them (see prepare_pages_artifact.js), so the article files in the repository stay as written.
const H1 = /<h1\b[^>]*>[\s\S]*?<\/h1>/;
const BRAND_SUFFIX = /\s*\|\s*Phương Lâm(?=\s*<\/)/;

const withArticleShell = (html, { header, footer, themeLinks, runtime }) => {
  if (!/class="seo-header"/.test(html) || !/class="article-wrap"/.test(html)) return html;
  const bodyStart = html.search(/<body\b/i);
  if (bodyStart < 0) return html;

  let head = html.slice(0, bodyStart).replace(/[ \t]*<link\b[^>]*\/noel\.css[^>]*>\r?\n?/g, '');
  if (!head.includes(themeLinks)) head = head.replace(/<\/head>/i, (tag) => `${themeLinks}\n${tag}`);

  let body = html.slice(bodyStart)
    .replace(/<header class="seo-header"[\s\S]*?<\/header>/, () => header)
    .replace(/<footer class="seo-footer"[\s\S]*?<\/footer>/, () => footer)
    .replace(/<script id="phuonglam-article-static-runtime">[\s\S]*?<\/script>/, (old) => runtime || old)
    .replace(/<span class="article-related-title">[^<]*<\/span>/g, (title) => title.replace(BRAND_SUFFIX, ''))
    .replace(H1, (title) => title.replace(BRAND_SUFFIX, ''));

  // Some articles put the date and intro above the title.
  const h1 = body.match(H1);
  const lead = body.search(/<(?:p|div) class="(?:article-meta|sapo)"/);
  if (h1 && lead >= 0 && lead < h1.index) {
    body = `${body.slice(0, lead)}${h1[0]}\n    ${body.slice(lead, h1.index)}${body.slice(h1.index + h1[0].length)}`;
  }
  if (!body.includes('class="doc-toi"')) {
    body = body.replace(/<\w+\b[^>]*class="article-wrap"/, (tag) => `<div class="doc-toi" aria-hidden="true"></div>\n  ${tag}`);
  }
  return head + body;
};

module.exports = { withArticleShell };
