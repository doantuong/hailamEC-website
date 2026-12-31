# Hải Lam E&C • HL-DEMO-WTP-001 • R01

## Sử dụng

Tải 4 tệp mỗi ngôn ngữ tại /vi/engineering-samples/ và /en/engineering-samples/ ngay dưới danh mục hồ sơ. PDF là bản tóm tắt theo hồ sơ, không sao chép toàn bộ sơ đồ trên web. Excel gồm 9 bảng, ES-05 có công thức tuyến tính. ZIP chứa 9 CSV UTF-8 BOM. ES-08 ghi nhận 5 sai lệch ban đầu. ES-09 giải thích cách xử lý trong dữ liệu mẫu R01. Không phải phê duyệt kỹ thuật, hồ sơ dự án thật hoặc tài liệu thi công.

## Bản dựng

Chạy npm ci rồi npm run build tại thư mục gốc. Chạy npm run preview để xem dist. Các tệp tải là bản tĩnh trong public/engineering-samples và không phụ thuộc JavaScript. Giữ noindex,follow, ngoài sitemap. Nếu deploy, tài liệu sẽ truy cập công khai bằng URL. Chưa deploy.

Khi cần tái tạo bản R01 trên Linux, dùng Python 3 với ReportLab, XlsxWriter, DejaVu Sans và node_modules đã cài. Chạy python3 scripts/export-samples-r01.py từ thư mục gốc trước build. Script tùy chọn ghi đè 8 tệp R01. Không tự động cập nhật khi đổi dữ liệu. Kiểm tra lại phần diễn giải, mã thiết bị, dải đo và revision trước khi phát hành phiên bản khác.

## Kiểm tra cục bộ

60/60 tệp test đạt sau khi tạo preview dự án. Hai lần sinh trang giống nhau. Vite build với GA4 tắt có 88 HTML, 85 URL sitemap, 18 HTML preview dự án riêng. TypeScript còn 5 TS2307 ở mã Next.js có sẵn. Chromium 158 trên bản dựng cục bộ kiểm tra hai ngôn ngữ, 7 đường dẫn vào Portfolio, 16 lượt tải với JS bật và tắt khớp từng byte. Không gửi email hay thử trên website đang hoạt động.
