const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

// worker.js is deployed as-is to Cloudflare, which only accepts the default export there.
// Load a copy as .mjs that also exports the helpers under test.
const loadWorker = async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'order-worker-'));
  const file = path.join(dir, 'worker.mjs');
  const source = fs.readFileSync(path.join(__dirname, '..', 'workers', 'order-webhook', 'worker.js'), 'utf8');
  fs.writeFileSync(file, `${source}\nexport { priceOrder, itemsMessage, shippingFee, buildReceipt, saveReceipt };\n`);
  return import(file);
};

const rules = { hcmFreeWeight: 5000, otherFreeWeight: 3000, firstKgFee: 16000, extraKgFee: 4000, expressFee: 15000, defaultItemWeight: 500 };
const pricing = {
  shipping: rules,
  products: {
    herb: { price: 25000, weight: 0, hidden: false, variants: { v50: { price: 23000, weight: 111 }, v1kg: { price: 330000, weight: 1100 } } },
    plain: { price: 41000, weight: 0, hidden: false, variants: {} },
    gone: { price: 10000, weight: 100, hidden: true, variants: {} },
  },
};

test('the Worker charges current web prices, not what the browser sent', async () => {
  const { priceOrder, itemsMessage } = await loadWorker();
  const order = {
    city: 'Hà Nội', deliveryMethod: 'Giao thường', subtotal: 15000 + 33000, shipping: 0, total: 48000,
    items: [
      { id: 'herb', variantId: 'v50', name: 'Hồi - Túi 50g', qty: 1, price: 15000 },
      { id: 'plain', variantId: '', name: 'Lá dứa', qty: 1, price: 33000 },
    ],
  };
  const checked = priceOrder(order, pricing);
  assert.equal(checked.verified, true);
  assert.deepEqual(checked.items.map(item => item.unitPrice), [23000, 41000]);
  assert.equal(checked.total, 64000);
  const message = itemsMessage('PL1111-0001', checked);
  assert.match(message, /THU COD: 64\.000đ/);
  assert.match(message, /khách thấy 15\.000đ\/cái/);
  assert.match(message, /Khách thấy tổng 48\.000đ, giá web hiện tại là 64\.000đ/);
});

test('shipping is recomputed with the same rule as the checkout', async () => {
  const { priceOrder, shippingFee } = await loadWorker();
  assert.equal(shippingFee({ weight: 3000, city: 'Hà Nội', express: false }, rules), 0);
  assert.equal(shippingFee({ weight: 3001, city: 'Hà Nội', express: false }, rules), 16000);
  assert.equal(shippingFee({ weight: 5500, city: 'Hà Nội', express: false }, rules), 16000 + 2 * 4000);
  assert.equal(shippingFee({ weight: 5000, city: 'Hồ Chí Minh', express: true }, rules), 15000);
  const order = { city: 'Đà Nẵng', deliveryMethod: 'Giao thường', subtotal: 990000, shipping: 0, total: 990000,
    items: [{ id: 'herb', variantId: 'v1kg', name: 'Hồi 1kg', qty: 3, price: 330000 }] };
  const checked = priceOrder(order, pricing);
  assert.equal(checked.shipping, 16000);
  assert.equal(checked.total, 1006000);
});

test('unknown or hidden items are flagged; a missing price list keeps the order and warns', async () => {
  const { priceOrder, itemsMessage } = await loadWorker();
  const order = { city: 'Huế', deliveryMethod: 'Giao thường', subtotal: 20000, shipping: 0, total: 20000,
    items: [{ id: 'nope', variantId: '', name: 'X', qty: 1, price: 10000 }, { id: 'gone', variantId: '', name: 'Y', qty: 1, price: 10000 }] };
  const message = itemsMessage('PL1111-0002', priceOrder(order, pricing));
  assert.match(message, /sản phẩm không còn trên web/);
  assert.match(message, /sản phẩm đang ẩn/);
  const offline = itemsMessage('PL1111-0003', priceOrder(order, null));
  assert.match(offline, /THU COD: 20\.000đ/);
  assert.match(offline, /Không đọc được bảng giá web/);
});

test('the build writes the price list the Worker reads', () => {
  const { writeOrderPricing } = require('./build_static_site');
  const target = path.join(__dirname, '..', 'assets', 'js', 'order-pricing.json');
  const before = fs.existsSync(target) ? fs.readFileSync(target) : null;
  try {
    writeOrderPricing([{ id: 'a', name: 'Nến', price: 1000, weight: 0, variants: [{ id: 'v', name: 'Đỏ', price: 900, weight: 0 }, { price: 800, weight: 50 }] }], rules);
    const data = JSON.parse(fs.readFileSync(target, 'utf8'));
    assert.deepEqual(data.shipping, rules);
    assert.equal(data.products.a.name, 'Nến');
    assert.deepEqual(data.products.a.variants, { v: { name: 'Đỏ', receiptName: 'Đỏ', price: 900, weight: 0 }, variant_1: { name: '', receiptName: 'Nến', price: 800, weight: 50 } });
  } finally {
    if (before) fs.writeFileSync(target, before); else fs.rmSync(target, { force: true });
  }
});

test('orders under the freeship threshold pay the flat small-order fee', async () => {
  const { priceOrder, shippingFee } = await loadWorker();
  const small = { ...rules, smallOrderThreshold: 150000, smallOrderFee: 20000 };
  assert.equal(shippingFee({ weight: 500, city: 'Hà Nội', express: false, subtotal: 149000 }, small), 20000);
  assert.equal(shippingFee({ weight: 500, city: 'Hà Nội', express: false, subtotal: 150000 }, small), 0);
  assert.equal(shippingFee({ weight: 500, city: 'Hồ Chí Minh', express: true, subtotal: 50000 }, small), 35000);
  // A heavy cheap order still pays the weight fee on top.
  assert.equal(shippingFee({ weight: 3500, city: 'Hà Nội', express: false, subtotal: 100000 }, small), 36000);
  const order = { city: 'Huế', deliveryMethod: 'Giao thường', subtotal: 64000, shipping: 0, total: 64000,
    items: [{ id: 'herb', variantId: 'v50', name: 'Hồi 50g', qty: 1, price: 23000 }, { id: 'plain', variantId: '', name: 'Lá dứa', qty: 1, price: 41000 }] };
  const checked = priceOrder(order, { ...pricing, shipping: small });
  assert.equal(checked.shipping, 20000);
  assert.equal(checked.total, 84000);
});

test('a web order becomes an unpaid receipt at web prices, with no spreadsheet formulas', async () => {
  const { priceOrder, buildReceipt } = await loadWorker();
  const order = { customerName: '=IMPORTXML("http://x")', phone: '0901234567', address: '+1 Lê Lợi', city: 'Hà Nội', deliveryMethod: 'Giao thường',
    items: [{ id: 'herb', variantId: 'v50', name: 'Hoa hồi khô - Túi 50g', variantName: '=Túi 50g', qty: 2, price: 1 }] };
  const receipt = buildReceipt('PL2112-0001', order, priceOrder(order, pricing));
  assert.equal(receipt.number, 'PL2112-0001');
  assert.equal(receipt.name, 'IMPORTXML("http://x")');
  assert.equal(receipt.address, '1 Lê Lợi');
  assert.deepEqual(receipt.items, [{ name: 'Túi 50g', unit: '', qty: 2, price: 23000 }]);
  assert.deepEqual([receipt.total, receipt.paid, receipt.debt], [46000, 0, 46000]);
});

test('saving the receipt retries once and tells Telegram only when it really failed', async (t) => {
  const { saveReceipt } = await loadWorker();
  const env = { SHEET_URL: 'https://sheet.test/exec', SHEET_KEY: 'k', TELEGRAM_BOT_TOKEN: 't', TELEGRAM_CHAT_ID: 'c' };
  const run = async (replies, settings = env) => {
    const calls = { sheet: 0, telegram: [] };
    t.mock.method(globalThis, 'fetch', async (url, init) => {
      if (String(url).startsWith('https://api.telegram.org')) { calls.telegram.push(JSON.parse(init.body).text); return Response.json({ ok: true, result: {} }); }
      const reply = replies[calls.sheet++];
      if (reply instanceof Error) throw reply;
      return Response.json(reply);
    });
    await saveReceipt(settings, { number: 'PL1' }, 5);
    t.mock.restoreAll();
    return calls;
  };
  const saved = { ok: true, saved: ['PL1'], skipped: [] };
  const skipped = { ok: true, saved: [], skipped: ['PL1'] };
  assert.deepEqual(await run([saved]), { sheet: 1, telegram: [] });
  assert.deepEqual(await run([new Error('timeout'), skipped]), { sheet: 2, telegram: [] });
  assert.match((await run([skipped])).telegram[0], /CHƯA vào phiếu bán lẻ/);
  assert.match((await run([{ ok: false, error: 'Sai mã bí mật' }, { ok: false, error: 'Sai mã bí mật' }])).telegram[0], /Sai mã bí mật/);
  assert.deepEqual(await run([], {}), { sheet: 0, telegram: [] });
});

test('receipt names are the variant name, with a short word only where it is unclear alone', () => {
  const { receiptName } = require('./build_static_site');
  assert.equal(receiptName({ id: 'x', name: 'Bếp xông đất nung' }, { name: '13cm - bếp lẻ🔥' }), '13cm - bếp lẻ');
  assert.equal(receiptName({ id: 'shopee_6203380691', name: 'Nến ly nơ lớn dùng thờ cúng' }, { name: 'Đỏ' }), 'Nến ly nơ lớn Đỏ');
  assert.equal(receiptName({ id: 'shopee_50267690045', name: 'Gỗ' }, { name: 'Gỗ Xá Xị 50g' }), 'Gỗ Xá Xị 50g');
  assert.equal(receiptName({ id: 'x', name: 'Khay đốt gỗ' }), 'Khay đốt gỗ');
});

test('the highest voucher tier is taken off once, and checkout and Worker agree', async () => {
  const { priceOrder, itemsMessage, buildReceipt } = await loadWorker();
  const { readVouchers } = require('./build_static_site');
  const vouchers = readVouchers();
  const app = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'app.jsx'), 'utf8');
  const appVoucherOff = new Function(`${app.match(/const voucherOff = .*;/)[0]} return voucherOff;`)();
  for (const [subtotal, off] of [[99999, 0], [100000, 3000], [199999, 3000], [200000, 10000], [299999, 10000], [300000, 22000], [499999, 22000], [500000, 45000], [2000000, 45000]]) {
    const priced = { shipping: rules, vouchers, products: { x: { price: subtotal, weight: 100, variants: {} } } };
    const checked = priceOrder({ city: 'Huế', total: subtotal - off, items: [{ id: 'x', name: 'X', qty: 1, price: subtotal }] }, priced);
    assert.equal(checked.voucher, off);
    assert.equal(appVoucherOff(subtotal, vouchers), off);
    assert.equal(checked.total, subtotal - off);
    const message = itemsMessage('PL1111-0009', checked);
    assert.doesNotMatch(message, /Khách thấy tổng/);
    assert.equal(/Voucher: -/.test(message), off > 0);
    assert.equal(buildReceipt('PL1111-0009', {}, checked).discount, off);
  }
});

test('a price list without vouchers takes nothing off; bad voucher files stop the build', async () => {
  const { priceOrder } = await loadWorker();
  const { readVouchers } = require('./build_static_site');
  const checked = priceOrder({ city: 'Huế', items: [{ id: 'herb', variantId: 'v1kg', name: 'Hồi', qty: 2, price: 330000 }] }, pricing);
  assert.equal(checked.total, 660000);
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'vouchers-')), 'v.json');
  for (const bad of [[{ min: 100, off: 100 }], [{ min: 300, off: 20 }, { min: 200, off: 30 }], [{ min: '200', off: 10 }]]) {
    fs.writeFileSync(file, JSON.stringify(bad));
    assert.throws(() => readVouchers(file), /vouchers\.json/);
  }
});
