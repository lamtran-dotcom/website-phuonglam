# Cart Overrides (mini-cart + cart block)

> **PROJECT:** Phương Lâm · **Status:** PROPOSAL (not applied) · Generated 2026-11-30 with ui-ux-pro-max `--page`, then curated.
> Rules here **override** `../MASTER.md`. Everything not listed follows the Master.
> The raw generated page file said "Landing / Marketing" with WebGL/3D/parallax effects; that is rejected for a shop (perf, distraction from price/CTA).

**Render path:** cart and checkout are one React page (`CheckoutPage` in `assets/js/app.jsx`, opened via `/?cart=open` / `/?checkout=open`). Hover mini-cart: React `CartPreview` + static `renderMiniCart`.

## Rules
- Line item: image 72 px (mobile) / 96 px, name 15 px 2 lines, option chip, price `--color-price`, old price `--color-price-old` (today `#aaa`, 2.32:1).
- Quantity buttons 44×44 px (today 32×32). "Xóa": Lucide trash icon + text, `.btn-ghost`, 44 px (today emoji 🗑 and `#888` 3.54:1).
- Freeship / đổi trả notice: check icon in a green circle (today a "!" icon, which reads as an error).
- Empty cart: icon + "Giỏ hàng trống" + "Tiếp tục mua sắm" (exists) + 4 best sellers (new).
- Mini-cart (hover, desktop only): keep; use tokens; add "Đặt hàng" primary under "Xem giỏ hàng" only if owner wants a shortcut.
- Free-shipping progress: "Mua thêm …đ để được freeship" with a thin progress bar (text already exists).
