# LỘ TRÌNH TRIỂN KHAI V2.1 MULTI-GRADE

## A. Kiến trúc đã chốt
- Một website; không gian Tin học 11 và Tin học 12 tách riêng.
- Cổng giáo viên dùng chung.
- Backend Apps Script và Google Sheets dùng chung.
- Mọi bản ghi học tập gắn `grade`, `courseId`, `lessonId`.

## B. Bài học khởi tạo
| Mã | Khối | Bài | Tên |
|---|---:|---:|---|
| TIN11_B12 | 11 | 12 | Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu |
| TIN12_B11 | 12 | 11 | Chèn tệp tin đa phương tiện và khung nội tuyến |

## C. Học liệu Bài 12 lớp 11
Trong thư mục `hoc_lieu/tin11_bai12/` có slide bài giảng 12 trang, phiếu học tập Word và hướng dẫn giáo viên kèm gợi ý đáp án.

## D. Kiểm thử local trước khi xuất bản
1. Giải nén ZIP.
2. Mở `website/index.html` bằng Chrome.
3. Chọn Tin học 11 → Bài 12; thử câu hỏi phân loại và bài quiz.
4. Quay lại trang chủ; chọn Tin học 12 → Bài 11; thử Media Lab và quiz cũ.
5. Mở Cổng giáo viên; đổi khối lớp và xác nhận mã môn/mã bài tự đổi.
6. Khi backend chưa triển khai, thông báo API chưa cấu hình là bình thường.

## E. Triển khai backend
Thực hiện theo `backend_apps_script/README.md`. Sau khi chạy `setup()`, kiểm tra có đủ 9 sheet: COURSES, LESSONS, MATERIALS, STUDENTS, ENROLLMENTS, TASKS, SUBMISSIONS, GRADES, EVENTS. Kiểm tra LESSONS có đúng hai mã `TIN11_B12` và `TIN12_B11`.

## F. Triển khai GitHub Pages
1. Tạo repository GitHub, ví dụ `digital-learning-ecosystem`.
2. Upload toàn bộ nội dung thư mục `website/` vào root repository (không upload thư mục cha `website` nếu muốn URL gốc mở thẳng).
3. Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save.
4. Mở URL GitHub Pages, thử hai khối lớp và portal.

## G. Quy tắc bổ sung bài học mới
- Lớp 11: `TIN11_Bxx`; thư mục `website/lessons/tin11/baixx/`.
- Lớp 12: `TIN12_Bxx`; thư mục `website/lessons/tin12/baixx/`.
- Không tái sử dụng lessonId.
- Cập nhật liên kết bài học trên `website/index.html`.
- Tạo bản ghi tương ứng trong sheet LESSONS; học liệu trong MATERIALS.
- Không tạo website hoặc backend riêng cho từng bài.

## H. Phạm vi và giới hạn bản hiện tại
- Bài 11 lớp 12 giữ nguyên sản phẩm học liệu V2.0.
- Bài 12 lớp 11 có trang học liệu, tình huống, câu hỏi tương tác, quiz 3 câu và phiếu thoát lớp lưu trên thiết bị.
- Cổng dùng chung có gửi bài, tạo nhiệm vụ và tải bài nộp.
- Chấm điểm backend hiện ở mức điểm tổng 0–10, chưa có bộ rubric cấu hình theo từng bài.
- Do `no-cors`, trình duyệt không thể xác nhận nội dung phản hồi POST; phải kiểm tra Google Sheets.
- PIN quản trị hiện tại là pilot; cần OAuth/Google Identity và phân quyền trước khi dùng dữ liệu học sinh thật.
