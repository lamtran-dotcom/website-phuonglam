# Checkout Overrides

> **PROJECT:** Phương Lâm · **Status:** PROPOSAL (not applied) · Generated 2026-11-30 with ui-ux-pro-max `--page`, then curated.
> Rules here **override** `../MASTER.md`. Everything not listed follows the Master.
> The raw generated page file said "Landing / Marketing" with WebGL/3D/parallax effects; that is rejected for a shop (perf, distraction from price/CTA).

**Render path:** React `CheckoutPage`, `CheckoutField`, `CheckoutSuggestField`, `CheckoutAddressField`, `FieldError` in `assets/js/app.jsx`. **Order logic, validation rules, address parsing, pricing and the order Worker do not change.**

## Rules
- Labels stay visible above fields (already true); inputs 48 px tall, 16 px text, border `--color-border-strong` (3.31:1; today `#e8e8e8` is too faint to see the field edge).
- Focus: visible ring (today `outline: 'none'` on the checkout input style).
- Errors: inline under the field (exists) + `aria-invalid` + `aria-describedby`; after a failed submit, focus the first invalid field and show a short summary at the top of the form (skill rule "Focusable Error Summary", severity High).
- Keyboards: phone `type="tel" inputMode="tel" autoComplete="tel"` (already right), name `autoComplete="name"`, address `street-address` (already right).
- Bottom bar (mobile): total 22 px `--color-price`, "Tiết kiệm …" in `--color-text-muted` (today `#777` 4.48:1), "ĐẶT HÀNG" `.btn-primary` 52 px. Busy state while sending: spinner + "Đang gửi…", button disabled, `aria-busy`.
- Delivery method radio cards ≥ 56 px, whole card clickable, fee shown on the card ("Hỏa tốc 1 giờ · +25.000đ").
- Payment: COD card + small "Kiểm tra hàng rồi mới trả tiền" note (exists; fix its contrast 4.23 → muted token).
