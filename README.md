# Không gian Ôn thi Toán THPTQG 2026 (GDPT 2018)

- **Link sử dụng trực tiếp trên Internet:** https://hoanganh159271-rgb.github.io/toan-thptqg-2026/
- **Kho lưu trữ mã nguồn:** https://github.com/hoanganh159271-rgb/toan-thptqg-2026

## Tính năng chính
1. **Khóa chặt Ma trận Đề thi thử TN THPT 2026**: 22 câu | 34 lệnh hỏi | 90 phút | Thang 10 điểm (`12 TN × 0,25đ` + `4 ĐS lũy tiến 0,10/0,25/0,50/1,00` + `6 TLN × 0,50đ` kiểm tra tối đa 4 ký tự).
2. **4 Phòng Trực Quan Hóa HTML5 Canvas**: Khảo sát & Tương giao, Phòng Lab Tối ưu Mô hình hóa, Vectơ Oxyz & Hình chóp 3D xoay cảm ứng/bút, Mũ–Logarit & Mô phỏng Xác suất Bayes.
3. **Bản đồ nhiệt Ma trận & Nhật ký lỗi 8 nhóm**: Tự động thống kê theo 5 Chủ đề × 3 Cấp độ (`B/H/VD`) × 3 Năng lực (`TD/GQ/MHH`), lưu `localStorage` kèm Xuất/Nhập JSON.
4. **Hoạt động 100% không CDN & Offline PWA**: Mở một lần qua Internet để trình duyệt lưu bộ nhớ đệm offline (`sw.js`), hoặc mở trực tiếp `index.html` qua `file://`.

## Nguyên hàm và tích phân

Mở [chuyên đề](https://hoanganh159271-rgb.github.io/toan-thptqg-2026/nguyen-ham-tich-phan/index.html) hoặc chọn **Bắt đầu học** trên trang chủ. Học theo 10 bài, kéo thanh trượt trong từng bài, xem 20 ví dụ và tra 50 công thức, quy tắc. Bài 10 mở rộng về đổi biến và tích phân từng phần.

- **Luyện tập** có 80 câu, gồm 29 trắc nghiệm, 13 nhận định đúng/sai độc lập và 38 câu trả lời ngắn. Mỗi câu có đồ thị, hình khối hoặc sơ đồ biến đổi trong lời giải. Bấm **Xem lời giải** sau khi thử làm.
- **Tiến độ** lưu lần trả lời gần nhất và cho phép luyện lại câu sai. Dùng **Dữ liệu** ở trang chủ để xuất hoặc nhập bản sao JSON. Dữ liệu chuyên đề nằm ở trường `calculus` trong kho hiện có và được tính riêng với điểm của ma trận thi thử.
- **Tham khảo** gồm [Toán 12, tập 2, Chương IV, bài 11–13](https://sachdientu.nxbgd.vn/bg/toan-12?v=v2) và [Chuyên đề nguyên hàm, tích phân và ứng dụng Toán 12 của Phan Nhật Linh](https://toanmath.com/2024/10/chuyen-de-nguyen-ham-tich-phan-va-ung-dung-toan-12-phan-nhat-linh.html). Ví dụ và câu hỏi được biên soạn riêng cho chuyên đề.
- Chạy `node tests/verify_calculus.cjs` để kiểm tra dữ liệu và tính lại 38 đáp số. Chạy `python luyen_tap/verify_de_mau.py` để kiểm tra các bộ đề có sẵn và điều kiện ngoại tuyến.
