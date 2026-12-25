const CATEGORIES = [
  { id: 'nen-thom', name: 'Nến tealight', icon: '🕯️' },
  { id: 'combo', name: 'Bếp và bộ xông', icon: '🎁' },
  { id: 'thao-moc-xong', name: 'Thảo mộc', icon: '🌿' },
  { id: 'go-thom', name: 'Gỗ thơm', icon: '🪵' },
  { id: 'tui-thom', name: 'Túi thơm', icon: '🪴' },
  { id: 'bep-xong', name: 'Đèn và tinh dầu', icon: '🔥' },
  { id: 'nu-tram', name: 'Nụ trầm', icon: '🌸' },
  { id: 'nen-tru', name: 'Nến trụ', icon: '🕯' },
  { id: 'nen-ly', name: 'Nến ly', icon: '🫙' },
  { id: 'phu-kien', name: 'Phụ kiện', icon: '✨' },
];

const PRODUCTS = [
  {
    "id": "shopee_55553449576",
    "sku": "SP-55553449576",
    "categoryId": "combo",
    "name": "Bộ bếp xông nhà thảo mộc đầy đủ Phương Lâm",
    "price": 133000,
    "originalPrice": 0,
    "shortDesc": "Bộ 4 món có bếp, đế nến, 10 viên nến và một gói thảo mộc tự chọn. Bộ 5 món có thêm rế lót.",
    "tag": "",
    "weight": 2000,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Kích Thước",
        "values": [
          "10cm - có rế",
          "13cm - có rế",
          "16cm - có rế",
          "10cm - không rế",
          "13cm - không rế",
          "16cm - không rế"
        ]
      },
      {
        "name": "Thảo mộc kèm",
        "values": [
          "Mix 12 loại",
          "Tẩy uế",
          "Giải cảm",
          "Thanh lọc không khí",
          "Nhà mới - Khai trương",
          "Khử mùi",
          "Xua muỗi",
          "Thư giãn"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/bo-bep-xong-kem-re-1.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
      "/assets/products/uploads/bo-bep-xong-khong-re.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-3.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-4.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-5.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-6.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-8.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-9.webp"
    ],
    "variants": [
      {
        "id": "bbx_10cm_0",
        "name": "10cm - có rế · Mix 12 loại",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "bbx_10cm_1",
        "name": "10cm - có rế · Tẩy uế",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "bbx_10cm_2",
        "name": "10cm - có rế · Giải cảm",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Giải cảm"
        }
      },
      {
        "id": "bbx_10cm_3",
        "name": "10cm - có rế · Thanh lọc không khí",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "bbx_10cm_4",
        "name": "10cm - có rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "bbx_10cm_5",
        "name": "10cm - có rế · Khử mùi",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "bbx_10cm_6",
        "name": "10cm - có rế · Xua muỗi",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "bbx_10cm_7",
        "name": "10cm - có rế · Thư giãn",
        "sku": "",
        "price": 158000,
        "originalPrice": 225000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "10cm - có rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "sp555_bo_xong_12_vi_cao_cap_13",
        "name": "13cm - có rế · Mix 12 loại",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "shopee_variant_405332605547",
        "name": "13cm - có rế · Tẩy uế",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "shopee_variant_405332605553",
        "name": "13cm - có rế · Giải cảm",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Giải cảm"
        }
      },
      {
        "id": "shopee_variant_405332605552",
        "name": "13cm - có rế · Thanh lọc không khí",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "shopee_variant_405332605550",
        "name": "13cm - có rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "shopee_variant_405332605551",
        "name": "13cm - có rế · Khử mùi",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "shopee_variant_405332605549",
        "name": "13cm - có rế · Xua muỗi",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "shopee_variant_405332605548",
        "name": "13cm - có rế · Thư giãn",
        "sku": "",
        "price": 179000,
        "originalPrice": 255000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "13cm - có rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "sp555_bo_xong_12_vi_cao_cap_16",
        "name": "16cm - có rế · Mix 12 loại",
        "sku": "",
        "price": 217000,
        "originalPrice": 310000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "shopee_variant_405332605554",
        "name": "16cm - có rế · Tẩy uế",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "shopee_variant_405332605560",
        "name": "16cm - có rế · Giải cảm",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Giải cảm"
        }
      },
      {
        "id": "shopee_variant_405332605559",
        "name": "16cm - có rế · Thanh lọc không khí",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "shopee_variant_405332605557",
        "name": "16cm - có rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "shopee_variant_405332605558",
        "name": "16cm - có rế · Khử mùi",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "shopee_variant_405332605556",
        "name": "16cm - có rế · Xua muỗi",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "shopee_variant_405332605555",
        "name": "16cm - có rế · Thư giãn",
        "sku": "",
        "price": 200000,
        "originalPrice": 285000,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-2.webp",
        "options": {
          "Kích Thước": "16cm - có rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "bbx_10cm_0_kr",
        "name": "10cm - không rế · Mix 12 loại",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "bbx_10cm_1_kr",
        "name": "10cm - không rế · Tẩy uế",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "bbx_10cm_2_kr",
        "name": "10cm - không rế · Giải cảm",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Giải cảm"
        }
      },
      {
        "id": "bbx_10cm_3_kr",
        "name": "10cm - không rế · Thanh lọc không khí",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "bbx_10cm_4_kr",
        "name": "10cm - không rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "bbx_10cm_5_kr",
        "name": "10cm - không rế · Khử mùi",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "bbx_10cm_6_kr",
        "name": "10cm - không rế · Xua muỗi",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "bbx_10cm_7_kr",
        "name": "10cm - không rế · Thư giãn",
        "sku": "",
        "price": 133000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "10cm - không rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "sp555_bo_xong_12_vi_cao_cap_13_kr",
        "name": "13cm - không rế · Mix 12 loại",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "shopee_variant_405332605547_kr",
        "name": "13cm - không rế · Tẩy uế",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "shopee_variant_405332605553_kr",
        "name": "13cm - không rế · Giải cảm",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Giải cảm"
        }
      },
      {
        "id": "shopee_variant_405332605552_kr",
        "name": "13cm - không rế · Thanh lọc không khí",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "shopee_variant_405332605550_kr",
        "name": "13cm - không rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "shopee_variant_405332605551_kr",
        "name": "13cm - không rế · Khử mùi",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "shopee_variant_405332605549_kr",
        "name": "13cm - không rế · Xua muỗi",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "shopee_variant_405332605548_kr",
        "name": "13cm - không rế · Thư giãn",
        "sku": "",
        "price": 154000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "13cm - không rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "sp555_bo_xong_12_vi_cao_cap_16_kr",
        "name": "16cm - không rế · Mix 12 loại",
        "sku": "",
        "price": 192000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "shopee_variant_405332605554_kr",
        "name": "16cm - không rế · Tẩy uế",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "shopee_variant_405332605560_kr",
        "name": "16cm - không rế · Giải cảm",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Giải cảm"
        }
      },
      {
        "id": "shopee_variant_405332605559_kr",
        "name": "16cm - không rế · Thanh lọc không khí",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "shopee_variant_405332605557_kr",
        "name": "16cm - không rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "shopee_variant_405332605558_kr",
        "name": "16cm - không rế · Khử mùi",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "shopee_variant_405332605556_kr",
        "name": "16cm - không rế · Xua muỗi",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "shopee_variant_405332605555_kr",
        "name": "16cm - không rế · Thư giãn",
        "sku": "",
        "price": 175000,
        "originalPrice": 0,
        "weight": 2000,
        "image": "/assets/products/uploads/bo-bep-xong-khong-re.webp",
        "options": {
          "Kích Thước": "16cm - không rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      }
    ],
    "slug": "bo-bep-xong-cao-cap-xong-thao-xong-nha-thu-gian-day-du",
    "seoTitle": "Bộ bếp xông nhà đầy đủ, có hoặc không rế | Phương Lâm",
    "seoDescription": "Bộ xông nhà: bếp niêu đất nung, đế nến, 10 nến tealight 4 giờ, thảo mộc tự chọn, thêm rế lót nếu muốn. Bếp 10, 13 hoặc 16 cm.",
    "code": "S10",
    "herbGuide": [
      {
        "name": "Mix 12 loại",
        "weight": "180 g",
        "items": "Sả, bưởi, cam, hương nhu, bồ kết, bạc hà, khuynh diệp, gừng, hương thảo, oải hương, quế, hoa hồi",
        "use": "Chưa biết chọn gì, muốn đủ hương"
      },
      {
        "name": "Tẩy uế",
        "weight": "100 g",
        "items": "Bồ kết, bưởi, quế, gừng, hoa hồi",
        "use": "Đầu tháng, ngày rằm, cuối năm"
      },
      {
        "name": "Giải cảm",
        "weight": "100 g",
        "items": "Khuynh diệp, bưởi, gừng, sả",
        "use": "Ngày se lạnh, thích mùi ấm"
      },
      {
        "name": "Thanh lọc không khí",
        "weight": "100 g",
        "items": "Khuynh diệp, cam, nguyệt quế, hương nhu",
        "use": "Phòng bí, muốn thoáng mùi"
      },
      {
        "name": "Nhà mới - Khai trương",
        "weight": "100 g",
        "items": "Bồ kết, quế, hoa hồi, gừng",
        "use": "Tân gia, khai trương"
      },
      {
        "name": "Khử mùi",
        "weight": "100 g",
        "items": "Bạc hà, bưởi, quế, gừng",
        "use": "Nhà ẩm, ám mùi thức ăn"
      },
      {
        "name": "Xua muỗi",
        "weight": "100 g",
        "items": "Sả, hương thảo, bạc hà, hương nhu",
        "use": "Chiều tối, mùa mưa"
      },
      {
        "name": "Thư giãn",
        "weight": "100 g",
        "items": "Oải hương, nguyệt quế, cam, hoa hồi",
        "use": "Buổi tối nghỉ ngơi"
      }
    ],
    "reviews": [
      {
        "name": "ka***08",
        "rating": 5,
        "comment": "Shop đóng hàng rất kỹ và sản phẩm khá thơm, đẹp. Mình thuộc dạng khách hàng khó tính và rất hài lòng với cách shop làm việc và chất lượng sản phẩm.",
        "source": "Shopee",
        "date": "2025-11-29",
        "images": [
          "/assets/reviews/55553449576-0-0.webp"
        ]
      },
      {
        "name": "t*****3",
        "rating": 5,
        "comment": "Hương thơm:thao moc kho tu nhien Chất lượng:cai noi dun tot Tiện lợi:tien loi khi di trong nha Thánks shop",
        "source": "Shopee",
        "date": "2026-12-16",
        "images": [
          "/assets/reviews/55553449576-2-0.webp"
        ]
      },
      {
        "name": "ph***04",
        "rating": 5,
        "comment": "Sản phẩm còn nguyên vẹn, đầy đủ, như hình ảnh. Đóng gói cẩn thận, ship hàng nhanh chóng",
        "source": "Shopee",
        "date": "2026-08-26",
        "images": [
          "/assets/reviews/55553449576-3-0.webp"
        ]
      },
      {
        "name": "ki***94",
        "rating": 5,
        "comment": "Nhận hàng đầy đủ. Chống sốc an toàn. Tư vấn nhiệt tình. Sẽ ủng hộ tiếp lần sau",
        "source": "Shopee",
        "date": "2026-01-28",
        "images": [
          "/assets/reviews/55553449576-4-0.webp"
        ]
      },
      {
        "name": "tr***18",
        "rating": 5,
        "comment": "Mua OK nha . Minhf thích đang đốt ntn hơn là xài mays tinh dầu",
        "source": "Shopee",
        "date": "2026-01-04",
        "images": [
          "/assets/reviews/55553449576-6-0.webp"
        ]
      },
      {
        "name": "k*****2",
        "rating": 5,
        "comment": "Shop đóng gói cẩn thận nè, giao hàng nhanh, đủ sản phẩm đúng mẫu, chăm sóc khách hàng tốt 👍, sản phẩm trọn 5 thứ, giá hợp lý, tiện lợi khi dùng, khá oki . Thank you 🥰",
        "source": "Shopee",
        "date": "2026-04-14"
      },
      {
        "name": "hu***17",
        "rating": 5,
        "comment": "Hương thơm:Cỏ cây dễ chịu Chất lượng:Bếp đất nung chắc đẹp !! Tiện lợi:Bep đẹp chắc , bao bì cẩn thận ! cho shop 5 sao",
        "source": "Shopee",
        "date": "2026-07-21"
      }
    ],
    "cardName": "Bộ xông thảo mộc 4 hoặc 5 món",
    "labels": {
      "Kích Thước": "Cỡ bếp",
      "Thảo mộc kèm": "Gói thảo mộc",
      "Nhà mới - Khai trương": "Nhà mới, khai trương",
      "10cm - có rế": "10 cm · Có rế",
      "10cm - không rế": "10 cm · Không rế",
      "13cm - có rế": "13 cm · Có rế",
      "13cm - không rế": "13 cm · Không rế",
      "16cm - có rế": "16 cm · Có rế",
      "16cm - không rế": "16 cm · Không rế"
    }
  },
  {
    "id": "shopee_57722987446",
    "sku": "SP-57722987446",
    "categoryId": "combo",
    "name": "Bộ bếp xông thảo mộc đất nung màu socola",
    "price": 161000,
    "originalPrice": 0,
    "shortDesc": "Gồm bếp, đế nến, 10 viên nến và thảo mộc. Bạn có thể chọn thêm rế lót.",
    "tag": "",
    "weight": 2000,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Bộ sản phẩm",
        "values": [
          "13cm - 4 món không rế",
          "13cm - 5 món có rế"
        ]
      },
      {
        "name": "Thảo mộc kèm",
        "values": [
          "Tẩy uế",
          "Mix 12 loại",
          "Nhà mới - Khai trương",
          "Thư giãn",
          "Thanh lọc không khí",
          "Khử mùi",
          "Xua muỗi",
          "Hương ấm"
        ]
      }
    ],
    "slug": "bo-bep-xong-thao-moc-dat-nung-mau-socola",
    "seoTitle": "Bộ bếp xông thảo mộc đất nung màu socola | Phương Lâm",
    "seoDescription": "Bếp niêu đất nung socola 13 cm, đế nến, thảo mộc tự chọn và 10 nến tealight. Bộ 4 món hoặc 5 món có rế mây.",
    "code": "S66",
    "optionImages": {},
    "images": [
      "/assets/products/uploads/bep-socola-bia.webp",
      "/assets/products/uploads/bep-socola-huong-dan.webp",
      "/assets/products/uploads/bep-socola-bep.webp",
      "/assets/products/uploads/bep-socola-kich-thuoc.webp",
      "/assets/products/uploads/bep-socola-de-nen.webp",
      "/assets/products/uploads/bep-socola-bo-4-mon.webp",
      "/assets/products/uploads/bep-socola-bo-5-mon.webp",
      "/assets/products/uploads/bep-socola-goc-thu-gian.webp"
    ],
    "variants": [
      {
        "id": "sc_0_0",
        "name": "13cm - 4 món không rế · Tẩy uế",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "sc_0_1",
        "name": "13cm - 4 món không rế · Mix 12 loại",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "sc_0_2",
        "name": "13cm - 4 món không rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "sc_0_3",
        "name": "13cm - 4 món không rế · Thư giãn",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "sc_0_4",
        "name": "13cm - 4 món không rế · Thanh lọc không khí",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "sc_0_5",
        "name": "13cm - 4 món không rế · Khử mùi",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "sc_0_6",
        "name": "13cm - 4 món không rế · Xua muỗi",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "sc_0_7",
        "name": "13cm - 4 món không rế · Hương ấm",
        "sku": "",
        "price": 161000,
        "originalPrice": 230000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-4-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 4 món không rế",
          "Thảo mộc kèm": "Hương ấm"
        }
      },
      {
        "id": "sc_1_0",
        "name": "13cm - 5 món có rế · Tẩy uế",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Tẩy uế"
        }
      },
      {
        "id": "sc_1_1",
        "name": "13cm - 5 món có rế · Mix 12 loại",
        "sku": "",
        "price": 203000,
        "originalPrice": 290000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Mix 12 loại"
        }
      },
      {
        "id": "sc_1_2",
        "name": "13cm - 5 món có rế · Nhà mới - Khai trương",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Nhà mới - Khai trương"
        }
      },
      {
        "id": "sc_1_3",
        "name": "13cm - 5 món có rế · Thư giãn",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Thư giãn"
        }
      },
      {
        "id": "sc_1_4",
        "name": "13cm - 5 món có rế · Thanh lọc không khí",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Thanh lọc không khí"
        }
      },
      {
        "id": "sc_1_5",
        "name": "13cm - 5 món có rế · Khử mùi",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Khử mùi"
        }
      },
      {
        "id": "sc_1_6",
        "name": "13cm - 5 món có rế · Xua muỗi",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Xua muỗi"
        }
      },
      {
        "id": "sc_1_7",
        "name": "13cm - 5 món có rế · Hương ấm",
        "sku": "",
        "price": 182000,
        "originalPrice": 260000,
        "weight": 2000,
        "image": "/assets/products/uploads/bep-socola-bo-5-mon.webp",
        "options": {
          "Bộ sản phẩm": "13cm - 5 món có rế",
          "Thảo mộc kèm": "Hương ấm"
        }
      }
    ],
    "herbGuide": [
      {
        "name": "Tẩy uế",
        "weight": "100 g",
        "items": "Bồ kết, bưởi, quế, gừng, hoa hồi",
        "use": "Đầu tháng, ngày rằm, cuối năm"
      },
      {
        "name": "Mix 12 loại",
        "weight": "180 g",
        "items": "Sả, bưởi, cam, hương nhu, bồ kết, bạc hà, khuynh diệp, gừng, hương thảo, oải hương, quế, hoa hồi",
        "use": "Chưa biết chọn gì, muốn đủ hương"
      },
      {
        "name": "Nhà mới - Khai trương",
        "weight": "100 g",
        "items": "Bồ kết, quế, hoa hồi, gừng",
        "use": "Tân gia, khai trương"
      },
      {
        "name": "Thư giãn",
        "weight": "100 g",
        "items": "Oải hương, nguyệt quế, cam, hoa hồi",
        "use": "Buổi tối nghỉ ngơi"
      },
      {
        "name": "Thanh lọc không khí",
        "weight": "100 g",
        "items": "Khuynh diệp, cam, nguyệt quế, hương nhu",
        "use": "Phòng bí, muốn thoáng mùi"
      },
      {
        "name": "Khử mùi",
        "weight": "100 g",
        "items": "Bạc hà, bưởi, quế, gừng",
        "use": "Nhà ẩm, ám mùi thức ăn"
      },
      {
        "name": "Xua muỗi",
        "weight": "100 g",
        "items": "Sả, hương thảo, bạc hà, hương nhu",
        "use": "Chiều tối, mùa mưa"
      },
      {
        "name": "Hương ấm",
        "weight": "100 g",
        "items": "Khuynh diệp, bưởi, gừng, sả",
        "use": "Ngày se lạnh, thích mùi ấm"
      }
    ],
    "reviews": [],
    "cardName": "Bộ xông màu sô cô la 13 cm",
    "labels": {
      "Bộ sản phẩm": "Số món",
      "Thảo mộc kèm": "Gói thảo mộc",
      "Nhà mới - Khai trương": "Nhà mới, khai trương",
      "13cm - 4 món không rế": "4 món · Không rế",
      "13cm - 5 món có rế": "5 món · Có rế"
    }
  },
  {
    "id": "p_1777474804043_1b5kn",
    "sku": "SP-17395821075",
    "categoryId": "combo",
    "name": "Bộ xông nhà trải nghiệm Phương Lâm",
    "price": 88000,
    "originalPrice": 125000,
    "shortDesc": "Gồm bếp 13 hoặc 16 cm, 30 g thảo mộc và 1 viên nến 4 giờ. Đế nến bán riêng ở trang Phụ kiện xông nhà Phương Lâm.",
    "tag": "Nổi bật",
    "weight": 1300,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/bo-xong-tiet-kiem.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-4.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-3.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_194717189919",
        "name": "13cm - trải nghiệm",
        "sku": "",
        "price": 88000,
        "originalPrice": 125000,
        "weight": 1300,
        "image": "/assets/products/uploads/bo-xong-tiet-kiem.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_194717189920",
        "name": "16cm - trải nghiệm",
        "sku": "",
        "price": 98000,
        "originalPrice": 140000,
        "weight": 1300,
        "image": "/assets/products/uploads/bo-xong-tiet-kiem.webp",
        "options": {}
      }
    ],
    "slug": "bo-xong-nha-trai-nghiem-tiet-kiem-chi-phi-i-phuong-lam",
    "seoTitle": "Bộ xông nhà trải nghiệm bếp niêu + thảo mộc | Phương Lâm",
    "seoDescription": "Bộ xông nhà trải nghiệm gồm bếp niêu đất nung 13 hoặc 16 cm, 30 g thảo mộc 5 loại và 1 nến tealight 4 giờ. Không cần đế nến vẫn dùng được.",
    "reviews": [
      {
        "name": "s*****3",
        "rating": 5,
        "comment": "Đóng gói rất chỉn chu, kỹ lưỡng. Tư vấn nhanh, nhiệt tình và hỗ trợ hết sức tử tế. Sản phẩm đẹp, chắc chắn. Lần đầu mua đồ gốm online mà hài lòng quá chừng. Rất gợi ý mọi người lựa chọn shop này vì sự uy tín",
        "source": "Shopee",
        "date": "2026-04-03",
        "images": [
          "/assets/reviews/p_1777474804043_1b5kn-0-0.webp",
          "/assets/reviews/p_1777474804043_1b5kn-0-1.webp"
        ]
      },
      {
        "name": "ha***13",
        "rating": 5,
        "comment": "Đã nhận được hàng. Giao hàng nhanh. Đóng gói cẩn thận. Sẽ ủng hộ tiếp khi cần thiết. Thanks",
        "source": "Shopee",
        "date": "2026-08-04"
      },
      {
        "name": "bn***95",
        "rating": 5,
        "comment": "Giao hàng nhanh. Đóng gói kĩ lưỡng. Giao hàng đúng và đủ sản phẩm",
        "source": "Shopee",
        "date": "2026-06-10"
      },
      {
        "name": "b*****n",
        "rating": 5,
        "comment": "Mùi hương:shop dễ thương sản phẩm rất ok nha.",
        "source": "Shopee",
        "date": "2026-11-13"
      },
      {
        "name": "ho***20",
        "rating": 5,
        "comment": "Bếp đẹp, vừa dùng cho gia đình! 👍👍👍",
        "source": "Shopee",
        "date": "2026-06-10"
      }
    ],
    "cardName": "Bộ xông dùng thử",
    "labels": {
      "Phân loại": "Cỡ bếp",
      "13cm - trải nghiệm": "Bếp 13 cm",
      "16cm - trải nghiệm": "Bếp 16 cm"
    }
  },
  {
    "id": "shopee_17395821074",
    "sku": "SP-17395821074",
    "categoryId": "combo",
    "name": "Bếp xông thảo mộc đất nung bán lẻ",
    "price": 74000,
    "originalPrice": 105000,
    "shortDesc": "Gồm bếp và nắp, có cỡ 10, 13 và 16 cm. Đế nến, nến và thảo mộc bán riêng.",
    "tag": "Nổi bật",
    "weight": 1300,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1791428815270-chatgpt-image-20-06-12-11-thg-5-2026.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-5.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-4.webp",
      "/assets/products/uploads/bo-bep-xong-kem-re-3.webp"
    ],
    "variants": [
      {
        "id": "shopee_17395821074__10cm",
        "name": "10cm - bếp lẻ",
        "sku": "",
        "price": 74000,
        "originalPrice": 105000,
        "weight": 1300,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-5.webp",
        "options": {}
      },
      {
        "id": "shopee_17395821074__shopee_variant_194717189919",
        "name": "13cm - bếp lẻ",
        "sku": "",
        "price": 81000,
        "originalPrice": 115000,
        "weight": 1300,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-4.webp",
        "options": {}
      },
      {
        "id": "shopee_17395821074__shopee_variant_194717189920",
        "name": "16cm - bếp lẻ",
        "sku": "",
        "price": 91000,
        "originalPrice": 130000,
        "weight": 1300,
        "image": "/assets/products/uploads/bo-bep-xong-kem-re-3.webp",
        "options": {}
      }
    ],
    "slug": "bep-xong-le-xong-thao-moc-bo-ket-khu-mui-thom-nha",
    "seoTitle": "Bếp xông thảo mộc đất nung bán lẻ | Phương Lâm",
    "seoDescription": "Bếp xông thảo mộc đất nung bán lẻ gồm bếp và nắp, cỡ 10, 13 hoặc 16 cm. Dùng với nến tealight để làm nóng thảo mộc khô khi xông nhà.",
    "code": "S04",
    "reviews": [
      {
        "name": "ho***29",
        "rating": 5,
        "comment": "Khá là ấn tượng vì shop gói hàng quá hợp lý, có thể nói là bao ship bất cẩn. - Shop đóng gói bao bì cẩn thận. - Hàng được vận chuyển chắc chắn. - Giá cả phù hợp với chất lượng. - Sẽ tiếp tục ủng hộ shop.",
        "source": "Shopee",
        "date": "2025-02-20",
        "images": [
          "/assets/reviews/17395821074-0-0.webp",
          "/assets/reviews/17395821074-0-1.webp"
        ]
      },
      {
        "name": "tr***68",
        "rating": 5,
        "comment": "Sản phẩm đúng mô tả, shop chuẩn bị hàng nhanh, gói hàng cũng rất kỹ lưỡng, lần đầu mua cực hài lòng, giá ưu đãi rẻ, còn có thư cảm ơn dễ thương lắm lắm luôn ấy, sẽ tiếp tục ủng hộ shop",
        "source": "Shopee",
        "date": "2026-04-21",
        "images": [
          "/assets/reviews/17395821074-1-0.webp",
          "/assets/reviews/17395821074-1-1.webp"
        ]
      },
      {
        "name": "e*****2",
        "rating": 5,
        "comment": "Shop giao hàng nhanh, đầy đủ, gói rất kĩ lưỡng. Trời lạnh nên mua thử để xông phòng, cảm giác ấm cúng không gian lắm ạ, mùi mix theo sở thích, khuyến khích mn nên mua👍🏻",
        "source": "Shopee",
        "date": "2024-12-17",
        "images": [
          "/assets/reviews/17395821074-2-0.webp",
          "/assets/reviews/17395821074-2-1.webp"
        ]
      },
      {
        "name": "mi***31",
        "rating": 5,
        "comment": "Shop hỗ trợ cực kỳ nhiệt tình, thân thiện, nhanh, rốp rẻng, hàng đóng gói chắc chắn, bếp tiện lắm. Khen nhiều quá ngta bảo ảo chứ rep 100đ cho shop khoảng service😍",
        "source": "Shopee",
        "date": "2024-08-21",
        "images": [
          "/assets/reviews/17395821074-3-0.webp"
        ]
      },
      {
        "name": "na***91",
        "rating": 5,
        "comment": "Sản phẩm giao nhanh bất ngờ luôn. Mùi xông thảo mộc cực kì dễ chịu, lâu lâu có khói nhè nhẹ bay lên thôi chớ không bị khói um gay gắt đâu. 10 điểm nè",
        "source": "Shopee",
        "date": "2024-09-17",
        "images": [
          "/assets/reviews/17395821074-4-0.webp",
          "/assets/reviews/17395821074-4-1.webp"
        ]
      },
      {
        "name": "h*****8",
        "rating": 5,
        "comment": "Bếp nhỏ nhỏ xinh xinh, đóng gói kỹ quá chừng đến mức tự tin không cần khách quay video mở hàng. Bồ kết sạch và thơm! Nhận đơn và giao hàng rất nhanh.",
        "source": "Shopee",
        "date": "2025-02-16",
        "images": [
          "/assets/reviews/17395821074-5-0.webp",
          "/assets/reviews/17395821074-5-1.webp"
        ]
      },
      {
        "name": "an***xe",
        "rating": 5,
        "comment": "Nhận được hàng rồi cảm ơn shop đã nhiệt tình, nhanh chóng đổi lại sản phẩm nguyên vẹn cho mình, sử dụng thử nếu ok sẽ tiếp tục ủng hộ shop!!!",
        "source": "Shopee",
        "date": "2026-05-19",
        "images": [
          "/assets/reviews/17395821074-6-0.webp"
        ]
      },
      {
        "name": "da***nd",
        "rating": 5,
        "comment": "Giao hàng nhanh , hàng chắc chắn ok á mọi người nên mua nha, e săn sale nên giá cũng ok . Dễ lắp ráp . Sẽ ủng hộ shop lần sau ạ. Cảm ơn shop",
        "source": "Shopee",
        "date": "2024-08-17"
      },
      {
        "name": "s*****6",
        "rating": 5,
        "comment": "Đóng gói rất chắn chắn, shop rất tử tế đóng gói đầy đủ cẩn thận, ship nhanh, còn tặng quà, rất thơm rất chất lượng, sẽ mua lại nhìu lần",
        "source": "Shopee",
        "date": "2024-12-01",
        "images": [
          "/assets/reviews/17395821074-8-0.webp"
        ]
      }
    ],
    "cardName": "Bếp xông đất nung bán lẻ",
    "labels": {
      "Phân loại": "Cỡ bếp",
      "10cm - bếp lẻ": "Bếp 10 cm",
      "13cm - bếp lẻ": "Bếp 13 cm",
      "16cm - bếp lẻ": "Bếp 16 cm"
    }
  },
  {
    "id": 1,
    "sku": "PL-001",
    "categoryId": "nen-thom",
    "name": "Nến tealight 4 giờ loại Mai Phương Lâm",
    "price": 38000,
    "originalPrice": 60000,
    "shortDesc": "Nến không mùi, vỏ nhôm. Chọn màu và số lượng 20, 50 hoặc 100 viên.",
    "tag": "Bán chạy",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu",
        "values": [
          "Trắng",
          "Vàng",
          "Đỏ"
        ]
      },
      {
        "name": "Số lượng",
        "values": [
          "2 Vỉ 4h = 20 viên",
          "50 Viên 4h",
          "Hộp 100 Viên 4h"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1777435799447-chatgpt-image-14-52-27-22-thg-4-2026.webp",
      "/assets/products/uploads/1777435820024-image.webp",
      "/assets/products/uploads/1777455528964-chatgpt-image-16-31-23-29-thg-4-2026.webp",
      "/assets/products/uploads/1794453501545-nen-tea-lights-apollo-imex-am-ap.webp",
      "/assets/products/uploads/1791376424822-image.webp",
      "/assets/products/uploads/1777455636813-chatgpt-image-16-12-04-29-thg-4-2026.webp",
      "/assets/products/uploads/1777435866129-nen-tealight-ban-tho-gia-dinh.webp",
      "/assets/products/uploads/1794453528407-lo-dat-thao-moc-ben-hoa-mai-2.webp",
      "/assets/products/uploads/1794453534297-chatgpt-image-11-00-19-18-thg-5-2026.webp"
    ],
    "reviews": [
      {
        "name": "tra***196",
        "rating": 5,
        "comment": "Đẹp lắm ạ. Mua về đốt xong 2 cục nến rồi, mình đốt bằng combo thảo mộc của shop luôn, mùi thơm dễ chịu. Shop gói hàng cẩn thận rất chắc chắn ạ",
        "source": "Shopee",
        "date": "2023-09-23"
      },
      {
        "name": "min***501",
        "rating": 5,
        "comment": "Giao hàng nhanh, đặt hôm trước hôm sau giao liền. Shop đóng gói đẹp, có tâm, ghi cả lời cảm ơn với tên riêng KH luôn. Giá mua nhiều nên rẻ hơn so với mua ở nhà sách nhiều. Rất đáng mua :D",
        "source": "Shopee",
        "date": "2020-08-24"
      },
      {
        "name": "thu***222",
        "rating": 5,
        "comment": "Xinh iu lắm nha mn, shop viết thiệp với đóng gói kỹ càng lắm. Mình rất ít đánh giá mà phải vào cho shop 5 sao. Mùi thơm dễ chịu lắm, nến nhìn bé bé vậy thôi chứ đốt đc cũng lâu lắm. Nchung là giá hợp lý, hài lòng và dùng hết sẽ ủng hộ shop tiếp",
        "source": "Shopee",
        "date": "2025-08-07"
      },
      {
        "name": "k*****y",
        "rating": 5,
        "comment": "Shop giao đúng lượng mình đặt. Nến đẹp lắm, đúng loại ko mùi 👌 Shop giao nhanh như 1 cơn gió. Shop đóng gói chuẩn, hàng đến nơi ko xẹp ko móp j 👌",
        "source": "Shopee",
        "date": "2026-08-15",
        "images": [
          "/assets/reviews/1-0-0.webp",
          "/assets/reviews/1-0-1.webp"
        ]
      },
      {
        "name": "ng***90",
        "rating": 5,
        "comment": "Nến k mùi màu trắng có hoa mai đẹp, đốt cháy đc tầm 3-4 tiếng , hết sẽ mua dùng tiếp , thấy tốt dễ dùng , mọi ngừoi nên dùng thử",
        "source": "Shopee",
        "date": "2025-08-30"
      },
      {
        "name": "mi***94",
        "rating": 5,
        "comment": "Đúng với mô tả:đúng với mô tả Chất lượng sản phẩm:shop đóng gói cẩn thận Bình xông tinh dầu đẹp lắm",
        "source": "Shopee",
        "date": "2025-07-21",
        "images": [
          "/assets/reviews/1-2-0.webp"
        ]
      },
      {
        "name": "ba***56",
        "rating": 5,
        "comment": "Shop giao nhanh, đóng gói cẩn thận, chỉn chu và đẹp, có kèm theo thư cám ơn nữa",
        "source": "Shopee",
        "date": "2025-05-10",
        "images": [
          "/assets/reviews/1-3-0.webp",
          "/assets/reviews/1-3-1.webp"
        ]
      },
      {
        "name": "18***in",
        "rating": 5,
        "comment": "Mình mua phòng cúp điện nên chưz dùng. Shop giao giống mẫu đăng bán",
        "source": "Shopee",
        "date": "2025-11-26",
        "images": [
          "/assets/reviews/1-4-0.webp"
        ]
      },
      {
        "name": "jo***97",
        "rating": 5,
        "comment": "Shop nay đong goi ky lam va hon may cho khac. Shop ship nhanh.",
        "source": "Shopee",
        "date": "2024-10-03",
        "images": [
          "/assets/reviews/1-5-0.webp",
          "/assets/reviews/1-5-1.webp"
        ]
      }
    ],
    "variants": [
      {
        "id": "pl001_trang_20v",
        "name": "Trắng - 2 Vỉ 4h = 20 viên",
        "sku": "PL-001-TRANG-20V",
        "price": 38000,
        "originalPrice": 60000,
        "weight": 200,
        "image": "/assets/products/uploads/1797433608401-hop-nen-tealight-apollo-trueliving-2.webp",
        "options": {
          "Màu": "Trắng",
          "Số lượng": "2 Vỉ 4h = 20 viên"
        }
      },
      {
        "id": "pl001_trang_50v",
        "name": "Trắng - 50 Viên 4h",
        "sku": "PL-001-TRANG-50V",
        "price": 85000,
        "originalPrice": 110000,
        "weight": 700,
        "image": "/assets/products/uploads/1791376121094-qwey.webp",
        "options": {
          "Màu": "Trắng",
          "Số lượng": "50 Viên 4h"
        }
      },
      {
        "id": "pl001_trang_100v",
        "name": "Trắng - Hộp 100 Viên 4h",
        "sku": "PL-001-TRANG-100V",
        "price": 140000,
        "originalPrice": 180000,
        "weight": 1300,
        "image": "/assets/products/uploads/1797433625816-hop-nen-tea-lights-phuonglam.webp",
        "options": {
          "Màu": "Trắng",
          "Số lượng": "Hộp 100 Viên 4h"
        }
      },
      {
        "id": "pl001_vang_20v",
        "name": "Vàng - 2 Vỉ 4h = 20 viên",
        "sku": "PL-001-VANG-20V",
        "price": 38000,
        "originalPrice": 60000,
        "weight": 200,
        "image": "/assets/products/uploads/1797433798651-hop-nen-tealight-xanh-apollo-imex.webp",
        "options": {
          "Màu": "Vàng",
          "Số lượng": "2 Vỉ 4h = 20 viên"
        }
      },
      {
        "id": "pl001_vang_50v",
        "name": "Vàng - 50 Viên 4h",
        "sku": "PL-001-VANG-50V",
        "price": 85000,
        "originalPrice": 90000,
        "weight": 700,
        "image": "/assets/products/uploads/1791376105634-qwet.webp",
        "options": {
          "Màu": "Vàng",
          "Số lượng": "50 Viên 4h"
        }
      },
      {
        "id": "pl001_vang_100v",
        "name": "Vàng - Hộp 100 Viên 4h",
        "sku": "PL-001-VANG-100V",
        "price": 140000,
        "originalPrice": 180000,
        "weight": 1300,
        "image": "/assets/products/uploads/1797433729163-hop-100-nen-tealight-vang-tuoi.webp",
        "options": {
          "Màu": "Vàng",
          "Số lượng": "Hộp 100 Viên 4h"
        }
      },
      {
        "id": "pl001_do_20v",
        "name": "Đỏ - 2 Vỉ 4h = 20 viên",
        "sku": "PL-001-DO-20V",
        "price": 38000,
        "originalPrice": 60000,
        "weight": 200,
        "image": "/assets/products/uploads/1797433788947-hop-nen-tealight-do-apollo-imex.webp",
        "options": {
          "Màu": "Đỏ",
          "Số lượng": "2 Vỉ 4h = 20 viên"
        }
      },
      {
        "id": "pl001_do_50v",
        "name": "Đỏ - 50 Viên 4h",
        "sku": "PL-001-DO-50V",
        "price": 85000,
        "originalPrice": 110000,
        "weight": 700,
        "image": "/assets/products/uploads/1791376074975-qeqt.webp",
        "options": {
          "Màu": "Đỏ",
          "Số lượng": "50 Viên 4h"
        }
      },
      {
        "id": "pl001_do_100v",
        "name": "Đỏ - Hộp 100 Viên 4h",
        "sku": "PL-001-DO-100V",
        "price": 140000,
        "originalPrice": 180000,
        "weight": 1300,
        "image": "/assets/products/uploads/1797433755709-quang-cao-nen-do-phuong-lam.webp",
        "options": {
          "Màu": "Đỏ",
          "Số lượng": "Hộp 100 Viên 4h"
        }
      }
    ],
    "slug": "nen-tealight-4-gio-phuong-lam-xong-thao-moc-thu-gian-khong-khoi-khong-mui-loai-mai",
    "seoTitle": "Nến tealight 4 giờ loại Mai không khói | Phương Lâm",
    "seoDescription": "Nến tealight loại Mai cháy khoảng 4 giờ/viên, không khói, không mùi, vỏ nhôm. Dùng cho đèn xông tinh dầu, bếp xông thảo mộc. Chọn 20, 50 hoặc 100 viên.",
    "cardName": "Nến tealight Mai 4 giờ",
    "labels": {
      "Số lượng": "Số viên",
      "2 Vỉ 4h = 20 viên": "20 viên (2 vỉ)",
      "50 Viên 4h": "50 viên",
      "Hộp 100 Viên 4h": "100 viên (1 hộp)"
    }
  },
  {
    "id": "p_1777468148980_4ztop",
    "sku": "SP-12551285956",
    "categoryId": "nen-thom",
    "name": "Nến tealight 2 giờ loại Mai Phương Lâm",
    "price": 49000,
    "originalPrice": 70000,
    "shortDesc": "Thời gian cháy thực tế khoảng 1 giờ 35 phút đến 1 giờ 50 phút mỗi viên. Chọn 20, 50 hoặc 100 viên.",
    "tag": "Nổi bật",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu",
        "values": [
          "Trắng",
          "Vàng",
          "Đỏ"
        ]
      },
      {
        "name": "Số lượng",
        "values": [
          "2 Vỉ 2h = 20 viên",
          "50 Viên 2h",
          "Hộp 100 Viên 2h"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1797509623369-hop-100-vien-2h.webp",
      "/assets/products/uploads/1791377316179-image.webp",
      "/assets/products/uploads/1797509663799-chatgpt-image-12-45-26-12-thg-5-2026.webp",
      "/assets/products/uploads/1797509664010-chatgpt-image-12-47-52-12-thg-5-2026.webp",
      "/assets/products/uploads/1797509673629-bep-huong-thao-moc-dat-nung-am-cung.webp"
    ],
    "variants": [
      {
        "id": "p_1777468148980_4ztop__pl001_trang_20v",
        "name": "Trắng - 2 Vỉ 2h = 20 viên",
        "sku": "",
        "price": 49000,
        "originalPrice": 70000,
        "weight": 200,
        "image": "/assets/products/uploads/1797509706669-hop-nen-tealight-apollo-trueliving-2.webp",
        "options": {
          "Màu": "Trắng",
          "Số lượng": "2 Vỉ 2h = 20 viên"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_trang_50v",
        "name": "Trắng - 50 Viên 2h",
        "sku": "",
        "price": 69000,
        "originalPrice": 99000,
        "weight": 700,
        "image": "/assets/products/uploads/nen-2h-50-trang.webp",
        "options": {
          "Màu": "Trắng",
          "Số lượng": "50 Viên 2h"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_trang_100v",
        "name": "Trắng - Hộp 100 Viên 2h",
        "sku": "",
        "price": 129000,
        "originalPrice": 185000,
        "weight": 1300,
        "image": "/assets/products/uploads/nen-2h-100-trang.webp",
        "options": {
          "Màu": "Trắng",
          "Số lượng": "Hộp 100 Viên 2h"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_vang_20v",
        "name": "Vàng - 2 Vỉ 2h = 20 viên",
        "sku": "",
        "price": 49000,
        "originalPrice": 70000,
        "weight": 200,
        "image": "/assets/products/uploads/1797509710744-hop-nen-tealight-xanh-apollo-imex.webp",
        "options": {
          "Màu": "Vàng",
          "Số lượng": "2 Vỉ 2h = 20 viên"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_vang_50v",
        "name": "Vàng - 50 Viên 2h",
        "sku": "",
        "price": 69000,
        "originalPrice": 99000,
        "weight": 700,
        "image": "/assets/products/uploads/nen-2h-50-vang.webp",
        "options": {
          "Màu": "Vàng",
          "Số lượng": "50 Viên 2h"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_vang_100v",
        "name": "Vàng - Hộp 100 Viên 2h",
        "sku": "",
        "price": 129000,
        "originalPrice": 185000,
        "weight": 1300,
        "image": "/assets/products/uploads/nen-2h-100-vang.webp",
        "options": {
          "Màu": "Vàng",
          "Số lượng": "Hộp 100 Viên 2h"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_do_20v",
        "name": "Đỏ - 2 Vỉ 2h = 20 viên",
        "sku": "",
        "price": 49000,
        "originalPrice": 70000,
        "weight": 200,
        "image": "/assets/products/uploads/1797509714217-hop-nen-tealight-do-apollo-imex.webp",
        "options": {
          "Màu": "Đỏ",
          "Số lượng": "2 Vỉ 2h = 20 viên"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_do_50v",
        "name": "Đỏ - 50 Viên 2h",
        "sku": "",
        "price": 69000,
        "originalPrice": 99000,
        "weight": 700,
        "image": "/assets/products/uploads/nen-2h-50-do.webp",
        "options": {
          "Màu": "Đỏ",
          "Số lượng": "50 Viên 2h"
        }
      },
      {
        "id": "p_1777468148980_4ztop__pl001_do_100v",
        "name": "Đỏ - Hộp 100 Viên 2h",
        "sku": "",
        "price": 129000,
        "originalPrice": 185000,
        "weight": 1000,
        "image": "/assets/products/uploads/nen-2h-100-do.webp",
        "options": {
          "Màu": "Đỏ",
          "Số lượng": "Hộp 100 Viên 2h"
        }
      }
    ],
    "slug": "nen-tealight-2-gio-dot-den-xong-tinh-dau-trang-tri-tiec-i-phuong-lam",
    "seoTitle": "Nến tealight 2 giờ loại Mai vỏ nhôm | Phương Lâm",
    "seoDescription": "Nến tealight 2 giờ loại Mai, vỏ nhôm, cháy khoảng 1 giờ 35–50 phút, ít khói. Dùng cho đèn xông, bếp xông, hâm trà. Màu trắng, vàng, đỏ; 20 đến 100 viên.",
    "reviews": [
      {
        "name": "wj***_y",
        "rating": 5,
        "comment": "Ship nhanh Đóng gói cẩn thận Nhìn đẹp và sang Sản phẩm rất hài lòng Sẽ ủng hộ lần sau Cho shop 10d",
        "source": "Shopee",
        "date": "2026-05-04"
      },
      {
        "name": "ph***90",
        "rating": 5,
        "comment": "Thời gian giao hàng nhanh,lần nào mua cũng đc tặng quà,sản phẩm vô cùng chất lượng cho shop 5 *",
        "source": "Shopee",
        "date": "2024-01-03"
      },
      {
        "name": "lo***cm",
        "rating": 5,
        "comment": "Đã nhận được hàng . Đèn sử dụng rất ok. Để dùng hết sẽ mua thêm ủng hộ shop....",
        "source": "Shopee",
        "date": "2024-09-05"
      },
      {
        "name": "aw***80",
        "rating": 5,
        "comment": "giao đúng số lượng và sản phẩm đặt hàng nến đúng mô tả, không mùi, cháy lâu",
        "source": "Shopee",
        "date": "2025-10-20"
      },
      {
        "name": "a*****4",
        "rating": 5,
        "comment": "Nến đốt để xông tinh dầu, giá cả hợp lý, đóng hàng cẩn thân có chống xốc",
        "source": "Shopee",
        "date": "2025-12-21",
        "images": [
          "/assets/reviews/p_1777468148980_4ztop-4-0.webp"
        ]
      },
      {
        "name": "p*****2",
        "rating": 5,
        "comment": "hàng giao nhanh. đóng gói cẩn thận giá rẻ, hàng y hình . sẽ ủng hộ thêm",
        "source": "Shopee",
        "date": "2026-02-04",
        "images": [
          "/assets/reviews/p_1777468148980_4ztop-5-0.webp"
        ]
      },
      {
        "name": "hc***99",
        "rating": 5,
        "comment": "Đơn hàng vừa đặt là hôm sau có liền luôn, cho shop 5 sao , mãi đỉnh",
        "source": "Shopee",
        "date": "2024-08-08"
      },
      {
        "name": "2*****1",
        "rating": 5,
        "comment": "thơm chất lượng cháy lâu Shipper nhiệt tình ship nhanh Mua nl rồ",
        "source": "Shopee",
        "date": "2026-11-16",
        "images": [
          "/assets/reviews/p_1777468148980_4ztop-7-0.webp"
        ]
      },
      {
        "name": "t*****i",
        "rating": 5,
        "comment": "Giaooo hàng nhanhh Săn salee nên giá rẻ nên mua nha mọi người ơi",
        "source": "Shopee",
        "date": "2024-07-29"
      }
    ],
    "cardName": "Nến tealight Mai 2 giờ",
    "labels": {
      "Số lượng": "Số viên",
      "2 Vỉ 2h = 20 viên": "20 viên (2 vỉ)",
      "50 Viên 2h": "50 viên",
      "Hộp 100 Viên 2h": "100 viên (1 hộp)"
    }
  },
  {
    "id": "p_1777435996053_fbofd",
    "sku": "PL-002",
    "categoryId": "nen-thom",
    "name": "Nến tealight 4 giờ loại Trơn Phương Lâm",
    "price": 53000,
    "originalPrice": 75000,
    "shortDesc": "Nến không mùi, vỏ nhôm, dùng cho bếp xông, đèn tinh dầu hoặc để hâm trà.",
    "tag": "Sale",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Số lượng",
        "values": [
          "2 Vỉ 4h = 20 viên",
          "50 Viên 4h",
          "Hộp 100 Viên 4h"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1777436017221-nen-4h-tron-100v.webp",
      "/assets/products/uploads/1777455420691-chatgpt-image-16-14-50-29-thg-4-2026.webp",
      "/assets/products/uploads/1777455426597-chatgpt-image-16-13-51-29-thg-4-2026.webp",
      "/assets/products/uploads/1777455435623-chatgpt-image-16-18-14-29-thg-4-2026.webp",
      "/assets/products/uploads/1777435866129-nen-tealight-ban-tho-gia-dinh.webp",
      "/assets/products/uploads/1797509789050-chatgpt-image-10-05-40-18-thg-5-2026.webp"
    ],
    "variants": [
      {
        "id": "p_1777435996053_fbofd__pl001_trang_20v",
        "name": "2 Vỉ 4h = 20 viên",
        "sku": "PL-001-TRANG-20V",
        "price": 53000,
        "originalPrice": 75000,
        "weight": 200,
        "image": "/assets/products/uploads/1797509797433-hai-hop-nen-tra-xanh-tuoi.webp",
        "options": {
          "Số lượng": "2 Vỉ 4h = 20 viên"
        }
      },
      {
        "id": "p_1777435996053_fbofd__pl001_trang_50v",
        "name": "50 Viên 4h",
        "sku": "PL-001-TRANG-50V",
        "price": 81000,
        "originalPrice": 115000,
        "weight": 700,
        "image": "/assets/products/uploads/nen-4h-50-tron.webp",
        "options": {
          "Số lượng": "50 Viên 4h"
        }
      },
      {
        "id": "p_1777435996053_fbofd__pl001_trang_100v",
        "name": "Hộp 100 Viên 4h",
        "sku": "PL-001-TRANG-100V",
        "price": 151000,
        "originalPrice": 215000,
        "weight": 1300,
        "image": "/assets/products/uploads/1797509807206-hop-100-vien-4h-tron-2.webp",
        "options": {
          "Số lượng": "Hộp 100 Viên 4h"
        }
      }
    ],
    "slug": "nen-tealight-4-gio-phuong-lam-xong-thao-moc-thu-gian-khong-khoi-khong-mui-loai-tron",
    "seoTitle": "Nến tealight 4 giờ loại Trơn không khói | Phương Lâm",
    "seoDescription": "Nến tealight loại Trơn cháy khoảng 4 giờ/viên, vỏ nhôm, không khói, không mùi. Dùng cho bếp xông, đèn tinh dầu, hâm trà. Chọn 20, 50 hoặc 100 viên.",
    "reviews": [
      {
        "name": "an***go",
        "rating": 5,
        "comment": "Nói chung cũng được. Xài hết mua tiếp. Giá cũng tương đối. Mình mua 2 hộp chắc xài cũng nhanh.",
        "source": "Shopee",
        "date": "2024-11-08"
      },
      {
        "name": "ae***23",
        "rating": 5,
        "comment": "Nến tealight rất tốt cháy lâu gần 4h liền shop phục vụ tốt đóng gói cẩn thận. Giao nhanh.",
        "source": "Shopee",
        "date": "2020-05-15"
      },
      {
        "name": "tu***kn",
        "rating": 5,
        "comment": "Hàng chất lượng, shop rất chu đáo, dễ thương. Hàng đi rất nhanh, đóng gói cẩn thận.",
        "source": "Shopee",
        "date": "2024-12-10"
      },
      {
        "name": "h*****2",
        "rating": 5,
        "comment": "Nến xịn nha dùng xong ko bị mùi khét khói, nến này khử mùi và hút mùi tốt ạ",
        "source": "Shopee",
        "date": "2024-07-06",
        "images": [
          "/assets/reviews/p_1777435996053_fbofd-3-0.webp",
          "/assets/reviews/p_1777435996053_fbofd-3-1.webp"
        ]
      },
      {
        "name": "3b***og",
        "rating": 5,
        "comment": "Tinn tế chu đáo nhiệt tình, sp chất lượng thơ.",
        "source": "Shopee",
        "date": "2025-07-17",
        "images": [
          "/assets/reviews/p_1777435996053_fbofd-4-0.webp"
        ]
      },
      {
        "name": "tr***15",
        "rating": 5,
        "comment": "Giao đủ hàng, đúng phân loại sp 👌",
        "source": "Shopee",
        "date": "2020-10-23"
      },
      {
        "name": "ga***03",
        "rating": 5,
        "comment": "Giao hàng siêu nhanh, sản phẩm đúng mô tả, bồ kết ko bị mọt hay mốc, xông phòng rất thơm",
        "source": "Shopee",
        "date": "2023-12-16"
      },
      {
        "name": "sd***hz",
        "rating": 5,
        "comment": "Thời gian cháy:t Chất lượng:thời gian cháy rất lâu Khử mùi:mùi thơm dễ chịu",
        "source": "Shopee",
        "date": "2026-05-30"
      },
      {
        "name": "t*****7",
        "rating": 5,
        "comment": "Giao hàng nhanh,sản phẩm chất lượng. Đã mua nhiều lần dùng khá ổn",
        "source": "Shopee",
        "date": "2025-06-10"
      }
    ],
    "cardName": "Nến tealight trơn 4 giờ",
    "labels": {
      "Số lượng": "Số viên",
      "2 Vỉ 4h = 20 viên": "20 viên (2 vỉ)",
      "50 Viên 4h": "50 viên",
      "Hộp 100 Viên 4h": "100 viên (1 hộp)"
    }
  },
  {
    "id": "shopee_22353875434",
    "sku": "SP-22353875434",
    "categoryId": "thao-moc-xong",
    "name": "Combo thảo mộc khô xông nhà Phương Lâm",
    "price": 46000,
    "originalPrice": 65000,
    "shortDesc": "Chọn một trong 8 gói. Bạn có thể xem thành phần trên bao bì từng gói.",
    "tag": "Bán chạy",
    "weight": 200,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/combo-thao-moc-bia-1.webp",
      "/assets/products/uploads/combo-thao-moc-bia-2.webp",
      "/assets/products/uploads/combo-thao-moc-bia-3.webp",
      "/assets/products/uploads/combo-thao-moc-bia-4.webp",
      "/assets/products/uploads/combo-thao-moc-bia-5.webp",
      "/assets/products/uploads/combo-thao-moc-bia-6.webp",
      "/assets/products/uploads/combo-thao-moc-bia-7.webp",
      "/assets/products/uploads/combo-thao-moc-bia-8.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_238169116862",
        "name": "GÓI THANH LỌC KO KHÍ",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-thanh-loc.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_238169116864",
        "name": "GÓI XÔNG XUA MUỖI",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-xua-muoi.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_238169116859",
        "name": "GÓI XÔNG NHÀ MỚI",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-nha-moi.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_238169116861",
        "name": "GÓI XÔNG THƯ GIÃN",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-thu-gian.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_355817710874",
        "name": "GÓI COMBO 12 LOẠI",
        "sku": "",
        "price": 69000,
        "originalPrice": 98000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-mix12.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_238169116860",
        "name": "GÓI XÔNG KHỬ MÙI",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-khu-mui.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_238169116863",
        "name": "GÓI XÔNG GIẢI CẢM",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-giai-cam.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_286959241893",
        "name": "GÓI XÔNG TẨY UẾ",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 200,
        "image": "/assets/products/uploads/combo-thao-moc-nong-am.webp",
        "options": {}
      }
    ],
    "slug": "combo-thao-moc-xong-nha-phuong-lam-thanh-tay-xua-con-trung",
    "seoTitle": "Combo thảo mộc khô xông nhà phối sẵn | Phương Lâm",
    "seoDescription": "Combo thảo mộc khô phối sẵn theo gói: thư giãn, nhà mới, khử mùi, combo 12 loại… Dùng với bếp xông để xông nhà. Thành phần ghi trên từng gói.",
    "code": "S13",
    "reviews": [
      {
        "name": "tr***68",
        "rating": 5,
        "comment": "Sản phẩm đúng mô tả, 1 gói cũng nhiều dữ lắm tha hồ xông k biết khi nào hết, shop gói hàng kỹ, chuẩn bị hàng nhanh, thư cảm ơn dễ thương cực, lần đầu mua hài lòng lắm, sẽ tiếp tục ủng hộ shop",
        "source": "Shopee",
        "date": "2026-04-21",
        "images": [
          "/assets/reviews/22353875434-0-0.webp",
          "/assets/reviews/22353875434-0-1.webp"
        ]
      },
      {
        "name": "p*****3",
        "rating": 5,
        "comment": "Shop đóng gói rất cẩn thận. Giao hàng nhanh. Mùi thảo mộc dễ chịu. Nếu dùng lâu thaya ổn mình sẽ quay lại mua",
        "source": "Shopee",
        "date": "2026-04-13",
        "images": [
          "/assets/reviews/22353875434-1-0.webp"
        ]
      },
      {
        "name": "v*****y",
        "rating": 5,
        "comment": "Shop đóng gói và giao hàng khá nhanh. Đủ hàng. Lá xông thơm. Nến nhỏ nhỏ mà cháy hơn 3 giờ, khá là ok.",
        "source": "Shopee",
        "date": "2026-01-31",
        "images": [
          "/assets/reviews/22353875434-2-0.webp"
        ]
      },
      {
        "name": "q*****k",
        "rating": 5,
        "comment": "Mùi thơm:very natural Chất lượng:well packed and good quality Không gian:suitable for larger rooms",
        "source": "Shopee",
        "date": "2026-02-23",
        "images": [
          "/assets/reviews/22353875434-3-0.webp"
        ]
      },
      {
        "name": "cy***in",
        "rating": 5,
        "comment": "Hàng ok đúng hàng đúng mẫu, thảo mộc khô thơm, xông tốt, shop phục vụ ok, bao bì đẹp, đóng gói kĩ.",
        "source": "Shopee",
        "date": "2026-02-26",
        "images": [
          "/assets/reviews/22353875434-4-0.webp",
          "/assets/reviews/22353875434-4-1.webp"
        ]
      },
      {
        "name": "y*****8",
        "rating": 5,
        "comment": "nhận hàng nhanh và đốt lên mùi khá dễ chịu, sẽ quay lại mua thêm nhiều mùi khác nhau",
        "source": "Shopee",
        "date": "2026-07-21"
      },
      {
        "name": "ng***11",
        "rating": 5,
        "comment": "Shop giao hàng nhanh… tư vấn hỗ trợ nhiệt tình, rất hài lòng ? Cám ơn bạn shop",
        "source": "Shopee",
        "date": "2026-04-03",
        "images": [
          "/assets/reviews/22353875434-6-0.webp"
        ]
      },
      {
        "name": "ng***68",
        "rating": 5,
        "comment": "Giống shop bán , mình lười chụp lên lấy ảnh đại đại kiếm xu vậy hâhhaha 😆😆😆",
        "source": "Shopee",
        "date": "2026-02-08"
      },
      {
        "name": "a*****n",
        "rating": 5,
        "comment": "Sản phẩm đi đôi với chất lượng giá cả hợp lý, rất tiện ích đáng để mua",
        "source": "Shopee",
        "date": "2026-08-14"
      }
    ],
    "cardName": "Thảo mộc xông nhà phối sẵn",
    "labels": {
      "Phân loại": "Gói thảo mộc",
      "GÓI THANH LỌC KO KHÍ": "Thanh lọc không khí",
      "GÓI XÔNG XUA MUỖI": "Xua muỗi",
      "GÓI XÔNG NHÀ MỚI": "Xông nhà mới",
      "GÓI XÔNG THƯ GIÃN": "Thư giãn",
      "GÓI COMBO 12 LOẠI": "Gói 12 loại",
      "GÓI XÔNG KHỬ MÙI": "Khử mùi",
      "GÓI XÔNG GIẢI CẢM": "Giải cảm",
      "GÓI XÔNG TẨY UẾ": "Tẩy uế"
    }
  },
  {
    "id": "shopee_57058955812",
    "sku": "SP-1",
    "categoryId": "nen-thom",
    "name": "Nến tealight 8 giờ vỏ mica",
    "price": 500000,
    "originalPrice": null,
    "shortDesc": "Vỏ trong suốt, hợp để trang trí. Chọn 5, 10, 20 hoặc 50 viên.",
    "tag": "Mới",
    "weight": 2000,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Phân loại",
        "values": [
          "50 Viên",
          "20 Viên",
          "10 Viên",
          "5 Viên"
        ]
      }
    ],
    "optionImages": {
      "Phân loại": {
        "50 Viên": "/assets/products/uploads/1777456336392-gemini-generated-image-17lmfa17lmfa17lm.webp",
        "20 Viên": "/assets/products/uploads/1797509851768-nen-trang-tri-trong-suot-chay-8-tieng.webp",
        "10 Viên": "/assets/products/uploads/1797509855629-nen-trang-tri-trong-suot-chay-8-tieng.webp",
        "5 Viên": "/assets/products/uploads/1797509846885-nen-trang-tri-trong-suot-chay-8-tieng.webp"
      }
    },
    "images": [
      "/assets/products/uploads/1777463252181-chatgpt-image-16-52-36-29-thg-4-2026.webp",
      "/assets/products/mirrored/1cde6bc9.webp",
      "/assets/products/mirrored/58a68e52.webp",
      "/assets/products/uploads/1777456781347-chatgpt-image-16-56-34-29-thg-4-2026.webp",
      "/assets/products/uploads/1777463257471-gemini-generated-image-pv1ly5pv1ly5pv1l.webp",
      "/assets/products/uploads/1777456967920-chatgpt-image-17-02-27-29-thg-4-2026.webp",
      "/assets/products/uploads/1777457022840-chatgpt-image-17-03-36-29-thg-4-2026.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_277543299479",
        "name": "50 Viên ",
        "sku": "",
        "price": 350000,
        "originalPrice": 550000,
        "weight": 2000,
        "image": "/assets/products/uploads/1777456336392-gemini-generated-image-17lmfa17lmfa17lm.webp",
        "options": {
          "Phân loại": "50 Viên"
        }
      },
      {
        "id": "p_1777455989449_h4bxv",
        "name": "20 Viên",
        "sku": "",
        "price": 145000,
        "originalPrice": 220000,
        "weight": 2000,
        "image": "/assets/products/uploads/1797509851768-nen-trang-tri-trong-suot-chay-8-tieng.webp",
        "options": {
          "Phân loại": "20 Viên"
        }
      },
      {
        "id": "p_1777455991092_3eay7",
        "name": "10 Viên ",
        "sku": "",
        "price": 75000,
        "originalPrice": 110000,
        "weight": 2000,
        "image": "/assets/products/uploads/1797509855629-nen-trang-tri-trong-suot-chay-8-tieng.webp",
        "options": {
          "Phân loại": "10 Viên"
        }
      },
      {
        "id": "p_1777456018392_mnrfv",
        "name": "5 Viên ",
        "sku": "",
        "price": 38000,
        "originalPrice": 55000,
        "weight": 2000,
        "image": "/assets/products/uploads/1797509846885-nen-trang-tri-trong-suot-chay-8-tieng.webp",
        "options": {
          "Phân loại": "5 Viên"
        }
      }
    ],
    "slug": "nen-tealight-8-gio-trang-tri-tiec-anh-sang-am-chay-on-dinh-l-phuong-lam",
    "seoTitle": "Nến tealight vỏ mica trong suốt 8 giờ | Phương Lâm",
    "seoDescription": "Nến tealight vỏ mica trong suốt, cháy khoảng 8 giờ/viên, ánh sáng đẹp cho trang trí bàn tiệc, phòng ngủ, spa. Chọn 5, 10, 20 hoặc 50 viên.",
    "code": "S58",
    "reviews": [],
    "cardName": "Nến tealight 8 giờ vỏ mica",
    "labels": {
      "Phân loại": "Số viên",
      "5 Viên": "5 viên",
      "10 Viên": "10 viên",
      "20 Viên": "20 viên",
      "50 Viên": "50 viên"
    }
  },
  {
    "id": "shopee_54450013830",
    "sku": "SP-54450013830",
    "categoryId": "nen-tru",
    "name": "Nến trụ trắng nhiều kích thước",
    "price": 120000,
    "originalPrice": null,
    "shortDesc": "Chọn cỡ S, M hoặc L. Thời gian cháy khoảng 48–90 giờ tùy cỡ.",
    "tag": "",
    "weight": 800,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/mirrored/9da69a94.webp",
      "/assets/products/mirrored/864e6aef.webp",
      "/assets/products/mirrored/ceb830cf.webp",
      "/assets/products/mirrored/b9afc202.webp",
      "/assets/products/mirrored/dc71bd43.webp",
      "/assets/products/mirrored/8b174002.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_405001591546",
        "name": "Size M 7x15",
        "sku": "",
        "price": 109000,
        "originalPrice": 150000,
        "weight": 800,
        "image": "",
        "options": {}
      },
      {
        "id": "shopee_variant_405001591547",
        "name": "Size L 7x20",
        "sku": "",
        "price": 138000,
        "originalPrice": 200000,
        "weight": 800,
        "image": "",
        "options": {}
      },
      {
        "id": "shopee_variant_405001591545",
        "name": "Size S 7x10",
        "sku": "",
        "price": 82000,
        "originalPrice": 120000,
        "weight": 800,
        "image": "",
        "options": {}
      }
    ],
    "slug": "nen-tru-trang-72h-trang-tri-ban-tiec-chay-em-khong-khoi",
    "seoTitle": "Nến trụ trắng không khói 3 cỡ S, M, L | Phương Lâm",
    "seoDescription": "Nến trụ trắng không khói, cỡ S 7x10 cm (48 giờ), M 7x15 cm (68 giờ), L 7x20 cm (90 giờ). Trang trí bàn tiệc, tiệc cưới, nhà hàng, phòng khách.",
    "code": "S07",
    "reviews": [],
    "cardName": "Nến trụ trắng",
    "labels": {
      "Phân loại": "Cỡ nến",
      "Size S 7x10": "S · 7 × 10 cm",
      "Size M 7x15": "M · 7 × 15 cm",
      "Size L 7x20": "L · 7 × 20 cm"
    }
  },
  {
    "id": "shopee_41330081336",
    "sku": "SP-41330081336",
    "categoryId": "phu-kien",
    "name": "Phụ kiện xông nhà Phương Lâm – đủ món",
    "price": 18000,
    "originalPrice": 25000,
    "shortDesc": "Chọn từng món bạn cần, từ nắp bếp, rế lót, đế nến đến khay đốt gỗ.",
    "tag": "Sale",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Phân loại",
        "values": [
          "Nắp bếp 13cm",
          "Nắp bếp 15cm",
          "Rế lót 10-13cm",
          "Rế lót 16cm",
          "Đế nến đất nung",
          "Đế gốm trắng",
          "Đế gốm đen",
          "Đế nhôm trắng",
          "Đế nhôm đen",
          "Khay đốt gỗ trắng",
          "Khay đốt gỗ trắng đốm"
        ]
      }
    ],
    "optionImages": {
      "Phân loại": {
        "Nắp bếp 13cm": "/assets/products/uploads/pl-v-nap.webp",
        "Nắp bếp 15cm": "/assets/products/uploads/pl-v-nap.webp",
        "Rế lót 10-13cm": "/assets/products/uploads/pl-v-re.webp",
        "Rế lót 16cm": "/assets/products/uploads/pl-v-re.webp",
        "Đế nến đất nung": "/assets/products/uploads/pl-v-de-nieu.webp",
        "Đế gốm trắng": "/assets/products/uploads/pl-v-gom-trang.webp",
        "Đế gốm đen": "/assets/products/uploads/pl-v-gom-den.webp",
        "Đế nhôm trắng": "/assets/products/uploads/pl-v-nhom-trang.webp",
        "Đế nhôm đen": "/assets/products/uploads/pl-v-nhom-den.webp",
        "Khay đốt gỗ trắng": "/assets/products/uploads/pl-v-khay-trang.webp",
        "Khay đốt gỗ trắng đốm": "/assets/products/uploads/pl-v-khay-nau.webp"
      }
    },
    "images": [
      "/assets/products/uploads/phu-kien-bo-2.webp",
      "/assets/products/uploads/phu-kien-bo-3.webp",
      "/assets/products/uploads/phu-kien-bo-4.webp",
      "/assets/products/uploads/phu-kien-bo-1.webp",
      "/assets/products/uploads/phu-kien-bo-5.webp",
      "/assets/products/uploads/phu-kien-bo-6.webp",
      "/assets/products/uploads/phu-kien-bo-7.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_335787476784",
        "name": "Nắp bếp 13cm",
        "sku": "",
        "price": 18000,
        "originalPrice": 25000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-nap.webp",
        "options": {
          "Phân loại": "Nắp bếp 13cm"
        }
      },
      {
        "id": "shopee_variant_335787476785",
        "name": "Nắp bếp 15cm",
        "sku": "",
        "price": 21000,
        "originalPrice": 30000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-nap.webp",
        "options": {
          "Phân loại": "Nắp bếp 15cm"
        }
      },
      {
        "id": "shopee_variant_335787476783",
        "name": "Rế lót 10-13cm",
        "sku": "",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-re.webp",
        "options": {
          "Phân loại": "Rế lót 10-13cm"
        }
      },
      {
        "id": "shopee_41330081336__4",
        "name": "Rế lót 16cm",
        "sku": "",
        "price": 22000,
        "originalPrice": 31500,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-re.webp",
        "options": {
          "Phân loại": "Rế lót 16cm"
        }
      },
      {
        "id": "shopee_variant_335787476782",
        "name": "Đế nến đất nung",
        "sku": "",
        "price": 20000,
        "originalPrice": 29000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-de-nieu.webp",
        "options": {
          "Phân loại": "Đế nến đất nung"
        }
      },
      {
        "id": "shopee_41330081336__6",
        "name": "Đế gốm trắng",
        "sku": "",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-gom-trang.webp",
        "options": {
          "Phân loại": "Đế gốm trắng"
        }
      },
      {
        "id": "shopee_41330081336__7",
        "name": "Đế gốm đen",
        "sku": "",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-gom-den.webp",
        "options": {
          "Phân loại": "Đế gốm đen"
        }
      },
      {
        "id": "shopee_41330081336__8",
        "name": "Đế nhôm trắng",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-nhom-trang.webp",
        "options": {
          "Phân loại": "Đế nhôm trắng"
        }
      },
      {
        "id": "shopee_41330081336__9",
        "name": "Đế nhôm đen",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-nhom-den.webp",
        "options": {
          "Phân loại": "Đế nhôm đen"
        }
      },
      {
        "id": "shopee_41330081336__10",
        "name": "Khay đốt gỗ trắng",
        "sku": "",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-khay-trang.webp",
        "options": {
          "Phân loại": "Khay đốt gỗ trắng"
        }
      },
      {
        "id": "shopee_41330081336__11",
        "name": "Khay đốt gỗ trắng đốm",
        "sku": "",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-khay-nau.webp",
        "options": {
          "Phân loại": "Khay đốt gỗ trắng đốm"
        }
      }
    ],
    "slug": "bo-phu-kien-xong-nha-dat-nung-dung-bep-nieu-tien-loi",
    "seoTitle": "Phụ kiện xông nhà: nắp, rế, đế nến, khay | Phương Lâm",
    "seoDescription": "Tất cả phụ kiện bếp xông trong một link: nắp, rế lót, đế nến đất nung, gốm, nhôm và khay đốt gỗ. Bán lẻ từng món.",
    "code": "S38",
    "reviews": [],
    "cardName": "Phụ kiện bếp xông bán lẻ",
    "labels": {
      "Phân loại": "Món phụ kiện",
      "Nắp bếp 13cm": "Nắp bếp 13 cm",
      "Nắp bếp 15cm": "Nắp bếp 15 cm",
      "Rế lót 10-13cm": "Rế lót 10–13 cm",
      "Rế lót 16cm": "Rế lót 16 cm"
    }
  },
  {
    "id": "shopee_40170692234",
    "sku": "SP-40170692234",
    "categoryId": "nu-tram",
    "name": "Nụ trầm hương dùng với lư xông hoặc thác khói",
    "price": 400000,
    "originalPrice": null,
    "shortDesc": "Dùng với lư xông hoặc thác khói. Mỗi nụ cháy khoảng 20–30 phút. Có hũ 40 và 65 nụ.",
    "tag": "",
    "weight": 300,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/mirrored/bf9f8e4c.webp",
      "/assets/products/mirrored/779a83f5.webp",
      "/assets/products/mirrored/278345e8.webp",
      "/assets/products/mirrored/d2555353.webp",
      "/assets/products/mirrored/b7d7fd04.webp",
      "/assets/products/mirrored/7b0c2719.webp",
      "/assets/products/mirrored/dcbcf461.webp",
      "/assets/products/mirrored/d1844a96.webp",
      "/assets/products/mirrored/3794a125.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_271689735957",
        "name": "HŨ 65 NỤ",
        "sku": "",
        "price": 260000,
        "originalPrice": 450000,
        "weight": 300,
        "image": "/assets/products/mirrored/ce1c8e75.webp",
        "options": {}
      },
      {
        "id": "shopee_variant_271689735956",
        "name": "HŨ 40 NỤ",
        "sku": "",
        "price": 168000,
        "originalPrice": 350000,
        "weight": 300,
        "image": "/assets/products/mirrored/ce1c8e75.webp",
        "options": {}
      }
    ],
    "slug": "nu-tram-huong-tu-nhien-xong-nha-thien-dinh-thom-diu",
    "seoTitle": "Nụ trầm hương cho thác khói, lư xông | Phương Lâm",
    "seoDescription": "Nụ trầm hương dùng với thác khói hoặc lư xông, mỗi nụ cháy khoảng 20–30 phút. Chọn hũ 40 nụ hoặc 65 nụ. Đậy kín, bảo quản nơi khô ráo.",
    "code": "S41",
    "reviews": [],
    "cardName": "Nụ trầm hương",
    "labels": {
      "Phân loại": "Cỡ hũ",
      "HŨ 65 NỤ": "Hũ 65 nụ",
      "HŨ 40 NỤ": "Hũ 40 nụ"
    }
  },
  {
    "id": "shopee_29011454025",
    "sku": "PL-004",
    "categoryId": "nen-thom",
    "name": "Nến tealight 4 giờ hương lài",
    "price": 62000,
    "originalPrice": 89000,
    "shortDesc": "Nến sáp cọ, vỏ nhôm. Có gói 20, 50 hoặc 100 viên.",
    "tag": "Sale",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Số lượng",
        "values": [
          "2 Vỉ 4h = 20 viên",
          "50 Viên 4h",
          "Hộp 100 Viên 4h"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1777466312414-image.webp",
      "/assets/products/mirrored/5c62b76f.webp",
      "/assets/products/mirrored/0ac3e598.webp",
      "/assets/products/mirrored/aa119daa.webp",
      "/assets/products/mirrored/a0dd2034.webp",
      "/assets/products/mirrored/3e814638.webp",
      "/assets/products/mirrored/47b5cf43.webp",
      "/assets/products/uploads/1777457727432-chatgpt-image-17-15-20-29-thg-4-2026.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_185395649762",
        "name": "50 Viên 4h",
        "sku": "",
        "price": 140000,
        "originalPrice": 200000,
        "weight": 700,
        "image": "/assets/products/uploads/nen-lai-50.webp",
        "options": {
          "Số lượng": "50 Viên 4h"
        }
      },
      {
        "id": "shopee_variant_185395649763",
        "name": "2 Vỉ 4h = 20 viên",
        "sku": "",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 200,
        "image": "/assets/products/uploads/nen-lai-20.webp",
        "options": {
          "Số lượng": "2 Vỉ 4h = 20 viên"
        }
      },
      {
        "id": "shopee_variant_185395649761",
        "name": "Hộp 100 Viên 4h",
        "sku": "",
        "price": 245000,
        "originalPrice": 350000,
        "weight": 1500,
        "image": "/assets/products/uploads/nen-lai-100.webp",
        "options": {
          "Số lượng": "Hộp 100 Viên 4h"
        }
      }
    ],
    "slug": "nen-tealight-4-gio-huong-lai-trang-tri-tiec-khong-khoi-l-phuong-lam",
    "seoTitle": "Nến tealight hương lài cháy 4 giờ | Phương Lâm",
    "seoDescription": "Nến tealight hương lài cháy khoảng 4 giờ/viên, không khói, vỏ nhôm, sáp cọ. Trang trí tiệc, phòng ngủ, spa, quán cà phê. Chọn 20, 50 hoặc 100 viên.",
    "code": "S11",
    "reviews": [
      {
        "name": "ml***89",
        "rating": 5,
        "comment": "Nến cháy được rất là lâu, ko nhanh hết như nến cốc thông thường, vì vậy mà tính ra rất tiết kiệm luôn ạ. Ảnh trên là mình đã đốt được hơn 2 tiếng rồi mà vẫn còn gần đầy dầu. Nhà m thường dùng để khử mùi nhà tắm, xông tinh dầu quế cho thơm phòng. Mùa này thời tiết miền Bắc ẩm ương, dùng rất phù hợp",
        "source": "Shopee",
        "date": "2026-04-02"
      },
      {
        "name": "x*****3",
        "rating": 5,
        "comment": "Sản phẩm bên shop rất ok, mình cũng đã mua sử dụng vài lần. Thơm mùi lài dịu nhẹ. Mong vẫn mua được sản phẩm bên shop chất lượng và giá tốt. Cảm ơn shop",
        "source": "Shopee",
        "date": "2026-10-06",
        "images": [
          "/assets/reviews/29011454025-1-0.webp"
        ]
      },
      {
        "name": "xu***03",
        "rating": 5,
        "comment": "Mình mua bên shop vài lần sử dụng thấy thơm dịu nhẹ mùi lài. Sản phẩm nến cháy rất lâu ah. Sẽ ủng hộ shop lần sau khi có nhu cầu. Cảm ơn shop",
        "source": "Shopee",
        "date": "2026-08-09",
        "images": [
          "/assets/reviews/29011454025-2-0.webp"
        ]
      },
      {
        "name": "mi***76",
        "rating": 5,
        "comment": "Mua sản phẩm này là lần 2,nến thơm mùi lài lắm nên mình rất thích,shop đóng gói rất chắc chắn cẩn thận,sẽ còn tiếp tục ủng hộ shop nhé!",
        "source": "Shopee",
        "date": "2025-06-04",
        "images": [
          "/assets/reviews/29011454025-3-0.webp"
        ]
      },
      {
        "name": "n*****9",
        "rating": 5,
        "comment": "Đã nhận hàng rồi đây, mở hộp ra là mùi thơm phản phất, hình hoa mai đầy đặn, rất hài lòng với shop, sẽ ủng hộ lần sau nhé",
        "source": "Shopee",
        "date": "2025-05-29",
        "images": [
          "/assets/reviews/29011454025-4-0.webp",
          "/assets/reviews/29011454025-4-1.webp"
        ]
      },
      {
        "name": "th***05",
        "rating": 5,
        "comment": "Mặt hàng rất ok, chất lượng phù hợp với giá tiền , nhân viên tư vấn nhiệt tình, lần sau sẽ ủng hộ tiếp ạ. Minh cảm ơn",
        "source": "Shopee",
        "date": "2025-04-15"
      },
      {
        "name": "mi***76",
        "rating": 5,
        "comment": "Đã mua sản phẩm bên shop nhiều lần rồi,nến thơm mùi lài,sẽ ủng hộ sản phẩm của shop dài lâu,cảm ơn shop nhiều nhé!",
        "source": "Shopee",
        "date": "2026-03-08",
        "images": [
          "/assets/reviews/29011454025-7-0.webp",
          "/assets/reviews/29011454025-7-1.webp"
        ]
      },
      {
        "name": "t*****1",
        "rating": 5,
        "comment": "Shop rất đáng yêu khi nhắn gửi những dòng nhỏ nhắn này! Mong shop luôn nhận được những điều may mắn vui vẻ!",
        "source": "Shopee",
        "date": "2025-07-02",
        "images": [
          "/assets/reviews/29011454025-8-0.webp",
          "/assets/reviews/29011454025-8-1.webp"
        ]
      }
    ],
    "cardName": "Nến tealight 4 giờ hương lài",
    "labels": {
      "Số lượng": "Số viên",
      "2 Vỉ 4h = 20 viên": "20 viên (2 vỉ)",
      "50 Viên 4h": "50 viên",
      "Hộp 100 Viên 4h": "100 viên (1 hộp)"
    }
  },
  {
    "id": "shopee_28422178672",
    "sku": "SP-28422178672",
    "categoryId": "phu-kien",
    "name": "Nắp đất nung cho bếp niêu xông thảo mộc",
    "price": 18000,
    "originalPrice": 25000,
    "shortDesc": "Đo đường kính nắp cũ trước khi chọn cỡ 13 hoặc 15 cm.",
    "tag": "Sale",
    "weight": 300,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Kích cỡ",
        "values": [
          "Nắp Size 13cm",
          "Nắp Size 15cm"
        ]
      }
    ],
    "optionImages": {
      "Kích cỡ": {
        "Nắp Size 13cm": "/assets/products/uploads/pl-v-nap.webp",
        "Nắp Size 15cm": "/assets/products/uploads/pl-v-nap.webp"
      }
    },
    "images": [
      "/assets/products/uploads/phu-kien-nap-1.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_247374495674",
        "name": "Nắp Size 13cm",
        "sku": "",
        "price": 18000,
        "originalPrice": 25000,
        "weight": 300,
        "image": "/assets/products/uploads/pl-v-nap.webp",
        "options": {
          "Kích cỡ": "Nắp Size 13cm"
        }
      },
      {
        "id": "shopee_variant_247374495675",
        "name": "Nắp Size 15cm",
        "sku": "",
        "price": 21000,
        "originalPrice": 30000,
        "weight": 300,
        "image": "/assets/products/uploads/pl-v-nap.webp",
        "options": {
          "Kích cỡ": "Nắp Size 15cm"
        }
      }
    ],
    "slug": "nap-bep-nieu-xong-thao-moc-dat-nung-chiunhiet",
    "seoTitle": "Nắp đất nung cho bếp niêu xông thảo mộc | Phương Lâm",
    "seoDescription": "Nắp đất nung thay thế cho bếp niêu xông thảo mộc, đường kính 13 cm hoặc 15 cm, làm từ đất sét. Đặt thảo mộc lên nắp, đốt nến bên dưới để tỏa hương.",
    "code": "S31",
    "reviews": [
      {
        "name": "h*****a",
        "rating": 5,
        "comment": "Shop gói hàng cẩn thận,xác nhận đơn lẹ,chất lượng sản phẩm khá ổn,shipper lịch sự gọi trước khi giao hàng,có nhu cầu sẽ ủng hộ thêm",
        "source": "Shopee",
        "date": "2025-01-15"
      },
      {
        "name": "th***nh",
        "rating": 5,
        "comment": "Shop đóng gói và chuẩn bị hàng nhanh chóng, đơn vị vận chuyển và thần tốc, shop giao đủ đơn hàng, sản phẩm chất lượng tốt",
        "source": "Shopee",
        "date": "2026-06-18"
      },
      {
        "name": "tr***ee",
        "rating": 5,
        "comment": "Shop giao hàng nhanh đúng hàng .năm sao cho shop .shop đóng gói cẩn thận .lần sau sẽ ủng hộ tiếp",
        "source": "Shopee",
        "date": "2025-12-30",
        "images": [
          "/assets/reviews/28422178672-2-0.webp"
        ]
      },
      {
        "name": "hu***ld",
        "rating": 5,
        "comment": "Giao hàng nhanh. Shop đóng gói cẩn thận. Mua nắp 15 mà giao nắp 17 to đùng ko vừa bếp.",
        "source": "Shopee",
        "date": "2025-12-17",
        "images": [
          "/assets/reviews/28422178672-3-0.webp"
        ]
      },
      {
        "name": "ho***89",
        "rating": 5,
        "comment": "Đã nhận được kiện hàng với đầy đủ các sản phẩm, cảm ơn Shop gửi hàng nhanh.",
        "source": "Shopee",
        "date": "2025-03-26",
        "images": [
          "/assets/reviews/28422178672-4-0.webp"
        ]
      },
      {
        "name": "24***_z",
        "rating": 5,
        "comment": "Hàng giao rất nhanh, đóng gói rất cẩn thận và kỹ, giao đúng mẫu sản phẩm chọn mua",
        "source": "Shopee",
        "date": "2026-09-12"
      },
      {
        "name": "co***nh",
        "rating": 5,
        "comment": "Nắp khá đẹp ,đúng với mô tả shop gói hàng chống sốc rất cẩn thận",
        "source": "Shopee",
        "date": "2026-06-01"
      }
    ],
    "cardName": "Nắp đất nung cho bếp xông",
    "labels": {
      "Kích cỡ": "Cỡ nắp",
      "Nắp Size 13cm": "Nắp 13 cm",
      "Nắp Size 15cm": "Nắp 15 cm"
    }
  },
  {
    "id": "shopee_28251842874",
    "sku": "PL-05",
    "categoryId": "nen-thom",
    "name": "Nến tealight 8 giờ vỏ nhôm",
    "price": 11000,
    "originalPrice": null,
    "shortDesc": "Nến không mùi. Chọn 5, 10, 20 hoặc 50 viên.",
    "tag": "Sale",
    "weight": 23,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/nen-8h-vo-nhom-bia.webp",
      "/assets/products/mirrored/40197b9f.webp",
      "/assets/products/mirrored/552f7f4e.webp",
      "/assets/products/mirrored/b4b92d7d.webp",
      "/assets/products/mirrored/705c7d46.webp",
      "/assets/products/uploads/1777462947338-chatgpt-image-18-40-43-29-thg-4-2026.webp",
      "/assets/products/uploads/1777463028222-chatgpt-image-18-43-20-29-thg-4-2026.webp"
    ],
    "variants": [
      {
        "id": "p_1777457979114_r47mk",
        "name": "50 Viên",
        "sku": "",
        "price": 325000,
        "originalPrice": 450000,
        "weight": 2000,
        "image": "/assets/products/uploads/nen-8h-vo-nhom-bia.webp",
        "options": {}
      },
      {
        "id": "p_1777457981867_pe1bz",
        "name": "20 Viên",
        "sku": "",
        "price": 135000,
        "originalPrice": 180000,
        "weight": 500,
        "image": "/assets/products/uploads/nen-8h-vo-nhom-bia.webp",
        "options": {}
      },
      {
        "id": "p_1777457982222_vm3gd",
        "name": "10 Viên",
        "sku": "",
        "price": 69000,
        "originalPrice": 90000,
        "weight": 200,
        "image": "/assets/products/uploads/nen-8h-vo-nhom-bia.webp",
        "options": {}
      },
      {
        "id": "p_1777457992666_n0oo3",
        "name": "5 Viên",
        "sku": "",
        "price": 35000,
        "originalPrice": 45000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-8h-vo-nhom-bia.webp",
        "options": {}
      }
    ],
    "slug": "nen-tealight-8-gio-vo-nhom-xong-thao-moc-tinh-dau-l-phuong-lam",
    "seoTitle": "Nến tealight 8 giờ vỏ nhôm không khói | Phương Lâm",
    "seoDescription": "Nến tealight vỏ nhôm cháy khoảng 8 giờ/viên, không khói, không mùi, cao 2,3 cm. Dùng cho đèn xông tinh dầu, bếp xông thảo mộc, trang trí. Chọn 5–50 viên.",
    "code": "S40",
    "reviews": [
      {
        "name": "a*****u",
        "rating": 5,
        "comment": "Này là loại nến trắng không mùi, đốt thực tế chắc tầm 7-8 tiếng cho 2 ngày. Đóng gói cẩn thận, giao hàng nhanh, shop cực kỳ dễ thương nên sẽ tiếp tục ủng hộ",
        "source": "Shopee",
        "date": "2024-09-25"
      },
      {
        "name": "h*****2",
        "rating": 5,
        "comment": "Nến to đốt được siêu lâu, mà dùng thích ạ vì ko bị mùi khói khó chịu và mùi sáp nến kiểu thơm nhè nhẹ :))) ko biết mô tả sao ạ kiểu mùi tự nhiên thôi ạ",
        "source": "Shopee",
        "date": "2024-07-06",
        "images": [
          "/assets/reviews/28251842874-1-0.webp",
          "/assets/reviews/28251842874-1-1.webp"
        ]
      },
      {
        "name": "xu***57",
        "rating": 5,
        "comment": "Nến OK nha shop, nen cao này mình thích vì cháy được lâu hơn.loại này mình tin tưởng về chất lượng hơn nên mua, chắc sẽ đặt lại",
        "source": "Shopee",
        "date": "2025-01-14",
        "images": [
          "/assets/reviews/28251842874-2-0.webp"
        ]
      },
      {
        "name": "da***02",
        "rating": 5,
        "comment": "Giao hàng nhanh Chăm sóc khách hàng tốt và nhiệt tình Lời nhắn nhủ của shop cũng rất dễ thương nữa ạ 🥰🥰🥰",
        "source": "Shopee",
        "date": "2025-01-15",
        "images": [
          "/assets/reviews/28251842874-3-0.webp",
          "/assets/reviews/28251842874-3-1.webp"
        ]
      },
      {
        "name": "ca***ay",
        "rating": 5,
        "comment": "Sản phẩm y hình. Gói hàng kỹ giao hàng nhanh. Hôm qua Đạt hôm nay đã có liền. Năm sao cho tốc độ",
        "source": "Shopee",
        "date": "2021-04-20",
        "images": [
          "/assets/reviews/28251842874-4-0.webp",
          "/assets/reviews/28251842874-4-1.webp"
        ]
      },
      {
        "name": "k*****6",
        "rating": 5,
        "comment": "Mua thử nến đốt xem được trong vòng 8h được ko? Kích thước lớn không mùi, hàng đặt giao nhanh",
        "source": "Shopee",
        "date": "2026-07-31",
        "images": [
          "/assets/reviews/28251842874-5-0.webp"
        ]
      },
      {
        "name": "y***",
        "rating": 5,
        "comment": "Shop gửi kèm thư cảm ơn rất dễ thương và chu đáo. Mình sẽ giới thiệu và đặt thêm vào lần tới.",
        "source": "Shopee",
        "date": "2020-10-01",
        "images": [
          "/assets/reviews/28251842874-6-0.webp"
        ]
      },
      {
        "name": "em***12",
        "rating": 5,
        "comment": "Shop đóng gói cẩn thận, hàng xinh, nến dùng ổn. đóng gói và giao hàng đủ, hỗ trợ nhanh cho kh",
        "source": "Shopee",
        "date": "2024-04-03",
        "images": [
          "/assets/reviews/28251842874-7-0.webp"
        ]
      },
      {
        "name": "bi***03",
        "rating": 5,
        "comment": "sản phẩm duoc giao day đủ số lượng.. bao bì đóng gói rất cẩn thận... de ủng hộ shop tiếp tục",
        "source": "Shopee",
        "date": "2025-12-26"
      }
    ],
    "cardName": "Nến tealight 8 giờ vỏ nhôm",
    "labels": {
      "Phân loại": "Số viên",
      "5 Viên": "5 viên",
      "10 Viên": "10 viên",
      "20 Viên": "20 viên",
      "50 Viên": "50 viên"
    }
  },
  {
    "id": "p_nen_50_vien_8h",
    "sku": "",
    "categoryId": "nen-thom",
    "name": "Gói 50 nến tealight 8 giờ vỏ trong suốt, vỏ nhôm",
    "slug": "goi-50-nen-tealight-8-gio-vo-trong-suot-vo-nhom",
    "price": 315000,
    "originalPrice": null,
    "shortDesc": "Chọn vỏ trong suốt hoặc vỏ nhôm. Mỗi viên cháy khoảng 8 giờ.",
    "seoTitle": "Gói 50 nến tealight 8 giờ, 2 loại vỏ | Phương Lâm",
    "seoDescription": "Gói 50 viên nến tealight cháy khoảng 8 giờ/viên. Vỏ trong suốt hợp trang trí bàn tiệc, spa; vỏ nhôm hợp đèn xông tinh dầu, bếp xông thảo mộc.",
    "tag": "Mới",
    "weight": 2000,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Loại vỏ",
        "values": [
          "50 viên vỏ trong suốt",
          "50 viên vỏ nhôm"
        ]
      }
    ],
    "optionImages": {
      "Loại vỏ": {
        "50 viên vỏ trong suốt": "/assets/products/uploads/nen-50-vien-vo-trong-suot.webp",
        "50 viên vỏ nhôm": "/assets/products/uploads/nen-50-vien-vo-nhom.webp"
      }
    },
    "images": [
      "/assets/products/uploads/nen-50-vien-vo-nhom.webp",
      "/assets/products/uploads/nen-50-vien-vo-trong-suot.webp",
      "/assets/products/uploads/nen-50-vien-spa.webp",
      "/assets/products/uploads/nen-50-vien-den-xong.webp",
      "/assets/products/uploads/nen-50-vien-ban-tiec.webp",
      "/assets/products/uploads/nen-50-vien-goc-thien.webp"
    ],
    "variants": [
      {
        "id": "p_nen_50_vien_8h__1",
        "name": "50 viên vỏ trong suốt",
        "sku": "",
        "price": 364000,
        "originalPrice": 520000,
        "weight": 2000,
        "image": "/assets/products/uploads/nen-50-vien-vo-trong-suot.webp",
        "options": {
          "Loại vỏ": "50 viên vỏ trong suốt"
        }
      },
      {
        "id": "p_nen_50_vien_8h__2",
        "name": "50 viên vỏ nhôm",
        "sku": "",
        "price": 315000,
        "originalPrice": 450000,
        "weight": 2000,
        "image": "/assets/products/uploads/nen-50-vien-vo-nhom.webp",
        "options": {
          "Loại vỏ": "50 viên vỏ nhôm"
        }
      }
    ],
    "code": "S67",
    "reviews": [],
    "cardName": "Nến tealight 8 giờ · Gói 50 viên"
  },
  {
    "id": "p_vi10_8h_vo_nhom",
    "sku": "PL-VI10-8H",
    "categoryId": "nen-thom",
    "name": "Vỉ 10 nến tealight 8 giờ vỏ nhôm",
    "price": 60000,
    "originalPrice": 85000,
    "shortDesc": "Mỗi vỉ có 10 viên nến không mùi. Chọn từ 1 đến 5 vỉ.",
    "tag": "",
    "weight": 250,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Quy cách",
        "values": [
          "1 vỉ (10 viên)",
          "2 vỉ (20 viên)",
          "3 vỉ (30 viên)",
          "4 vỉ (40 viên)",
          "5 vỉ (50 viên)"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/nen-8h-vi-10-1.webp",
      "/assets/products/uploads/nen-8h-vi-10-2.webp",
      "/assets/products/uploads/nen-8h-vi-10-3.webp",
      "/assets/products/uploads/nen-8h-vi-10-4.webp",
      "/assets/products/uploads/nen-8h-vi-10-5.webp",
      "/assets/products/uploads/nen-8h-vi-10-6.webp"
    ],
    "variants": [
      {
        "id": "p_vi10_8h_vo_nhom__1",
        "name": "1 vỉ (10 viên)",
        "sku": "",
        "price": 60000,
        "originalPrice": 85000,
        "weight": 250,
        "image": "/assets/products/uploads/nen-8h-vi-10-1.webp",
        "options": {
          "Quy cách": "1 vỉ (10 viên)"
        }
      },
      {
        "id": "p_vi10_8h_vo_nhom__2",
        "name": "2 vỉ (20 viên)",
        "sku": "",
        "price": 120000,
        "originalPrice": 170000,
        "weight": 500,
        "image": "/assets/products/uploads/nen-8h-vi-10-1.webp",
        "options": {
          "Quy cách": "2 vỉ (20 viên)"
        }
      },
      {
        "id": "p_vi10_8h_vo_nhom__3",
        "name": "3 vỉ (30 viên)",
        "sku": "",
        "price": 180000,
        "originalPrice": 255000,
        "weight": 750,
        "image": "/assets/products/uploads/nen-8h-vi-10-1.webp",
        "options": {
          "Quy cách": "3 vỉ (30 viên)"
        }
      },
      {
        "id": "p_vi10_8h_vo_nhom__4",
        "name": "4 vỉ (40 viên)",
        "sku": "",
        "price": 240000,
        "originalPrice": 340000,
        "weight": 1000,
        "image": "/assets/products/uploads/nen-8h-vi-10-1.webp",
        "options": {
          "Quy cách": "4 vỉ (40 viên)"
        }
      },
      {
        "id": "p_vi10_8h_vo_nhom__5",
        "name": "5 vỉ (50 viên)",
        "sku": "",
        "price": 300000,
        "originalPrice": 425000,
        "weight": 1250,
        "image": "/assets/products/uploads/nen-8h-vi-10-1.webp",
        "options": {
          "Quy cách": "5 vỉ (50 viên)"
        }
      }
    ],
    "slug": "vi-10-nen-tealight-8-gio-vo-nhom",
    "seoTitle": "Vỉ 10 nến tealight 8 giờ vỏ nhôm | Phương Lâm",
    "seoDescription": "Vỉ 10 nến tealight 8 tiếng vỏ nhôm, không khói, không mùi. Dùng cho đèn xông tinh dầu, bếp xông thảo mộc, trang trí. Chọn 1–5 vỉ.",
    "code": "S59",
    "reviews": [
      {
        "name": "l*****7",
        "rating": 5,
        "comment": "M mua bồ kết, khuynh diệp và sả. Thực sự đốt 3 lá khuynh diệp với 1 quả bồ kết mà khói nhè nhẹ và mùi thơm vô cungg dễ chịu.",
        "source": "Shopee",
        "date": "2024-02-03"
      },
      {
        "name": "m*****8",
        "rating": 5,
        "comment": "Nến tốt, cháy lâu tầm 4h ko mùi ko khói dùng an toàn nên mua đốt thơm phòng",
        "source": "Shopee",
        "date": "2021-07-10"
      },
      {
        "name": "m*****8",
        "rating": 5,
        "comment": "Mua 2-3 lẩn rồi dùng ổn, ko mùi, đốt 4-5h thật rất lâu, không bị khói đen",
        "source": "Shopee",
        "date": "2021-08-13"
      },
      {
        "name": "n*****0",
        "rating": 5,
        "comment": "Nến nhỏ, dùng để xông đốt lò, cháy tốt, chất lượng ok.",
        "source": "Shopee",
        "date": "2024-08-16"
      },
      {
        "name": "7*****7",
        "rating": 5,
        "comment": "Đúng với mô tả:được Chất lượng sản phẩm:được Hành đc",
        "source": "Shopee",
        "date": "2023-12-14"
      },
      {
        "name": "h*****6",
        "rating": 5,
        "comment": "Đốt lên thơm nhè ngẹ, thíc hợp vs trời nồm ẩm",
        "source": "Shopee",
        "date": "2023-02-11",
        "images": [
          "/assets/reviews/p_vi10_8h_vo_nhom-5-0.webp"
        ]
      },
      {
        "name": "p*****n",
        "rating": 5,
        "comment": "Ko có ảnh cơ mà nến chất lượng đốt k có khói đen và mùi hơn nữa đốt xog trong suốt cảm thấy an toàn sk . Dùng hết 70 c xog ủng hộ tiếp",
        "source": "Shopee",
        "date": "2021-11-05"
      }
    ],
    "cardName": "Nến tealight 8 giờ vỏ nhôm · Vỉ 10 viên",
    "labels": {
      "Quy cách": "Số vỉ"
    }
  },
  {
    "id": "shopee_26007254880",
    "sku": "SP-26007254880",
    "categoryId": "thao-moc-xong",
    "name": "Thảo mộc khô xông nhà nhiều loại tự chọn",
    "price": 15000,
    "originalPrice": 21000,
    "shortDesc": "Có 15 loại để bạn tự phối. Mỗi loại có gói 50 g và 100 g.",
    "tag": "Bán chạy",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Quy cách",
        "values": [
          "50g",
          "100g"
        ]
      },
      {
        "name": "Loại thảo mộc",
        "values": [
          "Quế",
          "Quế cao cấp",
          "Bồ kết",
          "Vỏ bưởi",
          "Sả",
          "Gừng",
          "Lá khuynh diệp",
          "Lá nguyệt quế",
          "Hoa đại hồi",
          "Lát cam",
          "Bạc hà",
          "Hương nhu",
          "Lá dứa",
          "Hương thảo",
          "Oải hương"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/thao-moc-le-bia-1.webp",
      "/assets/products/uploads/thao-moc-le-bia-2.webp",
      "/assets/products/uploads/thao-moc-le-bia-3.webp",
      "/assets/products/uploads/thao-moc-le-bia-4.webp",
      "/assets/products/uploads/thao-moc-le-bia-5.webp",
      "/assets/products/uploads/thao-moc-le-bia-6.webp",
      "/assets/products/uploads/thao-moc-le-bia-7.webp",
      "/assets/products/uploads/thao-moc-le-bia-8.webp"
    ],
    "variants": [
      {
        "id": "tm_que_50",
        "name": "50g Quế",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-que.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Quế"
        }
      },
      {
        "id": "shopee_variant_236618207000",
        "name": "100g Quế",
        "sku": "",
        "price": 25000,
        "originalPrice": 35000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-que.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Quế"
        }
      },
      {
        "id": "tm_que-cao-cap_50",
        "name": "50g Quế cao cấp",
        "sku": "",
        "price": 32000,
        "originalPrice": 45000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-que-cao-cap.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Quế cao cấp"
        }
      },
      {
        "id": "shopee_variant_272257427124",
        "name": "100g Quế cao cấp",
        "sku": "",
        "price": 53000,
        "originalPrice": 75000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-que-cao-cap.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Quế cao cấp"
        }
      },
      {
        "id": "tm_bo-ket_50",
        "name": "50g Bồ kết",
        "sku": "",
        "price": 18000,
        "originalPrice": 25000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-bo-ket.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Bồ kết"
        }
      },
      {
        "id": "shopee_variant_236618206998",
        "name": "100g Bồ kết",
        "sku": "",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-bo-ket.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Bồ kết"
        }
      },
      {
        "id": "tm_buoi_50",
        "name": "50g Vỏ bưởi",
        "sku": "",
        "price": 19000,
        "originalPrice": 27000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-buoi.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Vỏ bưởi"
        }
      },
      {
        "id": "shopee_variant_236618207001",
        "name": "100g Vỏ bưởi",
        "sku": "",
        "price": 32000,
        "originalPrice": 45000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-buoi.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Vỏ bưởi"
        }
      },
      {
        "id": "tm_sa_50",
        "name": "50g Sả",
        "sku": "",
        "price": 15000,
        "originalPrice": 21000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-sa.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Sả"
        }
      },
      {
        "id": "shopee_variant_236618207005",
        "name": "100g Sả",
        "sku": "",
        "price": 25000,
        "originalPrice": 35000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-sa.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Sả"
        }
      },
      {
        "id": "tm_gung_50",
        "name": "50g Gừng",
        "sku": "",
        "price": 23000,
        "originalPrice": 33000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-gung.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Gừng"
        }
      },
      {
        "id": "shopee_variant_236618207007",
        "name": "100g Gừng",
        "sku": "",
        "price": 39000,
        "originalPrice": 55000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-gung.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Gừng"
        }
      },
      {
        "id": "tm_khuynh-diep_50",
        "name": "50g Lá khuynh diệp",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-khuynh-diep.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Lá khuynh diệp"
        }
      },
      {
        "id": "shopee_variant_236618207004",
        "name": "100g Lá khuynh diệp",
        "sku": "",
        "price": 28000,
        "originalPrice": 40000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-khuynh-diep.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Lá khuynh diệp"
        }
      },
      {
        "id": "shopee_variant_236618207002",
        "name": "50g Lá nguyệt quế",
        "sku": "",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-nguyet-que.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Lá nguyệt quế"
        }
      },
      {
        "id": "tm_nguyet-que_100",
        "name": "100g Lá nguyệt quế",
        "sku": "",
        "price": 63000,
        "originalPrice": 90000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-nguyet-que.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Lá nguyệt quế"
        }
      },
      {
        "id": "shopee_variant_236618207006",
        "name": "50g Hoa đại hồi",
        "sku": "",
        "price": 32000,
        "originalPrice": 45000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-hoa-hoi.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Hoa đại hồi"
        }
      },
      {
        "id": "tm_hoa-hoi_100",
        "name": "100g Hoa đại hồi",
        "sku": "",
        "price": 53000,
        "originalPrice": 75000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-hoa-hoi.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Hoa đại hồi"
        }
      },
      {
        "id": "shopee_variant_236618207003",
        "name": "50g Lát cam",
        "sku": "",
        "price": 32000,
        "originalPrice": 45000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-cam.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Lát cam"
        }
      },
      {
        "id": "tm_cam_100",
        "name": "100g Lát cam",
        "sku": "",
        "price": 53000,
        "originalPrice": 75000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-cam.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Lát cam"
        }
      },
      {
        "id": "tm_bac-ha_50",
        "name": "50g Bạc hà",
        "sku": "",
        "price": 23000,
        "originalPrice": 33000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-bac-ha.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Bạc hà"
        }
      },
      {
        "id": "shopee_variant_236618206999",
        "name": "100g Bạc hà",
        "sku": "",
        "price": 39000,
        "originalPrice": 55000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-bac-ha.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Bạc hà"
        }
      },
      {
        "id": "shopee_variant_139440748580",
        "name": "50g Hương nhu",
        "sku": "",
        "price": 26000,
        "originalPrice": 37000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-huong-nhu.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Hương nhu"
        }
      },
      {
        "id": "tm_huong-nhu_100",
        "name": "100g Hương nhu",
        "sku": "",
        "price": 43000,
        "originalPrice": 62000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-huong-nhu.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Hương nhu"
        }
      },
      {
        "id": "tm_la-dua_50",
        "name": "50g Lá dứa",
        "sku": "",
        "price": 19000,
        "originalPrice": 27000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-la-dua.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Lá dứa"
        }
      },
      {
        "id": "tm_la-dua_100",
        "name": "100g Lá dứa",
        "sku": "",
        "price": 32000,
        "originalPrice": 45000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-la-dua.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Lá dứa"
        }
      },
      {
        "id": "tm_huong-thao_50",
        "name": "50g Hương thảo",
        "sku": "",
        "price": 25000,
        "originalPrice": 35000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-huong-thao.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Hương thảo"
        }
      },
      {
        "id": "tm_huong-thao_100",
        "name": "100g Hương thảo",
        "sku": "",
        "price": 41000,
        "originalPrice": 58000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-huong-thao.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Hương thảo"
        }
      },
      {
        "id": "tm_oai-huong_50",
        "name": "50g Oải hương",
        "sku": "",
        "price": 36000,
        "originalPrice": 51000,
        "weight": 50,
        "image": "/assets/products/uploads/thao-moc-oai-huong.webp",
        "options": {
          "Quy cách": "50g",
          "Loại thảo mộc": "Oải hương"
        }
      },
      {
        "id": "tm_oai-huong_100",
        "name": "100g Oải hương",
        "sku": "",
        "price": 60000,
        "originalPrice": 85000,
        "weight": 100,
        "image": "/assets/products/uploads/thao-moc-oai-huong.webp",
        "options": {
          "Quy cách": "100g",
          "Loại thảo mộc": "Oải hương"
        }
      }
    ],
    "slug": "thao-moc-xong-nha-tu-nhien-tay-ue-khu-mui-xua-con-trung-nhieu-loai-tu-chon",
    "seoTitle": "Thảo mộc khô xông nhà mua lẻ nhiều loại | Phương Lâm",
    "seoDescription": "Thảo mộc khô xông nhà bán lẻ từng loại: quế, bồ kết, vỏ bưởi, sả, bạc hà, oải hương, lát cam, gừng… Tự phối theo sở thích. Gói 30–100 g.",
    "code": "S01",
    "reviews": [
      {
        "name": "l*****i",
        "rating": 5,
        "comment": "Giao hàng hàng nhanh, đại hồi, bồ kết, quế đốt lên thơm mua về để xông nhà cũng là 1 sự lựa chọn hợp lý có thể kết hợp thêm những loại thảo mộc khác. Không gian cảm thấy thư giãn, thoải mái có năng lượng hơn cho ngôi nhà.",
        "source": "Shopee",
        "date": "2025-10-21",
        "images": [
          "/assets/reviews/26007254880-0-0.webp",
          "/assets/reviews/26007254880-0-1.webp"
        ]
      },
      {
        "name": "s*****5",
        "rating": 5,
        "comment": "giao hàng nhanh. sản phẩm ok. giá cả phải chăng hơn so với những shop khác. Đóng gói kĩ càng.mọi người có thể trải nghiệm thử. Shipper giao hàng nhanh chóng nhiệt tình. cảm ơn shop",
        "source": "Shopee",
        "date": "2026-07-27"
      },
      {
        "name": "k*****6",
        "rating": 5,
        "comment": "Mua 4 loại xông, mùi hương thảo mộc tự nhiên, đóng gói tiện dụng gọn gàng, mua chung với nến, hy vọng mùi thảo mộc giúp chữa lành khử mùi thanh lọc không khí...",
        "source": "Shopee",
        "date": "2026-05-26",
        "images": [
          "/assets/reviews/26007254880-2-0.webp",
          "/assets/reviews/26007254880-2-1.webp"
        ]
      },
      {
        "name": "ln***tl",
        "rating": 5,
        "comment": "Giao hàng nhanh đóng gói cẩn thận mình đặt trong mấy hôm đã có rồi ấy mọi người nên mua nha mình sẽ ủng hộ shop thêm nhiều lần sau Xuất sắc nha ủng hộ 100 năm",
        "source": "Shopee",
        "date": "2026-02-01"
      },
      {
        "name": "k*****y",
        "rating": 5,
        "comment": "Shop giao đúng và đủ lượng mình đặt. Múi bồ hết, hương nhu và hồi đều thơm. Hàng khô ko mốc, chuẩn 👌 Shop đóng gói ok nhé 👌 Giao nhanh như 1 cơn gió 🔥",
        "source": "Shopee",
        "date": "2026-08-15",
        "images": [
          "/assets/reviews/26007254880-4-0.webp",
          "/assets/reviews/26007254880-4-1.webp"
        ]
      },
      {
        "name": "ze***03",
        "rating": 5,
        "comment": "Shop ship nhanh, rep tin nhắn nhiệt tình, mình mua xông nhà mới, mà sao cái mùi giống mùi ngũ vị hương nấu ăn dữ ta :))))",
        "source": "Shopee",
        "date": "2026-07-10",
        "images": [
          "/assets/reviews/26007254880-5-0.webp"
        ]
      },
      {
        "name": "0*****g",
        "rating": 5,
        "comment": "Giá rẻ . Giao nhanh . Thảo mộc thơm vô cùng tận . Mình rất thích mấy kiểu mùi xông tự nhiên như này. Mùi thơm dễ chịu",
        "source": "Shopee",
        "date": "2025-07-27",
        "images": [
          "/assets/reviews/26007254880-6-0.webp"
        ]
      },
      {
        "name": "m*****3",
        "rating": 5,
        "comment": "Hương thơm thảo mộc nhẹ nhàng , rất thư giãn relax , đóng gói cẩn thận chu đáo , mình rất ưng ý , sẽ ủng hộ lâu dài 🥰",
        "source": "Shopee",
        "date": "2024-09-25",
        "images": [
          "/assets/reviews/26007254880-7-0.webp",
          "/assets/reviews/26007254880-7-1.webp"
        ]
      },
      {
        "name": "lo***27",
        "rating": 5,
        "comment": "Mua shop lần đầu thấy xài ok nến thơm cháy lâu nên giờ đặt mua tiếp, đặt giao hoả tốc luôn. Ship giao đúng giờ",
        "source": "Shopee",
        "date": "2026-09-16"
      }
    ],
    "cardName": "Thảo mộc khô bán lẻ",
    "labels": {
      "Quy cách": "Khối lượng",
      "50g": "50 g",
      "100g": "100 g"
    }
  },
  {
    "id": "shopee_23752423694",
    "sku": "SP-23752423694",
    "categoryId": "phu-kien",
    "name": "Đế gốm đựng nến tealight",
    "price": 20000,
    "originalPrice": 28000,
    "shortDesc": "Đế có tay cầm, dùng cho nến tealight trong đèn hoặc bếp xông. Có màu trắng và đen.",
    "tag": "Sale",
    "weight": 50,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu",
        "values": [
          "Đế gốm trắng",
          "Đế gốm đen"
        ]
      }
    ],
    "optionImages": {
      "Màu": {
        "Đế gốm trắng": "/assets/products/uploads/pl-v-gom-trang.webp",
        "Đế gốm đen": "/assets/products/uploads/pl-v-gom-den.webp"
      }
    },
    "images": [
      "/assets/products/uploads/phu-kien-gom-1.webp",
      "/assets/products/uploads/phu-kien-gom-2.webp",
      "/assets/products/uploads/phu-kien-gom-3.webp",
      "/assets/products/uploads/phu-kien-gom-4.webp",
      "/assets/products/uploads/phu-kien-gom-5.webp",
      "/assets/products/uploads/phu-kien-gom-6.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_221952128688",
        "name": "Đế gốm trắng",
        "sku": "",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 50,
        "image": "/assets/products/uploads/pl-v-gom-trang.webp",
        "options": {
          "Màu": "Đế gốm trắng"
        }
      },
      {
        "id": "shopee_variant_221952128687",
        "name": "Đế gốm đen",
        "sku": "",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 50,
        "image": "/assets/products/uploads/pl-v-gom-den.webp",
        "options": {
          "Màu": "Đế gốm đen"
        }
      }
    ],
    "slug": "de-dung-nen-tealight-dung-xong-tinh-dau-thao-moc",
    "seoTitle": "Đế gốm đựng nến tealight có cán dài | Phương Lâm",
    "seoDescription": "Đế gốm có tay cầm đựng nến tealight cho đèn xông tinh dầu, bếp xông thảo mộc. Màu trắng hoặc đen.",
    "code": "S15",
    "reviews": [
      {
        "name": "ho***24",
        "rating": 5,
        "comment": "Shop tỉ mỉ đến từng chi tiết. Chuẩn bị hàng, giao hàng nhanh. Giao đúng đủ hàng. Đóng gói hàng rất cẩn thận. Mình cảm nhận dc shop trân trọng từng khách hàng của shop. Sẽ ủng hộ nhiều lần nữa.",
        "source": "Shopee",
        "date": "2025-02-04",
        "images": [
          "/assets/reviews/23752423694-0-0.webp",
          "/assets/reviews/23752423694-0-1.webp"
        ]
      },
      {
        "name": "bu***au",
        "rating": 5,
        "comment": "Nến rất thơm hàng đảm bảo chất lượng giao hàng đầy đủ và nhanh chóng nên đặt nha mọi người đã đặt lần thứ hai shop rất uy tín",
        "source": "Shopee",
        "date": "2024-06-06",
        "images": [
          "/assets/reviews/23752423694-1-0.webp"
        ]
      },
      {
        "name": "t*****g",
        "rating": 5,
        "comment": "Đúng với mô tả:đúng Chất lượng sản phẩm:đế đựng nến bằng gốm dày dặn, nhìn đẹp và sang. Giá rẻ",
        "source": "Shopee",
        "date": "2025-10-30",
        "images": [
          "/assets/reviews/23752423694-2-0.webp"
        ]
      },
      {
        "name": "wj***_y",
        "rating": 5,
        "comment": "Ship nhanh Đóng gói cẩn thận Sản phẩm dễ thương tiện dụng Sẽ ủng hộ lần sau Shipper dễ thương",
        "source": "Shopee",
        "date": "2026-05-03",
        "images": [
          "/assets/reviews/23752423694-3-0.webp"
        ]
      },
      {
        "name": "t*****6",
        "rating": 5,
        "comment": "Đế xinh, Nến cháy 4h không khói, shoppp giap hangg nhanh lắm, ủng hộ shoppp lâu dài",
        "source": "Shopee",
        "date": "2025-08-09",
        "images": [
          "/assets/reviews/23752423694-4-0.webp"
        ]
      },
      {
        "name": "c*****m",
        "rating": 5,
        "comment": "Gói cẩn thận Chế độ chăm soc khách hàng tốt San phẩm như miêu tả Hài lòng",
        "source": "Shopee",
        "date": "2026-04-16",
        "images": [
          "/assets/reviews/23752423694-5-0.webp",
          "/assets/reviews/23752423694-5-1.webp"
        ]
      },
      {
        "name": "u*****0",
        "rating": 5,
        "comment": "Sản phẩm đúng mô tả. Chắc chắn, hạn chế phỏng tay khi cầm trực tiếp nến",
        "source": "Shopee",
        "date": "2025-04-29",
        "images": [
          "/assets/reviews/23752423694-6-0.webp"
        ]
      },
      {
        "name": "kd***ah",
        "rating": 5,
        "comment": "Nên làm to hơn xíu nữa để giữ nến bên trong khi đốt nến k chảy ra ngoài",
        "source": "Shopee",
        "date": "2025-05-30",
        "images": [
          "/assets/reviews/23752423694-7-0.webp",
          "/assets/reviews/23752423694-7-1.webp"
        ]
      },
      {
        "name": "ho***10",
        "rating": 5,
        "comment": "Giao đúng với yêu cầu đã nhờ với shop đúng màu bên ngoài giống với ảnh",
        "source": "Shopee",
        "date": "2025-11-27",
        "images": [
          "/assets/reviews/23752423694-8-0.webp"
        ]
      }
    ],
    "cardName": "Đế nến bằng gốm"
  },
  {
    "id": "shopee_22361508205",
    "sku": "SP-22361508205",
    "categoryId": "thao-moc-xong",
    "name": "Bồ kết khô gội đầu và xông nhà",
    "price": 29000,
    "originalPrice": null,
    "shortDesc": "Dùng để xông nhà hoặc nấu nước gội đầu. Có túi 100 g, 200 g và 500 g.",
    "tag": "Bán chạy",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Quy cách",
        "values": [
          "100g Bồ Kết",
          "200g Bồ Kết",
          "500g Bồ Kết"
        ]
      }
    ],
    "optionImages": {
      "Quy cách": {
        "100g Bồ Kết": "/assets/products/uploads/bo-ket-kho-thong-tin.webp",
        "200g Bồ Kết": "/assets/products/uploads/bo-ket-kho-thong-tin.webp",
        "500g Bồ Kết": "/assets/products/uploads/bo-ket-kho-thong-tin.webp"
      }
    },
    "images": [
      "/assets/products/uploads/bo-ket-kho-bia.webp",
      "/assets/products/uploads/bo-ket-kho-thong-tin.webp",
      "/assets/products/uploads/bo-ket-kho-cach-xong.webp",
      "/assets/products/uploads/bo-ket-kho-2-cach-xong.webp",
      "/assets/products/uploads/bo-ket-kho-anh-that.webp",
      "/assets/products/uploads/bo-ket-kho-bep-xong.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_235832531168",
        "name": "100g Bồ Kết",
        "sku": "",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/bo-ket-kho-thong-tin.webp",
        "options": {
          "Quy cách": "100g Bồ Kết"
        }
      },
      {
        "id": "shopee_variant_235832531169",
        "name": "200g Bồ Kết",
        "sku": "",
        "price": 61000,
        "originalPrice": 88000,
        "weight": 300,
        "image": "/assets/products/uploads/bo-ket-kho-thong-tin.webp",
        "options": {
          "Quy cách": "200g Bồ Kết"
        }
      },
      {
        "id": "shopee_variant_235832531170",
        "name": "500g Bồ Kết",
        "sku": "",
        "price": 136000,
        "originalPrice": 195000,
        "weight": 600,
        "image": "/assets/products/uploads/bo-ket-kho-thong-tin.webp",
        "options": {
          "Quy cách": "500g Bồ Kết"
        }
      }
    ],
    "slug": "bo-ket-kho-goi-dau-xong-nha-khu-mui-thom-tu-nhien",
    "seoTitle": "Bồ kết khô gội đầu, xông nhà | Phương Lâm",
    "seoDescription": "Bồ kết khô dùng nấu nước gội đầu hoặc xông với bếp xông thảo mộc. Túi 100 g, 200 g, 500 g. Hướng dẫn nấu nước gội và bảo quản.",
    "code": "S43",
    "reviews": [],
    "cardName": "Bồ kết khô",
    "labels": {
      "Quy cách": "Khối lượng",
      "100g Bồ Kết": "Túi 100 g",
      "200g Bồ Kết": "Túi 200 g",
      "500g Bồ Kết": "Túi 500 g"
    }
  },
  {
    "id": "shopee_25314272283",
    "sku": "SP-25314272283",
    "categoryId": "thao-moc-xong",
    "name": "Hoa đại hồi khô xông nhà, nấu ăn – Phương Lâm",
    "price": 17000,
    "originalPrice": null,
    "shortDesc": "Dùng để xông nhà hoặc làm gia vị cho nước dùng.",
    "seoTitle": "Hoa đại hồi khô xông nhà, nấu ăn | Phương Lâm",
    "seoDescription": "Hoa đại hồi khô dùng với bếp xông thảo mộc để làm thơm nhà, hoặc làm gia vị nấu phở, món kho. Có túi 10g, 50g, 100g và túi treo hoa hồi.",
    "tag": "Bán chạy",
    "weight": 50,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Quy cách",
        "values": [
          "Túi 10g",
          "Túi 50g",
          "Túi 100g",
          "Túi Treo Hoa Hồi"
        ]
      }
    ],
    "optionImages": {
      "Quy cách": {
        "Túi 10g": "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
        "Túi 50g": "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
        "Túi 100g": "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
        "Túi Treo Hoa Hồi": "/assets/products/uploads/hoa-hoi-kho-tui-treo.webp"
      }
    },
    "images": [
      "/assets/products/uploads/hoa-hoi-kho-bia.webp",
      "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
      "/assets/products/uploads/hoa-hoi-kho-tui-treo.webp",
      "/assets/products/uploads/hoa-hoi-kho-huong-dan.webp",
      "/assets/products/uploads/hoa-hoi-kho-can-canh.webp",
      "/assets/products/uploads/hoa-hoi-kho-bong-to.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_168071517047",
        "name": "Túi 10g",
        "sku": "",
        "price": 17000,
        "originalPrice": 25000,
        "weight": 50,
        "image": "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
        "options": {
          "Quy cách": "Túi 10g"
        }
      },
      {
        "id": "shopee_variant_168071517048",
        "name": "Túi 50g",
        "sku": "",
        "price": 31000,
        "originalPrice": 45000,
        "weight": 50,
        "image": "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
        "options": {
          "Quy cách": "Túi 50g"
        }
      },
      {
        "id": "shopee_variant_168071517049",
        "name": "Túi 100g",
        "sku": "",
        "price": 52000,
        "originalPrice": 75000,
        "weight": 100,
        "image": "/assets/products/uploads/hoa-hoi-kho-thong-tin.webp",
        "options": {
          "Quy cách": "Túi 100g"
        }
      },
      {
        "id": "shopee_variant_336512708854",
        "name": "Túi Treo Hoa Hồi",
        "sku": "",
        "price": 38000,
        "originalPrice": 55000,
        "weight": 50,
        "image": "/assets/products/uploads/hoa-hoi-kho-tui-treo.webp",
        "options": {
          "Quy cách": "Túi Treo Hoa Hồi"
        }
      }
    ],
    "slug": "hoa-dai-hoi-kho-xong-nha-nau-an-phuong-lam",
    "code": "S27",
    "reviews": [],
    "cardName": "Hoa đại hồi khô",
    "labels": {
      "Quy cách": "Loại túi",
      "Túi 10g": "Túi 10 g",
      "Túi 50g": "Túi 50 g",
      "Túi 100g": "Túi 100 g",
      "Túi Treo Hoa Hồi": "Túi treo hoa hồi"
    }
  },
  {
    "id": "shopee_57653126590",
    "sku": "SP-57653126590",
    "categoryId": "thao-moc-xong",
    "name": "Quế thanh Yên Bái dùng nấu ăn và pha trà",
    "price": 31000,
    "originalPrice": null,
    "shortDesc": "Quế khô đã cạo vỏ, dùng để pha trà hoặc nấu ăn. Có túi 50 g, 100 g và 200 g.",
    "tag": "",
    "weight": 50,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Quy cách",
        "values": [
          "50g",
          "100g",
          "200g"
        ]
      }
    ],
    "optionImages": {
      "Quy cách": {
        "50g": "/assets/products/uploads/que-thanh-phan-loai.webp",
        "100g": "/assets/products/uploads/que-thanh-phan-loai.webp",
        "200g": "/assets/products/uploads/que-thanh-phan-loai.webp"
      }
    },
    "images": [
      "/assets/products/uploads/que-thanh-bia.webp",
      "/assets/products/uploads/que-thanh-phan-loai.webp",
      "/assets/products/uploads/que-thanh-so-sanh.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_405301400468",
        "name": "50g",
        "sku": "",
        "price": 31000,
        "originalPrice": 45000,
        "weight": 50,
        "image": "/assets/products/uploads/que-thanh-phan-loai.webp",
        "options": {
          "Quy cách": "50g"
        }
      },
      {
        "id": "shopee_variant_405301400469",
        "name": "100g",
        "sku": "",
        "price": 52000,
        "originalPrice": 75000,
        "weight": 100,
        "image": "/assets/products/uploads/que-thanh-phan-loai.webp",
        "options": {
          "Quy cách": "100g"
        }
      },
      {
        "id": "shopee_variant_405301400470",
        "name": "200g",
        "sku": "",
        "price": 98000,
        "originalPrice": 140000,
        "weight": 200,
        "image": "/assets/products/uploads/que-thanh-phan-loai.webp",
        "options": {
          "Quy cách": "200g"
        }
      }
    ],
    "slug": "que-thanh-xuat-khau-yen-bai-nau-an-pha-tra-thom-dam-tu-nhien",
    "seoTitle": "Quế thanh Yên Bái khô, đã cạo vỏ | Phương Lâm",
    "seoDescription": "Quế thanh Yên Bái khô nguyên thanh, đã cạo vỏ, thơm ấm. Dùng nấu phở, bò kho, pha trà quế hoặc tạo hương. Túi 50 g, 100 g, 200 g.",
    "code": "S51",
    "reviews": [],
    "cardName": "Quế thanh Yên Bái",
    "labels": {
      "Quy cách": "Khối lượng",
      "50g": "Túi 50 g",
      "100g": "Túi 100 g",
      "200g": "Túi 200 g"
    }
  },
  {
    "id": "shopee_22080262041",
    "sku": "SP-22080262041",
    "categoryId": "bep-xong",
    "name": "Đèn xông tinh dầu bằng gốm dùng nến tealight",
    "price": 62000,
    "originalPrice": 89000,
    "shortDesc": "Đèn dùng nến tealight. Chọn đèn kèm đế nến hoặc mua đèn lẻ.",
    "tag": "Nổi bật",
    "weight": 333,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Phân loại",
        "values": [
          "Đèn + Đế nến",
          "Đèn Lẻ"
        ]
      },
      {
        "name": "Kiểu dáng",
        "values": [
          "Hoa trắng nhỏ",
          "Hoa trắng to",
          "Búp sen",
          "Đài sen"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/den-xong-2.webp",
      "/assets/products/uploads/den-xong-1.webp",
      "/assets/products/uploads/den-xong-3.webp",
      "/assets/products/uploads/den-xong-4.webp",
      "/assets/products/uploads/den-xong-5.webp",
      "/assets/products/uploads/den-xong-6.webp",
      "/assets/products/uploads/den-xong-7.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_49699073015",
        "name": "ĐÈN NHỎ + ĐẾ TRẮNG",
        "sku": "1",
        "price": 74000,
        "originalPrice": 105000,
        "weight": 400,
        "image": "/assets/products/uploads/pl-v-den-nhode.webp",
        "options": {
          "Phân loại": "Đèn + Đế nến",
          "Kiểu dáng": "Hoa trắng nhỏ"
        }
      },
      {
        "id": "shopee_variant_214581260520",
        "name": "HOA TRẮNG NHỎ",
        "sku": "2",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 400,
        "image": "/assets/products/uploads/pl-v-den-hoanho.webp",
        "options": {
          "Phân loại": "Đèn Lẻ",
          "Kiểu dáng": "Hoa trắng nhỏ"
        }
      },
      {
        "id": "shopee_variant_49699073016",
        "name": "ĐÈN TO + ĐẾ TRẮNG",
        "sku": "1",
        "price": 102000,
        "originalPrice": 145000,
        "weight": 400,
        "image": "/assets/products/uploads/pl-v-den-tode.webp",
        "options": {
          "Phân loại": "Đèn + Đế nến",
          "Kiểu dáng": "Hoa trắng to"
        }
      },
      {
        "id": "shopee_variant_214581260521",
        "name": "HOA TRẮNG TO",
        "sku": "2",
        "price": 90000,
        "originalPrice": 129000,
        "weight": 600,
        "image": "/assets/products/uploads/pl-v-den-hoato.webp",
        "options": {
          "Phân loại": "Đèn Lẻ",
          "Kiểu dáng": "Hoa trắng to"
        }
      },
      {
        "id": "shopee_variant_49699073017",
        "name": "BÚP SEN + ĐẾ TRẮNG",
        "sku": "1",
        "price": 95000,
        "originalPrice": 150000,
        "weight": 400,
        "image": "/assets/products/uploads/pl-v-den-bupsende.webp",
        "options": {
          "Phân loại": "Đèn + Đế nến",
          "Kiểu dáng": "Búp sen"
        }
      },
      {
        "id": "shopee_variant_214581260522",
        "name": "BÚP SEN",
        "sku": "2",
        "price": 75000,
        "originalPrice": 120000,
        "weight": 400,
        "image": "/assets/products/uploads/pl-v-den-bupsen.webp",
        "options": {
          "Phân loại": "Đèn Lẻ",
          "Kiểu dáng": "Búp sen"
        }
      },
      {
        "id": "shopee_variant_385209422962",
        "name": "ĐÀI SEN + ĐẾ TRẮNG",
        "sku": "1",
        "price": 83000,
        "originalPrice": 119000,
        "weight": 500,
        "image": "/assets/products/uploads/pl-v-den-daisende.webp",
        "options": {
          "Phân loại": "Đèn + Đế nến",
          "Kiểu dáng": "Đài sen"
        }
      },
      {
        "id": "shopee_variant_385209422961",
        "name": "ĐÀI SEN",
        "sku": "2",
        "price": 67000,
        "originalPrice": 95000,
        "weight": 500,
        "image": "/assets/products/uploads/pl-v-den-daisen.webp",
        "options": {
          "Phân loại": "Đèn Lẻ",
          "Kiểu dáng": "Đài sen"
        }
      }
    ],
    "slug": "den-xong-tinh-dau-dot-nen-trang-tri-phong-ngu-sang-trong",
    "seoTitle": "Đèn xông tinh dầu gốm sứ dùng nến tealight | Phương Lâm",
    "seoDescription": "Đèn xông tinh dầu gốm sứ dùng nến tealight, mẫu hoa trắng, búp sen, đài sen, có đế trắng. Không cần điện, vừa xông tinh dầu vừa trang trí phòng.",
    "code": "S08",
    "reviews": [
      {
        "name": "no***01",
        "rating": 5,
        "comment": "Đóng gói chỉnh chu, đẹp mắt. Mẫu mã đẹp. Shop rất dễ thương. Sẽ ủng hộ shop thêm nữa. Giá cả mình thấy xứng đáng với chất lượng nha!",
        "source": "Shopee",
        "date": "2026-08-29",
        "images": [
          "/assets/reviews/22080262041-0-0.webp"
        ]
      },
      {
        "name": "c*****a",
        "rating": 5,
        "comment": "Đèn xông tinh dầu dùng để xông/đốt tinh dầu thiên nhiên. Đèn xông tinh dầu cung cấp nhiệt độ cao, làm cho tinh dầu lan toả",
        "source": "Shopee",
        "date": "2025-08-20",
        "images": [
          "/assets/reviews/22080262041-1-0.webp"
        ]
      },
      {
        "name": "dr***07",
        "rating": 5,
        "comment": "Thật sự rất đẹp, màu trắng sang trọng, men đep, cầm chắc tay. Shop bọc trong hộp xốp bên ngoài là carton rất cẩn thận",
        "source": "Shopee",
        "date": "2026-09-19",
        "images": [
          "/assets/reviews/22080262041-2-0.webp",
          "/assets/reviews/22080262041-2-1.webp"
        ]
      },
      {
        "name": "l*****n",
        "rating": 5,
        "comment": "Giao hàng nhanh lắm, gói hàng kỹ cẩn thận nữa, cả nhà mình rất thích nha, sẽ ủng hộ shop thêm nhiều lần nữa.",
        "source": "Shopee",
        "date": "2024-12-01",
        "images": [
          "/assets/reviews/22080262041-3-0.webp"
        ]
      },
      {
        "name": "t*****l",
        "rating": 5,
        "comment": "Xinh xắn, tiệp dụng. Nhà mình đã mua 2 bộ. Rất hài lòng về sản phẩm. Sẽ giới thiệu sản phẩm cho mọi người.",
        "source": "Shopee",
        "date": "2025-10-09",
        "images": [
          "/assets/reviews/22080262041-4-0.webp"
        ]
      },
      {
        "name": "ln***le",
        "rating": 5,
        "comment": "Shop đóng gói chỉn chu Sản phẩm 10 điểm mà cách phục vụ thì 100 điểm lận mới đủ :)) Cảm ơn shop nhiều ạ",
        "source": "Shopee",
        "date": "2025-01-17",
        "images": [
          "/assets/reviews/22080262041-5-0.webp"
        ]
      },
      {
        "name": "nm***08",
        "rating": 5,
        "comment": "Hàng đẹp. Shop gói rất cẩn thận (10 điểm). Ship nhanh. Lần đầu mua ở sốp, mình rất ưng khi nhận đc hàng",
        "source": "Shopee",
        "date": "2025-01-10",
        "images": [
          "/assets/reviews/22080262041-6-0.webp",
          "/assets/reviews/22080262041-6-1.webp"
        ]
      },
      {
        "name": "va***05",
        "rating": 5,
        "comment": "Rất xinh, đóng gói rất cẩn thận, về tay mình k bị mẻ 1 miếng nào nha, chắc tay nhìn rất sang trọng",
        "source": "Shopee",
        "date": "2025-04-18",
        "images": [
          "/assets/reviews/22080262041-7-0.webp"
        ]
      },
      {
        "name": "l*****9",
        "rating": 5,
        "comment": "Giao hàng nhanh, đóng gói rất cẩn thận, đèn xông rất đẹp, shop trả lời rất nhiệt tình.",
        "source": "Shopee",
        "date": "2024-11-24",
        "images": [
          "/assets/reviews/22080262041-8-0.webp"
        ]
      }
    ],
    "cardName": "Đèn xông tinh dầu bằng gốm",
    "labels": {
      "Phân loại": "Loại đèn",
      "Đèn + Đế nến": "Đèn kèm đế nến",
      "Đèn Lẻ": "Đèn lẻ"
    }
  },
  {
    "id": "shopee_19636361517",
    "sku": "SP-19636361517",
    "categoryId": "nen-thom",
    "name": "Vỉ 10 nến tealight loại 2, 4 hoặc 8 giờ",
    "price": 22000,
    "originalPrice": 32000,
    "shortDesc": "Chọn thời gian cháy và số lượng 10 hoặc 20 viên. Loại 4 giờ có thêm lựa chọn hương lài.",
    "tag": "Sale",
    "weight": 100,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Loại",
        "values": [
          "4 Giờ Mai",
          "4 Giờ Trơn",
          "4 Giờ Lài",
          "2h Giờ",
          "8 Giờ"
        ]
      },
      {
        "name": "Số lượng",
        "values": [
          "Hộp 10V",
          "2 hộp / 20V"
        ]
      }
    ],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1777466149628-chatgpt-image-19-34-30-29-thg-4-2026.webp",
      "/assets/products/uploads/1777466421671-chatgpt-image-19-36-10-29-thg-4-2026.webp",
      "/assets/products/uploads/1777466423224-chatgpt-image-19-39-43-29-thg-4-2026.webp",
      "/assets/products/uploads/1797510022941-anh-chatgpt-10-13-00-25-thg-11-2026-1.webp",
      "/assets/products/uploads/1797510023184-anh-chatgpt-10-13-02-25-thg-11-2026-3.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_181860225801",
        "name": "2 HỘP/ 20V 4H TRƠN🤍",
        "sku": "",
        "price": 53000,
        "originalPrice": 75000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-20v-tron.webp",
        "options": {
          "Loại": "4 Giờ Trơn",
          "Số lượng": "2 hộp / 20V"
        }
      },
      {
        "id": "shopee_variant_281265692611",
        "name": "HỘP 10V TRƠN 4H🤍",
        "sku": "",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-10v-tron.webp",
        "options": {
          "Loại": "4 Giờ Trơn",
          "Số lượng": "Hộp 10V"
        }
      },
      {
        "id": "shopee_variant_281265692609",
        "name": "HỘP 10V TRẮNG 4H🤍",
        "sku": "",
        "price": 27000,
        "originalPrice": 39000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-10v-trang.webp",
        "options": {
          "Loại": "4 Giờ Mai",
          "Số lượng": "Hộp 10V"
        }
      },
      {
        "id": "shopee_variant_281265692610",
        "name": "HỘP 10V TRẮNG 2H🤍",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-10v-trang.webp",
        "options": {
          "Loại": "2h Giờ",
          "Số lượng": "Hộp 10V"
        }
      },
      {
        "id": "shopee_variant_220387704321",
        "name": "2 HỘP/ 20V 4H🤍",
        "sku": "",
        "price": 50000,
        "originalPrice": 72000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-20v-trang.webp",
        "options": {
          "Loại": "4 Giờ Mai",
          "Số lượng": "2 hộp / 20V"
        }
      },
      {
        "id": "shopee_variant_291432885081",
        "name": "HỘP 10V LÀI 4H💛",
        "sku": "",
        "price": 34000,
        "originalPrice": 49000,
        "weight": 100,
        "image": "/assets/products/uploads/1797509911127-vi-10-vien-4h-lai.webp",
        "options": {
          "Loại": "4 Giờ Lài",
          "Số lượng": "Hộp 10V"
        }
      },
      {
        "id": "shopee_variant_272429767579",
        "name": "2 HỘP/ 20V 4H - LÀI🔥",
        "sku": "",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-20v-lai.webp",
        "options": {
          "Loại": "4 Giờ Lài",
          "Số lượng": "2 hộp / 20V"
        }
      },
      {
        "id": "shopee_variant_240485670557",
        "name": "2 HỘP/ 20V 2H🤍",
        "sku": "",
        "price": 48000,
        "originalPrice": 69000,
        "weight": 100,
        "image": "/assets/products/uploads/nen-20v-trang.webp",
        "options": {
          "Loại": "2h Giờ",
          "Số lượng": "2 hộp / 20V"
        }
      },
      {
        "id": "vi10_8h_trang",
        "name": "HỘP 10V TRẮNG 8H",
        "sku": "",
        "price": 60000,
        "originalPrice": 85000,
        "weight": 250,
        "image": "/assets/products/uploads/nen-8h-vi-10-1.webp",
        "options": {
          "Loại": "8 Giờ",
          "Số lượng": "Hộp 10V"
        }
      }
    ],
    "slug": "vi-nen-tealight-2h-4h-khong-khoi-khong-mui-10-vien-vi",
    "seoTitle": "Hộp 10 nến tealight 2, 4, 8 giờ | Phương Lâm",
    "seoDescription": "Hộp 10 viên nến tealight vỏ nhôm, chọn loại 2, 4 hoặc 8 giờ, trắng, trơn hoặc hương lài. Dùng cho đèn xông, bếp xông, hâm trà, trang trí.",
    "code": "S05",
    "reviews": [
      {
        "name": "2*****l",
        "rating": 5,
        "comment": "Shop đóng gói và vận chuyển giao hàng rất nhanh. Chất lượng nến rất tốt, cháy rất lâu và đặc biệt là không có mùi. Mình sử dụng bỏ vào trái thơm đốt rất thơm, rất ok nha. Đốt hết sẽ tiếp tục mua hàng lại.",
        "source": "Shopee",
        "date": "2026-11-26",
        "images": [
          "/assets/reviews/19636361517-0-0.webp",
          "/assets/reviews/19636361517-0-1.webp"
        ]
      },
      {
        "name": "le***nh",
        "rating": 5,
        "comment": "Giao hàng đúng hẹn, đóng gói kĩ. Chất lượng nến ổn áp lắm ah. Mình mua để đốt thơm trong phòng và cả đốt bình trà rata chill. Giá shop này rẻ hơn nhiều shop khác nên mọi người mua dùng thử nhé",
        "source": "Shopee",
        "date": "2024-05-09",
        "images": [
          "/assets/reviews/19636361517-1-0.webp"
        ]
      },
      {
        "name": "ki***77",
        "rating": 5,
        "comment": "Thời gian cháy:toi thay thoi gian chay nen kha lau phuf hop nhu cau su dung Chất lượng:chat luong tot sap sach khong khoi khi dot Thiết kế:thiet ke vien tronf nho Hợp lý",
        "source": "Shopee",
        "date": "2026-06-01"
      },
      {
        "name": "hc***99",
        "rating": 5,
        "comment": "Mình đã mua lần thứ 2 , thấy shop đóng gói để bảo đảm sản phẩm vô cùng thích và không bị móp méo nữa, cảm ơn shop nhiều,mãi cho shop 5 sao",
        "source": "Shopee",
        "date": "2024-06-19"
      },
      {
        "name": "25***z1",
        "rating": 5,
        "comment": "Giao đúng hàng đúng mẫu. Thời gian giao hàng khá nhanh. Để dùng xem thời gian có ok như loại mình đang xài không thì sẽ ủng hộ tiếp",
        "source": "Shopee",
        "date": "2024-12-31",
        "images": [
          "/assets/reviews/19636361517-4-0.webp"
        ]
      },
      {
        "name": "n*****9",
        "rating": 5,
        "comment": "M đặt hôm qua là nay đã nhận được. Sáp thơm ngọt. Dễ sử dụng. Giá rẻ. M mua để làm hoa kẽm nhung nên ko đòi hỏi nhiều.",
        "source": "Shopee",
        "date": "2026-01-17",
        "images": [
          "/assets/reviews/19636361517-5-0.webp"
        ]
      },
      {
        "name": "ki***10",
        "rating": 5,
        "comment": "Cũng nhỏ nhỏ xinh xinh mới dùng 2-3 lần gì đó nói chung là cũng được được á Cho sh0p 5 sao Ai có nhu cầu thì mua thui",
        "source": "Shopee",
        "date": "2025-06-23",
        "images": [
          "/assets/reviews/19636361517-6-0.webp"
        ]
      },
      {
        "name": "tr***34",
        "rating": 5,
        "comment": "Nến đầy đặn, không có mùi, màu trắng, được gói lại cẩn thận đầy đủ, không có gì để nhận xét, đốt xem được mấy tiếng",
        "source": "Shopee",
        "date": "2024-07-20",
        "images": [
          "/assets/reviews/19636361517-7-0.webp"
        ]
      },
      {
        "name": "th***93",
        "rating": 5,
        "comment": "Nến cháy tương đối, phù hợp để đốt tinh dầu trong 2 tiếng, không có khói, không mùi, có dịp sẽ ủng hộ",
        "source": "Shopee",
        "date": "2026-02-07",
        "images": [
          "/assets/reviews/19636361517-8-0.webp",
          "/assets/reviews/19636361517-8-1.webp"
        ]
      }
    ],
    "cardName": "Nến tealight 2, 4 hoặc 8 giờ",
    "labels": {
      "Loại": "Loại nến",
      "Số lượng": "Số viên",
      "4 Giờ Mai": "4 giờ Mai",
      "4 Giờ Trơn": "4 giờ Trơn",
      "4 Giờ Lài": "4 giờ hương lài",
      "2h Giờ": "2 giờ",
      "8 Giờ": "8 giờ",
      "Hộp 10V": "10 viên",
      "2 hộp / 20V": "20 viên"
    }
  },
  {
    "id": "shopee_6203380691",
    "sku": "SP-6203380691",
    "categoryId": "nen-ly",
    "name": "Nến ly nơ lớn dùng thờ cúng",
    "price": 203000,
    "originalPrice": 290000,
    "shortDesc": "Mỗi ly cháy khoảng 3–4 ngày. Có màu đỏ, vàng và trắng.",
    "tag": "Mới",
    "weight": 1000,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu Sắc",
        "values": [
          "Đỏ",
          "Vàng",
          "Trắng"
        ]
      }
    ],
    "optionImages": {
      "Màu Sắc": {
        "Vàng": "/assets/products/uploads/pl-v-ly-vang.webp",
        "Đỏ": "/assets/products/uploads/pl-v-ly-do.webp",
        "Trắng": "/assets/products/uploads/nen-ly-no-lon-6.webp"
      }
    },
    "images": [
      "/assets/products/uploads/nen-ly-no-lon-bia.webp",
      "/assets/products/uploads/nen-ly-no-lon-hop-6.webp",
      "/assets/products/uploads/nen-ly-no-lon-2.webp",
      "/assets/products/uploads/nen-ly-no-lon-3.webp",
      "/assets/products/uploads/nen-ly-no-lon-4.webp",
      "/assets/products/uploads/nen-ly-no-lon-5.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_8641104010",
        "name": "Đỏ",
        "sku": "",
        "price": 203000,
        "originalPrice": 290000,
        "weight": 2000,
        "image": "/assets/products/uploads/pl-v-ly-do.webp",
        "options": {
          "Màu Sắc": "Đỏ"
        }
      },
      {
        "id": "shopee_variant_8641104012",
        "name": "Vàng",
        "sku": "",
        "price": 203000,
        "originalPrice": 290000,
        "weight": 2000,
        "image": "/assets/products/uploads/pl-v-ly-vang.webp",
        "options": {
          "Màu Sắc": "Vàng"
        }
      },
      {
        "id": "shopee_6203380691_trang",
        "name": "Trắng",
        "sku": "",
        "price": 203000,
        "originalPrice": 290000,
        "weight": 2000,
        "image": "/assets/products/uploads/nen-ly-no-lon-6.webp",
        "options": {
          "Màu Sắc": "Trắng"
        }
      }
    ],
    "slug": "nen-ly-72h-no-lon-tho-cung-khong-khoi-phuong-lam",
    "seoTitle": "Nến ly nơ lớn thờ cúng cháy 3–4 ngày | Phương Lâm",
    "seoDescription": "Nến ly nơ lớn thờ cúng cao 14 cm, cháy liên tục khoảng 3–4 ngày, không mùi, ít khói. Hộp 6 ly, màu đỏ, vàng hoặc trắng.",
    "code": "S55",
    "reviews": [
      {
        "name": "cg***3i",
        "rating": 5,
        "comment": "Sản phẩm chất lượng, shop ship hàng nhanh. Mọi người nên mua nha nsndbd ĐH",
        "source": "Shopee",
        "date": "2023-08-15"
      },
      {
        "name": "tr***nh",
        "rating": 5,
        "comment": "Nhận hàng nhanh kiểm tra hàng nguyên sử dụng hết sẽ ủng hộ nữa ah, cám ơn Shop giao nhanh",
        "source": "Shopee",
        "date": "2025-11-19"
      },
      {
        "name": "t*****2",
        "rating": 5,
        "comment": "Nến ly công giáo dùng đc lâu, không khói, nói chung mua ookie nhé",
        "source": "Shopee",
        "date": "2024-09-11"
      },
      {
        "name": "tr***an",
        "rating": 5,
        "comment": "Tốt lắm, giao nhanh, hàng còn nguyên vẹn",
        "source": "Shopee",
        "date": "2021-07-21"
      },
      {
        "name": "na***86",
        "rating": 5,
        "comment": "Chất lượng tốt ,mua tiếp",
        "source": "Shopee",
        "date": "2023-09-13"
      }
    ],
    "cardName": "Nến ly nơ lớn · Hộp 6 ly",
    "labels": {
      "Màu Sắc": "Màu"
    }
  },
  {
    "id": "shopee_4903385000",
    "sku": "SP-4903385000",
    "categoryId": "nen-ly",
    "name": "Nến ly nơ đại 120 giờ dùng thờ cúng",
    "price": 273000,
    "originalPrice": 390000,
    "shortDesc": "Mỗi ly cao 22 cm, cháy khoảng 120 giờ (5 ngày).",
    "tag": "",
    "weight": 1000,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu",
        "values": [
          "Hộp Nơ Đại (Vàng)",
          "Hộp Nơ Đại (Đỏ)"
        ]
      }
    ],
    "optionImages": {
      "Màu": {
        "Hộp Nơ Đại (Vàng)": "/assets/products/uploads/pl-v-dai-vang.webp",
        "Hộp Nơ Đại (Đỏ)": "/assets/products/uploads/pl-v-dai-do.webp"
      }
    },
    "images": [
      "/assets/products/uploads/nen-ly-no-dai-bia.webp",
      "/assets/products/uploads/nen-ly-no-dai-thong-so.webp",
      "/assets/products/uploads/nen-ly-no-dai-tho-cung.webp",
      "/assets/products/uploads/pl-v-dai-vang.webp",
      "/assets/products/uploads/nen-ly-no-dai-anh-that.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_8642375206",
        "name": "Hộp Nơ Đại (Vàng)",
        "sku": "",
        "price": 273000,
        "originalPrice": 390000,
        "weight": 2000,
        "image": "/assets/products/uploads/pl-v-dai-vang.webp",
        "options": {
          "Màu": "Hộp Nơ Đại (Vàng)"
        }
      },
      {
        "id": "shopee_variant_8642375205",
        "name": "Hộp Nơ Đại (Đỏ)",
        "sku": "",
        "price": 273000,
        "originalPrice": 390000,
        "weight": 2000,
        "image": "/assets/products/uploads/pl-v-dai-do.webp",
        "options": {
          "Màu": "Hộp Nơ Đại (Đỏ)"
        }
      }
    ],
    "slug": "nen-ly-no-dai-120h-tho-cung-no-dai-khong-khoi-trang-nghiem",
    "seoTitle": "Nến ly nơ đại thờ cúng cháy 120 giờ | Phương Lâm",
    "seoDescription": "Nến ly nơ đại thờ cúng cao 22 cm, cháy liên tục khoảng 120 giờ (5 ngày), không mùi, không khói. Hộp 6 ly (3 cặp), chọn màu vàng hoặc đỏ.",
    "code": "S54",
    "reviews": [
      {
        "name": "si***er",
        "rating": 5,
        "comment": "Đúng với mô tả:Đã mua của shop nhiều lần, đóng gói cẩn thận, nến cháy tốt, không có gì để phàn nàn",
        "source": "Shopee",
        "date": "2024-09-25"
      },
      {
        "name": "mi***89",
        "rating": 5,
        "comment": "Shop giao hàng nhanh, tư vấn cho khách rõ ràng Highly reccomend mua hàng của shop",
        "source": "Shopee",
        "date": "2020-04-09",
        "images": [
          "/assets/reviews/4903385000-1-0.webp"
        ]
      },
      {
        "name": "n*****3",
        "rating": 5,
        "comment": "Shop đóng gói kĩ giao hàng siêu nhanh,đủ số lượng. Hàng nguyên vẹn ly nến đẹp",
        "source": "Shopee",
        "date": "2026-08-19",
        "images": [
          "/assets/reviews/4903385000-2-0.webp",
          "/assets/reviews/4903385000-2-1.webp"
        ]
      },
      {
        "name": "mi***89",
        "rating": 5,
        "comment": "Shop đóng gói kỹ, sản phẩm dùng tốt Sẽ tiếp tục ủng hộ shop Cảm ơn shop",
        "source": "Shopee",
        "date": "2020-06-18",
        "images": [
          "/assets/reviews/4903385000-3-0.webp"
        ]
      },
      {
        "name": "mi***89",
        "rating": 5,
        "comment": "Shop giao hàng nhanh, đóng gói cẩn thận Sẽ tiếp tục ủng hộ shop",
        "source": "Shopee",
        "date": "2020-04-29",
        "images": [
          "/assets/reviews/4903385000-4-0.webp"
        ]
      },
      {
        "name": "mi***89",
        "rating": 5,
        "comment": "Shop giao hàng nhanh. Sản phẩm dùng tốt Sẽ tiếp tục ủng hộ shop",
        "source": "Shopee",
        "date": "2020-05-23",
        "images": [
          "/assets/reviews/4903385000-5-0.webp"
        ]
      },
      {
        "name": "do***hi",
        "rating": 5,
        "comment": "Hàng tốt Em bé shipper rất ngoan, mẹ mình khen nãy giờ luôn",
        "source": "Shopee",
        "date": "2024-06-15"
      },
      {
        "name": "qu***90",
        "rating": 5,
        "comment": "Chất lượng:Chất lượng: Theo tôi, chất lượng nến ly thờ rất ổn và dùng tốt. Thời gian cháy:Thời gian cháy: Nến cháy lâu, phù hợp với nhiều dịp lễ tết.",
        "source": "Shopee",
        "date": "2026-07-04"
      },
      {
        "name": "mi***89",
        "rating": 5,
        "comment": "Lần 2 mua hàng của shop Shop đóng gói kỹ hơn lần trước nữa và rất chú ý đến khách hàng Highly recommend mua hàng tại shop",
        "source": "Shopee",
        "date": "2020-04-21"
      }
    ],
    "cardName": "Nến ly nơ đại · Hộp 6 ly",
    "labels": {
      "Hộp Nơ Đại (Vàng)": "Vàng",
      "Hộp Nơ Đại (Đỏ)": "Đỏ"
    }
  },
  {
    "id": "shopee_54367578815",
    "sku": "",
    "categoryId": "tui-thom",
    "name": "Túi thơm vải treo xe, tủ quần áo – Phương Lâm",
    "slug": "tui-thom-treo-xe-treo-phong-tu-quan-ao-phuonglam-ngoc-am-xa-xi-do-hoa-dai-hoi-ca-phe-rang",
    "price": 17000,
    "originalPrice": 24000,
    "shortDesc": "Chọn mùi ngọc am, xá xị đỏ hoặc cà phê rang. Nếu đã có túi, bạn có thể mua riêng phần ruột.",
    "seoTitle": "Túi thơm vải treo xe, tủ quần áo | Phương Lâm",
    "seoDescription": "Túi thơm gỗ và thảo mộc treo xe ô tô, tủ quần áo, tủ giày: mùi ngọc am, xá xị đỏ, cà phê rang. Khoảng 70 g, có ruột thay thế.",
    "tag": "Bán chạy",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "PHÂN LOẠI",
        "values": [
          "Túi thơm xá xị🔥",
          "Túi thơm ngọc am🔥",
          "Túi thơm hạt cà phê🔥",
          "Xá xị thay thế",
          "Ngọc am thay thế",
          "Hạt cà phê thay thế",
          "2 Thanh Gỗ Treo🔥"
        ]
      }
    ],
    "optionImages": {
      "PHÂN LOẠI": {
        "Túi thơm xá xị🔥": "/assets/products/uploads/pl-v-tui-xaxi.webp",
        "Túi thơm ngọc am🔥": "/assets/products/uploads/pl-v-tui-ngocam.webp",
        "Túi thơm hạt cà phê🔥": "/assets/products/uploads/pl-v-tui-cafe.webp",
        "Xá xị thay thế": "/assets/products/uploads/pl-v-tt-xaxi.webp",
        "Ngọc am thay thế": "/assets/products/uploads/pl-v-tt-ngocam.webp",
        "Hạt cà phê thay thế": "/assets/products/uploads/pl-v-tt-cafe.webp",
        "2 Thanh Gỗ Treo🔥": "/assets/products/uploads/pl-v-tui-thanh.webp"
      }
    },
    "images": [
      "/assets/products/uploads/tui-vai-1.webp",
      "/assets/products/uploads/tui-vai-2.webp",
      "/assets/products/uploads/tui-vai-3.webp",
      "/assets/products/uploads/tui-vai-4.webp",
      "/assets/products/uploads/tui-vai-5.webp",
      "/assets/products/uploads/tui-vai-6.webp",
      "/assets/products/uploads/tui-vai-7.webp",
      "/assets/products/uploads/tui-vai-8.webp"
    ],
    "variants": [
      {
        "id": "361488526194",
        "name": "Túi thơm xá xị🔥",
        "sku": "720860_tui_thom_xa_xi",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tui-xaxi.webp",
        "options": {
          "PHÂN LOẠI": "Túi thơm xá xị🔥"
        }
      },
      {
        "id": "361488526195",
        "name": "Túi thơm ngọc am🔥",
        "sku": "720860_tui_thom_ngoc_am",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tui-ngocam.webp",
        "options": {
          "PHÂN LOẠI": "Túi thơm ngọc am🔥"
        }
      },
      {
        "id": "361488526197",
        "name": "Túi thơm hạt cà phê🔥",
        "sku": "720860_tui_thom_hat_ca_phe",
        "price": 35000,
        "originalPrice": 49600,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tui-cafe.webp",
        "options": {
          "PHÂN LOẠI": "Túi thơm hạt cà phê🔥"
        }
      },
      {
        "id": "361488526198",
        "name": "Xá xị thay thế",
        "sku": "720860_xa_xi_thay_the",
        "price": 18000,
        "originalPrice": 25600,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tt-xaxi.webp",
        "options": {
          "PHÂN LOẠI": "Xá xị thay thế"
        }
      },
      {
        "id": "361488526199",
        "name": "Ngọc am thay thế",
        "sku": "720860_ngoc_am_thay_the",
        "price": 18000,
        "originalPrice": 25600,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tt-ngocam.webp",
        "options": {
          "PHÂN LOẠI": "Ngọc am thay thế"
        }
      },
      {
        "id": "361488526201",
        "name": "Hạt cà phê thay thế",
        "sku": "720860_hat_ca_phe_thay_the",
        "price": 27000,
        "originalPrice": 39200,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tt-cafe.webp",
        "options": {
          "PHÂN LOẠI": "Hạt cà phê thay thế"
        }
      },
      {
        "id": "326512681886",
        "name": "2 Thanh Gỗ Treo🔥",
        "sku": "720860_2_thanh_go_treo",
        "price": 17000,
        "originalPrice": 24000,
        "weight": 100,
        "image": "/assets/products/uploads/pl-v-tui-thanh.webp",
        "options": {
          "PHÂN LOẠI": "2 Thanh Gỗ Treo🔥"
        }
      }
    ],
    "code": "S30",
    "reviews": [],
    "cardName": "Túi thơm vải và ruột thay thế",
    "labels": {
      "PHÂN LOẠI": "Loại túi",
      "Túi thơm xá xị🔥": "Túi xá xị",
      "Túi thơm ngọc am🔥": "Túi ngọc am",
      "Túi thơm hạt cà phê🔥": "Túi hạt cà phê",
      "Xá xị thay thế": "Ruột túi xá xị",
      "Ngọc am thay thế": "Ruột túi ngọc am",
      "Hạt cà phê thay thế": "Ruột túi hạt cà phê",
      "2 Thanh Gỗ Treo🔥": "2 thanh gỗ treo"
    }
  },
  {
    "id": "p_tui_thom_hat_ca_phe",
    "sku": "",
    "categoryId": "tui-thom",
    "name": "Túi thơm hạt cà phê, túi vải và túi lưới",
    "slug": "tui-thom-hat-ca-phe-tui-vai-tui-luoi",
    "price": 20000,
    "originalPrice": null,
    "shortDesc": "Chọn túi vải treo hoặc túi lưới đựng hạt cà phê rang. Túi lưới có hai cỡ 7 × 9 cm và 9 × 12 cm.",
    "seoTitle": "Túi thơm hạt cà phê treo xe, tủ quần áo | Phương Lâm",
    "seoDescription": "Túi thơm hạt cà phê rang mộc treo xe ô tô, tủ quần áo, tủ giày, hỗ trợ giảm mùi ẩm mốc. Có túi vải treo và túi lưới 7×9 cm, 9×12 cm.",
    "tag": "Mới",
    "weight": 100,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Loại túi",
        "values": [
          "Túi vải treo",
          "Túi lưới nhỏ 7×9 cm",
          "Túi lưới lớn 9×12 cm"
        ]
      }
    ],
    "optionImages": {
      "Loại túi": {
        "Túi vải treo": "/assets/products/uploads/tui-thom-ca-phe-tui-vai.webp",
        "Túi lưới nhỏ 7×9 cm": "/assets/products/uploads/tui-thom-ca-phe-luoi-7x9.webp",
        "Túi lưới lớn 9×12 cm": "/assets/products/uploads/tui-thom-ca-phe-luoi-9x12.webp"
      }
    },
    "images": [
      "/assets/products/uploads/tui-thom-ca-phe-bia.webp",
      "/assets/products/uploads/tui-thom-ca-phe-can-canh.webp",
      "/assets/products/uploads/tui-thom-ca-phe-tui-vai.webp",
      "/assets/products/uploads/tui-thom-ca-phe-luoi-7x9.webp",
      "/assets/products/uploads/tui-thom-ca-phe-luoi-9x12.webp"
    ],
    "variants": [
      {
        "id": "p_tui_thom_hat_ca_phe__1",
        "name": "Túi vải treo",
        "sku": "",
        "price": 41000,
        "originalPrice": 59000,
        "weight": 100,
        "image": "/assets/products/uploads/tui-thom-ca-phe-tui-vai.webp",
        "options": {
          "Loại túi": "Túi vải treo"
        }
      },
      {
        "id": "p_tui_thom_hat_ca_phe__2",
        "name": "Túi lưới nhỏ 7×9 cm",
        "sku": "",
        "price": 20000,
        "originalPrice": 29000,
        "weight": 50,
        "image": "/assets/products/uploads/tui-thom-ca-phe-luoi-7x9.webp",
        "options": {
          "Loại túi": "Túi lưới nhỏ 7×9 cm"
        }
      },
      {
        "id": "p_tui_thom_hat_ca_phe__3",
        "name": "Túi lưới lớn 9×12 cm",
        "sku": "",
        "price": 24000,
        "originalPrice": 35000,
        "weight": 50,
        "image": "/assets/products/uploads/tui-thom-ca-phe-luoi-9x12.webp",
        "options": {
          "Loại túi": "Túi lưới lớn 9×12 cm"
        }
      }
    ],
    "code": "S68",
    "reviews": [],
    "cardName": "Túi thơm hạt cà phê"
  },
  {
    "id": "shopee_56102764086",
    "sku": "SP-56102764086",
    "categoryId": "phu-kien",
    "name": "Rế lót bếp xông thảo mộc đan thủ công – Phương Lâm",
    "price": 20000,
    "originalPrice": 28000,
    "shortDesc": "Rế đan thủ công từ sợi tự nhiên, dùng để kê bếp và hứng vụn thảo mộc.",
    "seoTitle": "Rế lót bếp xông thảo mộc đan thủ công | Phương Lâm",
    "seoDescription": "Rế lót bếp xông Phương Lâm đan thủ công từ sợi tự nhiên, đặt dưới bếp xông thảo mộc, bếp xông tinh dầu. Có 2 kích thước: 10-13cm và 16cm.",
    "tag": "Nổi bật",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "SIZE",
        "values": [
          "Rế 10-13cm",
          "Rế 16cm"
        ]
      }
    ],
    "optionImages": {
      "SIZE": {
        "Rế 10-13cm": "/assets/products/uploads/pl-v-re.webp",
        "Rế 16cm": "/assets/products/uploads/pl-v-re.webp"
      }
    },
    "images": [
      "/assets/products/uploads/phu-kien-re-1.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_386131497296",
        "name": "Rế 10-13cm",
        "sku": "635173_re_10_13cm",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 111,
        "image": "/assets/products/uploads/pl-v-re.webp",
        "options": {
          "SIZE": "Rế 10-13cm"
        }
      },
      {
        "id": "shopee_variant_386131497297",
        "name": "Rế 16cm",
        "sku": "635173_re_16cm",
        "price": 22000,
        "originalPrice": 31500,
        "weight": 111,
        "image": "/assets/products/uploads/pl-v-re.webp",
        "options": {
          "SIZE": "Rế 16cm"
        }
      }
    ],
    "slug": "re-lot-bep-xong-thao-moc-dan-thu-cong-phuong-lam",
    "code": "S25",
    "reviews": [],
    "cardName": "Rế lót bếp xông",
    "labels": {
      "SIZE": "Cỡ rế",
      "Rế 10-13cm": "Rế 10–13 cm",
      "Rế 16cm": "Rế 16 cm"
    }
  },
  {
    "id": "shopee_50267690045",
    "sku": "SP-50267690045",
    "categoryId": "go-thom",
    "name": "Gỗ xá xị đỏ xông nhà – Phương Lâm",
    "price": 17000,
    "originalPrice": 24000,
    "shortDesc": "Gỗ xá xị đỏ bào mỏng, có hương ấm và hơi ngọt khi xông.",
    "seoTitle": "Gỗ xá xị đỏ dăm bào xông nhà | Phương Lâm",
    "seoDescription": "Gỗ xá xị đỏ tự nhiên dạng dăm bào, hương gỗ ấm ngọt dịu. Dùng với bếp xông để làm thơm, giảm cảm giác mùi ẩm bí. Có gói 50g, 100g và túi treo.",
    "tag": "Mới",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "PHÂN LOẠI",
        "values": [
          "Gỗ Xá Xị 50g",
          "Gỗ Xá Xị 100g",
          "Túi Treo Thơm🔥",
          "Gói thay thế",
          "2 Thanh Gỗ Treo🔥"
        ]
      }
    ],
    "optionImages": {
      "PHÂN LOẠI": {
        "Gỗ Xá Xị 50g": "/assets/products/uploads/1791518818721-shopee-vn-11134207-81ztc-msw6z0zlq77t4b.webp",
        "Gỗ Xá Xị 100g": "/assets/products/uploads/1791518819674-shopee-vn-11134207-81ztc-msy5c1151nuo83.webp",
        "Túi Treo Thơm🔥": "/assets/products/uploads/1791518820489-shopee-vn-11134207-81ztc-msw6wb383cw24f.webp",
        "Gói thay thế": "/assets/products/uploads/1791518821443-shopee-vn-11134207-81ztc-msvediv6e1add7.webp",
        "2 Thanh Gỗ Treo🔥": "/assets/products/uploads/1791518822341-shopee-vn-11134207-81ztc-mt65yl3e23gh71.webp"
      }
    },
    "images": [
      "/assets/products/uploads/1797435717736-go-xa-xi.webp",
      "/assets/products/uploads/1791518812525-shopee-vn-11134207-81ztc-msvevl9zsbggff.webp",
      "/assets/products/uploads/1791518813463-shopee-vn-11134207-81ztc-msy53b7j8nih7e.webp",
      "/assets/products/uploads/1791518814365-shopee-vn-11134207-81ztc-msve8k188jd2ff.webp",
      "/assets/products/uploads/1791518815180-shopee-vn-11134207-81ztc-msw6pzvdrh1m01.webp",
      "/assets/products/uploads/1791518816072-shopee-vn-11134207-81ztc-msw6q43cm7lt2e.webp",
      "/assets/products/uploads/1791518816978-shopee-vn-11134207-81ztc-msw6rayfpwjr24.webp",
      "/assets/products/uploads/1791518817896-shopee-vn-11134207-81ztc-msw6q9c1lzi918.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_331496897599",
        "name": "Gỗ Xá Xị 50g",
        "sku": "720861_go_xa_xi_50g",
        "price": 24000,
        "originalPrice": 34500,
        "weight": 100,
        "image": "/assets/products/uploads/1791518818721-shopee-vn-11134207-81ztc-msw6z0zlq77t4b.webp",
        "options": {
          "PHÂN LOẠI": "Gỗ Xá Xị 50g"
        }
      },
      {
        "id": "shopee_variant_331496897600",
        "name": "Gỗ Xá Xị 100g",
        "sku": "720861_go_xa_xi_100g",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 100,
        "image": "/assets/products/uploads/1791518819674-shopee-vn-11134207-81ztc-msy5c1151nuo83.webp",
        "options": {
          "PHÂN LOẠI": "Gỗ Xá Xị 100g"
        }
      },
      {
        "id": "shopee_variant_331496897601",
        "name": "Túi Treo Thơm🔥",
        "sku": "720861_tui_treo_thom",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 100,
        "image": "/assets/products/uploads/1791518820489-shopee-vn-11134207-81ztc-msw6wb383cw24f.webp",
        "options": {
          "PHÂN LOẠI": "Túi Treo Thơm🔥"
        }
      },
      {
        "id": "shopee_variant_331496897602",
        "name": "Gói thay thế",
        "sku": "720861_goi_thay_the",
        "price": 18000,
        "originalPrice": 25600,
        "weight": 100,
        "image": "/assets/products/uploads/1791518821443-shopee-vn-11134207-81ztc-msvediv6e1add7.webp",
        "options": {
          "PHÂN LOẠI": "Gói thay thế"
        }
      },
      {
        "id": "shopee_variant_396512673503",
        "name": "2 Thanh Gỗ Treo🔥",
        "sku": "720861_2_thanh_go_treo",
        "price": 17000,
        "originalPrice": 24000,
        "weight": 100,
        "image": "/assets/products/uploads/1791518822341-shopee-vn-11134207-81ztc-mt65yl3e23gh71.webp",
        "options": {
          "PHÂN LOẠI": "2 Thanh Gỗ Treo🔥"
        }
      }
    ],
    "slug": "go-xa-xi-do-dam-bao-xong-nha-phuong-lam",
    "code": "S29",
    "reviews": [],
    "cardName": "Dăm gỗ xá xị đỏ",
    "labels": {
      "PHÂN LOẠI": "Loại",
      "Gỗ Xá Xị 50g": "Dăm gỗ 50 g",
      "Gỗ Xá Xị 100g": "Dăm gỗ 100 g",
      "Túi Treo Thơm🔥": "Túi treo thơm",
      "2 Thanh Gỗ Treo🔥": "2 thanh gỗ treo"
    }
  },
  {
    "id": "shopee_48864137960",
    "sku": "SP-48864137960",
    "categoryId": "go-thom",
    "name": "Thanh gỗ Palo Santo tự nhiên 10cm – Phương Lâm",
    "price": 20000,
    "originalPrice": 28000,
    "shortDesc": "Mỗi thanh dài 10 cm. Chọn loại nhẹ 3–4,5 g hoặc loại nặng 6–10 g.",
    "seoTitle": "Thanh gỗ Palo Santo tự nhiên 10cm | Phương Lâm",
    "seoDescription": "Thanh gỗ Palo Santo tự nhiên dài 10 cm, đốt đầu thanh để gỗ âm ỉ tỏa hương dịu nhẹ, không tẩm hương liệu. Loại 3–4,5 g hoặc 6–10 g.",
    "tag": "Nổi bật",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Phân loại",
        "values": [
          "6 - 10gram / 10cm",
          "3 - 4,5gram / 10cm"
        ]
      }
    ],
    "optionImages": {
      "Phân loại": {
        "6 - 10gram / 10cm": "/assets/products/uploads/1791518840393-shopee-vn-11134207-81ztc-mtdmap9vc8aud3.webp",
        "3 - 4,5gram / 10cm": "/assets/products/uploads/1791518841935-shopee-vn-11134207-81ztc-mtdmar89xslc80.webp"
      }
    },
    "images": [
      "/assets/products/uploads/1791518830327-shopee-vn-11134207-81ztc-mqq70acr2fwtc0.webp",
      "/assets/products/uploads/1791518831492-shopee-vn-11134207-81ztc-mqq7cupclwjm77.webp",
      "/assets/products/uploads/1791518832375-shopee-vn-11134207-81ztc-mqq7ahd4ncow77.webp",
      "/assets/products/uploads/1791518833237-shopee-vn-11134207-81ztc-mqq71q1jsw0e6d.webp",
      "/assets/products/uploads/1791518834007-shopee-vn-11134207-81ztc-mtdma8w5znr9c8.webp",
      "/assets/products/uploads/1791518834792-shopee-vn-11134207-81ztc-mqq73462usy5ef.webp",
      "/assets/products/uploads/1791518835608-shopee-vn-11134207-81ztc-mqq739gv5kw144.webp",
      "/assets/products/uploads/1791518836450-shopee-vn-11134207-81ztc-mqq73e4zt9fle9.webp"
    ],
    "variants": [
      {
        "id": "p_1791535619569_pgikz",
        "name": "6 - 10gram / 10cm",
        "sku": "",
        "price": 25000,
        "originalPrice": 35000,
        "weight": 100,
        "image": "/assets/products/uploads/1791518840393-shopee-vn-11134207-81ztc-mtdmap9vc8aud3.webp",
        "options": {
          "Phân loại": "6 - 10gram / 10cm"
        }
      },
      {
        "id": "p_1791535619569_5zkny",
        "name": "3 - 4,5gram / 10cm",
        "sku": "",
        "price": 20000,
        "originalPrice": 28000,
        "weight": 100,
        "image": "/assets/products/uploads/1791518841935-shopee-vn-11134207-81ztc-mtdmar89xslc80.webp",
        "options": {
          "Phân loại": "3 - 4,5gram / 10cm"
        }
      }
    ],
    "slug": "thanh-go-palo-santo-tu-nhien-10cm-phuong-lam",
    "code": "S06",
    "reviews": [
      {
        "name": "em***01",
        "rating": 5,
        "comment": "Mua xài vì đọc thông tin về gỗ Paolo Santo thấy cũng hay nên đặt mua dùng thử. Nếu OK sẽ tiếp tục mua dùng trong gia đình. Shop gói hàng và giao hàng tiêu chuẩn. Chấm 5 ⭐ cho shop",
        "source": "Shopee",
        "date": "2026-12-05",
        "images": [
          "/assets/reviews/48864137960-0-1.webp"
        ]
      },
      {
        "name": "mi***ap",
        "rating": 5,
        "comment": "Chất lượng tốt . Giá thành mềm hơn rát nhiều nói bán trên day. 5 sao shop ơi",
        "source": "Shopee",
        "date": "2026-10-14"
      },
      {
        "name": "ho***65",
        "rating": 5,
        "comment": "Mùi thảo mộc tự nhiên, đốt xông thơm nhà, khử mùi hôi trong phòng",
        "source": "Shopee",
        "date": "2026-10-07"
      }
    ],
    "cardName": "Thanh gỗ Palo Santo 10 cm",
    "labels": {
      "Phân loại": "Khối lượng",
      "6 - 10gram / 10cm": "6–10 g mỗi thanh",
      "3 - 4,5gram / 10cm": "3–4,5 g mỗi thanh"
    }
  },
  {
    "id": "shopee_47417886680",
    "sku": "SP-47417886680",
    "categoryId": "go-thom",
    "name": "Thanh gỗ xá xị đỏ 10cm để bàn, treo phòng – Phương Lâm",
    "price": 19200,
    "originalPrice": 32000,
    "shortDesc": "Bộ 2 thanh gỗ xá xị đỏ dài khoảng 10cm, có lỗ và dây để treo hoặc đặt bàn; hương gỗ dịu nhẹ, không cần đốt hay dùng điện.",
    "seoTitle": "Thanh gỗ xá xị đỏ 10cm để bàn, treo tủ | Phương Lâm",
    "seoDescription": "Bộ 2 thanh gỗ xá xị đỏ tự nhiên dài khoảng 10cm, hương gỗ dịu nhẹ, có dây treo. Đặt bàn hoặc treo tủ, phòng, nhà tắm. Không cần đốt hay dùng điện.",
    "tag": "Nổi bật",
    "weight": 111,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/1791518842671-shopee-vn-11134207-81ztc-mt5at8jw8d1k87.webp",
      "/assets/products/uploads/1791518843527-shopee-vn-11134207-81ztc-mt5atawlbtoocd.webp",
      "/assets/products/uploads/1791518844477-shopee-vn-11134207-81ztc-mt5atdvek1s182.webp",
      "/assets/products/uploads/1791518845304-shopee-vn-11134207-81ztc-mt65yojihm2y74.webp",
      "/assets/products/uploads/1791518846258-shopee-vn-11134207-81ztc-mt65z6lrvkeh17.webp"
    ],
    "variants": [],
    "slug": "thanh-go-xa-xi-do-10cm-de-ban-treo-phong-phuong-lam",
    "code": "S35",
    "reviews": []
  },
  {
    "id": "shopee_46517698279",
    "sku": "SP-46517698279",
    "categoryId": "go-thom",
    "name": "Gỗ ngọc am (hoàng đàn) dăm gỗ xông nhà – Phương Lâm",
    "price": 18000,
    "originalPrice": 25600,
    "shortDesc": "Dăm gỗ dùng với bếp xông, cho hương gỗ nhẹ và ấm.",
    "seoTitle": "Gỗ ngọc am (hoàng đàn) xông nhà dùng bếp xông | Phương Lâm",
    "seoDescription": "Gỗ ngọc am (hoàng đàn) dạng dăm nhỏ dùng với bếp xông, hương gỗ ấm dịu, thanh nhẹ. Làm thơm phòng khách, phòng ngủ. Có gói 50g, 100g và túi treo.",
    "tag": "Nổi bật",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "PHÂN LOẠI",
        "values": [
          "Gỗ Ngọc am 50g🔥",
          "Gỗ Ngọc am 100g🔥",
          "Túi Treo Thơm",
          "Gói thay thế"
        ]
      }
    ],
    "optionImages": {
      "PHÂN LOẠI": {
        "Gỗ Ngọc am 50g🔥": "/assets/products/uploads/1791518858174-shopee-vn-11134207-81ztc-msw6z4f7mi2w7d.webp",
        "Gỗ Ngọc am 100g🔥": "/assets/products/uploads/1791518859006-shopee-vn-11134207-81ztc-msy3ot0nt5hg82.webp",
        "Túi Treo Thơm": "/assets/products/uploads/1791518859864-shopee-vn-11134207-81ztc-msw6vv84ngne1d.webp",
        "Gói thay thế": "/assets/products/uploads/1791518857327-shopee-vn-11134207-81ztc-msvedmswehhl05.webp"
      }
    },
    "images": [
      "/assets/products/uploads/1797435734804-go-ngoc-am.webp",
      "/assets/products/uploads/1791518851997-shopee-vn-11134207-81ztc-msw6rayfpwjr24.webp",
      "/assets/products/uploads/1791518852950-shopee-vn-11134207-81ztc-msw6q43cm7lt2e.webp",
      "/assets/products/uploads/1791518853801-shopee-vn-11134207-81ztc-msw6pzvdrh1m01.webp",
      "/assets/products/uploads/1791518854675-shopee-vn-11134207-81ztc-msw6q6b67htsc8.webp",
      "/assets/products/uploads/1791518855514-shopee-vn-11134207-81ztc-msw6q9c1lzi918.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_401496769487",
        "name": "Gỗ Ngọc am 50g🔥",
        "sku": "720863_go_ngoc_am_50g",
        "price": 24000,
        "originalPrice": 34500,
        "weight": 222,
        "image": "/assets/products/uploads/1791518858174-shopee-vn-11134207-81ztc-msw6z4f7mi2w7d.webp",
        "options": {
          "PHÂN LOẠI": "Gỗ Ngọc am 50g🔥"
        }
      },
      {
        "id": "shopee_variant_401496769488",
        "name": "Gỗ Ngọc am 100g🔥",
        "sku": "720863_go_ngoc_am_100g",
        "price": 46000,
        "originalPrice": 65000,
        "weight": 222,
        "image": "/assets/products/uploads/1791518859006-shopee-vn-11134207-81ztc-msy3ot0nt5hg82.webp",
        "options": {
          "PHÂN LOẠI": "Gỗ Ngọc am 100g🔥"
        }
      },
      {
        "id": "shopee_variant_401496769489",
        "name": "Túi Treo Thơm",
        "sku": "720863_tui_treo_thom",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 222,
        "image": "/assets/products/uploads/1791518859864-shopee-vn-11134207-81ztc-msw6vv84ngne1d.webp",
        "options": {
          "PHÂN LOẠI": "Túi Treo Thơm"
        }
      },
      {
        "id": "shopee_variant_401496769490",
        "name": "Gói thay thế",
        "sku": "720863_goi_thay_the",
        "price": 18000,
        "originalPrice": 25600,
        "weight": 222,
        "image": "/assets/products/uploads/1791518857327-shopee-vn-11134207-81ztc-msvedmswehhl05.webp",
        "options": {
          "PHÂN LOẠI": "Gói thay thế"
        }
      }
    ],
    "slug": "go-ngoc-am-hoang-dan-dam-go-xong-nha-phuong-lam",
    "code": "S36",
    "reviews": [],
    "cardName": "Dăm gỗ ngọc am",
    "labels": {
      "PHÂN LOẠI": "Loại",
      "Gỗ Ngọc am 50g🔥": "Dăm gỗ 50 g",
      "Gỗ Ngọc am 100g🔥": "Dăm gỗ 100 g",
      "Túi Treo Thơm": "Túi treo thơm"
    }
  },
  {
    "id": "shopee_24604156053",
    "slug": "tinh-dau-thom-phong-khach-san-khu-mui-thu-gian-cao-cap",
    "sku": "SP-24604156053",
    "categoryId": "bep-xong",
    "name": "Tinh dầu thơm phòng hương khách sạn 10ml, 8 mùi – Phương Lâm",
    "price": 21000,
    "originalPrice": 30000,
    "shortDesc": "Có 8 mùi để chọn. Mỗi chai chứa 10 ml tinh dầu.",
    "seoTitle": "Tinh dầu thơm phòng khách sạn 10ml, 8 mùi | Phương Lâm",
    "seoDescription": "Tinh dầu thơm phòng 10ml hương khách sạn, 8 mùi: Hilton, Holiday, Coco, trà trắng, sả, oải hương… Nhỏ vào đèn xông hoặc máy khuếch tán. Xem giá.",
    "tag": "Bán chạy",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Mùi Hương",
        "values": [
          "Khách sạn Hilton",
          "Xô thơm & muối biển",
          "Holiday",
          "Trà trắng",
          "Sả",
          "Oải hương",
          "Coco (ngọt ngào)",
          "B Girl (hoa hồng)"
        ]
      }
    ],
    "optionImages": {
      "Mùi Hương": {
        "Khách sạn Hilton": "/assets/products/uploads/tinh-dau-khach-san-mui-hilton.webp",
        "Xô thơm & muối biển": "/assets/products/uploads/tinh-dau-khach-san-mui-xo-thom-muoi-bien.webp",
        "Holiday": "/assets/products/uploads/tinh-dau-khach-san-mui-holiday.webp",
        "Trà trắng": "/assets/products/uploads/tinh-dau-khach-san-mui-tra-trang.webp",
        "Sả": "/assets/products/uploads/tinh-dau-khach-san-mui-sa.webp",
        "Oải hương": "/assets/products/uploads/tinh-dau-khach-san-mui-oai-huong.webp",
        "Coco (ngọt ngào)": "/assets/products/uploads/tinh-dau-khach-san-mui-coco.webp",
        "B Girl (hoa hồng)": "/assets/products/uploads/tinh-dau-khach-san-mui-b-girl.webp"
      }
    },
    "images": [
      "/assets/products/uploads/tinh-dau-khach-san-bia.webp",
      "/assets/products/uploads/tinh-dau-khach-san-cach-dung.webp",
      "/assets/products/uploads/tinh-dau-khach-san-khong-gian.webp",
      "/assets/products/uploads/tinh-dau-khach-san-luu-y.webp",
      "/assets/products/uploads/tinh-dau-khach-san-den-xong.webp",
      "/assets/products/uploads/tinh-dau-khach-san-5-mui.webp"
    ],
    "variants": [
      {
        "id": "shopee_variant_250211429868",
        "name": "Khách sạn Hilton",
        "sku": "782101_khanh_san_hilton",
        "price": 21000,
        "originalPrice": 30000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-hilton.webp",
        "options": {
          "Mùi Hương": "Khách sạn Hilton"
        }
      },
      {
        "id": "shopee_variant_401559511962",
        "name": "Xô thơm & muối biển",
        "sku": "782101_xo_thom_muoi_bien",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-xo-thom-muoi-bien.webp",
        "options": {
          "Mùi Hương": "Xô thơm & muối biển"
        }
      },
      {
        "id": "shopee_variant_440296119909",
        "name": "Holiday",
        "sku": "782101_holiday",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-holiday.webp",
        "options": {
          "Mùi Hương": "Holiday"
        }
      },
      {
        "id": "shopee_variant_440296119910",
        "name": "Trà trắng",
        "sku": "782101_tra_trang_mui_sang",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-tra-trang.webp",
        "options": {
          "Mùi Hương": "Trà trắng"
        }
      },
      {
        "id": "shopee_variant_401559511963",
        "name": "Sả",
        "sku": "782101_sa",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-sa.webp",
        "options": {
          "Mùi Hương": "Sả"
        }
      },
      {
        "id": "shopee_variant_401559511964",
        "name": "Oải hương",
        "sku": "782101_oai_huong",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-oai-huong.webp",
        "options": {
          "Mùi Hương": "Oải hương"
        }
      },
      {
        "id": "shopee_variant_440296119908",
        "name": "Coco (ngọt ngào)",
        "sku": "782101_coco_ngot_ngao",
        "price": 29000,
        "originalPrice": 42000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-coco.webp",
        "options": {
          "Mùi Hương": "Coco (ngọt ngào)"
        }
      },
      {
        "id": "shopee_variant_440296119912",
        "name": "B Girl (hoa hồng)",
        "sku": "782101_b_girl_hoa_hong",
        "price": 21000,
        "originalPrice": 30000,
        "weight": 200,
        "image": "/assets/products/uploads/tinh-dau-khach-san-mui-b-girl.webp",
        "options": {
          "Mùi Hương": "B Girl (hoa hồng)"
        }
      }
    ],
    "code": "S09",
    "reviews": [
      {
        "name": "no***01",
        "rating": 5,
        "comment": "Nhỏ nhỏ xinh xinh, đóng gói chỉnh chu, cẩn thận. Rất đáng để mua dùng thử",
        "source": "Shopee",
        "date": "2026-08-29",
        "images": [
          "/assets/reviews/24604156053-0-0.webp"
        ]
      },
      {
        "name": "t*****n",
        "rating": 5,
        "comment": "Mùi thơm sang trọng dể chịu",
        "source": "Shopee",
        "date": "2026-07-31"
      },
      {
        "name": "d*****1",
        "rating": 5,
        "comment": "Đồ đúng mẫu shop đăng, chất liệu ổn nhẹ thoáng chuẩn bị ship cũng khá nhanh. Có thể mua nhé mng an",
        "source": "Shopee",
        "date": "2026-07-19"
      },
      {
        "name": "ho***cl",
        "rating": 5,
        "comment": "Nhận hàng tất cả đều ổn, tinh dầu gỗ đàn hương thơm lắm",
        "source": "Shopee",
        "date": "2026-06-21",
        "images": [
          "/assets/reviews/24604156053-3-0.webp"
        ]
      },
      {
        "name": "vo***05",
        "rating": 5,
        "comment": "Thơm lắm ạ, độ toả hương cũng dễ chịu nữa ạ, em nhỏ 3 giọt vào đĩa xông mà xông gần 3 tiếng mới hết, thơm khá lâu ấy ạ",
        "source": "Shopee",
        "date": "2026-02-02",
        "images": [
          "/assets/reviews/24604156053-4-0.webp",
          "/assets/reviews/24604156053-4-1.webp"
        ]
      },
      {
        "name": "ho***hi",
        "rating": 5,
        "comment": "Đẹp xuất sắc mọi người ơi!rất ưng nè.Sẽ ủng hộ tiếp cho shop.Mọi người yên tâm tin dùng",
        "source": "Shopee",
        "date": "2026-01-02"
      },
      {
        "name": "me***y3",
        "rating": 5,
        "comment": "Shop giao hoả tốc nhanh, vì shop có đủ những sản phẩm cần mua nên tiện chọn lựa",
        "source": "Shopee",
        "date": "2025-09-22",
        "images": [
          "/assets/reviews/24604156053-6-0.webp"
        ]
      },
      {
        "name": "g*****6",
        "rating": 5,
        "comment": "Tinh dầu đóng gói đẹp nha, mùi gỗ thơm nhẹ, mùi cam quýt dễ chịu hơn cho bạn nào không thích mùi nặng",
        "source": "Shopee",
        "date": "2025-07-15",
        "images": [
          "/assets/reviews/24604156053-7-0.webp"
        ]
      },
      {
        "name": "gi***ao",
        "rating": 5,
        "comment": "Hàng giao rất nhanh.nến cháy totis và tinh dầu cũng rất thơm .  Shop còn in hẵng thư cảm ơn, rất tận tâm . 1 điều nhỏ như thế cũng đủ biết shop uy tín rồi . Mình sẽ ủng hộ shop",
        "source": "Shopee",
        "date": "2025-06-06",
        "images": [
          "/assets/reviews/24604156053-8-0.webp"
        ]
      }
    ],
    "cardName": "Tinh dầu hương khách sạn 10 ml"
  },
  {
    "id": "p_de_nen_nhom",
    "sku": "",
    "categoryId": "phu-kien",
    "name": "Đế đựng nến nhôm có tay cầm",
    "price": 22000,
    "originalPrice": 32000,
    "shortDesc": "Đế có tay cầm, dùng cho nến tealight trong đèn hoặc bếp xông. Có màu trắng và đen.",
    "tag": "Mới",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu",
        "values": [
          "Đế nhôm trắng",
          "Đế nhôm đen"
        ]
      }
    ],
    "optionImages": {
      "Màu": {
        "Đế nhôm trắng": "/assets/products/uploads/pl-v-nhom-trang.webp",
        "Đế nhôm đen": "/assets/products/uploads/pl-v-nhom-den.webp"
      }
    },
    "images": [
      "/assets/products/uploads/phu-kien-nhom-1.webp",
      "/assets/products/uploads/phu-kien-nhom-2.webp",
      "/assets/products/uploads/phu-kien-nhom-3.webp"
    ],
    "variants": [
      {
        "id": "p_de_nen_nhom__1",
        "name": "Đế nhôm trắng",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-nhom-trang.webp",
        "options": {
          "Màu": "Đế nhôm trắng"
        }
      },
      {
        "id": "p_de_nen_nhom__2",
        "name": "Đế nhôm đen",
        "sku": "",
        "price": 22000,
        "originalPrice": 32000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-nhom-den.webp",
        "options": {
          "Màu": "Đế nhôm đen"
        }
      }
    ],
    "slug": "de-dung-nen-tealight-nhom-co-tay-cam",
    "seoTitle": "Đế đựng nến tealight bằng nhôm | Phương Lâm",
    "seoDescription": "Đế nhôm có tay cầm đựng nến tealight cho đèn xông, bếp xông thảo mộc. Màu trắng hoặc đen.",
    "code": "S60",
    "reviews": [],
    "cardName": "Đế nến bằng nhôm"
  },
  {
    "id": "p_khay_dot_go",
    "sku": "",
    "categoryId": "go-thom",
    "name": "Khay đốt gỗ Palo Santo bằng gốm",
    "price": 62000,
    "originalPrice": 89000,
    "shortDesc": "Khay giữ thanh gỗ đứng và hứng tro. Có màu trắng và trắng đốm.",
    "tag": "Mới",
    "weight": 200,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Màu",
        "values": [
          "Khay trắng",
          "Khay trắng đốm"
        ]
      }
    ],
    "optionImages": {
      "Màu": {
        "Khay trắng": "/assets/products/uploads/pl-v-khay-trang.webp",
        "Khay trắng đốm": "/assets/products/uploads/pl-v-khay-nau.webp"
      }
    },
    "images": [
      "/assets/products/uploads/phu-kien-khay-1.webp",
      "/assets/products/uploads/phu-kien-khay-2.webp",
      "/assets/products/uploads/phu-kien-khay-3.webp"
    ],
    "variants": [
      {
        "id": "p_khay_dot_go__1",
        "name": "Khay trắng",
        "sku": "",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-khay-trang.webp",
        "options": {
          "Màu": "Khay trắng"
        }
      },
      {
        "id": "p_khay_dot_go__2",
        "name": "Khay trắng đốm",
        "sku": "",
        "price": 62000,
        "originalPrice": 89000,
        "weight": 200,
        "image": "/assets/products/uploads/pl-v-khay-nau.webp",
        "options": {
          "Màu": "Khay trắng đốm"
        }
      }
    ],
    "slug": "khay-dot-go-palo-santo-bang-gom",
    "seoTitle": "Khay đốt gỗ Palo Santo bằng gốm | Phương Lâm",
    "seoDescription": "Khay gốm giữ thanh gỗ Palo Santo đứng và hứng tro khi đốt. Màu trắng hoặc trắng đốm.",
    "code": "S61",
    "reviews": [],
    "cardName": "Khay gốm đốt gỗ Palo Santo"
  },
  {
    "id": "p_nen_ly_thanh_gia",
    "sku": "",
    "categoryId": "nen-ly",
    "name": "Nến ly Thánh Giá thờ cúng 72 giờ – hộp 6 ly",
    "price": 203000,
    "originalPrice": 290000,
    "shortDesc": "Nến sáp trắng, không mùi. Mỗi ly cháy khoảng 72 giờ (3 ngày).",
    "tag": "Mới",
    "weight": 1000,
    "hidden": false,
    "optionGroups": [],
    "optionImages": {},
    "images": [
      "/assets/products/uploads/nen-ly-thanh-gia-bia.webp",
      "/assets/products/uploads/nen-ly-thanh-gia-anh-that.webp",
      "/assets/products/uploads/nen-ly-thanh-gia-thong-so.webp",
      "/assets/products/uploads/nen-ly-thanh-gia-hop-6.webp"
    ],
    "variants": [],
    "slug": "nen-ly-thanh-gia-72h",
    "seoTitle": "Nến ly Thánh Giá cháy 72 giờ, hộp 6 ly | Phương Lâm",
    "seoDescription": "Nến ly in Thánh Giá, sáp trắng, mỗi ly cháy liên tục khoảng 72 giờ, không khói, không mùi. Hộp 6 ly.",
    "code": "S63",
    "reviews": [],
    "cardName": "Nến ly Thánh Giá · Hộp 6 ly"
  },
  {
    "id": "p_tui_luoi_ca_phe",
    "sku": "",
    "categoryId": "tui-thom",
    "name": "Túi lưới cà phê treo xe, tủ quần áo",
    "slug": "tui-luoi-ca-phe-treo-xe-tu-quan-ao",
    "price": 20000,
    "originalPrice": null,
    "shortDesc": "Treo trong xe hoặc tủ quần áo. Có hai cỡ 7 × 9 cm và 9 × 12 cm.",
    "seoTitle": "Túi lưới cà phê treo xe, tủ quần áo",
    "seoDescription": "Túi lưới hạt cà phê rang giúp khử mùi, thơm nhẹ cho xe và tủ. Hai cỡ 7×9 cm và 9×12 cm.",
    "tag": "Mới",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Kích cỡ",
        "values": [
          "Nhỏ 7×9 cm",
          "Lớn 9×12 cm"
        ]
      }
    ],
    "optionImages": {
      "Kích cỡ": {
        "Nhỏ 7×9 cm": "/assets/products/uploads/tui-luoi-ca-phe-7x9.webp",
        "Lớn 9×12 cm": "/assets/products/uploads/tui-luoi-ca-phe-9x12.webp"
      }
    },
    "images": [
      "/assets/products/uploads/tui-luoi-ca-phe-9x12.webp",
      "/assets/products/uploads/tui-luoi-ca-phe-7x9.webp"
    ],
    "variants": [
      {
        "id": "p_tui_luoi_ca_phe__1",
        "name": "Nhỏ 7×9 cm",
        "sku": "",
        "price": 20000,
        "originalPrice": 29000,
        "weight": 50,
        "image": "/assets/products/uploads/tui-luoi-ca-phe-7x9.webp",
        "options": {
          "Kích cỡ": "Nhỏ 7×9 cm"
        }
      },
      {
        "id": "p_tui_luoi_ca_phe__2",
        "name": "Lớn 9×12 cm",
        "sku": "",
        "price": 24000,
        "originalPrice": 35000,
        "weight": 50,
        "image": "/assets/products/uploads/tui-luoi-ca-phe-9x12.webp",
        "options": {
          "Kích cỡ": "Lớn 9×12 cm"
        }
      }
    ],
    "code": "S64",
    "reviews": [],
    "cardName": "Túi lưới cà phê rang"
  },
  {
    "id": "p_tui_luoi_xa_xi",
    "sku": "",
    "categoryId": "tui-thom",
    "name": "Túi lưới xá xị treo xe, tủ quần áo",
    "slug": "tui-luoi-xa-xi-treo-xe-tu-quan-ao",
    "price": 38000,
    "originalPrice": null,
    "shortDesc": "Túi 9 × 12 cm, hương gỗ nhẹ, dùng cho xe hoặc tủ quần áo.",
    "seoTitle": "Túi lưới xá xị treo xe, tủ quần áo",
    "seoDescription": "Túi lưới gỗ xá xị tạo hương gỗ ấm nhẹ cho xe và tủ. Cỡ 9×12 cm.",
    "tag": "Mới",
    "weight": null,
    "hidden": false,
    "optionGroups": [
      {
        "name": "Kích cỡ",
        "values": [
          "9×12 cm"
        ]
      }
    ],
    "optionImages": {
      "Kích cỡ": {
        "9×12 cm": "/assets/products/uploads/tui-luoi-xa-xi-9x12.webp"
      }
    },
    "images": [
      "/assets/products/uploads/tui-luoi-xa-xi-9x12.webp"
    ],
    "variants": [
      {
        "id": "p_tui_luoi_xa_xi__1",
        "name": "9×12 cm",
        "sku": "",
        "price": 38000,
        "originalPrice": 55000,
        "weight": 50,
        "image": "/assets/products/uploads/tui-luoi-xa-xi-9x12.webp",
        "options": {
          "Kích cỡ": "9×12 cm"
        }
      }
    ],
    "code": "S65",
    "reviews": [],
    "cardName": "Túi lưới gỗ xá xị"
  }
];

const BLOG_POSTS = [
  {
    "id": 42,
    "title": "Xông nhà có tác dụng gì? Hiểu đúng để xông vừa đủ",
    "excerpt": "Xông nhà có tác dụng gì, nên dùng thảo mộc ra sao và cần tránh kỳ vọng nào? Đọc hướng dẫn để chọn mùi và xông vừa đủ, an toàn hơn.",
    "date": "25 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "xong-nha-co-tac-dung-gi",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/xong-nha-co-tac-dung-gi/",
    "image": "/assets/blog/xong-nha-co-tac-dung-gi-1796960458249-1-bep-xong-nha-va-thao-moc-kho-dat-tren-ban-phong-khach.webp",
    "coverImage": "/assets/blog/xong-nha-co-tac-dung-gi-1796960458249-1-bep-xong-nha-va-thao-moc-kho-dat-tren-ban-phong-khach.webp"
  },
  {
    "id": 41,
    "title": "Xông tinh dầu có hại không? Cách xông an toàn cho cả nhà",
    "excerpt": "Xông tinh dầu có hại không? Dấu hiệu cần dừng, ai cần thận trọng (trẻ nhỏ, bà bầu, thú cưng) và checklist 8 điểm để xông an toàn.",
    "date": "22 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "xong-tinh-dau-co-hai-khong",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/xong-tinh-dau-co-hai-khong/",
    "image": "/assets/blog/xong-tinh-dau-co-hai-khong-1796955308964-1-den-xong-tinh-dau-chua-thap-canh-chai-tinh-dau-tra-trang-tre.webp",
    "coverImage": "/assets/blog/xong-tinh-dau-co-hai-khong-1796955308964-1-den-xong-tinh-dau-chua-thap-canh-chai-tinh-dau-tra-trang-tre.webp"
  },
  {
    "id": 40,
    "title": "Khử mùi nhà bếp sau khi nấu: làm gì trước, xông gì sau",
    "excerpt": "Khử mùi nhà bếp sau khi nấu bằng cách dọn dầu mỡ, đưa hơi ra ngoài và tìm chỗ còn ám mùi. Xem khi nào nên xông thảo mộc và cách đặt bếp an toàn.",
    "date": "20 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "khu-mui-nha-bep",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/khu-mui-nha-bep/",
    "image": "/assets/blog/khu-mui-nha-bep-1797730680135-1-image-1.webp",
    "coverImage": "/assets/blog/khu-mui-nha-bep-1797730680135-1-image-1.webp"
  },
  {
    "id": 39,
    "title": "Lá xông nhà: 10 loại thảo mộc, cách đốt và cách nấu",
    "excerpt": "Lá xông nhà có những loại nào, mùi ra sao và nên đốt hay nấu? Xem bảng 10 nguyên liệu, cách phối và lưu ý an toàn trước khi dùng.",
    "date": "18 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "la-xong-nha",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/la-xong-nha/",
    "image": "/assets/blog/la-xong-nha-1796955297488-1-la-xong-nha-va-thao-moc-kho-gom-sa-khuynh-diep-vo-buoi-que-v.webp",
    "coverImage": "/assets/blog/la-xong-nha-1796955297488-1-la-xong-nha-va-thao-moc-kho-gom-sa-khuynh-diep-vo-buoi-que-v.webp"
  },
  {
    "id": 20,
    "title": "Nến tealight vỏ nhôm hay vỏ mica? | Phương Lâm",
    "excerpt": "Nến tealight vỏ nhôm hay vỏ mica phù hợp để xông tinh dầu, xông thảo mộc hay trang trí tiệc? Xem cách chọn theo từng nhu cầu sử dụng.",
    "date": "17 tháng 7, 2026",
    "readTime": "3 phút đọc",
    "slug": "nen-tealight-vo-nhom-hay-vo-mica",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/nen-tealight-vo-nhom-hay-vo-mica/",
    "image": "https://phuonglam.com/assets/blog/nen-tealight-vo-nhom-hay-vo-mica-1784276908830-1-chatgpt-image-15-26-23-17-thg-7-2026.webp",
    "coverImage": "https://phuonglam.com/assets/blog/nen-tealight-vo-nhom-hay-vo-mica-1784276908830-1-chatgpt-image-15-26-23-17-thg-7-2026.webp"
  },
  {
    "id": 27,
    "title": "Trang trí bàn tiệc bằng nến tealight | Phương Lâm",
    "excerpt": "Trang trí bàn tiệc bằng nến tealight đẹp, đủ sáng và gọn gàng với cách tính số lượng nến cho bàn ăn, bàn gallery, lối đi và lưu ý an toàn.",
    "date": "17 tháng 7, 2026",
    "readTime": "3 phút đọc",
    "slug": "trang-tri-ban-tiec-bang-nen-tealight",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/trang-tri-ban-tiec-bang-nen-tealight/",
    "image": "https://phuonglam.com/assets/blog/trang-tri-ban-tiec-bang-nen-tealight-1784299350220-1-chatgpt-image-21-38-21-17-thg-7-2026.webp",
    "coverImage": "https://phuonglam.com/assets/blog/trang-tri-ban-tiec-bang-nen-tealight-1784299350220-1-chatgpt-image-21-38-21-17-thg-7-2026.webp"
  },
  {
    "id": 19,
    "title": "Nến tealight không mùi dùng cho không gian nào? | Phương Lâm",
    "excerpt": "Nến tealight không mùi dùng cho không gian nào? Xem cách chọn nến khi xông tinh dầu, thảo mộc hoặc cần ánh sáng nền ấm áp, dễ chịu.",
    "date": "16 tháng 7, 2026",
    "readTime": "3 phút đọc",
    "slug": "nen-tealight-khong-mui-dung-cho-khong-gian-nao",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/nen-tealight-khong-mui-dung-cho-khong-gian-nao/",
    "image": "https://phuonglam.com/assets/blog/nen-tealight-khong-mui-dung-cho-khong-gian-nao-1784208721785-1-chatgpt-image-11-00-19-18-thg-5-2026.webp",
    "coverImage": "https://phuonglam.com/assets/blog/nen-tealight-khong-mui-dung-cho-khong-gian-nao-1784208721785-1-chatgpt-image-11-00-19-18-thg-5-2026.webp"
  },
  {
    "id": 38,
    "title": "Nến tealight 2h, 4h, 8h khác nhau thế nào? | Phương Lâm",
    "excerpt": "Nến tealight 2h, 4h, 8h khác nhau thế nào? Cách chọn theo mục đích: xông tinh dầu, bếp xông thảo mộc hay thờ cúng, kèm lưu ý dùng nến an toàn.",
    "date": "15 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "phan-biet-nen-tealight-2h-4h-8h",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/phan-biet-nen-tealight-2h-4h-8h/",
    "image": "https://phuonglam.com/assets/blog/nen-tealight-mua-o-dau-1794217823287-2-so-sanh-nen-tealight-theo-thoi-gian-chay-truoc-khi-mua.webp",
    "coverImage": "https://phuonglam.com/assets/blog/nen-tealight-mua-o-dau-1794217823287-2-so-sanh-nen-tealight-theo-thoi-gian-chay-truoc-khi-mua.webp"
  },
  {
    "id": 12,
    "title": "Đèn xông tinh dầu bằng nến: cách dùng đúng | Phương Lâm",
    "excerpt": "Cách dùng đèn xông tinh dầu bằng nến đúng cách: chọn nến tealight phù hợp, cách dùng tinh dầu từng bước và những lưu ý an toàn khi xông trong phòng.",
    "date": "27 tháng 4, 2026",
    "readTime": "3 phút đọc",
    "slug": "den-xong-tinh-dau-bang-nen-cach-dung-dung",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/den-xong-tinh-dau-bang-nen-cach-dung-dung/",
    "image": "https://phuonglam.com/assets/blog/featured-den-xong-tinh-dau-phuong-lam.webp",
    "coverImage": "https://phuonglam.com/assets/blog/featured-den-xong-tinh-dau-phuong-lam.webp"
  },
  {
    "id": 37,
    "title": "Bếp xông thảo mộc bằng điện hay đốt nến: chọn loại nào?",
    "excerpt": "Bếp xông thảo mộc bằng điện hay đốt nến hợp với nhà bạn? So sánh nhiệt, mùi, chi phí và cách dùng an toàn trước khi chọn mua.",
    "date": "15 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "bep-xong-dien-hay-dot-nen",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/bep-xong-dien-hay-dot-nen/",
    "image": "/assets/blog/bep-xong-dien-hay-dot-nen-1796955284653-1-bep-xong-thao-moc-dat-nung-va-vi-nen-chua-dot-dat-tren-ban-p.webp",
    "coverImage": "/assets/blog/bep-xong-dien-hay-dot-nen-1796955284653-1-bep-xong-thao-moc-dat-nung-va-vi-nen-chua-dot-dat-tren-ban-p.webp"
  },
  {
    "id": 14,
    "title": "Nến tealight không khói: chọn 2h, 4h hay 8h? | Phương Lâm",
    "excerpt": "Nến tealight không khói nên chọn loại 2h, 4h hay 8h? Phân biệt thời gian cháy, vỏ nhôm và vỏ nhựa, cách nhận biết nến tốt để xông tinh dầu.",
    "date": "28 tháng 4, 2026",
    "readTime": "3 phút đọc",
    "slug": "nen-tealight-khong-khoi-xong-tinh-dau-202604280600",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/nen-tealight-khong-khoi-xong-tinh-dau-202604280600/",
    "image": "https://phuonglam.com/assets/blog/cach-chon-nen-tealight-4-gio-khong-khoi-1791540190592-1-nen-tealight-4-gio-khong-khoi-chua-chay-dat-canh-bep-xong-th.webp",
    "coverImage": "https://phuonglam.com/assets/blog/cach-chon-nen-tealight-4-gio-khong-khoi-1791540190592-1-nen-tealight-4-gio-khong-khoi-chua-chay-dat-canh-bep-xong-th.webp"
  },
  {
    "id": 13,
    "title": "Bồ kết xông nhà: tác dụng và cách dùng đúng | Phương Lâm",
    "excerpt": "Bồ kết xông nhà dùng thế nào cho đúng? Cách xông bằng bếp xông và nến tealight, lượng bồ kết theo diện tích phòng và lưu ý an toàn cho cả nhà.",
    "date": "28 tháng 4, 2026",
    "readTime": "3 phút đọc",
    "slug": "bo-ket-xong-nha-phuong-lam-202604280416",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/bo-ket-xong-nha-phuong-lam-202604280416/",
    "image": "https://phuonglam.com/assets/blog/xong-nha-cuoi-nam-1794218373533-2-thao-moc-dung-de-xong-nha-cuoi-nam-gom-vo-buoi-bo-ket-sa-va.webp",
    "coverImage": "https://phuonglam.com/assets/blog/xong-nha-cuoi-nam-1794218373533-2-thao-moc-dung-de-xong-nha-cuoi-nam-gom-vo-buoi-bo-ket-sa-va.webp"
  },
  {
    "id": 18,
    "title": "Cách xông nhà bằng thảo mộc đơn giản | Phương Lâm",
    "excerpt": "Cách xông nhà bằng thảo mộc đơn giản, an toàn với bếp xông và nến tealight. Xem cách chuẩn bị, thao tác và lưu ý cho không gian dễ chịu.",
    "date": "15 tháng 7, 2026",
    "readTime": "3 phút đọc",
    "slug": "cach-xong-nha-bang-thao-moc",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/cach-xong-nha-bang-thao-moc/",
    "image": "https://phuonglam.com/assets/blog/cach-xong-nha-bang-thao-moc-1784102021237-1-bep-xong-thao-moc-website.webp",
    "coverImage": "https://phuonglam.com/assets/blog/cach-xong-nha-bang-thao-moc-1784102021237-1-bep-xong-thao-moc-website.webp"
  },
  {
    "id": 21,
    "title": "Cách dùng nến tealight an toàn: 8 lưu ý | Phương Lâm",
    "excerpt": "Cách dùng nến tealight an toàn với 8 lưu ý thực hành: đặt nến, thông gió, cách tắt và dùng nến trong đèn xông đúng cách tại nhà.",
    "date": "17 tháng 7, 2026",
    "readTime": "3 phút đọc",
    "slug": "cach-dung-nen-tealight-an-toan",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/cach-dung-nen-tealight-an-toan/",
    "image": "https://phuonglam.com/assets/blog/cach-dung-nen-tealight-an-toan-1784287708404-1-chatgpt-image-18-21-45-17-thg-7-2026.webp",
    "coverImage": "https://phuonglam.com/assets/blog/cach-dung-nen-tealight-an-toan-1784287708404-1-chatgpt-image-18-21-45-17-thg-7-2026.webp"
  },
  {
    "id": 32,
    "title": "Xông nhà tẩy uế: khi nào, xông bằng gì, cách làm tại nhà",
    "excerpt": "Xông nhà tẩy uế khi nào, dùng thảo mộc gì và làm ra sao tại nhà? Đọc hướng dẫn thực tế, an toàn và chọn bộ xông phù hợp.",
    "date": "13 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "xong-nha-tay-ue",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/xong-nha-tay-ue/",
    "image": "https://phuonglam.com/assets/blog/xong-nha-tay-ue-1794454072141-1-bep-dat-nung-xong-nha-tay-ue-voi-thao-moc-kho-trong-khong-gi.webp",
    "coverImage": "https://phuonglam.com/assets/blog/xong-nha-tay-ue-1794454072141-1-bep-dat-nung-xong-nha-tay-ue-voi-thao-moc-kho-trong-khong-gi.webp"
  },
  {
    "id": 30,
    "title": "Xông nhà đầu năm mới: hiểu tục Tết và tự xông thảo mộc",
    "excerpt": "Xông nhà đầu năm đúng cách: phân biệt tục xông đất và xông thảo mộc, chọn ngày, phối mùi Tết và dùng bếp niêu an toàn. Đọc ngay.",
    "date": "11 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "xong-nha-dau-nam",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/xong-nha-dau-nam/",
    "image": "https://phuonglam.com/assets/blog/xong-nha-dau-nam-1794280516592-1-cach-tu-xong-nha-dau-nam-bang-thao-moc-tren-bep-nieu.webp",
    "coverImage": "https://phuonglam.com/assets/blog/xong-nha-dau-nam-1794280516592-1-cach-tu-xong-nha-dau-nam-bang-thao-moc-tren-bep-nieu.webp"
  },
  {
    "id": 29,
    "title": "Xông nhà cuối năm: làm ngày nào, dùng gì? | Phương Lâm",
    "excerpt": "Xông nhà cuối năm nên làm ngày nào, dùng gì và thực hiện ra sao? Xem checklist, 2 cách xông cùng lưu ý an toàn để chuẩn bị nhà cửa đón Tết.",
    "date": "9 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "xong-nha-cuoi-nam",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/xong-nha-cuoi-nam/",
    "image": "https://phuonglam.com/assets/blog/xong-nha-cuoi-nam-1794218373883-1-xong-nha-cuoi-nam-voi-bep-nieu-dat-nung-nen-tealight-va-thao.webp",
    "coverImage": "https://phuonglam.com/assets/blog/xong-nha-cuoi-nam-1794218373883-1-xong-nha-cuoi-nam-voi-bep-nieu-dat-nung-nen-tealight-va-thao.webp"
  },
  {
    "id": 11,
    "title": "Bếp xông thảo mộc đất nung: cách dùng an toàn | Phương Lâm",
    "excerpt": "Bếp xông thảo mộc đất nung dùng thế nào? Cách chọn nến tealight, chọn thảo mộc hợp mùi và những lưu ý an toàn khi xông trong nhà.",
    "date": "26 tháng 4, 2026",
    "readTime": "3 phút đọc",
    "slug": "huong-dan-dung-bep-xong-thao-moc",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/huong-dan-dung-bep-xong-thao-moc/",
    "image": "https://phuonglam.com/assets/blog/cach-xong-nha-bang-thao-moc-1784102021237-1-bep-xong-thao-moc-website.webp",
    "coverImage": "https://phuonglam.com/assets/blog/cach-xong-nha-bang-thao-moc-1784102021237-1-bep-xong-thao-moc-website.webp"
  },
  {
    "id": 36,
    "title": "Gỗ xá xị đỏ là gỗ gì? Mùi hương và cách dùng an toàn",
    "excerpt": "Gỗ xá xị có mùi thế nào, thơm bao lâu và dùng sao cho an toàn? Tìm hiểu cách chọn thanh gỗ hoặc dăm bào phù hợp với không gian của bạn.",
    "date": "11 tháng 12, 2026",
    "readTime": "3 phút đọc",
    "slug": "go-xa-xi-la-go-gi",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/go-xa-xi-la-go-gi/",
    "image": "/assets/blog/go-xa-xi-la-go-gi-1796877005256-1-thanh-go-xa-xi-va-dam-bao-chua-dot-dat-tren-ban-phong-khach.webp",
    "coverImage": "/assets/blog/go-xa-xi-la-go-gi-1796877005256-1-thanh-go-xa-xi-va-dam-bao-chua-dot-dat-tren-ban-phong-khach.webp"
  },
  {
    "id": 35,
    "title": "Gỗ ngọc am là gỗ gì? Mùi hương, cách dùng và giữ thơm",
    "excerpt": "Gỗ ngọc am có mùi thế nào, thơm được bao lâu và dùng ra sao? Xem cách xông, giữ hương, so sánh với bách xanh và xá xị để chọn loại phù hợp.",
    "date": "26 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "go-ngoc-am-la-go-gi",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/go-ngoc-am-la-go-gi/",
    "image": "/assets/blog/go-ngoc-am-la-go-gi-1795493797282-1-go-ngoc-am-chua-dot-dat-trong-phong-khach-canh-dia-gom.webp",
    "coverImage": "/assets/blog/go-ngoc-am-la-go-gi-1795493797282-1-go-ngoc-am-chua-dot-dat-trong-phong-khach-canh-dia-gom.webp"
  },
  {
    "id": 34,
    "title": "Gỗ thơm xông nhà là gì? Các loại gỗ và cách chọn",
    "excerpt": "Gỗ thơm xông nhà có những loại nào, chọn dăm hay thanh gỗ? Xem bảng so sánh mùi hương và cách dùng phù hợp cho phòng ngủ, phòng thờ, ô tô.",
    "date": "25 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "go-thom-xong-nha",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/go-thom-xong-nha/",
    "image": "/assets/blog/go-thom-xong-nha-1795440569531-1-go-thom-xong-nha-gom-ngoc-am-xa-xi-do-va-thanh-palo-santo-ch.webp",
    "coverImage": "/assets/blog/go-thom-xong-nha-1795440569531-1-go-thom-xong-nha-gom-ngoc-am-xa-xi-do-va-thanh-palo-santo-ch.webp"
  },
  {
    "id": 33,
    "title": "Nến trên bàn thờ bốc cháy: Vì sao và xử lý thế nào?",
    "excerpt": "Nến trên bàn thờ bốc cháy có thể do bấc dài hoặc gió lùa. Xem cách xử lý, đặt nến thờ an toàn và kiểm tra bàn thờ trước khi ngủ.",
    "date": "24 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "nen-ban-tho-boc-chay",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/nen-ban-tho-boc-chay/",
    "image": "/assets/blog/nen-ban-tho-boc-chay-1795439205841-1-nen-tho-dang-chay-tren-ban-tho-gon-gang-xa-do-trang-tri.webp",
    "coverImage": "/assets/blog/nen-ban-tho-boc-chay-1795439205841-1-nen-tho-dang-chay-tren-ban-tho-gon-gang-xa-do-trang-tri.webp"
  },
  {
    "id": 31,
    "title": "Cách xông nhà mới trước khi về ở: chuẩn bị và thực hiện",
    "excerpt": "Cách xông nhà mới trước khi về ở với checklist đồ cần mua, thứ tự từng phòng và lưu ý riêng cho chung cư, nhà thuê. Xem hướng dẫn ngay.",
    "date": "12 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "cach-xong-nha-moi",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/cach-xong-nha-moi/",
    "image": "/assets/blog/cach-xong-nha-moi-1794369032175-1-cach-xong-nha-moi-bang-bep-nieu-dat-nung-va-thao-moc-kho.webp",
    "coverImage": "/assets/blog/cach-xong-nha-moi-1794369032175-1-cach-xong-nha-moi-bang-bep-nieu-dat-nung-va-thao-moc-kho.webp"
  },
  {
    "id": 28,
    "title": "Nến tealight mua ở đâu? Giá và cách chọn | Phương Lâm",
    "excerpt": "Nến tealight mua ở đâu để đúng nhu cầu? Tham khảo giá, cách chọn thời gian cháy, số lượng và đặt nến phù hợp tại Phương Lâm.",
    "date": "9 tháng 11, 2026",
    "readTime": "3 phút đọc",
    "slug": "nen-tealight-mua-o-dau",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/nen-tealight-mua-o-dau/",
    "image": "/assets/blog/nen-tealight-mua-o-dau-1794217823542-1-nen-tealight-mua-o-dau-de-dung-cung-bep-xong-dat-nung.webp",
    "coverImage": "/assets/blog/nen-tealight-mua-o-dau-1794217823542-1-nen-tealight-mua-o-dau-de-dung-cung-bep-xong-dat-nung.webp"
  },
  {
    "id": 23,
    "title": "Cho bao nhiêu thảo mộc vào bếp niêu? | Phương Lâm",
    "excerpt": "Cho bao nhiêu thảo mộc vào bếp niêu để mùi dễ chịu? Xem cách định lượng theo bếp, diện tích phòng và xử lý khi mùi xông quá nồng, cháy khét.",
    "date": "10 tháng 8, 2026",
    "readTime": "3 phút đọc",
    "slug": "cho-bao-nhieu-thao-moc-vao-bep-nieu",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/cho-bao-nhieu-thao-moc-vao-bep-nieu/",
    "image": "https://phuonglam.com/assets/blog/cho-bao-nhieu-thao-moc-vao-bep-nieu-1786331158307-1-chatgpt-image-10-02-57-10-thg-8-2026.webp",
    "coverImage": "https://phuonglam.com/assets/blog/cho-bao-nhieu-thao-moc-vao-bep-nieu-1786331158307-1-chatgpt-image-10-02-57-10-thg-8-2026.webp"
  },
  {
    "id": 17,
    "title": "Bộ Xông Thảo Mộc Bao Gồm Những Gì? | Phương Lâm",
    "excerpt": "Bộ xông thảo mộc bao gồm những gì? Tìm hiểu từng món trong combo xông nhà, cách chọn và dùng an toàn cùng Nến Phương Lâm.",
    "date": "27 tháng 5, 2026",
    "readTime": "3 phút đọc",
    "slug": "bo-xong-thao-moc-bao-gom-nhung-gi",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/bo-xong-thao-moc-bao-gom-nhung-gi/",
    "image": "https://phuonglam.com/assets/blog/bo-xong-thao-moc-bao-gom-nhung-gi-1779856667249-1-sdad.webp",
    "coverImage": "https://phuonglam.com/assets/blog/bo-xong-thao-moc-bao-gom-nhung-gi-1779856667249-1-sdad.webp"
  },
  {
    "id": 24,
    "title": "Bộ xông nhà cho người mới cần những gì? | Phương Lâm",
    "excerpt": "Bộ xông nhà cho người mới cần những gì? Xem checklist bếp niêu, nến tealight, thảo mộc và phụ kiện để chuẩn bị xông nhà lần đầu gọn gàng.",
    "date": "10 tháng 8, 2026",
    "readTime": "3 phút đọc",
    "slug": "bo-xong-nha-cho-nguoi-moi-dung-bep-nieu",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/bo-xong-nha-cho-nguoi-moi-dung-bep-nieu/",
    "image": "https://phuonglam.com/assets/blog/bo-xong-nha-cho-nguoi-moi-dung-bep-nieu-1786333259796-1-chatgpt-image-10-36-01-10-thg-8-2026.webp",
    "coverImage": "https://phuonglam.com/assets/blog/bo-xong-nha-cho-nguoi-moi-dung-bep-nieu-1786333259796-1-chatgpt-image-10-36-01-10-thg-8-2026.webp"
  },
  {
    "id": 26,
    "title": "Cách dùng bếp xông thảo mộc trong phòng nhỏ | Phương Lâm",
    "excerpt": "Cách dùng bếp xông thảo mộc trong phòng nhỏ: chọn chỗ thoáng, bắt đầu với lượng ít và theo dõi mùi hương. Đọc hướng dẫn để dùng phù hợp.",
    "date": "10 tháng 10, 2026",
    "readTime": "3 phút đọc",
    "slug": "dung-bep-xong-phong-nho",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/dung-bep-xong-phong-nho/",
    "image": "/assets/blog/dung-bep-xong-phong-nho-1791620417739-1-bep-xong-thao-moc-dat-nung-va-nen-chua-chay-trong-phong-nho.webp",
    "coverImage": "/assets/blog/dung-bep-xong-phong-nho-1791620417739-1-bep-xong-thao-moc-dat-nung-va-nen-chua-chay-trong-phong-nho.webp"
  },
  {
    "id": 25,
    "title": "Cách chọn nến tealight 4 giờ không khói | Phương Lâm",
    "excerpt": "Nến tealight 4 giờ không khói giúp bạn xông thảo mộc thuận tiện hơn. Tìm hiểu cách chọn theo bếp, kiểm tra thời lượng và dùng đúng cách cho người mới.",
    "date": "9 tháng 10, 2026",
    "readTime": "3 phút đọc",
    "slug": "cach-chon-nen-tealight-4-gio-khong-khoi",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/cach-chon-nen-tealight-4-gio-khong-khoi/",
    "image": "/assets/blog/cach-chon-nen-tealight-4-gio-khong-khoi-1791540190592-1-nen-tealight-4-gio-khong-khoi-chua-chay-dat-canh-bep-xong-th.webp",
    "coverImage": "/assets/blog/cach-chon-nen-tealight-4-gio-khong-khoi-1791540190592-1-nen-tealight-4-gio-khong-khoi-chua-chay-dat-canh-bep-xong-th.webp"
  },
  {
    "id": 22,
    "title": "Cách bảo quản nến tealight tránh bụi và móp | Phương Lâm",
    "excerpt": "Cách bảo quản nến tealight sạch, tránh bụi, mềm và móp vỏ. Xem hướng dẫn cất nến không mùi trong thời tiết nóng từ Phương Lâm.",
    "date": "27 tháng 7, 2026",
    "readTime": "3 phút đọc",
    "slug": "cach-bao-quan-nen-tealight",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/cach-bao-quan-nen-tealight/",
    "image": "/assets/blog/cach-bao-quan-nen-tealight-1785121248772-1-chatgpt-image-09-57-34-27-thg-7-2026.webp",
    "coverImage": "/assets/blog/cach-bao-quan-nen-tealight-1785121248772-1-chatgpt-image-09-57-34-27-thg-7-2026.webp"
  },
  {
    "id": 16,
    "title": "Vỏ bưởi khô xông nhà: tác dụng và cách làm | Phương Lâm",
    "excerpt": "Vỏ bưởi khô xông nhà làm thế nào? Cách tự phơi vỏ bưởi, xông khô bằng bếp xông đất nung, xông ướt bằng nồi nước và mẹo kết hợp thảo mộc khác.",
    "date": "3 tháng 5, 2026",
    "readTime": "3 phút đọc",
    "slug": "vo-buoi-kho-xong-nha-phuong-lam-202605031028",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/vo-buoi-kho-xong-nha-phuong-lam-202605031028/",
    "image": "https://phuonglam.com/assets/blog/xong-nha-cuoi-nam-1794218373533-2-thao-moc-dung-de-xong-nha-cuoi-nam-gom-vo-buoi-bo-ket-sa-va.webp",
    "coverImage": "https://phuonglam.com/assets/blog/xong-nha-cuoi-nam-1794218373533-2-thao-moc-dung-de-xong-nha-cuoi-nam-gom-vo-buoi-bo-ket-sa-va.webp"
  },
  {
    "id": 15,
    "title": "Quẹt gas thắp nến: vì sao tốt hơn bật lửa? | Phương Lâm",
    "excerpt": "Vì sao nên thắp nến bằng quẹt gas cán dài thay bật lửa? So sánh quẹt gas, bật lửa điện và diêm, cách nạp gas và bảo quản để mồi nến an toàn.",
    "date": "29 tháng 4, 2026",
    "readTime": "3 phút đọc",
    "slug": "phu-kien-thap-nen-quet-gas-202604291546",
    "tag": "Hướng dẫn",
    "url": "/blog/huong-dan-xong/phu-kien-thap-nen-quet-gas-202604291546/",
    "image": "/assets/blog/phu-kien-thap-nen-quet-gas-202604291546-1777479141258-b1cszjhhnbl-chatgpt-image-23-11-47-29-thg-4-2026.webp"
  },
  {
    "id": 10,
    "title": "Nến tealight 2h, 4h, 8h khác nhau thế nào? | Phương Lâm",
    "excerpt": "Nến tealight 2h, 4h, 8h khác nhau thế nào? Cách chọn theo mục đích: xông tinh dầu, bếp xông thảo mộc hay thờ cúng, kèm lưu ý dùng nến an toàn.",
    "date": "25 tháng 4, 2025",
    "readTime": "6 phút đọc",
    "slug": "phan-biet-nen-tealight-nen-2h-4h-8h",
    "tag": "Kiến thức",
    "url": "/blog/kien-thuc/phan-biet-nen-tealight-2h-4h-8h/",
    "image": "https://phuonglam.com/assets/blog/nen-tealight-mua-o-dau-1794217823287-2-so-sanh-nen-tealight-theo-thoi-gian-chay-truoc-khi-mua.webp",
    "coverImage": "https://phuonglam.com/assets/blog/nen-tealight-mua-o-dau-1794217823287-2-so-sanh-nen-tealight-theo-thoi-gian-chay-truoc-khi-mua.webp"
  }
];

Object.assign(window, { CATEGORIES, PRODUCTS, BLOG_POSTS });
