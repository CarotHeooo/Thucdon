# Hôm Nay Ăn Gì & Ăn Sáng TP.HCM

Ứng dụng web tĩnh (HTML/CSS/JS thuần, có PWA & `sw.js` hỗ trợ offline), không cần server hay bước build.

## Cấu trúc thư mục
- `index.html` — Trang chủ **Hôm Nay Ăn Gì**: cơ cấu mâm cơm **Món mặn (gồm cá/hải sản) · Món nhẹ · Món rau · Món canh**, tách riêng tab **Món chay**, tránh lặp món trong 7 ngày (`localStorage`) và **tránh trùng họ nguyên liệu** (`nấm`, `đậu hũ`, `trứng`, `cá`, `tôm`, `mực`...).
- `an-sang.html` — Trang **Ăn Sáng TP.HCM** độc lập: gợi ý ngẫu nhiên **Hôm nay ăn sáng gì?**, tìm kiếm không dấu + mở rộng viết tắt quận, lọc theo quận/huyện/loại món/giá/sao/đang mở cửa/yêu thích, và sắp xếp **Gần nhất (GPS)** dựa trên tọa độ `lat`/`lng` thật.
- `data/breakfast-hcmc.json` — Tập dữ liệu chuẩn hóa gồm **120 quán xác minh đang hoạt động** tại **22 quận, huyện và TP. Thủ Đức** (cập nhật: `2026-12-31`), có tọa độ `lat`/`lng`, `hours_spec` chuẩn (`0`–`6`) và **39 ứng viên bị loại**.
- `sw.js` & `site.webmanifest` — Cache tĩnh offline (network-first cho HTML/JSON, cache-first cho ảnh/icon).

## Thống kê dữ liệu quán ăn sáng (Xác minh ngày 2026-12-31)
- **Tổng số quán xác minh:** 120 quán (100% có `rating >= 4.0`, review thực tế và `map_url`).
- **Độ phủ:** Đủ 22 khu vực (Quận 1, 3, 4, 5, 6, 7, 8, 10, 11, 12, Bình Tân, Bình Thạnh, Gò Vấp, Phú Nhuận, Tân Bình, Tân Phú, TP. Thủ Đức, Bình Chánh, Cần Giờ, Củ Chi, Hóc Môn, Nhà Bè).
- **Nhóm món (10 nhóm):** Phở/Bún/Hủ tiếu, Bánh mì/Xôi/Bánh bao, Cơm tấm, Bánh cuốn/Bánh ướt, Bún bò/Bún riêu, Mì/Nui/Cháo, Bánh canh/Bánh hỏi, Đặc sản, Chay, Cà phê ăn sáng.

## Cách sử dụng
Giải nén và mở `index.html` bằng trình duyệt, hoặc deploy toàn bộ thư mục lên GitHub Pages / Cloudflare Pages / Vercel / Netlify để dùng đầy đủ URL riêng (`/an-sang.html`), GPS và chế độ offline PWA.
