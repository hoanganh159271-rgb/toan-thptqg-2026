/* B/H/V = nhận biết, thông hiểu, vận dụng. L/T/R = lý thuyết, tính toán, thực tế.
   Mã cố định giữ tiến độ nếu thay đổi thứ tự. TN dùng A–D, Đ/S dùng boolean, TLN dùng số.
   Sáu phần của lời giải là given, ask, domain, idea, work, check. */
(function () {
  'use strict';
  const bank = [];
  function q(id, code, given, ask, answer, domain, idea, work, check, figure) {
    const choices = Array.isArray(answer) ? answer.slice(1) : typeof answer === 'boolean' ? ['Đúng','Sai'] : null;
    bank.push({
      id, unit: Math.floor(id/10), level: code[0], kind: code[1], given, ask, choices,
      type: !choices ? 'TLN' : choices.length === 4 ? 'TN' : 'DS',
      answer: Array.isArray(answer) ? 'ABCD'.indexOf(answer[0]) : choices ? +!answer : String(answer).replace('.',','),
      domain, idea, work, check, figure
    });
  }
  // 01. Định nghĩa, tính duy nhất trên một khoảng
  q(11,'BL','Hàm $F$ khả vi trên khoảng $K$.','Khi nào $F$ là một nguyên hàm của $f$ trên $K$?',
    ['B','$F = f′$','$F′ = f$','$F′ = f′$','$F = f$'],
    'Đẳng thức phải đúng tại mọi điểm trong K.','Xác định hàm nào cần lấy đạo hàm.','Đạo hàm của nguyên hàm $F$ phải là hàm dưới dấu tích phân $f$.','Chẳng hạn $F = x²$ thì $f = 2x$.');
  q(12,'BL','Biết $F$ là một nguyên hàm của $f$ trên ℝ.','$F(x) − 8$ cũng là một nguyên hàm của $f$.',true,
    '8 là hằng số.','Lấy đạo hàm hiệu.','$(F − 8)′ = F′ − 0 = f$.','Tịnh tiến đồ thị lên hay xuống không thay đổi hệ số góc tiếp tuyến.');
  q(13,'BT','Cho $f(x) = 7$.','Chọn họ nguyên hàm của $f$.',
    ['C','$7 + C$','$x + C$','$7x + C$','$7x² + C$'],
    '$x ∈ ℝ$.','Tìm hàm bậc nhất có hệ số góc 7.','$∫ 7 dx = 7x + C$.','$(7x + C)′ = 7$. Một hằng số đứng riêng có đạo hàm bằng 0.');
  q(14,'HL','Xét $f(x) = 1/x$ trên tập $x ≠ 0$.','Có bắt buộc dùng cùng hằng số nguyên hàm trên hai khoảng âm và dương không?',
    ['D','Có, vì $f$ liên tục tại 0','Có, vì $f$ là hàm lẻ','Có, vì mỗi hàm chỉ có một nguyên hàm','Không, có thể chọn hai hằng số khác nhau'],
    'Loại 0 khỏi miền xác định.','Xét riêng từng khoảng.','Chọn $ln(−x)$ khi $x < 0$ và $ln x + 1$ khi $x > 0$. Cả hai nhánh đều có đạo hàm $1/x$.','Định lý hai nguyên hàm sai khác một hằng số áp dụng trên một khoảng.');
  q(15,'HT','Cho $F(x) = x³ − 4x + 1$ là nguyên hàm của $f$.','Tính $f(2)$.',8,
    'Đa thức khả vi trên ℝ.','Đạo hàm $F$ trước khi thay số.','$f(x) = 3x² − 4$ nên $f(2) = 3 · 4 − 4 = 8$.','Thay thẳng vào F chỉ cho $F(2) = 1$.');
  q(16,'HL','Trên cùng một khoảng, $F′(x) = G′(x)$.','Có thể khẳng định $F(x) = G(x)$ với mọi $x$ trong khoảng đó.',false,
    'Chưa cho giá trị tại điểm nào.','Xét đạo hàm của hiệu.','$(F − G)′ = 0$ chỉ suy ra $F − G = C$. Không biết C có bằng 0 hay không.','Phản ví dụ là $F = x$ và $G = x + 1$.');
  q(17,'VT','Cho $F(x) = ax³ + bx² + 5$ là nguyên hàm của $6x² − 8x$.','Tính $2a − b$.',8,
    'Đẳng thức đúng với mọi x.','So hệ số sau khi lấy đạo hàm.','$3ax² + 2bx = 6x² − 8x$ nên $a = 2$, $b = −4$. Vậy $2a − b = 4 + 4 = 8$.','Thay lại $F = 2x³ − 4x² + 5$, đạo hàm đúng đề.');
  q(18,'VL','Các hàm $F,G$ khả vi trên ℝ, $F′ = 2G′$, $F(0) = 1$, $G(0) = 3$.','Hệ thức nào luôn đúng?',
    ['A','$F = 2G − 5$','$F = 2G + 5$','$F = G − 2$','$F = 2G$'],
    'Cùng xét trên ℝ.','Tạo một hàm có đạo hàm bằng 0.','$F − 2G$ là hằng số. Thay $x = 0$ được $1 − 2 · 3 = −5$.','Lấy đạo hàm hai vế và thay lại giá trị tại 0 để kiểm tra cả hai dữ kiện.');
  // 02. Hàm sơ cấp
  q(21,'BT','Với $x > 0$, xét $∫ √x dx$.','Chọn kết quả đúng.',
    ['D','$2√x + C$','${1|2√x} + C$','${3|2} x^{3/2} + C$','${2|3} x^{3/2} + C$'],
    '$√x = x^{1/2}$.','Tăng số mũ lên 1 rồi chia số mũ mới.','$x^{3/2}/(3/2) = (2/3)x^{3/2}$. Cộng hằng số $C$.','Đạo hàm cho $(2/3)(3/2)x^{1/2} = √x$.');
  q(22,'BL','Xét một khoảng có $sin x ≠ 0$.','Hàm nào có đạo hàm $1/sin² x$?',
    ['A','$−cot x$','$cot x$','$tan x$','$−tan x$'],
    'Góc tính bằng radian.','Nhớ dấu đạo hàm cot.','$(cot x)′ = −1/sin² x$ nên $(−cot x)′ = 1/sin² x$.','Hàm tan cho mẫu $cos² x$.');
  q(23,'BL','Cho $a > 0$, $a ≠ 1$.','Công thức $∫ aˣ dx = aˣ ln a + C$ đúng với mọi a như trên.',false,
    '$ln a ≠ 0$.','So với đạo hàm của $aˣ$.','Đạo hàm $aˣ$ sinh thêm $ln a$, vì vậy nguyên hàm phải là $aˣ/(ln a) + C$.','Chẳng hạn $a = e²$ thì phải chia 2.');
  q(24,'HT','Cho $f(x) = (x² + 1)/x$ trên $x < 0$.','Tìm một nguyên hàm.',
    ['C','$x²/2 + ln x$','$x² + ln(−x)$','$x²/2 + ln(−x)$','$x²/2 − ln(−x)$'],
    'Logarit có đối số dương.','Chia từng hạng tử cho $x$.','$f(x) = x + 1/x$. Vì $x < 0$, $ln|x| = ln(−x)$. Cộng hai nguyên hàm được $x²/2 + ln(−x)$.','$(ln(−x))′ = (−1)/(−x) = 1/x$.');
  q(25,'HT','Cho $F′(x) = 2cos x + 3sin x$, $F(0) = 0$.','Tính $F(π)$.',6,
    'Dùng radian.','Chú ý dấu nguyên hàm của sin.','$F = 2sin x − 3cos x + C$. Từ $−3 + C = 0$ suy ra $C = 3$. Tại $π$ được $0 + 3 + 3 = 6$.','Hai đầu mút có sin bằng 0 và cos trái dấu.');
  q(26,'HT','Với $x > 0$, $F′(x) = 4/x²$, $F(1) = 3$.','Tính $F(2)$.',5,
    'Đoạn từ 1 đến 2 không chứa 0.','Viết $1/x² = x^{−2}$.','$F = −4/x + C$. Từ $−4 + C = 3$ suy ra $C = 7$. Vậy $F(2) = −2 + 7 = 5$.','Đạo hàm dương nên $F(2) > F(1)$.');
  q(27,'VT','Cho $f(x) = sin² x$.','Chọn một nguyên hàm.',
    ['B','$x/2 + sin(2x)/4$','$x/2 − sin(2x)/4$','$x/2 − sin(2x)/2$','$−cos² x$'],
    'Mọi x thực, radian.','Hạ bậc $sin² x = (1 − cos 2x)/2$.','$∫ cos(2x) dx = sin(2x)/2 + C$ nên được $x/2 − sin(2x)/4 + C$.','Đạo hàm cho $1/2 − cos(2x)/2 = sin² x$.');
  q(28,'VT','Trên $x > 0$, $F′(x) = (x + 1)²/x$, $F(1) = 0$.','Tính $F(3) − ln 3$.',8,
    'Đoạn xét nằm bên phải 0.','Khai triển tử và chia cho x.','$F′ = x + 2 + 1/x$ nên $F = x²/2 + 2x + ln x + C$. Tại 1 có $C = −2,5$. Suy ra $F(3) − ln 3 = 4,5 + 6 − 2,5 = 8$.','Hệ số của $ln x$ bằng 1 nên hai số hạng logarit triệt tiêu.');
  // 03. Hàm hợp và điều kiện
  q(31,'BL','Giả sử $F′ = f$ trên ℝ, $a ≠ 0$.','Một nguyên hàm của $f(ax + b)$ là gì?',
    ['C','$aF(ax + b)$','$F(ax + b)$','$F(ax + b)/a$','$F(x)/a$'],
    'a và b cố định.','Áp dụng đạo hàm hàm hợp.','$(F(ax + b))′ = a f(ax + b)$. Chia cho $a$ để bỏ hệ số này.','Thử $a = 2$, $f = 1$ và $F(x) = x$.');
  q(32,'BT','Cho $F′(x) = e^{−2x}$.','Chọn một hàm F thỏa mãn.',
    ['D','$2e^{−2x}$','$−2e^{−2x}$','$e^{−2x}/2$','$−e^{−2x}/2$'],
    'Trên ℝ.','Đọc cả dấu của hệ số bên trong.','Chia $e^{−2x}$ cho $−2$ được $−e^{−2x}/2$.','Đạo hàm nhân thêm $−2$, triệt tiêu mẫu.');
  q(33,'HT','Trên $x > −1/2$, xét $f(x) = 3/(2x + 1)$.','Hàm $F(x) = 3 ln(2x + 1)$ là một nguyên hàm của $f$.',false,
    '$2x + 1 > 0$.','Đạo hàm trực tiếp hàm đã cho.','$F′ = 6/(2x + 1) = 2f$. Cần hệ số $3/2$ trước logarit.','Thử $x = 0$ sẽ thấy 6 khác 3.');
  q(34,'HT','Hàm $F$ có đạo hàm $4x − 3$ và đồ thị đi qua $(2, 7)$.','Tìm $F(0)$.',5,
    '$F(2) = 7$.','Tìm hằng số của họ nguyên hàm.','$F = 2x² − 3x + C$. Từ $8 − 6 + C = 7$ có $C = 5$, cũng là $F(0)$.','$F(2) = 8 − 6 + 5 = 7$.');
  q(35,'HT','Cho $F′(x) = 6cos(3x)$, $F(0) = 4$.','Tính $F(π/6)$.',6,
    'Góc tính bằng radian.','Chia hệ số 6 cho 3.','$F = 2sin(3x) + C$ và $C = 4$. Vậy $F(π/6) = 2sin(π/2) + 4 = 6$.','Đạo hàm lại được $6cos(3x)$.');
  q(36,'HR','Cây cao 12 cm lúc bắt đầu theo dõi. Tốc độ tăng chiều cao là $2t + 1$ cm/tuần trong 3 tuần tiếp theo.','Sau 3 tuần cây cao bao nhiêu cm?',24,
    '$t$ tính bằng tuần, $0 ≤ t ≤ 3$.','Gọi $h$ là chiều cao, $h′(t) = 2t + 1$ và $h(0) = 12$.','$h(t) = t² + t + 12$, nên $h(3) = 9 + 3 + 12 = 24$.','Cây cao thêm 12 cm, tổng chiều cao 24 cm.');
  q(37,'VT','Biết $F′(x) = ax + 2$, $F(1) = 4$, $F(3) = 16$.','Tìm $a$.',2,
    'Cả hai điểm thuộc cùng một đồ thị.','Lấy hiệu để khử hằng số.','$F = ax²/2 + 2x + C$. Suy ra $12 = F(3) − F(1) = 4a + 4$ nên $a = 2$.','Khi $a = 2$ thì $C = 1$. Tại 3 được $9 + 6 + 1 = 16$.');
  q(38,'VT','Cho $F′(x) = (2x − 1)³$, $F(0) = 2$.','Tính $F(2)$.',12,
    'Trên ℝ.','Tăng mũ lên 4, chia cả cho 4 và hệ số 2.','$F = (2x − 1)⁴/8 + C$. Lấy hiệu $F(2) − F(0) = (81 − 1)/8 = 10$. Vậy $F(2) = 12$.','Đạo hàm phần lũy thừa có hệ số $4 · 2/8 = 1$.');
  // 04. Newton – Leibniz
  q(41,'BL','$F′ = f$ liên tục trên $[a,b]$.','Giá trị của $∫[a;b] f(x) dx$ là',
    ['A','$F(b) − F(a)$','$F(a) − F(b)$','$f(b) − f(a)$','$F(b) + F(a)$'],
    '$a < b$.','Dùng Newton – Leibniz.','Thế cận trên vào nguyên hàm, trừ giá trị tại cận dưới. Hai hằng số triệt tiêu.','Với $f = 1$ ta thu được $b − a$.');
  q(42,'BL','Cho $f$ liên tục trên ℝ.','$∫[2;2] f(x) dx = f(2)$ với mọi hàm như vậy.',false,
    'Hai cận trùng nhau.','Xét độ dài đoạn.','Với một nguyên hàm F, hiệu $F(2) − F(2) = 0$.','Chọn $f = 1$ thì vế phải là 1 còn tích phân bằng 0.');
  q(43,'BT','Cho $∫[1;5] f(t) dt = −3$.','Tìm $∫[5;1] f(x) dx$.',
    ['B','$−3$','$3$','$0$','$−12$'],
    'Hai tích phân tồn tại.','Tên biến không ảnh hưởng, cận thì có.','Đổi thứ tự cận được $−(−3) = 3$.','Tổng hai tích phân ngược chiều bằng 0.');
  q(44,'HT','Cho $I = ∫[−1;2] (3x² − 2) dx$.','Tính I.',3,
    'Đa thức liên tục.','Dùng nguyên hàm $x³ − 2x$.','Giá trị tại 2 là $8 − 4 = 4$, tại $−1$ là $−1 + 2 = 1$. Vậy $I = 4 − 1 = 3$.','Tính riêng hai phần được $9 − 6 = 3$.');
  q(45,'HT','Xét $I = ∫[0;π/2] (2sin x − cos x) dx$.','Tính I.',1,
    'Dùng radian.','Nguyên hàm là $−2cos x − sin x$.','Thế cận trên được $−1$, cận dưới được $−2$, nên $I = −1 − (−2) = 1$.','Tích phân sin và cos trên đoạn này đều bằng 1.');
  q(46,'HL','Một bạn viết $∫[−1;1] {1|x} dx = ln|1| − ln|−1| = 0$.','Lập luận này đúng với tích phân thông thường.',false,
    'Đoạn xét chứa $x = 0$.','Kiểm tra miền xác định trước khi dùng đối xứng.','Hàm $1/x$ không xác định tại 0. Hai tích phân một phía đều phân kỳ nên không thể ghép qua 0.','Không thể lấy hai giá trị vô hạn trái dấu để triệt tiêu nhau.');
  q(47,'VT','Biết $∫[0;m] (2x + 1) dx = 12$ và $m > 0$.','Tìm m.',3,
    'Chỉ nhận nghiệm dương.','Biến cận trên thành ẩn phương trình.','$m² + m = 12$ tương đương $(m − 3)(m + 4) = 0$. Loại $−4$, nhận 3.','$3² + 3 = 12$.');
  q(48,'VT','Với $a > 0$, $∫[1;a] {2|x} dx = 6$.','Tính $ln a$.',3,
    'Hai đầu mút dương.','Dùng nguyên hàm logarit.','$2(ln a − ln 1) = 6$ nên $ln a = 3$.','$a = e³$ thỏa điều kiện. Đề hỏi logarit của a.');
  // 05. Tính chất và đọc hình
  q(51,'BL','Cho $f, g$ liên tục trên $[0,1]$.','Luôn có $∫[0;1] fg dx = (∫[0;1] f dx)(∫[0;1] g dx)$.',false,
    'Mệnh đề khẳng định cho mọi cặp hàm.','Thử hai hàm cùng bằng x.','Vế trái là tích phân $x²$ bằng $1/3$. Vế phải bằng $(1/2)² = 1/4$.','Tính tuyến tính áp dụng cho tổng và hệ số hằng.');
  q(52,'BT','Cho $∫[0;3] f dx = 2$, $∫[3;7] f dx = 5$.','Tính $∫[0;7] f dx$.',
    ['C','$−3$','$10$','$7$','$3$'],
    'Mốc 3 nằm giữa 0 và 7.','Cộng hai đoạn kề nhau.','$∫[0;7] f dx = 2 + 5 = 7$.','Hai tích phân đều đi từ trái sang phải.');
  q(53,'HL','Giả sử $f$ liên tục và lẻ trên $[−3,3]$.','Chọn khẳng định luôn đúng.',
    ['D','$f(x) ≥ 0$','$∫[0;3] f dx = 0$','$∫[−3;3] |f| dx = 0$','$∫[−3;3] f dx = 0$'],
    'Cận đối xứng qua 0.','So sánh hai điểm đối xứng.','$f(−x) = −f(x)$ nên tích phân trên nửa âm là số đối của tích phân nửa dương.','Thử $f(x) = x$ để loại cả ba phương án còn lại.');
  q(54,'HT','Cho $∫[1;4] f dx = 5$, $∫[1;4] g dx = −2$.','Tính $∫[1;4] (2f + 3g − 1) dx$.',1,
    'Các cận giống nhau.','Tách cả phần hằng số.','$2 · 5 + 3 · (−2) − (4 − 1) = 10 − 6 − 3 = 1$.','Tích phân của 1 bằng độ dài đoạn là 3.');
  q(55,'HT','Đồ thị $f$ là đường gấp khúc nối $(0,0), (2,4), (4,0), (6,−2)$.','Tính $∫[0;6] f(x) dx$.',6,
    'Mỗi đoạn là một đoạn thẳng.','Gắn dấu cho hai tam giác.','Phần dương có diện tích $4 · 4/2 = 8$, phần âm có diện tích $2 · 2/2 = 2$. Tích phân là $8 − 2 = 6$.','Tổng diện tích hình học là 10, khác tích phân có dấu.','broken');
  q(56,'HT','Cho $f(x) = x²$ trên $[0,1]$ và $f(x) = 2x − 1$ trên $(1,3]$.','Chọn giá trị $∫[0;3] f(x) dx$.',
    ['B','$9$','$19/3$','$7/3$','$6$'],
    'Hai nhánh khớp tại 1.','Tách tại điểm thay đổi công thức.','Đoạn đầu cho $1/3$. Đoạn sau dùng $x² − x$, cho $(9 − 3) − (1 − 1) = 6$. Cộng được $19/3$.','Đoạn thẳng sau tạo hình thang cao 2, hai đáy 1 và 5.','piece');
  q(57,'VT','Hàm $f$ liên tục thỏa $f(x) + f(4 − x) = x² − 4x + 10$ trên $[0,4]$.','Tính $3∫[0;4] f(x) dx$.',44,
    'Đối xứng qua $x = 2$.','Hai tích phân ở vế trái bằng nhau khi đặt $u = 4 − x$.','Đặt $I = ∫[0;4] f(x) dx$. Ta có $2I = 64/3 − 32 + 40 = 88/3$. Vậy $3I = 44$.','Đa thức bên phải bằng $(x − 2)² + 6$, dương và đối xứng.');
  q(58,'VL','Hàm $f$ liên tục trên $[1,4]$, $2 ≤ f(x) ≤ 5$.','Kết luận nào luôn đúng với $I = ∫[1;4] f dx$?',
    ['A','$6 ≤ I ≤ 15$','$2 ≤ I ≤ 5$','$6 < I < 15$','$8 ≤ I ≤ 20$'],
    'Độ dài đoạn là 3.','Kẹp giữa hai tích phân hàm hằng.','$2 · 3 ≤ I ≤ 5 · 3$. Có thể đạt hai đầu mút.','Lấy f bằng hằng 2 hoặc 5 để kiểm tra dấu bằng.');
  // 06. Miền phẳng
  q(61,'BL','Cho $f$ liên tục và không dương trên $[a,b]$, $a < b$.','Diện tích giữa đồ thị, Ox và hai biên đứng bằng',
    ['C','$∫[a;b] f dx$','$π∫[a;b] f² dx$','$−∫[a;b] f dx$','$f(b) − f(a)$'],
    'Trục hoành ở phía trên.','Tính chiều cao mỗi dải.','Chiều cao là $0 − f(x) = −f(x)$. Cộng các dải cho $−∫[a;b] f dx$.','Thử $f = −1$, diện tích phải bằng $b − a$.');
  q(62,'BR','Một luống hoa nằm giữa hai biên $y = f(x)$ và $y = g(x)$ trên $[0,5]$, với $f ≥ g$. Tọa độ tính bằng mét.','Biểu thức nào cho diện tích luống hoa theo m²?',
    ['B','$∫[0;5] (f + g) dx$','$∫[0;5] (f − g) dx$','$∫[0;5] (g − f) dx$','$5(f(5) − g(5))$'],
    'Biên trên luôn là f, hai hàm liên tục.','Mỗi dải rộng dx, dài $f − g$.','Cộng diện tích các dải từ 0 đến 5 được $∫[0;5] (f − g) dx$.','Mét nhân mét ra m². Dùng chiều dài cuối cho mọi dải chỉ hợp lý khi chiều dài không đổi.');
  q(63,'HT','Xét miền giữa $y = x − 1$ và trục hoành, từ $x = 0$ tới $x = 3$.','Tính diện tích.',2.5,
    'Hàm đổi dấu tại 1.','Chia thành hai tam giác vuông.','$S = 1 · 1/2 + 2 · 2/2 = 0,5 + 2 = 2,5$.','Nếu trừ thay vì cộng sẽ ra 1,5 là tích phân có dấu.','line');
  q(64,'HL','Hai đường $y = x³$ và $y = x$ cắt nhau tại $x = −1, 0, 1$.','Tổng diện tích hai miền kín bằng $|∫[−1;1] (x³ − x) dx|$.',false,
    'Hai đồ thị đổi vị trí tại 0.','So sánh diện tích và tích phân hàm lẻ.','Biểu thức đã cho bằng 0. Diện tích thực là $2∫[0;1] (x − x³) dx = 2(1/2 − 1/4) = 1/2$.','Hai miền đối xứng có diện tích dương.','cubic');
  q(65,'HT','Miền kín có biên là $y = 2x$ và $y = x²$.','Tìm diện tích.',
    ['D','$2/3$','$8/3$','$4$','$4/3$'],
    'Giải $x² = 2x$ được 0 và 2.','Thử $x = 1$ để tìm đường trên.','$S = ∫[0;2] (2x − x²) dx = 4 − 8/3 = 4/3$.','Chiều cao lớn nhất là 1 nên diện tích nhỏ hơn 2.','lens');
  q(66,'VR','Vòm cửa parabol cao 3 m ở chính giữa, rộng 4 m ở chân. Phủ kính toàn bộ phần dưới vòm tới nền, giá 350 nghìn đồng/m².','Chi phí là bao nhiêu triệu đồng?',2.8,
    'Đặt gốc giữa hai chân, x từ −2 đến 2. Bỏ qua khung.','Đặt $y = 3 − kx²$, dùng điểm $(2,0)$.','$k = 3/4$ nên $S = 2∫[0;2] (3 − 3x²/4) dx = 2(6 − 2) = 8$ m². Chi phí $8 · 0,35 = 2,8$ triệu.','8 m² bằng hai phần ba hình chữ nhật bao ngoài.','arch');
  q(67,'VT','Đường $x = m$ với $0 < m < 2$ chia miền dưới $y = 3x²$ trên $[0,2]$ thành hai phần.','Nếu phần bên trái bằng 1/8 tổng diện tích, tìm m.',1,
    'Hàm không âm trên đoạn.','Lập phương trình diện tích lũy tích.','Tổng diện tích $∫[0;2] 3x² dx = 8$. Phần trái bằng $m³ = 8/8 = 1$ nên $m = 1$.','Mốc 1 thuộc đoạn. Tỉ số diện tích khác tỉ số độ dài.');
  q(68,'VR','Một lối đi dài 6 m theo trục ngang. Chiều rộng đo theo phương vuông góc là $w(x) = 1 + x(6 − x)/9$ mét. Mỗi hộp gạch lát được 1,2 m².','Cần ít nhất bao nhiêu hộp nếu tận dụng hết gạch?',9,
    '$0 ≤ x ≤ 6$, mua nguyên hộp.','Tích phân chiều rộng, rồi chia cho diện tích mỗi hộp.','$S = 6 + (108 − 72)/9 = 10$ m². Cần $10/1,2 ≈ 8,33$ hộp nên mua 9.','8 hộp chỉ đủ 9,6 m². Cần làm tròn lên.','walk');
  // 07. Thể tích
  q(71,'BL','Mặt cắt vuông góc Ox tại x có diện tích liên tục $A(x)$.','Công thức thể tích từ a đến b, $a < b$, là',
    ['A','$∫[a;b] A(x) dx$','$π∫[a;b] A²(x) dx$','$∫[a;b] A²(x) dx$','$A(b) − A(a)$'],
    '$A(x) ≥ 0$.','Nhân diện tích với bề dày.','Mỗi lát có thể tích xấp xỉ $A(x) Δx$. Giới hạn tổng các lát là tích phân của A.','m² nhân m cho m³. Bình phương diện tích sẽ sai thứ nguyên.');
  q(72,'BR','Một bình có đường kính trong $d(x)$ ở độ cao x. Mặt cắt ngang là hình tròn.','Diện tích mặt cắt bằng $πd²(x)$.',false,
    'Đường kính không âm, có lát đường kính dương.','Tìm bán kính trước.','$r = d/2$ nên $A = π(d/2)² = πd²/4$.','Lấy đường kính làm bán kính khiến thể tích lớn gấp 4.');
  q(73,'HT','Quay miền giữa $y = x$, trục Ox, $x = 0$ và $x = 3$ quanh Ox.','Tính $V/π$.',9,
    'Bán kính $r = x ≥ 0$.','Cắt khối bằng đĩa tròn.','$V/π = ∫[0;3] x² dx = 27/3 = 9$.','Khối nón bán kính 3 và cao 3 có thể tích $9π$.','cone');
  q(74,'HT','Mỗi lát vuông góc Ox là tam giác đều cạnh $2√x$ với $0 ≤ x ≤ 2$.','Chọn thể tích.',
    ['C','$4√3$','$2π$','$2√3$','$8$'],
    'Độ dài cạnh không âm.','Diện tích tam giác đều cạnh s bằng $√3 · s²/4$.','$A(x) = √3 · 4x/4 = √3 x$. Vậy $V = √3 ∫[0;2] x dx = 2√3$.','Diện tích tăng tuyến tính từ 0 tới $2√3$ trên đoạn dài 2.');
  q(75,'HL','Quay miền giữa $y = 3$ và $y = 1$ trên $[0,2]$ quanh Ox.','Diện tích mỗi lát là $π(3 − 1)²$.',false,
    'Mặt cắt có lỗ, hai bán kính là 3 và 1.','Trừ hai diện tích đĩa.','Diện tích là $π(3² − 1²) = 8π$ còn biểu thức đề cho bằng $4π$.','Thể tích thật là $8π · 2 = 16π$.','ring');
  q(76,'VR','Một bồn dài 3 m. Mặt cắt vuông góc trục tại $x$ mét là hình tròn đường kính $2√(x + 1)$ mét, $0 ≤ x ≤ 3$.','Dung tích bồn theo m³, làm tròn đến hàng phần mười?',23.6,
    'Đo kích thước trong lòng bồn.','Bán kính $√(x + 1)$ cho diện tích $π(x + 1)$.','$V = π∫[0;3] (x + 1) dx = 7,5π ≈ 23,5619$ m³.','Chữ số hàng phần trăm là 6, làm tròn thành 23,6 m³.','tank');
  q(77,'VT','Quay miền giữa $y = √x$ và $y = x$ từ 0 đến 1 quanh Ox.','Tính $6V/π$.',1,
    '$√x ≥ x ≥ 0$ trên đoạn.','Lấy bán kính ngoài và trong từ trục Ox.','$V = π∫[0;1] (x − x²) dx = π(1/2 − 1/3) = π/6$. Do đó $6V/π = 1$.','Trừ hai bình phương, tránh bình phương hiệu.','washer');
  q(78,'VR','Bể cao 4 dm có mặt cắt ngang ở độ cao h là hình vuông cạnh $1 + h/2$ dm. Ban đầu bể rỗng.','Cần bao nhiêu lít để mực nước đạt 3 dm?',9.75,
    'Chỉ tính phần $0 ≤ h ≤ 3$.','Tích phân bình phương cạnh theo độ cao.','$∫[0;3] (1 + h + h²/4) dh = 3 + 4,5 + 27/12 = 9,75$ dm³.','1 dm³ bằng 1 L. Cận trên là mực nước, không dùng chiều cao 4 dm.');
  // 08. Chuyển động
  q(81,'BR','Vật chuyển động thẳng có vận tốc $v(t)$ m/s, có thể đổi chiều.','Biểu thức nào luôn cho quãng đường trong 5 giây đầu?',
    ['D','$∫[0;5] v dt$','$|∫[0;5] v dt|$','$v(5) − v(0)$','$∫[0;5] |v| dt$'],
    't tính bằng giây.','Cộng độ dài đi được theo cả hai chiều.','Tốc độ là $|v(t)|$. Mỗi khoảng ngắn vật đi xấp xỉ $|v(t)| Δt$, cộng lại được tích phân tốc độ.','Đơn vị m/s nhân s ra m. Quay lại điểm đầu vẫn có thể đi được một quãng dương.');
  q(82,'BL','Cho $s′(t) = v(t)$ liên tục.','Nếu $∫[0;4] v(t) dt = 0$ thì chắc chắn vật đứng yên suốt 4 giây.',false,
    'Vận tốc có thể đổi dấu.','Phân biệt tọa độ với quãng đường.','Chỉ suy ra $s(4) = s(0)$. Ví dụ $v(t) = t − 2$ cho hai tam giác bằng nhau trái dấu.','Vật có thể đi xa 2 m rồi quay về.');
  q(83,'HR','Một người đạp xe có $v(t) = 2t + 1$ m/s trong 4 giây đầu.','Quãng đường đi được là bao nhiêu mét?',20,
    '$v > 0$ trên $[0,4]$.','Tích phân trực tiếp vận tốc.','$L = ∫[0;4] (2t + 1) dt = 4² + 4 = 20$ m.','Vận tốc tăng đều từ 1 đến 9 m/s, trung bình 5 m/s.','bike');
  q(84,'HR','Một xe chuyển động thẳng với $v(0) = 4$ m/s và gia tốc $a(t) = 2t$ m/s².','Vận tốc sau 3 giây bằng bao nhiêu m/s?',13,
    'Thời gian từ 0 đến 3 s.','Cộng vận tốc ban đầu vào biến thiên vận tốc.','$v(3) = 4 + ∫[0;3] 2t dt = 4 + 9 = 13$ m/s.','9 m/s là mức tăng. Đạo hàm của $4 + t²$ đúng bằng $2t$.');
  q(85,'HR','Vật có tọa độ ban đầu 7 m, vận tốc $v(t) = 2t − 6$ m/s trong 5 giây đầu.','Tọa độ tại giây thứ 5 bằng bao nhiêu mét?',
    ['B','$−5$','$2$','$13$','$20$'],
    'Chiều dương cố định, vận tốc có dấu.','Dùng độ dịch chuyển để tính tọa độ.','$s(5) = 7 + ∫[0;5] (2t − 6) dt = 7 + 25 − 30 = 2$.','Độ dịch chuyển là −5 m. Quãng đường là 13 m.','return');
  q(86,'VR','Ô tô chạy 72 km/h. Tài xế phản ứng 0,8 s, giữ nguyên vận tốc rồi phanh với gia tốc −5 m/s² đến khi dừng.','Từ lúc thấy chướng ngại đến khi dừng, ô tô đi bao nhiêu mét?',56,
    '$72/3,6 = 20$ m/s. Đặt t từ lúc bắt đầu phanh.','Tách quãng phản ứng và quãng phanh. Vận tốc khi phanh là $20 − 5t$.','Phản ứng đi $20 · 0,8 = 16$ m. Xe dừng sau 4 s phanh, đi thêm $∫[0;4] (20 − 5t) dt = 80 − 40 = 40$ m. Tổng 56 m.','Phần phanh có vận tốc trung bình 10 m/s trong 4 s.','brake');
  q(87,'VR','Trong 6 giây đầu, vận tốc của một vật là $v(t) = t² − 6t + 8$ m/s.','Tìm tổng quãng đường theo mét, làm tròn đến hàng phần mười.',14.7,
    'Hai nghiệm 2 và 4 đều thuộc $[0,6]$.','Dấu vận tốc lần lượt là dương, âm, dương. Dùng $F(t) = t³/3 − 3t² + 8t$.','$F(0) = 0$, $F(2) = 20/3$, $F(4) = 16/3$, $F(6) = 12$. Quãng đường $20/3 + 4/3 + 20/3 = 44/3$ m.','$44/3 ≈ 14,7$ lớn hơn độ dịch chuyển 12 m.','twice');
  q(88,'VR','Hai bạn xuất phát cùng lúc, cùng vị trí, cùng chiều. Vận tốc lần lượt là $v₁(t) = 6$ và $v₂(t) = 2 + 2t$ m/s trong 5 s đầu.','Sau bao nhiêu giây hai bạn gặp lại lần đầu?',4,
    'Xét $0 < t ≤ 5$.','Gặp nhau khi hai quãng đường bằng nhau.','$6t = 2t + t²$ nên $t(t − 4) = 0$. Loại lúc xuất phát, được 4 s.','Cả hai cùng đi 24 m. Lúc 2 s họ chỉ bằng vận tốc.','race');
  // 09. Tốc độ thay đổi
  q(91,'BR','Máy bơm đưa nước vào bể với lưu lượng $r(t)$ lít/phút trong 10 phút.','Đơn vị của $∫[0;10] r(t) dt$ là gì?',
    ['C','Lít/phút','Phút','Lít','Lít/phút²'],
    't đo bằng phút.','Nhân đơn vị lưu lượng với đơn vị thời gian.','Mỗi phút nhận một lượng tính bằng lít. Tích (L/phút) · phút có đơn vị L.','Lưu lượng 2 L/phút trong 10 phút cho 20 L.');
  q(92,'BL','Cho $f$ liên tục trên $[a,b]$, $a < b$.','Giá trị trung bình của f trên đoạn này là',
    ['B','$∫[a;b] f dx$','${1|b − a} ∫[a;b] f dx$','$(f(a) + f(b))/2$','$(f(b) − f(a))/(b − a)$'],
    'Độ dài đoạn dương.','Chia tổng tích lũy cho độ dài đoạn.','Mức cố định M cho cùng tích phân khi $M(b − a) = ∫[a;b] f dx$. Chia hai vế cho $b − a$.','Với $f = x²$ trên $[0,1]$ được 1/3, khác trung bình hai đầu mút là 1/2.');
  q(93,'HR','Bể đủ lớn có sẵn 40 L. Nước vào với lưu lượng $6 + 2t$ L/phút và ra đều 3 L/phút.','Sau 5 phút có bao nhiêu lít trong bể?',80,
    '$0 ≤ t ≤ 5$, bể không cạn.','Dùng lưu lượng thuần $3 + 2t$.','$Q(5) = 40 + ∫[0;5] (3 + 2t) dt = 40 + 15 + 25 = 80$ L.','Trung bình mỗi phút tăng 8 L. 5 phút tăng 40 L.');
  q(94,'HR','Nhiệt độ trong phòng sau t giờ là $T(t) = 20 + t²$ độ C.','Nhiệt độ trung bình trong 3 giờ đầu là bao nhiêu độ C?',23,
    '$0 ≤ t ≤ 3$.','Lấy tích phân rồi chia thời gian.','$∫[0;3] (20 + t²) dt = 60 + 9 = 69$. Trung bình $69/3 = 23$ độ C.','Kết quả giữa 20 và 29. Trung bình hai đầu mút 24,5 không đúng cho parabol.','temp');
  q(95,'HR','Chi phí biên $C′(x) = 10 + 0,2x$ nghìn đồng/sản phẩm.','Tăng sản lượng từ 10 lên 20 sản phẩm làm chi phí tăng 130 nghìn đồng.',true,
    'Dùng mô hình liên tục trên $[10,20]$.','Lấy hiệu chi phí, không tính lại phần cố định.','$∫[10;20] (10 + 0,2x) dx = 100 + 0,1(400 − 100) = 130$.','Chi phí biên trung bình 13 nghìn đồng nhân 10 sản phẩm.');
  q(96,'VR','Bể dung tích 90 L có 30 L nước. Từ lúc mở van, nước vào với tốc độ $4 + 2t$ L/phút, không có dòng ra.','Sau bao nhiêu phút bể vừa đầy?',6,
    '$t ≥ 0$, cần thêm 60 L.','Giải phương trình lượng nước tăng thêm bằng phần còn trống.','$∫[0;t] (4 + 2u) du = 4t + t² = 60$. Suy ra $(t − 6)(t + 10) = 0$, chọn $t = 6$.','$30 + 24 + 36 = 90$ L. Lưu lượng dương nên đây là lần đầy đầu tiên.');
  q(97,'VR','Công suất máy trong 30 phút đầu là $P(t) = 3 + 0,1t$ kW với t tính bằng phút. Giá điện cố định 2 000 đồng/kWh.','Tiền điện cho 30 phút đó bằng bao nhiêu nghìn đồng?',4.5,
    'Cần đổi phút sang giờ.','Tích phân theo phút rồi chia 60 để được kWh.','$E = (3 · 30 + 0,05 · 30²)/60 = 135/60 = 2,25$ kWh. Tiền là $2,25 · 2 = 4,5$ nghìn đồng.','Công suất trung bình 4,5 kW trong nửa giờ.','power');
  q(98,'VR','Trong 2 giờ đầu, nước chảy vào với lưu lượng $3t$ m³/h. Từ giờ thứ 2 đến hết giờ thứ 5, lưu lượng giảm đều từ 6 về 0 m³/h. Cùng lúc, nước ra đều 1 m³/h suốt 5 giờ. Ban đầu bể có 8 m³.','Cuối giờ thứ 5, bể có bao nhiêu m³ nước?',18,
    '$0 ≤ t ≤ 5$, bể đủ lớn, không cạn.','Cộng hai tam giác lưu lượng vào rồi trừ lượng ra.','Trong 2 giờ đầu vào $2 · 6/2 = 6$ m³. Ba giờ tiếp vào $3 · 6/2 = 9$ m³. Còn $8 + 6 + 9 − 5 = 18$ m³.','Tổng vào 15 m³, ra 5 m³, tăng ròng 10 m³.','inflow');
  // 10. Mở rộng
  q(101,'BL','Đặt $u = x² + 3$.','Vi phân $du$ bằng',
    ['A','$2x dx$','$x dx$','$2 dx$','$(x² + 3) dx$'],
    'Hàm đa thức khả vi.','Dùng $du = u′ dx$.','Đạo hàm của $x² + 3$ là $2x$, vậy $du = 2x dx$.','Hằng số 3 có đạo hàm bằng 0.');
  q(102,'BL','Cho $u, v$ khả vi liên tục.','Công thức từng phần là $∫ u dv = uv + ∫ v du$.',false,
    'Trên một khoảng.','Xuất phát từ vi phân của tích.','$d(uv) = u dv + v du$. Chuyển vế trước khi tích phân nên phải có dấu trừ.','Đạo hàm biểu thức dùng dấu cộng sẽ thừa $2u′v$.');
  q(103,'HT','Đặt $u = 5 − 2x$ trong một tích phân có cận từ 1 đến 3.','Cận mới theo đúng thứ tự ban đầu là',
    ['D','$1, 3$','$−1, 3$','$3, 1$','$3, −1$'],
    'Giữ chiều của phép thế.','Thế từng đầu mút vào u.','$u(1) = 3$, $u(3) = −1$. Cận trên mới có thể nhỏ hơn cận dưới.','Nếu muốn đảo lại thì thêm dấu trừ.');
  q(104,'HT','Cho $I = ∫[0;2] {2x|x² + 1} dx$.','Chọn kết quả.',
    ['C','$ln 4$','$2 ln 5$','$ln 5$','$1/5$'],
    '$x² + 1 > 0$.','Đặt mẫu là u, nhận ra đạo hàm ở tử.','$du = 2x dx$. Cận mới 1 và 5. $I = ∫[1;5] {1|u} du = ln 5$.','Đạo hàm $ln(x² + 1)$ là biểu thức đề bài.');
  q(105,'HT','Xét $∫ x cos x dx$.','Một nguyên hàm là',
    ['B','$x sin x − cos x$','$x sin x + cos x$','$−x sin x + cos x$','$x² sin x/2$'],
    'Dùng radian.','Đặt $u = x$, $dv = cos x dx$.','Với $du = dx$, $v = sin x$, ta được $x sin x − ∫ sin x dx = x sin x + cos x + C$.','Đạo hàm cho $sin x + x cos x − sin x = x cos x$.');
  q(106,'VT','Cho $I = ∫[1;e] ln x dx$.','Tính I.',1,
    'Đoạn nằm hoàn toàn bên phải 0.','Chọn $u = ln x$, $dv = dx$.','$v = x$, $du = dx/x$. Suy ra $I = e ln e − ln 1 − (e − 1) = 1$.','Vì $0 ≤ ln x ≤ 1$ nên $0 ≤ I ≤ e − 1$.');
  q(107,'VT','Cho $I = ∫[0;1] x² eˣ dx$.','Tính $I − e$.',-2,
    'Đa thức nhân hàm mũ liên tục.','Dùng từng phần hai lần, mỗi lần hạ bậc x.','$I = e − 2∫[0;1] xeˣ dx$. Tích phân còn lại bằng $e − (e − 1) = 1$. Do đó $I − e = −2$.','Một nguyên hàm là $(x² − 2x + 2)eˣ$. Hiệu hai đầu là $e − 2$.');
  q(108,'VT','Cho $I = ∫[0;π/2] sin³ x cos x dx$.','Tính $100I$.',25,
    'Góc tính bằng radian.','Đặt $u = sin x$, $du = cos x dx$.','Cận mới là 0 và 1. $I = ∫[0;1] u³ du = 1/4$ nên $100I = 25$.','Đạo hàm $sin⁴ x/4$ bằng $sin³ x cos x$.');
  // Mỗi câu có đồ thị trong đề hoặc sơ đồ biến đổi ẩn đến khi học sinh mở lời giải.
  const sketches = {
    11:['F(x) = x²','Đạo hàm','f(x) = 2x'],
    12:['F(x) − 8','F′(x) − 0','f(x)'],
    13:['7','Nhân với x','7x + C'],
    14:['x < 0','0 bị loại','x > 0','ln(−x) + C₁','ln x + C₂'],
    15:['x³ − 4x + 1','3x² − 4','f(2) = 8'],
    16:['F′ = G′','(F − G)′ = 0','F − G = C'],
    17:['3a = 6, 2b = −8','a = 2, b = −4','2a − b = 8'],
    18:['F′ − 2G′ = 0','F − 2G = C','C = 1 − 6'],
    21:['√x = x^{1/2}','{x^{3/2}|3/2}','{2|3}x^{3/2} + C'],
    22:['cot x','Đạo hàm','−1/sin² x'],
    23:['aˣ','Chia cho ln a','{aˣ|ln a} + C'],
    24:['{x² + 1|x}','x + 1/x','x²/2 + ln(−x) + C'],
    25:['2sin x − 3cos x + C','x = 0, C = 3','x = π, F(π) = 6'],
    26:['4x^{−2}','−4/x + C','−4/x + 7'],
    27:['sin² x','{1 − cos 2x|2}','x/2 − sin(2x)/4 + C'],
    28:['(x + 1)²/x','x + 2 + 1/x','x²/2 + 2x + ln x + C'],
    31:['F(ax + b)','Đạo hàm','a f(ax + b)'],
    32:['e^{−2x}','Chia cho −2','−e^{−2x}/2 + C'],
    33:['3 ln(2x + 1)','Đạo hàm','6/(2x + 1)'],
    34:['(2, 7)','2 · 2² − 3 · 2 + C = 7','C = F(0) = 5'],
    35:['6cos(3x)','2sin(3x) + C','C = 4'],
    36:['12 cm','+ (3² + 3) cm','24 cm'],
    37:['F(3) − F(1)','4a + 4 = 12','a = 2'],
    38:['(2x − 1)³','(2x − 1)⁴/8 + C','ΔF = 80/8'],
    41:['a','∫[a;b] f(x) dx','b','F(a)','F(b)'],
    42:['a = 2','Đoạn dài 0','b = 2'],
    43:['1 đến 5','Đảo cận','5 đến 1','−3','3'],
    44:['F(−1) = 1','4 − 1 = 3','F(2) = 4'],
    45:['F(0) = −2','−1 − (−2) = 1','F(π/2) = −1'],
    46:['−1','0 bị loại','1','1/x < 0','1/x > 0'],
    47:['m² + m − 12 = 0','(m − 3)(m + 4) = 0','m > 0 ⇒ m = 3'],
    48:['2 ln a − 2 ln 1','2 ln a = 6','ln a = 3'],
    51:['f = g = x','1/3 ≠ 1/4','Mệnh đề sai'],
    52:['0','3','7','+2','+5'],
    53:['−3','0','3','−I','+I'],
    54:['2 · 5 + 3 · (−2)','10 − 6 − 3','1'],
    57:['x từ 0 đến 4','u = 4 − x','u từ 4 đến 0'],
    58:['2 ≤ f ≤ 5','Đoạn dài 3','6 ≤ I ≤ 15'],
    61:['Trên · y = 0','Dưới · y = f(x)','Cao · −f(x)'],
    62:['Đường trên f','Đường dưới g','Dải cao f − g'],
    67:['S = 8','m³ = 8/8','m = 1'],
    71:['A(x) · Δx','Cộng các lát','V = ∫[a;b] A(x) dx'],
    72:['d','r = d/2','A = πd²/4'],
    74:['s = 2√x','A = √3 · s²/4','V = 2√3'],
    78:['s = 1 + h/2','A = s²','V = ∫[0;3] A(h) dh'],
    81:['v(t)','Tốc độ |v(t)|','∫[0;5] |v(t)| dt'],
    82:['0 s','2 s','4 s','−2 m','+2 m'],
    84:['4 m/s','+9 m/s','13 m/s'],
    91:['L/phút','× phút','L'],
    92:['∫[a;b] f dx','Chia cho b − a','Giá trị trung bình'],
    93:['40 L','+55 L − 15 L','80 L'],
    95:['10 sản phẩm','+130 nghìn đồng','20 sản phẩm'],
    96:['Cần thêm 60 L','4t + t² = 60','t = 6 phút'],
    101:['u = x² + 3','u′ = 2x','du = 2x dx'],
    102:['d(uv)','u dv + v du','u dv = d(uv) − v du'],
    103:['x = 1','u = 5 − 2x','x = 3','u = 3','u = −1'],
    104:['1 ≤ x² + 1 ≤ 5','∫[1;5] {1|u} du','ln 5'],
    105:['u = x, dv = cos x dx','x sin x − ∫ sin x dx','x sin x + cos x + C'],
    106:['u = ln x, dv = dx','e − ∫[1;e] 1 dx','e − (e − 1) = 1'],
    107:['x²eˣ','I = e − 2∫[0;1] xeˣ dx','I = e − 2'],
    108:['u = sin x','∫[0;1] u³ du','100 · 1/4 = 25']
  };
  bank.forEach(item=>{ item.sketch=sketches[item.id]; });
  window.CALC_BANK = bank;
})();
