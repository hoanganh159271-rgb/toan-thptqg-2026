/* Mô hình trực quan, giải thích từng đáp án và bẫy riêng cho cả 84 câu hỏi Polymer. */
window.POLYMER_QGUIDES = {
  "SGK-1": {
    coreRule: "Trong nhóm chất dẻo phổ thông, chỉ PVC chứa nguyên tử chlorine (–Cl) gắn vào mạch carbon.",
    trap: "Đừng nhầm PE, PS (chỉ gồm C, H) hay PPF (chỉ gồm C, H, O) với polymer chứa halogen.",
    choiceNotes: [
      "Loại: PE là polyethylene, mắt xích –CH₂–CH₂– chỉ có C và H.",
      "Đúng: PVC là poly(vinyl chloride), mắt xích –CH₂–CH(Cl)– chứa 1 nguyên tử Cl.",
      "Loại: PS là polystyrene, mắt xích –CH₂–CH(C₆H₅)– chỉ có C và H.",
      "Loại: PPF là poly(phenol formaldehyde), chỉ chứa C, H và O."
    ],
    model: {
      type: "compare",
      title: "So sánh thành phần nguyên tố 4 chất dẻo",
      headers: ["Kí hiệu", "Mắt xích đặc trưng", "Nguyên tố", "Kết luận"],
      rows: [
        ["PE", "–CH₂–CH₂–", "C, H", "Loại", false],
        ["PVC", "–CH₂–CH(Cl)–", "C, H, Cl", "Chọn (có Cl)", true],
        ["PS", "–CH₂–CH(C₆H₅)–", "C, H", "Loại", false],
        ["PPF", "Vòng phenol + cầu –CH₂–", "C, H, O", "Loại", false]
      ]
    }
  },
  "SGK-2": {
    coreRule: "Tên polymer trùng hợp ghép 'poly' trước tên monomer; polystyrene viết tắt là PS.",
    trap: "Tránh nhầm giữa PP (từ propylene) và PS (từ styrene); chữ S lấy từ Styrene.",
    choiceNotes: [
      "Loại: PE được điều chế từ ethylene (CH₂=CH₂).",
      "Loại: PP được điều chế từ propylene (CH₂=CH–CH₃).",
      "Loại: PVC được điều chế từ vinyl chloride (CH₂=CH–Cl).",
      "Đúng: Styrene (CH₂=CH–C₆H₅) mở nối đôi ở nhánh vinyl tạo polystyrene (PS)."
    ],
    model: {
      type: "molecule",
      polymer: "PS",
      focus: "Liên kết đôi C=C ở nhánh vinyl của styrene mở ra để nối mạch; vòng benzene C₆H₅ giữ nguyên làm nhóm thế.",
      callout: "n CH₂=CH–C₆H₅ → [–CH₂–CH(C₆H₅)–]ₙ (PS)",
      highlight: "ring"
    }
  },
  "SGK-3": {
    coreRule: "Muốn tìm monomer của polymer trùng hợp, đóng nối đơn giữa hai C mạch chính lại thành nối đôi C=C.",
    trap: "Đọc kĩ chữ cái thứ hai trong PE (Ethylene), không nhầm với PP (Propylene) hay PVC (Vinyl chloride).",
    choiceNotes: [
      "Đúng: Ethylene (CH₂=CH₂) trùng hợp tạo mắt xích –CH₂–CH₂– của polyethylene (PE).",
      "Loại: Propylene (CH₂=CH–CH₃) tạo PP có thêm nhánh –CH₃.",
      "Loại: Styrene (CH₂=CH–C₆H₅) tạo PS có vòng phenyl.",
      "Loại: Vinyl chloride (CH₂=CH–Cl) tạo PVC có nguyên tử Cl."
    ],
    model: {
      type: "molecule",
      polymer: "PE",
      focus: "Mắt xích –CH₂–CH₂– chỉ gồm hai nhóm CH₂ nối với nhau; khôi phục nối đôi thu về CH₂=CH₂.",
      callout: "[–CH₂–CH₂–]ₙ ⇐ n CH₂=CH₂ (Ethylene)",
      highlight: "C=C"
    }
  },
  "SGK-4": {
    coreRule: "Trùng hợp mở nối đôi không tách nước; trùng ngưng nối –NH₂ với –COOH và tách H₂O theo quy ước mạch dài.",
    trap: "Nhớ ghi hệ số n, dấu ngoặc vuông, hai gạch nối chìa ra ngoài ngoặc và đúng số phân tử H₂O ở ý b (nH₂O) và ý c (2nH₂O).",
    model: {
      type: "molecule",
      polymer: ["PP", "N6", "N66"],
      focus: "Ý a) giữ nguyên nhánh –CH₃; ý b) một đầu –NH₂ gặp một đầu –COOH tách nH₂O; ý c) hai đầu phản ứng mỗi phân tử tách 2nH₂O.",
      callout: "a) Trùng hợp PP | b) Trùng ngưng tạo N6 (+ nH₂O) | c) Đồng trùng ngưng tạo N6,6 (+ 2nH₂O)",
      highlight: "amide"
    }
  },
  "SGK-5": {
    coreRule: "Cao su buna-S được đồng trùng hợp từ buta-1,3-diene ('buna') và styrene ('S').",
    trap: "Chữ S trong buna-S là viết tắt của Styrene, tuyệt đối không phải nguyên tố Sulfur (chất lưu hóa cao su).",
    choiceNotes: [
      "Loại: CH₂=CH₂ là ethylene (1 nối đôi), không tạo được cao su buna.",
      "Loại: Sulfur (S) dùng để lưu hóa tạo cầu nối ngang sau khi đã có cao su, không phải monomer.",
      "Loại: CH₂=CH–CH₂–CH₃ là but-1-ene, chỉ có 1 nối đôi nên không phải buta-1,3-diene.",
      "Đúng: Đồng trùng hợp buta-1,3-diene (CH₂=CH–CH=CH₂) với styrene (C₆H₅–CH=CH₂) tạo cao su buna-S."
    ],
    model: {
      type: "molecule",
      polymer: "BS",
      focus: "Hai monomer cùng tham gia nối mạch qua các liên kết π: mắt xích butadiene giữ 1 nối đôi, xen kẽ với mắt xích styrene.",
      callout: "n CH₂=CH–CH=CH₂ + m C₆H₅–CH=CH₂ → Cao su buna-S",
      highlight: "ring"
    }
  },
  "SGK-6": {
    coreRule: "Methyl cyanoacrylate trùng hợp qua liên kết C=C, giữ cả hai nhóm thế –CN và –COOCH₃ trên cùng một nguyên tử C.",
    trap: "Dù có nhóm ester –COOCH₃, phản ứng đóng rắn keo 502 là trùng hợp nối đôi C=C nên không tách nước hay methanol.",
    model: {
      type: "molecule",
      polymer: "GLUE",
      focus: "Nối đôi giữa CH₂ và C mang hai nhóm thế mở ra thành mạch chính –CH₂–C(CN)(COOCH₃)–.",
      callout: "n CH₂=C(CN)–COOCH₃ → [–CH₂–C(CN)(COOCH₃)–]ₙ",
      highlight: "CN"
    }
  },
  "DC-1": {
    coreRule: "Monomer là các phân tử nhỏ ban đầu phản ứng với nhau để tạo nên polymer.",
    trap: "Phân biệt rõ monomer (phân tử độc lập ban đầu) với mắt xích (đơn vị đã gắn vào mạch polymer).",
    choiceNotes: [
      "Đúng: Monomer là các phân tử nhỏ phản ứng trực tiếp với nhau để tạo thành mạch polymer.",
      "Loại: Đơn vị lặp đang nằm trong mạch gọi là mắt xích, không còn là monomer tự do.",
      "Loại: Không phải phân tử nhỏ nào cũng là monomer, và ở trùng ngưng thì mắt xích mất đi các nguyên tử tách ra thành H₂O.",
      "Loại: Hai nhóm chức hay liên kết bội mới là điều kiện cấu tạo thường gặp, không phải định nghĩa đầy đủ (ví dụ không có nhóm phản ứng phù hợp vẫn không tạo polymer)."
    ],
    model: {
      type: "compare",
      title: "Phân biệt Monomer và Mắt xích",
      headers: ["Khái niệm", "Trạng thái hóa học", "Ví dụ (PVC)", "Kết luận"],
      rows: [
        ["Monomer (Đúng)", "Phân tử nhỏ ban đầu tham gia phản ứng", "CH₂=CH–Cl", "Chọn A", true],
        ["Mắt xích (B)", "Đơn vị cấu trúc lặp lại trong mạch", "–CH₂–CH(Cl)–", "Loại B", false],
        ["Nhầm trùng ngưng (C)", "Mắt xích có thể khác thành phần monomer", "N6: M₀ = 113 < 131", "Loại C", false],
        ["Điều kiện rộng (D)", "Chưa đủ để định nghĩa monomer", "Nhiều chất không trùng hợp", "Loại D", false]
      ]
    }
  },
  "DC-2": {
    coreRule: "Polyethylene (PE) có mắt xích –CH₂–CH₂– nên monomer tương ứng là ethylene (CH₂=CH₂).",
    trap: "Đừng chọn CH≡CH (acetylene) hay CH₂=CH–CH₃ (propylene, dùng cho PP).",
    choiceNotes: [
      "Loại: CH₂=CH–CH₃ là propylene, tạo polypropylene (PP).",
      "Đúng: CH₂=CH₂ (ethylene) mở nối đôi tạo [–CH₂–CH₂–]ₙ (PE).",
      "Loại: CH≡CH là acetylene (alkyne), không dùng trực tiếp trùng hợp thành PE.",
      "Loại: CH₂=CH–CH=CH₂ là buta-1,3-diene, dùng điều chế cao su buna."
    ],
    model: {
      type: "molecule",
      polymer: "PE",
      focus: "Ethylene gồm 2 C và 4 H liên kết đôi; sau trùng hợp thành đơn vị –CH₂–CH₂–.",
      callout: "n CH₂=CH₂ → [–CH₂–CH₂–]ₙ",
      highlight: "C=C"
    }
  },
  "DC-3": {
    coreRule: "Polypropylene (PP) được tổng hợp bằng phản ứng trùng hợp propylene (CH₂=CH–CH₃).",
    trap: "Nhóm –CH₃ của propylene trở thành nhánh phụ ở C số 2 chứ không kéo dài mạch chính thành 3 carbon liên tiếp.",
    choiceNotes: [
      "Đúng: CH₂=CH–CH₃ (propylene) trùng hợp qua C=C tạo [–CH₂–CH(CH₃)–]ₙ (PP).",
      "Loại: CH₂=CH₂ là ethylene, tạo PE.",
      "Loại: CH≡CH là acetylene, không phải monomer của PP.",
      "Loại: CH₂=CH–CH=CH₂ là buta-1,3-diene, tạo cao su buna."
    ],
    model: {
      type: "molecule",
      polymer: "PP",
      focus: "Chỉ hai carbon mang liên kết đôi đi vào xương sống mạch; nhóm –CH₃ nằm ngoài làm nhánh thế.",
      callout: "n CH₂=CH–CH₃ → [–CH₂–CH(CH₃)–]ₙ",
      highlight: "C=C"
    }
  },
  "DC-4": {
    coreRule: "PMMA từ methyl methacrylate CH₂=C(CH₃)–COOCH₃; nylon-6 từ 6-aminohexanoic acid H₂N–(CH₂)₅–COOH (đủ 6 C).",
    trap: "Đếm tổng số C của amino acid tạo nylon-6: 5 C trong (CH₂)₅ cộng 1 C trong –COOH mới bằng 6; nếu viết (CH₂)₆ thì thành 7 C (nylon-7/enang).",
    choiceNotes: [
      "Loại: CH₃–COO–CH=CH₂ là vinyl acetate (tạo PVAc), không phải methyl methacrylate tạo PMMA.",
      "Loại: H₂N–(CH₂)₆–COOH có 6 + 1 = 7 carbon (tạo tơ enang), không phải nylon-6.",
      "Đúng: Methyl methacrylate CH₂=C(CH₃)–COOCH₃ tạo PMMA và H₂N–(CH₂)₅–COOH (6 C) tạo nylon-6.",
      "Loại: CH₂=CH–COOCH₃ thiếu nhóm CH₃ ở C số 2 (tạo PMA), và H₂N–(CH₂)₆–COOH có 7 carbon."
    ],
    model: {
      type: "molecule",
      polymer: ["PMMA", "N6"],
      focus: "PMMA cần đủ cả hai nhánh –CH₃ và –COOCH₃ trên C2; nylon-6 cần đúng 6 C tính cả carbon của nhóm –COOH.",
      callout: "CH₂=C(CH₃)–COOCH₃ (PMMA) + H₂N–(CH₂)₅–COOH (6C → N6)",
      highlight: "COOCH3"
    }
  },
  "DC-5": {
    coreRule: "Số mắt xích lặp lại trong một phân tử polymer được gọi tổng quát là hệ số polymer hóa (độ polymer hóa, kí hiệu n).",
    trap: "Dù 'hệ số trùng hợp' hay dùng cho polymer trùng hợp, khái niệm chuẩn bao quát cả trùng ngưng và thiên nhiên là 'hệ số polymer hóa'.",
    choiceNotes: [
      "Loại: Số monomer là số phân tử ban đầu, không phải tên đại lượng n đặc trưng cho độ dài mạch.",
      "Đúng: Hệ số polymer hóa (hoặc độ polymer hóa) là số mắt xích lặp lại trong phân tử polymer.",
      "Loại: 'Bản chất polymer' chỉ cấu trúc/tính chất hóa học, không phải con số đếm mắt xích.",
      "Loại: Hệ số trùng hợp chỉ hẹp cho phản ứng trùng hợp, không bao quát polymer trùng ngưng hay cellulose."
    ],
    model: {
      type: "calc",
      title: "Ý nghĩa hệ số polymer hóa n",
      formula: "n = M_polymer / M₀",
      given: [
        ["M_polymer", "Phân tử khối trung bình của cả mạch"],
        ["M₀", "Khối lượng 1 mắt xích lặp lại"],
        ["n", "Số mắt xích trong 1 phân tử (không thứ nguyên)"]
      ],
      steps: [
        ["1", "Xác định đơn vị lặp lại [M₀]ₙ", "Áp dụng cho mọi polymer"],
        ["2", "Chia M trung bình cho M₀", "Thu được n (hệ số polymer hóa)"]
      ],
      result: "Hệ số polymer hóa",
      unit: "",
      sanity: "Tên tổng quát dùng chung cho cả trùng hợp, trùng ngưng và polymer thiên nhiên."
    }
  },
  "DC-6": {
    coreRule: "Tơ capron (nylon-6) có đúng 6 carbon mỗi mắt xích: 5 nhóm CH₂ và 1 nhóm CO trong liên kết amide –NH–(CH₂)₅–CO–.",
    trap: "Đừng đếm nhầm thành (CH₂)₆ vì carbon trong nhóm –CO– đã tính là carbon số 6; phương án D là nylon-6,6.",
    choiceNotes: [
      "Đúng: [–NH–(CH₂)₅–CO–]ₙ có 5 C ở (CH₂)₅ + 1 C ở CO = 6 C và mang liên kết amide đặc trưng.",
      "Loại: [–NH–(CH₂)₂–CO–]ₙ chỉ có 3 carbon trong mắt xích, không phải nylon-6.",
      "Loại: [–CH₂–CH=CH–CH₂–]ₙ là công thức của cao su buna (không có N, O).",
      "Loại: [–NH–(CH₂)₆–NH–CO–(CH₂)₄–CO–]ₙ là công thức của nylon-6,6 (từ hai monomer 6 C)."
    ],
    model: {
      type: "molecule",
      polymer: "N6",
      focus: "Đếm mạch carbon từ đầu N sang đầu C=O: 5 nhóm CH₂ nối tiếp với 1 nhóm C=O cho tổng cộng 6 C.",
      callout: "–NH–(CH₂)₅–CO– : 5 C + 1 C = 6 C → Nylon-6 (Capron)",
      highlight: "amide"
    }
  },
  "DC-7": {
    coreRule: "Trùng hợp kết hợp nhiều monomer thành polymer mà không tách ra phân tử nhỏ nào.",
    trap: "Đừng nhầm với 'trùng ngưng' (có tách phân tử nhỏ như H₂O) hoặc từ chung chung 'tổng hợp'.",
    choiceNotes: [
      "Đúng: Trùng hợp là quá trình kết hợp nhiều monomer giống hoặc tương tự nhau tạo polymer và không tách phân tử nhỏ.",
      "Loại: Peptide hóa chỉ sự tạo liên kết peptide giữa amino acid (có tách H₂O).",
      "Loại: 'Tổng hợp' là tên nhóm nguồn gốc chung, không phải tên riêng của cơ chế không tách phân tử nhỏ.",
      "Loại: Trùng ngưng luôn giải phóng phân tử nhỏ (thường là H₂O)."
    ],
    model: {
      type: "compare",
      title: "So sánh Trùng hợp và Trùng ngưng",
      headers: ["Phản ứng", "Điều kiện monomer", "Sản phẩm phụ", "Kết luận"],
      rows: [
        ["Trùng hợp (Chọn A)", "Có nối đôi C=C hoặc vòng kém bền", "Không tách phân tử nhỏ", "Đúng định nghĩa", true],
        ["Trùng ngưng (D)", "Có ≥ 2 nhóm chức phản ứng", "Có tách phân tử nhỏ (H₂O...)", "Loại D", false],
        ["Peptide hóa (B)", "Amino acid tạo liên kết peptide", "Có tách H₂O", "Loại B", false],
        ["Tổng hợp (C)", "Thuật ngữ chỉ nguồn gốc nhân tạo", "Không chỉ cơ chế", "Loại C", false]
      ]
    }
  },
  "DC-8": {
    coreRule: "Trùng ngưng là phản ứng kết hợp monomer thành polymer đồng thời giải phóng phân tử nhỏ (thường là H₂O).",
    trap: "Nhìn cụm 'giải phóng các phân tử nhỏ, thường là nước' để chọn ngay trùng ngưng thay vì trùng hợp.",
    choiceNotes: [
      "Đúng: Trùng ngưng nối các monomer có ít nhất 2 nhóm chức và tách ra phân tử nhỏ như H₂O.",
      "Loại: Nhiệt phân là phản ứng phân hủy chất bằng nhiệt, thường làm gãy mạch chứ không tổng hợp polymer.",
      "Loại: Trùng hợp không giải phóng phân tử nhỏ kèm theo.",
      "Loại: Phản ứng trao đổi không phải tên phản ứng tạo polymer từ monomer."
    ],
    model: {
      type: "molecule",
      polymer: "N66",
      focus: "Nhóm –COOH mất –OH và nhóm –NH₂ mất –H để nối thành –CO–NH– và tách ra H₂O.",
      callout: "–COOH + H₂N– → –CO–NH– + H₂O (Trùng ngưng)",
      highlight: "amide"
    }
  },
  "DC-9": {
    coreRule: "Hệ số polymer hóa n = M_trung bình / M₀, với M₀(PVC) = M(C₂H₃Cl) = 62,5 amu.",
    trap: "Không lấy 35 000 chia cho 35,5 (Cl) hay 64,5; nhớ nhân đúng 62,5 × 560 = 35 000.",
    choiceNotes: [
      "Đúng: M₀(–CH₂–CHCl–) = 2×12 + 3×1 + 35,5 = 62,5 ⇒ n = 35 000 / 62,5 = 560.",
      "Loại: 506 là số đảo chữ số gây nhiễu (506 × 62,5 = 31 625 ≠ 35 000).",
      "Loại: 460 × 62,5 = 28 750 ≠ 35 000.",
      "Loại: 600 × 62,5 = 37 500 ≠ 35 000."
    ],
    model: {
      type: "calc",
      title: "Tính hệ số polymer hóa n của PVC",
      formula: "n = M / M₀",
      given: [
        ["M(PVC)", "35 000 amu"],
        ["Mắt xích PVC", "–CH₂–CH(Cl)– (C₂H₃Cl)"],
        ["M₀(PVC)", "2×12 + 3×1 + 35,5 = 62,5 amu"]
      ],
      steps: [
        ["Bước 1", "Tính M₀ = 24 + 3 + 35,5", "62,5 amu"],
        ["Bước 2", "Chia n = 35 000 / 62,5", "560"]
      ],
      result: "560",
      unit: "mắt xích",
      sanity: "Thử ngược: 560 × 62,5 = 35 000 amu (khớp đề)."
    }
  },
  "DC-DS1": {
    coreRule: "PVC [–CH₂–CH(Cl)–]ₙ là polymer tổng hợp từ vinyl chloride (CH₂=CH–Cl), mỗi mắt xích có công thức C₂H₃Cl.",
    trap: "Ý b dễ lừa với allyl chloride (3 carbon); ý d dễ lừa tăng thêm 2 H thành C₂H₅Cl.",
    model: {
      type: "tf_grid",
      title: "Kiểm tra nhanh 4 ý về PVC",
      polymer: "PVC",
      summary: "Monomer CH₂=CH–Cl có 2 C, 3 H, 1 Cl; trùng hợp giữ nguyên thành phần nguyên tử nên mắt xích vẫn là C₂H₃Cl.",
      rows: [
        { tag: "a", concept: "Nguồn gốc & tên gọi", verdict: true, fix: "PVC là polymer tổng hợp, tên poly(vinyl chloride)." },
        { tag: "b", concept: "Công thức monomer", verdict: false, fix: "Sai (CH₂=CH–CH₂–Cl là allyl chloride, 3C). Đúng: CH₂=CH–Cl (2C)." },
        { tag: "c", concept: "Phản ứng điều chế", verdict: true, fix: "Trùng hợp mở nối đôi C=C của vinyl chloride tạo PVC." },
        { tag: "d", concept: "Thành phần mắt xích", verdict: false, fix: "Sai (C₂H₅Cl dư 2H). Đúng: C₂H₃Cl (M₀ = 62,5)." }
      ]
    }
  },
  "DC-DS2": {
    coreRule: "Trùng hợp mở liên kết bội/vòng và KHÔNG tách phân tử nhỏ; trùng ngưng cần ≥ 2 nhóm chức và CÓ tách phân tử nhỏ.",
    trap: "Đọc lướt dễ bị đảo ngược hai khái niệm 'có tách' và 'không tách' ở ý a và ý b.",
    model: {
      type: "tf_grid",
      title: "Phân biệt bản chất Trùng hợp & Trùng ngưng",
      summary: "Hai ý đầu cố tình tráo khái niệm tách phân tử nhỏ; hai ý sau nêu đúng điều kiện cấu tạo của monomer.",
      rows: [
        { tag: "a", concept: "Sản phẩm phụ trùng hợp", verdict: false, fix: "Sai: Trùng hợp KHÔNG giải phóng phân tử nhỏ như H₂O." },
        { tag: "b", concept: "Sản phẩm phụ trùng ngưng", verdict: false, fix: "Sai: Trùng ngưng LUÔN tách ra phân tử nhỏ (thường là H₂O)." },
        { tag: "c", concept: "Cấu tạo monomer trùng hợp", verdict: true, fix: "Đúng: Cần có liên kết bội (C=C) hoặc vòng kém bền để mở mạch." },
        { tag: "d", concept: "Cấu tạo monomer trùng ngưng", verdict: true, fix: "Đúng: Phải có ít nhất 2 nhóm chức có khả năng phản ứng nối mạch." }
      ]
    }
  },
  "DC-S1": {
    coreRule: "Các monomer có nối đôi C=C (PE, PMMA, PVC, PAN) đi theo con đường trùng hợp; hai nhóm chức (PPF, nylon-6,6) đi theo trùng ngưng.",
    trap: "PMMA có nhóm chức ester ở nhánh nhưng mạch chính vẫn sinh ra do mở nối đôi C=C nên là trùng hợp, đừng nhầm sang trùng ngưng.",
    model: {
      type: "classify",
      title: "Phân loại 6 polymer theo phản ứng điều chế",
      criterion: "Điều chế bằng phản ứng TRÙNG HỢP",
      matched: [
        { name: "PE", reason: "Trùng hợp CH₂=CH₂ (có C=C)" },
        { name: "PMMA", reason: "Trùng hợp CH₂=C(CH₃)–COOCH₃ (có C=C)" },
        { name: "PVC", reason: "Trùng hợp CH₂=CH–Cl (có C=C)" },
        { name: "Polyacrylonitrile (PAN)", reason: "Trùng hợp CH₂=CH–CN (có C=C)" }
      ],
      excluded: [
        { name: "PPF", reason: "Trùng ngưng phenol + formaldehyde (tách H₂O)" },
        { name: "Nylon-6,6", reason: "Trùng ngưng diamine + diacid (tách H₂O)" }
      ],
      count: 4
    }
  },
  "DC-S2": {
    coreRule: "Teflon (PTFE) có mắt xích –CF₂–CF₂– (C₂F₄) nên M₀ = 2×12 + 4×19 = 100 amu.",
    trap: "Nguyên tử khối của Fluorine (F) là 19 (không phải 18 hay 35,5); một mắt xích Teflon có tới 4 nguyên tử F.",
    model: {
      type: "calc",
      title: "Tính hệ số polymer hóa của Teflon (PTFE)",
      formula: "n = M / M₀",
      given: [
        ["Mắt xích", "–CF₂–CF₂– (C₂F₄)"],
        ["Nguyên tử khối", "C = 12; F = 19"],
        ["M trung bình", "400 000 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 2×12 + 4×19", "24 + 76 = 100 amu"],
        ["Bước 2", "n = 400 000 / 100", "4 000"]
      ],
      result: "4 000",
      unit: "mắt xích",
      bar: {
        label: "Tỉ lệ khối lượng trong 1 mắt xích C₂F₄ (100 amu)",
        parts: [
          { name: "2 C (24)", value: 24, pct: 24, tone: "c" },
          { name: "4 F (76)", value: 76, pct: 76, tone: "f" }
        ]
      },
      sanity: "4 000 × 100 = 400 000 amu."
    }
  },
  "DC-S3": {
    coreRule: "2 C₂H₅OH (92 g) → 1 C₄H₆ (54 g) → 1 mắt xích buna (54 g). Khi tính ngược về nguyên liệu phải CHIA cho hiệu suất.",
    trap: "Quên hệ số 2 trước C₂H₅OH (lấy 46 g thay vì 92 g) hoặc nhân nhầm thay vì chia hiệu suất.",
    model: {
      type: "chain",
      title: "Sơ đồ ngược: Cao su buna → Ethanol",
      direction: "reverse",
      nodes: [
        { formula: "2 C₂H₅OH", label: "Ethanol cần dùng", amount: "230 g" },
        { formula: "C₄H₆", label: "Buta-1,3-diene", amount: "H₁ = 50%" },
        { formula: "[–C₄H₆–]ₙ", label: "Cao su buna", amount: "54 g" }
      ],
      arrows: [
        { ratio: "92 g → 54 g", eff: "÷ 0,50" },
        { ratio: "54 g → 54 g", eff: "÷ 0,80" }
      ],
      summary: "m(ethanol) = 54 × (92 / 54) ÷ (0,50 × 0,80) = 92 ÷ 0,40 = 230 g",
      sanity: "Thử xuôi: 230 × (54/92) × 0,50 × 0,80 = 135 × 0,40 = 54 g (khớp đề)."
    }
  },
  "CD-1": {
    coreRule: "Teflon (PTFE) bền nhiệt, bền hóa chất, hệ số ma sát nhỏ và thuộc nhóm chất dẻo.",
    trap: "Không nhầm teflon (lớp phủ chống dính trên chảo, vật liệu chất dẻo chịu nhiệt) với cao su hay keo dán.",
    choiceNotes: [
      "Đúng: Teflon (polytetrafluoroethylene, PTFE) được xếp vào nhóm chất dẻo.",
      "Loại: Tơ tổng hợp là các polymer kéo sợi như capron, nylon-6,6, nitron, lapsan.",
      "Loại: Cao su tổng hợp cần tính đàn hồi cao như buna, isoprene, chloroprene.",
      "Loại: Keo dán gồm nhựa vá săm, epoxy, poly(urea-formaldehyde)."
    ],
    model: {
      type: "molecule",
      polymer: "PTFE",
      focus: "Bốn nguyên tử F bao bọc chặt mạch carbon tạo lớp phủ trơ hóa học, chịu nhiệt và chống dính — thuộc nhóm chất dẻo.",
      callout: "n CF₂=CF₂ → [–CF₂–CF₂–]ₙ (Teflon · Chất dẻo)",
      highlight: "F"
    }
  },
  "CD-2": {
    coreRule: "PVC bền, cách điện tốt và phối được với chất hóa dẻo nên làm ống nước cứng lẫn đồ giả da, vải che mưa mềm.",
    trap: "Không nhầm PVC với PVA (làm tơ/keo) hay PS (cứng giòn làm hộp xốp, vỏ đồ điện).",
    choiceNotes: [
      "Loại: PVA là poly(vinyl alcohol), không dùng phổ biến làm ống dẫn nước hay giả da.",
      "Loại: PP dùng làm hộp thực phẩm, dây thừng, bao bì, ít dùng cho giả da PVC.",
      "Đúng: PVC dùng làm ống dẫn nước (không hóa dẻo) và đồ giả da, vải che mưa (khi thêm chất hóa dẻo).",
      "Loại: PS cứng giòn, chủ yếu làm xốp cách nhiệt, hộp đựng, vỏ thiết bị."
    ],
    model: {
      type: "compare",
      title: "Ứng dụng 4 polymer phổ biến",
      headers: ["Polymer", "Đặc tính gia công", "Ứng dụng tiêu biểu", "Kết luận"],
      rows: [
        ["PVA", "Tan/bền ẩm thấp hơn PVC", "Keo, màng hòa tan", "Loại", false],
        ["PP", "Bền cơ học, nhẹ", "Hộp nhựa, bao bì, sợi", "Loại", false],
        ["PVC", "Cứng hoặc hóa dẻo mềm", "Ống nước, giả da, áo mưa", "Chọn C", true],
        ["PS", "Cứng, trong hoặc xốp", "Xốp PS, vỏ nhựa", "Loại", false]
      ]
    }
  },
  "CD-3": {
    coreRule: "Theo câu hỏi nhận biết phổ thông trong tài liệu, đốt mẫu thử phân biệt da thật (protein, mùi khét đặc trưng) và giả da PVC.",
    trap: "Chỉ đối chiếu theo kiến thức phân biệt trong tài liệu (không tự đốt thử nhựa PVC ngoài thực tế vì khói chứa khí độc).",
    choiceNotes: [
      "Đúng: Theo câu hỏi nhận biết trong tài liệu, đốt thử cho hiện tượng và mùi khác nhau giữa protein (da thật) và nhựa PVC (giả da).",
      "Loại: Thủy phân không phải phép thử trực tiếp nhanh trên miếng da thành phẩm theo tài liệu.",
      "Loại: Ngửi ở trạng thái nguội không phân biệt chắc chắn vì đều có mùi phụ gia/hương liệu.",
      "Loại: Cắt chỉ thấy cấu trúc bề mặt chứ không nhận biết được bản chất hóa học theo bài học."
    ],
    model: {
      type: "compare",
      title: "Phân biệt da thật và giả da PVC (theo tài liệu)",
      headers: ["Phương pháp", "Da thật (Protein)", "Giả da (PVC)", "Kết luận"],
      rows: [
        ["Đốt thử", "Cháy sém, mùi khét tóc/sừng", "Chảy sệt, khói hắc chứa HCl", "Chọn A", true],
        ["Thủy phân", "Cần môi trường kiềm/acid nóng", "Không thực hiện nhanh tại chỗ", "Loại B", false],
        ["Ngửi nguội", "Dễ lẫn mùi thuộc da", "Dễ lẫn mùi chất hóa dẻo", "Loại C", false],
        ["Cắt", "Khó phân biệt nếu ép vân", "Ép vân giống da thật", "Loại D", false]
      ]
    }
  },
  "CD-4": {
    coreRule: "Trong bốn chất dẻo PE, PVC, PS, PPF, chỉ PVC có nguyên tử chlorine (Cl) trong mắt xích –CH₂–CH(Cl)–.",
    trap: "Đọc kĩ vị trí đáp án B (PVC) và không nhầm với các polymer chứa N hay O.",
    choiceNotes: [
      "Loại: PE có công thức [–CH₂–CH₂–]ₙ, chỉ chứa C và H.",
      "Đúng: PVC có mắt xích –CH₂–CH(Cl)– chứa 1 nguyên tử Cl (chiếm 56,8% khối lượng).",
      "Loại: PS có mắt xích –CH₂–CH(C₆H₅)–, chỉ chứa C và H.",
      "Loại: PPF có cấu tạo từ phenol và formaldehyde, chỉ chứa C, H và O."
    ],
    model: {
      type: "molecule",
      polymer: "PVC",
      focus: "Nguyên tử Cl gắn trực tiếp lên carbon số 2 của mắt xích là điểm nhận diện hóa học của PVC.",
      callout: "Mắt xích C₂H₃Cl → có 1 Cl (M₀ = 62,5; %Cl = 56,8%)",
      highlight: "Cl"
    }
  },
  "CD-5": {
    coreRule: "Trùng hợp monomer styrene (CH₂=CH–C₆H₅) thu được polystyrene, viết tắt là PS.",
    trap: "Không nhầm chữ S trong PS (polystyrene) với PVC hay PP.",
    choiceNotes: [
      "Loại: PE tạo từ ethylene (CH₂=CH₂).",
      "Loại: PP tạo từ propylene (CH₂=CH–CH₃).",
      "Loại: PVC tạo từ vinyl chloride (CH₂=CH–Cl).",
      "Đúng: Styrene trùng hợp tạo polystyrene, kí hiệu là PS."
    ],
    model: {
      type: "molecule",
      polymer: "PS",
      focus: "Liên kết đôi ngoài vòng mở ra nối các mắt xích –CH₂–CH(C₆H₅)– thành chuỗi PS.",
      callout: "n C₆H₅–CH=CH₂ → [–CH₂–CH(C₆H₅)–]ₙ (PS)",
      highlight: "ring"
    }
  },
  "CD-6": {
    coreRule: "PPF (nhựa phenol formaldehyde) được tổng hợp bằng cách đun nóng phenol với formaldehyde (HCHO) có xúc tác acid.",
    trap: "Tránh nhầm công thức HCHO (formaldehyde) với HCOOH (formic acid) hoặc CH₃CHO (acetaldehyde).",
    choiceNotes: [
      "Loại: CH₃COOH là acetic acid, không tạo cầu –CH₂– với phenol.",
      "Loại: CH₃CHO là acetaldehyde (2 carbon), không phải formaldehyde.",
      "Loại: HCOOH là formic acid, không dùng để tạo nhựa PPF.",
      "Đúng: HCHO (formaldehyde) phản ứng với phenol trong môi trường acid tạo cầu –CH₂– nối các vòng thơm thành PPF."
    ],
    model: {
      type: "molecule",
      polymer: "PPF",
      focus: "Mỗi phân tử HCHO cung cấp nhóm –CH₂– để nối hai vòng phenol và tách ra H₂O.",
      callout: "C₆H₅OH + HCHO (H⁺, t°) → Nhựa PPF + H₂O",
      highlight: "ring"
    }
  },
  "CD-7": {
    coreRule: "Chất dẻo tiêu biểu gồm PE, PP, PVC, PS, PMMA, PTFE, PPF; cần loại bỏ cao su (buna), tơ (PAN, nylon-6,6) và cellulose.",
    trap: "Nếu thấy polybuta-1,3-diene (cao su), PAN (tơ nitron), nylon-6,6 (tơ) hoặc cellulose (polymer thiên nhiên) thì loại ngay dãy đó.",
    choiceNotes: [
      "Đúng: PVC, PE và PPF đều thuộc nhóm chất dẻo trong chương học.",
      "Loại: Polybuta-1,3-diene là cao su buna; PAN là tơ nitron.",
      "Loại: Cellulose không xếp vào chất dẻo; PAN là tơ tổng hợp.",
      "Loại: Nylon-6,6 được xếp vào nhóm tơ tổng hợp."
    ],
    model: {
      type: "compare",
      title: "Kiểm tra phân loại từng dãy",
      headers: ["Dãy chất", "Phân loại từng chất", "Chất lạc nhóm", "Kết luận"],
      rows: [
        ["PVC, PE, PPF", "Chất dẻo · Chất dẻo · Chất dẻo", "Không có", "Chọn A", true],
        ["Buna, PAN, PMMA", "Cao su · Tơ · Chất dẻo", "Buna, PAN", "Loại B", false],
        ["Cellulose, PPF, PAN", "Thiên nhiên · Chất dẻo · Tơ", "Cellulose, PAN", "Loại C", false],
        ["PMMA, PE, nylon-6,6", "Chất dẻo · Chất dẻo · Tơ", "Nylon-6,6", "Loại D", false]
      ]
    }
  },
  "CD-8": {
    coreRule: "Composite luôn là vật liệu tổ hợp gồm ít nhất hai pha khác nhau: pha nền (polymer) và pha cốt (sợi hoặc hạt gia cường).",
    trap: "Đọc kĩ yêu cầu tìm nhận xét SAI: chất dẻo có thể là 1 polymer nguyên chất, nhưng composite thì bắt buộc phải có cả nền và cốt.",
    choiceNotes: [
      "Loại (mệnh đề đúng): Chất dẻo có thể là polymer nguyên chất (như một số ứng dụng PE, PTFE) hoặc phối thêm phụ gia.",
      "Loại (mệnh đề đúng): Đa số chất dẻo thực tế có thêm chất hóa dẻo, chất ổn định, chất độn.",
      "Đúng (mệnh đề SAI cần chọn): Một polymer nguyên chất đơn độc không phải composite vì thiếu pha cốt gia cường.",
      "Loại (mệnh đề đúng): Composite nền polymer tổ hợp hai thành phần chính là pha nền và pha cốt."
    ],
    model: {
      type: "compare",
      title: "Phân biệt Chất dẻo và Composite nền polymer",
      headers: ["Nhận xét", "Tính đúng / sai", "Giải thích cấu tạo", "Lựa chọn"],
      rows: [
        ["A. Một số chất dẻo là polymer nguyên chất", "Đúng", "Ví dụ PE hoặc PTFE tinh khiết", "Không chọn", false],
        ["B. Đa số chất dẻo có thêm thành phần phụ", "Đúng", "Thêm chất hóa dẻo, chất màu, ổn định", "Không chọn", false],
        ["C. Một số composite chỉ gồm 1 polymer nguyên chất", "SAI", "Composite bắt buộc gồm nền + cốt", "Chọn C", true],
        ["D. Composite có nền polymer và thành phần cốt", "Đúng", "Nền liên kết; cốt sợi/hạt gia cường", "Không chọn", false]
      ]
    }
  },
  "CD-9": {
    coreRule: "Chất dẻo là vật liệu polymer có tính dẻo dưới những điều kiện nhiệt độ, áp suất gia công nhất định chứ không nhất thiết mềm ở nhiệt độ thường.",
    trap: "Đất sét, thạch cao nặn được nhưng là chất vô cơ không phải polymer; ngược lại hộp PP hay kính PMMA cứng ở nhiệt độ thường vẫn là chất dẻo.",
    choiceNotes: [
      "Loại: Đất sét ướt là khoáng aluminosilicate vô cơ, không phải vật liệu polymer.",
      "Loại: Thạch cao (CaSO₄·2H₂O) là hợp chất vô cơ, không phải chất dẻo polymer.",
      "Loại: Thủy tinh hữu cơ (PMMA) cứng ở nhiệt độ thường nhưng vẫn hóa dẻo khi gia nhiệt để ép, đúc → vẫn là chất dẻo.",
      "Đúng: Tính dẻo của chất dẻo polymer thể hiện khi có điều kiện nhiệt độ, áp suất hoặc phụ gia phù hợp."
    ],
    model: {
      type: "compare",
      title: "Đúng bản chất định nghĩa 'Chất dẻo'",
      headers: ["Phát biểu", "Bản chất", "Kết luận"],
      rows: [
        ["Đất sét ướt là chất dẻo polymer", "Khoáng vô cơ, không phải polymer", "Sai (Loại A)", false],
        ["Thạch cao ướt là chất dẻo polymer", "Muối vô cơ, không phải polymer", "Sai (Loại B)", false],
        ["PMMA cứng nên không phải chất dẻo", "PMMA dẻo khi gia nhiệt tạo hình", "Sai (Loại C)", false],
        ["Tính dẻo thể hiện trong điều kiện nhất định", "Gia nhiệt/áp suất giúp chảy dẻo tạo hình", "Đúng (Chọn D)", true]
      ]
    }
  },
  "CD-DS1": {
    coreRule: "Rác thải nhựa khó phân hủy sinh học nên đốt bừa bãi, chôn lấp hay xả ra nguồn nước đều gây hại; cần giảm đồ dùng một lần.",
    trap: "Ý d là bẫy thái độ thực tiễn: nhựa tiện lợi nhưng vẫn phải hạn chế dùng một lần, tái chế và phân loại đúng cách.",
    model: {
      type: "tf_grid",
      title: "Tác động của rác thải nhựa tới môi trường",
      summary: "Nhựa tích lũy bền trong đất/nước và sinh khí độc khi đốt không kiểm soát; do đó phải kiểm soát và giảm sử dụng.",
      rows: [
        { tag: "a", concept: "Ô nhiễm không khí khi đốt", verdict: true, fix: "Đúng: Đốt nhựa (nhất là PVC) sinh khí độc, khói bụi gây ô nhiễm." },
        { tag: "b", concept: "Ảnh hưởng tới đất khi chôn lấp", verdict: true, fix: "Đúng: Nhựa khó phân hủy làm giảm độ tơi xốp và cản trao đổi khí, nước." },
        { tag: "c", concept: "Ảnh hưởng tới nước & sinh vật", verdict: true, fix: "Đúng: Rác nhựa và vi nhựa gây hại cho sinh vật thủy sinh." },
        { tag: "d", concept: "Thái độ sử dụng nhựa", verdict: false, fix: "Sai: Dù tiện lợi vẫn cần hạn chế nhựa dùng một lần và tăng tái chế." }
      ]
    }
  },
  "CD-DS2": {
    coreRule: "Trong composite, vật liệu NỀN (thường là polymer) bao bọc, liên kết; vật liệu CỐT (sợi carbon, thủy tinh, bột gỗ, bột đá) chịu lực gia cường.",
    trap: "Ý a cố tình đảo ngược vai trò giữa vật liệu nền và vật liệu cốt.",
    model: {
      type: "tf_grid",
      title: "Cấu trúc Nền + Cốt trong Composite",
      summary: "Pha nền polymer tạo khối liên kết; pha cốt dạng sợi hoặc hạt giúp tăng độ bền cơ học và tính năng cho vật liệu.",
      rows: [
        { tag: "a", concept: "Vai trò của nền và cốt", verdict: false, fix: "Sai: Đảo ngược vai trò. Đúng: Nền là polymer bao bọc; cốt gia cường cho nền." },
        { tag: "b", concept: "Dạng vật liệu cốt", verdict: true, fix: "Đúng: Cốt có thể ở dạng sợi (carbon, thủy tinh) hoặc dạng hạt (bột gỗ, bột đá)." },
        { tag: "c", concept: "Composite bột gỗ, bột đá", verdict: true, fix: "Đúng: Dùng làm ván sàn, cửa, tấm ốp gỗ nhựa/đá nhân tạo." },
        { tag: "d", concept: "Composite cốt sợi hàng không", verdict: true, fix: "Đúng: Nhẹ nhưng bền cơ học cao so với khối lượng." }
      ]
    }
  },
  "CD-S1": {
    coreRule: "PE, PP, PMMA, PS là chất dẻo; còn polybuta-1,3-diene là cao su buna (vật liệu đàn hồi).",
    trap: "Chỉ có 1 chất không phải chất dẻo trong danh sách (polybuta-1,3-diene là cao su), tránh đếm sót PMMA vì tên 'thủy tinh hữu cơ'.",
    model: {
      type: "classify",
      title: "Đếm số polymer làm chất dẻo",
      criterion: "Thuộc nhóm CHẤT DẺO trong chương Polymer",
      matched: [
        { name: "PE", reason: "Chất dẻo (túi, màng bọc)" },
        { name: "PP", reason: "Chất dẻo (hộp, đồ gia dụng)" },
        { name: "PMMA", reason: "Chất dẻo (thủy tinh hữu cơ)" },
        { name: "PS", reason: "Chất dẻo (vỏ nhựa, xốp PS)" }
      ],
      excluded: [
        { name: "Polybuta-1,3-diene", reason: "Là cao su buna (nhóm cao su đàn hồi)" }
      ],
      count: 4
    }
  },
  "CD-S2": {
    coreRule: "Mắt xích PVC là –CH₂–CH(Cl)– có M₀ = 2×12 + 3×1 + 35,5 = 62,5; hệ số polymer hóa n = 35 000 / 62,5 = 560.",
    trap: "Đừng quên số lẻ 0,5 của Cl (35,5) dẫn tới phép chia lệch kết quả.",
    model: {
      type: "calc",
      title: "Tìm hệ số polymer hóa PVC",
      formula: "n = M / M₀",
      given: [
        ["M trung bình", "35 000 amu"],
        ["Công thức mắt xích", "C₂H₃Cl"],
        ["M₀", "24 + 3 + 35,5 = 62,5 amu"]
      ],
      steps: [
        ["Bước 1", "Tính M₀(C₂H₃Cl) = 24 + 3 + 35,5", "62,5 amu"],
        ["Bước 2", "Lấy n = 35 000 / 62,5", "560"]
      ],
      result: "560",
      unit: "mắt xích",
      bar: {
        label: "Phân bố khối lượng trong 1 mắt xích PVC (62,5 amu)",
        parts: [
          { name: "2 C (24)", value: 24, pct: 38.4, tone: "c" },
          { name: "3 H (3)", value: 3, pct: 4.8, tone: "h" },
          { name: "1 Cl (35,5)", value: 35.5, pct: 56.8, tone: "cl" }
        ]
      },
      sanity: "560 × 62,5 = 35 000 amu."
    }
  },
  "CD-S3": {
    coreRule: "2 CH₄ → 1 C₂H₂ → 1 C₂H₃Cl → 1 mắt xích PVC: cần 2 mol CH₄ cho 1 mol mắt xích PVC; lấy V(CH₄) ở 25 °C, 1 bar chia Vₘ = 24,79 L/mol.",
    trap: "Hai lỗi hay gặp: quên chia đôi mol CH₄ (tỉ lệ 2 : 1) và nhầm Vₘ = 22,4 thay vì 24,79 L/mol.",
    model: {
      type: "chain",
      title: "Sơ đồ chuỗi: Khí thiên nhiên (CH₄) → PVC",
      direction: "forward",
      nodes: [
        { formula: "2 CH₄", label: "396 640 L (80% khí)", amount: "16 000 mol" },
        { formula: "C₂H₂ → C₂H₃Cl", label: "Trung gian (tỉ lệ 2:1)", amount: "8 000 mol" },
        { formula: "[–C₂H₃Cl–]ₙ", label: "PVC (H = 50%)", amount: "250 kg" }
      ],
      arrows: [
        { ratio: "÷ 24,79 L/mol", eff: "tỉ lệ 2 : 1" },
        { ratio: "× 62,5 g/mol", eff: "× 0,50 (H)" }
      ],
      summary: "n(CH₄) = (495,8 × 0,80 × 1000) / 24,79 = 16 000 mol ⇒ n(PVC lt) = 8 000 mol ⇒ m(PVC) = 8 000 × 62,5 × 0,50 = 250 000 g = 250 kg",
      sanity: "Quy đổi đơn vị: m³ → L (×1 000) và g → kg (÷1 000) triệt tiêu nhau gọn đẹp."
    }
  },
  "TC-1": {
    coreRule: "Tơ nitron (còn gọi là olon, cấu tạo từ PAN) bền, giữ nhiệt tốt nên thường dùng dệt vải may áo ấm.",
    trap: "Bông và tơ tằm là tơ thiên nhiên (không phải tơ tổng hợp); nylon-6,6 ít dùng để chỉ tơ may áo ấm đặc trưng như nitron.",
    choiceNotes: [
      "Loại: Bông là tơ thiên nhiên (thành phần cellulose).",
      "Đúng: Nitron (olon, polymer PAN) là tơ tổng hợp dai, giữ nhiệt tốt, dùng dệt áo ấm.",
      "Loại: Tơ tằm là tơ thiên nhiên (thành phần protein).",
      "Loại: Nylon-6,6 là tơ polyamide bền cơ học nhưng không phải loại tơ đặc trưng may áo ấm thay len như nitron."
    ],
    model: {
      type: "molecule",
      polymer: "PAN",
      focus: "Mắt xích –CH₂–CH(CN)– tạo sợi tổng hợp nitron/olon có độ xốp và giữ nhiệt tốt như len.",
      callout: "n CH₂=CH–CN → [–CH₂–CH(CN)–]ₙ (Nitron / Olon)",
      highlight: "CN"
    }
  },
  "TC-2": {
    coreRule: "Tơ tằm do con tằm nhả ra có bản chất protein tự nhiên nên thuộc nhóm tơ thiên nhiên.",
    trap: "Đừng nhầm với tơ hóa học hay bán tổng hợp (như visco được con người chế biến lại từ cellulose).",
    choiceNotes: [
      "Đúng: Tơ tằm có sẵn trong tự nhiên (bản chất protein), xếp vào tơ thiên nhiên.",
      "Loại: Tơ tổng hợp được tổng hợp hoàn toàn từ monomer nhân tạo (như capron, nitron).",
      "Loại: Tơ bán tổng hợp chế biến hóa học từ polymer thiên nhiên (như visco, cellulose acetate).",
      "Loại: Tơ hóa học là tên gọi bao gồm cả tơ tổng hợp và tơ bán tổng hợp, không phải tơ tằm."
    ],
    model: {
      type: "compare",
      title: "Phân loại 3 nguồn gốc tơ",
      headers: ["Nhóm tơ", "Nguồn gốc", "Ví dụ tiêu biểu", "Tơ tằm?"],
      rows: [
        ["Tơ thiên nhiên", "Có sẵn trong tự nhiên", "Bông, len, tơ tằm", "Đúng (Chọn A)", true],
        ["Tơ tổng hợp", "Tổng hợp từ monomer", "Nylon-6, nylon-6,6, nitron, lapsan", "Loại B", false],
        ["Tơ bán tổng hợp", "Chế biến từ cellulose tự nhiên", "Visco, cellulose acetate", "Loại C", false],
        ["Tơ hóa học", "Nhóm lớn gồm tổng hợp + bán tổng hợp", "Gồm cả B và C", "Loại D", false]
      ]
    }
  },
  "TC-3": {
    coreRule: "Tơ visco và cellulose acetate đều xuất phát từ polymer thiên nhiên cellulose rồi chế biến hóa học nên thuộc tơ bán tổng hợp (nhân tạo).",
    trap: "PVC và PE là chất dẻo; còn bản thân cellulose nguyên thủy là polymer thiên nhiên chứ chưa phải tơ visco.",
    choiceNotes: [
      "Đúng: Visco được điều chế bằng cách hòa tan rồi tái sinh cellulose, thuộc nhóm tơ bán tổng hợp.",
      "Loại: PVC là chất dẻo tổng hợp.",
      "Loại: PE là chất dẻo tổng hợp.",
      "Loại: Cellulose nguyên chất ở dạng bông là polymer thiên nhiên, chưa qua chế biến hóa học thành visco."
    ],
    model: {
      type: "compare",
      title: "Xác định tơ bán tổng hợp",
      headers: ["Chất", "Nguồn gốc & xử lí", "Phân loại", "Kết luận"],
      rows: [
        ["Visco", "Tái sinh hóa học từ cellulose", "Tơ bán tổng hợp", "Chọn A", true],
        ["PVC", "Trùng hợp vinyl chloride", "Chất dẻo tổng hợp", "Loại B", false],
        ["PE", "Trùng hợp ethylene", "Chất dẻo tổng hợp", "Loại C", false],
        ["Cellulose", "Polymer tự nhiên trong thực vật", "Polymer thiên nhiên", "Loại D", false]
      ]
    }
  },
  "TC-4": {
    coreRule: "Nguyên liệu ban đầu để sản xuất tơ visco (và cellulose acetate) là cellulose từ gỗ hoặc bông.",
    trap: "Không nhầm cellulose (polymer) với monomer glucose hay đường saccharose; quá trình này không phải trùng hợp glucose.",
    choiceNotes: [
      "Loại: Saccharose là đường mía disaccharide, không làm nguyên liệu kéo tơ visco.",
      "Loại: Tinh bột có cấu trúc phân nhánh/xoắn không phù hợp kéo sợi dai như cellulose.",
      "Loại: Glucose là monosaccharide; công nghiệp không trùng hợp glucose để làm tơ visco.",
      "Đúng: Cellulose mạch thẳng không phân nhánh được hòa tan và tái sinh tạo sợi tơ visco."
    ],
    model: {
      type: "molecule",
      polymer: "CELL",
      focus: "Các mạch cellulose thẳng sắp xếp song song nhau giúp kéo thành sợi visco sau khi hòa tan và tái sinh.",
      callout: "Cellulose (gỗ/bông) → Dung dịch visco → Sợi tơ visco (cellulose tái sinh)",
      highlight: "O"
    }
  },
  "TC-5": {
    coreRule: "Khi trùng hợp đồng thời từ 2 loại monomer trở lên (butadiene + styrene hoặc acrylonitrile) thì gọi là phản ứng đồng trùng hợp.",
    trap: "Chú ý tiền tố 'đồng' vì có hai loại monomer cùng mở nối đôi tham gia mạch, và KHÔNG tách H₂O nên không phải trùng ngưng.",
    choiceNotes: [
      "Loại: Trùng hợp một loại monomer chỉ tạo cao su buna thường, không tạo buna-S hay buna-N.",
      "Đúng: Đồng trùng hợp kết hợp buta-1,3-diene với styrene (buna-S) hoặc acrylonitrile (buna-N).",
      "Loại: Trùng ngưng có tách phân tử nhỏ, không xảy ra với hai monomer vinyl/diene này.",
      "Loại: Không gọi phản ứng mở nối đôi C=C là đồng trùng ngưng."
    ],
    model: {
      type: "molecule",
      polymer: ["BS", "BN"],
      focus: "Hai phân tử monomer khác nhau cùng mở nối đôi và gắn luân phiên/ngẫu nhiên vào một mạch cao su chung.",
      callout: "Buta-1,3-diene + Styrene / Acrylonitrile → Đồng trùng hợp (không tách nước)",
      highlight: "C=C"
    }
  },
  "TC-6": {
    coreRule: "Isoprene CH₂=C(CH₃)–CH=CH₂ cộng 1,4 tạo mắt xích –CH₂–C(CH₃)=CH–CH₂– giữ đúng 5 C, 8 H và nhóm methyl ở C số 2.",
    trap: "Đếm kĩ số H ở C số 1 (–CH₂–, không phải –C₂H–) và vị trí nối đôi nằm ở GIỮA (C2=C3), không phải đầu mạch.",
    choiceNotes: [
      "Loại: –C₂H–C(CH₃)=CH–CH₂– sai cấu tạo hóa trị (viết C₂H thừa 1 C thiếu 1 H ở đầu trái).",
      "Đúng: Cộng 1,4 chuyển hai nối đôi ở (1,2) và (3,4) thành 1 nối đôi ở giữa (2,3): –CH₂–C(CH₃)=CH–CH₂–.",
      "Loại: –CH₂–C(CH₃)–CH=CH₂– thiếu hóa trị ở C2 và đặt nối đôi sai vị trí đầu cuối.",
      "Loại: –CH₂–CH(CH₃)–CH₂–CH₂– bị mất nối đôi (thành mạch no, sai công thức C₅H₈)."
    ],
    model: {
      type: "molecule",
      polymer: "ISOPRENE",
      focus: "Trong kiểu cộng 1,4, liên kết đôi mới xuất hiện giữa C2 và C3, còn hai đầu C1 và C4 mở ra nối mạch.",
      callout: "n CH₂=C(CH₃)–CH=CH₂ → [–CH₂–C(CH₃)=CH–CH₂–]ₙ",
      highlight: "C=C"
    }
  },
  "TC-7": {
    coreRule: "Chỉ amylopectin (thành phần tinh bột) và cellulose có sẵn trong tự nhiên; buna, chloroprene, nylon, teflon đều do con người tổng hợp.",
    trap: "Nhớ cả amylopectin (không chỉ tinh bột nói chung) là polymer thiên nhiên.",
    choiceNotes: [
      "Loại: Thiếu 1 chất (chưa tính amylopectin hoặc cellulose).",
      "Đúng: Có 2 polymer thiên nhiên là amylopectin và cellulose.",
      "Loại: Không có thêm polymer thiên nhiên thứ 3 (cao su trong đề là buna và chloroprene, đều tổng hợp).",
      "Loại: Đếm nhầm quá nhiều sang các cao su/tơ tổng hợp."
    ],
    model: {
      type: "classify",
      title: "Phân loại 6 polymer theo nguồn gốc",
      criterion: "Là POLYMER THIÊN NHIÊN",
      matched: [
        { name: "Amylopectin", reason: "Thành phần tự nhiên của tinh bột" },
        { name: "Cellulose", reason: "Có trong bông, gỗ, thực vật" }
      ],
      excluded: [
        { name: "Cao su buna", reason: "Tổng hợp từ buta-1,3-diene" },
        { name: "Cao su chloroprene", reason: "Tổng hợp từ chloroprene" },
        { name: "Tơ nylon", reason: "Tơ tổng hợp polyamide" },
        { name: "Teflon", reason: "Chất dẻo tổng hợp PTFE" }
      ],
      count: 2
    }
  },
  "TC-8": {
    coreRule: "Capron (nylon-6) và nylon-6,6 là tơ tổng hợp; visco và cellulose acetate là tơ bán tổng hợp.",
    trap: "Đọc kĩ yêu cầu hỏi 'tơ tổng hợp' hay 'tơ bán tổng hợp' vì số đếm của hai nhóm trong 4 chất này đều là 2.",
    choiceNotes: [
      "Loại: Không thể có 3 tơ tổng hợp vì cả visco và cellulose acetate đều xuất phát từ cellulose.",
      "Đúng: Có 2 tơ tổng hợp là capron và nylon-6,6.",
      "Loại: Không phải tất cả đều tổng hợp.",
      "Loại: Chỉ đếm 1 là bỏ sót capron hoặc nylon-6,6."
    ],
    model: {
      type: "classify",
      title: "Tách tơ tổng hợp khỏi tơ bán tổng hợp",
      criterion: "Là TƠ TỔNG HỢP",
      matched: [
        { name: "Capron (nylon-6)", reason: "Tổng hợp từ caprolactam / amino acid" },
        { name: "Nylon-6,6", reason: "Tổng hợp từ diamine + diacid" }
      ],
      excluded: [
        { name: "Cellulose acetate", reason: "Bán tổng hợp (chế biến từ cellulose)" },
        { name: "Visco", reason: "Bán tổng hợp (tái sinh từ cellulose)" }
      ],
      count: 2
    }
  },
  "TC-9": {
    coreRule: "Hai tơ bán tổng hợp/nhân tạo kinh điển trong chương trình là visco và cellulose acetate.",
    trap: "Cẩn thận đọc tên: 'nhân tạo' trong SGK cũ tương đương 'bán tổng hợp' trong GDPT 2018 (không phải tơ tổng hợp).",
    choiceNotes: [
      "Loại: Bỏ sót cellulose acetate hoặc visco.",
      "Đúng: Có 2 tơ bán tổng hợp là visco và cellulose acetate.",
      "Loại: Nylon-6 và nylon-6,6 là tơ tổng hợp hoàn toàn.",
      "Loại: Chỉ có 2 chứ không phải 3 tơ bán tổng hợp."
    ],
    model: {
      type: "classify",
      title: "Đếm số tơ nhân tạo / bán tổng hợp",
      criterion: "Thuộc nhóm BÁN TỔNG HỢP (nhân tạo)",
      matched: [
        { name: "Visco", reason: "Cellulose tái sinh" },
        { name: "Cellulose acetate", reason: "Ester hóa một phần cellulose" }
      ],
      excluded: [
        { name: "Nylon-6", reason: "Tơ tổng hợp hoàn toàn" },
        { name: "Nylon-6,6", reason: "Tơ tổng hợp hoàn toàn" }
      ],
      count: 2
    }
  },
  "TC-DS1": {
    coreRule: "Bông, tơ tằm là thiên nhiên; visco, cellulose acetate là bán tổng hợp; nylon-6,6, enang, nitron là tổng hợp.",
    trap: "Nhiều học sinh hay xếp nhầm visco và cellulose acetate vào tơ tổng hợp vì thấy chữ 'nhân tạo'.",
    model: {
      type: "tf_grid",
      title: "Hệ thống phân loại 3 nhóm tơ",
      summary: "Phân biệt rõ thiên nhiên (có sẵn), bán tổng hợp (xuất phát từ cellulose) và tổng hợp (từ monomer nhân tạo).",
      rows: [
        { tag: "a", concept: "Visco và cellulose acetate", verdict: false, fix: "Sai: Đây là tơ bán tổng hợp (nhân tạo), không phải tơ tổng hợp." },
        { tag: "b", concept: "Ứng dụng tơ nitron / olon", verdict: true, fix: "Đúng: Sợi PAN bền, giữ nhiệt tốt, dùng dệt áo ấm." },
        { tag: "c", concept: "Điều chế nylon-6,6 và enang", verdict: true, fix: "Đúng: Đều là tơ polyamide điều chế bằng trùng ngưng." },
        { tag: "d", concept: "Nguồn gốc bông và tơ tằm", verdict: true, fix: "Đúng: Bông từ cellulose, tơ tằm từ protein tự nhiên." }
      ]
    }
  },
  "TC-DS2": {
    coreRule: "Nhựa vá săm là dung dịch cao su trong dung môi hữu cơ; keo epoxy gồm hai thành phần nhựa và chất đóng rắn; keo poly(urea-formaldehyde) dán gỗ, ván ép.",
    trap: "Không đánh đồng nhựa vá săm (dung dịch cao su) với keo epoxy hai thành phần.",
    model: {
      type: "tf_grid",
      title: "Phân loại các keo dán thông dụng",
      summary: "Mỗi loại keo dán có thành phần và bề mặt bám dính khác nhau: cao su vá săm, epoxy đa vật liệu và urea-formaldehyde dán gỗ.",
      rows: [
        { tag: "a", concept: "Nhựa vá săm và keo epoxy", verdict: false, fix: "Sai: Nhựa vá săm là cao su hòa tan trong dung môi hữu cơ, khác keo epoxy." },
        { tag: "b", concept: "Phạm vi dán của keo epoxy", verdict: true, fix: "Đúng: Dán tốt kim loại, nhựa, bê tông, kính, gốm." },
        { tag: "c", concept: "Keo poly(urea-formaldehyde)", verdict: true, fix: "Đúng: Phổ biến trong công nghiệp chế biến gỗ, ván ép." },
        { tag: "d", concept: "Độ bền của keo epoxy", verdict: true, fix: "Đúng: Mạng không gian sau đóng rắn chịu nhiệt, nước, dung môi và lực tốt." }
      ]
    }
  },
  "TC-S1": {
    coreRule: "Trong bốn loại tơ đã cho, capron và olon là tơ tổng hợp; visco và cellulose acetate là tơ bán tổng hợp.",
    trap: "Olon là tên khác của tơ nitron (PAN), là tơ tổng hợp; đừng nhầm với visco.",
    model: {
      type: "classify",
      title: "Đếm số tơ tổng hợp trong 4 loại tơ",
      criterion: "Thuộc nhóm TƠ TỔNG HỢP",
      matched: [
        { name: "Capron", reason: "Nylon-6, tơ tổng hợp polyamide" },
        { name: "Olon", reason: "Tên khác của tơ nitron (PAN), tơ tổng hợp" }
      ],
      excluded: [
        { name: "Visco", reason: "Tơ bán tổng hợp từ cellulose" },
        { name: "Cellulose acetate", reason: "Tơ bán tổng hợp từ cellulose" }
      ],
      count: 2
    }
  },
  "TC-S2": {
    coreRule: "Các polymer vinyl/diene (PVC, PMMA, isoprene, PTFE) đều trùng hợp được; riêng capron CÓ THỂ trùng hợp mở vòng ε-caprolactam.",
    trap: "Bẫy lớn nhất là quên capron có con đường trùng hợp mở vòng caprolactam nên đếm thiếu thành 4 thay vì 5!",
    model: {
      type: "classify",
      title: "Đếm polymer điều chế ĐƯỢC bằng trùng hợp",
      criterion: "Có thể điều chế bằng phản ứng TRÙNG HỢP",
      matched: [
        { name: "PVC", reason: "Trùng hợp vinyl chloride" },
        { name: "PMMA (thủy tinh hữu cơ)", reason: "Trùng hợp methyl methacrylate" },
        { name: "Cao su isoprene", reason: "Trùng hợp isoprene" },
        { name: "Capron", reason: "Trùng hợp MỞ VÒNG ε-caprolactam" },
        { name: "Teflon (PTFE)", reason: "Trùng hợp tetrafluoroethylene" }
      ],
      excluded: [
        { name: "Nylon-6,6", reason: "Chỉ dùng trùng ngưng" },
        { name: "Lapsan (PET)", reason: "Chỉ dùng trùng ngưng" },
        { name: "Visco", reason: "Tái sinh từ cellulose tự nhiên" },
        { name: "Enang (nylon-7)", reason: "Trùng ngưng 7-aminoheptanoic acid" }
      ],
      count: 5
    }
  },
  "TC-S3": {
    coreRule: "Một gốc glucose trong cellulose là C₆H₁₀O₅ có M₀ = 162 amu; số gốc n = 590 000 / 162 ≈ 3 642.",
    trap: "Sai lầm kinh điển là lấy M = 180 của glucose tự do để chia, dẫn đến kết quả sai (3 278).",
    model: {
      type: "calc",
      title: "Tính số gốc C₆H₁₀O₅ trong phân tử cellulose",
      formula: "n = M / M₀(C₆H₁₀O₅)",
      given: [
        ["M trung bình", "590 000 amu"],
        ["Đơn vị gốc", "–C₆H₁₀O₅–"],
        ["M₀", "6×12 + 10×1 + 5×16 = 162 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 72 + 10 + 80", "162 amu (≠ 180 của glucose)"],
        ["Bước 2", "n = 590 000 / 162", "3 641,9753..."],
        ["Bước 3", "Làm tròn đến hàng đơn vị", "3 642"]
      ],
      result: "3 642",
      unit: "gốc C₆H₁₀O₅",
      sanity: "3 642 × 162 = 590 004 amu (khớp 590 000)."
    }
  },
  "KT-M1": {
    coreRule: "Hai chữ số 6 trong nylon-6,6 chỉ số nguyên tử carbon trong mỗi monomer tham gia trùng ngưng (diamine 6 C và diacid 6 C).",
    trap: "Không phải số nhóm NH₂, không phải số nhóm COOH và càng không phải hệ số polymer hóa n.",
    choiceNotes: [
      "Đúng: Hexamethylenediamine H₂N–(CH₂)₆–NH₂ có 6 C và adipic acid HOOC–(CH₂)₄–COOH có 4 + 2 = 6 C.",
      "Loại: Số nhóm NH₂ trong diamine chỉ là 2.",
      "Loại: Số nhóm COOH trong diacid chỉ là 2.",
      "Loại: Số mắt xích là hệ số n rất lớn (hàng trăm đến hàng nghìn)."
    ],
    model: {
      type: "molecule",
      polymer: "N66",
      focus: "Đếm carbon của từng monomer: diamine (6 CH₂ = 6 C) + adipic acid (4 CH₂ + 2 COOH = 6 C).",
      callout: "H₂N–(CH₂)₆–NH₂ [6 C] + HOOC–(CH₂)₄–COOH [6 C] → Nylon-6,6",
      highlight: "amide"
    }
  },
  "KT-M2": {
    coreRule: "Tất cả các tơ nylon (polyamide) đều chứa nhóm liên kết amide –CO–NH– lặp lại trên mạch chính.",
    trap: "Đừng nhầm nhóm –CO–NH– (amide) với nhóm –C≡N (nitrile trong tơ nitron).",
    choiceNotes: [
      "Đúng: Nhóm –NH₂ phản ứng với –COOH tạo liên kết amide –CO–NH– đặc trưng của họ nylon.",
      "Loại: –O–O– là liên kết peroxide kém bền, không có trong tơ nylon.",
      "Loại: –C≡N là nhóm nitrile thuộc nhánh của tơ nitron (PAN).",
      "Loại: –C=C– là nối đôi carbon–carbon đặc trưng ở mạch cao su buna/isoprene."
    ],
    model: {
      type: "molecule",
      polymer: "N66",
      focus: "Liên kết amide –CO–NH– hình thành giữa phần acid và phần amine ngay trên xương sống mạch chính.",
      callout: "…–NH–(CH₂)₆–NH–[CO]–(CH₂)₄–[CO]–… (Nhóm –CO–NH–)",
      highlight: "amide"
    }
  },
  "KT-M3": {
    coreRule: "Trùng hợp mở vòng ε-caprolactam thu được polycaproamide, thường gọi là capron (nylon-6).",
    trap: "Dễ nhầm caprolactam (1 monomer 6 C) sang nylon-6,6 (phải đi từ 2 monomer).",
    choiceNotes: [
      "Đúng: Vòng 7 cạnh chứa nhóm –NH–CO– của ε-caprolactam mở ra và nối mạch thành capron (nylon-6).",
      "Loại: Nylon-6,6 điều chế bằng trùng ngưng hexamethylenediamine với adipic acid.",
      "Loại: Nitron điều chế bằng trùng hợp acrylonitrile (CH₂=CH–CN).",
      "Loại: Lapsan (PET) điều chế bằng trùng ngưng ethylene glycol với terephthalic acid."
    ],
    model: {
      type: "molecule",
      polymer: "N6",
      focus: "Liên kết amide trong vòng caprolactam đứt ra tạo đoạn thẳng –NH–(CH₂)₅–CO– nối tiếp nhau mà không tách nước.",
      callout: "n ε-caprolactam (C₆H₁₁NO) → [–NH–(CH₂)₅–CO–]ₙ (Capron)",
      highlight: "amide"
    }
  },
  "KT-M4": {
    coreRule: "Khi trùng hợp CH₂=C(CH₃)–COOCH₃, hai carbon nối đôi làm mạch chính, cả hai nhánh –CH₃ và –COOCH₃ đều gắn trên C thứ hai.",
    trap: "Đừng làm rơi mất nhóm –CH₃ ở phương án B hoặc làm mất nhánh ester –COOCH₃ ở phương án C.",
    choiceNotes: [
      "Đúng: Giữ đủ hai nhóm thế –CH₃ và –COOCH₃ trên carbon thứ 2: –CH₂–C(CH₃)(COOCH₃)–.",
      "Loại: –CH₂–CH(COOCH₃)– bị thiếu mất nhóm –CH₃.",
      "Loại: –CH₂–CH(CH₃)– là mắt xích của PP, bị mất nhóm –COOCH₃.",
      "Loại: –O–CH₂–CO– sai cả mạch chính lẫn nhóm thế."
    ],
    model: {
      type: "molecule",
      polymer: "PMMA",
      focus: "Carbon bên phải mang đồng thời nhánh trên (–CH₃) và nhánh dưới (–COOCH₃); nối đôi C=C mở thành hai gạch nối mạch.",
      callout: "n CH₂=C(CH₃)–COOCH₃ → [–CH₂–C(CH₃)(COOCH₃)–]ₙ",
      highlight: "COOCH3"
    }
  },
  "KT-M5": {
    coreRule: "Buta-1,3-diene có 2 nối đôi; khi trùng hợp theo kiểu cộng 1,4, hai đầu dùng để nối mạch nên mỗi mắt xích còn đúng 1 nối đôi C=C ở giữa.",
    trap: "Không đếm là 2 (như monomer ban đầu) và không đếm là 0 (như polymer no PE).",
    choiceNotes: [
      "Loại: Nếu 0 nối đôi thì cao su sẽ không còn phản ứng cộng Br₂ nữa (sai thực nghiệm).",
      "Đúng: Mỗi mắt xích –CH₂–CH=CH–CH₂– còn đúng 1 liên kết đôi C=C ở C2=C3.",
      "Loại: Monomer ban đầu mới có 2 nối đôi; một phần liên kết π đã chuyển thành liên kết đơn nối mạch.",
      "Loại: Không thể sinh thêm nối đôi lên 3."
    ],
    model: {
      type: "molecule",
      polymer: "BUNA",
      focus: "2 nối đôi ở C1=C2 và C3=C4 tổ hợp lại: tạo 2 liên kết nối mạch ngoài và 1 nối đôi nằm ở C2=C3.",
      callout: "CH₂=CH–CH=CH₂ (2 C=C) → –CH₂–CH=CH–CH₂– (1 C=C)",
      highlight: "C=C"
    }
  },
  "KT-M6": {
    coreRule: "Lưu hóa cao su dùng sulfur (S) tạo cầu nối disulfide –Sₓ– giữa các mạch polymer thẳng, chuyển thành mạng không gian bền và đàn hồi hơn.",
    trap: "Lưu hóa là phản ứng TĂNG MẠCH (tạo liên kết ngang), không phải cắt mạch hay đồng trùng hợp tạo monomer mới.",
    choiceNotes: [
      "Loại: Cắt mạch làm giảm phân tử khối, trái ngược với quá trình lưu hóa.",
      "Đúng: Lưu hóa tạo cầu nối sulfur giữa các mạch cao su, giúp tăng độ bền cơ học, chịu nhiệt và đàn hồi.",
      "Loại: Glucose chỉ thu được khi thủy phân tinh bột hoặc cellulose.",
      "Loại: Tơ polyamide chứa liên kết amide –CO–NH–, không liên quan lưu hóa cao su."
    ],
    model: {
      type: "molecule",
      polymer: "BUNA",
      focus: "Các mạch cao su rời rạc được nối ngang bằng cầu sulfur –S–S– thành mạng không gian.",
      callout: "Cao su thô (mạch không nhánh) + S (t°) → Cao su lưu hóa (mạch mạng không gian)",
      highlight: "crosslink"
    }
  },
  "KT-M7": {
    coreRule: "Trong composite nhựa epoxy – sợi carbon, nhựa epoxy là pha NỀN (liên kết, bảo vệ), còn sợi carbon là pha CỐT chịu lực gia cường.",
    trap: "Đề hỏi 'thành phần gia cường' (cốt) chứ không hỏi chất kết dính (nền), tránh chọn nhầm nhựa epoxy.",
    choiceNotes: [
      "Đúng: Sợi carbon có độ bền kéo và độ cứng rất cao, đóng vai trò pha cốt gia cường chủ yếu.",
      "Loại: Nhựa epoxy là pha nền có nhiệm vụ liên kết, bao bọc và truyền lực giữa các sợi carbon.",
      "Loại: Không khí là bọt khuyết tật cần loại bỏ khi ép composite, không phải thành phần gia cường.",
      "Loại: Chất tạo màu chỉ là phụ gia thẩm mỹ nếu có."
    ],
    model: {
      type: "compare",
      title: "Vai trò các thành phần trong Composite Epoxy – Carbon",
      headers: ["Thành phần", "Pha trong composite", "Chức năng chính", "Kết luận"],
      rows: [
        ["Sợi carbon", "Pha CỐT", "Gia cường, chịu lực kéo/uốn", "Chọn A", true],
        ["Nhựa epoxy", "Pha NỀN", "Liên kết, bảo vệ và truyền lực", "Loại B", false],
        ["Không khí", "Khuyết tật (nếu lọt bọt)", "Làm giảm độ bền vật liệu", "Loại C", false],
        ["Chất tạo màu", "Phụ gia (nếu có)", "Tạo màu sắc bề mặt", "Loại D", false]
      ]
    }
  },
  "KT-M8": {
    coreRule: "Tơ lapsan (PET) được trùng ngưng từ ethylene glycol và terephthalic acid nên có nhóm ester –CO–O– nằm trực tiếp trên mạch chính.",
    trap: "PMMA cũng có nhóm ester nhưng nằm ở NHÁNH phụ; nếu chọn giữa PE, PVC, PET, PAN thì chỉ PET có ester.",
    choiceNotes: [
      "Loại: PE chỉ gồm các liên kết C–C và C–H.",
      "Loại: PVC chỉ có C–C, C–H và C–Cl.",
      "Đúng: PET/lapsan có mắt xích –O–CH₂–CH₂–O–CO–C₆H₄–CO– chứa liên kết ester ngay trên mạch chính.",
      "Loại: PAN mang nhóm nitrile –CN ở nhánh, không có liên kết ester."
    ],
    model: {
      type: "molecule",
      polymer: "PET",
      focus: "Nhóm –OH của ethylene glycol kết hợp –COOH của terephthalic acid tạo liên kết –O–CO– trên xương sống mạch.",
      callout: "HO–(CH₂)₂–OH + HOOC–C₆H₄–COOH → [–O–(CH₂)₂–O–CO–C₆H₄–CO–]ₙ + 2nH₂O",
      highlight: "ester"
    }
  },
  "KT-M9": {
    coreRule: "Thủy phân hoàn toàn cellulose (C₆H₁₀O₅)ₙ trong môi trường acid hoặc enzyme thu được sản phẩm duy nhất là glucose (C₆H₁₂O₆).",
    trap: "Đừng nhầm với ethylene/styrene/phenol vốn là các monomer hóa dầu.",
    choiceNotes: [
      "Đúng: Liên kết glycosidic bị cắt đứt và cộng thêm nước tạo n phân tử glucose (C₆H₁₂O₆).",
      "Loại: Ethylene là monomer hóa dầu tổng hợp PE.",
      "Loại: Styrene là monomer tổng hợp PS.",
      "Loại: Phenol là nguyên liệu tổng hợp nhựa PPF."
    ],
    model: {
      type: "molecule",
      polymer: "CELL",
      focus: "Mỗi mắt xích C₆H₁₀O₅ nhận thêm 1 phân tử H₂O khi đứt cầu –O– để biến thành 1 phân tử C₆H₁₂O₆.",
      callout: "(C₆H₁₀O₅)ₙ + n H₂O (H⁺ / enzyme) → n C₆H₁₂O₆ (Glucose)",
      highlight: "ester"
    }
  },
  "KT-M10": {
    coreRule: "Chất dẻo được phân loại theo khả năng hóa dẻo và gia công ở điều kiện thích hợp (nhiệt độ, áp suất), không phải cứ cứng ở 25 °C là không phải chất dẻo.",
    trap: "Nhiều học sinh hay nghĩ 'chất dẻo là phải bóp mềm được bằng tay ở nhiệt độ phòng' → sai ngay với hộp PP, ống PVC hay kính PMMA.",
    choiceNotes: [
      "Loại: Độ cứng ở nhiệt độ phòng không loại bỏ tư cách chất dẻo của PP.",
      "Đúng: PP vẫn là chất dẻo vì mềm chảy khi gia nhiệt để ép, đúc thành hộp nhựa và giữ hình khi nguội.",
      "Loại: Cao su phải có độ đàn hồi biến dạng lớn rồi hồi phục ngay ở nhiệt độ thường.",
      "Loại: Vật liệu cốt là sợi hoặc bột gia cường trong composite, không phải hộp PP đơn chất."
    ],
    model: {
      type: "molecule",
      polymer: "PP",
      focus: "Ở nhiệt độ thường hộp PP cứng vững, nhưng khi gia nhiệt đến nhiệt độ nóng chảy có thể đúc thành hình mới → bản chất nhiệt dẻo.",
      callout: "PP rắn (25 °C) ⇄ PP mềm chảy (gia nhiệt) → Chất dẻo nhiệt dẻo",
      highlight: "C=C"
    }
  },
  "KT-M11": {
    coreRule: "Phản ứng cộng Br₂ vào nối đôi C=C của cao su buna chỉ làm biến đổi liên kết bên trong mắt xích, không cắt mạch carbon chính → thuộc loại giữ nguyên mạch.",
    trap: "Dù làm mất màu Br₂ và tăng khối lượng polymer, số mắt xích n và độ liên tục mạch C không đổi nên vẫn là giữ nguyên mạch.",
    choiceNotes: [
      "Loại: Cắt mạch làm đứt xương sống polymer thành các đoạn ngắn hơn (ví dụ thủy phân cellulose, PET).",
      "Loại: Tăng mạch nối các mạch lại thành mạng/mạch dài hơn (ví dụ lưu hóa cao su bằng sulfur).",
      "Đúng: Cộng Br₂ vào nối đôi –CH=CH– tạo –CHBr–CHBr– nhưng không cắt đứt liên kết C–C của mạch chính.",
      "Loại: Trùng ngưng là phản ứng tổng hợp polymer từ monomer, không phải phản ứng hóa học của mạch polymer."
    ],
    model: {
      type: "molecule",
      polymer: "BUNA",
      focus: "Hai nguyên tử Br gắn thêm vào hai C mang nối đôi; toàn bộ chuỗi carbon vẫn liền mạch với cùng hệ số n.",
      callout: "[–CH₂–CH=CH–CH₂–]ₙ + n Br₂ → [–CH₂–CHBr–CHBr–CH₂–]ₙ (Giữ nguyên mạch)",
      highlight: "C=C"
    }
  },
  "KT-M12": {
    coreRule: "Keo epoxy hai thành phần gồm ống nhựa epoxy và ống chất đóng rắn (thường chứa nhóm amine); khi trộn sẽ tạo mạng không gian đóng rắn.",
    trap: "Phân biệt với nhựa vá săm (chỉ có 1 thành phần cao su hòa tan trong dung môi, bay hơi là khô).",
    choiceNotes: [
      "Loại: Nhựa vá săm là dung dịch cao su trong dung môi hữu cơ, không trộn thêm chất đóng rắn amine.",
      "Đúng: Keo epoxy hai thành phần đóng rắn nhờ phản ứng nối mạng giữa nhóm epoxy và chất đóng rắn amine.",
      "Loại: Dung dịch glucose không phải keo dán công nghiệp đóng rắn bằng amine.",
      "Loại: Cao su buna-S là vật liệu đàn hồi, không phải hệ keo hai thành phần trộn amine."
    ],
    model: {
      type: "compare",
      title: "Nhận diện các loại keo dán trong chương",
      headers: ["Loại keo", "Thành phần chính", "Cơ chế đóng rắn", "Kết luận"],
      rows: [
        ["Nhựa vá săm", "Cao su trong dung môi hữu cơ", "Bay hơi dung môi", "Loại A", false],
        ["Keo epoxy 2 thành phần", "Nhựa epoxy + đóng rắn amine", "Phản ứng nối mạng không gian", "Chọn B", true],
        ["Dung dịch glucose", "Đường đơn tan trong nước", "Không phải keo polymer", "Loại C", false],
        ["Cao su buna-S", "Polymer đàn hồi", "Không dùng đóng rắn amine", "Loại D", false]
      ]
    }
  },
  "KT-D1": {
    coreRule: "Capron (nylon-6) tạo được bằng cả 2 đường: trùng hợp mở vòng caprolactam HOẶC trùng ngưng H₂N–(CH₂)₅–COOH; mắt xích có đủ 6 carbon.",
    trap: "Hai bẫy cổ điển: (1) thấy có liên kết amide rồi kết luận chỉ có thể trùng ngưng; (2) đếm thiếu C của nhóm –CO– thành 5 C.",
    model: {
      type: "tf_grid",
      title: "Hai con đường tổng hợp & đếm C của Capron",
      polymer: "N6",
      summary: "Capron vừa có thể mở vòng caprolactam (trùng hợp) vừa có thể trùng ngưng amino acid 6 C; mắt xích –NH–(CH₂)₅–CO– có 6 C.",
      rows: [
        { tag: "a", concept: "Mở vòng ε-caprolactam", verdict: true, fix: "Đúng: Trùng hợp mở vòng tạo trực tiếp [–NH–(CH₂)₅–CO–]ₙ." },
        { tag: "b", concept: "Trùng ngưng amino acid 6C", verdict: true, fix: "Đúng: H₂N–(CH₂)₅–COOH tách H₂O tạo cùng mắt xích capron." },
        { tag: "c", concept: "Suy luận từ liên kết amide", verdict: false, fix: "Sai: Có liên kết amide vẫn có thể đi từ mở vòng caprolactam (trùng hợp)." },
        { tag: "d", concept: "Số nguyên tử carbon mắt xích", verdict: false, fix: "Sai: 5 C từ (CH₂)₅ cộng 1 C trong –CO– bằng 6 carbon (chính vì thế gọi là nylon-6)." }
      ]
    }
  },
  "KT-D2": {
    coreRule: "Trùng hợp vinyl chloride bảo toàn khối lượng mắt xích (M₀ = 62,5), từ 100 g monomer ở H = 80% thu 80 g PVC và %Cl = 56,8%.",
    trap: "Ở ý c, tính sản phẩm phải NHÂN hiệu suất (100 × 0,8 = 80 g), không chia cho 0,8 ra 125 g!",
    model: {
      type: "tf_grid",
      title: "Kiểm tra nhanh số liệu trùng hợp PVC",
      polymer: "PVC",
      summary: "M₀(PVC) = M(vinyl chloride) = 62,5 amu; hiệu suất xuôi nhân 0,80 cho ra 80 g PVC và %Cl = 35,5 / 62,5 = 56,8%.",
      rows: [
        { tag: "a", concept: "Bảo toàn khối lượng mắt xích", verdict: true, fix: "Đúng: Trùng hợp không tách phân tử nhỏ nên M₀ = M(monomer)." },
        { tag: "b", concept: "Giá trị M₀ của PVC", verdict: true, fix: "Đúng: 2×12 + 3×1 + 35,5 = 62,5 amu." },
        { tag: "c", concept: "Hiệu suất xuôi từ 100 g monomer", verdict: false, fix: "Sai (125 g là lấy 100/0,8). Đúng: m(PVC) = 100 × 0,80 = 80 g." },
        { tag: "d", concept: "Hàm lượng Cl trong mắt xích", verdict: true, fix: "Đúng: 35,5 / 62,5 × 100% = 56,8%." }
      ]
    }
  },
  "KT-D3": {
    coreRule: "Bông, tơ tằm là tự nhiên; visco, cellulose acetate là bán tổng hợp; capron, PAN là tơ tổng hợp (PAN điều chế bằng trùng hợp).",
    trap: "PAN được tạo bằng trùng hợp CH₂=CH–CN chứ không phải trùng ngưng.",
    model: {
      type: "tf_grid",
      title: "Phân loại nhanh 6 loại tơ phổ biến",
      summary: "Đối chiếu đồng thời nguồn gốc tự nhiên/bán tổng hợp/tổng hợp và cơ chế trùng hợp của PAN.",
      rows: [
        { tag: "a", concept: "Bông và tơ tằm", verdict: true, fix: "Đúng: Đều là tơ tự nhiên (cellulose và protein)." },
        { tag: "b", concept: "Visco và cellulose acetate", verdict: true, fix: "Đúng: Đều chế biến từ cellulose → tơ bán tổng hợp." },
        { tag: "c", concept: "Phương pháp tạo PAN", verdict: false, fix: "Sai: PAN tạo từ trùng hợp acrylonitrile CH₂=CH–CN (không tách nước)." },
        { tag: "d", concept: "Capron và PAN", verdict: true, fix: "Đúng: Đều xuất phát từ monomer tổng hợp → tơ tổng hợp." }
      ]
    }
  },
  "KT-D4": {
    coreRule: "PMMA là chất dẻo; PPF đóng rắn có mạng không gian; composite bắt buộc gồm 2 pha nền (polymer) và cốt (sợi/hạt).",
    trap: "Hai bẫy: (1) tưởng composite chỉ có 1 chất; (2) đảo sợi carbon làm pha nền thay vì pha cốt.",
    model: {
      type: "tf_grid",
      title: "Bản chất vật liệu Chất dẻo & Composite",
      summary: "Phân biệt nhựa nguyên chất/mạng không gian (PMMA, PPF) với vật liệu tổ hợp hai pha nền – cốt (composite).",
      rows: [
        { tag: "a", concept: "Tên gọi PMMA", verdict: true, fix: "Đúng: PMMA gọi là thủy tinh hữu cơ nhưng vẫn là chất dẻo." },
        { tag: "b", concept: "Thành phần composite", verdict: false, fix: "Sai: Composite phải gồm ít nhất hai pha khác nhau (nền và cốt)." },
        { tag: "c", concept: "Cấu trúc PPF đóng rắn", verdict: true, fix: "Đúng: Tạo mạng không gian (nhiệt rắn)." },
        { tag: "d", concept: "Pha của sợi carbon", verdict: false, fix: "Sai: Epoxy là pha nền; sợi carbon là pha cốt gia cường." }
      ]
    }
  },
  "KT-S1": {
    coreRule: "Polystyrene (PS) có mắt xích –CH₂–CH(C₆H₅)– ứng với công thức C₈H₈ (M₀ = 104 amu) nên n = 26 000 / 104 = 250.",
    trap: "Đừng quên 2 C và 3 H ở mạch chính cộng vào vòng phenyl C₆H₅ (tổng là C₈H₈, không phải C₆H₆ hay C₇H₇).",
    model: {
      type: "calc",
      title: "Tính hệ số polymer hóa của PS",
      formula: "n = M / M₀(C₈H₈)",
      given: [
        ["M(PS)", "26 000 amu"],
        ["Công thức mắt xích", "–CH₂–CH(C₆H₅)– = C₈H₈"],
        ["M₀(PS)", "8×12 + 8×1 = 104 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 96 + 8", "104 amu"],
        ["Bước 2", "n = 26 000 / 104", "250"]
      ],
      result: "250",
      unit: "mắt xích",
      bar: {
        label: "Cấu tạo khối lượng mắt xích C₈H₈ (104 amu)",
        parts: [
          { name: "8 C (96)", value: 96, pct: 92.3, tone: "c" },
          { name: "8 H (8)", value: 8, pct: 7.7, tone: "h" }
        ]
      },
      sanity: "250 × 104 = 26 000 amu."
    }
  },
  "KT-S2": {
    coreRule: "PMMA có mắt xích –CH₂–C(CH₃)(COOCH₃)– ứng với công thức C₅H₈O₂ (M₀ = 100 amu) nên n = 120 000 / 100 = 1 200.",
    trap: "Đếm đủ 5 C, 8 H và 2 O; nhớ cộng cả nhánh methyl (CH₃) lẫn nhánh ester (COOCH₃).",
    model: {
      type: "calc",
      title: "Tính hệ số polymer hóa của PMMA",
      formula: "n = M / M₀(C₅H₈O₂)",
      given: [
        ["M(PMMA)", "120 000 amu"],
        ["Công thức mắt xích", "C₅H₈O₂"],
        ["M₀(PMMA)", "5×12 + 8×1 + 2×16 = 100 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 60 + 8 + 32", "100 amu"],
        ["Bước 2", "n = 120 000 / 100", "1 200"]
      ],
      result: "1 200",
      unit: "mắt xích",
      bar: {
        label: "Thành phần khối lượng mắt xích PMMA (100 amu)",
        parts: [
          { name: "5 C (60)", value: 60, pct: 60, tone: "c" },
          { name: "8 H (8)", value: 8, pct: 8, tone: "h" },
          { name: "2 O (32)", value: 32, pct: 32, tone: "o" }
        ]
      },
      sanity: "1 200 × 100 = 120 000 amu."
    }
  },
  "KT-S3": {
    coreRule: "Trùng hợp ethylene không tách phân tử nhỏ nên m(PE lý thuyết) = m(ethylene) = 28 kg; tính sản phẩm thực tế thì nhân H = 0,75.",
    trap: "Tính sản phẩm thu được phải NHÂN hiệu suất (ra 21 kg < 28 kg), không chia cho 0,75.",
    model: {
      type: "calc",
      title: "Tính khối lượng PE thu được (hiệu suất xuôi)",
      formula: "m(PE) = m(C₂H₄) × H",
      given: [
        ["m(ethylene)", "28 kg"],
        ["Hiệu suất H", "75% = 0,75"],
        ["Bảo toàn trùng hợp", "100% tạo tối đa 28 kg PE"]
      ],
      steps: [
        ["Bước 1", "Khối lượng PE lý thuyết = m(ethylene)", "28 kg"],
        ["Bước 2", "m(PE thực tế) = 28 × 0,75", "21 kg"]
      ],
      result: "21",
      unit: "kg",
      bar: {
        label: "Hiệu suất chuyển hóa 28 kg ethylene",
        parts: [
          { name: "PE thu được (21 kg · 75%)", value: 21, pct: 75, tone: "c" },
          { name: "Hao hụt / dư (7 kg · 25%)", value: 7, pct: 25, tone: "h" }
        ]
      },
      sanity: "Sản phẩm thực tế (21 kg) luôn nhỏ hơn nguyên liệu (28 kg) khi H < 100%."
    }
  },
  "KT-S4": {
    coreRule: "Tính lượng monomer vinyl chloride cần dùng khi biết lượng PVC sản phẩm: phải CHIA cho hiệu suất H = 0,80.",
    trap: "Đừng nhân 100 × 0,80 = 80 kg vì nguyên liệu ban đầu phải LỚN HƠN lượng sản phẩm thu được.",
    model: {
      type: "calc",
      title: "Tính khối lượng vinyl chloride cần dùng (hiệu suất ngược)",
      formula: "m(monomer) = m(PVC) / H",
      given: [
        ["m(PVC cần thu)", "100 kg"],
        ["Hiệu suất H", "80% = 0,80"],
        ["Bảo toàn trùng hợp", "M₀(PVC) = M(vinyl chloride)"]
      ],
      steps: [
        ["Bước 1", "m(nguyên liệu) = 100 / 0,80", "125 kg"],
        ["Bước 2", "Thử ngược: 125 × 0,80", "100 kg (khớp)"]
      ],
      result: "125",
      unit: "kg",
      bar: {
        label: "125 kg vinyl chloride đi vào phản ứng (H = 80%)",
        parts: [
          { name: "Tạo PVC (100 kg · 80%)", value: 100, pct: 80, tone: "c" },
          { name: "Hao hụt (25 kg · 20%)", value: 25, pct: 20, tone: "h" }
        ]
      },
      sanity: "Nguyên liệu (125 kg) > sản phẩm (100 kg)."
    }
  },
  "KT-S5": {
    coreRule: "%m(Cl) trong PVC không phụ thuộc n và tính trực tiếp trên 1 mắt xích C₂H₃Cl: (35,5 / 62,5) × 100% = 56,8%.",
    trap: "Không cần tìm n; làm tròn đến hàng phần mười và nhớ M₀ = 62,5 (không dùng 64,5 của C₂H₅Cl).",
    model: {
      type: "calc",
      title: "Tính % khối lượng chlorine trong PVC",
      formula: "%Cl = [M(Cl) / M₀(C₂H₃Cl)] × 100%",
      given: [
        ["Mắt xích PVC", "–CH₂–CH(Cl)– (C₂H₃Cl)"],
        ["M(Cl)", "35,5 amu"],
        ["M₀(PVC)", "24 + 3 + 35,5 = 62,5 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 2×12 + 3×1 + 35,5", "62,5 amu"],
        ["Bước 2", "%Cl = (35,5 / 62,5) × 100%", "56,8%"]
      ],
      result: "56,8",
      unit: "%",
      bar: {
        label: "Tỉ lệ khối lượng các nguyên tố trong PVC (62,5 amu)",
        parts: [
          { name: "Cl (35,5 · 56,8%)", value: 35.5, pct: 56.8, tone: "cl" },
          { name: "C (24 · 38,4%)", value: 24, pct: 38.4, tone: "c" },
          { name: "H (3 · 4,8%)", value: 3, pct: 4.8, tone: "h" }
        ]
      },
      sanity: "56,8% + 38,4% + 4,8% = 100,0%."
    }
  },
  "KT-S6": {
    coreRule: "Một mắt xích nylon-6,6 tạo từ 1 diamine (M = 116) và 1 diacid (M = 146), tách tương ứng 2 phân tử nước (36) → M₀ = 226 amu.",
    trap: "Lỗi phổ biến nhất là chỉ trừ 1 H₂O (ra 244) hoặc cộng thẳng hai monomer mà quên trừ nước (ra 262).",
    model: {
      type: "calc",
      title: "Tính M₀ của nylon-6,6 theo hai cách",
      formula: "M₀ = M(diamine) + M(diacid) − 2 × M(H₂O)",
      given: [
        ["H₂N–(CH₂)₆–NH₂", "M = 116 amu"],
        ["HOOC–(CH₂)₄–COOH", "M = 146 amu"],
        ["Số H₂O tách/mắt xích", "2 phân tử (2 × 18 = 36)"]
      ],
      steps: [
        ["Cách 1 (trừ H₂O)", "116 + 146 − 2×18", "226 amu"],
        ["Cách 2 (đếm C₁₂H₂₂N₂O₂)", "12×12 + 22 + 2×14 + 2×16", "226 amu"]
      ],
      result: "226",
      unit: "amu",
      bar: {
        label: "Bảo toàn khối lượng mắt xích: 262 amu → 226 amu + 36 amu",
        parts: [
          { name: "Mắt xích N6,6 (226)", value: 226, pct: 86.3, tone: "c" },
          { name: "2 H₂O tách ra (36)", value: 36, pct: 13.7, tone: "o" }
        ]
      },
      sanity: "Cả hai cách tính đều cho đúng 226 amu."
    }
  },
  "KT-S7": {
    coreRule: "Khối lượng cốt sợi carbon = m(composite) × %cốt = 2 kg × 60% = 1,2 kg = 1 200 g.",
    trap: "Đọc kĩ đơn vị cuối cùng: đề cho 2 kg nhưng hỏi theo GAM (1 200 g) và hỏi khối lượng CỐT (60%), không phải nền (40%).",
    model: {
      type: "calc",
      title: "Tính khối lượng sợi carbon (g) trong composite",
      formula: "m(cốt) = m(composite) × %cốt × 1 000",
      given: [
        ["m(tấm composite)", "2 kg = 2 000 g"],
        ["Tỉ lệ sợi carbon (cốt)", "60% = 0,60"],
        ["Đơn vị cần điền", "gam (g)"]
      ],
      steps: [
        ["Bước 1", "Đổi 2 kg = 2 000 g (hoặc tính 2 × 0,60 = 1,2 kg)", "1,2 kg"],
        ["Bước 2", "Đổi sang gam: 1,2 × 1 000", "1 200 g"]
      ],
      result: "1 200",
      unit: "g",
      bar: {
        label: "Thành phần tấm composite 2 000 g",
        parts: [
          { name: "Sợi carbon cốt (1 200 g · 60%)", value: 1200, pct: 60, tone: "c" },
          { name: "Nhựa nền (800 g · 40%)", value: 800, pct: 40, tone: "o" }
        ]
      },
      sanity: "1 200 g + 800 g = 2 000 g = 2 kg."
    }
  },
  "KT-S8": {
    coreRule: "Trong 6 polymer đã nêu, chỉ PET (tạo ester) và nylon-6,6 (tạo amide) được điều chế bằng trùng ngưng; bốn chất còn lại dùng trùng hợp.",
    trap: "Đừng đếm nhầm PMMA vào nhóm trùng ngưng chỉ vì thấy chữ 'methyl methacrylate' có nhóm ester ở nhánh.",
    model: {
      type: "classify",
      title: "Đếm số polymer điều chế bằng trùng ngưng",
      criterion: "Điều chế bằng phản ứng TRÙNG NGƯNG",
      matched: [
        { name: "PET (lapsan)", reason: "Ethylene glycol + terephthalic acid (tách H₂O)" },
        { name: "Nylon-6,6", reason: "Hexamethylenediamine + adipic acid (tách H₂O)" }
      ],
      excluded: [
        { name: "PE", reason: "Trùng hợp ethylene" },
        { name: "PAN", reason: "Trùng hợp acrylonitrile" },
        { name: "PVC", reason: "Trùng hợp vinyl chloride" },
        { name: "PMMA", reason: "Trùng hợp nối đôi C=C của methyl methacrylate" }
      ],
      count: 2
    }
  },
  "TX-N1": {
    coreRule: "PE có mắt xích –CH₂–CH₂– (C₂H₄) nên M₀ = 28 amu; hệ số polymer hóa n = 28 000 / 28 = 1 000.",
    trap: "Không lấy 28 000 chia cho 24 (chỉ khối lượng 2 C) mà phải cộng đủ 4 H thành 28.",
    model: {
      type: "calc",
      title: "Tính hệ số polymer hóa của PE",
      formula: "n = M / M₀(C₂H₄)",
      given: [
        ["M(PE)", "28 000 amu"],
        ["Mắt xích PE", "–CH₂–CH₂– (C₂H₄)"],
        ["M₀(PE)", "2×12 + 4×1 = 28 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 24 + 4", "28 amu"],
        ["Bước 2", "n = 28 000 / 28", "1 000"]
      ],
      result: "1 000",
      unit: "mắt xích",
      bar: {
        label: "Thành phần khối lượng mắt xích C₂H₄ (28 amu)",
        parts: [
          { name: "2 C (24 · 85,7%)", value: 24, pct: 85.7, tone: "c" },
          { name: "4 H (4 · 14,3%)", value: 4, pct: 14.3, tone: "h" }
        ]
      },
      sanity: "1 000 × 28 = 28 000 amu."
    }
  },
  "TX-N2": {
    coreRule: "PAN có mắt xích –CH₂–CH(CN)– (C₃H₃N) nên M₀ = 3×12 + 3 + 14 = 53 amu; n = 53 000 / 53 = 1 000.",
    trap: "Nhóm –CN đóng góp thêm 1 C và 1 N (26 amu), tránh bỏ sót carbon trong –CN.",
    model: {
      type: "calc",
      title: "Tính hệ số polymer hóa của PAN",
      formula: "n = M / M₀(C₃H₃N)",
      given: [
        ["M(PAN)", "53 000 amu"],
        ["Mắt xích PAN", "–CH₂–CH(CN)– (C₃H₃N)"],
        ["M₀(PAN)", "3×12 + 3×1 + 14 = 53 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 36 + 3 + 14", "53 amu"],
        ["Bước 2", "n = 53 000 / 53", "1 000"]
      ],
      result: "1 000",
      unit: "mắt xích",
      bar: {
        label: "Phân bố khối lượng mắt xích PAN (53 amu)",
        parts: [
          { name: "3 C (36 · 67,9%)", value: 36, pct: 67.9, tone: "c" },
          { name: "1 N (14 · 26,4%)", value: 14, pct: 26.4, tone: "n" },
          { name: "3 H (3 · 5,7%)", value: 3, pct: 5.7, tone: "h" }
        ]
      },
      sanity: "1 000 × 53 = 53 000 amu."
    }
  },
  "TX-N3": {
    coreRule: "Một mắt xích capron là –NH–(CH₂)₅–CO– (C₆H₁₁NO) có M₀ = 113 amu (bằng M amino acid 131 trừ 1 H₂O là 18).",
    trap: "Đừng lấy M = 131 của H₂N–(CH₂)₅–COOH làm M₀ của polymer; phải trừ đi 1 phân tử H₂O.",
    model: {
      type: "calc",
      title: "Tính M₀ của tơ capron (nylon-6)",
      formula: "M₀ = M(C₆H₁₁NO) = M(amino acid) − M(H₂O)",
      given: [
        ["Mắt xích", "–NH–(CH₂)₅–CO– (C₆H₁₁NO)"],
        ["Nguyên tử khối", "C=12, H=1, N=14, O=16"],
        ["Amino acid tương ứng", "M = 131 amu"]
      ],
      steps: [
        ["Cách 1 (đếm nguyên tử)", "6×12 + 11 + 14 + 16", "113 amu"],
        ["Cách 2 (trừ H₂O)", "131 − 18", "113 amu"]
      ],
      result: "113",
      unit: "amu",
      bar: {
        label: "Tách 1 H₂O từ 6-aminohexanoic acid (131 amu)",
        parts: [
          { name: "Mắt xích capron (113)", value: 113, pct: 86.3, tone: "c" },
          { name: "1 H₂O tách ra (18)", value: 18, pct: 13.7, tone: "o" }
        ]
      },
      sanity: "113 + 18 = 131 amu (khớp monomer amino acid)."
    }
  },
  "TX-N4": {
    coreRule: "Theo sơ đồ mắt xích PET, 1 ethylene glycol (62) + 1 terephthalic acid (166) tách 2 H₂O (36) → M₀ = 62 + 166 − 36 = 192 amu.",
    trap: "Đừng quên trừ đủ 2 H₂O (36 amu) vì một đơn vị lặp có tới 2 liên kết ester hình thành.",
    model: {
      type: "calc",
      title: "Tính M₀ của PET / tơ lapsan",
      formula: "M₀ = M(diol) + M(diacid) − 2 × M(H₂O)",
      given: [
        ["Ethylene glycol", "M = 62 amu"],
        ["Terephthalic acid", "M = 166 amu"],
        ["2 H₂O tách ra", "2 × 18 = 36 amu"]
      ],
      steps: [
        ["Bước 1", "Tổng M hai monomer = 62 + 166", "228 amu"],
        ["Bước 2", "M₀ = 228 − 36", "192 amu (C₁₀H₈O₄)"]
      ],
      result: "192",
      unit: "amu",
      bar: {
        label: "Bảo toàn khối lượng mắt xích PET (228 amu ban đầu)",
        parts: [
          { name: "Mắt xích PET (192)", value: 192, pct: 84.2, tone: "c" },
          { name: "2 H₂O tách ra (36)", value: 36, pct: 15.8, tone: "o" }
        ]
      },
      sanity: "Kiểm tra lại công thức C₁₀H₈O₄: 120 + 8 + 64 = 192 amu."
    }
  },
  "TX-N5": {
    coreRule: "Trùng hợp ethylene bảo toàn tổng khối lượng nên từ 40 kg ethylene ở hiệu suất 80% thu được 40 × 0,80 = 32 kg PE.",
    trap: "Tính sản phẩm thu được luôn nhân hiệu suất (32 kg < 40 kg); đừng chia cho 0,80.",
    model: {
      type: "calc",
      title: "Tính khối lượng PE thu được từ 40 kg ethylene",
      formula: "m(PE) = m(C₂H₄) × H",
      given: [
        ["m(ethylene)", "40 kg"],
        ["Hiệu suất H", "80% = 0,80"],
        ["Mối quan hệ trùng hợp", "m(PE lý thuyết) = 40 kg"]
      ],
      steps: [
        ["Bước 1", "Khối lượng PE tối đa (100%)", "40 kg"],
        ["Bước 2", "m(PE thực tế) = 40 × 0,80", "32 kg"]
      ],
      result: "32",
      unit: "kg",
      bar: {
        label: "Chuyển hóa 40 kg ethylene (H = 80%)",
        parts: [
          { name: "PE thu được (32 kg · 80%)", value: 32, pct: 80, tone: "c" },
          { name: "Chưa phản ứng (8 kg · 20%)", value: 8, pct: 20, tone: "h" }
        ]
      },
      sanity: "32 kg < 40 kg (hợp lí vì H < 100%)."
    }
  },
  "TX-N6": {
    coreRule: "Muốn thu 60 kg PVC ở hiệu suất trùng hợp 75%, khối lượng vinyl chloride ban đầu cần lấy là 60 / 0,75 = 80 kg.",
    trap: "Đừng nhân 60 × 0,75 = 45 kg; cần tính ngược về nguyên liệu nên khối lượng vinyl chloride phải LỚN hơn 60 kg.",
    model: {
      type: "calc",
      title: "Tính lượng vinyl chloride ban đầu cần dùng",
      formula: "m(vinyl chloride) = m(PVC) / H",
      given: [
        ["m(PVC thực tế)", "60 kg"],
        ["Hiệu suất H", "75% = 0,75"],
        ["Loại phản ứng", "Trùng hợp (không tách nước)"]
      ],
      steps: [
        ["Bước 1", "m(nguyên liệu) = 60 / 0,75", "80 kg"],
        ["Bước 2", "Kiểm tra lại: 80 × 0,75", "60 kg (khớp)"]
      ],
      result: "80",
      unit: "kg",
      bar: {
        label: "Phân bổ 80 kg vinyl chloride (H = 75%)",
        parts: [
          { name: "PVC tạo thành (60 kg · 75%)", value: 60, pct: 75, tone: "c" },
          { name: "Hao hụt (20 kg · 25%)", value: 20, pct: 25, tone: "h" }
        ]
      },
      sanity: "80 kg > 60 kg (hợp lí khi tính lượng chất đầu)."
    }
  },
  "TX-N7": {
    coreRule: "2 C₂H₅OH (92 g) → 1 mắt xích buna (54 g); hiệu suất cả quá trình H = 0,50 × 0,60 = 0,30 ⇒ m(buna) = 230 × (54/92) × 0,30 = 40,5 g.",
    trap: "Phải dùng đúng tỉ lệ 92 g ethanol → 54 g buna VÀ nhân đủ cả hai hiệu suất 50% và 60%.",
    model: {
      type: "chain",
      title: "Sơ đồ xuôi: Ethanol → Buta-1,3-diene → Cao su buna",
      direction: "forward",
      nodes: [
        { formula: "2 C₂H₅OH", label: "Ethanol ban đầu", amount: "230 g (5 mol)" },
        { formula: "C₄H₆", label: "Buta-1,3-diene", amount: "H₁ = 50%" },
        { formula: "[–C₄H₆–]ₙ", label: "Cao su buna", amount: "40,5 g" }
      ],
      arrows: [
        { ratio: "92 g → 54 g", eff: "× 0,50" },
        { ratio: "54 g → 54 g", eff: "× 0,60" }
      ],
      summary: "n(C₂H₅OH) = 230/46 = 5 mol ⇒ n(buna lt) = 2,5 mol ⇒ m(buna) = 2,5 × 54 × (0,50 × 0,60) = 135 × 0,30 = 40,5 g",
      sanity: "Tỉ lệ mol 2:1 và H tổng = 30% nên sản phẩm nhỏ hơn nhiều so với 135 g lý thuyết."
    }
  },
  "TX-N8": {
    coreRule: "2 CH₄ → C₂H₂ → C₂H₃Cl → mắt xích PVC; n(CH₄) = 74 370 / 24,79 = 3 000 mol ⇒ n(PVC lt) = 1 500 mol ⇒ m(PVC) = 1 500 × 62,5 × 0,80 = 75 kg.",
    trap: "Hai bẫy: quên chia 2 khi từ CH₄ sang C₂H₂ (2 C₁ → 1 C₂) và nhân lặp lại hiệu suất nhiều lần dù đề đã cho hiệu suất TOÀN QUÁ TRÌNH 80%.",
    model: {
      type: "chain",
      title: "Sơ đồ xuôi: 74,37 m³ CH₄ → PVC (toàn quá trình H = 80%)",
      direction: "forward",
      nodes: [
        { formula: "2 CH₄", label: "74,37 m³ = 74 370 L", amount: "3 000 mol" },
        { formula: "C₂H₂ → C₂H₃Cl", label: "Bảo toàn C (2:1)", amount: "1 500 mol" },
        { formula: "[–C₂H₃Cl–]ₙ", label: "PVC (H = 80%)", amount: "75 kg" }
      ],
      arrows: [
        { ratio: "÷ 24,79 L/mol", eff: "tỉ lệ 2 : 1" },
        { ratio: "× 62,5 g/mol", eff: "× 0,80 (H)" }
      ],
      summary: "n(CH₄) = 74 370 / 24,79 = 3 000 mol ⇒ n(PVC) = 1 500 × 0,80 = 1 200 mol ⇒ m(PVC) = 1 200 × 62,5 g = 75 000 g = 75 kg",
      sanity: "Đổi đơn vị: 75 000 g = 75 kg."
    }
  },
  "TX-N9": {
    coreRule: "Phần trăm khối lượng N trong mắt xích PAN (C₃H₃N, M₀ = 53) là (14 / 53) × 100% = 26,415…% ≈ 26,4%.",
    trap: "Tính % khối lượng dùng khối lượng mol 14/53, không lấy tỉ lệ đếm số nguyên tử 1/7 (ra 14,3%).",
    model: {
      type: "calc",
      title: "Tính % khối lượng N trong PAN (C₃H₃N)",
      formula: "%N = [M(N) / M₀(C₃H₃N)] × 100%",
      given: [
        ["Công thức mắt xích", "C₃H₃N"],
        ["M(N)", "14 amu"],
        ["M₀(PAN)", "3×12 + 3 + 14 = 53 amu"]
      ],
      steps: [
        ["Bước 1", "M₀ = 36 + 3 + 14", "53 amu"],
        ["Bước 2", "%N = (14 / 53) × 100%", "26,415…%"],
        ["Bước 3", "Làm tròn hàng phần mười", "26,4%"]
      ],
      result: "26,4",
      unit: "%",
      bar: {
        label: "Thành phần khối lượng mắt xích C₃H₃N (53 amu)",
        parts: [
          { name: "3 C (36 · 67,9%)", value: 36, pct: 67.9, tone: "c" },
          { name: "1 N (14 · 26,4%)", value: 14, pct: 26.4, tone: "n" },
          { name: "3 H (3 · 5,7%)", value: 3, pct: 5.7, tone: "h" }
        ]
      },
      sanity: "67,9% + 26,4% + 5,7% = 100,0%."
    }
  },
  "TX-N10": {
    coreRule: "Khối lượng cốt sợi thủy tinh = 3,2 kg × 37,5% = 1,2 kg = 1 200 g.",
    trap: "Đọc kĩ đơn vị cần điền là GAM (1 200 g), tránh điền nhầm 1,2 (kg) hoặc tính nhầm sang phần nền (2 000 g).",
    model: {
      type: "calc",
      title: "Tính khối lượng cốt sợi thủy tinh (g)",
      formula: "m(cốt) = m(composite) × %cốt × 1 000",
      given: [
        ["m(composite)", "3,2 kg = 3 200 g"],
        ["Tỉ lệ cốt", "37,5% = 0,375"],
        ["Đơn vị cần điền", "gam (g)"]
      ],
      steps: [
        ["Bước 1", "m(cốt) = 3,2 × 0,375", "1,2 kg"],
        ["Bước 2", "Đổi 1,2 kg sang gam (× 1 000)", "1 200 g"]
      ],
      result: "1 200",
      unit: "g",
      bar: {
        label: "Tỉ lệ pha cốt và nền trong 3 200 g composite",
        parts: [
          { name: "Cốt thủy tinh (1 200 g · 37,5%)", value: 1200, pct: 37.5, tone: "c" },
          { name: "Nhựa nền (2 000 g · 62,5%)", value: 2000, pct: 62.5, tone: "o" }
        ]
      },
      sanity: "1 200 g + 2 000 g = 3 200 g = 3,2 kg."
    }
  },
  "TX-N11": {
    coreRule: "Trong danh sách, cellulose, tinh bột, protein và cao su thiên nhiên là 4 polymer thiên nhiên; PE và nylon-6,6 là polymer tổng hợp.",
    trap: "Đừng nhầm cao su thiên nhiên với cao su buna, và đừng loại tinh bột vì có nhánh amylopectin (nguồn gốc và dạng mạch là hai tiêu chí khác nhau).",
    model: {
      type: "classify",
      title: "Đếm số polymer có nguồn gốc thiên nhiên",
      criterion: "Là POLYMER THIÊN NHIÊN",
      matched: [
        { name: "Cellulose", reason: "Có sẵn trong thực vật (bông, gỗ)" },
        { name: "Tinh bột", reason: "Có sẵn trong gạo, ngô, khoai" },
        { name: "Protein", reason: "Có sẵn trong tơ tằm, len, cơ thể sống" },
        { name: "Cao su thiên nhiên", reason: "Khai thác từ mủ cây cao su" }
      ],
      excluded: [
        { name: "PE", reason: "Polymer tổng hợp từ ethylene" },
        { name: "Nylon-6,6", reason: "Polymer tổng hợp từ diamine + diacid" }
      ],
      count: 4
    }
  },
  "TX-N12": {
    coreRule: "Tơ polyamide phải có liên kết amide –CO–NH– trong mạch chính: chỉ nylon-6 và nylon-6,6 thỏa mãn; lapsan là polyester, nitron chứa nhóm –CN.",
    trap: "Thấy chữ 'N' trong nitron (C₃H₃N) rồi đếm nhầm sang polyamide là sai bẫy kinh điển!",
    model: {
      type: "classify",
      title: "Đếm số tơ thuộc nhóm polyamide",
      criterion: "Có liên kết amide –CO–NH– trên mạch chính",
      matched: [
        { name: "Nylon-6 (capron)", reason: "Có nhóm –NH–(CH₂)₅–CO–" },
        { name: "Nylon-6,6", reason: "Có nhóm –NH–(CH₂)₆–NH–CO–(CH₂)₄–CO–" }
      ],
      excluded: [
        { name: "Lapsan (PET)", reason: "Thuộc nhóm polyester (liên kết –CO–O–)" },
        { name: "Nitron (PAN)", reason: "Chứa nhóm nitrile –CN ở nhánh, không có –CO–NH–" }
      ],
      count: 2
    }
  }
};
