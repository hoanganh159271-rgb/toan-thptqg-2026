/* Mô hình trực quan, giải thích từng đáp án và bẫy cho 26 câu trọng tâm. */
Object.assign(window.POLYMER_QGUIDES, {
  "OT-1": {
    "coreRule": "Tinh bột gồm amylose (mạch không phân nhánh) và amylopectin (mạch phân nhánh); trong cơ thể động vật có thêm glycogen cũng phân nhánh.",
    "trap": "Rất dễ nhầm amylose và amylopectin trong tinh bột, hoặc nhầm cao su lưu hóa (mạng không gian) sang mạch nhánh.",
    "choiceNotes": [
      "Đúng: Amylopectin (và glycogen) là các polymer tiêu biểu có cấu trúc mạch phân nhánh.",
      "Loại: Amylose có cấu trúc mạch không phân nhánh (dạng xoắn).",
      "Loại: Polyethylene (PE) mạch thông thường không phân nhánh.",
      "Loại: Cao su lưu hóa có cầu nối –S–S– tạo cấu trúc mạng không gian 3 chiều."
    ],
    "model": {
      "type": "compare",
      "title": "Phân biệt ba dạng cấu trúc mạch polymer",
      "headers": [
        "Polymer",
        "Đặc điểm liên kết",
        "Dạng mạch",
        "Kết luận"
      ],
      "rows": [
        [
          "Amylopectin",
          "Có mạch nhánh α-1,6-glycoside",
          "Mạch phân nhánh",
          "Chọn",
          true
        ],
        [
          "Amylose",
          "Chỉ nối α-1,4-glycoside thẳng",
          "Mạch không phân nhánh",
          "Loại",
          false
        ],
        [
          "PE",
          "Các mắt xích –CH₂–CH₂– nối tiếp",
          "Mạch không phân nhánh",
          "Loại",
          false
        ],
        [
          "Cao su lưu hóa",
          "Có cầu nối –S–S– giữa các mạch",
          "Mạng không gian",
          "Loại",
          false
        ]
      ]
    }
  },
  "OT-2": {
    "coreRule": "Polymer gồm các chuỗi có hệ số n khác nhau nên là chất rắn, không bay hơi và thường nóng chảy trong một khoảng nhiệt độ rộng (hoặc phân hủy trước khi nóng chảy).",
    "trap": "Bẫy kinh điển là phát biểu polymer 'nóng chảy ở một nhiệt độ xác định' như các phân tử nhỏ tinh khiết.",
    "choiceNotes": [
      "Loại: Polymer có phân tử khối rất lớn nên không bay hơi và KHÔNG nóng chảy ở một nhiệt độ xác định.",
      "Đúng: Đa số polymer là chất rắn, không bay hơi, nóng chảy trong một khoảng nhiệt độ khá rộng.",
      "Loại: Hầu hết polymer không tan trong nước lạnh và các dung môi thông thường.",
      "Loại: Ngoài chất nhiệt dẻo còn có polymer nhiệt rắn (như nhựa Bakelite/PPF) không nóng chảy lại."
    ],
    "model": {
      "type": "compare",
      "title": "Tính chất vật lí chung của hầu hết polymer",
      "headers": [
        "Tính chất",
        "Nhận định đúng",
        "Bẫy hay gặp",
        "Trạng thái"
      ],
      "rows": [
        [
          "Trạng thái & bay hơi",
          "Chất rắn, không bay hơi",
          "Ghi dễ bay hơi",
          "Đúng",
          true
        ],
        [
          "Nhiệt độ nóng chảy",
          "Khoảng nhiệt độ rộng",
          "Ghi 1 nhiệt độ xác định",
          "Đúng",
          true
        ],
        [
          "Tính tan",
          "Không tan trong nước",
          "Ghi tan tốt trong nước lạnh",
          "Bẫy sai",
          false
        ],
        [
          "Đáp ứng nhiệt",
          "Gồm nhiệt dẻo và nhiệt rắn",
          "Gộp tất cả thành nhiệt dẻo",
          "Bẫy sai",
          false
        ]
      ]
    }
  },
  "OT-3": {
    "coreRule": "Phản ứng giữ nguyên mạch giữ nguyên khung liên kết mạch chính carbon, chỉ biến đổi nhóm thế ở nhánh (thủy phân PVAc, PMMA) hoặc cộng vào nối đôi (cao su + Br₂/HCl).",
    "trap": "Đọc thấy chữ 'thủy phân' rồi loại ngay vì tưởng cắt mạch — cần xét nhóm chức nằm ở nhánh hay ở trục mạch chính!",
    "choiceNotes": [
      "Loại: Thủy phân tinh bột cắt đứt liên kết glycoside giữa các mắt xích thành glucose → cắt mạch.",
      "Đúng: Nhóm ester –OCOCH₃ của PVAc gắn ở nhánh, thủy phân trong NaOH tạo PVA và CH₃COONa nhưng giữ nguyên trục mạch chính C–C.",
      "Loại: Đun nóng PS thu hồi monomer styrene là phản ứng depolymer hóa → cắt mạch.",
      "Loại: Lưu hóa cao su tạo cầu nối –S–S– giữa các mạch rời → phản ứng tăng mạch."
    ],
    "model": {
      "type": "compare",
      "title": "Phân loại biến đổi mạch khi polymer phản ứng",
      "headers": [
        "Phản ứng",
        "Vị trí xảy ra",
        "Loại phản ứng",
        "Đạt yêu cầu?"
      ],
      "rows": [
        [
          "PVAc + NaOH",
          "Nhóm ester treo ở nhánh",
          "Giữ nguyên mạch",
          "Chọn",
          true
        ],
        [
          "Tinh bột + H₂O (H⁺)",
          "Liên kết glycoside mạch chính",
          "Cắt mạch polymer",
          "Loại",
          false
        ],
        [
          "Nhiệt phân PS",
          "Cắt đứt trục C–C tạo styrene",
          "Cắt mạch polymer",
          "Loại",
          false
        ],
        [
          "Cao su + S (lưu hóa)",
          "Tạo cầu –S–S– nối các mạch",
          "Tăng mạch polymer",
          "Loại",
          false
        ]
      ]
    }
  },
  "OT-4": {
    "coreRule": "Để trùng ngưng tạo polymer và tách phân tử nhỏ (như H₂O), mỗi monomer cần có ít nhất 2 nhóm chức có khả năng phản ứng từ hai phía.",
    "trap": "Nhầm điều kiện trùng hợp (liên kết bội/vòng kém bền) với điều kiện trùng ngưng (ít nhất 2 nhóm chức phản ứng).",
    "choiceNotes": [
      "Loại: Có liên kết đôi C=C hoặc vòng kém bền là điều kiện của phản ứng TRÙNG HỢP.",
      "Đúng: Monomer phải có ít nhất 2 nhóm chức có thể phản ứng tạo liên kết nối mạch và giải phóng phân tử nhỏ.",
      "Loại: Phân tử đơn chức (chỉ 1 –COOH hoặc 1 –NH₂) chỉ phản ứng 1 lần tạo phân tử nhỏ, không thể nối dài thành mạch polymer.",
      "Loại: Vòng benzene gắn nhóm vinyl chính là styrene — trùng hợp chứ không trùng ngưng."
    ],
    "model": {
      "type": "compare",
      "title": "Điều kiện cấu tạo monomer: Trùng hợp vs Trùng ngưng",
      "headers": [
        "Phương pháp",
        "Cấu tạo cần có",
        "Sản phẩm phụ",
        "Khớp câu hỏi?"
      ],
      "rows": [
        [
          "Trùng ngưng",
          "≥ 2 nhóm chức phản ứng được",
          "Có (H₂O, …)",
          "Chọn",
          true
        ],
        [
          "Trùng hợp",
          "Có nối đôi C=C hoặc vòng kém bền",
          "Không tách phân tử nhỏ",
          "Loại",
          false
        ],
        [
          "Đơn chức",
          "Chỉ 1 nhóm –COOH hoặc –NH₂",
          "Chỉ tạo phân tử nhỏ",
          "Loại",
          false
        ],
        [
          "Styrene",
          "Nhóm vinyl gắn vòng benzene",
          "Trùng hợp thành PS",
          "Loại",
          false
        ]
      ]
    }
  },
  "OT-5": {
    "coreRule": "Nhựa PET (poly(ethylene terephthalate)) được tổng hợp từ phản ứng trùng ngưng terephthalic acid (p-HOOC–C₆H₄–COOH) và ethylene glycol (HO–CH₂–CH₂–OH).",
    "trap": "Đừng nhầm ethylene glycol (2 chức –OH) với ethanol (1 chức) hay hexamethylenediamine (monomer tạo nylon-6,6).",
    "choiceNotes": [
      "Loại: Ethanol chỉ có 1 nhóm –OH nên chỉ tạo ester phân tử nhỏ, không tạo polymer.",
      "Loại: Glycerol (3 nhóm –OH) tạo mạng lưới alkyd, không phải mạch thẳng PET.",
      "Đúng: Ethylene glycol trùng ngưng với terephthalic acid tạo liên kết ester của PET (tơ lapsan / vỏ chai PET).",
      "Loại: Hexamethylenediamine trùng ngưng với adipic acid tạo polyamide nylon-6,6."
    ],
    "model": {
      "type": "molecule",
      "polymer": "PET",
      "callout": "HO–CH₂–CH₂–OH + HOOC–C₆H₄–COOH → PET",
      "focus": "PET mang tên gọi poly(ethylene terephthalate): phần rượu là ethylene glycol (2 C, 2 nhóm –OH) nối với diacid thơm terephthalic acid."
    }
  },
  "OT-6": {
    "coreRule": "Thủy tinh hữu cơ PMMA là poly(methyl methacrylate), trùng hợp từ monomer CH₂=C(CH₃)–COOCH₃.",
    "trap": "Rất hay nhầm methyl acrylate CH₂=CH–COOCH₃ (thiếu nhóm –CH₃ ở nhánh C=C) với methyl methacrylate.",
    "choiceNotes": [
      "Loại: CH₂=CH–COOCH₃ là methyl acrylate (thiếu nhánh –CH₃ trên C của nối đôi).",
      "Đúng: Methyl methacrylate CH₂=C(CH₃)–COOCH₃ trùng hợp mở nối đôi C=C tạo thủy tinh hữu cơ PMMA.",
      "Loại: CH₃COO–CH=CH₂ là vinyl acetate, trùng hợp cho PVAc.",
      "Loại: CH₂=CH–CN là acrylonitrile, trùng hợp cho PAN (tơ nitron)."
    ],
    "model": {
      "type": "molecule",
      "polymer": "PMMA",
      "callout": "CH₂=C(CH₃)–COOCH₃ → PMMA",
      "focus": "Nhìn chữ 'meth-acrylate': ngoài nhóm ester –COOCH₃ còn có thêm nhánh –CH₃ gắn trực tiếp vào C mang nối đôi."
    }
  },
  "OT-7": {
    "coreRule": "Bảng mã tái chế nhựa 1–6 từ phổ thông đến đời sống: 1 PET · 2 HDPE · 3 PVC · 4 LDPE · 5 PP · 6 PS.",
    "trap": "Hay đảo lộn giữa số 2 (HDPE), số 4 (LDPE), số 5 (PP) và số 6 (PS).",
    "choiceNotes": [
      "Đúng: Chai nước suối dùng 1 lần làm từ PET (số 1); hộp đựng thực phẩm chịu nhiệt tốt làm từ PP (số 5).",
      "Loại: Số 2 là HDPE và số 4 là LDPE.",
      "Loại: Số 6 là PS (hộp xốp dùng 1 lần), không phải PP.",
      "Loại: Số 3 là PVC (ống nước, vỏ dây điện), không dùng cho chai nước suối PET."
    ],
    "model": {
      "type": "compare",
      "title": "Tra nhanh 6 ký hiệu tái chế nhựa (RIC 1–6)",
      "headers": [
        "Mã",
        "Kí hiệu & tên",
        "Sản phẩm quen thuộc",
        "Thuộc cặp hỏi?"
      ],
      "rows": [
        [
          "Số 1",
          "PET",
          "Chai nước suối dùng 1 lần",
          "Chọn (Số 1)",
          true
        ],
        [
          "Số 5",
          "PP",
          "Hộp đựng thực phẩm chịu nhiệt",
          "Chọn (Số 5)",
          true
        ],
        [
          "Số 2",
          "HDPE",
          "Bình sữa, chai chất tẩy rửa",
          "Loại",
          false
        ],
        [
          "Số 3",
          "PVC",
          "Ống nước, vỏ bọc dây điện",
          "Loại",
          false
        ],
        [
          "Số 4",
          "LDPE",
          "Túi nilon mềm, màng bọc",
          "Loại",
          false
        ],
        [
          "Số 6",
          "PS",
          "Hộp xốp thức ăn nhanh",
          "Loại",
          false
        ]
      ]
    }
  },
  "OT-8": {
    "coreRule": "Nhựa PS (#6) là chất nhiệt dẻo có nhiệt độ hóa mềm tương đối thấp; khi tiếp xúc đồ nóng, dầu mỡ hoặc vi sóng có thể biến dạng và giải phóng styrene, phụ gia có hại.",
    "trap": "Đừng nhầm PS chứa Cl (chỉ PVC có Cl) và đừng nhầm PS là chất nhiệt rắn hay tan trong nước.",
    "choiceNotes": [
      "Loại: PS kị nước và không tan trong nước sôi.",
      "Đúng: Nhiệt độ cao làm PS mềm biến dạng và có thể giải phóng monomer styrene còn sót hoặc phụ gia vào thực phẩm.",
      "Loại: PS chỉ gồm C và H, không phản ứng với NaCl tạo khí Cl₂.",
      "Loại: PS là chất nhiệt dẻo, không phải chất nhiệt rắn."
    ],
    "model": {
      "type": "compare",
      "title": "Đặc tính nhựa PS (#6) khi tiếp xúc nhiệt và dầu mỡ",
      "headers": [
        "Khía cạnh",
        "Thực tế khoa học",
        "Ghi chú an toàn",
        "Hợp lí?"
      ],
      "rows": [
        [
          "Thành phần",
          "Từ styrene (C, H)",
          "Có thể còn dư lượng styrene",
          "Đúng",
          true
        ],
        [
          "Gặp nhiệt / dầu",
          "Dễ mềm và giải phóng tạp chất",
          "Tránh đựng đồ quá nóng / quay vi sóng",
          "Đúng",
          true
        ],
        [
          "Tính tan trong nước",
          "Không tan trong nước sôi",
          "Không tạo dung dịch đồng nhất",
          "Sai",
          false
        ],
        [
          "Phân loại nhiệt",
          "Chất nhiệt dẻo",
          "Không phải chất nhiệt rắn",
          "Sai",
          false
        ]
      ]
    }
  },
  "OT-9": {
    "coreRule": "Polymer nhiệt rắn (như nhựa Bakelite / PPF đã đóng rắn) có cấu trúc mạng không gian 3 chiều: giữ hình cố định và bị phân hủy chứ không nóng chảy lại khi đun nóng.",
    "trap": "Tất cả đều nằm trong chương 'Chất dẻo' nhưng không phải chất nào cũng có tính 'nhiệt dẻo' (PE, PP, PS nhiệt dẻo; PPF đóng rắn nhiệt rắn).",
    "choiceNotes": [
      "Đúng: Poly(phenol-formaldehyde) (Bakelite/PPF) đóng rắn tạo mạng lưới 3 chiều nên thuộc nhóm chất nhiệt rắn.",
      "Loại: Polyethylene (PE) mạch không nhánh, là chất nhiệt dẻo.",
      "Loại: Polypropylene (PP) mạch không nhánh, là chất nhiệt dẻo.",
      "Loại: Polystyrene (PS) mạch không nhánh, là chất nhiệt dẻo."
    ],
    "model": {
      "type": "molecule",
      "polymer": "PPF",
      "callout": "Nhựa PPF (Bakelite) → mạng không gian",
      "focus": "Sau đóng rắn, các vòng benzene nối cầu –CH₂– tạo mạng lưới không gian 3 chiều, bền cứng và không nóng chảy lại."
    }
  },
  "OT-10": {
    "coreRule": "Tơ bán tổng hợp (tơ nhân tạo) gồm tơ visco và tơ cellulose acetate — chế biến hóa học từ polymer thiên nhiên cellulose.",
    "trap": "Đừng xếp nhầm tơ visco thành tơ thiên nhiên (chỉ vì giữ khung cellulose) hoặc tơ tổng hợp.",
    "choiceNotes": [
      "Loại: Tơ tằm (protein) và bông (cellulose thô) đều có sẵn trong tự nhiên → tơ thiên nhiên.",
      "Đúng: Tơ visco và tơ cellulose acetate đều chế biến hóa học từ cellulose → tơ bán tổng hợp (nhân tạo).",
      "Loại: Nylon-6,6 và capron tổng hợp hoàn toàn từ monomer → tơ tổng hợp (polyamide).",
      "Loại: Tơ nitron (PAN) và tơ lapsan (PET) là tơ tổng hợp."
    ],
    "model": {
      "type": "compare",
      "title": "Phân loại các nhóm tơ theo nguồn gốc",
      "headers": [
        "Cặp tơ",
        "Nguyên liệu gốc",
        "Nhóm phân loại",
        "Khớp đáp án?"
      ],
      "rows": [
        [
          "Visco & cellulose acetate",
          "Cellulose + chế biến hóa học",
          "Tơ bán tổng hợp",
          "Chọn",
          true
        ],
        [
          "Tơ tằm & bông",
          "Kén tằm & quả bông tự nhiên",
          "Tơ thiên nhiên",
          "Loại",
          false
        ],
        [
          "Nylon-6,6 & capron",
          "Monomer tổng hợp",
          "Tơ tổng hợp (polyamide)",
          "Loại",
          false
        ],
        [
          "Nitron & lapsan",
          "Monomer tổng hợp",
          "Tơ tổng hợp",
          "Loại",
          false
        ]
      ]
    }
  },
  "OT-11": {
    "coreRule": "Cả tơ tằm (protein/peptide) và nylon-6,6 (polyamide) đều có liên kết amide –CO–NH– trên mạch chính nên dễ bị thủy phân cắt mạch trong dung dịch acid hoặc kiềm mạnh.",
    "trap": "Nhầm sang liên kết C=C (cao su) hoặc nguyên tử Cl (PVC).",
    "choiceNotes": [
      "Loại: Mạch nylon-6,6 và tơ tằm không chứa nối đôi C=C ở mạch chính.",
      "Đúng: Liên kết amide –CO–NH– dễ bị thủy phân cắt mạch bởi ion H⁺ hoặc OH⁻.",
      "Loại: Chúng là tơ (mạch thẳng kéo sợi), không phải chất nhiệt rắn.",
      "Loại: Cả nylon-6,6 và tơ tằm đều không chứa nguyên tố Cl."
    ],
    "model": {
      "type": "molecule",
      "polymer": "N66",
      "callout": "–NH–(CH₂)₆–NH–CO–(CH₂)₄–CO– (liên kết –CO–NH–)",
      "focus": "Nhóm amide –CO–NH– lặp lại dọc theo mạch là điểm yếu hóa học khiến cả tơ tằm và tơ nylon kém bền trong môi trường acid/kiềm."
    }
  },
  "OT-12": {
    "coreRule": "Tơ nitron (olon) là polyacrylonitrile (PAN), điều chế trực tiếp bằng phản ứng trùng hợp acrylonitrile CH₂=CH–CN.",
    "trap": "Đừng nhầm với cao su buna-N (đồng trùng hợp buta-1,3-diene + acrylonitrile) hoặc tơ capron (trùng ngưng).",
    "choiceNotes": [
      "Loại: Trùng ngưng 6-aminohexanoic acid tạo ra tơ capron (nylon-6).",
      "Đúng: Trùng hợp acrylonitrile (CH₂=CH–CN) thu được PAN [–CH₂–CH(CN)–]ₙ kéo thành tơ nitron (olon).",
      "Loại: Đồng trùng hợp buta-1,3-diene với acrylonitrile thu được cao su buna-N.",
      "Loại: Trùng ngưng ethylene glycol với terephthalic acid tạo tơ lapsan (PET)."
    ],
    "model": {
      "type": "molecule",
      "polymer": "PAN",
      "callout": "n CH₂=CH–CN → [–CH₂–CH(CN)–]ₙ (Tơ nitron / olon)",
      "focus": "Chỉ cần nhớ 'nitron = nitrile': monomer vinyl chứa nhóm –CN (acrylonitrile) trùng hợp tạo PAN."
    }
  },
  "OT-13": {
    "coreRule": "Lưu hóa cao su (đun nóng với ~1–3% S) là phản ứng tăng mạch: các nguyên tử sulfur tạo cầu nối disulfide –S–S– nối ngang giữa các mạch cao su thành mạng không gian.",
    "trap": "Nhầm lưu hóa với phản ứng tổng hợp từ monomer ban đầu hoặc cắt mạch nhiệt phân.",
    "choiceNotes": [
      "Loại: Lưu hóa làm các mạch nối kết thành mạng lưới lớn hơn, không cắt mạch.",
      "Đúng: Lưu hóa tạo cầu nối –S–S– liên kết ngang các chuỗi polyisoprene thành mạng không gian (tăng mạch).",
      "Loại: Sulfur tạo cầu nối ở vị trí thích hợp giữa các mạch, không thủy phân nối đôi thành –OH.",
      "Loại: Cấu trúc chuyển từ mạch không nhánh sang mạng không gian chứ không giữ nguyên mạch rời."
    ],
    "model": {
      "type": "molecule",
      "polymer": "ISOPRENE",
      "callout": "Mạch polyisoprene + S → cầu nối –S–S–",
      "focus": "Cầu nối disulfide khóa trượt tương đối giữa các mạch, nhờ đó cao su lưu hóa đàn hồi tốt hơn, chịu nhiệt và ít bị hòa tan."
    }
  },
  "OT-14": {
    "coreRule": "Cao su buna-N được điều chế bằng cách đồng trùng hợp buta-1,3-diene (CH₂=CH–CH=CH₂) với acrylonitrile (CH₂=CH–CN).",
    "trap": "Nhầm giữa buna-N (acrylonitrile, chịu dầu) với buna-S (styrene) hay cao su chloroprene.",
    "choiceNotes": [
      "Loại: Đồng trùng hợp với styrene tạo cao su buna-S.",
      "Đúng: Đồng trùng hợp buta-1,3-diene với acrylonitrile (CH₂=CH–CN) tạo cao su buna-N bền với dầu mỡ.",
      "Loại: Isoprene tự trùng hợp thành cao su polyisoprene.",
      "Loại: Chloroprene tự trùng hợp thành cao su chloroprene."
    ],
    "model": {
      "type": "molecule",
      "polymer": "BN",
      "callout": "Buta-1,3-diene + CH₂=CH–CN → Cao su buna-N",
      "focus": "Nhóm phân cực –CN từ acrylonitrile giúp cao su buna-N trương nở rất ít trong dung môi hydrocarbon (xăng, dầu)."
    }
  },
  "OT-DS1": {
    "coreRule": "Mã RIC (1 PET, 2 HDPE, 3 PVC, 4 LDPE, 5 PP, 6 PS) dùng nhận diện loại polymer để thu gom tái chế; mỗi mã khác nhau về độ bền nhiệt và an toàn tiếp xúc thực phẩm.",
    "trap": "Nhầm ký hiệu tam giác mũi tên là cam kết tự phân hủy sinh học hoặc đã được tái chế sẵn.",
    "model": {
      "type": "tf_grid",
      "title": "Kiểm tra 4 ý về ký hiệu tái chế nhựa (RIC 1–6)",
      "summary": "Phân biệt rõ vai trò nhận diện vật liệu của mã 1–6 với đặc tính nhiệt và khả năng phân hủy.",
      "rows": [
        {
          "tag": "a",
          "verdict": true,
          "concept": "PET (mã số 1)",
          "fix": "Chai nước uống dùng 1 lần; không nên tái sử dụng nhiều lần cho nước nóng."
        },
        {
          "tag": "b",
          "verdict": true,
          "concept": "PVC (mã số 3)",
          "fix": "Dùng cho ống nước, vỏ dây điện; tránh đựng thực phẩm nóng."
        },
        {
          "tag": "c",
          "verdict": false,
          "concept": "Ý nghĩa biểu tượng tam giác",
          "fix": "Chỉ nhận biết loại nhựa để phân loại thu gom, KHÔNG đồng nghĩa 100% tái chế hay dễ phân hủy sinh học."
        },
        {
          "tag": "d",
          "verdict": true,
          "concept": "HDPE (#2) & PP (#5)",
          "fix": "Bền nhiệt và an toàn hơn trong sinh hoạt đựng thực phẩm đúng hướng dẫn."
        }
      ]
    }
  },
  "OT-DS2": {
    "coreRule": "Cắt mạch đứt liên kết trên mạch chính (tinh bột, cellulose, polyamide, polyester); giữ mạch chỉ đổi nhóm thế/nối đôi (PMMA/PVAc + NaOH, cao su + Br₂); tăng mạch nối thêm cầu ngang (lưu hóa).",
    "trap": "Bẫy kinh điển ở ý b: PMMA thủy phân nhóm ester ở nhánh vẫn giữ nguyên trục C–C chứ không đứt mạch!",
    "model": {
      "type": "tf_grid",
      "polymer": "PMMA",
      "title": "Kiểm tra 4 ý về cắt mạch · giữ mạch · tăng mạch",
      "summary": "Quan sát vị trí phản ứng trên sơ đồ cấu tạo để phân biệt cắt mạch và giữ nguyên mạch.",
      "rows": [
        {
          "tag": "a",
          "verdict": true,
          "concept": "Thủy phân tinh bột/cellulose",
          "fix": "Cắt liên kết glycoside trên mạch chính về glucose → cắt mạch."
        },
        {
          "tag": "b",
          "verdict": false,
          "concept": "PMMA + NaOH đun nóng",
          "fix": "Chỉ thủy phân nhóm –COOCH₃ ở nhánh thành –COONa + CH₃OH; mạch chính C–C giữ nguyên!"
        },
        {
          "tag": "c",
          "verdict": true,
          "concept": "Cao su buna + Br₂ / HCl",
          "fix": "Cộng vào nối đôi C=C, khung carbon liên tục → giữ nguyên mạch."
        },
        {
          "tag": "d",
          "verdict": true,
          "concept": "Lưu hóa cao su bằng S",
          "fix": "Tạo cầu nối –S–S– nối các mạch lại thành mạng → tăng mạch."
        }
      ]
    }
  },
  "OT-DS3": {
    "coreRule": "Capron đi được cả 2 đường (trùng ngưng & mở vòng); nylon-6,6 (amide) và lapsan/PET (ester) đều bị thủy phân trong NaOH; nitron là PAN (–CN) chứ không phải polyamide.",
    "trap": "Ý c gài bẫy từ 'chứa nitrogen' để suy nhầm tơ nitron sang tơ polyamide.",
    "model": {
      "type": "tf_grid",
      "polymer": "N6",
      "title": "Kiểm tra 4 ý về phân loại & điều chế tơ",
      "summary": "Đối chiếu nhóm chức (–CO–NH–, –CO–O–, –CN) và nguồn gốc cellulose tái sinh.",
      "rows": [
        {
          "tag": "a",
          "verdict": true,
          "concept": "Hai con đường tạo capron",
          "fix": "Trùng ngưng 6-aminohexanoic acid hoặc trùng hợp mở vòng caprolactam."
        },
        {
          "tag": "b",
          "verdict": true,
          "concept": "Nylon-6,6 & lapsan (PET)",
          "fix": "Đều trùng ngưng và đều bị cắt mạch thủy phân trong NaOH đun nóng."
        },
        {
          "tag": "c",
          "verdict": false,
          "concept": "Tơ nitron (PAN)",
          "fix": "Chứa nhóm –CN, không có liên kết amide –CO–NH– nên KHÔNG phải polyamide."
        },
        {
          "tag": "d",
          "verdict": true,
          "concept": "Visco & cellulose acetate",
          "fix": "Đều chế biến hóa học từ cellulose → tơ bán tổng hợp."
        }
      ]
    }
  },
  "OT-DS4": {
    "coreRule": "Cao su thiên nhiên là cis-1,4-polyisoprene; buna-S dùng styrene (không phải sulfur); lưu hóa bằng S tạo cầu –S–S– giúp cao su bền, đàn hồi hơn; nối đôi C=C cho phản ứng cộng Br₂/H₂.",
    "trap": "Ý b đánh lừa bằng chữ 'S' trong cao su buna-S — đó là viết tắt của styrene, còn S là sulfur chỉ xuất hiện ở bước lưu hóa!",
    "model": {
      "type": "tf_grid",
      "polymer": "BUNA",
      "title": "Kiểm tra 4 ý về cao su và quá trình lưu hóa",
      "summary": "Phân biệt nguyên liệu đồng trùng hợp buna-S (styrene) với tác nhân lưu hóa (sulfur).",
      "rows": [
        {
          "tag": "a",
          "verdict": true,
          "concept": "Cao su thiên nhiên",
          "fix": "Polyisoprene chủ yếu ở cấu hình cis-1,4."
        },
        {
          "tag": "b",
          "verdict": false,
          "concept": "Cao su buna-S",
          "fix": "Đồng trùng hợp buta-1,3-diene với STYRENE (không phải sulfur)."
        },
        {
          "tag": "c",
          "verdict": true,
          "concept": "Tính chất cao su lưu hóa",
          "fix": "Mạng không gian nên đàn hồi tốt hơn, chịu nhiệt hơn, khó tan hơn."
        },
        {
          "tag": "d",
          "verdict": true,
          "concept": "Nối đôi C=C trong mạch",
          "fix": "Cả cao su thiên nhiên và buna đều cộng được Br₂ hoặc H₂."
        }
      ]
    }
  },
  "OT-S1": {
    "coreRule": "Khi 1 phân tử Cl₂ thế 1 nguyên tử H trên đoạn k mắt xích PVC (C₂H₃Cl)ₖ: khối lượng tăng thêm 35,5 − 1 = 34,5 và tổng Cl là (k + 1) nguyên tử.",
    "trap": "Cộng nhầm cả 71 của Cl₂ vào polymer (quên 1 Cl đi ra tạo HCl) hoặc quên cộng thêm +1 nguyên tử Cl ở tử số.",
    "model": {
      "type": "calc",
      "title": "Tìm số mắt xích k khi chlorine hóa PVC (63,96% Cl)",
      "formula": "%Cl = [35,5(k + 1) / (62,5k + 34,5)] × 100% = 63,96%",
      "given": [
        [
          "Mắt xích PVC",
          "C₂H₃Cl (62,5 amu)"
        ],
        [
          "Thay 1 H bằng 1 Cl",
          "ΔM = +35,5 − 1 = +34,5"
        ],
        [
          "%Cl trong tơ clorin",
          "63,96%"
        ]
      ],
      "steps": [
        [
          "Bước 1",
          "Thiết lập công thức đoạn mạch",
          "C₂ₖH₃ₖ₋₁Clₖ₊₁ · M = 62,5k + 34,5"
        ],
        [
          "Bước 2",
          "35,5(k + 1) = 0,6396(62,5k + 34,5)",
          "4,475k = 13,4338"
        ],
        [
          "Bước 3",
          "Tính k = 13,4338 / 4,475",
          "k ≈ 3,002 → 3"
        ]
      ],
      "result": "3",
      "unit": "mắt xích",
      "bar": {
        "label": "Thành phần khối lượng trong 1 đoạn C₆H₈Cl₄ (M = 222 amu)",
        "parts": [
          {
            "name": "4 Cl (142 · 63,96%)",
            "value": 142,
            "pct": 63.96,
            "tone": "cl"
          },
          {
            "name": "6 C + 8 H (80 · 36,04%)",
            "value": 80,
            "pct": 36.04,
            "tone": "c"
          }
        ]
      },
      "sanity": "Với k = 3: 4×35,5 / (3×62,5 + 34,5) = 142 / 222 = 63,96% chính xác!"
    }
  },
  "OT-S2": {
    "coreRule": "Gắn 1 cầu nối –S–S– (64 amu) thay cho 2 nguyên tử H ở hai mạch k mắt xích isoprene (68k amu) → khối lượng đoạn mạch là 68k + 62; giải 64 / (68k + 62) = 0,02.",
    "trap": "Quên trừ 2 H (−2 amu) khi tạo cầu nối sulfur hoặc lấy nhầm M cầu nối là 32 thay vì 64 (cầu –S–S–).",
    "model": {
      "type": "calc",
      "title": "Tìm tỉ lệ mắt xích isoprene / cầu nối –S–S– (2,00% S)",
      "formula": "%S = [64 / (68k + 62)] × 100% = 2,00%",
      "given": [
        [
          "Mắt xích isoprene",
          "C₅H₈ (68 amu)"
        ],
        [
          "Cầu nối –S–S– thay 2 H",
          "ΔM = +64 − 2 = +62"
        ],
        [
          "Hàm lượng S",
          "2,00%"
        ]
      ],
      "steps": [
        [
          "Bước 1",
          "Đoạn mạch k mắt xích + 1 cầu –S–S–",
          "M = 68k + 62"
        ],
        [
          "Bước 2",
          "64 / (68k + 62) = 0,02 ⇒ 68k + 62 = 3 200",
          "68k = 3 138"
        ],
        [
          "Bước 3",
          "Tính k = 3 138 / 68",
          "k ≈ 46,15 → 46"
        ]
      ],
      "result": "46",
      "unit": "mắt xích",
      "bar": {
        "label": "Phần khối lượng sulfur trên mỗi 46 mắt xích isoprene (~3 190 amu)",
        "parts": [
          {
            "name": "46 mắt xích C₅H₈ (3 126 · 98,0%)",
            "value": 3126,
            "pct": 98,
            "tone": "c"
          },
          {
            "name": "Cầu –S–S– (64 · 2,0%)",
            "value": 64,
            "pct": 2,
            "tone": "o"
          }
        ]
      },
      "sanity": "64 / (68×46 + 62) = 64 / 3 190 = 2,006% (khớp đề 2,00%)."
    }
  },
  "OT-S3": {
    "coreRule": "Trùng ngưng có tách H₂O nên n(mắt xích capron) = n(6-aminohexanoic acid) × H = (13,1 / 131) × 0,80 = 0,08 kmol ⇒ m(capron) = 0,08 × 113 = 9,04 kg.",
    "trap": "Tuyệt đối KHÔNG nhân thẳng m(monomer) × H (13,1 × 0,8 = 10,48 kg) như trùng hợp vì mỗi mắt xích đã tách mất 18 amu H₂O!",
    "model": {
      "type": "calc",
      "title": "Tính khối lượng tơ capron thu được khi trùng ngưng (H = 80%)",
      "formula": "m(capron) = (m_acid / 131) × 113 × H",
      "given": [
        [
          "m(6-aminohexanoic acid)",
          "13,1 kg (M = 131)"
        ],
        [
          "M₀(mắt xích capron)",
          "131 − 18 = 113"
        ],
        [
          "Hiệu suất phản ứng",
          "80% = 0,80"
        ]
      ],
      "steps": [
        [
          "Bước 1",
          "n(acid) = 13,1 / 131",
          "0,10 kmol"
        ],
        [
          "Bước 2",
          "m(capron lý thuyết) = 0,10 × 113",
          "11,3 kg"
        ],
        [
          "Bước 3",
          "m(capron thực tế) = 11,3 × 0,80",
          "9,04 kg"
        ]
      ],
      "result": "9,04",
      "unit": "kg",
      "bar": {
        "label": "Phân bố 10,48 kg phần phản ứng (80% của 13,1 kg acid)",
        "parts": [
          {
            "name": "Tơ capron (9,04 kg · 86,3%)",
            "value": 9.04,
            "pct": 86.3,
            "tone": "n"
          },
          {
            "name": "H₂O tách ra (1,44 kg · 13,7%)",
            "value": 1.44,
            "pct": 13.7,
            "tone": "o"
          }
        ]
      },
      "sanity": "9,04 kg < 11,3 kg < 13,1 kg (hợp lí cả về tách H₂O lẫn H = 80%)."
    }
  },
  "OT-S4": {
    "coreRule": "Hệ số trùng hợp trung bình n = M(PE) / M₀(C₂H₄) = 280 000 / 28 = 10 000.",
    "trap": "Chia nhầm M₀ thành 24 (quên 4 H) hoặc đếm sai số chữ số 0 của 10 000.",
    "model": {
      "type": "calc",
      "title": "Tính hệ số trùng hợp trung bình của mẫu PE (M = 280 000)",
      "formula": "n = M / M₀",
      "given": [
        [
          "M trung bình PE",
          "280 000 amu"
        ],
        [
          "Mắt xích –CH₂–CH₂–",
          "C₂H₄"
        ],
        [
          "M₀(PE)",
          "2×12 + 4×1 = 28 amu"
        ]
      ],
      "steps": [
        [
          "Bước 1",
          "M₀(C₂H₄) = 24 + 4",
          "28 amu"
        ],
        [
          "Bước 2",
          "n = 280 000 / 28",
          "10 000"
        ]
      ],
      "result": "10000",
      "unit": "",
      "sanity": "10 000 × 28 = 280 000 amu."
    }
  },
  "OT-S5": {
    "coreRule": "Một mắt xích tơ enang (nylon-7) là –NH–(CH₂)₆–CO– (C₇H₁₃NO) có M₀ = M(7-aminoheptanoic acid) − M(H₂O) = 145 − 18 = 127 amu.",
    "trap": "Lấy luôn M = 145 của monomer chưa trừ H₂O, hoặc nhầm với nylon-6 (113 amu).",
    "model": {
      "type": "calc",
      "title": "Tính khối lượng một mắt xích tơ enang (nylon-7)",
      "formula": "M₀ = M(amino acid) − 18",
      "given": [
        [
          "7-aminoheptanoic acid",
          "H₂N–(CH₂)₆–COOH (M = 145)"
        ],
        [
          "Phân tử tách ra",
          "1 H₂O (18 amu)"
        ],
        [
          "Mắt xích tơ enang",
          "–NH–(CH₂)₆–CO– (C₇H₁₃NO)"
        ]
      ],
      "steps": [
        [
          "Bước 1",
          "M₀ = 145 − 18",
          "127 amu"
        ],
        [
          "Bước 2",
          "Kiểm tra: 7×12 + 13 + 14 + 16",
          "127 amu"
        ]
      ],
      "result": "127",
      "unit": "amu",
      "bar": {
        "label": "Bảo toàn khối lượng mỗi mắt xích enang (145 → 127 + 18)",
        "parts": [
          {
            "name": "Mắt xích C₇H₁₃NO (127 · 87,6%)",
            "value": 127,
            "pct": 87.6,
            "tone": "n"
          },
          {
            "name": "H₂O tách ra (18 · 12,4%)",
            "value": 18,
            "pct": 12.4,
            "tone": "o"
          }
        ]
      },
      "sanity": "Enang có thêm 1 nhóm CH₂ (+14 amu) so với capron (113 + 14 = 127)."
    }
  },
  "OT-S6": {
    "coreRule": "1 mắt xích tinh bột (162) → 1 glucose → 2 ethanol → 1 butadiene → 1 mắt xích buna (54); với H = 50%: m(buna) = (324 / 162) × 54 × 0,50 = 54 kg.",
    "trap": "Thấy hệ số 2 trước C₂H₅OH rồi chia nhầm thêm 2 hoặc nhân thêm 2 lần hiệu suất.",
    "model": {
      "type": "chain",
      "title": "Sơ đồ xuôi: 324 kg Tinh bột → Cao su buna (H = 50%)",
      "direction": "forward",
      "nodes": [
        {
          "formula": "C₆H₁₀O₅ (162)",
          "label": "Tinh bột ban đầu",
          "amount": "324 kg (2 kmol)"
        },
        {
          "formula": "2 C₂H₅OH",
          "label": "Lên men trung gian",
          "amount": "tỉ lệ 1 : 2"
        },
        {
          "formula": "[–C₄H₆–]ₙ (54)",
          "label": "Cao su buna (H = 50%)",
          "amount": "54 kg"
        }
      ],
      "arrows": [
        {
          "ratio": "162 → 2×46",
          "eff": "trung gian"
        },
        {
          "ratio": "2×46 → 54",
          "eff": "× 0,50 (cả quá trình)"
        }
      ],
      "summary": "n(mắt xích tinh bột) = 324/162 = 2 kmol ⇒ n(buna) = 2 × 0,50 = 1 kmol ⇒ m(buna) = 1 × 54 = 54 kg",
      "sanity": "324 kg tinh bột cho tối đa 108 kg buna; ở H = 50% thu đúng một nửa là 54 kg."
    }
  },
  "OT-S7": {
    "coreRule": "Trong dung dịch NaOH đun nóng, các polymer chứa liên kết amide/peptide (tơ tằm, nylon-6,6) hoặc liên kết ester (tơ lapsan, PMMA) đều bị thủy phân; tinh bột chỉ thủy phân trong acid/enzyme.",
    "trap": "Bẫy kép: đếm nhầm tinh bột (không thủy phân trong kiềm) hoặc bỏ sót PMMA (nhóm ester ở nhánh vẫn thủy phân tạo muối + CH₃OH).",
    "model": {
      "type": "classify",
      "title": "Đếm polymer thủy phân trong dung dịch NaOH đun nóng",
      "criterion": "Có phản ứng thủy phân với dung dịch NaOH nóng",
      "matched": [
        {
          "name": "Tơ tằm",
          "reason": "Protein chứa liên kết peptide –CO–NH– bị thủy phân"
        },
        {
          "name": "Nylon-6,6",
          "reason": "Polyamide chứa liên kết –CO–NH– bị thủy phân"
        },
        {
          "name": "Tơ lapsan (PET)",
          "reason": "Polyester chứa –CO–O– mạch chính bị cắt mạch"
        },
        {
          "name": "PMMA",
          "reason": "Chứa nhóm ester –COOCH₃ ở nhánh, thủy phân giữ nguyên mạch"
        }
      ],
      "excluded": [
        {
          "name": "Tinh bột",
          "reason": "Chỉ thủy phân trong môi trường acid/enzyme, bền với NaOH"
        },
        {
          "name": "PE",
          "reason": "Hydrocarbon no mạch C–C, không thủy phân"
        },
        {
          "name": "PS",
          "reason": "Hydrocarbon có vòng thơm, không thủy phân"
        },
        {
          "name": "Cao su buna",
          "reason": "Hydrocarbon không no, không thủy phân trong kiềm"
        }
      ],
      "count": 4
    }
  },
  "OT-S8": {
    "coreRule": "Polymer chứa N trong danh sách gồm polyamide (nylon-6), protein (tơ tằm) và dẫn xuất acrylonitrile –CN (tơ nitron, cao su buna-N); lapsan, visco và buna-S không chứa N.",
    "trap": "Thấy chữ 'S' trong cao su buna-S tưởng có S/N — thực chất buna-S từ buta-1,3-diene và styrene chỉ chứa C, H.",
    "model": {
      "type": "classify",
      "title": "Đếm số polymer có chứa nguyên tố nitrogen (N)",
      "criterion": "Phân tử chứa nguyên tố N",
      "matched": [
        {
          "name": "Tơ nylon-6 (capron)",
          "reason": "Polyamide chứa nhóm –CO–NH–"
        },
        {
          "name": "Tơ nitron (olon)",
          "reason": "PAN chứa nhóm nitrile –CN"
        },
        {
          "name": "Tơ tằm",
          "reason": "Protein gồm các gốc α-amino acid (có N)"
        },
        {
          "name": "Cao su buna-N",
          "reason": "Đồng trùng hợp với CH₂=CH–CN (có N)"
        }
      ],
      "excluded": [
        {
          "name": "Tơ lapsan (PET)",
          "reason": "Polyester C₁₀H₈O₄, chỉ gồm C, H, O"
        },
        {
          "name": "Tơ visco",
          "reason": "Cellulose tái sinh (C₆H₁₀O₅)ₙ, chỉ gồm C, H, O"
        },
        {
          "name": "Cao su buna-S",
          "reason": "Từ buta-1,3-diene + styrene, chỉ gồm C, H"
        }
      ],
      "count": 4
    }
  }
});
