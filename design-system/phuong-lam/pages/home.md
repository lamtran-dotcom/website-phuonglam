# Home Page Overrides

> **PROJECT:** Phương Lâm · **Status:** PROPOSAL (not applied) · Generated 2026-11-30 with ui-ux-pro-max `--page`, then curated.
> Rules here **override** `../MASTER.md`. Everything not listed follows the Master.
> The raw generated page file said "Landing / Marketing" with WebGL/3D/parallax effects; that is rejected for a shop (perf, distraction from price/CTA).

**Render path:** React (`HomePage`, `Header`, `Footer`, `ShippingPromotion`, `BestsellerCarousel` in `assets/js/app.jsx`) + static prerender block `HOME_STATIC` in `index.html`.

## Layout
- Max width 1320 px (keep), section gap `--space-2xl`.
- **Mobile hero:** headline ≤ 2 lines (28 px), one primary CTA, product photo visible in the first screen (today the photo starts below the fold at 375 px). Secondary CTA becomes a text link.
- Search field gets a visible or visually-hidden `<label>` (today placeholder only).

## Sections (order)
1. Promo strip (one line on mobile, 12 px minimum, close button 44 px)
2. Hero: value line + search + "Khám phá sản phẩm"
3. Categories (6 tiles, image ratio 4:3, name 15 px)
4. Best sellers carousel (cards per Master, arrows 44 px, swipe on mobile, no autoplay or pause on hover/focus)
5. Trust row: Freeship từ 150.000đ · Đổi trả 7 ngày · Thanh toán khi nhận hàng · Giao hỏa tốc 1 giờ TP.HCM (Lucide icons, not emoji)
6. Guides (3 cards) → Footer

## Components
- Product card badges: "-32%" uses `.badge-sale` (terracotta), "Bán chạy"/"Nổi bật" use `.badge-brand`. Today white on `#E07A24` is 3.01 and 10–11 px.
- "+ Thêm vào giỏ" on cards: 44 px tall, 14 px text, `.btn-secondary` small variant.
- Promo popup: Esc closes (works), focus moves into it and back; show once per visit (keep current rules).
