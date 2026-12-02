# Polymer · Hóa học 12 Kết nối tri thức

Website học chương 4 với phần Học tương tác, gồm 8 bài học, 19 thẻ tra cứu polymer và 84 câu có minh họa, gợi ý, lời giải. Ngân hàng có 48 câu từ tài liệu người học cung cấp (trang 8–16) và 36 câu bổ sung, trong đó có thêm 12 câu điền số.

- Mở trực tiếp index.html hoặc dùng GitHub Pages ở đường dẫn /hoa-polymer/.
- Bài học và câu hỏi dùng được ngoại tuyến sau lần tải đầy đủ đầu tiên. Video YouTube cần Internet.
- Tiến độ, đáp án và đề đang làm được lưu trong trình duyệt. Có xuất/nhập JSON.
- Đề kiểm tra thường xuyên 45 phút có 14 câu trắc nghiệm một đáp án và 6 câu điền số trả lời ngắn. Mỗi câu 0,5 điểm, tổng 10 điểm. Đề mới không lấy câu đúng/sai hoặc tự luận phương trình.
- Mỗi đề bao quát năm nhóm kiến thức trắc nghiệm. Sáu câu điền số chọn đủ sáu dạng: phân loại, M mắt xích, số mắt xích, hiệu suất, thành phần và chuyển hóa nhiều bước.
- Bài và lịch sử đã lưu từ phiên bản cũ vẫn dùng đúng cấu trúc, thời gian và thang điểm cũ.
- Hai bài viết phương trình dùng lời giải mẫu để tự đối chiếu, được loại khỏi đề chấm tự động.
- 32 mục bài học có sơ đồ và 41 đoạn giảng theo chủ đề. Mỗi nút phát mở video ngay trong mục, bắt đầu và dừng tại mốc đã chọn. Có liên kết YouTube dự phòng.
- Chỉ tải trình phát khi bấm xem. Chuyển đoạn sẽ đóng trình phát trước, tránh nhiều video phát cùng lúc.
- Cả 32 mục có giải thích bản chất, ví dụ giải từng bước, lỗi hay nhầm và câu tự thử có phản hồi. Mỗi bài có mục tiêu và từ khóa.
- Mỗi câu luyện và lời giải sau kiểm tra dẫn về đúng mục kiến thức, không chỉ đầu bài.
- Mục “Kiến thức làm bài” xuất hiện ngay trên trang chủ và thanh điều hướng: 6 nhóm tính chất chung, 6 quy tắc phản ứng theo cấu tạo, 27 thẻ vật liệu, 10 dạng giải có ví dụ và bảng M₀.
- Tra cứu 19 polymer nay có thêm tính chất vật lí, phản ứng quan trọng và liên kết áp dụng. Thẻ kiến thức tìm được theo tên không dấu hoặc tính chất.
- Bài luyện từ một thẻ/dạng giải chỉ lấy các câu liên quan. Phần PMMA/PVAc giữ mạch khi thủy phân được đặt cạnh PET cắt mạch để phân biệt.

Mục “Học tương tác” gồm:
- 8 câu kiểm tra nền tảng và lộ trình gợi ý từ câu này cùng các câu luyện sai gần nhất. Kết quả nền tảng được tách khỏi điểm kiểm tra 45 phút.
- Mô hình công thức cấu tạo cho 7 monomer vinyl, thay số đơn vị vẽ và nối mạch; đếm nguyên tử để tính M₀. So sánh 3 ví dụ trùng ngưng, nêu rõ quy ước bỏ qua nhóm đầu mạch.
- 8 tình huống dự đoán cắt/giữ/tăng mạch, phản hồi theo cấu tạo và sơ đồ liên kết quy ước.
- 7 công cụ thay số có kiểm tra dữ kiện, đơn vị, công thức, các bước giải và biểu đồ khối lượng khi phù hợp: n, hiệu suất xuôi/ngược, nhiều bước, cộng Br₂, cellulose, khí đến PVC, composite.
- 18 ví dụ tự biên soạn (ngoài ngân hàng 84 câu): mở từng bước, chọn/nhập đáp án, phản hồi và dẫn về đúng mục bài giảng/video. Kết quả ví dụ và câu nền tảng được lưu, xuất/nhập cùng tiến độ.
- Hoạt động tương ứng được dẫn ngay từ phần mục tiêu của từng bài học. Các mô hình liên kết là minh họa công thức/cấu trúc, không mô phỏng thí nghiệm hoặc cơ chế phản ứng.

Các mốc video được đối chiếu từ chương và bản chép lời tự động của hai bài giảng được cung cấp. Phụ đề tự động có thể nhận sai tên chất. Công thức và lời giải được biên soạn từ tài liệu; phần nào dùng bài mẫu khác trong video có ghi chú ngay tại mục. Các điểm làm rõ so với bản tài liệu được ghi ngay tại câu tương ứng.

Kiểm tra nội dung và các quy tắc chấm bằng python hoa-polymer/verify.py từ gốc kho.

Cập nhật và đường mở trực tiếp:
- `hoc-tuong-tac.html` mở thẳng Học tương tác. Hai trang dùng chung trình nạp `assets/start.js`; bản trang này vẫn vào được khi bản cũ chưa biết route `#studio`.
- Trình nạp loại bỏ tệp cũ thuộc đúng scope Hóa trước khi tải mã theo phiên bản. Không xóa localStorage, tiến độ, đáp án hay đề đang làm; không gỡ worker của web Toán ở scope cha.
- Worker ưu tiên HTML trên mạng và dùng mã phiên bản trong khóa cache cho CSS/JS/dữ liệu. Các mục dùng cùng phiên bản, có dự phòng ngoại tuyến.
- Khi có bản mới, web lưu tiến độ và tải lại. Nếu đang có đề chưa nộp thì đợi đến khi nộp; không đổi thời hạn đề.
- Mỗi câu hỏi trong 84 câu đều có mô hình/sơ đồ trực quan riêng theo dạng bài (cấu tạo 2D, bảng đối chiếu, phân loại, sơ đồ chuỗi tính toán, lưới Đúng/Sai), phân tích chi tiết từng lựa chọn A–D và cảnh báo bẫy hay gặp.
- Bản đồ 19 polymer hiển thị mô hình 2D tương tác cho phép chuyển nhanh giữa Monomer, Mắt xích [ ]ₙ và Đếm M₀.
- Chạy thêm `node hoa-polymer/verify_updates.cjs` để kiểm tra tải bản mới, chuyển bộ đệm cũ và bảo toàn dữ liệu.
Cách hiển thị đáp án:
- Chọn một đáp án trắc nghiệm khi luyện tập sẽ chấm ngay và chỉ báo Đúng/Sai. Khi chọn sai không tô sẵn phương án đúng.
- Hai nút “Xem lời giải chi tiết” và “Xem mô hình minh họa” mở độc lập. Đổi đáp án, chuyển trang hoặc tải lại sẽ thu gọn; tiến độ và kết quả vẫn được lưu.
- Sau khi nộp đề chỉ hiển thị kết quả ngắn cho từng câu; dùng hai nút trên để xem thêm. Đề đang làm không báo đúng/sai trước khi nộp.
- Câu tự thử trong bài học, câu nền tảng, dự đoán phản ứng và ví dụ tương tác cũng chỉ báo kết quả ngắn. Mô hình không tự mở cùng lời giải.
