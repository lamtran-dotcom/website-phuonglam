// Cloudflare Worker "phuonglam-admin": online product admin for phuonglam.com.
// The UI in ./public is served as static assets; this file is the /api/* backend.
// Design and setup: docs/ADMIN-V2.md and docs/SETUP.md.
//
// Every /api call except /api/login needs the owner's session cookie. Publishing
// writes data/products.json and new images to the repository in one commit; GitHub
// Actions then builds and deploys the site as for any other push.
//
// Env: GITHUB_TOKEN (secret, fine-grained, this repo only: contents read/write,
// actions read), ADMIN_PASSWORD (secret, ≥4 chars), optional LOGIN_LIMITER /
// LOGIN_GLOBAL_LIMITER (rate-limit bindings), GITHUB_REPO, GITHUB_BRANCH, SITE_URL.

const GITHUB_API = 'https://api.github.com';
const PRODUCTS_PATH = 'data/products.json';
const SITE_DATA_PATH = 'assets/js/site-data.js';
const SETTINGS_PATH = 'data/settings.json';
const DEPLOY_WORKFLOW = 'deploy-pages.yml';
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;
const MAX_IMAGES_PER_PUBLISH = 60;
const PARALLEL_UPLOADS = 5; // under the Workers limit of 6 open connections
const IMAGE_PATH = /^assets\/products\/(?:uploads\/[a-z0-9][a-z0-9-]{0,150}\.webp|responsive\/[a-z0-9][a-z0-9-]{0,150}-(?:480|720)\.webp)$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

const settings = (env) => ({
  repo: env.GITHUB_REPO || 'lamtran-dotcom/website-phuonglam',
  branch: env.GITHUB_BRANCH || 'main',
  siteUrl: (env.SITE_URL || 'https://phuonglam.com').replace(/\/$/, ''),
});

// ---------- base64 helpers (UTF-8 safe) ----------

const bytesToBase64 = (bytes) => {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
};
const base64ToBytes = (base64) => Uint8Array.from(atob(String(base64).replace(/\s/g, '')), (c) => c.charCodeAt(0));

// ---------- password login ----------
// One owner password (secret ADMIN_PASSWORD). A successful login sets an HttpOnly,
// SameSite=Strict cookie "<expiry>.<hmac>" signed with a key derived from the password,
// so changing the password signs every device out.

const SESSION_COOKIE = 'pl_admin';
const SESSION_DAYS = 30;
const MIN_PASSWORD_LENGTH = 4; // owner chose a short PIN; LOGIN_GLOBAL_LIMITER slows guessing
const encoder = new TextEncoder();

const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sha256 = async (text) => new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(text)));

const sessionKey = async (password) => crypto.subtle.importKey(
  'raw', await sha256(`pl-admin-session:${password}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'],
);

const configuredPassword = (env) => {
  const password = String(env.ADMIN_PASSWORD || '');
  if (password.length < MIN_PASSWORD_LENGTH) throw new HttpError(500, `Worker chưa có ADMIN_PASSWORD (tối thiểu ${MIN_PASSWORD_LENGTH} ký tự)`);
  return password;
};

// Compares SHA-256 digests in constant time so the check does not leak how much matched.
const samePassword = async (given, expected) => {
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a[i] ^ b[i];
  return diff === 0;
};

export const createSession = async (env, now = Date.now()) => {
  const expires = Math.floor(now / 1000) + SESSION_DAYS * 86400;
  const signature = await crypto.subtle.sign('HMAC', await sessionKey(configuredPassword(env)), encoder.encode(String(expires)));
  return `${expires}.${toHex(signature)}`;
};

const readCookie = (request, name) => {
  const header = request.headers.get('Cookie') || '';
  const match = header.split(/;\s*/).find((part) => part.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : '';
};

export const verifySession = async (request, env) => {
  const password = configuredPassword(env);
  const [expires, signature] = readCookie(request, SESSION_COOKIE).split('.');
  if (!/^\d+$/.test(expires || '') || !/^[0-9a-f]{64}$/.test(signature || '')) throw new HttpError(401, 'Chưa đăng nhập');
  if (Number(expires) < Math.floor(Date.now() / 1000)) throw new HttpError(401, 'Phiên đăng nhập đã hết hạn');
  const bytes = Uint8Array.from(signature.match(/../g), (pair) => parseInt(pair, 16));
  const valid = await crypto.subtle.verify('HMAC', await sessionKey(password), bytes, encoder.encode(expires));
  if (!valid) throw new HttpError(401, 'Phiên đăng nhập không hợp lệ');
  return 'owner';
};

const sessionCookie = (value, maxAge) => `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

const login = async (request, env) => {
  const password = configuredPassword(env);
  // Per-IP limit, plus one shared limit for everyone so a short PIN cannot be guessed
  // quickly from many IPs. A signed-in session is not affected by either.
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const checks = [[env.LOGIN_LIMITER, `login:${ip}`], [env.LOGIN_GLOBAL_LIMITER, 'login:all']];
  for (const [limiter, key] of checks) {
    if (limiter && !(await limiter.limit({ key })).success) throw new HttpError(429, 'Thử quá nhiều lần. Đợi 1 phút rồi thử lại.');
  }
  let body;
  try {
    body = await request.json();
  } catch {
    throw new HttpError(400, 'JSON không hợp lệ');
  }
  if (!(await samePassword(String(body?.password || ''), password))) throw new HttpError(401, 'Sai mật khẩu');
  const res = json({ ok: true });
  res.headers.append('Set-Cookie', sessionCookie(await createSession(env), SESSION_DAYS * 86400));
  return res;
};

// ---------- GitHub ----------

// A hung GitHub call would leave the admin on "Đang xuất bản…" forever.
const GITHUB_TIMEOUT_MS = 20000;

const github = (env, fetchImpl) => async (method, path, body) => {
  let res;
  try {
    res = await fetchImpl(`${GITHUB_API}${path}`, {
    method,
    signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'phuonglam-admin',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  } catch (error) {
    if (error?.name !== 'TimeoutError' && error?.name !== 'AbortError') throw error;
    throw new HttpError(504, `GitHub không phản hồi (${method} ${path.split('?')[0]}). Bấm Xuất bản lại sau ít phút.`);
  }
  if (!res.ok) {
    // Never pass GitHub's 401/403 through: the UI would read them as "not signed in".
    const message = res.status === 401
      ? 'Token GitHub sai hoặc đã hết hạn. Tạo token mới rồi chạy: npx wrangler secret put GITHUB_TOKEN'
      : res.status === 403 || res.status === 404
        ? `Token GitHub thiếu quyền (${method} ${path.split('?')[0]} → ${res.status})`
        : `GitHub ${method} ${path.split('?')[0]} lỗi ${res.status}`;
    const error = new HttpError(res.status === 409 || res.status === 422 ? res.status : 502, message);
    error.githubStatus = res.status;
    throw error;
  }
  return res.status === 204 ? null : res.json();
};

const headSha = async (gh, { repo, branch }) => (await gh('GET', `/repos/${repo}/git/ref/heads/${branch}`)).object.sha;

// Returns { sha, text } for a file at a commit. The contents API omits the body above 1 MB,
// so fall back to the blob API.
const readFile = async (gh, repo, path, ref) => {
  const file = await gh('GET', `/repos/${repo}/contents/${path}?ref=${ref}`);
  const base64 = file.content || (await gh('GET', `/repos/${repo}/git/blobs/${file.sha}`)).content;
  return { sha: file.sha, text: new TextDecoder().decode(base64ToBytes(base64)) };
};

const fileSha = async (gh, repo, path, ref) => (await gh('GET', `/repos/${repo}/contents/${path}?ref=${ref}`)).sha;

// CATEGORIES in site-data.js is the category list the storefront uses.
export const parseCategories = (siteDataJs) => {
  const block = String(siteDataJs).match(/const CATEGORIES = \[([\s\S]*?)\];/);
  if (!block) return [];
  return [...block[1].matchAll(/\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)'/g)].map(([, id, name]) => ({ id, name }));
};

// ---------- validation ----------

const isPrice = (value) => Number.isInteger(value) && value >= 0 && value <= 100_000_000;

export const validateProducts = (products) => {
  if (!Array.isArray(products) || !products.length || products.length > 1000) return ['Danh sách sản phẩm không hợp lệ'];
  const errors = [];
  const ids = new Set();
  const slugs = new Set();
  products.forEach((product, index) => {
    const label = product?.name ? `"${product.name}"` : `#${index + 1}`;
    if (!product || typeof product !== 'object' || Array.isArray(product)) {
      errors.push(`Sản phẩm #${index + 1} không hợp lệ`);
      return;
    }
    // Older products use numeric ids; the storefront compares them as strings.
    const id = typeof product.id === 'number' || typeof product.id === 'string' ? String(product.id).trim() : '';
    if (!id) errors.push(`${label}: thiếu id`);
    else if (ids.has(id)) errors.push(`${label}: trùng id ${id}`);
    ids.add(id);
    if (!String(product.name || '').trim()) errors.push(`Sản phẩm #${index + 1}: thiếu tên`);
    if (!SLUG.test(product.slug || '')) errors.push(`${label}: đường dẫn (slug) chỉ dùng a-z, 0-9 và dấu gạch`);
    else if (slugs.has(product.slug)) errors.push(`${label}: trùng đường dẫn ${product.slug}`);
    slugs.add(product.slug);
    if (!String(product.categoryId || '').trim()) errors.push(`${label}: chưa chọn danh mục`);
    if (!isPrice(product.price)) errors.push(`${label}: giá bán phải là số nguyên ≥ 0`);
    if (product.originalPrice != null && !isPrice(product.originalPrice)) errors.push(`${label}: giá gạch phải là số nguyên ≥ 0`);
    if (!Array.isArray(product.images)) errors.push(`${label}: danh sách ảnh không hợp lệ`);
    if (!Array.isArray(product.variants)) errors.push(`${label}: danh sách phân loại không hợp lệ`);
    else product.variants.forEach((variant, vIndex) => {
      if (!variant || !isPrice(variant.price)) errors.push(`${label}: phân loại #${vIndex + 1} có giá không hợp lệ`);
    });
  });
  return errors;
};

const isWebp = (bytes) => bytes.length > 12
  && String.fromCharCode(...bytes.subarray(0, 4)) === 'RIFF'
  && String.fromCharCode(...bytes.subarray(8, 12)) === 'WEBP';

export const validateImages = (images) => {
  if (images == null) return { errors: [], files: [] };
  if (!Array.isArray(images) || images.length > MAX_IMAGES_PER_PUBLISH) return { errors: ['Quá nhiều ảnh trong một lần xuất bản'], files: [] };
  const errors = [];
  const files = [];
  const seen = new Set();
  for (const image of images) {
    const path = String(image?.path || '');
    if (!IMAGE_PATH.test(path) || seen.has(path)) {
      errors.push(`Đường dẫn ảnh không hợp lệ: ${path || '(trống)'}`);
      continue;
    }
    seen.add(path);
    let bytes;
    try {
      bytes = base64ToBytes(image.data || '');
    } catch {
      errors.push(`Ảnh hỏng: ${path}`);
      continue;
    }
    if (!isWebp(bytes)) errors.push(`Ảnh không phải WebP: ${path}`);
    else if (bytes.length > MAX_IMAGE_BYTES) errors.push(`Ảnh quá lớn: ${path}`);
    else files.push({ path, base64: bytesToBase64(bytes) });
  }
  return { errors, files };
};

// ---------- handlers ----------

const getCatalog = async (gh, cfg) => {
  const sha = await headSha(gh, cfg);
  const [products, settingsFile, siteData] = await Promise.all([
    readFile(gh, cfg.repo, PRODUCTS_PATH, sha),
    readFile(gh, cfg.repo, SETTINGS_PATH, sha),
    readFile(gh, cfg.repo, SITE_DATA_PATH, sha).catch(() => ({ text: '' })),
  ]);
  const settings = JSON.parse(settingsFile.text);
  // Older settings.json files have no category list; the storefront's one is the fallback.
  if (!Array.isArray(settings.categories) || !settings.categories.length) {
    settings.categories = parseCategories(siteData.text).map((c) => ({ ...c, icon: c.icon || '' }));
  }
  return {
    ok: true,
    baseSha: sha,
    productsSha: products.sha,
    products: JSON.parse(products.text),
    settingsSha: settingsFile.sha,
    settings,
    categories: settings.categories,
    siteUrl: cfg.siteUrl,
  };
};

const ASSET_PATH = /^\/assets\/[A-Za-z0-9._/-]+\.(?:webp|jpe?g|png)$/;

export const validateSettings = (settings) => {
  if (!settings || typeof settings !== 'object' || Array.isArray(settings)) return ['Cài đặt trang chủ không hợp lệ'];
  const errors = [];
  const { featuredIds, headerImages, categoryImages, categories, shipping } = settings;
  if (!Array.isArray(featuredIds) || featuredIds.length > 50 || featuredIds.some((id) => typeof id !== 'string' || !id)) errors.push('Danh sách sản phẩm bán chạy không hợp lệ');
  if (!Array.isArray(headerImages) || headerImages.length > 20 || headerImages.some((src) => !ASSET_PATH.test(String(src)))) errors.push('Ảnh header không hợp lệ');
  if (!categoryImages || typeof categoryImages !== 'object' || Array.isArray(categoryImages)
    || Object.values(categoryImages).some((src) => !ASSET_PATH.test(String(src)))) errors.push('Ảnh danh mục không hợp lệ');
  if (!shipping || typeof shipping !== 'object') errors.push('Thiếu cài đặt phí ship');
  if (!Array.isArray(categories) || !categories.length || categories.length > 50) errors.push('Cần ít nhất một danh mục');
  else {
    const ids = new Set();
    categories.forEach((c, i) => {
      if (!SLUG.test(c?.id || '')) errors.push(`Danh mục #${i + 1}: mã đường dẫn chỉ dùng a-z, 0-9 và dấu gạch`);
      else if (ids.has(c.id)) errors.push(`Danh mục trùng mã ${c.id}`);
      ids.add(c?.id);
      if (!String(c?.name || '').trim()) errors.push(`Danh mục #${i + 1}: thiếu tên`);
    });
  }
  return errors;
};

const publish = async (gh, cfg, body, email) => {
  // products and settings are each optional: only what changed is sent, so a publish
  // never overwrites the other file with a stale copy.
  const { baseSha, productsSha, products, settingsSha, settings, images, message } = body || {};
  const isSha = (value) => /^[0-9a-f]{40}$/.test(value || '');
  if (!isSha(baseSha) || (products !== undefined && !isSha(productsSha)) || (settings !== undefined && !isSha(settingsSha))) {
    throw new HttpError(400, 'Thiếu phiên bản gốc, tải lại trang');
  }
  if (products === undefined && settings === undefined) throw new HttpError(400, 'Không có gì để xuất bản');
  const { errors: imageErrors, files } = validateImages(images);
  const errors = [
    ...(products !== undefined ? validateProducts(products) : []),
    ...(settings !== undefined ? validateSettings(settings) : []),
    ...imageErrors,
  ];
  if (errors.length) return json({ ok: false, error: 'Dữ liệu chưa hợp lệ', details: errors.slice(0, 30) }, 422);

  const head = await headSha(gh, cfg);
  if (head !== baseSha) {
    if (products !== undefined && (await fileSha(gh, cfg.repo, PRODUCTS_PATH, head)) !== productsSha) {
      throw new HttpError(409, 'Sản phẩm vừa được sửa ở nơi khác. Tải lại dữ liệu mới rồi làm lại thay đổi.');
    }
    if (settings !== undefined && (await fileSha(gh, cfg.repo, SETTINGS_PATH, head)) !== settingsSha) {
      throw new HttpError(409, 'Trang chủ/danh mục vừa được sửa ở nơi khác. Tải lại dữ liệu mới rồi làm lại thay đổi.');
    }
  }

  const tree = [];
  const result = {};
  if (products !== undefined) {
    const blob = await gh('POST', `/repos/${cfg.repo}/git/blobs`, { content: `${JSON.stringify(products, null, 2)}\n`, encoding: 'utf-8' });
    tree.push({ path: PRODUCTS_PATH, mode: '100644', type: 'blob', sha: blob.sha });
    result.productsSha = blob.sha;
  }
  if (settings !== undefined) {
    const blob = await gh('POST', `/repos/${cfg.repo}/git/blobs`, { content: `${JSON.stringify(settings, null, 2)}\n`, encoding: 'utf-8' });
    tree.push({ path: SETTINGS_PATH, mode: '100644', type: 'blob', sha: blob.sha });
    result.settingsSha = blob.sha;
  }
  // In batches: one upload at a time overran the admin's wait when a publish had many images.
  for (let i = 0; i < files.length; i += PARALLEL_UPLOADS) {
    tree.push(...await Promise.all(files.slice(i, i + PARALLEL_UPLOADS).map(async (file) => {
      const blob = await gh('POST', `/repos/${cfg.repo}/git/blobs`, { content: file.base64, encoding: 'base64' });
      return { path: file.path, mode: '100644', type: 'blob', sha: blob.sha };
    })));
  }

  const headCommit = await gh('GET', `/repos/${cfg.repo}/git/commits/${head}`);
  const newTree = await gh('POST', `/repos/${cfg.repo}/git/trees`, { base_tree: headCommit.tree.sha, tree });
  if (newTree.sha === headCommit.tree.sha) return json({ ok: true, unchanged: true, commitSha: head, ...result });

  const summary = String(message || '').replace(/\s+/g, ' ').trim().slice(0, 200) || 'Cập nhật sản phẩm';
  const commit = await gh('POST', `/repos/${cfg.repo}/git/commits`, {
    message: `Admin: ${summary}\n\nPublished from the online product admin (${email}).`,
    tree: newTree.sha,
    parents: [head],
  });
  try {
    await gh('PATCH', `/repos/${cfg.repo}/git/refs/heads/${cfg.branch}`, { sha: commit.sha, force: false });
  } catch (error) {
    if (error.githubStatus === 422) throw new HttpError(409, 'Có thay đổi khác vừa được đẩy lên. Bấm Xuất bản lại.');
    throw error;
  }
  return json({ ok: true, commitSha: commit.sha, ...result, commitUrl: `https://github.com/${cfg.repo}/commit/${commit.sha}` });
};

const getStatus = async (gh, cfg, sha, fetchImpl) => {
  if (!/^[0-9a-f]{40}$/.test(sha || '')) throw new HttpError(400, 'Thiếu mã commit');
  const runs = await gh('GET', `/repos/${cfg.repo}/actions/workflows/${DEPLOY_WORKFLOW}/runs?head_sha=${sha}&per_page=1`);
  const run = runs.workflow_runs?.[0];
  let liveSha = '';
  try {
    const res = await fetchImpl(`${cfg.siteUrl}/build-info.json?t=${Date.now()}`, { cf: { cacheTtl: 0 } });
    if (res.ok) liveSha = (await res.json()).commit || '';
  } catch {
    // The live check is a bonus; the workflow run is the main signal.
  }
  return {
    ok: true,
    state: !run ? 'queued' : run.status !== 'completed' ? 'building' : run.conclusion === 'success' ? 'live' : 'failed',
    runUrl: run?.html_url || '',
    liveSha,
  };
};

export const handle = async (request, env, fetchImpl = globalThis.fetch.bind(globalThis)) => {
  const url = new URL(request.url);
  if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

  try {
    if (request.method === 'POST') {
      const origin = request.headers.get('Origin');
      if (origin && origin !== url.origin) throw new HttpError(403, 'Sai nguồn yêu cầu');
      if (!String(request.headers.get('Content-Type') || '').startsWith('application/json')) throw new HttpError(415, 'Cần JSON');
    }
    if (url.pathname === '/api/login' && request.method === 'POST') return await login(request, env);
    if (url.pathname === '/api/logout' && request.method === 'POST') {
      const res = json({ ok: true });
      res.headers.append('Set-Cookie', sessionCookie('', 0));
      return res;
    }
    const email = await verifySession(request, env);
    if (!env.GITHUB_TOKEN) throw new HttpError(500, 'Worker thiếu GITHUB_TOKEN');
    const cfg = settings(env);
    const gh = github(env, fetchImpl);

    if (url.pathname === '/api/me' && request.method === 'GET') return json({ ok: true, email });
    if (url.pathname === '/api/catalog' && request.method === 'GET') return json(await getCatalog(gh, cfg));
    if (url.pathname === '/api/publish' && request.method === 'POST') {
      let body;
      try {
        body = request.headers.get('X-Body-Encoding') === 'gzip'
          ? await new Response(request.body.pipeThrough(new DecompressionStream('gzip'))).json()
          : await request.json();
      } catch {
        throw new HttpError(400, 'JSON không hợp lệ');
      }
      return await publish(gh, cfg, body, email);
    }
    if (url.pathname === '/api/status' && request.method === 'GET') return json(await getStatus(gh, cfg, url.searchParams.get('sha'), fetchImpl));
    throw new HttpError(404, 'Không có API này');
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;
    if (status === 500) console.error(error);
    return json({ ok: false, error: error instanceof HttpError ? error.message : 'Lỗi máy chủ' }, status);
  }
};

export default {
  fetch: (request, env) => handle(request, env),
};
