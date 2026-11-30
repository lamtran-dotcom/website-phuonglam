# Product Listing (Category / Search) Overrides

> **PROJECT:** Phương Lâm · **Status:** PROPOSAL (not applied) · Generated 2026-11-30 with ui-ux-pro-max `--page`, then curated.
> Rules here **override** `../MASTER.md`. Everything not listed follows the Master.
> The raw generated page file said "Landing / Marketing" with WebGL/3D/parallax effects; that is rejected for a shop (perf, distraction from price/CTA).

**Render path:** live category URLs `/danh-muc/<id>/` are **static pages** from `tools/build_static_site.js` (CSS in the same file → `assets/css/static-seo.css`). The React `CategoryPage` (has price filter + sort) is only reached inside the app, not from the real URLs. Search is React-only (`/?search=open`).

## Layout
- Desktop: sidebar 220 px (categories) + grid 4 columns ≥1280, 3 columns ≥1024, 2 columns below. Gap 16 / 24 px.
- Mobile: horizontal category chips (keep), 2-column grid, card padding 12 px.
- Toolbar above grid: result count + **Sắp xếp** select (Bán chạy, Giá thấp → cao, Giá cao → thấp, Mới nhất). Client-side only on the static page; items stay in the HTML for SEO; no URL/route change (optional `?sort=` query only if approved).

## Product card (static)
- Add what the React card already shows: sale badge (-%), old price, quick "Thêm vào giỏ" (44 px) that reuses the existing `phuonglam-cart` item shape.
- Image `aspect-ratio: 1/1` with width/height attributes (1 image per category page has none today).

## States
- Empty category: illustration-free message + link back to all categories.
- Search no results (React): "Không tìm thấy …" + 4 best sellers + clear-search button.
- Loading (React search): 8 card skeletons with fixed ratio, `aria-busy="true"` on the grid.
