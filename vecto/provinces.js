/* Trích dữ kiện phần III, diễn đạt và giải lại. Chỉ mở PDF khi người học chọn xem đề. */
(function () {
  'use strict';
  const {questions}=window.VectorBank;
  const exams={
    qn:{area:'Quảng Ninh',exam:'Cuối kỳ I 2026–2027',code:'0101',
      pdf: 'https://toanmath.com/toanmath-pdf/de-cuoi-hoc-ky-1-toan-12-nam-2026-2027-so-gddt-quang-ninh.pdf'
    },
    na:{area:'Nghệ An',exam:'Khảo sát và thi thử 2026',code:'0101',
      pdf: 'https://toanmath.com/toanmath-pdf/de-thi-thu-tot-nghiep-thpt-2026-mon-toan-dot-1-so-gddt-nghe-an.pdf'
    },
    hcm:{area:'TP.HCM',exam:'Đề tham khảo tốt nghiệp 2026',code:'03',
      pdf: 'https://toanmath.com/toanmath-pdf/bo-de-tham-khao-tn-thpt-nam-2026-mon-toan-so-gddt-tp-ho-chi-minh.pdf'
    },
    th:{area:'Thanh Hóa',exam:'Khảo sát lần 1 năm 2025–2026',code:'1101',
      pdf: 'https://toanmath.com/toanmath-pdf/de-khao-sat-toan-12-lan-1-nam-2025-2026-so-gddt-thanh-hoa.pdf?v=1'
    },
    hp:{area:'Hải Phòng',exam:'Khảo sát tốt nghiệp 2026',code:'0101',
      pdf: 'https://toanmath.com/toanmath-pdf/de-khao-sat-thi-tot-nghiep-thpt-2026-mon-toan-so-gddt-hai-phong.pdf?v=1'
    },
    bn:{area:'Bắc Ninh',exam:'Thi thử tốt nghiệp 2026',code:'0101',
      pdf: 'https://toanmath.com/toanmath-pdf/de-thi-thu-tot-nghiep-thpt-nam-2026-mon-toan-so-gddt-bac-ninh.pdf'
    },
    dn:{area:'Đà Nẵng',exam:'Thi thử tốt nghiệp 2025',code:'0126',
      pdf: 'https://toanmath.com/toanmath-pdf/de-thi-thu-tot-nghiep-thpt-nam-2025-mon-toan-so-gddt-da-nang.pdf'
    },
    hn:{area:'Hà Nội',exam:'Cuối kỳ I 2026–2027',code:'1205',
      pdf: 'https://toanmath.com/toanmath-pdf/de-cuoi-hoc-ky-1-toan-12-nam-2026-2027-so-gddt-ha-noi.pdf'
    }
  };
  let group;
  function attach(q,key,n,page,code=exams[key].code){
    const {area,exam,pdf}=exams[key];
    const paper=key==='hcm'?'Đề '+code+' · Cụm '+(code==='01'?1:2):'Mã '+code;
    q.source={key,area,exam,paper,n,page,url:pdf+'#page='+page};
    q.ref=area+' · III.'+n;
    q.group=group;
    questions.push(q);
  }
  function task(id,key,n,page,topic,skill,title,given,ask,field,answer,condition,hint,work,check,trap,code){
    attach({id,title,topic,skill,photo:null,level:'VD',given,ask,fields:[[field,answer]],
      condition,hint,work:work.split('|'),check,trap},key,n,page,code);
  }
  group='Cực trị trong không gian';
  task('qnphao','qn',6,4,4,'MHH','Drone lấy mẫu trên tuyến phao',
    'Mặt biển là mặt phẳng Oxy, đơn vị mét. Drone đi từ A(78; 4; 25) tới điểm M lấy mẫu, rồi bay đến B(58; 144; 9). Hai chặng đều thẳng. M phải nằm trên đường thẳng qua O và Q(60; 80; 0).',
    'Tổng quãng đường bay ngắn nhất là bao nhiêu mét? Làm tròn đến mét.',
    'Quãng đường (m)',146,
    'Vectơ đơn vị dọc tuyến là u = (0,6; 0,8; 0). Viết M = t·u với t là tọa độ có dấu, tính bằng mét. M được phép vượt qua Q.',
    'Chiếu A và B lên tuyến phao. Xoay hai tam giác vuông quanh tuyến để A, B ở hai phía trong cùng một mặt phẳng. Khi nào đường gấp khúc trở thành đoạn thẳng?',
    'Tọa độ hai chân chiếu bằng OA⃗·u = 50 và OB⃗·u = 150. Khoảng cách vuông góc tới tuyến lần lượt là √(78² + 4² + 25² − 50²) = 65 và √(58² + 144² + 9² − 150²) = 41.|Trong hình trải phẳng, chọn A′(50; 65), B′(150; −41), M(t; 0). Mọi t đều cho A′M = AM và MB′ = MB.|A′M + MB′ ≥ A′B′ = √(100² + 106²). Đoạn A′B′ cắt tuyến tại t = 50 + 100·65/106 ≈ 111,32. Vậy đạt được dấu bằng.',
    'Điểm lấy mẫu cách O khoảng 111,32 m, nằm quá Q. Độ dài tối ưu √21236 ≈ 145,73 m, làm tròn được 146 m.',
    'Phản xạ A qua cả mặt biển sẽ bỏ mất điều kiện M thuộc tuyến phao. Cũng đừng giới hạn t trong đoạn từ 0 đến 100.');
  task('nadrone','na',2,4,4,'MHH','Hai chặng bay và 40 m đi bộ',
    'Mỗi đơn vị tọa độ ứng với 100 m. Ox hướng Đông, Oy hướng Nam, Oz hướng lên. Drone bay từ A(2; 1; 1) xuống P(a; b; c) trên mặt đất Oxy. Người cứu hộ mang nó 40 m về phía Tây tới Q. Từ Q, nó bay lên B(−1,4; 2; 3).',
    'Chọn P để tổng hai chặng bay ngắn nhất. Khi đó 2a + 4b + c bằng bao nhiêu?',
    '2a + 4b + c',7.5,
    'Vì P và Q đều ở mặt đất, c = 0 và Q(a − 0,4; b; 0). Chỉ cần tối thiểu hóa AP + QB.',
    'Tịnh tiến cả đoạn QB để Q trùng với P. Sau đó thử lấy đối xứng A qua mặt đất.',
    'Dời QB sang Đông 0,4 đơn vị được PB′ với B′(−1; 2; 3). Lấy A′(2; 1; −1) đối xứng A qua Oxy thì AP = A′P.|Bất đẳng thức tam giác cho A′P + PB′ ≥ A′B′. Vì A′ và B′ khác phía mặt đất, chọn P là giao điểm của đoạn A′B′ với Oxy để đạt dấu bằng.|Trên A′B′, điểm ở tỉ lệ t tính từ A′ có độ cao −1 + 4t. Cho t = 1/4, được P(1,25; 1,25; 0).',
    'Q(0,85; 1,25; 0) cách P đúng 40 m về Tây. Hai chặng dài tổng cộng 100√26 m. Biểu thức cần điền là 2·1,25 + 4·1,25 = 7,5.',
    'Q nằm về Tây của P, nên để đưa Q về P phải dịch về Đông. Dịch B sai chiều sẽ cho một bài toán khác.');
  task('hcmray','hcm',4,12,4,'GQ','Quỹ tích chân chiếu trên ray',
    'Một thanh ray thẳng trên sàn Oxy xoay quanh A(−2; 6; 0). Gọi H là hình chiếu vuông góc của robot M(4; −2; 3) lên ray. Vách thẳng đứng có phương trình 3x + 4y + 89 = 0. Đơn vị là mét.',
    'Khi xoay ray, khoảng cách từ H tới vách nhỏ nhất bằng bao nhiêu mét?',
    'Khoảng cách (m)',15,
    'Chiếu M xuống sàn tại K(4; −2; 0). Vectơ MK vuông góc mọi phương nằm ngang. Do đó hình chiếu của K lên ray cũng là H.',
    'Nhìn từ trên xuống, AH và KH vuông góc. Những điểm H nào cùng nhìn đoạn AK dưới góc vuông?',
    'H chạy trên đường tròn đường kính AK, kể cả hai đầu mút khi ray vuông góc hoặc trùng AK. Ngược lại, mỗi H khác A trên đường tròn cho một ray AH thỏa mãn.|Tâm I(1; 2; 0), bán kính R = √(6² + 8²)/2 = 5. Từ I tới vách là (3 + 8 + 89)/5 = 20 m.|Từ I đi 5 m theo hướng (−3; −4; 0) tới H(−2; −2; 0). Đây là điểm trên đường tròn gần vách nhất vì pháp tuyến vách nằm ngang.',
    'Ray x = −2 trên sàn đi qua A và H. Thay tọa độ H vào công thức khoảng cách được (−6 − 8 + 89)/5 = 15 m.',
    'Đường tròn có đường kính AK trên mặt sàn. Dùng AM sẽ tính cả độ cao của robot và làm sai bán kính.');
  task('thmat','th',6,4,4,'TD','Mặt phẳng tối ưu có trọng số',
    'Cho A(−1; −4; 4), B(−1; −2; 4), C(0; −4; 4). Mặt phẳng P có phương trình ax + 2025y + cz + d = 0, đi qua A và để B, C ở cùng một phía. Gọi h₁, h₂ lần lượt là khoảng cách từ B, C đến P.',
    'Khi 2025h₁ + 2026h₂ lớn nhất, T = −9a + 10c + d bằng bao nhiêu?',
    'Giá trị T',-4,
    'Đặt n = (a; 2025; c). Tích n·AB⃗ = 4050 dương nên n·AC⃗ = a cũng dương. Điều này cho phép bỏ dấu giá trị tuyệt đối.',
    'Dồn hai hình chiếu có trọng số thành một tích vô hướng với vectơ pháp tuyến đơn vị. Xét cả điều kiện xảy ra dấu bằng.',
    'Do AB⃗ = (0; 2; 0), AC⃗ = (1; 0; 0), ta có 2025h₁ + 2026h₂ = (n/∥n∥)·(2026; 4050; 0).|Theo bất đẳng thức Cauchy–Schwarz, tổng này không vượt quá độ dài của (2026; 4050; 0). Dấu bằng khi n cùng hướng với vectơ đó.|Hệ số của y cố định bằng 2025, nên n = (1013; 2025; 0). Thay A vào P, được d = 1013 + 4·2025 = 9113.',
    'a = 1013 > 0 thỏa điều kiện cùng phía. T = −9·1013 + 9113 = −4.',
    'Sau khi tìm hướng pháp tuyến phải chuẩn hóa đúng hệ số của y. Nhân phương trình với một hằng số sẽ làm thay đổi T.');
  // Giữ nguyên ID và dữ liệu luyện tập của cả hai mã Quảng Ninh đã có.
  for(const [id,page,code] of [['khung',3,'0101'],['khung2',7,'0102']]){
    const i=questions.findIndex(q=>q.id===id);
    const [q]=questions.splice(i,1);
    attach(q,'qn',5,page,code);
  }

  group='Chuyển động và định vị';
  task('hpradar','hp',1,3,4,'MHH','Thời điểm ra đa bắt được máy bay',
    'Trong Oxyz tính theo km, ra đa tại O theo dõi được mục tiêu cách O tối đa 417 km. Lúc bắt đầu, máy bay ở A(−506; −35; 8). Nó bay thẳng đều theo chiều u = (91; 75; 0) với tốc độ 800 km/h.',
    'Từ A đến lần đầu máy bay xuất hiện trên màn hình mất bao nhiêu phút? Làm tròn đến phút.',
    'Thời gian (phút)',9,
    'Đặt M = A + λu, λ ≥ 0. Độ dài AM là λ∥u∥ km. Tham số λ chưa có đơn vị giờ.',
    'Tìm hai giao điểm của đường bay với mặt cầu. Chọn giao điểm vào vùng rồi đổi quãng đường thành thời gian.',
    'OM² = (−506 + 91λ)² + (−35 + 75λ)² + 8². Tại biên, cho OM² = 417².|Rút gọn được 13906(λ² − 7λ + 6) = 0. Hai nghiệm là 1 và 6. Tại λ = 0 máy bay ở ngoài, nên λ = 1 ứng với lúc đi vào.|AM = √(91² + 75²) = √13906 km. Thời gian cần tìm là 60√13906/800 ≈ 8,84 phút.',
    'Điểm vào là (−415; 40; 8), có bình phương khoảng cách đến O là 173889 = 417². Điền 9 phút.',
    'Không coi u là vectơ vận tốc. Nghiệm lớn cho mốc ra khỏi vùng, còn hiệu hai nghiệm liên quan tới thời gian ở trong vùng.');
  task('bnsut','bn',2,4,4,'MHH','Bóng có lọt vào khung thành?',
    'Góc sân là gốc O. Khung thành nằm giữa đoạn biên ngang dài 68 m trên Ox, rộng 7,32 m, cao 2,44 m. Trục Oy hướng vào sân, Oz thẳng đứng. Từ P(4; 20; 0), bóng bay thẳng với tốc độ 25 m/s theo hướng (14; −10; 1).',
    'Kiểm tra điểm bóng cắt mặt phẳng cầu môn rồi tính thời gian tới khung thành, làm tròn đến 0,01 giây.',
    'Thời gian (s)',1.38,
    'Bỏ qua kích thước bóng. Mọi điểm thuộc khung thành có y = 0, 30,34 ≤ x ≤ 37,66 và 0 ≤ z ≤ 2,44.',
    'Tìm giao điểm bằng tham số đường thẳng trước. Từ đó tính độ dài đoạn bay, chia cho tốc độ đã cho.',
    'Vị trí trên tia bay là (4 + 14λ; 20 − 10λ; λ) với λ ≥ 0. Tại y = 0, λ = 2 nên bóng ở K(32; 0; 2).|K nằm giữa hai cột và thấp hơn xà 0,44 m. Ta có PK = 2√(14² + 10² + 1) = 2√297 m.|Thời gian là 2√297/25 ≈ 1,3787 giây.',
    'Thay t chưa làm tròn vào P + 25t·(14; −10; 1)/√297 được đúng K. Điền 1,38.',
    'λ = 2 không phải thời gian bay. Muốn nhân hướng với tốc độ, trước hết phải đưa hướng về vectơ đơn vị.');
  task('dnves','dn',3,4,4,'MHH','Định vị khí cầu bằng ba vệ tinh',
    'Tọa độ tính theo km. Khí cầu M bay ở độ cao 50. Ba vệ tinh A(103; 204; 62), B(106; 208; 74), C(105; 212; 134) cách M lần lượt 13, 26 và 85 km.',
    'Tìm độ dài OM, làm tròn đến kilômét.',
    'OM (km)',229,
    'Viết M(x; y; 50). Gọi A′, B′, C′ là hình chiếu các vệ tinh lên mặt phẳng z = 50. Ta tìm M ngay trên mặt phẳng này.',
    'Từ mỗi khoảng cách xiên, tách phần chênh cao để lấy bán kính ngang. So sánh A′B′ với hiệu hai bán kính đầu tiên.',
    'Ta có MA′ = √(13² − 12²) = 5, MB′ = √(26² − 24²) = 10 và MC′ = √(85² − 84²) = 13.|A′B′ = √(3² + 4²) = 5. Vì MB′ = MA′ + A′B′, ba điểm M, A′, B′ thẳng hàng theo thứ tự ấy. A′ là trung điểm MB′.|Suy ra M = 2A′ − B′ = (100; 200; 50). Kiểm tra MC′ = √(5² + 12²) = 13 nên cả ba tín hiệu đều khớp.',
    'OM = √(100² + 200² + 50²) = 50√21 ≈ 229,13 km. Điền 229.',
    'Bán kính các đường tròn trên mặt phẳng ngang là 5, 10, 13. Dùng thẳng 13, 26, 85 sẽ bỏ qua độ cao khác nhau của vệ tinh.');

  group='Khoảng cách, góc và thể tích';
  task('nagoc','na',4,4,5,'GQ','Góc nhị diện qua đường chéo',
    'Đáy ABCD của khối chóp S.ABCD là hình vuông cạnh 4. Mặt (SAB) vuông góc với đáy. Tam giác SAB cân tại S và có diện tích 6.',
    'Tính cosin góc nhị diện [S, AC, D], làm tròn đến hàng phần mười.',
    'Cosin',-0.4,
    'Gọi H là trung điểm AB, I là hình chiếu của H lên AC. Vì (SAB) vuông góc đáy và SH vuông góc AB, ta có SH vuông góc đáy.',
    'Cắt khối bằng mặt phẳng (SHI) vuông góc AC. Trên mặt cắt, kiểm tra xem tia về phía D cùng chiều hay ngược chiều IH.',
    'Từ diện tích, SH = 2·6/4 = 3. Đường cao từ B tới AC trong tam giác vuông ABC bằng 4·4/(4√2) = 2√2. Do H là trung điểm AB, IH = √2.|AC vuông góc cả SH lẫn HI nên IS vuông góc AC. Gọi J là điểm đối xứng của H qua I. J nằm cùng phía D đối với AC. Góc cần tìm là SIJ, bù với SIH.|Trong tam giác SHI vuông tại H, SI = √11. Suy ra cos SIJ = −IH/SI = −√(2/11).',
    'Giá trị xấp xỉ −0,4264, điền −0,4. Kết quả trùng dòng 20, mã 0101 trong bảng đáp án trang 5 của PDF.',
    'Góc nhị diện ở đây là góc tù. Phần giải tham khảo trang 15 trong PDF dùng SH = 2 và IH = 2√2, không khớp cạnh 4 và diện tích 6 của mã 0101.');
  task('thcheo','th',3,4,5,'GQ','Đo khoảng cách giữa SA và BC',
    'Chóp S.ABC có đáy đều cạnh 6. Chân đường cao từ S là H trên AB với AH = 2HB. Đường thẳng SC nghiêng 60° so với mặt đáy.',
    'Khoảng cách giữa hai đường thẳng SA, BC bằng bao nhiêu? Làm tròn đến hàng phần trăm.',
    'Khoảng cách',4.86,
    'AH = 4, HB = 2. Từ trung điểm AB đến C dài 3√3 nên HC² = 1² + 27 = 28. Góc SCH bằng 60°, suy ra SH² = 28·3 = 84.',
    'Cho M chạy trên SA, chiếu M thẳng xuống đáy tại K. Từ K hạ KN vuông góc BC. Hãy cực tiểu hóa MN² bằng cách hoàn thành bình phương.',
    'Đặt M = A + t·AS⃗ với t thực. Khi đó K = A + t·AH⃗ và MK² = 84t². Vì góc ABC bằng 60°, KN² = (6 − 4t)²·3/4.|BC vuông góc MK và KN nên N chính là hình chiếu của M lên BC. Ta có MN² = 84t² + 3(6 − 4t)²/4 = 96t² − 36t + 27.|Viết MN² = 96(t − 3/16)² + 189/8. Dấu bằng đạt tại t = 3/16.',
    'Khoảng cách là √(189/8) ≈ 4,8606, điền 4,86. Nó nhỏ hơn khoảng cách 3√3 từ A đến BC.',
    'Góc nghiêng của SC là SCH. Dùng góc SCA sẽ cho sai chiều cao vì chân đường cao là H.');
  task('hpthoi','hp',4,4,5,'GQ','Đường vuông góc chung ngoài hình thoi',
    'Hình chóp S.ABCD có đáy là hình thoi, góc ABC bằng 60°. Đường cao SA dài 3√3 cm. Góc nhị diện [S, CD, B] bằng 60°.',
    'Tìm khoảng cách giữa hai đường thẳng AD và SB theo cm, làm tròn đến hàng phần mười.',
    'Khoảng cách (cm)',2.6,
    'Gọi E là hình chiếu của A lên đường thẳng CD. CD vuông góc với AE và SA nên góc SEA là góc nhị diện đã cho. E là trung điểm CD vì tam giác ACD đều.',
    'Dùng góc nhị diện để tìm chiều cao hình thoi. Quan sát hình theo phương AD, lúc đó AD thu về một điểm và SB chiếu thành cạnh huyền của một tam giác vuông.',
    'AE = SA/tan 60° = 3. Hình thoi có bốn cạnh bằng nhau nên khoảng cách giữa AD và BC cũng bằng 3.|Gọi F là chân đường vuông góc từ B xuống đường thẳng AD. Chiếu theo phương AD lên mặt phẳng qua A vuông góc AD. A và S giữ nguyên, B chiếu tới B′ với AB′ = BF = 3.|Mỗi điểm trên SB cách AD đúng bằng khoảng cách từ ảnh chiếu của nó đến A. Vì thế cần tìm đường cao từ A tới SB′ trong tam giác vuông SAB′. Có SB′ = √(27 + 9) = 6.',
    'Đường cao bằng SA·AB′/SB′ = 3√3/2 ≈ 2,598 cm. Làm tròn được 2,6 cm. Chân trên AD nằm về phía ngoài A.',
    'AD và SB là hai đường thẳng. Nếu chỉ cho phép chân vuông góc nằm trong đoạn AD thì đã thay đổi bài toán.');

  task('hcmcau','hcm',3,4,5,'GQ','Viên thạch anh và mặt cầu ngoại tiếp',
    'Lăng trụ đứng OAB.O′A′B′ có OA = OB = 2 dm, góc AOB bằng 120° và OO′ = 4 dm. Chọn C, D trên OO′ sao cho tam giác CAB vuông và tam giác DAB đều. Tứ diện ABCD có thể tích V (dm³) và bán kính mặt cầu ngoại tiếp R (dm).',
    'Tiền gia công tính bằng 60(V² + R²) nghìn đồng. Tính số nghìn đồng phải trả.',
    'Chi phí (nghìn đồng)',1030,
    'Đặt O làm gốc, Oz trùng hướng OO′, Ox qua trung điểm AB. Khi đó A(1; √3; 0), B(1; −√3; 0). C và D có hoành độ, tung độ đều bằng 0.',
    'Do C và D cùng nằm trên OO′, hãy tính OC và OD từ hai loại tam giác đã biết. Tâm cầu nằm trên cả hai mặt phẳng trung trực của AB và CD.',
    'AB = 2√3. Tam giác CAB cân tại C nên vuông ở C, do đó CA² = AB²/2 = 6. Vì DA² = AB² = 12, ta được OC = √(6 − 4) = √2 và OD = √(12 − 4) = 2√2.|Diện tích OAB là √3. Lấy hiệu thể tích hai chóp D.OAB và C.OAB được V = √3·(OD − OC)/3 = √6/3.|Tâm cầu I có dạng (x; 0; 3√2/2). Điều kiện IA² = IC² tương đương (x − 1)² + 3 + 9/2 = x² + 1/2. Suy ra x = 4 và R² = 16 + 1/2 = 33/2.',
    'Do đối xứng, IB = IA và ID = IC. Số tiền là 60·(2/3 + 33/2) = 1030 nghìn đồng.',
    'Trung điểm CD chỉ giúp xác định cao độ của tâm. Tâm cầu có thể nằm ngoài viên đá.','01');
  task('bnly','bn',5,4,5,'MHH','Nhúng một đỉnh lập phương vào ly',
    'Ly hình trụ cao 12 cm, ban đầu chứa nước bằng 2/3 dung tích. Đặt một khối lập phương lên miệng ly, đường chéo không gian thẳng đứng trùng trục ly. Đỉnh thấp nhất vừa chạm nước. Miệng ly cắt ba cạnh đi từ đỉnh đó như trong hình.',
    'Nếu ly đầy từ đầu và đặt khối ở cùng vị trí, bao nhiêu cm³ nước tràn ra? Làm tròn đến hàng phần mười.',
    'Thể tích (cm³)',55.4,
    'Gọi O là đỉnh thấp nhất. Mặt phẳng miệng ly cách O một đoạn h = 12 − 12·2/3 = 4 cm. Phần chìm khi ly đầy là một tứ diện vuông ở O.',
    'Chọn ba trục theo ba cạnh vuông góc xuất phát từ O. Pháp tuyến mặt nước có phương của đường chéo (1; 1; 1).',
    'Phương trình miệng ly là x + y + z = k, k > 0. Khoảng cách từ O đến mặt phẳng bằng k/√3 = 4, suy ra k = 4√3.|Ba giao điểm với các cạnh lần lượt là (k; 0; 0), (0; k; 0), (0; 0; k). Lấy một mặt tam giác vuông có diện tích k²/2 làm đáy, chiều cao còn lại bằng k.|Thể tích phần chiếm chỗ bằng k³/6 = 32√3 cm³.',
    'Với ly ban đầu đầy, lượng nước tràn đúng bằng thể tích phần chiếm chỗ, xấp xỉ 55,4 cm³.',
    '4 cm là chiều cao theo trục ly. Ba đoạn cạnh bị cắt đều dài hơn 4 cm.');

  group='Mô hình hóa và giải tích';
  task('hnkhung','hn',5,4,1,'MHH','Uốn 280 cm dây thành chóp cụt',
    'Dùng hết 280 cm dây làm 12 cạnh của một hình chóp cụt tứ giác đều. Cạnh đáy lớn dài gấp ba cạnh đáy nhỏ. Bỏ qua hao hụt khi uốn và nối.',
    'Cạnh đáy nhỏ dài bao nhiêu cm để khối có thể tích lớn nhất?',
    'Cạnh đáy nhỏ (cm)',10,
    'Gọi cạnh nhỏ là x > 0, cạnh lớn 3x và cạnh bên là l. Từ 4x + 12x + 4l = 280 suy ra l = 70 − 4x.',
    'Chiếu cạnh bên xuống đáy. Sau khi biểu diễn chiều cao theo x, hãy tối đa hóa bình phương thể tích để khử căn.',
    'Hai đỉnh tương ứng lệch nhau x theo mỗi phương ngang nên hình chiếu cạnh bên dài x√2. Do đó h² = (70 − 4x)² − 2x². Điều kiện l > x√2 cho 0 < x < 70/(4 + √2).|Từ hai diện tích đáy x² và 9x², thể tích chóp cụt V = h(x² + 3x² + 9x²)/3 = 13x²h/3.|V dương nên xét F = x⁴h² = 4900x⁴ − 560x⁵ + 14x⁶. Đạo hàm F′ = 28x³(x − 10)(3x − 70).|Trong miền đã chọn, 3x − 70 âm. F tăng đến x = 10 rồi giảm. Nghiệm 70/3 nằm ngoài miền.',
    'Khi x = 10 cm, cạnh bên dài 30 cm, h = 10√7 cm và tổng dây là 4·(10 + 30 + 30) = 280 cm.',
    'Cạnh bên nghiêng. Nếu lấy l làm chiều cao, cả biểu thức thể tích lẫn miền xác định đều sai.');
  task('thnuoc','th',4,4,1,'MHH','Nước dâng trong chậu tam giác',
    'Một chậu rỗng hình chóp cụt tam giác đều cao 3 dm, cạnh đáy dưới 2 dm, cạnh miệng 5 dm. Nước được bơm đều với lưu lượng √3/3 lít mỗi phút.',
    'Sau 14 phút, mực nước dâng với tốc độ 1/a dm mỗi phút. Tìm a.',
    'Giá trị a',12,
    'Tính từ lúc bắt đầu bơm, gọi t là số phút và h là độ sâu theo dm, 0 ≤ h ≤ 3. Một lít bằng 1 dm³.',
    'Cạnh mặt nước tăng tuyến tính theo h. Muốn suy ra tốc độ dâng tức thời, lấy lưu lượng chia diện tích mặt nước tại chính thời điểm đó.',
    'Ở độ sâu h, cạnh là 2 + (5 − 2)h/3 = 2 + h. Diện tích mặt nước S(h) = √3(2 + h)²/4.|Thể tích V(h) = ∫₀ʰ S(u)du = √3·[(2 + h)³ − 8]/12. Tại t = 14, V = 14√3/3 nên (2 + h)³ = 64 và h = 2.|Theo quy tắc đạo hàm hàm hợp, dV/dt = S(h)·dh/dt. Thay S(2) = 4√3 được dh/dt = (√3/3)/(4√3) = 1/12 dm/phút.',
    'h = 2 nhỏ hơn chiều cao chậu 3 dm, nước chưa tràn. Vậy a = 12.',
    'Lưu lượng không đổi nhưng mặt nước ngày càng rộng. Lấy 2/14 chỉ ra tốc độ trung bình.');
  task('naho','na',1,3,1,'MHH','Hồ vô cực có đáy dốc',
    'Mặt hồ nằm trên Oxy, đơn vị mét. Với mỗi x từ 0 đến 12, mép gần có y = 0, mép xa có y = 4 + 2x/3 − x²/18. Độ sâu tại mọi điểm cùng hoành độ x bằng 1 + x/4.',
    'Hồ đầy chứa bao nhiêu mét khối nước?',
    'Dung tích (m³)',160,
    'Tại mỗi x thuộc [0; 12], bề rộng w(x) và độ sâu h(x) đều dương. Mặt cắt vuông góc với Ox là hình chữ nhật.',
    'Chia hồ thành các lát mỏng dọc theo Ox. Ghép bề rộng và độ sâu của cùng một lát trước khi lấy tích phân.',
    'Diện tích lát tại x là S(x) = (4 + 2x/3 − x²/18)(1 + x/4) = 4 + 5x/3 + x²/9 − x³/72.|V = ∫₀¹² S(x)dx = [4x + 5x²/6 + x³/27 − x⁴/288]₀¹² = 48 + 120 + 64 − 72 = 160.',
    'Kiểm tra bằng đối xứng, w(12 − x) = w(x) và h(x) + h(12 − x) = 5. Độ sâu trung bình có trọng số là 2,5 m. Diện tích mặt hồ bằng 64 m², nên thể tích là 160 m³.',
    'Số 64 chỉ đo diện tích mặt hồ. Dùng trung bình hai độ sâu đầu mút chỉ hợp lý ở đây sau khi chứng minh tính đối xứng.');
})();
