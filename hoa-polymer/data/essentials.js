/* Kiến thức trọng tâm, diễn giải và ví dụ tự biên soạn; nguồn ở cuối trang. */
window.POLYMER_ESSENTIALS = {
  properties: [
    {
      title: "Trạng thái và nhiệt độ nóng chảy",
      remember:
        "Đa số polymer là chất rắn, khó bay hơi. Chúng thường mềm/chảy trong một khoảng nhiệt độ hoặc phân hủy khi gia nhiệt.",
      apply:
        "Gặp “mọi polymer có nhiệt độ nóng chảy xác định” thì loại. Đọc kĩ từ “đa số”, “một số”, “mọi”.",
    },
    {
      title: "Độ tan",
      remember:
        "Phần lớn không tan trong nước; một số tan trong dung môi hữu cơ phù hợp. Cao su thiên nhiên chưa lưu hóa có thể tan trong xăng, benzene theo mô hình SGK.",
      apply:
        "Không suy từ “không tan trong nước” thành “không tan trong mọi dung môi”. Mạng cao su lưu hóa không hòa tan như các mạch cao su rời.",
    },
    {
      title: "Dẻo, đàn hồi và dai bền",
      remember:
        "Dẻo: giữ biến dạng sau khi bỏ lực trong điều kiện thích hợp. Đàn hồi: có thể trở lại dạng ban đầu. Tơ cần có dạng sợi, mảnh và đủ bền.",
      apply:
        "PE, PP gợi chất dẻo; cao su gợi đàn hồi; capron, nylon-6,6 gợi sợi dai bền. Vật cứng ở nhiệt độ thường vẫn có thể là chất dẻo.",
    },
    {
      title: "Nhiệt dẻo và nhiệt rắn",
      remember:
        "PE, PP, PVC, PS, PET là ví dụ nhiệt dẻo trong chương. PPF và epoxy sau đóng rắn có mạng liên kết, thuộc nhóm vật liệu nhiệt rắn.",
      apply:
        "Chọn vật liệu có thể tạo hình lại bằng nhiệt hay vật liệu tạo mạng. Chú ý trạng thái “sau đóng rắn”; không đánh đồng nhiệt rắn với chịu được mọi nhiệt độ.",
    },
    {
      title: "Cách điện",
      remember:
        "Nhiều polymer thông dụng như PE, PVC được dùng cách điện. Không phải mọi polymer đều không dẫn điện; SGK có nêu loại có tính bán dẫn.",
      apply:
        "Khi hỏi ứng dụng vỏ bọc dây điện, nối tính cách điện với vật liệu. Tránh khẳng định tuyệt đối cho toàn bộ họ polymer.",
    },
    {
      title: "Cấu trúc của tơ",
      remember:
        "Polymer dùng làm tơ thường có mạch không phân nhánh, có thể sắp xếp định hướng. Nguồn gốc thiên nhiên hay tổng hợp là cách phân loại khác.",
      apply:
        "Một sợi sản xuất công nghiệp chưa chắc là tơ tổng hợp: visco và cellulose acetate xuất phát từ cellulose, thuộc nhóm bán tổng hợp trong bảng học.",
    },
  ],
  reactions: [
    {
      id: "hydrolysis",
      signal: "Liên kết glycosidic trong tinh bột, cellulose",
      condition: "Thủy phân hoàn toàn với acid/enzyme thích hợp",
      result: "Cắt liên kết giữa các gốc, tạo glucose.",
      kind: "Cắt mạch",
      equation: "(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆",
      use: "Một mol gốc có M₀ = 162 tạo một mol glucose M = 180. Khối lượng sản phẩm tăng do nhận nước.",
    },
    {
      id: "backbone",
      signal: "–CO–NH– hoặc –CO–O– nằm ngay trên mạch chính",
      condition: "Thủy phân trong môi trường phù hợp, thường cần đun nóng",
      result:
        "Liên kết amide/ester của mạch bị cắt. Sản phẩm cụ thể phụ thuộc acid hay base.",
      kind: "Cắt mạch",
      equation: "Polyamide: nylon-6, nylon-6,6, enang; polyester: PET.",
      use: "Giải thích vì sao không dùng chất giặt có kiềm mạnh hoặc nhiệt quá cao cho tơ nhạy với điều kiện này. Không gọi PAN là polyamide chỉ vì có N.",
    },
    {
      id: "side-ester",
      signal: "Nhóm ester ở nhóm thế, như PMMA hoặc poly(vinyl acetate)",
      condition: "Tác dụng với dung dịch NaOH trong điều kiện thủy phân",
      result: "Nhóm thế biến đổi, chuỗi C–C chính vẫn liên tục.",
      kind: "Giữ nguyên mạch",
      equation:
        "[–CH₂–C(CH₃)(COOCH₃)–]ₙ + nNaOH → [–CH₂–C(CH₃)(COONa)–]ₙ + nCH₃OH",
      extraEquation:
        "[–CH₂–CH(OCOCH₃)–]ₙ + nNaOH → [–CH₂–CH(OH)–]ₙ + nCH₃COONa (PVAc → PVA)",
      use: "Có phản ứng thủy phân không đồng nghĩa luôn cắt mạch. Hãy xác định vị trí nhóm ester trước.",
    },
    {
      id: "addition",
      signal: "Nối đôi C=C còn lại trên mạch cao su",
      condition: "Phản ứng cộng Br₂ hoặc H₂ theo dữ kiện đề",
      result: "C=C chuyển thành C–C, mạch không bị chia thành đoạn.",
      kind: "Giữ nguyên mạch",
      equation: "[–CH₂–CH=CH–CH₂–]ₙ + nBr₂ → [–CH₂–CHBr–CHBr–CH₂–]ₙ",
      use: "Trong mô hình cộng 1,4, một mắt xích buna/isoprene còn một C=C. Một mol mắt xích cộng tối đa một mol Br₂ trong mô hình này.",
    },
    {
      id: "crosslink",
      signal: "Các mạch cao su liên kết với nhau qua cầu sulfur",
      condition: "Lưu hóa",
      result: "Từ các mạch riêng rẽ hình thành mạng liên kết.",
      kind: "Tăng mạch",
      equation: "Mạch cao su + sulfur → mạng cao su có liên kết ngang",
      use: "Sulfur tham gia khâu mạch. Styrene mới là monomer thứ hai tạo buna-S; đừng nhầm hai vai trò.",
    },
    {
      id: "depolymerize",
      signal: "Đề cho polystyrene bị nhiệt phân",
      condition: "Nhiệt phân theo mô hình của SGK",
      result: "Có thể thu styrene từ PS.",
      kind: "Cắt mạch",
      equation: "[–CH₂–CH(C₆H₅)–]ₙ → nCH₂=CH–C₆H₅",
      use: "Phân biệt nhiệt phân thu monomer với trùng hợp tạo polymer. Không suy rằng đun nóng mọi polymer đều chỉ thu đúng một monomer.",
    },
  ],
  materials: [
    {
      id: "PE",
      name: "PE · polyethylene",
      groups: ["Chất dẻo"],
      physical: "Dẻo, cách điện; là ví dụ nhiệt dẻo.",
      chemical:
        "Mạch C–C, không có liên kết ester/amide để thủy phân theo các dạng cơ bản của chương.",
      cue: "Màng, túi, vỏ bọc dây điện; monomer CH₂=CH₂; M₀ = 28.",
      trap: "Không khôi phục CH₂=CH–CH₃ từ mắt xích PE: đó là monomer PP.",
      questions: ["SGK-3", "TX-N1"],
      ref: ["basics", 0],
    },
    {
      id: "PP",
      name: "PP · polypropylene",
      groups: ["Chất dẻo"],
      physical:
        "Có tính dẻo trong điều kiện gia công; sản phẩm có thể cứng ở nhiệt độ thường. Thuộc nhóm nhiệt dẻo.",
      chemical: "Mạch carbon với nhóm thế CH₃; phản ứng tạo PP là trùng hợp.",
      cue: "Monomer CH₂=CH–CH₃, mắt xích C₃H₆, M₀ = 42.",
      trap: "“Hộp PP cứng nên không phải chất dẻo” là suy luận sai.",
      questions: ["DC-3", "KT-M10"],
      ref: ["plastics", 0],
    },
    {
      id: "PVC",
      name: "PVC · poly(vinyl chloride)",
      groups: ["Chất dẻo"],
      physical:
        "Cách điện; có sản phẩm cứng hoặc mềm tùy phụ gia. Là nhựa nhiệt dẻo trong bảng học.",
      chemical:
        "Mắt xích có Cl; mạch C–C không mang ester/amide. Phân hủy nhiệt có thể giải phóng HCl.",
      cue: "Ống nước, đồ giả da, vật liệu cách điện. C₂H₃Cl có M₀ = 62,5.",
      trap: "Vinyl chloride là CH₂=CH–Cl, khác allyl chloride CH₂=CH–CH₂Cl.",
      questions: ["SGK-1", "CD-S2", "KT-S5"],
      ref: ["plastics", 1],
    },
    {
      id: "PS",
      name: "PS · polystyrene",
      groups: ["Chất dẻo"],
      physical: "Nhựa nhiệt dẻo; có ứng dụng dạng xốp.",
      chemical: "SGK dùng nhiệt phân PS thu styrene làm ví dụ cắt mạch.",
      cue: "Nhóm phenyl C₆H₅ ở bên mạch; M₀(C₈H₈) = 104.",
      trap: "Nối đôi ngoài vòng của styrene tạo mạch. Không viết polymer bằng cách mở vòng benzene.",
      questions: ["SGK-2", "KT-S1"],
      ref: ["properties", 1],
    },
    {
      id: "PMMA",
      name: "PMMA · thủy tinh hữu cơ",
      groups: ["Chất dẻo"],
      physical: "Cứng, trong suốt; vẫn thuộc nhóm chất dẻo.",
      chemical:
        "Có ester ở nhóm thế. Xà phòng hóa nhóm –COOCH₃ không tự cắt chuỗi carbon chính.",
      cue: "Nhìn monomer CH₂=C(CH₃)–COOCH₃; M₀ = 100. Thủy phân ester này là giữ nguyên mạch.",
      trap: "Không xếp PMMA vào polyester chỉ vì nhìn thấy –COO–; polyester xét ester trên mạch chính.",
      questions: ["KT-M4", "DC-4", "KT-S2"],
      ref: ["synthesis", 3],
    },
    {
      id: "PTFE",
      name: "PTFE · Teflon",
      groups: ["Chất dẻo"],
      physical: "Ma sát thấp, có tính cách điện và khả năng chịu nhiệt tốt.",
      chemical:
        "Bền với nhiều tác nhân hóa học; trong bài tập nhận ra mắt xích chứa F.",
      cue: "Lớp phủ chống dính, vật liệu cách điện. M₀(C₂F₄) = 100.",
      trap: "Bền nhiệt không có nghĩa không thể phân hủy ở mọi nhiệt độ.",
      questions: ["CD-1", "DC-S2"],
      ref: ["plastics", 1],
      source: "ptfe",
    },
    {
      id: "PPF",
      name: "PPF · nhựa phenol–formaldehyde",
      groups: ["Chất dẻo"],
      physical:
        "Sau đóng rắn tạo mạng, là vật liệu nhiệt rắn; được dùng trong chi tiết cách điện.",
      chemical:
        "Điều chế bằng trùng ngưng phenol với HCHO. Không nóng chảy lại đơn giản như PE.",
      cue: "Từ khóa phenol + formaldehyde; mạng không gian; đóng rắn.",
      trap: "Không dùng công thức trùng hợp vinyl cho PPF.",
      questions: ["CD-6", "DC-S1"],
      ref: ["properties", 0],
    },
    {
      id: "PAN",
      name: "PAN · nitron / olon",
      groups: ["Tơ"],
      physical:
        "Dai, bền với nhiệt và giữ nhiệt tốt theo bảng SGK; dùng làm sợi cho quần áo ấm.",
      chemical: "Nhóm –CN nằm bên mạch C–C. PAN không phải polyamide.",
      cue: "Acrylonitrile CH₂=CH–CN trùng hợp; M₀(C₃H₃N) = 53.",
      trap: "Có N không đồng nghĩa có liên kết –CO–NH–. Không suy ra cắt mạch amide cho PAN.",
      questions: ["TC-1", "TX-N2", "TX-N9"],
      ref: ["fibers", 2],
    },
    {
      id: "N6",
      name: "Capron · nylon-6",
      groups: ["Tơ"],
      physical: "Dai, bền, có độ đàn hồi, ít nhăn và chịu mài mòn.",
      chemical:
        "Là polyamide, liên kết –CO–NH– có thể bị thủy phân làm đứt mạch trong điều kiện thích hợp.",
      cue: "M₀ = 113. Tạo từ amino acid bằng trùng ngưng hoặc từ caprolactam bằng trùng hợp mở vòng.",
      trap: "Cùng sản phẩm nhưng hai monomer cho hai loại phản ứng khác nhau.",
      questions: ["KT-M3", "TX-N3", "TC-S2"],
      ref: ["synthesis", 2],
    },
    {
      id: "N66",
      name: "Nylon-6,6",
      groups: ["Tơ"],
      physical: "Mềm, dai, ít thấm nước; dùng dệt và làm dây bền.",
      chemical:
        "Có amide trên mạch chính; thủy phân acid/base khi đun nóng có thể cắt mạch.",
      cue: "Hai monomer đều 6 C; M₀ = 116 + 146 − 36 = 226.",
      trap: "Không dùng tổng 262 làm M mắt xích, vì phải trừ phần nước tách ra.",
      questions: ["KT-M1", "KT-S6"],
      ref: ["fibers", 3],
    },
    {
      id: "PET",
      name: "PET · lapsan / polyester",
      groups: ["Tơ", "Chất dẻo"],
      physical:
        "Dùng làm tơ polyester và chai PET; thuộc nhóm nhiệt dẻo trong bảng học.",
      chemical:
        "Ester nằm trên mạch chính, nên thủy phân các liên kết này làm cắt mạch.",
      cue: "Diol + diacid trùng ngưng; một mắt xích C₁₀H₈O₄ có M₀ = 192.",
      trap: "Đặt PET cạnh PMMA để thấy cùng có ester nhưng vị trí ester khác nhau.",
      questions: ["KT-M8", "TX-N4"],
      ref: ["fibers", 2],
    },
    {
      id: "ENANG",
      name: "Enang · nylon-7",
      groups: ["Tơ"],
      physical: "Tơ tổng hợp thuộc họ polyamide.",
      chemical:
        "Từ cấu tạo –NH–(CH₂)₆–CO– suy ra có liên kết amide trên mạch, có thể bị thủy phân trong điều kiện phù hợp.",
      cue: "6 C trong CH₂ và 1 C trong CO: tổng 7 C, M₀ = 127.",
      trap: "Đừng gọi nylon-6 chỉ vì thấy (CH₂)₆. Phải tính thêm C của CO.",
      questions: ["TC-S2"],
      ref: ["fibers", 3],
    },
    {
      id: "BUNA",
      name: "Cao su buna",
      groups: ["Cao su"],
      physical: "Có tính đàn hồi.",
      chemical:
        "Theo mô hình cộng 1,4, mỗi mắt xích còn một C=C: có thể cộng Br₂/H₂; lưu hóa tạo liên kết ngang.",
      cue: "Butadiene trùng hợp. M₀ = 54; 1 mol mắt xích tương ứng 1 mol C=C còn lại.",
      trap: "Monomer có hai nối đôi nhưng mắt xích của mô hình này chỉ còn một.",
      questions: ["KT-M5", "KT-M11"],
      ref: ["rubber", 0],
    },
    {
      id: "ISOPRENE",
      name: "Cao su isoprene",
      groups: ["Cao su"],
      physical:
        "Polymer có tính đàn hồi; cao su thiên nhiên chủ yếu là cis-polyisoprene.",
      chemical:
        "Còn C=C trên mạch nên có phản ứng cộng và có thể tạo liên kết ngang khi lưu hóa.",
      cue: "Có nhóm thế CH₃; mắt xích C₅H₈, M₀ = 68.",
      trap: "Cấu hình cis và nguồn gốc thiên nhiên là thông tin cần đọc riêng trong đề.",
      questions: ["TC-6", "KT-M5"],
      ref: ["rubber", 0],
    },
    {
      id: "CHLORO",
      name: "Cao su chloroprene",
      groups: ["Cao su"],
      physical:
        "Có tính đàn hồi; có khả năng kháng dầu và chống cháy tương đối trong họ cao su.",
      chemical: "Có nhóm thế Cl, vẫn còn nối đôi theo mô hình cộng 1,4.",
      cue: "Monomer CH₂=C(Cl)–CH=CH₂; M₀(C₄H₅Cl) = 88,5.",
      trap: "Kháng dầu/chống cháy là tính chất có mức độ, không có nghĩa trơ tuyệt đối hoặc không thể cháy.",
      questions: ["TC-7"],
      ref: ["rubber", 0],
      source: "chloroprene",
    },
    {
      id: "BS",
      name: "Buna-S · SBR",
      groups: ["Cao su"],
      physical: "Đàn hồi, dùng nhiều cho lốp xe và vật liệu chịu mài mòn.",
      chemical:
        "Đồng trùng hợp butadiene với styrene. Phần mắt xích butadiene còn nối đôi trong mô hình học.",
      cue: "S gợi styrene. Khi tính thành phần đồng trùng hợp phải biết tỉ lệ hai loại mắt xích.",
      trap: "Không gán một M₀ cố định cho mọi mẫu buna-S khi đề chưa cho thành phần.",
      questions: ["SGK-5", "TC-5"],
      ref: ["rubber", 1],
    },
    {
      id: "BN",
      name: "Buna-N · NBR",
      groups: ["Cao su"],
      physical:
        "Đàn hồi và bền với dầu; thường gắn với gioăng, ống và vật liệu chịu dầu.",
      chemical:
        "Đồng trùng hợp butadiene và acrylonitrile; nhận ra nhóm CN của phần acrylonitrile.",
      cue: "Gặp cụm “cao su bền dầu” thường liên hệ buna-N.",
      trap: "N không gợi nylon. Đây là cao su đồng trùng hợp, không phải tơ polyamide.",
      questions: ["TC-5"],
      ref: ["rubber", 1],
      source: "nbr",
    },
    {
      id: "CELL",
      name: "Cellulose · sợi bông",
      groups: ["Thiên nhiên", "Tơ"],
      physical:
        "Cellulose tạo sợi bông có khả năng hút ẩm. Không tan trong nước thông thường.",
      chemical:
        "Thủy phân hoàn toàn các liên kết giữa gốc glucose trong điều kiện acid/enzyme phù hợp.",
      cue: "M₀(C₆H₁₀O₅) = 162; glucose tạo thành có M = 180.",
      trap: "Không tính số mắt xích bằng cách chia M cellulose cho 180.",
      questions: ["TC-S3", "KT-M9"],
      ref: ["properties", 1],
    },
    {
      id: "GLUE",
      name: "Keo 502 · mô hình methyl cyanoacrylate",
      groups: ["Keo dán"],
      physical: "Tạo màng polymer để gắn bề mặt theo bài tập đã cho.",
      chemical:
        "Hơi ẩm hỗ trợ khơi mào trùng hợp C=C. CN và COOCH₃ còn gắn ở C của mạch.",
      cue: "M₀(C₅H₅NO₂) = 111 theo monomer trong tài liệu.",
      trap: "Có hơi ẩm không có nghĩa đang trùng ngưng tách nước.",
      questions: ["SGK-6"],
      ref: ["rubber", 3],
    },
    {
      id: "VISCO",
      name: "Tơ visco",
      groups: ["Tơ"],
      physical: "Thấm hút ẩm, thoáng; có ứng dụng vải mặc mùa hè.",
      chemical:
        "Là cellulose tái sinh, vẫn liên hệ với phản ứng thủy phân của cellulose.",
      cue: "Tơ bán tổng hợp, nguồn cellulose.",
      trap: "Được sản xuất trong nhà máy chưa đủ để xếp vào tơ tổng hợp.",
      questions: ["TC-3", "TC-4", "TC-9"],
      ref: ["fibers", 1],
    },
    {
      id: "ACETATE",
      name: "Tơ cellulose acetate",
      groups: ["Tơ"],
      physical: "Mềm, thoáng và dùng dệt vải.",
      chemical:
        "Cellulose đã được biến đổi một phần hoặc nhiều nhóm OH thành nhóm acetate; các nhóm ester có thể bị thủy phân.",
      cue: "Tơ bán tổng hợp; phân biệt với cellulose tái sinh của visco.",
      trap: "Không dùng một M₀ duy nhất nếu đề chưa cho mức độ acetyl hóa.",
      questions: ["TC-3", "TC-9", "KT-D3"],
      ref: ["fibers", 1],
    },
    {
      id: "PROTEIN",
      name: "Len và tơ tằm",
      groups: ["Thiên nhiên", "Tơ"],
      physical: "Len giữ ấm; tơ tằm mềm và hút ẩm. Cả hai là tơ thiên nhiên.",
      chemical:
        "Thành phần protein có liên kết peptide/amide, nhạy với điều kiện acid, kiềm và nhiệt phù hợp.",
      cue: "Giải thích yêu cầu giặt nhẹ, tránh kiềm mạnh hoặc nhiệt quá cao bằng cấu tạo protein.",
      trap: "Không cho rằng mọi tơ thiên nhiên đều là cellulose.",
      questions: ["TC-2", "TC-DS1"],
      ref: ["fibers", 0],
    },
    {
      id: "NATURAL",
      name: "Cao su thiên nhiên",
      groups: ["Thiên nhiên", "Cao su"],
      physical:
        "Đàn hồi, cách điện, không tan trong nước; cao su chưa lưu hóa có thể tan trong một số dung môi hữu cơ.",
      chemical:
        "Chủ yếu cis-polyisoprene, còn nối đôi; có phản ứng cộng và lưu hóa.",
      cue: "Cao su từ mủ cây; mắt xích isoprene; M₀ = 68.",
      trap: "Phải phân biệt cao su ban đầu với cao su đã tạo mạng sau lưu hóa khi xét hòa tan.",
      questions: ["TC-6", "TC-7", "KT-M6"],
      ref: ["rubber", 0],
    },
    {
      id: "COMPOSITE",
      name: "Composite nền polymer",
      groups: ["Composite"],
      physical:
        "Phối hợp tính chất nền và cốt; hướng cốt cũng ảnh hưởng độ bền.",
      chemical:
        "Nền như epoxy liên kết, truyền lực; cốt như carbon/thủy tinh gia cường.",
      cue: "m cốt = m vật liệu × % cốt/100; phần nền là phần còn lại nếu chỉ có hai thành phần.",
      trap: "Không phải cả nền và cốt đều phải là polymer.",
      questions: ["CD-8", "KT-M7", "TX-N10"],
      ref: ["plastics", 2],
    },
    {
      id: "EPOXY",
      name: "Keo epoxy hai thành phần",
      groups: ["Keo dán"],
      physical:
        "Sau đóng rắn có khả năng kết dính và chịu lực; tính chất cụ thể tùy hệ keo.",
      chemical: "Nhựa có nhóm epoxy phản ứng với chất đóng rắn amine tạo mạng.",
      cue: "Dấu hiệu hai thành phần: nhựa epoxy + amine.",
      trap: "Không đồng nhất epoxy với nhựa vá săm là dung dịch cao su.",
      questions: ["KT-M12", "TC-DS2"],
      ref: ["rubber", 2],
    },
    {
      id: "UF",
      name: "Keo urea–formaldehyde",
      groups: ["Keo dán"],
      physical: "Dùng kết dính sản phẩm gỗ và ván ép.",
      chemical:
        "Urea + HCHO trùng ngưng; khi dùng có thể bổ sung chất đóng rắn để tạo mạng.",
      cue: "Phân biệt nguyên liệu urea–HCHO với phenol–HCHO của PPF.",
      trap: "Cùng dùng HCHO không có nghĩa là cùng một loại polymer.",
      questions: ["TC-DS2"],
      ref: ["rubber", 2],
    },
    {
      id: "PATCH",
      name: "Nhựa vá săm",
      groups: ["Keo dán"],
      physical: "Dung dịch dạng keo của cao su trong dung môi hữu cơ.",
      chemical:
        "Hòa tan cao su để tạo hệ keo; không đồng nghĩa đã trùng hợp hoặc khâu mạch ngay khi hòa tan.",
      cue: "Cao su + dung môi hữu cơ; dùng trong bài nhận biết keo.",
      trap: "Không coi “hòa tan” là một trong ba phản ứng cắt/giữ/tăng mạch.",
      questions: ["TC-DS2"],
      ref: ["rubber", 2],
    },
  ],
  methods: [
    {
      id: "monomer",
      title: "Nhận diện monomer và phương pháp điều chế",
      signal: "Đề cho công thức mắt xích hoặc hỏi trùng hợp/trùng ngưng.",
      need: "Phải nhận ra mạch chính, nhóm thế, nhóm chức và monomer cụ thể.",
      formula:
        "Vinyl: CH₂=CH–R → [–CH₂–CH(R)–]ₙ. Trùng ngưng cần các nhóm chức phù hợp.",
      steps: [
        "Với vinyl, khôi phục C=C từ hai C của mạch và giữ nhóm thế.",
        "Với polyamide/polyester, tách tại liên kết amide/ester để tìm các monomer phù hợp.",
        "Xét có tách phân tử nhỏ không. Riêng capron cần phân biệt amino acid với caprolactam.",
      ],
      example: {
        prompt:
          "Capron được tạo từ H₂N–(CH₂)₅–COOH hay ε-caprolactam. Hai con đường khác nhau thế nào?",
        steps: [
          "Amino acid có NH₂ và COOH nên nối mạch kèm tách nước: trùng ngưng.",
          "Caprolactam mở vòng để nối mạch: trùng hợp.",
          "Cùng mắt xích capron không bắt buộc cùng phương pháp.",
        ],
      },
      trap: "Không kết luận mọi polyamide chỉ tạo được bằng trùng ngưng.",
      questions: ["DC-4", "KT-M3", "KT-D1"],
      visual: "N6",
    },
    {
      id: "classification",
      title: "Đếm đúng nhóm polymer hoặc loại tơ",
      signal:
        "“Có bao nhiêu chất...” theo nguồn gốc, ứng dụng hoặc cách điều chế.",
      need: "Đọc tiêu chí trước; tên đồng nghĩa và từ “có thể” rất quan trọng.",
      formula:
        "Thiên nhiên: bông, len, tằm. Bán tổng hợp: visco, cellulose acetate. Tổng hợp: capron, nylon-6,6, PAN, PET, enang.",
      steps: [
        "Ghi một nhãn cho từng chất trong đúng tiêu chí đề hỏi.",
        "Gộp tên đồng nghĩa: capron = nylon-6; nitron = olon = PAN.",
        "Nếu hỏi “có thể trùng hợp”, phải xét con đường mở vòng capron rồi mới đếm.",
      ],
      example: {
        prompt:
          "Trong visco, cellulose acetate, capron và olon, có mấy tơ tổng hợp?",
        steps: [
          "Visco và cellulose acetate là bán tổng hợp.",
          "Capron và olon là tổng hợp.",
          "Điền 2; không đếm theo việc vật liệu được làm tại nhà máy.",
        ],
      },
      trap: "Phân loại nguồn gốc khác với phân loại polyamide/polyester.",
      questions: ["TC-S1", "TC-S2", "TX-N12"],
      visual: "fibers",
    },
    {
      id: "degree",
      title: "Tính M mắt xích và hệ số polymer hóa",
      signal: "Đề cho phân tử khối trung bình M, hỏi n hoặc ngược lại.",
      need: "Một mắt xích phải tính đủ C trong CO, COOH, CN và phần nước đã tách.",
      formula: "n ≈ M/M₀; M ≈ nM₀, bỏ qua nhóm cuối.",
      steps: [
        "Viết đúng một mắt xích, đếm toàn bộ nguyên tử.",
        "Tính M₀. Với nylon-6,6: 116 + 146 − 2×18 = 226.",
        "Chia M cho M₀ và chỉ làm tròn ở kết quả cuối.",
      ],
      example: {
        prompt: "PVC có M = 35 000 amu. Tính n.",
        steps: [
          "M₀(C₂H₃Cl) = 24 + 3 + 35,5 = 62,5.",
          "n = 35 000/62,5 = 560.",
          "Thử lại 560×62,5 = 35 000.",
        ],
      },
      trap: "Cellulose dùng 162; glucose sau thủy phân dùng 180.",
      questions: ["CD-S2", "KT-S6", "TC-S3"],
      visual: "degree",
    },
    {
      id: "yield",
      title: "Khối lượng và hiệu suất trùng hợp",
      signal: "Tính polymer thực tế hoặc lượng monomer ban đầu.",
      need: "Trùng hợp không tách sản phẩm nhỏ; trùng ngưng phải xét phần bị tách.",
      formula:
        "Đi xuôi: m thực tế = m lý thuyết × H. Đi ngược: m lý thuyết = m cần/H.",
      steps: [
        "Xác định đang đi từ nguyên liệu tới sản phẩm hay đi ngược.",
        "Đổi H% thành H/100 trước khi nhân/chia.",
        "Kiểm tra: H < 100% thì lượng thực tế nhỏ hơn lý thuyết.",
      ],
      example: {
        prompt: "Cần 60 kg PVC, hiệu suất 75%. Cần mấy kg vinyl chloride?",
        steps: [
          "Đặt m là khối lượng nguyên liệu.",
          "0,75m = 60 nên m = 60/0,75 = 80 kg.",
          "Thử xuôi: 80×0,75 = 60 kg.",
        ],
      },
      trap: "Không dùng m polymer = m monomer cho trùng ngưng nếu chưa trừ phân tử nhỏ.",
      questions: ["KT-S3", "KT-S4", "TX-N6"],
      visual: "PE",
    },
    {
      id: "multistep",
      title: "Chuyển hóa nhiều bước",
      signal: "Ethanol → butadiene → buna; cho hiệu suất từng bước.",
      need: "Tỉ lệ mol và hệ số phản ứng trước khi xét hiệu suất.",
      formula: "2C₂H₅OH → C₄H₆ + 2H₂O + H₂; H toàn bộ = H₁H₂...",
      steps: [
        "Hai mol ethanol tương ứng một mol butadiene, rồi một mol đơn vị mắt xích buna.",
        "Tỉ lệ khối lượng lý thuyết là 92 g ethanol : 54 g buna.",
        "Nhân tích hiệu suất khi đi xuôi, chia khi đi ngược.",
      ],
      example: {
        prompt: "Cần 54 g buna từ ethanol, H₁ = 50%, H₂ = 80%. Tính ethanol.",
        steps: [
          "H = 0,50×0,80 = 0,40.",
          "m ethanol = 54×92/(54×0,40) = 230 g.",
          "Không lấy 54/0,40 vì còn thiếu tỉ lệ 92/54.",
        ],
      },
      trap: "Nếu đã cho hiệu suất toàn quá trình thì không tự nhân các hiệu suất thêm lần nữa.",
      questions: ["DC-S3", "TX-N7"],
      visual: "ethanol",
    },
    {
      id: "gas",
      title: "Bài khí tạo PVC",
      signal: "CH₄ → C₂H₂ → vinyl chloride → PVC, thể tích m³ và % CH₄.",
      need: "Điều kiện khí; độ tinh khiết; tỉ lệ 2 CH₄ : 1 mắt xích PVC.",
      formula: "n khí = V/Vₘ. Ở 25 °C, 1 bar trong bài này: Vₘ = 24,79 L/mol.",
      steps: [
        "Lấy thể tích hỗn hợp nhân phần thể tích CH₄, rồi đổi m³ sang L.",
        "Chia 24,79 để có mol CH₄; chia 2 để có mol mắt xích lý thuyết.",
        "Nhân M₀ PVC = 62,5 và hiệu suất, sau đó đổi g sang kg.",
      ],
      example: {
        prompt: "495,8 m³ khí có 80% CH₄, H toàn bộ 50%. Thu mấy kg PVC?",
        steps: [
          "V CH₄ = 396,64 m³ = 396 640 L; n CH₄ = 16 000 mol.",
          "n mắt xích lý thuyết = 8 000 mol.",
          "m PVC = 8 000×62,5×0,50 = 250 000 g = 250 kg.",
        ],
      },
      trap: "Phần trăm CH₄ khác hiệu suất. Không dùng 22,4 L/mol cho dữ kiện 25 °C, 1 bar.",
      questions: ["CD-S3", "TX-N8"],
      visual: "methane",
    },
    {
      id: "composite",
      title: "Thành phần của composite",
      signal: "Cho tổng khối lượng và % nền hoặc cốt.",
      need: "Nền liên kết, cốt gia cường; phân biệt phần trăm khối lượng với số mol.",
      formula:
        "m thành phần = m toàn bộ × w%; nếu w% viết dạng phần trăm thì chia thêm 100.",
      steps: [
        "Xác định đề hỏi nền hay cốt.",
        "Đổi phần trăm thành số thập phân rồi nhân khối lượng tổng.",
        "Nếu có đúng hai thành phần, phần còn lại lấy bằng tổng trừ phần đã biết.",
      ],
      example: {
        prompt:
          "Tấm composite 3,2 kg có 37,5% cốt thủy tinh. Tính cốt theo gam.",
        steps: [
          "m cốt = 3,2×0,375 = 1,2 kg.",
          "1,2 kg = 1 200 g.",
          "Phần nền còn lại 2 kg. Đề hỏi cốt nên điền 1 200.",
        ],
      },
      trap: "Không đổi vai trò nền/cốt chỉ vì một phần có tỉ lệ lớn hơn.",
      questions: ["KT-M7", "KT-S7", "TX-N10"],
      visual: "composite",
    },
    {
      id: "hydrolysis",
      title: "Khối lượng khi thủy phân cellulose",
      signal: "Cho cellulose hoặc tinh bột, hỏi glucose thu được.",
      need: "Một gốc C₆H₁₀O₅ nhận một H₂O để tạo C₆H₁₂O₆.",
      formula:
        "162 g gốc + 18 g nước → 180 g glucose; m glucose = m polymer × 180/162 × H.",
      steps: [
        "Đổi khối lượng polymer thành mol gốc bằng M₀ = 162.",
        "Một mol gốc tạo một mol glucose, dùng M glucose = 180.",
        "Nếu có hiệu suất thì nhân thêm; xét khối lượng sản phẩm có phần nước tham gia.",
      ],
      example: {
        prompt:
          "Thủy phân hoàn toàn 16,2 g cellulose, H = 100%. Thu mấy g glucose?",
        steps: [
          "n gốc = 16,2/162 = 0,10 mol.",
          "n glucose = 0,10 mol.",
          "m glucose = 0,10×180 = 18 g; nhận thêm 1,8 g nước.",
        ],
      },
      trap: "18 g lớn hơn 16,2 g không vi phạm bảo toàn khối lượng vì còn chất tham gia là nước.",
      questions: ["KT-M9", "TC-S3"],
      visual: "hydrolysis",
    },
    {
      id: "addition",
      title: "Tính lượng Br₂ cộng vào cao su",
      signal:
        "Đề cho buna/isoprene theo mô hình cộng 1,4 và hỏi số mol nối đôi.",
      need: "Đếm nối đôi còn lại trên mắt xích; dùng mol mắt xích, không nhầm mol phân tử polymer.",
      formula:
        "Buna: n(C=C) = m/54. Isoprene: n(C=C) = m/68. Mỗi C=C cộng 1 Br₂.",
      steps: [
        "Viết mắt xích để thấy mỗi đoạn còn một C=C trong mô hình của đề.",
        "Chia khối lượng cho M₀ để có mol mắt xích và mol nối đôi.",
        "Dùng tỉ lệ C=C : Br₂ = 1 : 1. Với ví dụ này dùng Br = 80, M Br₂ = 160.",
      ],
      example: {
        prompt:
          "5,4 g buna cộng Br₂ hoàn toàn ở các C=C, bỏ qua nhóm cuối. Cần mấy g Br₂?",
        steps: [
          "n mắt xích = 5,4/54 = 0,10 mol.",
          "n Br₂ = 0,10 mol.",
          "m Br₂ = 0,10×160 = 16 g. Mạch carbon vẫn liên tục sau phản ứng.",
        ],
      },
      trap: "Không lấy hai Br₂ cho một mắt xích chỉ vì monomer butadiene ban đầu có hai C=C.",
      questions: ["KT-M5", "KT-M11"],
      visual: "retained",
    },
    {
      id: "side-ester",
      title: "Thủy phân PMMA nhưng giữ mạch chính",
      signal: "PMMA phản ứng hoàn toàn với NaOH ở nhóm ester.",
      need: "Một ester bên mạch tiêu thụ một NaOH; n không đổi khi mạch chính không đứt.",
      formula:
        "M₀ ban đầu = 100; M₀ dạng muối sodium = 108; tạo CH₃OH có M = 32.",
      steps: [
        "Một mol mắt xích có một –COOCH₃ nên dùng một mol NaOH.",
        "Đổi COOCH₃ thành COONa, tách CH₃OH; không cắt liên kết C–C của mạch.",
        "Tính số mol mắt xích trước rồi nhân tỉ lệ, không dùng M polymer thay M mắt xích.",
      ],
      example: {
        prompt:
          "10 g PMMA xà phòng hóa hoàn toàn, bỏ qua nhóm cuối. Tính NaOH và methanol.",
        steps: [
          "n mắt xích = 10/100 = 0,10 mol.",
          "m NaOH = 0,10×40 = 4 g; m CH₃OH = 0,10×32 = 3,2 g.",
          "Polymer dạng muối có khối lượng 0,10×108 = 10,8 g. Kiểm tra: 10 + 4 = 10,8 + 3,2.",
        ],
      },
      trap: "Có thủy phân nhưng vẫn giữ chiều dài mạch. So sánh với PET có ester ngay trên mạch chính.",
      questions: ["KT-M4", "KT-M8"],
      visual: "side-ester",
    },
  ],
  pitfalls: [
    "PMMA có ester ở nhóm thế; PET có ester trong mạch chính. Vị trí quyết định có cắt mạch khi thủy phân hay không.",
    "PAN chứa N trong CN nhưng không phải polyamide. Nylon-6, nylon-6,6, enang mới có –CO–NH– trên mạch.",
    "Capron tạo bằng trùng hợp mở vòng hoặc trùng ngưng tùy monomer đề cho.",
    "Buna-S dùng styrene; sulfur dùng lưu hóa. Buna-N dùng acrylonitrile.",
    "Nhiệt dẻo/nhiệt rắn và dẻo/đàn hồi là các tiêu chí khác nhau.",
    "Visco, cellulose acetate là bán tổng hợp; bông, len, tằm là thiên nhiên.",
    "n là số mắt xích trong mạch; m/M₀ là số mol mắt xích. Hai đại lượng không thay thế nhau.",
    "M₀ cellulose = 162, glucose = 180; M₀ nylon-6 = 113, nylon-6,6 = 226, PET = 192.",
    "Tính phản ứng cần dùng đúng liên kết và điều kiện đề cho. Không suy từ tên vật liệu ra mọi điều kiện thực tế.",
    "Mẫu đồng trùng hợp cần biết tỉ lệ thành phần trước khi tính M của một đơn vị cấu trúc quy ước.",
  ],
  sources: [
    {
      id: "sgk12",
      title: "SGK Kết nối tri thức · Bài 12 (bản đọc trực tuyến)",
      url: "https://sachgiaokhoa.online/lop-12-15/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-4-polymer-3698/bai-12-dai-cuong-ve-polymer-13536.html",
    },
    {
      id: "sgk13",
      title: "SGK Kết nối tri thức · Bài 13 (bản đọc trực tuyến)",
      url: "https://sachgiaokhoa.online/lop-12-15/ket-noi-tri-thuc-voi-cuoc-song-3/chuong-4-polymer-3698/bai-13-vat-lieu-polymer-13537.html",
    },
    {
      id: "ptfe",
      title: "Chemours · Tính chất PTFE",
      url: "https://www.chemours.com/en/-/media/files/teflon/teflon-ptfe-resins-product-info.pdf?rev=b94a4e250efa48adbac1be35ecd574c3",
    },
    {
      id: "nbr",
      title: "Zeon · Cao su nitrile NBR",
      url: "https://www.zeon-solutions.com/en/products/nbr/",
    },
    {
      id: "chloroprene",
      title: "Denka · Cao su chloroprene",
      url: "https://www.denka.co.jp/eng/product/detail_00002/",
    },
  ],
};
