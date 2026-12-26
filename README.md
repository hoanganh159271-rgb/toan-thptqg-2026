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

## Vectơ và hình học không gian

Chọn [Mở chuyên đề](https://hoanganh159271-rgb.github.io/toan-thptqg-2026/vecto/index.html) trên trang chủ. Có 13 phiếu được gõ lại và vẽ hình theo ảnh. Chuyên đề có 50 bài, gồm 31 bài đọc đủ dữ kiện từ ảnh, 1 bài lực căng khôi phục giả thiết từ hình và nháp, 1 bài sáu tích vô hướng và 17 câu chọn từ đề tỉnh, thành. Mục này không thay đổi ma trận thi thử.

- [17 câu khó từ đề của 8 tỉnh, thành](./vecto/index.html#qnphao) gồm 15 câu mới và hai bài tứ diện Quảng Ninh giữ nguyên tiến độ. Chọn **Đề tỉnh, thành** hoặc từng địa phương ở đầu danh sách. TP.HCM dùng bộ đề tham khảo của Hội đồng bộ môn Toán. Nút **Đề gốc** mở bản PDF trên TOANMATH khi có mạng. Đề đã diễn đạt lại, lời giải và mô phỏng hoạt động ngoại tuyến.
- [Góc nhị diện Nghệ An](./vecto/index.html#nagoc) theo mã 0101, phần III câu 4. Dùng kết quả tự tính và bảng đáp án trang 5 của PDF. Lời giải tham khảo trang 15 dùng sai số liệu của mã này.
- [Ra đa và dây cung](./vecto/index.html#radar) có mặt cắt và hình 3D. [Ra đa chỉ bật một lúc](./vecto/index.html#iii) có trục thời gian thể hiện hai điều kiện phát hiện.
- [Hai kiến trên hình lập phương](./vecto/index.html#c25) và [hình chóp](./vecto/index.html#chop) cho phép kéo xoay bằng chuột hoặc cảm ứng và dùng phím mũi tên.
- Chọn đáp án hoặc nhập tối đa 4 ký tự mỗi ô. Bấm **Gợi ý** để xem bước đầu, **Xem lời giải** sau khi thử làm. Mỗi bài có 6 bước và lưu ý dễ nhầm.
- Dùng **Chọn bài** trên màn hình nhỏ để tìm kiếm, lọc câu sai hoặc mở danh sách phiếu. Chọn **Ghi vào nhật ký lỗi** khi muốn phân loại một lần làm sai. Tiến độ ở trường `vectors` trong bản sao JSON chung.
- Chạy `node tests/verify_vectors.cjs` để tính lại các đáp số, kiểm tra mô hình, dữ liệu và khả năng đọc bản sao lưu cũ.
