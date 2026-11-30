# Đề xuất nâng cấp giao diện — Phương Lâm

**Trạng thái:** Đã DUYỆT. Giai đoạn 2 xong trên nhánh `ui-upgrade/2026-11-30`, chưa merge (xem cuối file).
**Ngày:** 2026-11-30 · **Công cụ:** skill `ui-ux-pro-max` 2.15.0 (bản đã cài trong Claude Code).
**File liên quan:** `design-system/phuong-lam/MASTER.md`, `design-system/phuong-lam/pages/*.md`, `design-system/phuong-lam/tokens.css`, `design-system/phuong-lam/preview.html`, `design-system/phuong-lam/skill-raw-output.md` (bản gốc skill sinh ra, giữ nguyên để đối chiếu).

---

## a) Hiện trạng

### Dự án là gì
- **Không có framework build.** Web tĩnh (GitHub Pages, tên miền phuonglam.com). Không có `package.json`, không có Tailwind/SCSS.
- **Hai cách hiển thị song song:**
  1. **React 18 chạy qua file UMD** (`assets/vendor/react*.min.js`). Mã ở `assets/js/app.jsx` (3.289 dòng), build ra `app.min.js`. Style viết **inline trong JS** (~10 object `*Styles`, hơn 200 mã màu hex viết thẳng). Font: **Be Vietnam Pro**. Phần này phụ trách: trang chủ, tìm kiếm, giỏ hàng + thanh toán (một trang), danh sách blog.
  2. **Trang HTML tĩnh** sinh bằng `tools/build_static_site.js` (2.408 dòng: template + CSS + script nhỏ). CSS ghi ra `assets/css/static-seo.css`, có 5 biến `--seo-*`. Font: **system-ui** (chữ hệ thống). Phần này phụ trách: danh mục `/danh-muc/…`, sản phẩm `/san-pham/…`, bài blog, các trang chính sách và liên hệ.
- **Không có router SPA thật:** React đổi trang bằng state và `?cart=open`, `?checkout=open`, `?search=open`. URL thật của danh mục và sản phẩm là trang tĩnh.
- Ngoài ra còn: `assets/css/site.css` (CSS cho React: animation, hover), `assets/css/noel.css` (theme Noel), `cam-on/` (trang QR riêng), các trang admin (không thuộc phạm vi này).

### Hành trình mua hàng hiện tại

Trang chủ (React) → Danh mục (tĩnh) → Sản phẩm (tĩnh) → Giỏ / thanh toán (React).

Khách đi qua **hai hệ giao diện khác font, khác cỡ chữ, khác bo góc**. Đây là nguyên nhân chính khiến web trông "không đồng bộ".

### Token đang có
- Có: `--seo-primary #318223`, `--seo-text`, `--seo-muted`, `--seo-border`, `--seo-bg` (chỉ dùng ở trang tĩnh).
- Viết thẳng (hardcode): toàn bộ React. Ví dụ `#318223` lặp 71 lần, `#1a1a1a` 28 lần, các màu xám `#888 #777 #aaa #555 #666`. Trang chủ có 13 cỡ chữ khác nhau (10 → 52 px), trang sản phẩm có 10 cỡ.

### Cách kiểm tra

Mình build bản sạch từ `origin/main`, mở bằng preview cục bộ và đo bằng script ngay trong trang: tương phản WCAG, chữ dưới 12px, vùng chạm dưới 44px, ảnh thiếu alt hoặc kích thước, ô nhập thiếu nhãn, cuộn ngang. Đã đo ở 1440, 1024, 768 và 375px trên trang chủ, danh mục `nen-thom`, sản phẩm `nen-tealight-4-gio…-loai-mai` và trang thanh toán (giỏ có 2 sản phẩm, không gửi đơn).

**Không cuộn ngang ở cả 4 kích thước** ✓. Mọi ảnh đều có alt ✓.

### Bảng audit (ưu tiên từ cao xuống)

| # | Mức | Nhóm | Vấn đề (vị trí) | Cách sửa |
|---|---|---|---|---|
| 1 | **Cao** | Nhất quán | Hai hệ giao diện: React dùng Be Vietnam Pro và style inline, trang tĩnh dùng system-ui và `static-seo.css`. Font, cỡ chữ, nút, bo góc đổi khi đi từ trang chủ → danh mục → sản phẩm → giỏ. | Dùng một `tokens.css` cho cả hai hệ; nạp Be Vietnam Pro trên trang tĩnh; React đọc `var(--…)` thay cho mã hex. |
| 2 | **Cao** | Tương phản / niềm tin | Giá gạch `#aaa` trên nền trắng 2.32:1 (card trang chủ, giỏ hàng), `#9aa49a` 2.58:1 (trang sản phẩm). | `--color-price-old #6B7468` (4.86:1). |
| 3 | **Cao** | Tương phản | Badge "-37%": chữ trắng trên `#E84848` 3.85:1; "Sale"/"Nổi bật": trắng trên `#E07A24` 3.01:1, chữ 10–11px (ProductCard trong `app.jsx`). | Badge đất nung `#A8482A` (5.79:1), chữ tối thiểu 12px. |
| 4 | **Cao** | Chữ | 41 chữ dưới 12px ở trang chủ: badge, giá gạch, "+ Thêm vào giỏ" 10–11px. | Thang cỡ chữ 6 bậc, nhỏ nhất 12px. |
| 5 | **Cao** | Luồng mua | Trang danh mục thật (`/danh-muc/…`) **không có sắp xếp/lọc**, card không có giá gạch, % giảm hay nút thêm giỏ. Bản React `CategoryPage` có lọc giá và sắp xếp nhưng khách không vào được từ URL thật. | Thêm thanh "Sắp xếp" và nút thêm giỏ nhanh vào card tĩnh; sắp xếp chạy bằng JS phía trình duyệt, HTML giữ nguyên cho SEO. |
| 6 | ~~Cao~~ Bỏ qua | Trạng thái | "Còn hàng" viết cứng cho **mọi** sản phẩm (`tools/build_static_site.js` ~dòng 1245, 1257). | Chủ shop không cần trạng thái hết hàng; giữ nguyên. |
| 7 | **Cao** | Mobile / chạm | Vùng chạm dưới 44px ở 375px: icon tìm và giỏ 38px, nút +/- số lượng 32px (thanh toán), nút "Ẩn thông báo" 21×22px, breadcrumb cao 15px, ô nút menu chỉ 13×13px (vẫn bấm được nhờ nhãn 38px). | `--touch-min: 44px` cho mọi nút trên mobile. |
| 8 | TB | Bàn phím / focus | React tắt viền focus: `outline: 'none'` ở `app.jsx` ~dòng 1163 (ô tìm kiếm), 1351 (ô giá), 1358 (sắp xếp), 2999 (ô nhập thanh toán). Bấm Tab không thấy đang ở đâu. | Viền `:focus-visible` 2px `--color-ring`. |
| 9 | TB | Icon | Dùng emoji làm icon: 🛒 "Thêm vào giỏ hàng" (`app.jsx` ~1774), 🗑 "Xóa", 🚚 thanh khuyến mãi, ✓. | Thay bằng SVG Lucide (cùng họ với icon Feather đang dùng). |
| 10 | TB | Luồng mua | Trang sản phẩm có **hai nhóm cùng tên "Số lượng"** (quy cách gói và số lượng mua). Trên mobile, nút mua nằm cách đầu trang khoảng 1,5 màn hình và không có thanh mua dính đáy. | Đổi tên nhóm đầu thành "Quy cách"; thêm thanh mua dính đáy trên mobile. |
| 11 | TB | Niềm tin | Trang sản phẩm không nhắc freeship, đổi trả, COD hay phí hỏa tốc gần nút mua; những thông tin này chỉ có ở popup và giỏ hàng. | Thêm hàng "tin cậy" ngay dưới nút mua, có link tới trang chính sách. |
| 12 | TB | Tương phản | Sao đánh giá `#F5A623` 2.03:1. Chữ xám `#777` 4.48:1 (trên nền kem 4.20–4.26). Chữ xanh trên nền xanh nhạt 4.28–4.45 ("Nến & thảo mộc Phương Lâm", nút viền "Thêm Vào Giỏ Hàng"). © ở footer 3.28:1. | Dùng token `--color-star`, `--color-text-muted`, `--color-primary-strong`, `--color-on-footer-muted`. |
| 13 | TB | Form | Ô tìm kiếm trang chủ chỉ có placeholder, không có nhãn. Viền ô nhập thanh toán `#e8e8e8` gần như không thấy. | Thêm `<label>`; viền `--color-border-strong` (3.31:1). |
| 14 | TB | Thông báo | Thông báo "Đơn của bạn được freeship" ở giỏ hàng dùng icon "!", đọc như báo lỗi. | Đổi sang icon dấu tích. |
| 15 | TB | Mobile | Hero trang chủ ở 375px chiếm gần hết màn hình mà chỉ có chữ; ảnh sản phẩm bắt đầu dưới màn đầu. Header cao khoảng 100px trên mobile, 128px trên desktop. | Thu gọn hero; header 64px trên mobile, 88px trên desktop (logo nhỏ lại). |
| 16 | TB | Hiệu năng cảm nhận | 4 ảnh ở trang sản phẩm và 1 ảnh ở trang danh mục không có width/height hay aspect-ratio, nên trang dễ bị giật khi ảnh tải. | Thêm `aspect-ratio` hoặc width/height. |
| 17 | TB | Trạng thái | Không có skeleton khi tìm kiếm. Chưa kiểm tra trạng thái "đang gửi đơn" (để tránh gửi đơn thật). Tìm kiếm không có kết quả: chưa kiểm tra. | Thêm skeleton ô tìm kiếm, trạng thái bận cho nút "ĐẶT HÀNG", màn hình không có kết quả kèm gợi ý. |
| 18 | Thấp | Hiệu năng | Trang tĩnh chưa nạp web font. Nạp Be Vietnam Pro sẽ thêm khoảng 1 request (dùng `display=swap` và chỉ nạp bộ chữ cần). Ảnh đã là WebP và có srcset ✓. Trang chủ đã có phần dựng sẵn (`HOME_STATIC`) nên không trắng trang khi JS chậm ✓. | Preconnect + `display=swap`, chỉ nạp 5 độ đậm. |
| 19 | Thấp | Nhất quán | Menu desktop cao 24–33px (chấp nhận được trên desktop). Tuyết Noel phủ lên nội dung nhưng đã tắt khi bật giảm chuyển động ✓. | Giữ nguyên; chỉ đổi màu theo token. |

**Đã làm tốt (giữ nguyên):** ô nhập thanh toán có nhãn hiển thị và đúng loại bàn phím (`tel`, `autoComplete`); giỏ hàng trống đã có màn riêng; thông tin giá rõ ở trang sản phẩm; không cuộn ngang; phần lớn icon có `aria-label`; có tôn trọng `prefers-reduced-motion` ở CSS.

---

## b) Hướng thiết kế đề xuất

### Phong cách: **Nature Distilled** (điều chỉnh cho thương mại điện tử)

**Vì sao không dùng gợi ý đầu tiên của skill.** Với câu truy vấn thương mại điện tử, `--design-system` trả về "Minimalism & Swiss" (hợp cho SaaS và phần mềm doanh nghiệp), màu xanh ngọc `#059669` với **chữ đen trên nút xanh**, nút CTA màu cam và font **Rubik**. Theo chính dữ liệu Google Fonts trong skill, Rubik **không có bộ ký tự tiếng Việt**, nên dấu sẽ bị lấy từ font khác. Lần chạy thứ hai với từ khoá "organic wellness" còn lệch hơn: đỏ/xanh dương kiểu doanh nghiệp. Mình giữ những phần hợp lý (pattern, spacing, shadow, checklist, anti-pattern) và thay phần màu, style, font. Chi tiết nằm ở bảng đầu `MASTER.md`.

**Vì sao Nature Distilled hợp.** Đây là kết quả đầu tiên khi tra style "organic earthy natural handmade". Skill ghi style này hợp cho "wellness, artisan goods, home decor, organic". Đúng chất bếp đất nung, thảo mộc, nến và gỗ thơm. Nền kem ấm, bề mặt trắng, xanh lá cho thương hiệu, màu đất nung chỉ dùng cho giảm giá. UI giữ yên để **giá và nút mua nổi nhất**.

### Bảng màu (đã đo tương phản)

| Vai trò | Mã | Tương phản |
|---|---|---|
| Chính / nút mua | `#318223` (màu logo, giữ nguyên) | chữ trắng 4.83 ✓ |
| Chính đậm (hover, giá) | `#225A1A` | trên trắng 8.25 ✓ |
| Nền xanh nhạt (chip, lựa chọn) | `#EAF4E7` | `#225A1A` trên nó 7.30 ✓ |
| Giá gạch | `#6B7468` | 4.86 ✓ (cũ 2.32) |
| Giảm giá (đất nung) | `#A8482A` | chữ trắng 5.79 ✓ (cũ 3.85) |
| Nền trang | `#FAF7F0` | — |
| Chữ | `#1F2A1F` | 13.93–14.90 ✓ |
| Chữ phụ | `#5B6657` | 5.64–6.03 ✓ (cũ 4.48) |
| Viền ô nhập | `#8A8F86` | 3.31 ✓ (UI ≥3) |
| Sao | `#B7791F` | 3.64 ✓ (đồ hoạ ≥3; cũ 2.03) |
| Lỗi | `#B42318` | 6.57 ✓ |

### Font
- **Be Vietnam Pro** cho toàn bộ chữ thường, giá và nút. Font này đã dùng ở trang chủ và được thiết kế riêng cho tiếng Việt. Thay đổi lớn nhất là **đưa font này sang trang tĩnh**.
- **Chỉ một font** (chủ shop chọn): tiêu đề cũng dùng Be Vietnam Pro đậm 700/800, nhẹ và đồng bộ hơn. Phương án Lora đã bỏ.
- Thang cỡ chữ 12 / 14 / 16 / 18 / 22 / 28 / 36 (thay cho 13 cỡ hiện tại).

### Spacing, bo góc, đổ bóng, icon
- Spacing 4 / 8 / 16 / 24 / 32 / 48 / 64 (lấy từ skill, mật độ 5).
- Bo góc 8 (ô nhập), 12 (nút, card), 16 (khung lớn), 999 (chip, badge).
- Đổ bóng mềm, ngả màu chữ thay vì đen tuyền (4 mức).
- Icon **Lucide** SVG, nét 1.75–2px. Cùng họ với icon Feather đang dùng, nên không lệch phong cách.
- Chuyển động 150–250ms, chỉ animate transform và opacity, tắt hết khi bật giảm chuyển động. **Không thêm GSAP** (skill có gợi ý GSAP, nhưng web chưa dùng và CSS là đủ).

---

## c) Anti-pattern cần tránh (từ skill, đã lọc)

- Emoji làm icon
- Chữ dưới 12px, chữ xám nhạt trên nền trắng hoặc xám
- Mã hex viết thẳng trong component
- Tắt viền focus
- Hai nút chính cùng độ nổi trên một màn hình
- Thông tin chỉ hiện khi rê chuột (mini-cart là phần thêm; bấm icon vẫn mở giỏ)
- Hover làm xô lệch bố cục
- Ảnh không có tỉ lệ cố định
- Texture, grain, parallax nặng, 3D/WebGL (file page gốc của skill có gợi ý, đã loại)
- Thiết kế phẳng không có chiều sâu, trang toàn chữ

---

## d) Kế hoạch triển khai (Giai đoạn 2, chỉ làm khi DUYỆT)

Nhánh `ui-upgrade/2026-11-30`, mỗi batch một commit. Sau mỗi batch: `node tools/build_static_site.js`, chạy `node --test tools/*.test.js` (repo không có lint), kiểm tra ở 375 / 768 / 1024 / 1440px, đọc lỗi console, rồi báo ngắn gọn.

| Batch | Việc | File sẽ sửa | Rủi ro |
|---|---|---|---|
| 1. Tokens & theme | Thêm `assets/css/tokens.css`. Nạp file này và font ở `index.html` + `<head>` trang tĩnh. Ánh xạ `--seo-*` sang token. React dùng `var(--…)` qua một object `T` | `assets/css/tokens.css` (mới), `index.html`, `tools/build_static_site.js` (head + CSS), `assets/js/app.jsx` (khai báo `T`) | Thấp. Thêm 1 request font ở trang tĩnh; build sinh lại toàn bộ trang. |
| 2. Component nền | Nút, ô nhập, badge, card: class `.btn-*`, `.field`, `.badge-*` cho trang tĩnh; object style dùng chung trong React (không đổi props) | `tools/build_static_site.js`, `assets/css/site.css`, `assets/js/app.jsx` (các object `*Styles`) | TB. Đụng nhiều chỗ, có thể lệch vài khoảng cách nhỏ. |
| 3. Header / Footer / Nav | Header thấp hơn, vùng chạm 44px, focus, màu footer, thay emoji ở thanh khuyến mãi | `app.jsx` (`Header`, `Footer`, `ShippingPromotion`, `CartPreview`), `build_static_site.js` (header/footer HTML + CSS), `assets/css/noel.css` (chỉ màu nếu cần) | TB. Các vị trí `sticky top` (sidebar danh mục `top:148px`) phải chỉnh theo. |
| 4. Product card + danh mục / tìm kiếm | Card thống nhất (badge, giá gạch, thêm giỏ nhanh), thanh "Sắp xếp" ở trang danh mục tĩnh, skeleton và màn không có kết quả khi tìm kiếm | `app.jsx` (`ProductCard`, `CategoryPage`, tìm kiếm), `build_static_site.js` (render danh mục + script) | TB. Nút thêm giỏ nhanh phải ghi đúng định dạng item `phuonglam-cart` đang dùng; HTML sản phẩm vẫn đủ cho SEO. |
| 5. Trang chi tiết sản phẩm | Khối giá, "Quy cách", nút 44px, thanh mua dính đáy trên mobile, hàng tin cậy, màu sao | `build_static_site.js` (template sản phẩm + CSS + script) | TB. Không đụng logic chọn phân loại và ghi giỏ; chỉ đổi giao diện và thêm thanh dính đáy. |
| 6. Giỏ hàng + thanh toán | Token, nút +/- 44px, icon thùng rác SVG, viền ô nhập rõ, focus, tóm tắt lỗi, trạng thái "Đang gửi…", thẻ chọn phương thức giao | `app.jsx` (`CheckoutPage`, `CheckoutField*`, `FieldError`, `coStyles`, `cartStyles`) | **Cao nhất về kinh doanh.** Không đổi giá, phí ship, validate, cách gửi đơn. Thử bằng cách chặn request gửi đơn (không gửi Telegram thật). |
| 7. Trang còn lại | Bài blog, danh sách blog, chính sách, liên hệ, `cam-on/` | `build_static_site.js` (blog/info), `app.jsx` (`BlogPage`), `cam-on/index.html` | Thấp. `cam-on/` có CSS riêng, chỉ đổi màu và font. |

Không đụng: trang admin (`admin-upload.html`, `workers/product-admin/`).

---

## e) Những gì KHÔNG thay đổi

- **Logic nghiệp vụ:** giá, phí ship (gồm hỏa tốc 25.000đ), freeship, kiểm tra giá ở Worker, validate và tách địa chỉ, gửi đơn qua Telegram.
- **API và Worker:** `workers/order-webhook`, `workers/product-admin`.
- **Dữ liệu:** `data/products.json`, `data/settings.json`, key và định dạng item của `localStorage` (`phuonglam-cart`).
- **URL / route:** `/san-pham/…`, `/danh-muc/…`, `/blog/…`, `?cart=open`, `?checkout=open`, `?search=open`.
- **SEO:** title, meta description, canonical, Open Graph, JSON-LD (Product, Review, Breadcrumb, FAQ), sitemap, robots, nội dung HTML tĩnh, liên kết nội bộ.
- **Props công khai** của các component React.

---

## Quyết định của chủ shop (2026-11-30)

1. **Tồn kho:** không cần. Giữ "Còn hàng" như hiện nay, không thêm trường dữ liệu.
2. **Font:** chỉ dùng Be Vietnam Pro cho toàn web (cả tiêu đề). Không dùng Lora.
3. **Header:** đồng ý thu nhỏ còn khoảng 88px (desktop) và 64px (mobile).
4. **Commit đề xuất:** đồng ý. `design-system/` và file này đã được thêm vào danh sách loại trừ trong `_config.yml`, nên không lên web.

---

## Đã làm / Còn lại / Đề xuất tiếp theo

**Trạng thái (2026-11-30):** Giai đoạn 2 đã làm xong 7 batch trên nhánh `ui-upgrade/2026-11-30` (đã push, **chưa merge vào `main`, chưa lên web**).

### Đã làm

| Batch | Commit | Nội dung |
|---|---|---|
| 1. Tokens & theme | `fc2d582` | `assets/css/tokens.css`; trang tĩnh nạp Be Vietnam Pro; nền kem; 332 mã màu viết cứng chuyển sang token |
| 2. Component nền | `4d5e8b4` | `ui.btn/primary/secondary/input/badge` (React), `.pl-btn-*` + `:focus-visible`; card giá 18px, badge 12px, nút 44–48px |
| 3. Header/Nav | `05cfc61` | Header 88px (desktop) / 68px (mobile), icon 44px, menu có `aria-label`/`aria-expanded`, xe tải SVG |
| 4. Card + danh mục | `b4a2f0f` | Badge −%, giá gạch, "Chọn phân loại", sắp xếp theo giá, ô tìm kiếm có nhãn + màn "Không tìm thấy" |
| 5. Trang sản phẩm | `a666c01` | Nhãn "Quy cách", badge −% theo phân loại, hàng tin cậy (đọc từ settings), thanh mua dính đáy mobile, thumbnail có kích thước |
| 6. Giỏ + thanh toán | `5709fce` | `aria-invalid`/`aria-describedby` cho ô lỗi, `aria-busy` nút đặt hàng, icon SVG (tích, thùng rác, túi), nút 44px |
| 7. Trang còn lại | `1c4be57` | 26 bài blog + template admin: màu chú thích/badge/chữ 11px; chip trang blog; nút gọi ở `cam-on/` |
| Hoàn thiện | `f1b7881` | Nâng nốt vùng chạm mobile lên 44px; link đang chọn dùng xanh đậm |

### Checklist bàn giao

- [x] Tương phản chữ ≥ 4.5:1 (đo tự động trên 7 trang × 4 kích thước: 0 lỗi; sao đánh giá là đồ hoạ, đạt 3:1). Giá và "Mua ngay"/"Thêm vào giỏ" nổi bật nhất trong khung mua.
- [x] Focus hiện rõ (viền 2px `#225A1A`), bấm Tab đi qua được header, phân loại, nút mua, form thanh toán; `prefers-reduced-motion` tắt chuyển động (token + CSS sẵn có).
- [x] Vùng chạm ≥ 44×44px ở 375px, trừ: breadcrumb 43px, mũi tên ảnh 32×44px (ảnh vẫn vuốt được), checkbox/radio trong form (bấm được cả nhãn), link chữ nằm trong đoạn văn. Không cuộn ngang ở 375/768/1024/1440px.
- [~] Trạng thái: có giỏ trống, tìm kiếm không có kết quả, lỗi form, "Đang gửi…". **Không làm** trạng thái hết hàng (chủ shop chọn bỏ). Không thêm skeleton vì tìm kiếm chạy trên dữ liệu có sẵn, không phải chờ tải.
- [x] Ảnh sản phẩm có tỉ lệ cố định và alt (card 1:1 + width/height, thumbnail 88×88).
- [x] Form thanh toán: nhãn hiển thị, lỗi ngay dưới ô và được gắn bằng `aria-describedby`, tự chuyển tới ô lỗi đầu tiên, bàn phím `tel` cho số điện thoại.
- [x] Build + 98 test qua (repo không có lint); không có lỗi console trên các trang đã thử.

### Còn lại / rủi ro

- **Chưa lên web.** Cần merge nhánh vào `main` (GitHub Actions sẽ tự build và deploy).
- Chưa thử trên Safari/iPhone thật và trình đọc màn hình (VoiceOver).
- Chưa gửi một đơn thật từ đầu đến cuối (để tránh tạo đơn giả); logic gửi đơn không bị đổi.
- Logo trên mobile nhỏ vì file ảnh logo có nhiều khoảng trắng; nên cắt bớt khoảng trắng của file ảnh.
- Biểu tượng emoji của danh mục (🕯️ 🎁 🌿…) lấy từ dữ liệu danh mục trong admin nên chưa đổi.
- 26 bài blog có sửa màu trong phần style. Nếu trên máy còn bản sửa SEO chưa commit của các bài này, khi gộp có thể phải xử lý xung đột nhỏ.

### Đề xuất tiếp theo

1. Xem nhánh trên preview hoặc ảnh trước/sau, rồi merge vào `main`.
2. Cắt khoảng trắng file logo để logo mobile to và rõ hơn.
3. Thay emoji danh mục bằng icon SVG (cần thêm trường icon trong admin).

- **Lưu ý:** skill bản 2.15.0 đã cài **không có** cờ `--tokens` và `--preview` như trong yêu cầu. Vì vậy `tokens.css` và `preview.html` được viết tay từ MASTER.md.
