(function () {
  "use strict";
  const E = window.POLYMER_ESSENTIALS,
    D = window.POLYMER_DATA,
    V = window.POLYMER_VISUALS;
  const esc = V.escape;
  const materials = new Map(E.materials.map((p) => [p.id, p]));
  function button(label, href, primary = false) {
    return (
      '<a class="button small' +
      (primary ? " primary" : "") +
      '" href="' +
      esc(href) +
      '">' +
      esc(label) +
      "</a>"
    );
  }
  function practiceLink(ids, label = "Luyện câu áp dụng") {
    return button(label, "#practice?ids=" + ids.join(","));
  }
  function fold(text) {
    return String(text)
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]/g, "");
  }
  function selectMaterials(params) {
    const material = params.get("material") || "",
      group = params.get("group") || "",
      search = fold(params.get("search") || "");
    const exact = E.materials.find((p) => fold(p.id) === search);
    return E.materials.filter(
      (p) =>
        (!material || p.id === material) &&
        (!group || p.groups.includes(group)) &&
        (!search ||
          (exact
            ? p.id === exact.id
            : fold(
                [p.id, p.name, ...p.groups, p.physical, p.chemical, p.cue].join(
                  " ",
                ),
              ).includes(search))),
    );
  }
  function sourceLink(id) {
    const source = E.sources.find((s) => s.id === id);
    return source
      ? '<a class="knowledge-source" target="_blank" rel="noopener" href="' +
          esc(source.url) +
          '">Nguồn tính chất · ' +
          esc(source.title) +
          "</a>"
      : "";
  }
  function materialSummary(id) {
    const p = materials.get(id);
    if (!p) return "";
    return (
      '<div class="atlas-properties"><h4>Tính chất cần nhớ</h4><p>' +
      esc(p.physical) +
      "</p><h4>Phản ứng và cấu tạo</h4><p>" +
      esc(p.chemical) +
      "</p>" +
      button(
        "Dùng kiến thức này làm bài",
        "#essentials?section=materials&material=" + id,
      ) +
      "</div>"
    );
  }
  function materialCard(p, selected) {
    return (
      '<article class="card material-card" data-material="' +
      p.id +
      '"><span class="pill green">' +
      esc(p.groups.join(" · ")) +
      '</span><h3 tabindex="-1">' +
      esc(p.name) +
      "</h3><dl><dt>Tính chất quan trọng</dt><dd>" +
      esc(p.physical) +
      "</dd><dt>Cấu tạo và phản ứng</dt><dd>" +
      esc(p.chemical) +
      "</dd><dt>Gặp trong đề, dùng thế nào?</dt><dd>" +
      esc(p.cue) +
      '</dd></dl><div class="knowledge-trap"><strong>Dễ nhầm</strong><p>' +
      esc(p.trap) +
      "</p></div><details" +
      (selected ? " open" : "") +
      '><summary>Bài tập và giải thích liên quan</summary><div class="actions">' +
      practiceLink(p.questions) +
      button("Học kèm video", "#learn/" + p.ref[0] + "?part=" + p.ref[1]) +
      "</div></details>" +
      sourceLink(p.source) +
      "</article>"
    );
  }
  function banner() {
    return (
      '<section class="knowledge-banner"><div><span class="eyebrow">Học để giải được bài</span><h2>Tính chất & kiến thức cần nhớ</h2><p>Vật liệu nào dễ thủy phân? Phản ứng nào giữ mạch? Chọn công thức nào khi đề cho hiệu suất? Xem bảng trọng tâm và 10 cách giải có ví dụ.</p></div>' +
      button("Mở kiến thức làm bài", "#essentials", true) +
      "</section>"
    );
  }
  function linkFor(q) {
    const visual = Array.isArray(q.visual) ? q.visual[0] : q.visual;
    const material = materials.has(visual) ? visual : "";
    const section = material
      ? "materials"
      : q.topic === "calculations"
        ? "methods"
        : "reactions";
    return button(
      "Tính chất và cách giải cần dùng",
      "#essentials?section=" +
        section +
        (material ? "&material=" + material : ""),
    );
  }
  function methodCard(m) {
    return (
      '<article class="card method-card" id="knowledge-method-' +
      m.id +
      '"><h3 tabindex="-1">' +
      esc(m.title) +
      "</h3><dl><dt>Nhận dạng đề</dt><dd>" +
      esc(m.signal) +
      "</dd><dt>Kiến thức phải có</dt><dd>" +
      esc(m.need) +
      '</dd></dl><p class="knowledge-formula">' +
      esc(m.formula) +
      '</p><ol class="method-steps">' +
      m.steps.map((s) => "<li>" + esc(s) + "</li>").join("") +
      '</ol><details class="worked-example" open><summary>Ví dụ giải mẫu</summary><p>' +
      esc(m.example.prompt) +
      "</p>" +
      V.render(m.visual) +
      "<ol>" +
      m.example.steps.map((s) => "<li>" + esc(s) + "</li>").join("") +
      '</ol></details><div class="knowledge-trap"><strong>Kiểm tra trước khi điền đáp số</strong><p>' +
      esc(m.trap) +
      '</p></div><div class="actions">' +
      practiceLink(m.questions) +
      "</div></article>"
    );
  }
  function render(params) {
    const selected = selectMaterials(params);
    const groups = [
      "Chất dẻo",
      "Tơ",
      "Cao su",
      "Keo dán",
      "Composite",
      "Thiên nhiên",
    ];
    const sectionButtons = [
      ["properties", "Tính chất chung"],
      ["reactions", "Cấu tạo và phản ứng"],
      ["materials", "Từng vật liệu"],
      ["methods", "10 cách giải bài"],
      ["pitfalls", "Ôn trước kiểm tra"],
    ];
    return (
      '<div class="knowledge-page"><div class="eyebrow">Trọng tâm chương Polymer · Hóa 12 Kết nối tri thức</div>' +
      '<div class="page-heading"><div><h1>Tính chất & kiến thức làm bài</h1><p>Đọc tính chất, nhìn liên kết quyết định phản ứng, rồi áp dụng vào một dạng câu cụ thể.</p></div></div>' +
      '<nav class="knowledge-nav" aria-label="Các phần kiến thức trọng tâm">' +
      sectionButtons
        .map(
          ([id, title]) =>
            '<button data-action="knowledge-section" data-id="' +
            id +
            '">' +
            esc(title) +
            "</button>",
        )
        .join("") +
      '</nav><div class="knowledge-start"><strong>Bắt đầu từ đâu?</strong><p>Câu lý thuyết: đọc tính chất chung và tra vật liệu. Câu phản ứng: tìm nhóm liên kết. Câu điền số: chọn một cách giải trong 10 dạng ở dưới.</p></div>' +
      '<section class="knowledge-section" id="knowledge-properties"><h2 tabindex="-1">Tính chất chung phải nhớ</h2><p class="muted">Mỗi nhận xét đi kèm cách dùng để chọn hoặc loại đáp án.</p><div class="table-scroll"><table class="knowledge-table"><caption>Tính chất vật lí và dấu hiệu trong đề</caption><thead><tr><th scope="col">Tính chất</th><th scope="col">Cần nhớ</th><th scope="col">Dùng khi làm bài</th></tr></thead><tbody>' +
      E.properties
        .map(
          (p) =>
            '<tr><th scope="row">' +
            esc(p.title) +
            '</th><td data-label="Cần nhớ">' +
            esc(p.remember) +
            '</td><td data-label="Dùng khi làm bài">' +
            esc(p.apply) +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></div>" +
      V.render("thermal") +
      button("Xem bài giảng tính chất", "#learn/properties?part=0") +
      '</section><section class="knowledge-section" id="knowledge-reactions"><h2 tabindex="-1">Nhìn cấu tạo để chọn phản ứng</h2>' +
      '<p>Khoanh liên kết tham gia phản ứng. Sau đó theo dõi mạch chính còn liên tục, bị cắt hay được nối sang mạch khác.</p><div class="reaction-rule-grid">' +
      E.reactions
        .map(
          (r) =>
            '<article class="card reaction-rule" data-reaction="' +
            r.id +
            '"><span class="pill green">' +
            esc(r.kind) +
            "</span><h3>" +
            esc(r.signal) +
            "</h3><p><strong>Điều kiện</strong> · " +
            esc(r.condition) +
            "</p><p><strong>Kết quả</strong> · " +
            esc(r.result) +
            '</p><p class="knowledge-formula">' +
            esc(r.equation) +
            "</p>" +
            (r.extraEquation
              ? '<p class="knowledge-formula">' + esc(r.extraEquation) + "</p>"
              : "") +
            "<p><strong>Áp dụng</strong> · " +
            esc(r.use) +
            "</p></article>",
        )
        .join("") +
      '</div><div class="knowledge-contrast"><h3>Cùng có ester, vì sao PMMA và PET khác nhau?</h3><div class="grid two">' +
      V.render("PMMA") +
      V.render("PET") +
      "</div><p><strong>PMMA:</strong> ester nằm bên mạch C–C; phản ứng ở nhóm thế vẫn có thể giữ mạch. <strong>PET:</strong> ester là đoạn nối của mạch chính; thủy phân đoạn nối này làm cắt mạch.</p></div>" +
      '</section><section class="knowledge-section" id="knowledge-materials"><h2 tabindex="-1">Tính chất của từng polymer và vật liệu</h2>' +
      '<p class="muted">Tra cả tính chất, phản ứng, từ khóa nhận biết và lỗi dễ nhầm. Có thể tìm theo tên hoặc tính chất như “nylon”, “thủy phân”, “bền dầu”.</p>' +
      '<form id="knowledgeFilters" class="filterbar"><input type="hidden" name="section" value="materials"><label>Nhóm vật liệu<select name="group"><option value="">Tất cả</option>' +
      groups
        .map(
          (g) =>
            "<option" +
            (params.get("group") === g ? " selected" : "") +
            ">" +
            esc(g) +
            "</option>",
        )
        .join("") +
      '</select></label><label class="search-label">Tìm tên hoặc tính chất<input name="search" type="search" value="' +
      esc(params.get("search") || "") +
      '" placeholder="Ví dụ: nylon, thủy phân, bền dầu"></label><button class="button small">Tìm</button></form>' +
      '<p class="knowledge-result" role="status">' +
      selected.length +
      " / " +
      E.materials.length +
      " thẻ vật liệu</p>" +
      (params.get("material") || params.get("search") || params.get("group")
        ? button("Xem tất cả vật liệu", "#essentials?section=materials")
        : "") +
      '<div class="material-grid">' +
      selected
        .map((p) => materialCard(p, params.get("material") === p.id))
        .join("") +
      (selected.length
        ? ""
        : '<p class="card">Chưa có vật liệu phù hợp. Thử “nylon”, “PVC” hoặc bỏ bộ lọc để xem toàn bộ.</p>') +
      '</div></section><section class="knowledge-section" id="knowledge-methods"><h2 tabindex="-1">10 cách giải bài từ kiến thức trọng tâm</h2>' +
      '<p>Chọn theo dữ kiện đề cho. Mỗi dạng có kiến thức cần biết, cách làm, ví dụ và câu luyện liên quan.</p><nav class="method-index" aria-label="Chọn dạng bài">' +
      E.methods
        .map(
          (m) =>
            '<button data-action="knowledge-section" data-id="method-' +
            m.id +
            '">' +
            esc(m.title) +
            "</button>",
        )
        .join("") +
      '</nav><details class="mass-reference" open><summary>Bảng M₀ để tính nhanh</summary><p>n ≈ M/M₀ dùng cùng đơn vị cho M và M₀. Khi chia khối lượng m (g) cho khối lượng mol mắt xích (g/mol), kết quả là mol mắt xích. Giá trị số của M₀ (amu) và khối lượng mol mắt xích (g/mol) tương ứng bằng nhau.</p><div class="table-scroll"><table class="knowledge-table mass-table"><caption>Khối lượng một mắt xích</caption><thead><tr><th scope="col">Polymer</th><th scope="col">Công thức</th><th scope="col">M₀ (amu)</th></tr></thead><tbody>' +
      D.polymers
        .filter((p) => p.mass)
        .map(
          (p) =>
            '<tr><th scope="row">' +
            esc(p.name) +
            "</th><td>" +
            esc(p.formula) +
            "</td><td>" +
            String(p.mass).replace(".", ",") +
            "</td></tr>",
        )
        .join("") +
      '</tbody></table></div><p class="muted">Buna-S, buna-N cần tỉ lệ thành phần. Không tự gán M₀ cố định khi đề chưa cho cách quy ước đơn vị cấu trúc.</p></details>' +
      E.methods.map(methodCard).join("") +
      '</section><section class="knowledge-section" id="knowledge-pitfalls"><h2 tabindex="-1">Rà lại trước khi làm đề 45 phút</h2><ul class="knowledge-checklist">' +
      E.pitfalls.map((s) => "<li>" + esc(s) + "</li>").join("") +
      '</ul><div class="actions">' +
      button("Làm đề 14 trắc nghiệm + 6 câu số", "#test", true) +
      button("Luyện từng câu", "#practice") +
      '</div></section><section class="knowledge-references"><h2>Nguồn đối chiếu</h2><p>Tổng hợp theo tài liệu đã gửi, Bài 12–14 Kết nối tri thức; ví dụ và phần diễn giải được biên soạn để luyện bài. Những lưu ý riêng về PTFE, NBR và chloroprene được đối chiếu thêm với nhà sản xuất.</p><ul>' +
      E.sources
        .map(
          (s) =>
            '<li><a target="_blank" rel="noopener" href="' +
            esc(s.url) +
            '">' +
            esc(s.title) +
            "</a></li>",
        )
        .join("") +
      "</ul></section></div>"
    );
  }
  window.POLYMER_KNOWLEDGE = {
    render,
    materialSummary,
    banner,
    linkFor,
    selectMaterials,
    fold,
    practiceLink,
  };
})();
