/* Toán 12, chương IV. Công thức dùng $…$, ∫[cận dưới;cận trên], {tử|mẫu}, ^{số mũ}.
 * Ví dụ gồm dữ kiện, yêu cầu, hai dự đoán, chỉ số đúng, điều kiện, ý tưởng, biến đổi, kiểm chứng.
 */
window.CALC_LESSONS = [
  {
    group:'Nguyên hàm', short:'Họ nguyên hàm', title:'Vì sao cần cộng C?',
    lead:'Đạo hàm cho biết một đại lượng thay đổi nhanh thế nào. Tìm nguyên hàm là đi ngược lại, từ tốc độ thay đổi tìm về hàm ban đầu.',
    key:'F′(x) = f(x)  ⇔  ∫ f(x) dx = F(x) + C',
    explain:'Chẳng hạn, $x²$, $x² + 2$ và $x² − 3$ đều có đạo hàm $2x$. Trên cùng một khoảng, hai nguyên hàm chỉ khác nhau một hằng số.',
    how:['Xác định khoảng đang xét. Nếu đề cho sẵn đáp án $F$, lấy đạo hàm từng đáp án.','So sánh $F′(x)$ với $f(x)$ trên cả khoảng. Trùng nhau tại một điểm chưa đủ.','Đề hỏi một nguyên hàm thì chọn một giá trị $C$. Đề hỏi họ nguyên hàm thì giữ $+ C$, với $C ∈ ℝ$.'],
    trap:'Hàm $1/x$ có hai khoảng xác định. Hằng số trên khoảng âm có thể khác hằng số trên khoảng dương.',
    formulas:[
      ['Định nghĩa','∫ f(x) dx = F(x) + C','F′ = f trên một khoảng. Mọi hàm liên tục trên khoảng đều có nguyên hàm ở đó.'],
      ['Hàm hằng','∫ k dx = kx + C','Khi k = 0, kết quả là họ hằng số C.'],
      ['Tổng và hiệu','∫ (f ± g) dx = F ± G + C','F′ = f, G′ = g. Gộp các hằng số thành một C.'],
      ['Nhân với hằng số','∫ k f(x) dx = kF(x) + C','k cố định, F′ = f. Không dùng quy tắc này để tách hai hàm nhân nhau.']
    ],
    examples:[
      ['Cho $f(x) = 3x²$.','Hàm nào là một nguyên hàm?',['$x³ + 7$','$6x$'],0,'Xét trên ℝ.','Kiểm tra bằng đạo hàm.','$(x³ + 7)′ = 3x²$ còn $(6x)′ = 6$.','Chọn $x³ + 7$. Số 7 biến mất khi lấy đạo hàm.'],
      ['Biết $F′ = G′$ trên ℝ và $F(0) − G(0) = 5$.','Tìm $F(2) − G(2)$.',['$0$','$5$'],1,'Hai hàm khả vi trên cùng một khoảng.','Đặt $H = F − G$.','$H′ = 0$ nên $H$ là hằng số. Ta có $H(0) = 5$.','$H(2) = 5$. Hai đồ thị cách nhau 5 đơn vị theo phương thẳng đứng.']
    ]
  },
  {
    group:'Nguyên hàm', short:'Hàm sơ cấp', title:'Chọn đúng công thức',
    lead:'Đưa từng hạng tử về lũy thừa, hàm mũ hoặc lượng giác. Với lũy thừa, tăng số mũ lên một rồi chia cho số mũ mới.',
    key:'∫ x^{α} dx = {x^{α+1}|α + 1} + C   (α ≠ −1)',
    explain:'Nếu số mũ là $−1$, phép chia trên vô nghĩa. Khi đó dùng $∫ {1|x} dx = ln|x| + C$ trên từng khoảng không chứa 0.',
    how:['Viết $√x = x^{1/2}$, $1/x² = x^{−2}$. Khai triển hoặc chia đa thức nếu cần.','Phân biệt $xⁿ$ với $aˣ$. Biến ở số mũ thì khi lấy nguyên hàm phải chia cho $ln a$.','Với lượng giác, kiểm tra dấu bằng đạo hàm của $cos x$ và $cot x$. Đo góc bằng radian.'],
    trap:'$−cos x$ có đạo hàm $sin x$. Còn $cos x$ có đạo hàm $−sin x$.',
    formulas:[
      ['Lũy thừa','∫ x^{α} dx = {x^{α+1}|α + 1} + C','α ≠ −1. Dùng trên x > 0 với số mũ thực bất kỳ, hoặc khoảng thích hợp khi lũy thừa xác định.'],
      ['Căn bậc hai','∫ √x dx = {2|3} x^{3/2} + C','x > 0. Với 1/√x, nguyên hàm là 2√x + C.'],
      ['Nghịch đảo','∫ {1|x} dx = ln|x| + C','x khác 0. Trên x < 0, viết ln(−x).'],
      ['Mũ tự nhiên','∫ eˣ dx = eˣ + C','Đạo hàm và nguyên hàm cơ bản có cùng phần eˣ.'],
      ['Mũ cơ số a','∫ aˣ dx = {aˣ|ln a} + C','a > 0 và a ≠ 1. Với a = 1, tích phân hàm hằng 1.'],
      ['Sin','∫ sin x dx = −cos x + C','Đối số lượng giác tính theo radian.'],
      ['Cos','∫ cos x dx = sin x + C','Lấy đạo hàm sin x để kiểm tra.'],
      ['Tan','∫ {1|cos² x} dx = tan x + C','Trên mỗi khoảng cos x ≠ 0.'],
      ['Cot','∫ {1|sin² x} dx = −cot x + C','Trên mỗi khoảng sin x ≠ 0.'],
      ['Hạ bậc','sin² x = {1 − cos 2x|2} ,  cos² x = {1 + cos 2x|2}','Đưa về tổng trước khi lấy nguyên hàm.']
    ],
    examples:[
      ['Cho $f(x) = 3√x − 2/x$.','Chọn một nguyên hàm.',['$2x^{3/2} − 2 ln x$','$6√x − 2 ln x$'],0,'$x > 0$.','Tách hai hạng tử, nhận ra hai số mũ $1/2$ và $−1$.','$3∫ x^{1/2} dx − 2∫ {1|x} dx = 2x^{3/2} − 2 ln x + C$.','Đạo hàm của $2x^{3/2}$ bằng $3√x$.'],
      ['Cho $f(x) = eˣ + 2 sin x$.','Chọn một nguyên hàm.',['$eˣ + 2 cos x$','$eˣ − 2 cos x$'],1,'Hàm số liên tục trên ℝ.','Giữ nguyên $eˣ$ và nhớ dấu khi tích phân sin.','$∫ f(x) dx = eˣ − 2 cos x + C$.','$(−2 cos x)′ = 2 sin x$.']
    ]
  },
  {
    group:'Nguyên hàm', short:'Hàm hợp và tìm C', title:'Nhìn hàm bên trong, tìm hằng số',
    lead:'Gặp biểu thức $ax + b$, hãy nghĩ đến quy tắc dây chuyền khi đạo hàm. Hệ số $a$ xuất hiện khi đạo hàm nên ta chia cho $a$ khi tìm nguyên hàm.',
    key:'∫ f(ax + b) dx = {F(ax + b)|a} + C',
    explain:'Ở đây $F′ = f$, $a ≠ 0$. Khi đề cho một điểm trên đồ thị, thay cả hai tọa độ vào họ nguyên hàm để tìm $C$.',
    how:['Nhận dạng phần bên trong $u(x)$. So hệ số đi kèm với $u′(x)$.','Viết họ nguyên hàm $G(x) + C$. Đạo hàm lại một lần để rà hệ số.','Nếu $F(x₀) = y₀$ thì $C = y₀ − G(x₀)$. Thế vào rồi mới tính giá trị khác.'],
    trap:'Điểm $(x₀, y₀)$ thuộc đồ thị $F$ cho $F(x₀) = y₀$. Không thay $x₀$ vào $F′$ để tìm $C$.',
    formulas:[
      ['Hàm hợp tuyến tính','∫ f(ax + b) dx = {F(ax + b)|a} + C','a ≠ 0, F′ = f. Xét trên khoảng hàm hợp xác định.'],
      ['Mũ tuyến tính','∫ e^{ax+b} dx = {e^{ax+b}|a} + C','a ≠ 0. Với cơ số d > 0, d ≠ 1 thì chia cho a ln d.'],
      ['Mẫu tuyến tính','∫ {1|ax + b} dx = {ln∣ax + b∣|a} + C','a ≠ 0, ax + b ≠ 0 trên khoảng xét.'],
      ['Sin hàm hợp','∫ sin(ax + b) dx = −{cos(ax + b)|a} + C','a ≠ 0. Với cos(ax + b), kết quả là sin(ax + b)/a + C.'],
      ['Điều kiện ban đầu','F(x) = G(x) + y₀ − G(x₀)','G′ = F′, biết F(x₀) = y₀ trên cùng một khoảng.']
    ],
    examples:[
      ['Cho $F′(x) = 6x − 4$, $F(1) = 5$.','Tìm $F(2)$.',['$10$','$9$'],0,'Trên ℝ.','Lấy nguyên hàm rồi dùng dữ kiện tại 1.','$F(x) = 3x² − 4x + C$. Từ $3 − 4 + C = 5$ suy ra $C = 6$.','$F(2) = 12 − 8 + 6 = 10$. Thay lại $x = 1$ được 5.'],
      ['Xét $f(x) = cos(3x + 1)$.','Chọn hệ số của $sin(3x + 1)$ trong nguyên hàm.',['$3$','$1/3$'],1,'Hệ số của $x$ khác 0.','Đặt nguyên hàm dạng $k sin(3x + 1) + C$.','Đạo hàm được $3k cos(3x + 1)$ nên $3k = 1$.','Chọn $k = 1/3$ để triệt tiêu hệ số 3.']
    ]
  },
  {
    group:'Tích phân', short:'Cận và dấu', title:'Tính độ thay đổi trên một đoạn',
    lead:'Hãy hình dung mỗi dải rất mỏng có bề rộng $dx$ và chiều cao có dấu $f(x)$. Cộng các dải từ trái sang phải, phần dưới trục hoành mang dấu âm.',
    key:'∫[a;b] f(x) dx = F(b) − F(a)',
    explain:'Đây là công thức Newton – Leibniz với $F′ = f$, $f$ liên tục trên đoạn xét. Khi lấy hiệu, hai hằng số $C$ tự triệt tiêu.',
    how:['Đọc đúng cận dưới, cận trên. Kiểm tra điểm gián đoạn như mẫu bằng 0.','Tìm một nguyên hàm $F$. Ký hiệu $[F(x)]$ kèm hai cận có nghĩa là thay cận trên rồi trừ cận dưới.','Đặt ngoặc quanh toàn bộ giá trị tại cận dưới. Kiểm tra dấu bằng đồ thị, nhất là khi cận đảo.'],
    trap:'Không dùng công thức này xuyên qua điểm không xác định. Chẳng hạn $∫[−1;1] {1|x} dx$ không tồn tại theo nghĩa tích phân thông thường.',
    formulas:[
      ['Newton – Leibniz','∫[a;b] f(x) dx = F(b) − F(a)','f liên tục, F′ = f. Đổi tên x thành t ở cả hàm và vi phân không đổi kết quả.'],
      ['Cận trùng','∫[a;a] f(x) dx = 0','Độ dài đoạn bằng 0.'],
      ['Đảo cận','∫[b;a] f(x) dx = −∫[a;b] f(x) dx','Đổi thứ tự cận đúng một lần thì đổi dấu.'],
      ['Khôi phục giá trị','F(b) = F(a) + ∫[a;b] F′(x) dx','F′ liên tục. Giá trị cuối bằng giá trị đầu cộng biến thiên.'],
      ['So sánh','∫[a;b] f(x) dx ≤ ∫[a;b] g(x) dx','a ≤ b, f ≤ g trên cả đoạn. Nếu m ≤ f ≤ M thì tích phân nằm giữa m(b−a) và M(b−a).']
    ],
    examples:[
      ['Xét $I = ∫[1;3] (2x − 1) dx$.','Chọn giá trị của I.',['$6$','$7$'],0,'Hàm đa thức liên tục trên $[1,3]$.','Lấy $F(x) = x² − x$.','$I = (9 − 3) − (1 − 1) = 6$.','Hình thang có hai đáy 1 và 5, chiều cao 2 nên diện tích cũng bằng 6.'],
      ['Cho $∫[0;4] f(x) dx = 7$.','Tìm $∫[4;0] f(t) dt$.',['$7$','$−7$'],1,'$f$ liên tục trên $[0,4]$.','Đổi tên biến tích phân rồi xét cận.','$∫[4;0] f(t) dt = −∫[0;4] f(t) dt = −7$.','Đảo cận lần nữa phải trở về 7.']
    ]
  },
  {
    group:'Tích phân', short:'Tách đoạn và đồ thị', title:'Tách tại nơi quy luật thay đổi',
    lead:'Nhiều bài chỉ cho diện tích, tích phân con hoặc đồ thị của đạo hàm. Hãy đánh dấu các mốc trên một trục trước khi tính.',
    key:'∫[a;b] f dx = ∫[a;c] f dx + ∫[c;b] f dx',
    explain:'Mỗi đoạn có thể dùng một công thức khác nhau. Nếu biết đồ thị $F′$, tổng diện tích có dấu chính là $F(b) − F(a)$.',
    how:['Đánh dấu đầu mút, điểm đổi công thức, nghiệm làm đổi dấu và mốc đã biết.','Tách tổng và hệ số. Trên mỗi đoạn thẳng, tính diện tích tam giác hoặc hình thang rồi gắn dấu.','Với cận đối xứng, thử so sánh $f(−x)$ với $f(x)$. Kiểm tra tính liên tục trước khi dùng đối xứng.'],
    trap:'Tích phân của tích hai hàm thường khác tích hai tích phân. Ví dụ $∫[0;1] x² dx = 1/3$ còn bình phương của $∫[0;1] x dx$ bằng $1/4$.',
    formulas:[
      ['Tuyến tính','∫[a;b] (kf + hg) dx = k∫[a;b] f dx + h∫[a;b] g dx','k, h là hằng số. Nhớ tích phân của k bằng k(b − a).'],
      ['Cộng đoạn','∫[a;b] f dx = ∫[a;c] f dx + ∫[c;b] f dx','Hàm liên tục trên khoảng chứa cả ba mốc. Có thể đưa các tích phân về cùng chiều.'],
      ['Hàm chẵn','∫[−a;a] f(x) dx = 2∫[0;a] f(x) dx','a > 0, f liên tục và f(−x) = f(x).'],
      ['Hàm lẻ','∫[−a;a] f(x) dx = 0','a > 0, f liên tục và f(−x) = −f(x).'],
      ['Đọc đồ thị','∫[a;b] f dx = S₊ − S₋','a < b. S₊ và S₋ là hai diện tích không âm ở trên và dưới trục hoành.']
    ],
    examples:[
      ['Cho $∫[0;5] f dx = 9$, $∫[0;2] f dx = 4$.','Tìm $∫[2;5] (2f − 1) dx$.',['$9$','$7$'],1,'$f$ liên tục trên $[0,5]$.','Tách tại 2 rồi tính riêng phần hằng số.','$∫[2;5] f dx = 9 − 4 = 5$. Vậy $2 · 5 − (5 − 2) = 7$.','Số 1 được cộng trên đoạn dài 3 nên phải trừ 3.'],
      ['Cho $f(x) = x$ khi $0 ≤ x ≤ 1$ và $f(x) = 2 − x$ khi $1 < x ≤ 2$.','Tính $∫[0;2] f(x) dx$.',['$1$','$2$'],0,'Hai nhánh cùng cho giá trị 1 tại chỗ nối theo giới hạn.','Tách đoạn tại 1.','$∫[0;1] x dx + ∫[1;2] (2 − x) dx = 1/2 + 1/2 = 1$.','Tam giác có đáy 2, chiều cao 1.']
    ]
  },
  {
    group:'Hình học', short:'Diện tích hình phẳng', title:'Chiều cao là khoảng cách giữa hai đường',
    lead:'Cắt miền thành các dải thẳng đứng. Mỗi dải cao bằng tung độ đường trên trừ tung độ đường dưới, dù cả hai đường đều ở dưới trục hoành.',
    key:'S = ∫[a;b] |f(x) − g(x)| dx',
    explain:'Với $a < b$, giải $f(x) = g(x)$ để tìm các mốc cần xét. Nếu đường dưới là trục hoành, thay $g(x) = 0$.',
    how:['Vẽ phác hai đường. Chỉ lấy các giao điểm trong đoạn và nhớ hai biên đề cho.','Chọn một giá trị thử giữa hai mốc liên tiếp để xếp trên – dưới.','Tính từng tích phân trên trừ dưới, cộng các phần. Với chi phí, nhân đơn giá sau khi đổi về cùng đơn vị.'],
    trap:'$|∫ f dx|$ lấy trị tuyệt đối sau khi đã triệt tiêu các phần trái dấu. Muốn đo diện tích với trục hoành, đặt trị tuyệt đối bên trong tích phân.',
    formulas:[
      ['Miền với trục Ox','S = ∫[a;b] |f(x)| dx','a < b. Nếu f ≤ 0 trên cả đoạn thì lấy đối của tích phân f.'],
      ['Hai đồ thị','S = ∫[a;b] |f(x) − g(x)| dx','a < b. Đổi thứ tự phép trừ ở nơi hai đường đổi vị trí.'],
      ['Vòm parabol','S = {2|3} B H','Riêng miền giữa cung parabol đối xứng trục đứng và đáy ngang dài B, cao H. Có thể được kiểm tra bằng tích phân.']
    ],
    examples:[
      ['Miền giữa $y = x$ và $y = x²$.','Tính diện tích miền kín.',['$1/6$','$1/3$'],0,'$x = x²$ cho $x = 0, 1$.','Ở $x = 1/2$, đường thẳng nằm trên parabol.','$S = ∫[0;1] (x − x²) dx = 1/2 − 1/3 = 1/6$.','Miền nằm trong tam giác diện tích $1/2$ nên kết quả hợp lý.'],
      ['Cổng có biên trên $y = 4 − x²$ (m), nền $y = 0$.','Tìm diện tích phần mở theo m².',['$16$','$32/3$'],1,'Hai chân cổng tại $x = ±2$.','Dùng đối xứng qua trục tung.','$S = 2∫[0;2] (4 − x²) dx = 2(8 − 8/3) = 32/3$.','Diện tích bằng $2/3$ diện tích hình chữ nhật $4 × 4$.']
    ]
  },
  {
    group:'Hình học', short:'Thể tích và khối xoay', title:'Từ một lát cắt đến cả khối',
    lead:'Lát cắt vuông góc với trục $Ox$ tại $x$ có diện tích $A(x)$. Nhân với độ dày rất nhỏ $dx$ rồi cộng các lát để tìm thể tích.',
    key:'V = ∫[a;b] A(x) dx',
    explain:'Khi quay miền giữa $y = f(x)$ và trục $Ox$ quanh chính trục đó, mỗi lát là một hình tròn bán kính $|f(x)|$ nên $A(x) = π f²(x)$.',
    how:['Xác định trục cắt, hai mốc giới hạn, đơn vị và hình dạng mặt cắt.','Viết diện tích lát. Hình vuông cạnh $s$ cho $s²$. Hình tròn đường kính $d$ cho $πd²/4$.','Nếu mặt cắt có lỗ, trừ diện tích lỗ. Tích phân diện tích rồi đổi đơn vị khối.'],
    trap:'Đã biết diện tích mặt cắt $A(x)$ thì tích phân trực tiếp. Chỉ nhân với $π$ khi công thức hình học cần đến nó.',
    formulas:[
      ['Mặt cắt','V = ∫[a;b] A(x) dx','a < b, A(x) liên tục, không âm. Với tam giác đều cạnh s, A = √3 · s²/4.'],
      ['Quay quanh Ox','V = π∫[a;b] f²(x) dx','Miền giữa đồ thị và Ox. Bình phương chiều dài bán kính trước khi tính tích phân.'],
      ['Vành khăn','V = π∫[a;b] (R² − r²) dx','Bán kính ngoài R ≥ r ≥ 0, đo từ trục quay. Nếu miền cắt trục quay, xét lại từng lát, có thể r = 0.'],
      ['Quay quanh Oy','V = π∫[c;d] g²(y) dy','Miền giữa x = g(y) và Oy, giới hạn c < d theo biến y.'],
      ['Đơn vị thể tích','1 m³ = 1 000 dm³ = 1 000 L','1 cm³ = 1 mL. Mọi kích thước phải cùng đơn vị trước khi tính.']
    ],
    examples:[
      ['Quay miền dưới $y = √x$ trên $[0,4]$ quanh $Ox$.','Thể tích bằng bao nhiêu?',['$8π$','$16π$'],0,'$x ≥ 0$, bán kính $√x$.','Lát tròn có diện tích $π(√x)²$.','$V = π∫[0;4] x dx = π · 4²/2 = 8π$.','Bằng nửa thể tích hình trụ bán kính 2 và cao 4.'],
      ['Mặt cắt vuông góc $Ox$ là hình vuông cạnh $x + 1$ cm với $0 ≤ x ≤ 2$ (cm).','Tìm thể tích theo cm³.',['$4$','$26/3$'],1,'Cạnh dương trên đoạn đã cho.','Bình phương cạnh để tính diện tích.','$V = ∫[0;2] (x + 1)² dx = (3³ − 1³)/3 = 26/3$.','Thể tích nằm giữa $1² · 2$ và $3² · 2$ cm³.']
    ]
  },
  {
    group:'Thực tế', short:'Chuyển động', title:'Vật đi bao xa và dừng ở đâu?',
    lead:'Đồ thị vận tốc cho biết chiều chuyển động. Khi vật quay lại, tọa độ có thể giảm trong khi tổng quãng đường vẫn tăng.',
    key:'Δs = ∫[a;b] v(t) dt    ·    L = ∫[a;b] |v(t)| dt',
    explain:'Với $a < b$, độ dịch chuyển $Δs$ có dấu. Quãng đường $L$ đo tổng độ dài hành trình. Cộng tọa độ ban đầu vào độ dịch chuyển để có tọa độ cuối.',
    how:['Chọn chiều dương và gốc thời gian. Nếu biết gia tốc, tích phân để tìm vận tốc rồi dùng $v(0)$.','Giải $v(t) = 0$ và xét dấu. Bài phanh đến khi dừng chỉ tính đến thời điểm dừng đầu tiên.','Tích phân $v$ cho độ dịch chuyển, tích phân tốc độ $|v|$ cho quãng đường. Giữ thời gian và vận tốc cùng hệ đơn vị.'],
    trap:'$v(t) = 0$ tại một thời điểm chưa chắc vật đổi chiều. Kiểm tra dấu vận tốc ở cả hai phía.',
    formulas:[
      ['Gia tốc','v(t) = v₀ + ∫[0;t] a(u) du','v₀ là vận tốc ban đầu. Nếu gia tốc có đơn vị m/s², tích phân theo giây cho m/s.'],
      ['Tọa độ','s(t) = s₀ + ∫[0;t] v(u) du','Chuyển động thẳng, cùng chiều dương đã chọn.'],
      ['Quãng đường','L = ∫[a;b] |v(t)| dt','a < b. Luôn có L ≥ |s(b) − s(a)|.'],
      ['Tốc độ trung bình','v_{tb} = {L|b − a}','a < b. Vận tốc trung bình dùng độ dịch chuyển thay cho L.']
    ],
    examples:[
      ['Vật có $v(t) = t − 2$ m/s trong 4 giây đầu.','Tính quãng đường theo mét.',['$0$','$4$'],1,'$0 ≤ t ≤ 4$, đổi chiều ở $t = 2$.','Cộng diện tích hai tam giác không âm.','$L = ∫[0;2] (2 − t) dt + ∫[2;4] (t − 2) dt = 2 + 2 = 4$.','Độ dịch chuyển bằng 0. Vật đi 2 m rồi quay lại 2 m.'],
      ['Xe chạy 15 m/s, sau đó phanh với gia tốc $−3$ m/s² cho tới khi dừng.','Xe đi thêm bao nhiêu mét?',['$37,5$','$75$'],0,'Chọn chiều xe chạy là dương, bắt đầu phanh tại $t = 0$.','$v(t) = 15 − 3t$. Tìm mốc $v = 0$.','Xe dừng ở giây 5. $L = ∫[0;5] (15 − 3t) dt = 75 − 37,5 = 37,5$.','Vận tốc giảm đều nên trung bình là 7,5 m/s. Trong 5 s xe đi 37,5 m.']
    ]
  },
  {
    group:'Thực tế', short:'Lưu lượng và chi phí', title:'Từ tốc độ thay đổi đến tổng lượng',
    lead:'Lưu lượng đo bằng lít mỗi phút. Tích phân theo phút cho lượng nước thay đổi, rồi mới cộng lượng có sẵn trong bể.',
    key:'Q(b) = Q(a) + ∫[a;b] r(t) dt',
    explain:'$r(t) = Q′(t)$ là tốc độ thay đổi thuần. Cùng ý tưởng này, tích phân chi phí biên theo sản lượng cho phần chi phí tăng thêm.',
    how:['Gạch dưới đơn vị có chữ “mỗi” hoặc dấu “/”. Xác định đề hỏi tổng lượng, mức tăng hay giá trị trung bình.','Dòng vào mang dấu cộng, dòng ra mang dấu trừ. Nếu hàm thay đổi theo giai đoạn, chia đoạn thời gian.','Cộng lượng ban đầu khi cần. So với dung tích, thời gian và đơn vị. Chỉ làm tròn ở bước cuối.'],
    trap:'Tích phân công suất kW theo giờ ra năng lượng kWh. Nếu thời gian là phút thì phải đổi sang giờ hoặc chia kết quả cho 60.',
    formulas:[
      ['Lưu lượng','ΔQ = ∫[a;b] (r_{vào} − r_{ra}) dt','Chưa tràn hoặc cạn. Dùng cùng đơn vị thời gian cho cả hai dòng.'],
      ['Chi phí biên','C(b) − C(a) = ∫[a;b] C′(q) dq','Mô hình sản lượng liên tục. C(0) là chi phí cố định.'],
      ['Giá trị trung bình','f_{tb} = {1|b − a} ∫[a;b] f(t) dt','a < b. Kiểm tra giá trị nằm giữa mức thấp nhất và cao nhất của f.'],
      ['Điện năng','E = ∫[a;b] P(t) dt','P tính bằng kW, t tính bằng giờ thì E tính bằng kWh.']
    ],
    examples:[
      ['Bể có 30 L, dòng vào $4 + t$ L/phút, dòng ra 2 L/phút.','Tính lượng nước sau 4 phút.',['$46$ L','$54$ L'],0,'Bể đủ lớn, $0 ≤ t ≤ 4$.','Lưu lượng thuần là $2 + t$.','$Q(4) = 30 + ∫[0;4] (2 + t) dt = 30 + 8 + 8 = 46$ L.','Tăng trung bình 4 L/phút trong 4 phút nên tăng 16 L.'],
      ['Chi phí cố định 100 nghìn đồng. Chi phí biên $C′(q) = 2q + 5$ nghìn đồng/sản phẩm.','Tổng chi phí 10 sản phẩm, theo nghìn đồng?',['$150$','$250$'],1,'Dùng mô hình liên tục trên $[0,10]$.','Cộng phần phát sinh vào $C(0)$.','$C(10) = 100 + ∫[0;10] (2q + 5) dq = 100 + 100 + 50 = 250$.','150 nghìn đồng mới chỉ là phần tăng thêm.']
    ]
  },
  {
    group:'Mở rộng', short:'Đổi biến và từng phần', title:'Khi chưa thể áp dụng bảng ngay',
    lead:'Nếu biểu thức chứa cả hàm bên trong lẫn đạo hàm của nó, thử đổi biến. Nếu một thừa số đơn giản đi sau khi đạo hàm còn thừa số kia dễ lấy nguyên hàm, thử từng phần.',
    key:'∫ u dv = uv − ∫ v du',
    explain:'Công thức từng phần xuất phát từ đạo hàm tích $(uv)′ = u′v + uv′$. Hai kỹ thuật trong bài này dành cho luyện thêm.',
    how:['Đổi biến $u = g(x)$ thì $du = g′(x)dx$. Tách hệ số để thay toàn bộ biểu thức theo biến mới.','Có cận thì đổi cả hai cận theo $u$. Với nguyên hàm, thế ngược về $x$ và thêm $C$.','Từng phần thường chọn $u$ là đa thức hoặc $ln x$. Tính $du$, lấy một nguyên hàm $v$ của $dv$ rồi thay đúng dấu trừ.'],
    trap:'Tránh dùng cận theo $x$ cho tích phân theo $u$. Nếu chọn từng phần mà tích phân mới phức tạp hơn, hãy đổi cách chọn.',
    formulas:[
      ['Đổi biến','∫ f(g(x)) g′(x) dx = F(g(x)) + C','F′ = f trên miền giá trị của g. Dùng khi g khả vi liên tục và f liên tục.'],
      ['Đổi cận','∫[a;b] f(g(x)) g′(x) dx = ∫[g(a);g(b)] f(u) du','u = g(x). Giữ nguyên thứ tự cận sau khi thay.'],
      ['Đạo hàm chia hàm','∫ {g′(x)|g(x)} dx = ln|g(x)| + C','g khả vi, không bằng 0 trên khoảng xét.'],
      ['Từng phần','∫[a;b] u v′ dx = [uv]_{a}^{b} − ∫[a;b] v u′ dx','u, v có đạo hàm liên tục. Thay cận cho cả tích uv.'],
      ['Logarit tự nhiên','∫ ln x dx = x ln x − x + C','x > 0. Chọn u = ln x, dv = dx.']
    ],
    examples:[
      ['Tính $∫[0;1] 2x (x² + 1)³ dx$.','Khi đặt $u = x² + 1$, cặp cận mới là gì?',['$0$ và $1$','$1$ và $2$'],1,'Biểu thức liên tục trên $[0,1]$.','$du = 2x dx$ nên phần còn lại là $u³$.','$u(0) = 1$, $u(1) = 2$. Do đó $∫[1;2] u³ du = (16 − 1)/4 = 15/4$.','Đạo hàm của $(x² + 1)⁴/4$ trả lại hàm ban đầu.'],
      ['Xét $∫[0;1] x eˣ dx$.','Lựa chọn nào giúp hạ bậc đa thức?',['$u = x$','$u = eˣ$'],0,'Hai hàm khả vi liên tục.','Đặt $u = x$, $dv = eˣ dx$ nên $du = dx$, $v = eˣ$.','$I = e − ∫[0;1] eˣ dx = e − (e − 1) = 1$.','Đạo hàm của $(x − 1)eˣ$ là $xeˣ$.']
    ]
  }
];
