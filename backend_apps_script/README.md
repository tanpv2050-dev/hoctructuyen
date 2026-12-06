# Backend V2.1 Multi-Grade

1. Tạo Google Sheets mới.
2. Mở Extensions → Apps Script, thay nội dung Code.gs bằng tệp trong thư mục này.
3. Lưu dự án; chọn hàm `setup` và Run, cấp quyền. Hàm tự tạo các sheet và hai bản ghi catalog ban đầu.
4. Vào Project Settings → Script Properties, đặt `TEACHER_PIN` thành chuỗi riêng, không dùng PIN mặc định.
5. Deploy → New deployment → Web app. Execute as: Me. Access: chọn phạm vi phù hợp chính sách tài khoản/nhà trường. Sao chép URL kết thúc bằng `/exec`.
6. Dán URL vào `website/config.js` tại `API_URL`.
7. Kiểm tra `/exec` trả về health; mở `/exec?action=catalog` để xem danh mục.

## Các sheet được tạo
COURSES, LESSONS, MATERIALS, STUDENTS, ENROLLMENTS, TASKS, SUBMISSIONS, GRADES, EVENTS.

## Mã định danh khởi tạo
- `TIN11` / `TIN11_B12` — Tin học 11, Bài 12.
- `TIN12` / `TIN12_B11` — Tin học 12, Bài 11.

## Giới hạn bảo mật cần biết
Đây là bộ khởi tạo/pilot. PIN trong frontend và query string không phải xác thực an toàn; `fetch(..., no-cors)` không đọc được phản hồi HTTP, vì vậy phải xác nhận ghi dữ liệu trực tiếp trong Sheets. Không nhập dữ liệu cá nhân nhạy cảm, không triển khai công khai cho quy mô lớn trước khi bổ sung xác thực Google Identity/OAuth, phân quyền theo vai trò, chống spam, kiểm tra đầu vào phía máy chủ và chính sách bảo vệ dữ liệu học sinh.
