# Hôm Nay Ăn Gì — Bản nâng cấp & Trang Ăn Sáng TP.HCM

## Cấu trúc thư mục
- `index.html` — Trang chủ (đã bỏ nút Đã lưu/Đã ăn, bỏ nút Tất cả và 6 dropdown lọc thừa; cơ cấu mới **mặn · cá · rau · canh**; tách riêng menu **Món chay**; thêm nút **Ăn sáng** mở trang riêng).
- `an-sang.html` — Trang **Ăn Sáng TP.HCM** độc lập, có URL riêng, tải lại/chia sẻ trực tiếp và nút **← Trang chủ**.
- `data/breakfast-hcmc.json` — Tập dữ liệu chuẩn hóa gồm **66 quán xác minh đang hoạt động** (ngày kiểm tra: `2026-12-19`) và **25 ứng viên bị loại**.

## Thống kê dữ liệu quán ăn sáng (Xác minh ngày 2026-12-19)
- **Tổng số quán xác minh đang hoạt động:** 66 quán
- **Phân bố theo quận:** {"Quận 1": 12, "Quận 4": 10, "Quận 5": 12, "Quận 7": 12, "Quận 8": 10, "Quận 10": 10}
- **Phân bố theo nhóm món:** {"Phở/Bún/Hủ tiếu": 11, "Bánh mì/Xôi/Bánh bao": 9, "Cơm tấm": 6, "Bánh cuốn/Bánh ướt": 8, "Bún bò/Bún riêu": 7, "Mì/Nui/Cháo": 6, "Bánh canh/Bánh hỏi": 6, "Đặc sản": 4, "Chay": 5, "Cà phê ăn sáng": 4}
- **Nguồn xác minh chính:** Google Maps (`maps_local:query_places`), đối chiếu menu/giá công khai trên `banhcuonnamviet.com`, `zalopay.vn`, `hochiminh-vi.mypl.net`.

## Cách sử dụng
Giải nén `hom-nay-an-gi.zip` và mở `index.html` bằng trình duyệt (hoặc deploy cả thư mục lên GitHub Pages / Vercel / Netlify để dùng URL riêng `/an-sang.html`).
