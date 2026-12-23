(() => {
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const one = (s) => document.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Đầu trang: cuộn xuống thì ẩn, cuộn lên thì hiện lại; menu điện thoại mở thì khoá cuộn nền.
  const head = one('.seo-header');
  const menu = one('#seo-menu-toggle');
  let last = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    head.classList.toggle('da-cuon', y > 8);
    if (Math.abs(y - last) < 6) return;
    head.classList.toggle('an', y > last && y > 400 && !menu.checked);
    last = y;
  }, { passive: true });
  menu.addEventListener('change', () => { document.documentElement.style.overflow = menu.checked ? 'hidden' : ''; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.checked) menu.click(); });
  one('.hd-nav').addEventListener('click', (e) => { if (e.target.closest('a') && menu.checked) menu.click(); });

  // Bấm thẻ sản phẩm: ảnh bay sang trang sản phẩm (trình duyệt cũ thì mở trang như thường).
  document.addEventListener('click', (e) => {
    const card = e.target.closest('a.card[href^="/san-pham/"]');
    all('.card img').forEach((i) => { i.style.viewTransitionName = ''; });
    if (card && !one('.product-image')) card.querySelector('img').style.viewTransitionName = 'anh-sp';
  });

  // Ảnh mở đầu: tự trượt 5 giây một hình, hết thì quay lại hình đầu; đang rê chuột, chạm hay dùng phím thì đứng yên
  const strip = one('.mo-dai');
  if (strip && strip.children.length > 1) {
    const box = strip.parentElement;
    const dots = all('.mo-cham button');
    let timer;
    // :hover trên điện thoại dính lại sau khi chạm nên chỉ tính với chuột thật
    const hold = () => box.matches(':has(:focus-visible)') || (matchMedia('(hover: hover)').matches && box.matches(':hover'));
    const now = () => Math.round(strip.scrollLeft / strip.clientWidth);
    const go = (n) => strip.scrollTo({ left: ((n + dots.length) % dots.length) * strip.clientWidth, behavior: still ? 'auto' : 'smooth' });
    const mark = () => dots.forEach((d, i) => (i === now() ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    const wait = () => { clearTimeout(timer); if (!still) timer = setTimeout(() => { if (!hold() && !document.hidden && scrollY < box.offsetHeight) go(now() + 1); wait(); }, 5000); };
    strip.addEventListener('scroll', () => { mark(); wait(); }, { passive: true });
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); wait(); }));
    all('[data-mui]').forEach((b) => b.addEventListener('click', () => { go(now() + Number(b.dataset.mui)); wait(); }));
    addEventListener('resize', () => strip.scrollTo({ left: now() * strip.clientWidth, behavior: 'instant' }));
    mark();
    wait();
  }

  // Dải bán chạy
  const row = one('[data-dai]');
  if (row) {
    const [prev, next] = all('[data-lat]');
    const sync = () => { prev.disabled = row.scrollLeft < 4; next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4; };
    [prev, next].forEach((b) => b.addEventListener('click', () => row.scrollBy({ left: b.dataset.lat * row.clientWidth * 0.8, behavior: still ? 'auto' : 'smooth' })));
    row.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  // Ba bước: bước nào nằm giữa màn hình thì đổi ảnh theo bước đó
  const steps = all('.buoc li');
  const shots = all('.buoc-anh img');
  const watch = new IntersectionObserver((list) => list.forEach((x) => {
    if (!x.isIntersecting) return;
    const n = steps.indexOf(x.target);
    steps.forEach((s, i) => s.classList.toggle('dang', i === n));
    shots.forEach((s, i) => s.classList.toggle('dang', i === n));
  }), { rootMargin: '-50% 0px -50% 0px' });
  steps.forEach((s) => watch.observe(s));

  // Blog: hiện 10 bài đầu, còn lại bấm xem thêm (link vẫn nằm sẵn trong HTML cho Google)
  const posts = all('.blog-grid .blog-card');
  if (posts.length > 10) {
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'nut nut-vien xem-them';
    const page = (n) => {
      posts.forEach((p, i) => p.classList.toggle('giau', i >= n));
      more.textContent = `Xem thêm ${posts.length - n} bài`;
      more.hidden = n >= posts.length;
      if (more.hidden) more.remove();
    };
    let shown = 10;
    more.addEventListener('click', () => { shown += 12; page(shown); });
    one('.blog-grid').after(more);
    page(shown);
  }
  if (still) return;

  // Sắp xếp danh mục: thẻ trượt về chỗ mới
  const sort = one('[data-category-sort]');
  if (sort) {
    sort.addEventListener('change', () => {
      const cards = all('[data-category-grid] .card');
      const old = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
      queueMicrotask(() => requestAnimationFrame(() => cards.forEach((c) => {
        const a = old.get(c), b = c.getBoundingClientRect();
        c.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 550, easing: 'cubic-bezier(.2,.8,.2,1)' });
      })));
    }, true);
  }

  // Trang sản phẩm: đổi ảnh thì mờ dần sang ảnh mới, đổi phân loại thì giá nhích lên
  const main = one('.product-image');
  if (main) main.addEventListener('load', () => main.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' }));
  const price = one('.product-layout .price');
  if (price) {
    let text = price.textContent;
    new MutationObserver(() => {
      if (price.textContent === text) return;
      text = price.textContent;
      price.animate([{ transform: 'translateY(8px)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    }).observe(price, { childList: true, subtree: true, characterData: true });
  }

  // Hiện dần: chỉ gắn cho phần chưa lọt vào màn hình nên không chớp nội dung đang xem
  const seen = new IntersectionObserver((list) => {
    list.filter((x) => x.isIntersecting).forEach((x, i) => {
      seen.unobserve(x.target);
      x.target.style.setProperty('--tre', `${Math.min(i, 5) * 70}ms`);
      x.target.classList.add('ra');
      x.target.classList.remove('cho');
      x.target.addEventListener('transitionend', () => x.target.classList.remove('ra'), { once: true });
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  all('.khu-dau, .o, .dai, .buoc-anh, .khach figure, .bv, .category-grid .card, .blog-card, .product-content-section, .product-reviews, .related-products').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('cho');
    seen.observe(el);
  });
})();
