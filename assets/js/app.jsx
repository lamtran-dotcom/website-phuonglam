const ORDER_WEBHOOK_URL = "https://phuonglam-order-webhook.tranquanglam1998.workers.dev/";

const normalizeSearchText = (value) => (value || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .trim();

const useIsMobile = () => {
  const [w, setW] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return w < 768;
};

const productUrl = (product) => product?.slug ? `/san-pham/${product.slug}/` : '#';
const queryFlag = (key) => new URLSearchParams(window.location.search).get(key) === 'open';

// Base component styles (design-system/phuong-lam/MASTER.md). Hover and focus live in site.css (.pl-btn-*, :focus-visible).
const ui = {
  btn: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 48, borderRadius: 'var(--radius-md)', fontSize: 16, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', textDecoration: 'none', boxSizing: 'border-box', transition: 'background-color .2s ease-out, box-shadow .2s ease-out, transform .15s ease-out' },
  primary: { background: 'var(--color-primary)', color: 'var(--color-on-primary)', border: '1px solid var(--color-primary)' },
  input: { width: '100%', minHeight: 48, padding: '12px 14px', border: '1px solid var(--color-border-strong)', borderRadius: 'var(--radius-sm)', fontSize: 16, fontFamily: 'inherit', color: 'var(--color-text)', background: '#fff', boxSizing: 'border-box' },
  badge: { display: 'inline-flex', alignItems: 'center', minHeight: 22, padding: '4px 8px', borderRadius: 'var(--radius-pill)', fontSize: 12, fontWeight: 700, lineHeight: 1 },
  badgeBrand: { background: 'var(--color-primary-tint)', color: 'var(--color-primary-strong)' },
};

const SHIPPING_PROMO_DISMISS_KEY = 'phuonglam-shipping-promo-dismissed-at';
const SHIPPING_PROMO_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;
const SHIPPING_PROMO_IMAGE = '/assets/media/generated/shipping-promo-popup-v1.webp';

const ShippingPromotion = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [ctaHovered, setCtaHovered] = React.useState(false);
  const isMobile = useIsMobile();
  React.useEffect(() => {
    const image = new Image();
    image.src = SHIPPING_PROMO_IMAGE;
  }, []);

  React.useEffect(() => {
    let dismissedAt = 0;
    try {
      dismissedAt = Number(localStorage.getItem(SHIPPING_PROMO_DISMISS_KEY)) || 0;
    } catch {}
    if (Date.now() - dismissedAt < SHIPPING_PROMO_COOLDOWN_MS) return;
    const timer = window.setTimeout(() => setIsOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  const close = () => {
    safeSetLocalStorage(SHIPPING_PROMO_DISMISS_KEY, String(Date.now()));
    setIsOpen(false);
  };

  const shopNow = () => {
    close();
    document.getElementById('san-pham-ban-chay')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {isOpen && (
        <div className="shipping-promo-overlay" style={shippingPromoStyles.overlay} onMouseDown={close} role="presentation">
          <section
            className="shipping-promo-modal"
            aria-labelledby="shipping-promo-title"
            aria-modal="true"
            role="dialog"
            style={{
              ...shippingPromoStyles.modal,
              width: isMobile ? 'calc(100vw - 32px)' : '100%',
              minHeight: isMobile ? 0 : 370,
              maxHeight: isMobile ? 'calc(100dvh - 112px)' : undefined,
            }}
            onMouseDown={event => event.stopPropagation()}
          >
            <img className="shipping-promo-image" src={SHIPPING_PROMO_IMAGE} alt="" loading="eager" fetchPriority="high" decoding="async" style={{ ...shippingPromoStyles.image, ...(isMobile ? shippingPromoStyles.imageMobile : {}) }} />
            <span className="shipping-promo-smoke shipping-promo-smoke-one" aria-hidden="true"></span>
            <span className="shipping-promo-smoke shipping-promo-smoke-two" aria-hidden="true"></span>
            <span className="shipping-promo-candle-glow" aria-hidden="true"></span>
            <div className="shipping-promo-content" style={{ ...shippingPromoStyles.content, maxWidth: isMobile ? '100%' : '62%', ...(isMobile ? shippingPromoStyles.contentMobile : {}) }}>
              <span className="shipping-promo-eyebrow" style={shippingPromoStyles.eyebrow}>ƯU ĐÃI TOÀN QUỐC</span>
              <h2 className="shipping-promo-title" id="shipping-promo-title" style={{ ...shippingPromoStyles.title, fontSize: isMobile ? 27 : 38 }}>Ưu đãi giao thường,<br />giá web tốt hơn sàn</h2>
              <div className="shipping-promo-highlight" style={shippingPromoStyles.highlight}>
                <span style={shippingPromoStyles.highlightLabel}>VẬN CHUYỂN</span>
                <strong>Freeship toàn quốc đơn từ {vnd(SHIPPING_RULES.smallOrderThreshold)}</strong>
                <strong>Giao hỏa tốc trong vòng 1 giờ tại nội thành TP.HCM</strong>
              </div>
              <div className="shipping-promo-price-compare" style={{ ...shippingPromoStyles.priceCompare, ...(isMobile ? shippingPromoStyles.priceCompareMobile : {}) }}>
                <div style={shippingPromoStyles.priceRow}>
                  <span>Giá sàn sau mã</span>
                  <strong style={shippingPromoStyles.marketPrice}>250.000 đ</strong>
                </div>
                <div style={shippingPromoStyles.priceRow}>
                  <span>Giá website chỉ còn</span>
                  <strong style={shippingPromoStyles.websitePrice}>200.000 đ</strong>
                </div>
                <div className="shipping-promo-saving" style={shippingPromoStyles.saving}>Tiết kiệm 50.000 đ</div>
              </div>
              <button
                className="shipping-promo-cta"
                type="button"
                style={{ ...shippingPromoStyles.cta, ...(isMobile ? shippingPromoStyles.ctaMobile : {}), ...(ctaHovered ? shippingPromoStyles.ctaHover : {}) }}
                onClick={shopNow}
                onMouseEnter={() => setCtaHovered(true)}
                onMouseLeave={() => setCtaHovered(false)}
                onFocus={() => setCtaHovered(true)}
                onBlur={() => setCtaHovered(false)}
              ><span className="shipping-promo-cta-label">Mua ngay – nhận ưu đãi</span> <span className="shipping-promo-cta-arrow" aria-hidden="true">→</span></button>
              <p className="shipping-promo-note" style={{ ...shippingPromoStyles.note, ...(isMobile ? shippingPromoStyles.noteMobile : {}) }}>Mức giá thực tế áp dụng theo từng sản phẩm và phân loại.</p>
            </div>
            <button className="shipping-promo-close" type="button" aria-label="Đóng thông báo ưu đãi giao hàng" style={shippingPromoStyles.close} onClick={close}>×</button>
          </section>
        </div>
      )}
    </>
  );
};

const shippingPromoStyles = {
  overlay: { position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(18, 35, 15, .56)', backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 18 },
  modal: { width: '100%', maxWidth: 700, overflow: 'hidden', position: 'relative', display: 'flex', alignItems: 'stretch', borderRadius: 24, background: '#fff', boxShadow: '0 28px 80px rgba(0, 0, 0, .28)', animation: 'shippingPromoModal .34s cubic-bezier(.2,.8,.2,1) both' },
  image: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'right center', pointerEvents: 'none' },
  imageMobile: { objectPosition: 'right bottom', opacity: .19 },
  content: { position: 'relative', zIndex: 1, padding: '42px 34px 30px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', background: 'linear-gradient(90deg, #fff 0%, #fff 64%, rgba(255,255,255,.78) 78%, rgba(255,255,255,0) 100%)' },
  contentMobile: { padding: '28px 22px 20px', background: 'rgba(255,255,255,.91)' },
  eyebrow: { display: 'inline-block', background: 'var(--color-primary-tint)', color: 'var(--color-primary-strong)', borderRadius: 999, padding: '6px 11px', fontSize: 12, lineHeight: 1, fontWeight: 900, letterSpacing: '.08em' },
  title: { margin: '13px 0 14px', color: '#194713', fontWeight: 900, lineHeight: 1.05, letterSpacing: '-.045em' },
  highlight: { display: 'flex', flexDirection: 'column', gap: 3, padding: '10px 13px', borderRadius: 12, background: 'var(--color-primary-strong)', color: '#fff', boxShadow: '0 10px 22px rgba(40, 93, 32, .18)' },
  highlightLabel: { fontSize: 10, fontWeight: 900, letterSpacing: '.06em', color: '#d7f0cb' },
  priceCompare: { width: '100%', maxWidth: 330, margin: '13px 0 17px', padding: '10px 13px', borderRadius: 12, background: 'rgba(255,255,255,.72)', border: '1px solid #e7d9c2', boxSizing: 'border-box' },
  priceCompareMobile: { margin: '12px 0 15px', padding: '9px 11px' },
  priceRow: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, color: '#5a564e', fontSize: 13, lineHeight: 1.55 },
  marketPrice: { color: '#77736b', textDecoration: 'line-through', fontWeight: 700, whiteSpace: 'nowrap' },
  websitePrice: { color: 'var(--color-primary-strong)', fontSize: 18, fontWeight: 900, whiteSpace: 'nowrap' },
  saving: { marginTop: 6, color: 'var(--color-sale)', fontSize: 14, fontWeight: 900 },
  cta: { border: 'none', borderRadius: 11, padding: '13px 17px', background: 'var(--color-sale)', color: '#fff', fontSize: 14, fontWeight: 900, cursor: 'pointer', boxShadow: '0 5px 0 #a9441d, 0 12px 22px rgba(217, 104, 44, .22)', textTransform: 'uppercase', transition: 'transform .18s ease, background .18s ease, box-shadow .18s ease' },
  ctaMobile: { width: '100%', padding: '13px 12px', fontSize: 14, textAlign: 'center' },
  ctaHover: { transform: 'translateY(-3px)', background: 'var(--color-sale)', boxShadow: '0 8px 0 #a9441d, 0 17px 26px rgba(217, 104, 44, .34)' },
  note: { margin: '12px 0 0', color: '#77736b', fontSize: 10.5, lineHeight: 1.4 },
  noteMobile: { marginTop: 11, fontSize: 10 },
  close: { position: 'absolute', zIndex: 2, top: 12, right: 12, width: 34, height: 34, border: '1px solid rgba(25, 71, 19, .12)', borderRadius: '50%', background: 'rgba(255,255,255,.85)', color: 'var(--color-primary-strong)', fontSize: 26, lineHeight: 1, cursor: 'pointer' },
};

const getResponsiveImageAttrs = (src, sizes = '(max-width: 767px) 50vw, 260px') => {
  if (!src || typeof src !== 'string' || src.startsWith('data:')) return {};
  const pathOnly = src.split('?')[0];
  if (!pathOnly.startsWith('/assets/products/mirrored/') && !pathOnly.startsWith('/assets/products/uploads/')) return {};
  const fileName = pathOnly.split('/').pop() || '';
  const baseName = fileName.replace(/\.[^.]+$/, '');
  if (!baseName) return {};
  return {
    srcSet: `/assets/products/responsive/${baseName}-480.webp 480w, /assets/products/responsive/${baseName}-720.webp 720w, ${src} 900w`,
    sizes,
  };
};

// Placeholder image component
const ImgPlaceholder = ({ label, w = '100%', h = 220, bg = '#e8ede8', style = {}, src = null, aspectRatio = null, responsiveSizes = null, imageLoading = 'lazy', imageFetchPriority = null }) => {
  if (src) {
    const responsiveAttrs = getResponsiveImageAttrs(src, responsiveSizes || '(max-width: 767px) 100vw, 480px');
    return (
      <div style={{ width: w, height: aspectRatio ? 'auto' : h, aspectRatio: aspectRatio || undefined, overflow: 'hidden', flexShrink: 0, ...style }}>
        <img src={src} {...responsiveAttrs} alt={label} loading={imageLoading} fetchPriority={imageFetchPriority || undefined} decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} onError={e => {
          const image = e.currentTarget;
          if (!image.dataset.originalFallback && image.getAttribute('srcset')) {
            image.dataset.originalFallback = 'true';
            image.removeAttribute('srcset');
            image.removeAttribute('sizes');
            image.src = image.getAttribute('src') || src;
            return;
          }
          image.style.display = 'none';
          image.parentNode.style.background = bg;
        }} />
      </div>
    );
  }
  return (
    <div style={{
      width: w, height: aspectRatio ? 'auto' : h, aspectRatio: aspectRatio || undefined, background: bg, borderRadius: 10, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 6, overflow: 'hidden', flexShrink: 0,
      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(0,0,0,0.03) 8px, rgba(0,0,0,0.03) 16px)',
      ...style
    }}>
      <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--color-text-muted)', textAlign: 'center', padding: '0 12px' }}>{label}</span>
    </div>
  );
};

const safeSetLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.warn('Không thể lưu dữ liệu vào trình duyệt:', key, error);
    return false;
  }
};

// Where the customer came from, written by tools/visit_source.js on the page they landed on.
const readVisitSource = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('phuonglam-visit-source'));
    return saved && Date.now() - saved.at < 30 * 86400000 ? saved : null;
  } catch {
    return null;
  }
};

// Keys written by older versions of the storefront; nothing reads them any more.
['images', 'category-images', 'header-images', 'products', 'featured', 'new-products'].forEach((suffix) => {
  try { localStorage.removeItem(`phuonglam-${suffix}`); } catch {}
});

const getFirstImageSource = (imageValue) => {
  if (Array.isArray(imageValue)) return imageValue.find(Boolean) || null;
  return imageValue || null;
};

const getProductDisplayImage = (product) => {
  const productImage = getFirstImageSource(product?.images);
  if (productImage) return productImage;
  const variant = normalizeProductVariants(product).find(item => item.image);
  if (variant) return variant.image;
  if (product?.optionImages && typeof product.optionImages === 'object') {
    const optionImage = Object.values(product.optionImages)
      .flatMap(groupImages => groupImages && typeof groupImages === 'object' ? Object.values(groupImages) : [])
      .find(Boolean);
    if (optionImage) return optionImage;
  }
  return null;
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
    .filter(variant => variant.name && variant.price > 0);
};

const isProductHidden = (product) => product?.hidden === true || product?.hidden === 'true';
const getVisibleProducts = (products = []) => products.filter(product => !isProductHidden(product));

// Cart items live in localStorage and are sent with orders, so keep only what the cart,
// shipping rules and checkout read instead of the full product (descriptions run to KBs).
const cartProductFields = (product) => ({
  id: product.id,
  slug: product.slug,
  sku: product.sku,
  name: product.name,
  categoryId: product.categoryId,
  price: product.price,
  originalPrice: product.originalPrice,
  weight: product.weight,
  images: [getProductDisplayImage(product)].filter(Boolean),
});

const buildCartItem = (product, variant = null) => {
  const variants = normalizeProductVariants(product);
  const selectedVariant = variant || (variants.length ? variants.reduce((best, item) => item.price < best.price ? item : best, variants[0]) : null);
  if (!selectedVariant) return { ...cartProductFields(product), cartKey: String(product.id) };
  return {
    ...cartProductFields(product),
    sku: selectedVariant.sku || product.sku,
    price: selectedVariant.price,
    originalPrice: selectedVariant.originalPrice,
    weight: selectedVariant.weight || product.weight,
    selectedVariant: {
      id: selectedVariant.id,
      name: selectedVariant.name,
      image: selectedVariant.image || '',
    },
    cartKey: `${product.id}__${selectedVariant.id}`,
  };
};

// A cart saved in the browser keeps the price from when each item was added. Refresh price
// and weight from the current catalog so checkout shows what the order Worker will charge.
const repriceCartItem = (item) => {
  const product = PRODUCTS.find(entry => String(entry.id) === String(item?.id));
  if (!product) return item;
  if (item.selectedVariant?.id) {
    const variant = normalizeProductVariants(product).find(entry => entry.id === item.selectedVariant.id);
    if (!variant) return item;
    return { ...item, price: variant.price, originalPrice: variant.originalPrice, weight: variant.weight || product.weight };
  }
  const price = Number(product.price) || 0;
  if (!price) return item;
  return { ...item, price, originalPrice: product.originalPrice ? Number(product.originalPrice) : null, weight: product.weight };
};
const repriceCart = (cart) => (Array.isArray(cart) ? cart.map(repriceCartItem) : []);

const getCartItemKey = (item) => item.cartKey || (item.selectedVariant?.id ? `${item.id}__${item.selectedVariant.id}` : String(item.id));

// Opened from the header search icon (/?search=open), above the static homepage.
const SearchBox = () => {
  const allVisibleProducts = getVisibleProducts(PRODUCTS);
  const [search, setSearch] = React.useState('');
  const [searchOpen, setSearchOpen] = React.useState(true);
  const searchRef = React.useRef(null);
  const searchInputRef = React.useRef(null);
  const normalizedQuery = normalizeSearchText(search);
  const searchSuggestions = normalizedQuery
    ? [
        ...allVisibleProducts.filter(product => normalizeSearchText(product.name).startsWith(normalizedQuery)),
        ...allVisibleProducts.filter(product => {
          const normalizedName = normalizeSearchText(product.name);
          return !normalizedName.startsWith(normalizedQuery) && normalizedName.includes(normalizedQuery);
        }),
      ].filter((product, index, list) => list.findIndex(item => item.id === product.id) === index).slice(0, 3)
    : [];
  React.useEffect(() => {
    const handleOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  React.useEffect(() => {
    searchInputRef.current?.focus();
    setSearchOpen(true);
  }, []);

  const handleSearchSelect = (product) => {
    setSearch(product.name);
    setSearchOpen(false);
    window.location.href = productUrl(product);
  };

  return (
    <section style={searchStyles.wrap}>
      <div ref={searchRef} style={searchStyles.box}>
        <div className="pl-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7a8a74" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref={searchInputRef}
            type="search"
            aria-label="Tìm sản phẩm"
            style={searchStyles.input}
            placeholder="Tìm sản phẩm... ví dụ: nến, combo, thảo mộc"
            value={search}
            onFocus={() => setSearchOpen(true)}
            onChange={(e) => {
              setSearch(e.target.value);
              setSearchOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && searchSuggestions[0]) {
                handleSearchSelect(searchSuggestions[0]);
              }
            }}
          />
        </div>
        {searchOpen && searchSuggestions.length > 0 && (
          <div style={searchStyles.suggestBox}>
            {searchSuggestions.map(product => (
              <button
                key={product.id}
                style={searchStyles.suggestItem}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSearchSelect(product)}
              >
                <div style={searchStyles.suggestLeft}>
                  <ImgPlaceholder
                    label={product.name}
                    bg="#eef4ec"
                    aspectRatio="1 / 1"
                    style={searchStyles.suggestThumb}
                    src={getProductDisplayImage(product)}
                  />
                  <span style={searchStyles.suggestName}>{product.name}</span>
                </div>
                <span style={searchStyles.suggestMeta}>{CATEGORIES.find(c => c.id === product.categoryId)?.name || 'Sản phẩm'}</span>
              </button>
            ))}
          </div>
        )}
        {searchOpen && normalizedQuery && searchSuggestions.length === 0 && (
          <div style={{ ...searchStyles.suggestBox, padding: 16 }} role="status">
            <p style={{ margin: '0 0 10px', fontSize: 14, color: 'var(--color-text)' }}>Không tìm thấy sản phẩm cho “{search.trim()}”. Thử từ khoá khác:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['nến tealight', 'thảo mộc', 'bếp xông', 'combo'].map(word => (
                <button key={word} type="button" className="pl-btn-secondary" style={{ ...ui.badge, ...ui.badgeBrand, minHeight: 44, padding: '0 14px', border: 'none', cursor: 'pointer', fontSize: 13 }}
                  onMouseDown={(e) => e.preventDefault()} onClick={() => { setSearch(word); searchInputRef.current?.focus(); }}>{word}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const searchStyles = {
  wrap: { maxWidth: 1520, margin: '0 auto', padding: '14px var(--le, 24px)' },
  box: { position: 'relative', width: '100%', maxWidth: 620 },
  input: { flex: 1, minWidth: 0, minHeight: 48, border: 'none', outline: 'none', background: 'none', fontSize: 16, color: 'var(--color-text)' },
  suggestBox: { position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0, zIndex: 10, background: '#fff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' },
  suggestItem: { width: '100%', border: 'none', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, textAlign: 'left', padding: '10px 16px', cursor: 'pointer', fontFamily: 'inherit' },
  suggestLeft: { display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 },
  suggestThumb: { width: 48, minWidth: 48, borderRadius: 'var(--radius-sm)' },
  suggestName: { fontSize: 15, fontWeight: 500, lineHeight: 1.4, color: 'var(--color-text)' },
  suggestMeta: { fontSize: 13, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' },
};
const cartStyles = {
  qtyControl: { display: 'inline-flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' },
  qtyBtn: { flex: 'none', width: 44, height: 44, background: '#fff', border: 'none', fontSize: 18, cursor: 'pointer', color: 'var(--color-text)' },
  qtyNum: { width: 32, textAlign: 'center', fontSize: 15, fontWeight: 600 },
  perkBanner: { display: 'flex', alignItems: 'center', gap: 10, background: 'var(--color-primary-tint)', color: 'var(--color-primary)', borderRadius: 'var(--radius-md)', padding: '10px 14px', marginBottom: 8, fontSize: 14, fontWeight: 500 },
  perkIcon: { display: 'inline-flex', flexShrink: 0 },
  perkClose: { border: 0, background: 'none', color: 'inherit', fontSize: 22, lineHeight: 1, cursor: 'pointer', width: 44, height: 44, margin: '-10px -10px -10px 0', padding: 0, flexShrink: 0 },
  oldPrice: { fontSize: 13, color: 'var(--color-price-old)', textDecoration: 'line-through', fontWeight: 400, marginTop: 2 },
  savedNote: { display: 'block', fontSize: 13, color: 'var(--color-text-muted)' },
  totalBox: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid var(--color-border)', paddingTop: 16, marginTop: 16, fontWeight: 600, fontSize: 17 },
  percentNote: { display: 'block', fontSize: 13, color: 'var(--color-sale)', fontWeight: 400, marginTop: 2 },
  ctaBtn: { ...ui.btn, ...ui.primary, padding: '0 32px' },
};
const PROVINCE_OPTIONS = [
  'TP.HCM', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Hải Phòng',
  'An Giang', 'Bà Rịa - Vũng Tàu', 'Bạc Liêu', 'Bắc Giang', 'Bắc Kạn',
  'Bắc Ninh', 'Bến Tre', 'Bình Dương', 'Bình Định', 'Bình Phước',
  'Bình Thuận', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Đắk Nông',
  'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Giang',
  'Hà Nam', 'Hà Tĩnh', 'Hải Dương', 'Hậu Giang', 'Hòa Bình',
  'Hưng Yên', 'Khánh Hòa', 'Kiên Giang', 'Kon Tum', 'Lai Châu',
  'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Long An', 'Nam Định',
  'Nghệ An', 'Ninh Bình', 'Ninh Thuận', 'Phú Thọ', 'Phú Yên',
  'Quảng Bình', 'Quảng Nam', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị',
  'Sóc Trăng', 'Sơn La', 'Tây Ninh', 'Thái Bình', 'Thái Nguyên',
  'Thanh Hóa', 'Thừa Thiên Huế', 'Tiền Giang', 'Trà Vinh', 'Tuyên Quang',
  'Vĩnh Long', 'Vĩnh Phúc', 'Yên Bái',
];

const OLD_ADDRESS_OPTIONS = {
  'TP.HCM': {
    'Quận 1': ['Phường Bến Nghé', 'Phường Bến Thành', 'Phường Cầu Kho', 'Phường Cầu Ông Lãnh', 'Phường Cô Giang', 'Phường Đa Kao', 'Phường Nguyễn Cư Trinh', 'Phường Nguyễn Thái Bình', 'Phường Phạm Ngũ Lão', 'Phường Tân Định'],
    'Quận 3': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường Võ Thị Sáu', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14'],
    'Quận 4': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 6', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 13', 'Phường 14', 'Phường 15', 'Phường 16', 'Phường 18'],
    'Quận 5': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14'],
    'Quận 6': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14'],
    'Quận 7': ['Phường Tân Thuận Đông', 'Phường Tân Thuận Tây', 'Phường Tân Kiểng', 'Phường Tân Hưng', 'Phường Bình Thuận', 'Phường Tân Quy', 'Phường Phú Thuận', 'Phường Tân Phú', 'Phường Phú Mỹ'],
    'Quận 8': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14', 'Phường 15', 'Phường 16'],
    'Quận 10': ['Phường 1', 'Phường 2', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14', 'Phường 15'],
    'Quận 11': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14', 'Phường 15', 'Phường 16'],
    'Quận 12': ['Phường An Phú Đông', 'Phường Đông Hưng Thuận', 'Phường Hiệp Thành', 'Phường Tân Chánh Hiệp', 'Phường Tân Hưng Thuận', 'Phường Tân Thới Hiệp', 'Phường Tân Thới Nhất', 'Phường Thạnh Lộc', 'Phường Thạnh Xuân', 'Phường Thới An', 'Phường Trung Mỹ Tây'],
    'Quận Bình Tân': ['Phường An Lạc', 'Phường An Lạc A', 'Phường Bình Hưng Hòa', 'Phường Bình Hưng Hòa A', 'Phường Bình Hưng Hòa B', 'Phường Bình Trị Đông', 'Phường Bình Trị Đông A', 'Phường Bình Trị Đông B', 'Phường Tân Tạo', 'Phường Tân Tạo A'],
    'Quận Bình Thạnh': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14', 'Phường 15', 'Phường 17', 'Phường 19', 'Phường 21', 'Phường 22', 'Phường 24', 'Phường 25', 'Phường 26', 'Phường 27', 'Phường 28'],
    'Quận Gò Vấp': ['Phường 1', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14', 'Phường 15', 'Phường 16', 'Phường 17'],
    'Quận Phú Nhuận': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 13', 'Phường 15', 'Phường 17'],
    'Quận Tân Bình': ['Phường 1', 'Phường 2', 'Phường 3', 'Phường 4', 'Phường 5', 'Phường 6', 'Phường 7', 'Phường 8', 'Phường 9', 'Phường 10', 'Phường 11', 'Phường 12', 'Phường 13', 'Phường 14', 'Phường 15'],
    'Quận Tân Phú': ['Phường Hiệp Tân', 'Phường Hòa Thạnh', 'Phường Phú Thạnh', 'Phường Phú Thọ Hòa', 'Phường Phú Trung', 'Phường Sơn Kỳ', 'Phường Tân Quý', 'Phường Tân Sơn Nhì', 'Phường Tân Thành', 'Phường Tân Thới Hòa', 'Phường Tây Thạnh'],
    'Thành phố Thủ Đức': ['Phường An Khánh', 'Phường An Lợi Đông', 'Phường An Phú', 'Phường Bình Chiểu', 'Phường Bình Thọ', 'Phường Cát Lái', 'Phường Hiệp Bình Chánh', 'Phường Hiệp Bình Phước', 'Phường Linh Trung', 'Phường Linh Tây', 'Phường Linh Xuân', 'Phường Long Bình', 'Phường Long Phước', 'Phường Long Thạnh Mỹ', 'Phường Long Trường', 'Phường Phước Bình', 'Phường Phước Long A', 'Phường Phước Long B', 'Phường Tam Bình', 'Phường Tam Phú', 'Phường Tăng Nhơn Phú A', 'Phường Tăng Nhơn Phú B', 'Phường Thảo Điền', 'Phường Thạnh Mỹ Lợi', 'Phường Thủ Thiêm', 'Phường Trường Thạnh'],
    'Huyện Bình Chánh': ['Thị trấn Tân Túc', 'Xã An Phú Tây', 'Xã Bình Chánh', 'Xã Bình Hưng', 'Xã Bình Lợi', 'Xã Đa Phước', 'Xã Hưng Long', 'Xã Lê Minh Xuân', 'Xã Phạm Văn Hai', 'Xã Phong Phú', 'Xã Quy Đức', 'Xã Tân Kiên', 'Xã Tân Nhựt', 'Xã Tân Quý Tây', 'Xã Vĩnh Lộc A', 'Xã Vĩnh Lộc B'],
    'Huyện Cần Giờ': ['Thị trấn Cần Thạnh', 'Xã An Thới Đông', 'Xã Bình Khánh', 'Xã Long Hòa', 'Xã Lý Nhơn', 'Xã Tam Thôn Hiệp', 'Xã Thạnh An'],
    'Huyện Củ Chi': ['Thị trấn Củ Chi', 'Xã An Nhơn Tây', 'Xã An Phú', 'Xã Bình Mỹ', 'Xã Hòa Phú', 'Xã Nhuận Đức', 'Xã Phạm Văn Cội', 'Xã Phú Hòa Đông', 'Xã Phú Mỹ Hưng', 'Xã Phước Hiệp', 'Xã Phước Thạnh', 'Xã Phước Vĩnh An', 'Xã Tân An Hội', 'Xã Tân Phú Trung', 'Xã Tân Thạnh Đông', 'Xã Tân Thạnh Tây', 'Xã Tân Thông Hội', 'Xã Thái Mỹ', 'Xã Trung An', 'Xã Trung Lập Hạ', 'Xã Trung Lập Thượng'],
    'Huyện Hóc Môn': ['Thị trấn Hóc Môn', 'Xã Bà Điểm', 'Xã Đông Thạnh', 'Xã Nhị Bình', 'Xã Tân Hiệp', 'Xã Tân Thới Nhì', 'Xã Tân Xuân', 'Xã Thới Tam Thôn', 'Xã Trung Chánh', 'Xã Xuân Thới Đông', 'Xã Xuân Thới Sơn', 'Xã Xuân Thới Thượng'],
    'Huyện Nhà Bè': ['Thị trấn Nhà Bè', 'Xã Hiệp Phước', 'Xã Long Thới', 'Xã Nhơn Đức', 'Xã Phú Xuân', 'Xã Phước Kiển', 'Xã Phước Lộc'],
  },
  'Hà Nội': {
    'Quận Ba Đình': ['Phường Cống Vị', 'Phường Điện Biên', 'Phường Đội Cấn', 'Phường Giảng Võ', 'Phường Kim Mã', 'Phường Liễu Giai', 'Phường Ngọc Hà', 'Phường Ngọc Khánh', 'Phường Nguyễn Trung Trực', 'Phường Phúc Xá', 'Phường Quán Thánh', 'Phường Thành Công', 'Phường Trúc Bạch', 'Phường Vĩnh Phúc'],
    'Quận Hoàn Kiếm': ['Phường Chương Dương', 'Phường Cửa Đông', 'Phường Cửa Nam', 'Phường Đồng Xuân', 'Phường Hàng Bạc', 'Phường Hàng Bài', 'Phường Hàng Bồ', 'Phường Hàng Bông', 'Phường Hàng Buồm', 'Phường Hàng Đào', 'Phường Hàng Gai', 'Phường Hàng Mã', 'Phường Hàng Trống', 'Phường Lý Thái Tổ', 'Phường Phan Chu Trinh', 'Phường Phúc Tân', 'Phường Trần Hưng Đạo', 'Phường Tràng Tiền'],
    'Quận Đống Đa': ['Phường Cát Linh', 'Phường Hàng Bột', 'Phường Khâm Thiên', 'Phường Khương Thượng', 'Phường Kim Liên', 'Phường Láng Hạ', 'Phường Láng Thượng', 'Phường Nam Đồng', 'Phường Ngã Tư Sở', 'Phường Ô Chợ Dừa', 'Phường Phương Liên', 'Phường Phương Mai', 'Phường Quang Trung', 'Phường Quốc Tử Giám', 'Phường Thịnh Quang', 'Phường Thổ Quan', 'Phường Trung Liệt', 'Phường Trung Phụng', 'Phường Trung Tự', 'Phường Văn Chương', 'Phường Văn Miếu'],
  },
  'Đà Nẵng': {
    'Quận Hải Châu': ['Phường Bình Hiên', 'Phường Bình Thuận', 'Phường Hải Châu I', 'Phường Hải Châu II', 'Phường Hòa Cường Bắc', 'Phường Hòa Cường Nam', 'Phường Hòa Thuận Đông', 'Phường Hòa Thuận Tây', 'Phường Nam Dương', 'Phường Phước Ninh', 'Phường Thạch Thang', 'Phường Thanh Bình', 'Phường Thuận Phước'],
    'Quận Sơn Trà': ['Phường An Hải Bắc', 'Phường An Hải Đông', 'Phường An Hải Tây', 'Phường Mân Thái', 'Phường Nại Hiên Đông', 'Phường Phước Mỹ', 'Phường Thọ Quang'],
    'Quận Ngũ Hành Sơn': ['Phường Hòa Hải', 'Phường Hòa Quý', 'Phường Khuê Mỹ', 'Phường Mỹ An'],
  },
  'Cần Thơ': {
    'Quận Ninh Kiều': ['Phường An Bình', 'Phường An Cư', 'Phường An Hòa', 'Phường An Khánh', 'Phường An Nghiệp', 'Phường An Phú', 'Phường Cái Khế', 'Phường Hưng Lợi', 'Phường Tân An', 'Phường Thới Bình', 'Phường Xuân Khánh'],
    'Quận Cái Răng': ['Phường Ba Láng', 'Phường Hưng Phú', 'Phường Hưng Thạnh', 'Phường Lê Bình', 'Phường Phú Thứ', 'Phường Tân Phú', 'Phường Thường Thạnh'],
  },
  'Hải Phòng': {
    'Quận Hồng Bàng': ['Phường Hạ Lý', 'Phường Hoàng Văn Thụ', 'Phường Hùng Vương', 'Phường Minh Khai', 'Phường Phan Bội Châu', 'Phường Quán Toan', 'Phường Sở Dầu', 'Phường Thượng Lý', 'Phường Trại Chuối'],
    'Quận Ngô Quyền': ['Phường Cầu Đất', 'Phường Cầu Tre', 'Phường Đằng Giang', 'Phường Đông Khê', 'Phường Gia Viên', 'Phường Lạc Viên', 'Phường Lạch Tray', 'Phường Lê Lợi', 'Phường Máy Chai', 'Phường Máy Tơ', 'Phường Vạn Mỹ'],
  },
};

const normalizeAddressText = (value) => (value || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .replace(/[^a-z0-9]/g, '');

// Typed names that should resolve to a province in PROVINCE_OPTIONS.
const PROVINCE_ALIASES = {
  tphcm: 'TP.HCM', hcm: 'TP.HCM', hochiminh: 'TP.HCM', tphochiminh: 'TP.HCM', thanhphohochiminh: 'TP.HCM',
  hochiminhcity: 'TP.HCM', saigon: 'TP.HCM', sg: 'TP.HCM',
  hn: 'Hà Nội', tphanoi: 'Hà Nội', thanhphohanoi: 'Hà Nội',
  hue: 'Thừa Thiên Huế', tphue: 'Thừa Thiên Huế', thanhphohue: 'Thừa Thiên Huế',
  vungtau: 'Bà Rịa - Vũng Tàu', bariavungtau: 'Bà Rịa - Vũng Tàu', brvt: 'Bà Rịa - Vũng Tàu',
  tpdanang: 'Đà Nẵng', tpcantho: 'Cần Thơ', tphaiphong: 'Hải Phòng',
};

// "Q1", "Q. Tân Phú", "q tan phu", "P12", "P.Phú Trung" → "Quận …" / "Phường …" before matching.
const expandAddressPrefix = (value) => String(value || '').trim()
  .replace(/^q(?:\.\s*|\s+|(?=\d))/i, 'Quận ')
  .replace(/^p(?:\.\s*|\s+|(?=\d))/i, 'Phường ');

// Returns the canonical option for typed text (accents, spacing and "Tỉnh"/"TP" prefixes ignored), or ''.
const matchAddressOption = (value, options) => {
  const typed = normalizeAddressText(expandAddressPrefix(value));
  if (!typed) return '';
  const stripped = typed.replace(/^(tinh|thanhpho|tp|quan|huyen|thixa|phuong|xa|thitran)/, '');
  const exact = options.find(option => [typed, stripped].includes(normalizeAddressText(option))
    || [typed, stripped].includes(normalizeAddressText(option).replace(/^(quan|huyen|thanhpho|thixa|phuong|xa|thitran)/, '')));
  if (exact) return exact;
  const alias = PROVINCE_ALIASES[typed] || PROVINCE_ALIASES[stripped];
  return alias && options.includes(alias) ? alias : '';
};

// A whole address typed or pasted in one line ("173/5/19 Khuông Việt, Phú Trung, Tân Phú, HCM")
// is read from the end: province, then district, then ward; what is left is the street part.
// Returns null when no known province/district/ward is found.
const parseFullAddress = (text) => {
  const parts = String(text || '').split(',').map(part => part.trim()).filter(Boolean);
  if (parts.length < 2) return null;
  const rest = [...parts];
  let city = matchAddressOption(rest[rest.length - 1], PROVINCE_OPTIONS);
  if (city) rest.pop();
  let district = '';
  let ward = '';
  const districtsOf = (province) => Object.keys(OLD_ADDRESS_OPTIONS[province] || {});
  if (city && rest.length > 1) {
    district = matchAddressOption(rest[rest.length - 1], districtsOf(city));
    if (district) rest.pop();
  } else if (!city) {
    // No province typed: a district name that exists in only one province decides it.
    const found = Object.keys(OLD_ADDRESS_OPTIONS)
      .map(province => [province, matchAddressOption(rest[rest.length - 1], districtsOf(province))])
      .filter(([, d]) => d);
    if (found.length === 1) {
      [[city, district]] = found;
      rest.pop();
    }
  }
  if (city && rest.length > 1) {
    const wards = district
      ? OLD_ADDRESS_OPTIONS[city][district]
      : [...new Set(districtsOf(city).flatMap(d => OLD_ADDRESS_OPTIONS[city][d]))];
    ward = matchAddressOption(rest[rest.length - 1], wards);
    if (ward) {
      rest.pop();
      if (!district) {
        // Only fill the district when the ward name belongs to exactly one district.
        const owners = districtsOf(city).filter(d => OLD_ADDRESS_OPTIONS[city][d].includes(ward));
        if (owners.length === 1) district = owners[0];
      }
    } else if (!district && city) {
      // No ward list for this province: keep the typed ward as is.
      if (!districtsOf(city).length && rest.length > 1) ward = rest.pop();
    }
  }
  if (!city && !district && !ward) return null;
  return { address: rest.join(', '), city, district, ward };
};

// Street names of TP.HCM with their pre-2025 districts (assets/js/hcm-streets.json, built by
// tools/fetch_hcm_streets.py from OpenStreetMap). Loaded once, only when the address field is used.
let hcmStreetsPromise = null;
const loadHcmStreets = () => {
  hcmStreetsPromise = hcmStreetsPromise || fetch('/assets/js/hcm-streets.json')
    .then(res => (res.ok ? res.json() : null))
    .then(data => data && {
      districts: data.districts,
      list: Object.entries(data.streets).map(([name, ids]) => ({ name, key: normalizeAddressText(name), ids })),
    })
    .catch(() => null);
  return hcmStreetsPromise;
};

// "173/5/19 Khuông" → { number: '173/5/19', street: 'Khuông' }
const splitHouseNumber = (text) => {
  const match = String(text || '').trim().match(/^((?:số\s*)?\d[\w/-]*)\s+(.+)$/i);
  return match ? { number: match[1], street: match[2] } : { number: '', street: String(text || '').trim() };
};

const suggestHcmStreets = (streets, text, limit = 6) => {
  if (!streets) return [];
  const { number, street } = splitHouseNumber(text);
  const key = normalizeAddressText(street).replace(/^duong/, '');
  if (key.length < 2) return [];
  const starts = streets.list.filter(item => item.key.startsWith(key));
  const contains = streets.list.filter(item => !item.key.startsWith(key) && item.key.includes(key));
  const results = [];
  for (const item of [...starts, ...contains]) {
    for (const id of item.ids) {
      const address = [number, item.name].filter(Boolean).join(' ');
      const district = streets.districts[id];
      results.push({ key: `${item.name}|${district}`, label: `${address}, ${district}, TP.HCM`, address, city: 'TP.HCM', district, ward: '' });
      if (results.length >= limit) return results;
    }
  }
  return results;
};

// Accepts spaces, dots, dashes and +84/84 prefixes; returns a 0xxxxxxxxx number or the cleaned input.
const normalizePhone = (value) => {
  const digits = String(value || '').replace(/[^\d+]/g, '');
  if (/^\+?84\d{9}$/.test(digits)) return `0${digits.replace(/^\+?84/, '')}`;
  return digits.replace(/\+/g, '');
};

// Vietnamese numbers: mobile 03/05/07/08/09 + 8 digits, or landline 02 + 8–9 digits.
const isValidPhone = (value) => /^0(?:[35789]\d{8}|2\d{8,9})$/.test(normalizePhone(value));
const phoneError = (value) => {
  const phone = normalizePhone(value);
  if (!phone) return '';
  if (isValidPhone(phone)) return '';
  if (/^0[35789]\d{0,7}$/.test(phone) || /^02\d{0,7}$/.test(phone)) return 'Số điện thoại chưa đủ số';
  return 'Số điện thoại không hợp lệ';
};

const CHECKOUT_PROFILE_KEY = 'phuonglam-checkout-profile';
const CHECKOUT_PROFILE_FIELDS = ['salutation', 'name', 'phone', 'city', 'district', 'ward', 'address'];

const loadCheckoutProfile = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CHECKOUT_PROFILE_KEY) || 'null');
    if (!saved || typeof saved !== 'object') return {};
    return Object.fromEntries(CHECKOUT_PROFILE_FIELDS.map(key => [key, typeof saved[key] === 'string' ? saved[key] : '']));
  } catch {
    return {};
  }
};

const isHoChiMinhCity = (value) => {
  const normalized = normalizeAddressText(value);
  return ['tphcm', 'hcm', 'hochiminh', 'hochiminhcity', 'saigon'].includes(normalized);
};

const CENTRAL_PROVINCES = new Set([
  'Thanh Hóa', 'Nghệ An', 'Hà Tĩnh', 'Quảng Bình', 'Quảng Trị', 'Thừa Thiên Huế',
  'Đà Nẵng', 'Quảng Nam', 'Quảng Ngãi', 'Bình Định', 'Phú Yên', 'Khánh Hòa',
  'Ninh Thuận', 'Bình Thuận', 'Kon Tum', 'Gia Lai', 'Đắk Lắk', 'Đắk Nông',
  'Lâm Đồng',
]);

const NORTHERN_PROVINCES = new Set([
  'Hà Nội', 'Hải Phòng', 'Bắc Giang', 'Bắc Kạn', 'Bắc Ninh', 'Cao Bằng',
  'Điện Biên', 'Hà Giang', 'Hà Nam', 'Hải Dương', 'Hòa Bình', 'Hưng Yên',
  'Lai Châu', 'Lạng Sơn', 'Lào Cai', 'Nam Định', 'Ninh Bình', 'Phú Thọ',
  'Quảng Ninh', 'Sơn La', 'Thái Bình', 'Thái Nguyên', 'Tuyên Quang',
  'Vĩnh Phúc', 'Yên Bái',
]);

const getStandardDeliveryNote = (city) => {
  if (!city.trim()) return 'Chọn tỉnh/thành phố để xem thời gian giao dự kiến.';
  if (isHoChiMinhCity(city)) return 'Giao thường trong 1-2 ngày.';
  if (CENTRAL_PROVINCES.has(city)) return 'Giao thường khu vực miền Trung trong 3-4 ngày.';
  if (NORTHERN_PROVINCES.has(city)) return 'Giao thường khu vực miền Bắc trong 4-5 ngày.';
  return 'Giao thường khu vực miền Nam trong 2-3 ngày.';
};

// Fee settings come from data/settings.json (`shipping`, edited in the admin); the build bakes them here.
const BAKED_SHIPPING = /*BAKED_SHIPPING*/{"hcmFreeWeight":5000,"otherFreeWeight":3000,"firstKgFee":16000,"extraKgFee":4000,"expressFee":25000,"defaultItemWeight":500,"smallOrderThreshold":150000,"smallOrderFee":20000}/*END_BAKED_SHIPPING*/;
const SHIPPING_RULES = {
  hcmFreeWeight: 5000,
  otherFreeWeight: 3000,
  firstKgFee: 16000,
  extraKgFee: 4000,
  expressFee: 15000,
  defaultItemWeight: 500,
  smallOrderThreshold: 150000,
  smallOrderFee: 20000,
  ...BAKED_SHIPPING,
};

// Automatic order vouchers from data/vouchers.json, baked by the build: the highest tier reached
// applies, once (same rule as voucherOff in the order Worker).
const VOUCHERS = /*BAKED_VOUCHERS*/[{"min":200000,"off":10000},{"min":300000,"off":22000},{"min":500000,"off":45000}]/*END_BAKED_VOUCHERS*/;
const voucherOff = (subtotal, tiers) => tiers.reduce((off, tier) => (subtotal >= tier.min ? Math.max(off, tier.off) : off), 0);

// Money saved against crossed-out prices, and that as a share of the crossed-out total.
const getCartSavings = (cart) => {
  let saved = 0;
  let subtotal = 0;
  for (const item of cart) {
    const qty = Number(item.qty) || 1;
    const price = Number(item.price) || 0;
    const original = Number(item.originalPrice) || 0;
    subtotal += price * qty;
    if (original > price) saved += (original - price) * qty;
  }
  return { saved, percent: saved > 0 ? Math.round((saved / (subtotal + saved)) * 100) : 0 };
};
const vnd = (value) => `${Number(value).toLocaleString('vi-VN')}\u00a0đ`;
const shortVnd = (value) => (value >= 1000 ? `${Math.round(value / 1000).toLocaleString('vi-VN')}k` : vnd(value));

// Item total still needed for free shipping (0 when the cart already qualifies).
const getFreeshipGap = (subtotal) => Math.max(0, SHIPPING_RULES.smallOrderThreshold - subtotal);
const SHIPPING_STEP_WEIGHT = 1000;

const getCartWeight = (cart) => cart.reduce((sum, item) => {
  const itemWeight = Number(item.weight) > 0 ? Number(item.weight) : SHIPPING_RULES.defaultItemWeight;
  return sum + itemWeight * item.qty;
}, 0);

// Free up to the area's weight limit; above it, the first started kg costs firstKgFee
// and every further started kg costs extraKgFee. Express adds a flat fee.
const calculateShipping = (cart, { city = '', deliveryMethod = 'standard' } = {}) => {
  if (!cart.length) return { fee: 0, weight: 0, baseShippingFee: 0, urgentShippingFee: 0, area: 'outside_hcm' };
  const weight = getCartWeight(cart);
  const area = isHoChiMinhCity(city) ? 'in_hcm' : 'outside_hcm';
  const freeWeightLimit = area === 'in_hcm' ? SHIPPING_RULES.hcmFreeWeight : SHIPPING_RULES.otherFreeWeight;
  const overweight = Math.max(0, weight - freeWeightLimit);
  const extraWeightAfterFirstKg = Math.max(0, overweight - SHIPPING_STEP_WEIGHT);
  const extraStepFee = overweight > 0
    ? Math.ceil(extraWeightAfterFirstKg / SHIPPING_STEP_WEIGHT) * SHIPPING_RULES.extraKgFee
    : 0;
  const weightFee = overweight > 0 ? SHIPPING_RULES.firstKgFee + extraStepFee : 0;
  // Below the item-total threshold a flat fee replaces free shipping (same rule as the order Worker).
  const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);
  const smallOrderFee = getFreeshipGap(subtotal) > 0 ? SHIPPING_RULES.smallOrderFee : 0;
  const baseShippingFee = weightFee + smallOrderFee;
  const urgentShippingFee = deliveryMethod === 'express' ? SHIPPING_RULES.expressFee : 0;
  return {
    fee: baseShippingFee + urgentShippingFee,
    smallOrderFee,
    weight,
    area,
    freeWeightLimit,
    overweight,
    extraStepFee,
    baseShippingFee,
    urgentShippingFee,
  };
};

const CHECKOUT_AUTOCOMPLETE = { name: 'name', phone: 'tel', address: 'street-address', note: 'off' };

const FieldError = ({ message, id }) => (message
  ? <span id={id} style={coStyles.error} role="alert"><span style={coStyles.errorIcon} aria-hidden="true">!</span>{message}</span>
  : null);

const CheckoutField = ({ id, label, placeholder, form, setForm, errors, setErrors, type = 'text', multiline = false, onCommit, validate, prefix = null }) => {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    if (ref.current && ref.current !== document.activeElement) {
      ref.current.value = form[id] || '';
    }
  });

  // Sync on every change, not only on blur, so browser autofill of unfocused fields is kept.
  // While typing, an error already on screen is re-checked (so it clears as soon as the
  // value is right); a new error only appears when the field is left.
  const syncValue = (value, leaving = false) => {
    setForm(f => ({ ...f, [id]: value }));
    setErrors(er => ({ ...er, [id]: validate && (leaving || er[id]) ? validate(value) : '' }));
  };
  const commitValue = (value) => {
    const next = onCommit ? onCommit(value) : value;
    if (ref.current && next !== value) ref.current.value = next;
    syncValue(next, true);
  };
  const inputProps = {
    ref,
    id: `checkout-${id}`,
    name: id,
    'aria-invalid': errors[id] ? 'true' : undefined,
    'aria-describedby': errors[id] ? `checkout-${id}-error` : undefined,
    placeholder,
    autoComplete: CHECKOUT_AUTOCOMPLETE[id] || 'off',
    defaultValue: form[id] || '',
    onChange: e => syncValue(e.target.value),
    onBlur: e => commitValue(e.target.value),
  };

  return (
    <div style={coStyles.field}>
      <label style={coStyles.label} htmlFor={`checkout-${id}`}>{label}</label>
      {multiline
        ? <textarea
            {...inputProps}
            rows={2}
            style={{ ...coStyles.input, minHeight: 64, resize: 'vertical', borderColor: errors[id] ? 'var(--color-danger)' : 'var(--color-border-strong)' }}
          />
        : <div style={prefix ? coStyles.prefixRow : undefined}>{prefix}<input
            {...inputProps}
            style={{ ...coStyles.input, borderColor: errors[id] ? 'var(--color-danger)' : 'var(--color-border-strong)' }}
            type={type}
            inputMode={type === 'tel' ? 'tel' : undefined}
          /></div>
      }
      <FieldError id={`checkout-${id}-error`} message={errors[id]} />
    </div>
  );
};

const CheckoutSuggestField = ({ id, label, options, placeholder, form, setForm, errors, setErrors, disabled = false, onValueChange }) => {
  const ref = React.useRef(null);
  const [query, setQuery] = React.useState(form[id] || '');
  const [open, setOpen] = React.useState(false);

  const normalize = (value) => (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

  const optionSearchText = (option) => {
    if (option === 'TP.HCM') return 'tp.hcm tphcm hcm ho chi minh hồ chí minh sai gon sài gòn';
    return option;
  };

  const filteredOptions = query.trim()
    ? options.filter(option => normalize(optionSearchText(option)).includes(normalize(query))).slice(0, 8)
    : options.slice(0, 8);

  React.useLayoutEffect(() => {
    if (ref.current && ref.current !== document.activeElement) {
      ref.current.value = form[id] || '';
      setQuery(form[id] || '');
    }
  });

  // Typing updates the form immediately; dependants (district, ward) reset only when the committed value changes.
  const committed = React.useRef(form[id] || '');
  const syncValue = (value) => {
    setQuery(value);
    setForm(f => ({ ...f, [id]: value }));
    setErrors(er => ({ ...er, [id]: '' }));
    if (value === committed.current) return;
    committed.current = value;
    if (onValueChange) onValueChange(value);
  };
  const choose = (option) => {
    if (ref.current) ref.current.value = option;
    syncValue(option);
    setOpen(false);
  };

  return (
    <div style={coStyles.field}>
      <label style={coStyles.label} htmlFor={`checkout-${id}`}>{label}</label>
      <input
        ref={ref}
        id={`checkout-${id}`}
        aria-invalid={errors[id] ? 'true' : undefined}
        aria-describedby={errors[id] ? `checkout-${id}-error` : undefined}
        name={id}
        style={{ ...coStyles.input, background: disabled ? 'var(--color-background)' : '#fff', borderColor: errors[id] ? 'var(--color-danger)' : 'var(--color-border-strong)', cursor: disabled ? 'not-allowed' : 'text' }}
        type="text"
        defaultValue={form[id] || ''}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete="off"
        enterKeyHint="next"
        onFocus={() => setOpen(true)}
        onKeyDown={e => {
          if (e.key === 'Enter' && open && query.trim() && filteredOptions.length > 0) {
            e.preventDefault();
            choose(filteredOptions[0]);
          }
        }}
        onBlur={e => {
          // Snap "ha noi", "hcm", "q1"-style input to the listed spelling so region rules match.
          const typed = e.target.value.trim();
          const matched = matchAddressOption(typed, options);
          if (matched && ref.current) ref.current.value = matched;
          syncValue(matched || typed);
          setTimeout(() => setOpen(false), 120);
        }}
        onChange={e => {
          const value = e.target.value;
          setQuery(value);
          setForm(f => ({ ...f, [id]: value }));
          setErrors(er => ({ ...er, [id]: '' }));
        }}
      />
      {open && !disabled && filteredOptions.length > 0 && (
        <div style={coStyles.suggestBox}>
          {filteredOptions.map(option => (
            <button
              key={option}
              type="button"
              style={coStyles.suggestItem}
              onMouseDown={e => {
                e.preventDefault();
                choose(option);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      <FieldError id={`checkout-${id}-error`} message={errors[id]} />
    </div>
  );
};

// "Số nhà, tên đường" with suggestions: TP.HCM streets with their district, or a whole
// pasted address split into province/district/ward. Picking one fills those fields too.
const CheckoutAddressField = ({ form, setForm, errors, setErrors }) => {
  const ref = React.useRef(null);
  const [text, setText] = React.useState(form.address || '');
  const [open, setOpen] = React.useState(false);
  const [streets, setStreets] = React.useState(null);
  const [active, setActive] = React.useState(-1);

  React.useLayoutEffect(() => {
    if (ref.current && ref.current !== document.activeElement && ref.current.value !== (form.address || '')) {
      ref.current.value = form.address || '';
      setText(form.address || '');
    }
  });

  const parsed = parseFullAddress(text);
  const suggestions = [];
  if (parsed && parsed.address) {
    suggestions.push({ key: 'parsed', ...parsed, label: [parsed.address, parsed.ward, parsed.district, parsed.city].filter(Boolean).join(', ') });
  }
  if (!parsed && (!form.city || form.city === 'TP.HCM')) suggestions.push(...suggestHcmStreets(streets, text));

  const update = (value) => {
    setText(value);
    setForm(f => ({ ...f, address: value }));
    setErrors(er => ({ ...er, address: '' }));
  };

  const apply = (item) => {
    if (ref.current) ref.current.value = item.address;
    setText(item.address);
    setOpen(false);
    setActive(-1);
    setForm(f => {
      const city = item.city || f.city;
      const district = item.district || (item.city && item.city !== f.city ? '' : f.district);
      const keepWard = !item.ward && district === f.district && city === f.city;
      return { ...f, address: item.address, city, district, ward: item.ward || (keepWard ? f.ward : '') };
    });
    setErrors(er => ({ ...er, address: '', city: '', ward: '' }));
    // Next empty piece: the ward list of that district opens by itself.
    if (!item.ward) setTimeout(() => document.getElementById('checkout-ward')?.focus(), 60);
  };

  return (
    <div style={coStyles.field}>
      <label style={coStyles.label} htmlFor="checkout-address">Địa chỉ (số nhà, tên đường) *</label>
      <div style={{ position: 'relative' }}>
      <input
        ref={ref}
        id="checkout-address"
        aria-invalid={errors.address ? 'true' : undefined}
        aria-describedby={errors.address ? 'checkout-address-error' : undefined}
        name="address"
        type="text"
        defaultValue={form.address || ''}
        placeholder="Ví dụ: 173/5/19 Khuông Việt"
        autoComplete="street-address"
        enterKeyHint="next"
        style={{ ...coStyles.input, borderColor: errors.address ? 'var(--color-danger)' : 'var(--color-border-strong)' }}
        onFocus={() => {
          setOpen(true);
          loadHcmStreets().then(setStreets);
        }}
        onChange={e => {
          update(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={e => {
          if (!open || !suggestions.length) return;
          if (e.key === 'ArrowDown') { e.preventDefault(); setActive(i => Math.min(suggestions.length - 1, i + 1)); }
          if (e.key === 'ArrowUp') { e.preventDefault(); setActive(i => Math.max(-1, i - 1)); }
          if (e.key === 'Enter' && active >= 0) { e.preventDefault(); apply(suggestions[active]); }
          if (e.key === 'Escape') setOpen(false);
        }}
        onBlur={e => {
          // A pasted full address fills the other fields even if no suggestion was clicked.
          const whole = parseFullAddress(e.target.value);
          if (whole && whole.address && whole.city && !form.city) apply(whole);
          else update(e.target.value.trim());
          setTimeout(() => setOpen(false), 150);
        }}
      />
      {open && text.trim().length >= 2 && suggestions.length > 0 && (
        <div style={coStyles.suggestBox} role="listbox">
          <button type="button" style={{ ...coStyles.suggestItem, color: 'var(--color-text-muted)' }} onMouseDown={e => { e.preventDefault(); setOpen(false); }}>
            ✓ {text.trim()}
          </button>
          {suggestions.map((item, index) => (
            <button
              key={item.key}
              type="button"
              role="option"
              aria-selected={index === active}
              style={{ ...coStyles.suggestItem, background: index === active ? 'var(--color-primary-tint)' : '#fff' }}
              onMouseDown={e => { e.preventDefault(); apply(item); }}
            >
              {item.label}
            </button>
          ))}
          {suggestions.some(item => item.key !== 'parsed') && <div style={coStyles.suggestCredit}>Tên đường: © OpenStreetMap</div>}
        </div>
      )}
      </div>
      <div style={coStyles.fieldHint}>Gõ số nhà + tên đường rồi chọn gợi ý, hoặc dán nguyên địa chỉ (có phường, quận, tỉnh) để tự điền.</div>
      <FieldError id="checkout-address-error" message={errors.address} />
    </div>
  );
};

// One page, like a marketplace checkout: who/where on the left, the cart with pictures and
// the totals on the right, and a bar at the bottom whose "Đặt hàng" button sends the order
// straight away (no separate confirm step).
const CheckoutPage = ({ cart, setCart }) => {
  const isMobile = useIsMobile();
  const [placed, setPlaced] = React.useState(false);
  const [form, setForm] = React.useState(() => ({ salutation: '', name: '', phone: '', city: '', district: '', ward: '', address: '', note: '', ...loadCheckoutProfile() }));
  const [rememberProfile, setRememberProfile] = React.useState(true);
  const [deliveryMethod, setDeliveryMethod] = React.useState('standard');
  const [showNote, setShowNote] = React.useState(() => Boolean(form.note));
  const [errors, setErrors] = React.useState({});
  const [orderSending, setOrderSending] = React.useState(false);
  const [orderError, setOrderError] = React.useState('');
  const [orderReceipt, setOrderReceipt] = React.useState(null);
  const [showPerkBanner, setShowPerkBanner] = React.useState(() => {
    try { return sessionStorage.getItem('phuonglam-cart-perk-hidden') !== '1'; } catch { return true; }
  });

  const updateQty = (cartKey, delta) => setCart(prev => prev.map(item =>
    getCartItemKey(item) === cartKey ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  const removeItem = (cartKey) => setCart(prev => prev.filter(item => getCartItemKey(item) !== cartKey));

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemCount = cart.reduce((s, i) => s + i.qty, 0);
  const hasCandleCup = cart.some(item => item.categoryId === 'nen-ly');
  const canUseExpress = isHoChiMinhCity(form.city);
  const selectedDeliveryMethod = deliveryMethod;
  const deliveryMethodLabel = selectedDeliveryMethod === 'express' ? 'Hỏa tốc' : 'Giao thường';
  const deliveryNote = selectedDeliveryMethod === 'express'
    ? 'Hỏa tốc: giao trong 1 giờ, áp dụng cho địa chỉ nội thành TP.HCM.'
    : getStandardDeliveryNote(form.city);
  const savings = getCartSavings(cart);
  const shippingInfo = calculateShipping(cart, { city: form.city, deliveryMethod: selectedDeliveryMethod });
  const shipping = shippingInfo.fee;
  const voucher = voucherOff(subtotal, VOUCHERS);
  const nextVoucher = VOUCHERS.find(tier => tier.min > subtotal);
  const total = subtotal - voucher + shipping;
  const totalSaved = savings.saved + voucher;
  const savedPercent = Math.round((totalSaved / ((subtotal + savings.saved) || 1)) * 100);
  const freeshipGap = getFreeshipGap(subtotal);

  React.useEffect(() => {
    if (!canUseExpress && deliveryMethod === 'express') setDeliveryMethod('standard');
  }, [canUseExpress, deliveryMethod]);

  const validate = () => {
    const e = {};
    const phone = normalizePhone(form.phone);
    const city = matchAddressOption(form.city, PROVINCE_OPTIONS);
    if (!form.name.trim()) e.name = 'Vui lòng nhập họ tên';
    if (!isValidPhone(phone)) e.phone = phoneError(phone) || 'Vui lòng nhập số điện thoại';
    if (!form.address.trim()) e.address = 'Vui lòng nhập số nhà, tên đường';
    if (!form.city.trim()) e.city = 'Chọn tỉnh/thành phố';
    else if (!city) e.city = 'Chọn trong danh sách gợi ý';
    if (!form.ward.trim()) e.ward = 'Chọn phường/xã';
    setForm(f => ({ ...f, phone: isValidPhone(phone) ? phone : f.phone, city: city || f.city }));
    setErrors(e);
    const firstError = ['name', 'phone', 'address', 'city', 'ward'].find(key => e[key]);
    if (firstError) {
      const field = document.getElementById(`checkout-${firstError}`);
      if (field) {
        field.scrollIntoView({ behavior: 'smooth', block: 'center' });
        field.focus({ preventScroll: true });
      }
    }
    return !firstError;
  };

  const saveCheckoutProfile = () => {
    if (!rememberProfile) {
      try { localStorage.removeItem(CHECKOUT_PROFILE_KEY); } catch {}
      return;
    }
    const profile = Object.fromEntries(CHECKOUT_PROFILE_FIELDS.map(key => [key, String(form[key] || '').trim()]));
    safeSetLocalStorage(CHECKOUT_PROFILE_KEY, JSON.stringify(profile));
  };

  const fullAddress = [form.address, form.ward, form.district, form.city].filter(Boolean).join(', ');
  const districtOptions = form.city ? Object.keys(OLD_ADDRESS_OPTIONS[form.city] || {}) : [];
  const wardOptions = form.city ? ((OLD_ADDRESS_OPTIONS[form.city] || {})[form.district] || []) : [];

  const buildOrderPayload = () => ({
    customerName: form.name.trim(),
    salutation: form.salutation || '',
    phone: normalizePhone(form.phone),
    address: fullAddress,
    note: showNote ? form.note.trim() : '',
    city: form.city,
    district: form.district,
    ward: form.ward,
    deliveryMethod: deliveryMethodLabel,
    deliveryNote,
    subtotal,
    voucher,
    shipping,
    total,
    weight: shippingInfo.weight,
    source: 'phuonglam.com',
    visit: readVisitSource(),
    createdAt: new Date().toISOString(),
    items: cart.map(item => ({
      id: item.id,
      sku: item.sku || '',
      variantId: item.selectedVariant?.id || '',
      name: item.selectedVariant?.name ? `${item.name} - ${item.selectedVariant.name}` : item.name,
      productName: item.name,
      variantName: item.selectedVariant?.name || '',
      qty: item.qty,
      price: item.price,
      total: item.price * item.qty,
      weight: item.weight || null,
    })),
  });

  const placeOrder = async () => {
    if (orderSending || !cart.length) return;
    setOrderError('');
    if (!validate()) return;
    setOrderSending(true);
    try {
      const response = await fetch(ORDER_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildOrderPayload()),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok === false) throw new Error(result.error || 'Không gửi được đơn hàng');
      setOrderReceipt({
        reference: result.orderId || result.order?.id || result.id || '',
        items: cart.map(item => ({ ...item })),
        subtotal,
        voucher,
        shipping,
        total,
      });
      saveCheckoutProfile();
      setPlaced(true);
      setCart([]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Order webhook failed', error);
      setOrderError('Chưa gửi được đơn. Vui lòng thử lại hoặc gọi/Zalo 0773829593.');
    } finally {
      setOrderSending(false);
    }
  };

  // SUCCESS
  if (placed) return (
    <div className="pl-enter" style={coStyles.message}>
      <div style={coStyles.successIcon}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></div>
      <h1 style={coStyles.messageTitle}>Đặt hàng thành công!</h1>
      <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: 8 }}>
        Cảm ơn <strong>{[form.salutation, form.name].filter(Boolean).join(' ')}</strong>! Đơn hàng của bạn đã được tiếp nhận.
      </p>
      <p style={{ color: 'var(--color-text-muted)', fontSize: 15 }}>
        Chúng tôi sẽ liên hệ xác nhận qua số <strong>{form.phone}</strong> trong vòng 30 phút.
      </p>
      {orderReceipt && (
        <div style={coStyles.receipt}>
          {orderReceipt.reference && <div style={{ fontWeight: 600, color: 'var(--color-primary)', marginBottom: 14 }}>Mã đơn: {orderReceipt.reference}</div>}
          {orderReceipt.items.map(item => (
            <div key={getCartItemKey(item)} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <ImgPlaceholder label={item.name} w={64} h={64} bg="#f0f5ef" style={{ borderRadius: 'var(--radius-md)' }} src={item.selectedVariant?.image || getProductDisplayImage(item)} responsiveSizes="64px" />
                <span aria-label={`Số lượng ${item.qty}`} style={{ position: 'absolute', top: -6, right: -6, minWidth: 22, height: 22, padding: '0 6px', borderRadius: 11, background: 'var(--color-primary)', color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' }}>×{item.qty}</span>
              </div>
              <div style={{ flex: 1, minWidth: 0, fontSize: 14.5, lineHeight: 1.45 }}>
                <div style={{ ...coStyles.clip, fontWeight: 500 }}>{item.name}</div>
                {item.selectedVariant?.name && <div style={{ ...coStyles.clip, color: 'var(--color-text-muted)', fontSize: 13 }}>{item.selectedVariant.name}</div>}
              </div>
              <strong style={{ fontSize: 14.5, fontWeight: 600, flexShrink: 0 }}>{vnd(item.price * item.qty)}</strong>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--color-border)', marginTop: 12, paddingTop: 14, fontSize: 15 }}>
            <div style={coStyles.receiptRow}><span>Tạm tính</span><span>{vnd(orderReceipt.subtotal)}</span></div>
            {orderReceipt.voucher > 0 && <div style={coStyles.receiptRow}><span>Voucher</span><span>−{vnd(orderReceipt.voucher)}</span></div>}
            <div style={coStyles.receiptRow}><span>Vận chuyển</span><span>{orderReceipt.shipping === 0 ? 'Miễn phí' : vnd(orderReceipt.shipping)}</span></div>
            <div style={{ ...coStyles.receiptRow, marginBottom: 0, color: 'var(--color-primary)', fontWeight: 600 }}><span>Tổng cộng</span><span>{vnd(orderReceipt.total)}</span></div>
          </div>
        </div>
      )}
      <a href="/" className="pl-btn-primary" style={cartStyles.ctaBtn}>Tiếp tục mua sắm</a>
    </div>
  );

  if (!cart.length) return (
    <div className="pl-enter" style={coStyles.message}>
      <div style={{ marginBottom: 16, color: 'var(--color-primary)', display: 'flex', justifyContent: 'center' }}><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
      <h1 style={coStyles.messageTitle}>Giỏ hàng trống</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 28 }}>Hãy thêm sản phẩm yêu thích vào giỏ nhé!</p>
      <a href="/" className="pl-btn-primary" style={cartStyles.ctaBtn}>Tiếp tục mua sắm</a>
    </div>
  );

  const infoCard = (
    <section style={coStyles.formCard} aria-labelledby="checkout-info-title">
      <h2 id="checkout-info-title" style={coStyles.bigTitle}>Thông tin của bạn</h2>
      <div style={isMobile ? undefined : coStyles.fieldPair}>
        <CheckoutField
          id="name" label="Họ tên *" placeholder="Nhập họ tên của bạn" form={form} setForm={setForm} errors={errors} setErrors={setErrors}
          prefix={(
            <select aria-label="Danh xưng" value={form.salutation || ''} onChange={e => setForm(f => ({ ...f, salutation: e.target.value }))} style={coStyles.salutation}>
              <option value="">Anh/Chị</option>
              <option value="Anh">Anh</option>
              <option value="Chị">Chị</option>
            </select>
          )}
        />
        <CheckoutField id="phone" label="Số điện thoại *" placeholder="Nhập số điện thoại" type="tel" validate={phoneError} onCommit={value => (isValidPhone(value) ? normalizePhone(value) : value)} form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
      </div>
      <CheckoutAddressField form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
      <div style={isMobile ? undefined : coStyles.fieldTriple}>
        <CheckoutSuggestField id="city" label="Tỉnh/Thành phố *" options={PROVINCE_OPTIONS} placeholder="Chọn tỉnh/thành phố" form={form} setForm={setForm} errors={errors} setErrors={setErrors} onValueChange={() => setForm(f => ({ ...f, district: '', ward: '' }))} />
        <CheckoutSuggestField id="district" label="Quận/Huyện" options={districtOptions} placeholder={form.city ? 'Chọn quận/huyện' : 'Chọn tỉnh trước'} disabled={!form.city} form={form} setForm={setForm} errors={errors} setErrors={setErrors} onValueChange={() => setForm(f => ({ ...f, ward: '' }))} />
        <CheckoutSuggestField id="ward" label="Phường/Xã *" options={wardOptions} placeholder={form.city ? 'Chọn phường/xã' : 'Chọn tỉnh trước'} disabled={!form.city} form={form} setForm={setForm} errors={errors} setErrors={setErrors} />
      </div>

      <div style={coStyles.field}>
        <label style={coStyles.label}>Vận chuyển</label>
        <div style={coStyles.shippingOptions}>
          <button type="button" style={{ ...coStyles.shippingOption, ...(selectedDeliveryMethod === 'standard' ? coStyles.shippingOptionActive : {}) }} aria-pressed={selectedDeliveryMethod === 'standard'} onClick={() => setDeliveryMethod('standard')}>
            <span style={coStyles.shippingTitle}>Giao thường</span>
            <span style={coStyles.shippingDesc}>{getStandardDeliveryNote(form.city)}</span>
          </button>
          {canUseExpress && (
            <button type="button" style={{ ...coStyles.shippingOption, ...(selectedDeliveryMethod === 'express' ? coStyles.shippingOptionActive : {}) }} aria-pressed={selectedDeliveryMethod === 'express'} onClick={() => setDeliveryMethod('express')}>
              <span style={coStyles.shippingTitle}>Hỏa tốc</span>
              <span style={coStyles.shippingDesc}>Nhận trong 1 giờ · +{vnd(SHIPPING_RULES.expressFee)}</span>
            </button>
          )}
        </div>
        {!canUseExpress && <div style={coStyles.fieldHint}>Hỏa tốc trong 1 giờ chỉ áp dụng cho địa chỉ TP.HCM.</div>}
      </div>

      <label style={coStyles.rememberRow}>
        <input type="checkbox" checked={showNote} onChange={e => setShowNote(e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
        <span>Ghi chú khác</span>
      </label>
      {showNote && <CheckoutField id="note" label="Ghi chú" placeholder="Ví dụ: giao giờ hành chính, gọi trước khi giao…" multiline form={form} setForm={setForm} errors={errors} setErrors={setErrors} />}
      <label style={coStyles.rememberRow}>
        <input type="checkbox" checked={rememberProfile} onChange={e => setRememberProfile(e.target.checked)} style={{ accentColor: 'var(--color-primary)' }} />
        <span>Lưu thông tin trên máy này cho lần đặt sau</span>
      </label>
    </section>
  );

  const paymentCard = (
    <section style={coStyles.formCard} aria-labelledby="checkout-pay-title">
      <h2 id="checkout-pay-title" style={coStyles.bigTitle}>Phương thức thanh toán</h2>
      <label style={coStyles.payChoice}>
        <input type="radio" name="pay" checked readOnly style={{ accentColor: 'var(--color-primary)', width: 18, height: 18 }} />
        <span style={coStyles.payIcon}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg></span>
        <span><strong style={{ fontWeight: 600 }}>Thanh toán khi nhận hàng (COD)</strong><br /><span style={{ fontSize: 14, color: 'var(--color-text-muted)' }}>Kiểm tra hàng rồi mới trả tiền</span></span>
      </label>
    </section>
  );

  const cartCard = (
    <section style={coStyles.formCard} aria-labelledby="checkout-cart-title">
      <h2 id="checkout-cart-title" style={coStyles.bigTitle}>Giỏ hàng <span style={coStyles.countNote}>({itemCount})</span></h2>
      {showPerkBanner && (
        <div style={cartStyles.perkBanner} role="note">
          <span style={cartStyles.perkIcon} aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>
          <span style={{ flex: 1 }}>
            {freeshipGap > 0 ? `Mua thêm ${vnd(freeshipGap)} để được freeship` : `Đơn của bạn được freeship`} · Đổi trả trong 7 ngày
          </span>
          <button type="button" style={cartStyles.perkClose} aria-label="Ẩn thông báo" onClick={() => {
            setShowPerkBanner(false);
            try { sessionStorage.setItem('phuonglam-cart-perk-hidden', '1'); } catch { /* storage off */ }
          }}>×</button>
        </div>
      )}
      {VOUCHERS.length > 0 && (
        <div className="pl-voucher" role="note" aria-label="Voucher giảm giá">
          <div className="pl-voucher-text">
            {voucher > 0 && <strong>Đã giảm {vnd(voucher)}</strong>}
            {nextVoucher
              ? <span>Mua thêm <b>{vnd(nextVoucher.min - subtotal)}</b> để được giảm <b>{vnd(nextVoucher.off)}</b></span>
              : <span>Đơn đã được mức voucher cao nhất</span>}
          </div>
          <div className="pl-voucher-bar" aria-hidden="true"><i style={{ width: `${nextVoucher ? Math.round((subtotal / nextVoucher.min) * 100) : 100}%` }} /></div>
          <ul>
            {VOUCHERS.map(tier => (
              <li key={tier.min} className={tier.off === voucher ? 'on' : ''}><b>Giảm {vnd(tier.off)}</b><span>đơn từ {vnd(tier.min)}</span></li>
            ))}
          </ul>
        </div>
      )}
      {cart.map(item => {
        const itemKey = getCartItemKey(item);
        const original = Number(item.originalPrice) || 0;
        return (
          <div key={itemKey} style={coStyles.cartItem}>
            <a href={productUrl(item)} style={{ flexShrink: 0 }}>
              <ImgPlaceholder label={item.name} w={isMobile ? 76 : 96} h={isMobile ? 76 : 96} bg="#f0f5ef" style={{ borderRadius: 'var(--radius-md)' }} src={item.selectedVariant?.image || getProductDisplayImage(item)} responsiveSizes="96px" />
            </a>
            <div style={coStyles.cartItemBody}>
              <div style={coStyles.cartItemTop}>
                <a href={productUrl(item)} style={coStyles.cartItemName}>{item.name}</a>
                <div style={coStyles.cartItemPrice}>
                  {vnd(item.price * item.qty)}
                  {original > item.price && <div style={cartStyles.oldPrice}>{vnd(original * item.qty)}</div>}
                </div>
              </div>
              {item.selectedVariant && <span style={coStyles.variantChip}>{item.selectedVariant.name}</span>}
              <div style={coStyles.cartItemActions}>
                <div style={cartStyles.qtyControl}>
                  <button type="button" style={cartStyles.qtyBtn} onClick={() => updateQty(itemKey, -1)} aria-label="Giảm số lượng">−</button>
                  <span style={cartStyles.qtyNum}>{item.qty}</span>
                  <button type="button" style={cartStyles.qtyBtn} onClick={() => updateQty(itemKey, +1)} aria-label="Tăng số lượng">+</button>
                </div>
                <button type="button" style={coStyles.removeLink} onClick={() => removeItem(itemKey)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>Xóa</button>
              </div>
            </div>
          </div>
        );
      })}
      {hasCandleCup && <div style={coStyles.fieldHint}>Nến ly giao toàn quốc. Hỏa tốc trong 1 giờ áp dụng tại nội thành TP.HCM.</div>}
    </section>
  );

  const summaryCard = (
    <section style={coStyles.formCard} aria-labelledby="checkout-sum-title">
      <h2 id="checkout-sum-title" style={coStyles.bigTitle}>Tóm tắt đơn hàng</h2>
      <div style={coStyles.summaryRow}>
        <span>Tạm tính</span>
        <span style={{ textAlign: 'right' }}>{vnd(subtotal)}{savings.saved > 0 && <span style={cartStyles.savedNote}>(tiết kiệm {shortVnd(savings.saved)})</span>}</span>
      </div>
      {voucher > 0 && (
        <div style={coStyles.summaryRow}>
          <span>Voucher đơn từ {vnd(VOUCHERS.filter(tier => tier.min <= subtotal).pop().min)}</span>
          <span style={{ color: 'var(--color-primary)' }}>−{vnd(voucher)}</span>
        </div>
      )}
      <div style={coStyles.summaryRow}>
        <span>Phí giao hàng</span>
        <span style={{ color: shipping === 0 ? 'var(--color-primary)' : 'inherit' }}>{shipping === 0 ? 'Miễn phí' : vnd(shipping)}</span>
      </div>
      <div style={{ ...coStyles.fieldHint, marginBottom: 12 }}>{deliveryMethodLabel} · {deliveryNote}</div>
      <div style={cartStyles.totalBox}>
        <span>Tổng cộng</span>
        <span style={{ textAlign: 'right' }}>
          <span style={{ color: 'var(--color-primary)', fontSize: 21 }}>{vnd(total)}</span>
          {savedPercent > 0 && <span style={cartStyles.percentNote}>(Giảm {savedPercent}% so với giá gốc)</span>}
        </span>
      </div>
    </section>
  );

  return (
    <div style={coStyles.page}>
      <h1 style={coStyles.pageTitle}>Đặt hàng</h1>
      {isMobile ? (
        <div className="pl-enter" style={coStyles.column}>{cartCard}{infoCard}{paymentCard}{summaryCard}</div>
      ) : (
        <div className="pl-enter" style={coStyles.onePage}>
          <div style={coStyles.column}>{infoCard}{paymentCard}</div>
          <div style={coStyles.column}>{cartCard}{summaryCard}</div>
        </div>
      )}

      <div className="pl-order-bar" style={coStyles.orderBar} role="region" aria-label="Đặt hàng">
        <div style={coStyles.orderBarInner}>
          {(orderError || Object.values(errors).some(Boolean)) && (
            <div style={coStyles.orderBarError}>{orderError || 'Vui lòng kiểm tra lại thông tin giao hàng.'}</div>
          )}
          <div style={coStyles.orderBarTotal}>
            <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.3, color: 'var(--color-primary)', fontVariantNumeric: 'tabular-nums' }}>{vnd(total)}</div>
            {totalSaved > 0 && <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>Tiết kiệm {vnd(totalSaved)}</div>}
          </div>
          <button type="button" className="pl-btn-primary" style={{ ...coStyles.orderBarBtn, opacity: orderSending ? 0.7 : 1, cursor: orderSending ? 'wait' : 'pointer' }} onClick={placeOrder} disabled={orderSending} aria-busy={orderSending}>
            {orderSending ? 'Đang gửi…' : 'Đặt hàng'}
          </button>
        </div>
      </div>
    </div>
  );
};

const coStyles = {
  page: { maxWidth: 1240, margin: '0 auto', padding: 'clamp(24px, 4vw, 48px) clamp(12px, 3vw, 28px) 48px', boxSizing: 'border-box' },
  pageTitle: { fontSize: 'clamp(28px, 3.4vw, 44px)', fontWeight: 600, letterSpacing: '-.03em', lineHeight: 1.18, color: 'var(--color-text)', marginBottom: 'clamp(18px, 3vw, 32px)' },
  message: { maxWidth: 540, margin: '0 auto', padding: 'clamp(48px, 8vw, 88px) 20px 48px', textAlign: 'center', boxSizing: 'border-box' },
  messageTitle: { fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: 600, letterSpacing: '-.025em', lineHeight: 1.2, color: 'var(--color-text)', marginBottom: 12 },
  onePage: { display: 'grid', gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 1fr)', gap: 24, alignItems: 'start' },
  column: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 20, alignContent: 'start' },
  formCard: { background: '#fff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 'clamp(18px, 2.4vw, 30px) clamp(16px, 2.4vw, 30px)' },
  bigTitle: { fontSize: 21, fontWeight: 600, letterSpacing: '-.015em', color: 'var(--color-text)', margin: '0 0 18px' },
  countNote: { fontSize: 16, color: 'var(--color-text-muted)', fontWeight: 400 },
  fieldPair: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', columnGap: 14 },
  fieldTriple: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', columnGap: 12 },
  field: { marginBottom: 18, position: 'relative', minWidth: 0 },
  label: { display: 'block', fontSize: 14, fontWeight: 500, color: 'var(--color-text)', marginBottom: 6 },
  input: { ...ui.input, transition: 'border-color .2s' },
  prefixRow: { display: 'flex', gap: 8 },
  salutation: { flex: '0 0 98px', border: '1px solid var(--color-border-strong)', borderRadius: 'var(--radius-sm)', padding: '0 8px', fontSize: 16, background: '#fff', color: 'var(--color-text)', fontFamily: 'inherit' },
  suggestBox: { position: 'absolute', left: 0, right: 0, top: '100%', zIndex: 10, marginTop: 6, background: '#fff', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', overflow: 'hidden' },
  suggestItem: { display: 'block', width: '100%', minHeight: 44, border: 'none', background: '#fff', textAlign: 'left', padding: '10px 14px', fontSize: 15, color: 'var(--color-text)', cursor: 'pointer', fontFamily: 'inherit' },
  suggestCredit: { fontSize: 12, color: 'var(--color-price-old)', padding: '6px 14px', textAlign: 'right' },
  shippingOptions: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 },
  shippingOption: { border: '1px solid var(--color-border)', background: '#fff', borderRadius: 'var(--radius-md)', padding: '12px 14px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' },
  shippingOptionActive: { borderColor: 'var(--color-primary)', boxShadow: 'inset 0 0 0 1px var(--color-primary)' },
  shippingTitle: { display: 'block', color: 'var(--color-text)', fontSize: 15, fontWeight: 600, marginBottom: 4 },
  shippingDesc: { display: 'block', color: 'var(--color-text-muted)', fontSize: 13, lineHeight: 1.5 },
  rememberRow: { display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, fontSize: 14, color: 'var(--color-text-muted)', cursor: 'pointer' },
  payChoice: { display: 'flex', alignItems: 'center', gap: 14, border: '1px solid var(--color-primary)', boxShadow: 'inset 0 0 0 1px var(--color-primary)', borderRadius: 'var(--radius-md)', padding: '14px 16px', lineHeight: 1.5 },
  payIcon: { display: 'flex', color: 'var(--color-primary)', flexShrink: 0 },
  error: { fontSize: 13, color: 'var(--color-danger)', marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 },
  errorIcon: { width: 16, height: 16, borderRadius: '50%', background: 'var(--color-danger)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  fieldHint: { fontSize: 13, color: 'var(--color-text-muted)', marginTop: 6, lineHeight: 1.5 },
  cartItem: { display: 'flex', gap: 14, padding: '16px 0', borderBottom: '1px solid var(--color-border)' },
  cartItemBody: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 8 },
  cartItemTop: { display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' },
  cartItemName: { fontSize: 15.5, fontWeight: 500, color: 'var(--color-text)', textDecoration: 'none', lineHeight: 1.4 },
  cartItemPrice: { fontSize: 16, fontWeight: 600, color: 'var(--color-text)', textAlign: 'right', whiteSpace: 'nowrap' },
  variantChip: { fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.4 },
  cartItemActions: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  removeLink: { border: 0, background: 'none', color: 'var(--color-text-muted)', fontSize: 14, cursor: 'pointer', minHeight: 44, padding: '0 8px', display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 'var(--radius-sm)' },
  summaryRow: { display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 15, color: 'var(--color-text-muted)', marginBottom: 10 },
  // Below the sticky header (z-index 20) so the phone menu covers it.
  orderBar: { position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 15, background: '#fff', borderTop: '1px solid var(--color-border)', paddingBottom: 'env(safe-area-inset-bottom)' },
  orderBarInner: { maxWidth: 1240, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px 18px', padding: '10px clamp(12px, 3vw, 28px)', flexWrap: 'wrap', boxSizing: 'border-box' },
  orderBarTotal: { textAlign: 'right', marginLeft: 'auto' },
  orderBarBtn: { ...ui.btn, ...ui.primary, minHeight: 52, minWidth: 160, padding: '0 32px' },
  orderBarError: { flexBasis: '100%', color: 'var(--color-danger)', fontSize: 14, textAlign: 'right' },
  receipt: { textAlign: 'left', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '18px', margin: '28px 0 24px' },
  receiptRow: { display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 6 },
  clip: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  successIcon: { width: 64, height: 64, border: '1.5px solid var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)', margin: '0 auto 24px' },
};

// The homepage, header and footer are static HTML from tools/build_static_site.js; React only runs the
// cart/checkout page, the search box and the shipping popup.
const App = () => {
  const [cart, setCart] = React.useState(() => {
    try { return repriceCart(JSON.parse(localStorage.getItem('phuonglam-cart'))); } catch { return []; }
  });

  React.useEffect(() => {
    safeSetLocalStorage('phuonglam-cart', JSON.stringify(cart));
    window.PhuongLamStaticCart?.updateCartCount();
  }, [cart]);

  React.useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== 'phuonglam-cart') return;
      try {
        const nextCart = JSON.parse(event.newValue || '[]');
        setCart(repriceCart(nextCart));
      } catch {
        setCart([]);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  if (queryFlag('checkout') || queryFlag('cart')) return <main><CheckoutPage cart={cart} setCart={setCart} /></main>;
  return (
    <>
      {queryFlag('search') && <SearchBox />}
      <ShippingPromotion />
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
