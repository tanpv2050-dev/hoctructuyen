# DIGITAL LEARNING ECOSYSTEM V2.1 – MULTI-GRADE

Một website chung, hai không gian học liệu độc lập (Tin học 11 và Tin học 12), một cổng giáo viên, backend Google Apps Script và Google Sheets dùng chung.

## Cấu trúc
- `website/index.html`: trang chủ chọn khối lớp.
- `website/lessons/tin11/bai12/`: Bài 12 – Hệ quản trị CSDL và hệ CSDL.
- `website/lessons/tin12/bai11/`: giữ nguyên trải nghiệm Media Lab Bài 11 từ V2.0.
- `website/portal.html`: cổng học sinh/giáo viên dùng chung.
- `backend_apps_script/Code.gs`: backend đa khối lớp.
- `hoc_lieu/tin11_bai12/`: bài giảng PowerPoint, phiếu học tập Word và hướng dẫn giáo viên cho Bài 12 lớp 11.
- `tai_lieu_giao_vien/`: hướng dẫn triển khai và quy chuẩn bổ sung bài học.

## Triển khai nhanh
1. Đọc `tai_lieu_giao_vien/LO_TRINH_TRIEN_KHAI_V2_1.md`.
2. Tạo Google Sheets, mở Apps Script và cài `backend_apps_script/Code.gs`.
3. Chạy `setup()` một lần; kiểm tra 9 sheet và hai bài học mẫu.
4. Deploy Web App, dán URL `/exec` vào `website/config.js`.
5. Mở `website/index.html` để kiểm thử local.
6. Đưa toàn bộ thư mục `website/` lên GitHub Pages.

**Lưu ý:** gói này là bản triển khai pilot. Cổng quản trị dùng PIN mẫu chưa đạt chuẩn bảo mật sản xuất. Xem hướng dẫn bảo mật trong backend README trước khi dùng với dữ liệu học sinh thật.
