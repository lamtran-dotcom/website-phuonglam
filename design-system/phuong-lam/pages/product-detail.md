# Product Detail Page Overrides

> **PROJECT:** Phương Lâm · **Status:** PROPOSAL (not applied) · Generated 2026-11-30 with ui-ux-pro-max `--page`, then curated.
> Rules here **override** `../MASTER.md`. Everything not listed follows the Master.
> The raw generated page file said "Landing / Marketing" with WebGL/3D/parallax effects; that is rejected for a shop (perf, distraction from price/CTA).

**Render path:** live product URLs `/san-pham/<slug>/` are **static pages** (template + inline runtime script in `tools/build_static_site.js`). Variant picking, cart writing and `/?checkout=open` hand-off stay exactly as they are.

## Layout
- Desktop (≥1024): gallery 55% left (sticky), buy box 45% right. Tablet/mobile: gallery, then buy box.
- **Price block first in the buy box:** price 28 px / 800 `--color-price`, old price 16 px `--color-price-old`, sale badge "-37%".
- Option groups: rename the first "Số lượng" (pack size) to **"Quy cách"** — today two groups are both labelled "Số lượng". Option buttons ≥ 44 px, selected = 2 px primary border + tint bg + check icon (not colour only).
- Quantity stepper: buttons 44×44 px (today 32–40 px).
- Buttons: "Mua ngay" `.btn-primary` full width, "Thêm vào giỏ" `.btn-secondary` full width, stacked on mobile, side by side on desktop.
- **Mobile sticky buy bar** (new): appears after the main buttons scroll out of view; price + "Thêm vào giỏ" + "Mua ngay"; page gets bottom padding so nothing hides behind it; respects safe-area inset.
- **Trust row under the buttons** (new): Freeship từ 150.000đ · Đổi trả 7 ngày · COD · Giao hỏa tốc 1h TP.HCM (+25.000đ), each linking to its policy page.

## Stock
- "Còn hàng" stays as it is (owner 2026-11-30: no stock field). No out-of-stock UI in this upgrade.

## Reviews
- Stars `--color-star` `#B7791F` (today `#F5A623`, 2.03:1). Show average + count next to the title, linking to the reviews section.
