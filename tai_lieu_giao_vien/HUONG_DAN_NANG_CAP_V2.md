# BÀI 11 – HỆ SINH THÁI V2.0

## Những điểm mới
- Cổng học sinh: mã lớp, mã học sinh/bí danh, liên kết sản phẩm, tự đánh giá và gửi bài.
- Cổng giáo viên: tạo nhiệm vụ, tải danh sách bài nộp.
- Google Sheets làm kho dữ liệu: STUDENTS, TASKS, SUBMISSIONS, GRADES, EVENTS.
- Backend Apps Script có các thao tác nhận bài, tạo nhiệm vụ, ghi rubric 10 điểm.
- Giữ nguyên storyboard 30 slide, phiếu học tập, nội dung bài học và Media Lab V1.0.

## Thang rubric
| Tiêu chí | Điểm tối đa |
|---|---:|
| Kỹ thuật HTML media | 3 |
| Iframe và liên kết nội tuyến | 2 |
| Thiết kế và trải nghiệm | 2 |
| Bản quyền và an toàn | 2 |
| Tự đánh giá và sử dụng AI | 1 |
| **Tổng** | **10** |

## Cấu trúc dữ liệu
- STUDENTS: danh sách mã học sinh/bí danh và lớp.
- TASKS: nhiệm vụ, mô tả, hạn nộp, trạng thái.
- SUBMISSIONS: bài nộp, URL, ghi chú, thời gian.
- GRADES: điểm từng tiêu chí, tổng điểm, phản hồi.
- EVENTS: nhật ký thao tác cơ bản.

## Triển khai
Xem `backend_apps_script/README.md`. Cần có Google Sheet do giáo viên sở hữu, triển khai Apps Script Web App, cấu hình URL trong `website/config.js`, sau đó xuất bản lại GitHub Pages.

## Trạng thái tính năng
- Website học tập và trình thực hành: hoạt động độc lập.
- Cổng V2.0: giao diện đã tích hợp; đồng bộ dữ liệu chỉ hoạt động sau khi cấu hình Apps Script.
- Dashboard giáo viên cũ: giữ lại như bản demo cục bộ; dùng cổng `portal.html` cho kết nối V2.0.
- QR: tạo sau khi có URL GitHub Pages thực tế.
