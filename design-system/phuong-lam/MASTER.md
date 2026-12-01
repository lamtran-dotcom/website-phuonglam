# Design System Master File — Phương Lâm

> **LOGIC:** When building a specific page, first check `design-system/phuong-lam/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file. If not, follow the rules below.

**Status:** Approved 2026-11-30 and applied on branch `ui-upgrade/2026-11-30` (tokens live in `assets/css/tokens.css`).
**Owner answers (2026-11-30):** no stock field (keep "Còn hàng"); **Be Vietnam Pro only, no Lora**; header shrink approved; proposal files committed, `design-system/` kept off the public site.
**Generated:** 2026-11-30 with `ui-ux-pro-max` 2.15.0 (`--design-system -p "Phuong Lam" --variance 3 --motion 3 --density 5`), then curated.
**Category:** E-commerce — natural home fragrance (tealight candles, herbal smoke blends, clay burners, aromatic wood).
**Raw skill output:** `skill-raw-output.md` (kept unchanged for reference).

### What was kept from the skill, what was replaced

| Skill output | Decision | Reason |
|---|---|---|
| Pattern "Feature-Rich Showcase", strong CTA repetition | Kept | Fits a shop: one message per card, CTA after each block. |
| Spacing scale (density 5), shadow levels | Kept, shadows warmed | Same steps; shadow tint uses the text colour instead of pure black. |
| Pre-delivery checklist, anti-patterns (emoji icons, invisible focus, low contrast) | Kept | All apply. |
| Motion: subtle (200–250 ms, small fades) | Kept, **without GSAP** | Site has no GSAP; CSS transitions are enough. No new dependency. |
| Style "Minimalism & Swiss" (best for enterprise/SaaS) | **Replaced** by skill style `nature-distilled` | Skill's own style search ranks Nature Distilled first for "artisan goods, home decor, wellness, organic". Matches clay burners, herbs, candles. |
| Palette emerald `#059669` + black text on buttons, orange `#EA580C` CTA | **Replaced** | Logo and 2 years of brand use are clover green `#318223`. Black text on green buttons reads poorly. Orange CTA would compete with the green brand. |
| Fonts Rubik + Nunito Sans | **Replaced** | Rubik has **no Vietnamese subset** (skill's google-fonts data: latin, cyrillic, hebrew only) — diacritics would fall back to another font. |

---

## Global Rules

### Style: Nature Distilled (adapted for e-commerce)

Warm cream page background, white product surfaces, clover green for brand and actions, terracotta (clay) only for sale signals. Soft natural shadows, rounded but not bubbly. **No grain/texture overlays** (perf cost, lowers text contrast). Product photos carry the warmth; the UI stays calm so **price and the buy button are the loudest things on every product view**.

### Color Palette

| Role | Hex | CSS Variable | Contrast (WCAG) |
|------|-----|--------------|-----------------|
| Primary (brand, CTA fill) | `#318223` | `--color-primary` | white text on it 4.83 ✓ AA |
| Primary hover / pressed | `#225A1A` | `--color-primary-strong` | white text on it 8.25 ✓ |
| Primary tint (chips, selected option bg) | `#EAF4E7` | `--color-primary-tint` | `#225A1A` on it 7.30 ✓ |
| On primary | `#FFFFFF` | `--color-on-primary` | — |
| Price | `#225A1A` | `--color-price` | on white 8.25 ✓ |
| Old (struck) price | `#6B7468` | `--color-price-old` | on white 4.86 ✓ (was `#aaa` 2.32 ✗) |
| Sale / discount (terracotta) | `#A8482A` | `--color-sale` | white on it 5.79 ✓ (was `#E84848` 3.85 ✗) |
| Background (page) | `#FAF7F0` | `--color-background` | — |
| Surface (cards, panels) | `#FFFFFF` | `--color-surface` | — |
| Text | `#1F2A1F` | `--color-text` | on cream 13.93, on white 14.90 ✓ |
| Muted text | `#5B6657` | `--color-text-muted` | on white 6.03, on cream 5.64 ✓ (was `#777` 4.48 ✗) |
| Border (decorative) | `#E4DFD3` | `--color-border` | decorative only |
| Field border | `#8A8F86` | `--color-border-strong` | on white 3.31 ✓ (≥3:1 for UI parts) |
| Rating star | `#B7791F` | `--color-star` | on white 3.64 ✓ (non-text ≥3:1; was `#F5A623` 2.03 ✗) |
| Danger / error | `#B42318` | `--color-danger` | on white 6.57 ✓ |
| Focus ring | `#225A1A` + 2px white offset | `--color-ring` | visible on white, cream and green |

Footer stays dark green `#1A2E19`; its small text must use `#C9D6C6` or lighter (≥4.5:1). Current `#6A7D69` is 3.28 ✗.

### Typography

- **Body, UI, prices, buttons:** Be Vietnam Pro (already loaded on the homepage; designed for Vietnamese; skill data: subsets latin, latin-ext, vietnamese). Weights 400, 500, 600, 700, 800 only.
- **Headings:** also Be Vietnam Pro (700/800). Owner chose one font for the whole site: simpler and lighter. (Lora 600 was the skill's wellness heading option; not used.)
- **Load once on every page** (homepage today, static pages currently fall back to `system-ui`):

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap&subset=vietnamese" />
```

**Type scale** (6 steps + display; today the homepage uses 13 sizes from 10 to 52 px):

| Token | Size / line-height | Use |
|---|---|---|
| `--text-xs` | 12 / 16 | badges, legal — never smaller |
| `--text-sm` | 14 / 20 | meta, breadcrumb, helper text |
| `--text-base` | 16 / 24 | body, inputs (16 avoids iOS zoom) |
| `--text-lg` | 18 / 26 | card price, section intro |
| `--text-xl` | 22 / 30 | H3, card titles on desktop |
| `--text-2xl` | 28 / 36 | H2, product page price |
| `--text-3xl` | 36 / 44 | H1 (mobile 28 / 36) |

Prices use `font-variant-numeric: tabular-nums` and weight 800.

### Spacing Variables (density 5 — standard)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` | tight gaps |
| `--space-sm` | `8px` | icon gaps, chip gaps |
| `--space-md` | `16px` | card padding (mobile), field gaps |
| `--space-lg` | `24px` | card padding (desktop), section inner |
| `--space-xl` | `32px` | between blocks |
| `--space-2xl` | `48px` | section margins |
| `--space-3xl` | `64px` | hero padding (desktop) |

### Radius

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | `8px` | inputs, small buttons, thumbnails |
| `--radius-md` | `12px` | buttons, product cards, images |
| `--radius-lg` | `16px` | panels, modals, checkout blocks |
| `--radius-pill` | `999px` | chips, badges, cart count |

### Shadow Depths (warm, text-tinted)

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(31,42,31,.06)` | inputs, chips |
| `--shadow-md` | `0 4px 12px rgba(31,42,31,.08)` | cards at rest |
| `--shadow-lg` | `0 12px 32px rgba(31,42,31,.12)` | dropdowns, mini-cart, hovered card |
| `--shadow-xl` | `0 24px 48px rgba(31,42,31,.16)` | modals, bottom sheets |

### Icons

Lucide (MIT) as inline SVG, 1.75–2px stroke, 20/24 px. The site's current SVGs are Feather-style (Lucide is the Feather fork), so the look stays the same. **Replace emoji icons** (🛒 🗑 🚚 ✓ in `assets/js/app.jsx`). Icon-only buttons need `aria-label`; decorative icons `aria-hidden="true"`.

### Motion

150–250 ms `ease-out` on hover/press/open; exit faster than enter. Only `transform` and `opacity`. Everything off under `prefers-reduced-motion: reduce` (the seasonal snowfall already obeys this). No scroll-reveal that hides SEO content without JS.

---

## Component Specs

### Buttons

```css
.btn { min-height: 48px; padding: 0 20px; border-radius: var(--radius-md); font: 700 16px/1 var(--font-body);
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer;
  transition: background-color .2s ease-out, box-shadow .2s ease-out, transform .15s ease-out; }
.btn:focus-visible { outline: 2px solid var(--color-ring); outline-offset: 2px; }
.btn:active { transform: translateY(1px); }
.btn[disabled], .btn[aria-disabled="true"] { opacity: .5; cursor: not-allowed; }

/* Mua ngay / Đặt hàng — the one loudest button on a screen */
.btn-primary { background: var(--color-primary); color: var(--color-on-primary); border: 0; }
.btn-primary:hover { background: var(--color-primary-strong); }

/* Thêm vào giỏ — strong but second */
.btn-secondary { background: var(--color-surface); color: var(--color-primary-strong); border: 2px solid var(--color-primary); }
.btn-secondary:hover { background: var(--color-primary-tint); }

/* Text actions (Xóa, Xem tất cả) */
.btn-ghost { background: transparent; color: var(--color-text); border: 0; min-height: 44px; padding: 0 12px; }
```

### Product card

```css
.product-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-md);
  overflow: hidden; box-shadow: var(--shadow-md); transition: box-shadow .2s ease-out, transform .2s ease-out; }
.product-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-2px); }
.product-card img { aspect-ratio: 1 / 1; width: 100%; object-fit: cover; }   /* fixed ratio: no layout shift */
.product-card .name { font: 600 15px/1.35 var(--font-body); color: var(--color-text); -webkit-line-clamp: 2; }
.product-card .price { font: 800 18px/1.2 var(--font-body); color: var(--color-price); font-variant-numeric: tabular-nums; }
.product-card .price-old { font: 500 14px/1.2 var(--font-body); color: var(--color-price-old); text-decoration: line-through; }
```

Card content order: image (with sale badge top-left) → name (2 lines) → price + old price → rating/sold (if data) → quick add button (44px).

### Badges

```css
.badge { display: inline-flex; align-items: center; min-height: 22px; padding: 2px 8px; border-radius: var(--radius-pill);
  font: 700 12px/1 var(--font-body); }
.badge-sale { background: var(--color-sale); color: #fff; }          /* -32% */
.badge-brand { background: var(--color-primary-tint); color: var(--color-primary-strong); } /* Bán chạy, Mới */
.badge-muted { background: #EFEDE6; color: var(--color-text-muted); } /* Hết hàng */
```

### Inputs

```css
.field label { display: block; font: 600 14px/20px var(--font-body); color: var(--color-text); margin-bottom: 6px; }
.input { width: 100%; min-height: 48px; padding: 12px 14px; border: 1.5px solid var(--color-border-strong);
  border-radius: var(--radius-sm); font: 400 16px/24px var(--font-body); background: #fff; }
.input:focus-visible { border-color: var(--color-primary); outline: 2px solid var(--color-ring); outline-offset: 1px; }
.input[aria-invalid="true"] { border-color: var(--color-danger); }
.field-error { color: var(--color-danger); font: 500 14px/20px var(--font-body); margin-top: 6px; } /* icon + text, linked via aria-describedby */
```

Never remove the outline without a visible replacement (today: `outline: 'none'` at `assets/js/app.jsx` lines ~1163, 1351, 1358, 2999).

### Modals / bottom sheets

```css
.modal-overlay { background: rgba(31,42,31,.5); }
.modal { background: var(--color-surface); border-radius: var(--radius-lg); padding: 24px; box-shadow: var(--shadow-xl); max-width: 520px; width: calc(100% - 32px); }
```

Esc closes, focus is trapped inside and returns to the opener on close.

---

## Page Pattern

**Feature-Rich Showcase** (from the skill), adapted: Hero (one value line + search + 1 CTA, product photo visible on mobile) → categories → best sellers → "why Phương Lâm" (freeship, đổi trả 7 ngày, COD, giá web tốt hơn sàn) → guides → footer.

---

## Anti-Patterns (Do NOT Use)

- ❌ Emojis as icons — use Lucide SVG
- ❌ Text under 12 px (today: badges and old prices at 10–11 px)
- ❌ Gray-on-gray / light old prices (`#aaa`)
- ❌ Raw hex in components — use the CSS variables
- ❌ Removing focus outlines
- ❌ Two competing primary buttons with the same weight on one screen
- ❌ Hover-only information (mini-cart hover is extra; tapping the icon still opens the cart)
- ❌ Layout-shifting hovers, images without a fixed ratio
- ❌ Grain/texture overlays, heavy parallax, 3D/WebGL (raw skill page files suggested these; rejected)
- ❌ Flat design without depth / text-heavy pages (from skill)

---

## Pre-Delivery Checklist

- [ ] No emojis used as icons (SVG only, one icon set)
- [ ] `cursor: pointer` on all clickable elements
- [ ] Hover/press transitions 150–250 ms
- [ ] Text contrast ≥ 4.5:1 (large ≥ 3:1); price and "Mua ngay"/"Thêm vào giỏ" are the most prominent elements
- [ ] Focus visible everywhere; whole flow works by keyboard
- [ ] `prefers-reduced-motion` respected
- [ ] Touch targets ≥ 44×44 px on mobile; no horizontal scroll at 375 px
- [ ] Responsive: 375, 768, 1024, 1440 px
- [ ] Loading, empty and error states exist (out-of-stock: not needed, owner 2026-11-30)
- [ ] Product images have a fixed ratio and alt text
- [ ] Checkout fields: visible labels, inline errors, right keyboard (`tel`, `email`, `numeric`)
- [ ] No content hidden behind fixed bars (sticky header / bottom buy bar)
