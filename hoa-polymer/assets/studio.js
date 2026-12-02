(function () {
  "use strict";
  const S = window.POLYMER_STUDIO_DATA, D = window.POLYMER_DATA;
  const V = window.POLYMER_VISUALS, esc = V.escape;
  const stations = { path: "Bắt đầu từ đâu?", builder: "Ghép mắt xích", reactions: "Đoán phản ứng", calculator: "Thử đổi số liệu", examples: "18 ví dụ dẫn dắt" };
  const kinds = { cut: "Cắt mạch", keep: "Giữ nguyên mạch", link: "Tăng mạch" };
  const byId = (items, id) => items.find((x) => x.id === id);
  const number = (s) => /^[+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(String(s).trim()) ? Number(String(s).trim().replace(",", ".")) : NaN;
  const fmt = (n) => new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 4 }).format(n);
  const link = (label, href) => '<a class="button small" href="' + esc(href) + '">' + esc(label) + '</a>';
  function lessonLink(ref) {
    return link("Video & bài giảng · " + D.lessons.find((l) => l.id === ref[0]).parts[ref[1]].title, "#learn/" + ref[0] + "?part=" + ref[1]);
  }
  function related(ref) {
    return '<div class="actions lab-related">' + lessonLink(ref) + link("Luyện thêm cùng chủ đề", "#practice?topic=" + ref[0]) + '</div>';
  }
  function normalize(raw) {
    const out = { diagnostic: {}, examples: {} };
    for (const q of S.diagnostic) {
      const a = raw?.diagnostic?.[q.id];
      if (Number.isInteger(a) && a >= 0 && a < q.choices.length) out.diagnostic[q.id] = a;
    }
    for (const q of S.examples) {
      const a = raw?.examples?.[q.id];
      if (!a || typeof a !== "object") continue;
      out.examples[q.id] = {
        answer: typeof a.answer === "string" ? a.answer.slice(0, 80) : "",
        revealed: Number.isInteger(a.revealed) ? Math.max(0, Math.min(q.steps.length, a.revealed)) : 0,
        checked: a.checked === true,
      };
    }
    return out;
  }
  function checkExample(q, answer) {
    if (String(answer).trim() === "") return false;
    if (q.choices) return /^\d+$/.test(String(answer)) && Number(answer) === q.answer;
    const n = number(answer);
    return Number.isFinite(n) && Math.abs(n - q.answer) < 0.000001;
  }
  function plan(state, attempts, done) {
    const weak = [];
    for (const l of D.lessons) {
      const d = S.diagnostic.find((q) => q.topic === l.id);
      const diagWrong = state.diagnostic[d.id] !== undefined && state.diagnostic[d.id] !== d.answer;
      const wrong = D.questions.filter((q) => q.topic === l.id && attempts[q.id]?.lastCorrect === false).length;
      weak.push({ lesson: l.id, title: l.title, ref: d.ref, station: d.station, wrong, diagWrong,
        untried: state.diagnostic[d.id] === undefined, done: done.includes(l.id) });
    }
    return weak.sort((a, b) => (Number(b.diagWrong) + b.wrong) - (Number(a.diagWrong) + a.wrong));
  }
  function studyPlan(state, attempts, done) {
    const rows = plan(state, attempts, done), weak = rows.filter((r) => r.diagWrong || r.wrong);
    const proposed = weak.length ? weak : rows.filter((r) => !r.done).slice(0, 3);
    return '<section class="lab-plan"><h2>Phần nên học tiếp</h2><p class="muted">' +
      (weak.length ? "Gợi ý từ câu nền tảng vừa trả lời và các câu luyện sai gần nhất. Đây không phải điểm bài kiểm tra." : "Học theo thứ tự từ cấu tạo đến phản ứng, rồi mới tính toán. Trả lời câu nền tảng để nhận gợi ý cụ thể hơn.") +
      '</p><div class="lab-plan-grid">' + (proposed.length ? proposed : rows.slice(0, 3)).map((r) =>
        '<article class="card"><h3>' + esc(r.title) + '</h3><p>' +
        (r.diagWrong ? "Câu nền tảng phần này cần xem lại. " : "") +
        (r.wrong ? r.wrong + " câu luyện đang có kết quả sai gần nhất." : r.diagWrong ? "Thử hoạt động minh họa rồi trả lời lại." : "Xem bài giảng, tự giải một ví dụ, rồi làm câu luyện.") +
        '</p><div class="actions">' + lessonLink(r.ref) + link(stations[r.station], "#studio?station=" + r.station) +
        link("Luyện phần này", "#practice?topic=" + r.lesson) + '</div></article>').join("") + '</div></section>';
  }
  function diagnostic(state, index, expanded = false) {
    const q = S.diagnostic[index], chosen = state.diagnostic[q.id];
    const answered = S.diagnostic.filter((q) => state.diagnostic[q.id] !== undefined).length;
    const right = S.diagnostic.filter((q) => state.diagnostic[q.id] === q.answer).length;
    return '<div class="lab-diagnostic-top"><div><span class="eyebrow">Tự kiểm tra nền tảng · khoảng 3 phút</span><h2 tabindex="-1">Bạn đang vướng ở đâu?</h2></div><span class="pill">' + answered + '/8 đã thử · ' + right + ' đúng</span></div>' +
      '<div class="lab-progress" aria-label="Đã thử ' + answered + ' trong 8 câu"><span style="width:' + answered / 8 * 100 + '%"></span></div>' +
      '<fieldset class="checkpoint"><legend>Câu ' + (index + 1) + '/8 · ' + esc(D.lessons.find((l) => l.id === q.topic).title) + '</legend><p>' + esc(q.prompt) + '</p><div class="checkpoint-choices">' +
      q.choices.map((text, i) => '<button type="button" data-lab-action="diagnose" data-choice="' + i + '" aria-pressed="' + (chosen === i) + '">' + esc(text) + '</button>').join('') + '</div>' +
      (chosen === undefined ? '' : '<p class="lab-feedback ' + (chosen === q.answer ? 'right' : 'wrong') + '" role="status">' + (chosen === q.answer ? 'Đúng.' : 'Sai.') + '</p>' +
        '<button type="button" class="button small" data-lab-action="diag-detail" aria-expanded="' + expanded + '" aria-controls="lab-diagnostic-detail">' + (expanded ? 'Ẩn giải thích chi tiết' : 'Xem giải thích chi tiết') + '</button>' +
        (expanded ? '<div id="lab-diagnostic-detail" class="lab-takeaway"><p>' + esc(q.why) + '</p><div class="actions">' + lessonLink(q.ref) + '</div></div>' : '')) +
      '</fieldset><div class="actions lab-diagnostic-actions"><button type="button" class="button small" data-lab-action="diag-prev"' + (index === 0 ? ' disabled' : '') + '>Câu trước</button><button type="button" class="button primary small" data-lab-action="diag-next"' + (index === 7 ? ' disabled' : '') + '>Câu tiếp theo</button><button type="button" class="button text small" data-lab-action="diag-reset">Thử lại từ đầu</button></div>' +
      (answered === 8 ? '<p class="lab-note">Đã thử đủ 8 câu. Các phần nên ôn nằm bên dưới; bạn có thể quay lại thay đáp án sau khi học.</p>' : '');
  }
  function pathHtml(state, attempts, done) {
    return '<section class="lab-welcome"><span class="eyebrow">Học bằng cách tự thử</span><h2>Hiểu một ý.<br>Thử một việc.<br><span>Tự làm một câu.</span></h2><p>Chưa rõ bắt đầu ở đâu? Làm 8 câu nền tảng bên dưới. Đã biết mình cần gì? Chọn một hoạt động để nhìn cấu tạo, dự đoán và kiểm chứng.</p><div class="actions" style="margin-top:20px"><button type="button" class="button primary" data-lab-action="jump-diagnostic">Thử 8 câu nền tảng</button></div><div class="lab-activity-grid">' +
      [["builder", "C=C biến đổi ra sao?", "Đổi 7 monomer, nối mạch; so sánh 3 cách tính mắt xích trùng ngưng."], ["reactions", "Cắt, giữ hay tăng mạch?", "Thử 8 tình huống và xem liên kết nào quyết định đáp án."], ["calculator", "Nếu đề đổi số thì sao?", "7 dạng tính có công thức, đơn vị và các bước thay số trực tiếp."], ["examples", "Mình có tự giải được không?", "18 ví dụ: gợi ý trước, mở từng bước, tự nhập đáp án rồi kiểm tra."]].map(([key, title, desc]) =>
        '<a class="card lab-activity" href="#studio?station=' + key + '"><span class="pill">' + stations[key] + '</span><h3>' + title + '</h3><p>' + desc + '</p></a>').join("") +
      '</div></section><section class="card lab-diagnostic" data-diagnostic-content>' + diagnostic(state, Math.max(0, S.diagnostic.findIndex((q) => state.diagnostic[q.id] === undefined))) +
      '</section><div data-study-plan>' + studyPlan(state, attempts, done) + '</div><section class="lab-route"><h2>Đi hết chương theo một mạch dễ nhớ</h2><ol>' +
      D.lessons.map((l) => '<li><a href="#learn/' + l.id + '"><strong>' + esc(l.title) + '</strong><span>' + (done.includes(l.id) ? "Đã đánh dấu học" : esc(l.intro.split(".")[0]) + ".") + '</span></a></li>').join("") +
      '</ol><div class="actions">' + link("Ôn bảng tính chất", "#essentials") + link("Làm đề 45 phút · 14 trắc nghiệm + 6 số", "#test") + '</div></section>';
  }
  function options(items, selected, label = (x) => x.name) {
    return items.map((p) => '<option value="' + esc(p.id) + '"' + (p.id === selected ? " selected" : "") + '>' + esc(label(p)) + '</option>').join("");
  }
  function molecule(v, joined) {
    return '<svg class="lab-molecule" viewBox="0 0 220 145" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.5">' +
      '<path d="M80 72H137"/>' + (!joined ? '<path d="M80 65H137"/>' : '<path d="M4 72H28 M192 72H216"/>') +
      (v.top ? '<path d="M164 48V31"/>' : "") + (v.bottom ? '<path d="M164 82V101"/>' : "") +
      '</g><g fill="currentColor" text-anchor="middle" font-size="23"><text x="53" y="78">' + esc(v.left) + '</text><text x="164" y="78">' + esc(v.right) +
      '</text></g><g class="lab-substituent" text-anchor="middle" font-size="19"><text x="164" y="22">' + esc(v.top) + '</text><text x="164" y="125">' + esc(v.bottom) + '</text></g></svg>';
  }
  function builderResult(id, joined, count) {
    const v = byId(S.vinyl, id), p = byId(D.polymers, id);
    const atomic = { C: 12, H: 1, O: 16, N: 14, Cl: 35.5, F: 19 };
    const atoms = [...p.formula.matchAll(/([A-Z][a-z]?)(\d*)/g)];
    return '<div class="lab-equation"><span class="pill">' + esc(p.name) + '</span><p class="chemical">n ' + esc(p.monomer) + ' ⟶ [' + esc(p.repeat) + ']ₙ</p></div>' +
      '<div class="lab-stage"><div class="lab-stage-label" role="status">' + (joined ? "Sau khi nối: liên kết giữa hai C thành đơn, các đơn vị nối tiếp nhau" : "Trước khi nối: các monomer riêng rẽ, còn liên kết đôi") +
      '</div><div class="lab-chain-scroll" tabindex="0" aria-label="Mô hình ' + count + ' đơn vị, có thể cuộn ngang"><div class="lab-chain ' + (joined ? "joined" : "") + '">' +
      Array.from({ length: count }, (_, i) => '<div class="lab-unit"><span>' + (joined ? "Mắt xích " : "Monomer ") + (i + 1) + '</span>' + molecule(v, joined) + '</div>').join("") +
      '</div></div><p class="lab-note">Mô hình công thức cấu tạo phẳng, minh họa một đoạn mạch. Thanh kéo chỉ đổi số đơn vị được vẽ; n của một phân tử thật có thể lớn hơn nhiều.</p></div>' +
      '<div class="lab-takeaway"><h3>Điều cần nhìn ra</h3><p>' + esc(v.clue) + '</p><p>' + (joined ? "Không tách phân tử nhỏ khi trùng hợp các monomer này: số nguyên tử trong một monomer bằng số nguyên tử trong một mắt xích." : "Bấm “Cho monomer nối mạch” để thấy liên kết nào đổi và phần nào được giữ lại.") + '</p></div>' +
      '<div class="lab-mass"><h3>Tự đếm M₀ từ nguyên tử</h3><div class="lab-atom-grid">' + atoms.map((m) => '<div><strong>' + esc(m[1]) + '</strong><span>' + Number(m[2] || 1) + ' × ' + fmt(atomic[m[1]]) + ' = ' + fmt(Number(m[2] || 1) * atomic[m[1]]) + '</span></div>').join("") +
      '</div><p class="lab-total">M₀(' + esc(p.formula) + ') = ' + fmt(p.mass) + ' amu</p><p>Gắn với đời sống: ' + esc(v.use) + '.</p></div>' + related(["basics", 0]);
  }
  function condensationResult(id) {
    const c = byId(S.condensation, id);
    return '<p class="chemical lab-formula">' + esc(c.reactants) + '</p><div class="lab-water">' +
      Array.from({ length: c.water }, () => '<span>H₂O <small>18</small></span>').join("") + '</div><p>Tách tương ứng ' + c.water + ' phân tử nước cho một đơn vị lặp quy ước:</p><p class="lab-total">M₀ = ' + c.masses.map(fmt).join(" + ") + ' − ' + c.water + ' × 18 = ' + c.mass + '</p><p class="chemical lab-formula">[' + esc(c.repeat) + ']ₙ</p><p class="lab-note">Tính theo đơn vị lặp của mạch dài, bỏ qua nhóm đầu mạch. Riêng nylon-6 ở đây xét từ amino acid; con đường mở vòng caprolactam không tách nước.</p>' + related(c.ref);
  }
  function builderHtml() {
    return '<section class="lab-intro"><h2>Đổi nhóm thế, thấy ngay polymer</h2><p>Chọn monomer, quan sát liên kết đôi rồi nối các đơn vị thành mạch. Nhóm màu cam được giữ nguyên trong các phản ứng trùng hợp đang xét.</p></section><section class="card lab-tool"><div class="lab-controls"><label>Polymer muốn tạo<select id="lab-monomer">' +
      options(S.vinyl, "PVC", (v) => byId(D.polymers, v.id).name) + '</select></label><label>Số đơn vị minh họa <output id="lab-count-label" for="lab-count">3</output><input id="lab-count" type="range" min="2" max="5" value="3"></label><button type="button" class="button primary" data-lab-action="join" aria-pressed="false">Cho monomer nối mạch</button></div><div data-builder-result>' +
      builderResult("PVC", false, 3) + '</div></section><section class="card lab-tool"><h2>Trùng ngưng: vì sao phải trừ nước?</h2><p>Khác với các ví dụ ở trên, những monomer này tạo liên kết mới và tách phân tử nhỏ. Chọn một polymer để đối chiếu.</p><label class="lab-select-label">Ví dụ trùng ngưng<select id="lab-condensation">' +
      options(S.condensation, "N66") + '</select></label><div data-condensation-result>' + condensationResult("N66") + '</div></section>';
  }
  function chainDiagram(kind, after) {
    const cut = after && kind === "cut", linked = after && kind === "link";
    return '<svg viewBox="0 0 280 140" class="lab-chain-diagram" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">' +
      (cut ? '<path d="M15 40L40 25 65 40 90 25 112 40 M144 25L169 40 194 25 219 40 250 25 M15 100L40 85 65 100 90 85 112 100 M144 85L169 100 194 85 219 100 250 85"/>' : '<path d="M15 40L40 25 65 40 90 25 115 40 140 25 165 40 190 25 215 40 250 25 M15 100L40 85 65 100 90 85 115 100 140 85 165 100 190 85 215 100 250 85"/>') +
      '</g>' + (linked ? '<g stroke="#c86432" stroke-width="3"><path d="M65 40V100 M190 25V85"/></g><g class="lab-substituent" font-size="17"><text x="73" y="72">Sₓ</text><text x="198" y="62">Sₓ</text></g>' : "") +
      (after && kind === "keep" ? '<g class="lab-substituent" font-size="15"><text x="40" y="132">Mạch vẫn liên tục</text></g>' : "") + '</svg>';
  }
  function reactionContent(id) {
    const r = byId(S.reactions, id);
    return '<h3 tabindex="-1">' + esc(r.name) + '</h3><p class="chemical lab-formula">' + esc(r.structure) + '</p><p>' + esc(r.condition) + '</p><p class="lab-predict">Theo bạn, mạch chính biến đổi thế nào?</p><div class="lab-predictions">' + Object.entries(kinds).map(([key, name]) => '<button type="button" class="button" data-lab-action="predict" data-kind="' + key + '" aria-pressed="false">' + name + '</button>').join("") + '</div><div data-reaction-feedback role="status"></div>';
  }
  function reactionFeedback(id, chosen, view = {}) {
    const r = byId(S.reactions, id), right = chosen === r.kind;
    return '<p class="lab-feedback ' + (right ? 'right' : 'wrong') + '" role="status">' + (right ? 'Đúng.' : 'Sai.') + '</p>' +
      '<div class="actions lab-related"><button type="button" class="button small" data-lab-action="reaction-detail" aria-expanded="' + Boolean(view.detail) + '" aria-controls="lab-reaction-detail">' + (view.detail ? 'Ẩn giải thích chi tiết' : 'Xem giải thích chi tiết') + '</button><button type="button" class="button small" data-lab-action="reaction-model" aria-expanded="' + Boolean(view.model) + '" aria-controls="lab-reaction-model">' + (view.model ? 'Ẩn mô hình minh họa' : 'Xem mô hình minh họa') + '</button></div>' +
      (view.detail ? '<section id="lab-reaction-detail"><div class="lab-takeaway"><h3>Kết luận: ' + kinds[r.kind] + '</h3><p>' + esc(r.why) + '</p></div><div class="trap"><strong>Chỗ dễ nhầm</strong><p>' + esc(r.trap) + '</p></div>' + related(r.ref) + '</section>' : '') +
      (view.model ? '<section id="lab-reaction-model"><div class="lab-before-after"><figure><figcaption>Trước phản ứng</figcaption>' + chainDiagram(r.kind, false) + '</figure><figure><figcaption>Sau phản ứng · ' + kinds[r.kind] + '</figcaption>' + chainDiagram(r.kind, true) + '</figure></div><p class="lab-note">Sơ đồ mạch mang tính quy ước, chỉ thể hiện tính liên tục và cầu nối; không mô phỏng cơ chế hay số nguyên tử.</p><div class="lab-takeaway"><h4>Vị trí quyết định: ' + esc(r.target) + '</h4><p class="chemical lab-formula">' + esc(r.equation) + '</p></div></section>' : '');
  }
  function reactionsHtml() {
    return '<section class="lab-intro"><h2>Đừng đoán theo tên phản ứng</h2><p>Đọc cấu tạo, xác định liên kết chịu tác động rồi mới chọn cắt, giữ hay tăng mạch. Bạn có thể thử lại mỗi tình huống nhiều lần.</p></section><section class="card lab-tool"><label class="lab-select-label">Tình huống muốn thử<select id="lab-reaction">' + options(S.reactions, "pmma") + '</select></label><div data-reaction-content>' + reactionContent("pmma") + '</div></section><div class="lab-takeaway"><h3>Ba câu hỏi để tự suy luận</h3><ol><li>Liên kết phản ứng nằm trên mạch chính hay ở nhánh?</li><li>Đường nối các mắt xích có bị đứt không?</li><li>Có tạo cầu nối giữa những mạch khác nhau không?</li></ol></div>';
  }
  const calcFields = {
    degree: { name: "Số mắt xích n", fields: [["polymer", "Polymer", "PVC", "polymer"], ["M", "Phân tử khối trung bình M (amu)", "35000"]] },
    yield: { name: "Trùng hợp và hiệu suất", fields: [["direction", "Chiều tính", "forward", "direction"], ["mass", "Khối lượng đã cho (kg)", "40"], ["H", "Hiệu suất (%)", "80"]] },
    multistep: { name: "Ethanol đến cao su buna", fields: [["mass", "Khối lượng ethanol (g)", "230"], ["H1", "Hiệu suất tạo butadiene (%)", "50"], ["H2", "Hiệu suất trùng hợp (%)", "60"]] },
    bromine: { name: "Cao su cộng Br₂", fields: [["polymer", "Cao su, mô hình mắt xích 1,4", "BUNA", "rubber"], ["mass", "Khối lượng cao su (g)", "5,4"]] },
    hydrolysis: { name: "Cellulose tạo glucose", fields: [["mass", "Khối lượng cellulose (g)", "16,2"], ["H", "Hiệu suất thủy phân (%)", "100"]] },
    gas: { name: "Khí thiên nhiên đến PVC", fields: [["volume", "Thể tích hỗn hợp khí ở 25 °C, 1 bar (m³)", "495,8"], ["purity", "Phần trăm thể tích CH₄ (%)", "80"], ["H", "Hiệu suất toàn quá trình (%)", "50"]] },
    composite: { name: "Khối lượng nền và cốt", fields: [["mass", "Khối lượng composite (g)", "500"], ["percent", "Phần trăm khối lượng cốt (%)", "40"]] },
  };
  function compute(mode, raw) {
    if (!calcFields[mode]) return { ok: false, error: "Chọn một dạng tính trong danh sách." };
    const values = {};
    for (const [key, , , select] of calcFields[mode].fields) {
      if (select) continue;
      const v = number(raw[key]);
      const percent = ["H", "H1", "H2", "purity", "percent"].includes(key);
      if (!Number.isFinite(v) || v > (percent ? 100 : 1e12) || (key === "percent" ? v < 0 : v <= 0))
        return { ok: false, error: percent ? "Phần trăm phải lớn hơn 0 và không vượt 100. Riêng phần trăm cốt cho phép bằng 0." : "Nhập số dương hợp lệ, tối đa 1 000 000 000 000. Chấp nhận dấu phẩy hoặc dấu chấm thập phân." };
      values[key] = v;
    }
    const { mass: m, H, H1, H2, volume, purity, percent } = values;
    let result, unit, formula, steps, note, bars;
    if (mode === "degree") {
      const p = byId(D.polymers, raw.polymer);
      if (!p?.mass || !["PE", "PP", "PVC", "PS", "PAN", "PMMA", "PTFE", "N6", "N66", "PET", "CELL"].includes(p.id)) return { ok: false, error: "Chọn polymer có một khối lượng mắt xích xác định." };
      if (values.M < p.mass) return { ok: false, error: "M của cả mạch phải ít nhất bằng M₀ của một mắt xích trong mô hình này." };
      result = values.M / p.mass; unit = "mắt xích (trung bình)"; formula = "n = M / M₀";
      steps = [p.name + ": M₀(" + p.formula + ") = " + fmt(p.mass) + " amu.", "Thay số: n = " + fmt(values.M) + "/" + fmt(p.mass) + ".", "n ≈ " + fmt(result) + "; đây là số mắt xích trung bình trên một mạch."];
      note = "Bỏ qua nhóm đầu mạch. Chỉ làm tròn nếu đề yêu cầu. Đừng nhầm n này với số mol mắt xích = m/M₀.";
    } else if (mode === "yield") {
      if (!["forward", "reverse"].includes(raw.direction)) return { ok: false, error: "Chọn chiều tính." };
      const forward = raw.direction === "forward";
      result = forward ? m * H / 100 : m / (H / 100); unit = "kg";
      formula = forward ? "m(sản phẩm) = m(monomer) × H/100" : "m(monomer) = m(sản phẩm) / (H/100)";
      steps = ["Xét trùng hợp ethylene hoặc vinyl chloride: không tách phân tử nhỏ, tỉ lệ khối lượng lý thuyết 1:1.", "Đổi " + fmt(H) + "% = " + fmt(H / 100) + ".", (forward ? "Sản phẩm thực tế = " + fmt(m) + " × " + fmt(H / 100) : "Monomer cần dùng = " + fmt(m) + " / " + fmt(H / 100)) + " = " + fmt(result) + " kg."];
      note = forward ? "Từ nguyên liệu đi tới sản phẩm: nhân hiệu suất. Sản phẩm thực tế không vượt khối lượng nguyên liệu trong mô hình này." : "Từ sản phẩm quay về nguyên liệu: chia hiệu suất. Lượng nguyên liệu cần không nhỏ hơn lượng sản phẩm.";
      bars = [["Monomer ban đầu", forward ? m : result], ["Polymer thực tế", forward ? result : m]];
    } else if (mode === "multistep") {
      const theoretical = m / 46 / 2 * 54, intermediate = theoretical * H1 / 100;
      result = intermediate * H2 / 100; unit = "g buna"; formula = "m(buna) = m(ethanol) / 46 / 2 × 54 × H₁/100 × H₂/100";
      steps = ["n(ethanol) = " + fmt(m) + "/46 = " + fmt(m / 46) + " mol; 2 mol ethanol cho 1 mol butadiene.", "m(butadiene thực tế) = " + fmt(m / 46 / 2) + " × 54 × " + fmt(H1 / 100) + " = " + fmt(intermediate) + " g.", "m(buna) = " + fmt(intermediate) + " × " + fmt(H2 / 100) + " = " + fmt(result) + " g."];
      note = "Hiệu suất gộp = " + fmt(H1 * H2 / 100) + "%. Mỗi hiệu suất được nhân đúng một lần; trùng hợp butadiene không tách phân tử nhỏ.";
      bars = [["Butadiene lý thuyết", theoretical], ["Butadiene thực tế", intermediate], ["Buna thực tế", result]];
    } else if (mode === "bromine") {
      const p = byId(D.polymers, raw.polymer);
      if (!["BUNA", "ISOPRENE"].includes(p?.id)) return { ok: false, error: "Chọn một trong hai cao su trong danh sách." };
      result = m / p.mass * 160; unit = "g Br₂"; formula = "m(Br₂) = m(cao su) / M₀ × 160";
      steps = ["Mỗi mắt xích kiểu 1,4 còn một C=C; một C=C cộng một Br₂.", "Số mol mắt xích = " + fmt(m) + "/" + fmt(p.mass) + " = " + fmt(m / p.mass) + " mol.", "m(Br₂) = " + fmt(m / p.mass) + " × 160 = " + fmt(result) + " g."];
      note = "Mô hình cộng hoàn toàn của cao su chưa lưu hóa; không áp dụng máy móc cho mẫu cao su pha phụ gia hay đã tạo mạng. M(Br₂) = 160, không phải 80.";
    } else if (mode === "hydrolysis") {
      const theoretical = m / 162 * 180;
      result = theoretical * H / 100; unit = "g glucose"; formula = "m(glucose) = m(cellulose) / 162 × 180 × H/100";
      steps = ["(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆. Tỉ lệ mol đơn vị lặp : glucose = 1:1.", "Khối lượng glucose lý thuyết = " + fmt(m) + "/162 × 180 = " + fmt(theoretical) + " g.", "Khối lượng thực tế = " + fmt(theoretical) + " × " + fmt(H / 100) + " = " + fmt(result) + " g."];
      note = "Nước có tham gia tạo glucose. Vì vậy, ở hiệu suất cao, khối lượng glucose có thể lớn hơn lượng cellulose ban đầu.";
      bars = [["Cellulose ban đầu", m], ["Glucose lý thuyết", theoretical], ["Glucose thực tế", result]];
    } else if (mode === "gas") {
      const methane = volume * 1000 * purity / 100 / 24.79, repeat = methane / 2;
      result = repeat * 62.5 * H / 100 / 1000; unit = "kg PVC"; formula = "m(PVC) = V × 1000 / 24,79 × %CH₄/100 / 2 × 62,5 × H/100 / 1000";
      steps = ["V(CH₄) = " + fmt(volume) + " × " + fmt(purity / 100) + " = " + fmt(volume * purity / 100) + " m³; đổi sang L rồi chia 24,79 được " + fmt(methane) + " mol.", "Theo CH₄ → C₂H₂ → C₂H₃Cl → PVC: hai CH₄ cho đủ hai C của một mắt xích. Số mol mắt xích lý thuyết = " + fmt(methane) + "/2 = " + fmt(repeat) + ".", "m(PVC) = " + fmt(repeat) + " × 62,5 × " + fmt(H / 100) + "/1000 = " + fmt(result) + " kg."];
      note = "Vₘ = 24,79 L/mol chỉ dùng với điều kiện 25 °C, 1 bar đã ghi. H là hiệu suất toàn quá trình, dùng một lần. Công cụ giả sử chỉ CH₄ cung cấp C theo sơ đồ.";
    } else {
      const core = m * percent / 100; result = m - core; unit = "g vật liệu nền"; formula = "m(nền) = m(mẫu) × (1 − %cốt/100)";
      steps = ["Khối lượng cốt = " + fmt(m) + " × " + fmt(percent / 100) + " = " + fmt(core) + " g.", "Mẫu chỉ có nền và cốt nên m(nền) = m(mẫu) − m(cốt).", "m(nền) = " + fmt(m) + " − " + fmt(core) + " = " + fmt(result) + " g."];
      note = "Giả sử chỉ có hai thành phần. Nếu đề còn có phụ gia, phải tính thêm phần phụ gia theo dữ kiện.";
      bars = [["Cốt", core], ["Nền", result]];
    }
    if (!Number.isFinite(result)) return { ok: false, error: "Dữ kiện quá nhỏ hoặc quá lớn để tính chính xác. Hãy dùng số liệu trong phạm vi bài tập." };
    return { ok: true, result, unit, formula, steps, note, bars };
  }
  function calcInputs(mode) {
    return '<div class="lab-input-grid">' + calcFields[mode].fields.map(([key, label, value, select]) => {
      let input;
      if (select) {
        const items = select === "direction" ? [{ id: "forward", name: "Cho monomer, tìm sản phẩm" }, { id: "reverse", name: "Cho sản phẩm, tìm monomer" }] :
          D.polymers.filter((p) => (select === "rubber" ? ["BUNA", "ISOPRENE"] : ["PE", "PP", "PVC", "PS", "PAN", "PMMA", "PTFE", "N6", "N66", "PET", "CELL"]).includes(p.id));
        input = '<select data-calc-field="' + key + '">' + options(items, value) + '</select>';
      } else input = '<input type="text" inputmode="decimal" autocomplete="off" data-calc-field="' + key + '" value="' + value + '" aria-describedby="lab-input-help">';
      return '<label>' + label + input + '</label>';
    }).join("") + '</div><p id="lab-input-help" class="lab-note">Nhập số với dấu phẩy hoặc dấu chấm thập phân. Kết quả đổi ngay bên dưới; số hiển thị làm tròn tối đa 4 chữ số thập phân.</p>';
  }
  function calcResult(mode, raw) {
    const c = compute(mode, raw);
    if (!c.ok) return '<p class="lab-feedback wrong" role="status">' + esc(c.error) + '</p>';
    const refs = { degree: ["calculations", 0], yield: ["calculations", 1], multistep: ["calculations", 2], bromine: ["properties", 2], hydrolysis: ["properties", 1], gas: ["calculations", 3], composite: ["plastics", 2] };
    return '<div class="lab-result-number" role="status" aria-live="polite"><span>Kết quả</span><strong>' + fmt(c.result) + '</strong><span>' + esc(c.unit) + '</span></div><p class="lab-formula chemical">' + esc(c.formula) + '</p><ol class="lab-steps">' + c.steps.map((s) => '<li>' + esc(s) + '</li>').join("") + '</ol>' +
      (c.bars ? '<figure class="lab-bars"><figcaption>So sánh khối lượng · cùng đơn vị</figcaption>' + c.bars.map(([name, n]) => '<div><span>' + esc(name) + ' <strong>' + fmt(n) + '</strong></span><div class="lab-bar-track"><i style="width:' + n / Math.max(...c.bars.map((b) => b[1]), 1e-12) * 100 + '%"></i></div></div>').join("") + '</figure>' : "") +
      '<div class="lab-takeaway"><h3>Vì sao tính như vậy?</h3><p>' + esc(c.note) + '</p></div>' + related(refs[mode]);
  }
  function defaults(mode) { return Object.fromEntries(calcFields[mode].fields.map(([key, , v]) => [key, v])); }
  function calculatorHtml() {
    return '<section class="lab-intro"><h2>Đổi dữ kiện, hiểu công thức</h2><p>Thay một số và quan sát cả kết quả lẫn các bước giải. Hãy thử dự đoán trước: tăng nguyên liệu thì sản phẩm tăng hay giảm? Giảm hiệu suất thì phải dùng thêm bao nhiêu monomer?</p></section><section class="card lab-tool"><label class="lab-select-label">Dạng bài muốn khám phá<select id="lab-calculator">' + options(Object.entries(calcFields).map(([id, c]) => ({ id, name: c.name })), "degree") + '</select></label><div data-calc-inputs>' + calcInputs("degree") + '</div><div data-calc-result>' + calcResult("degree", defaults("degree")) + '</div></section>';
  }
  function exampleContent(q, state, view = { steps: 0, model: false }) {
    const a = state.examples[q.id] || { answer: '', revealed: 0, checked: false };
    const right = a.checked && checkExample(q, a.answer);
    return '<div class="lab-example-heading"><span class="eyebrow">' + esc(q.group) + '</span><h3 tabindex="-1">' + esc(q.title) + '</h3></div><p class="lab-example-prompt">' + esc(q.prompt) + '</p>' +
      '<details class="lab-hint"><summary>Gợi ý để tự bắt đầu</summary><p>' + esc(q.hint) + '</p></details><fieldset class="lab-answer"><legend>Tự trả lời trước khi mở lời giải</legend>' +
      (q.choices ? '<div class="checkpoint-choices">' + q.choices.map((text, i) => '<button type="button" data-lab-action="example-choice" data-choice="' + i + '" aria-pressed="' + (a.answer === String(i)) + '">' + esc(text) + '</button>').join('') + '</div>' : '<label>Đáp án (' + esc(q.unit) + ')<input type="text" inputmode="decimal" autocomplete="off" id="lab-example-answer" value="' + esc(a.answer) + '" placeholder="Nhập một số" aria-describedby="lab-example-answer-help"></label><small id="lab-example-answer-help">Chấp nhận dấu phẩy hoặc dấu chấm. Nhập đúng đơn vị đề hỏi.</small>') +
      '<div class="actions">' + (q.choices ? '' : '<button type="button" class="button primary small" data-lab-action="example-check">Kiểm tra đáp án</button>') + '<button type="button" class="button small" data-lab-action="example-reset">Tự giải lại</button></div><div data-example-feedback role="status">' +
      (a.checked ? '<p class="lab-feedback ' + (right ? 'right' : 'wrong') + '">' + (right ? 'Đúng.' : 'Sai.') + '</p>' : '') + '</div></fieldset>' +
      '<div class="actions lab-example-toggles"><button type="button" class="button small" data-lab-action="example-step"' + (view.steps === q.steps.length ? ' disabled' : '') + '>' + (view.steps === q.steps.length ? 'Đã mở đủ các bước' : 'Mở bước ' + (view.steps + 1) + '/' + q.steps.length) + '</button>' +
      '<button type="button" class="button small" data-lab-action="example-all" aria-expanded="' + (view.steps > 0) + '" aria-controls="lab-example-solution">' + (view.steps === q.steps.length ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết') + '</button>' +
      '<button type="button" class="button small" data-lab-action="example-model" aria-expanded="' + view.model + '" aria-controls="lab-example-model">' + (view.model ? 'Ẩn mô hình minh họa' : 'Xem mô hình minh họa') + '</button></div>' +
      (view.steps ? '<section class="lab-solution" id="lab-example-solution"><h4 tabindex="-1">Lời giải mở từng bước</h4><ol class="lab-steps">' + q.steps.slice(0, view.steps).map((text) => '<li>' + esc(text) + '</li>').join('') + '</ol>' + (view.steps === q.steps.length ? '<div class="trap"><strong>Nhớ để tránh nhầm</strong><p>' + esc(q.trap) + '</p></div>' : '') + '</section>' : '') +
      (view.model ? '<section class="lab-example-model" id="lab-example-model">' + V.render(q.visual) + '</section>' : '') +
      (view.steps || view.model ? '<div class="lab-example-related">' + related(q.ref) + '</div>' : '');
  }
  function exampleProgress(state) {
    return S.examples.filter((q) => state.examples[q.id]?.checked && checkExample(q, state.examples[q.id].answer)).length + '/18 ví dụ đã trả lời đúng gần nhất';
  }
  function examplesHtml(state, params) {
    const q = byId(S.examples, params.get("example")) || S.examples[0];
    const groups = [...new Set(S.examples.map((q) => q.group))];
    return '<section class="lab-intro"><h2>Được dẫn dắt, rồi tự làm được</h2><p>Đọc đề, thử suy luận, mở gợi ý khi cần. Mỗi ví dụ có 3 bước và một chỗ dễ nhầm. Đây là bài học bổ sung; cấu trúc đề thường xuyên vẫn giữ nguyên.</p><p class="lab-progress-label" data-example-progress>' + exampleProgress(state) + '</p></section><section class="card lab-tool"><div class="lab-controls"><label>Nhóm kiến thức<select id="lab-example-group"><option value="">Tất cả 18 ví dụ</option>' + groups.map((g) => '<option>' + esc(g) + '</option>').join("") + '</select></label><label>Chọn ví dụ<select id="lab-example">' + options(S.examples, q.id, (q) => q.title) + '</select></label></div><div data-example-content>' + exampleContent(q, state) + '</div><div class="actions"><button type="button" class="button small" data-lab-action="example-next">Ví dụ tiếp theo</button></div></section>';
  }
  function render(params, state = normalize(), attempts = {}, done = []) {
    const station = Object.hasOwn(stations, params.get("station")) ? params.get("station") : "path";
    return '<div data-studio-root data-station="' + station + '"><div class="page-heading"><div><h1>Học tương tác</h1><p>Nhìn rõ cấu tạo, thử ý tưởng và hiểu từng bước làm bài.</p></div></div><nav class="lab-nav" aria-label="Hoạt động học tương tác">' + Object.entries(stations).map(([key, label]) => '<a href="#studio?station=' + key + '"' + (key === station ? ' aria-current="page"' : "") + '>' + label + '</a>').join("") + '</nav>' +
      ({ path: () => pathHtml(state, attempts, done), builder: builderHtml, reactions: reactionsHtml, calculator: calculatorHtml, examples: () => examplesHtml(state, params) })[station]() + '</div>';
  }
  function mount(root, state, save, attempts = {}, done = []) {
    const box = root.querySelector("[data-studio-root]");
    if (!box) return;
    let joined = false, diagIndex = Math.max(0, S.diagnostic.findIndex((q) => state.diagnostic[q.id] === undefined));
    let diagExpanded = false, reactionChoice = null, reactionView = {}, exampleView = { steps: 0, model: false };
    const one = (selector) => box.querySelector(selector);
    const updateBuilder = () => {
      one("#lab-count-label").textContent = one("#lab-count").value;
      one("[data-builder-result]").innerHTML = builderResult(one("#lab-monomer").value, joined, Number(one("#lab-count").value));
    };
    const updateCalc = () => {
      const raw = Object.fromEntries([...box.querySelectorAll("[data-calc-field]")].map((el) => [el.dataset.calcField, el.value]));
      one("[data-calc-result]").innerHTML = calcResult(one("#lab-calculator").value, raw);
    };
    const updateDiagnostic = (choice) => {
      one("[data-diagnostic-content]").innerHTML = diagnostic(state, diagIndex, diagExpanded);
      one("[data-study-plan]").innerHTML = studyPlan(state, attempts, done);
      const focus = choice === undefined ? one("[data-diagnostic-content] h2") : one('[data-lab-action="diagnose"][data-choice="' + choice + '"]');
      focus.focus({ preventScroll: true });
    };
    const currentExample = () => byId(S.examples, one("#lab-example").value);
    const exampleState = () => state.examples[currentExample().id] ||= { answer: "", revealed: 0, checked: false };
    const updateExample = (focus = true, selector = "h3") => {
      const content = one("[data-example-content]");
      content.innerHTML = exampleContent(currentExample(), state, exampleView);
      V.mount(content);
      one("[data-example-progress]").textContent = exampleProgress(state);
      if (focus) {
        let target = content.querySelector(selector);
        if (target?.disabled) target = content.querySelector(".lab-solution h4") || content.querySelector("h3");
        target?.focus({ preventScroll: true });
      }
    };
    box.addEventListener("input", (event) => {
      const el = event.target;
      if (el.id === "lab-count") updateBuilder();
      if (el.matches("input[data-calc-field]")) updateCalc();
      if (el.id === "lab-example-answer") {
        const a = exampleState(); a.answer = el.value; a.checked = false; a.revealed = 0;
        exampleView = { steps: 0, model: false }; save();
        for (const selector of ["#lab-example-solution", "#lab-example-model", ".lab-example-related"]) one(selector)?.remove();
        const step = one('[data-lab-action="example-step"]'); step.disabled = false; step.textContent = "Mở bước 1/3";
        for (const [action, label] of [["example-all", "Xem lời giải chi tiết"], ["example-model", "Xem mô hình minh họa"]]) {
          const button = one('[data-lab-action="' + action + '"]'); button.textContent = label; button.setAttribute("aria-expanded", "false");
        }
        one("[data-example-feedback]").textContent = "";
        one("[data-example-progress]").textContent = exampleProgress(state);
      }
    });
    box.addEventListener("change", (event) => {
      const el = event.target;
      if (el.id === "lab-monomer") updateBuilder();
      if (el.id === "lab-condensation") one("[data-condensation-result]").innerHTML = condensationResult(el.value);
      if (el.id === "lab-reaction") { reactionChoice = null; reactionView = {}; one("[data-reaction-content]").innerHTML = reactionContent(el.value); }
      if (el.id === "lab-calculator") {
        one("[data-calc-inputs]").innerHTML = calcInputs(el.value); updateCalc();
      } else if (el.matches("select[data-calc-field]")) updateCalc();
      if (el.id === "lab-example") { exampleView = { steps: 0, model: false }; updateExample(false); }
      if (el.id === "lab-example-group") {
        exampleView = { steps: 0, model: false };
        one("#lab-example").innerHTML = options(S.examples.filter((q) => !el.value || q.group === el.value), "", (q) => q.title);
        updateExample(false);
      }
    });
    box.addEventListener("click", (event) => {
      const b = event.target.closest("[data-lab-action]");
      if (!b) return;
      const action = b.dataset.labAction;
      if (action === "jump-diagnostic") {
        one("[data-diagnostic-content]").scrollIntoView({ behavior: "instant", block: "start" });
        one("[data-diagnostic-content] h2").focus({ preventScroll: true });
      }
      if (action === "join") {
        joined = !joined; b.setAttribute("aria-pressed", joined);
        b.textContent = joined ? "Xem lại monomer ban đầu" : "Cho monomer nối mạch"; updateBuilder();
      }
      if (action === "diagnose") {
        diagExpanded = false;
        const choice = Number(b.dataset.choice); state.diagnostic[S.diagnostic[diagIndex].id] = choice; save(); updateDiagnostic(choice);
      }
      if (action === "diag-next" || action === "diag-prev") {
        diagExpanded = false;
        diagIndex = Math.max(0, Math.min(7, diagIndex + (action === "diag-next" ? 1 : -1))); updateDiagnostic();
      }
      if (action === "diag-reset") { state.diagnostic = {}; diagIndex = 0; diagExpanded = false; save(); updateDiagnostic(); }
      if (action === "diag-detail") {
        diagExpanded = !diagExpanded; updateDiagnostic();
        one('[data-lab-action="diag-detail"]').focus({ preventScroll: true });
      }
      if (action === "predict") {
        box.querySelectorAll('[data-lab-action="predict"]').forEach((p) => p.setAttribute("aria-pressed", p === b));
        reactionChoice = b.dataset.kind; reactionView = {};
        one("[data-reaction-feedback]").innerHTML = reactionFeedback(one("#lab-reaction").value, reactionChoice, reactionView);
      }
      if (action === "reaction-detail" || action === "reaction-model") {
        const key = action === "reaction-detail" ? "detail" : "model";
        reactionView[key] = !reactionView[key];
        one("[data-reaction-feedback]").innerHTML = reactionFeedback(one("#lab-reaction").value, reactionChoice, reactionView);
        one('[data-lab-action="' + action + '"]').focus({ preventScroll: true });
      }
      if (action.startsWith("example-")) {
        const q = currentExample(), a = exampleState();
        if (action === "example-choice") {
          a.answer = b.dataset.choice; a.checked = true; a.revealed = 0; exampleView = { steps: 0, model: false };
        }
        if (action === "example-reset") { state.examples[q.id] = { answer: "", revealed: 0, checked: false }; exampleView = { steps: 0, model: false }; }
        if (action === "example-step") exampleView.steps = Math.min(q.steps.length, exampleView.steps + 1);
        if (action === "example-all") exampleView.steps = exampleView.steps === q.steps.length ? 0 : q.steps.length;
        if (action === "example-model") exampleView.model = !exampleView.model;
        a.revealed = exampleView.steps;
        if (action === "example-check") {
          if (a.answer.trim() === "" || (!q.choices && !Number.isFinite(number(a.answer)))) {
            one("[data-example-feedback]").innerHTML = '<p class="lab-feedback wrong">' + (q.choices ? "Chọn một đáp án trước khi kiểm tra." : "Nhập một số hợp lệ trước khi kiểm tra.") + '</p>'; return;
          }
          a.checked = true;
          a.revealed = 0; exampleView = { steps: 0, model: false };
        }
        if (action === "example-next") {
          exampleView = { steps: 0, model: false };
          const select = one("#lab-example"); select.selectedIndex = (select.selectedIndex + 1) % select.options.length;
        }
        save();
        const selector = action === "example-choice" ? '[data-lab-action="example-choice"][data-choice="' + b.dataset.choice + '"]' : ["example-step", "example-all", "example-model"].includes(action) ? '[data-lab-action="' + action + '"]' : "h3";
        updateExample(true, selector);
      }
    });
  }
  function banner() {
    return '<section class="card lab-home-banner"><div><span class="eyebrow">Mới · Học bằng cách tự thử</span><h2>Chạm vào cấu tạo.<br>Hiểu ra cách làm.</h2><p>Ghép mắt xích, đoán phản ứng, đổi số liệu và tự giải 18 ví dụ có dẫn dắt.</p></div><div class="actions">' + link("Mở học tương tác", "#studio") + link("Tìm phần mình cần ôn", "#studio?station=path") + '</div></section>';
  }
  function lessonActivity(id) {
    const station = { basics: "builder", synthesis: "builder", properties: "reactions", plastics: "examples", fibers: "examples", rubber: "reactions", calculations: "calculator", environment: "path" }[id];
    const example = { plastics: "composite", fibers: "fiber-sort" }[id];
    return '<div class="lesson-activity"><strong>Thử để hiểu phần này</strong><p>' + (station === "builder" ? "Tự đổi monomer và nhìn mắt xích, so sánh phần được giữ với phần nước tách ra." : station === "reactions" ? "Dự đoán cắt, giữ hay tăng mạch rồi đối chiếu liên kết quyết định." : station === "calculator" ? "Đổi số liệu để nhìn thấy công thức và từng bước giải thay đổi thế nào." : "Tự kiểm tra và mở các bước hướng dẫn khi cần.") + '</p>' + link(stations[station], "#studio?station=" + station + (example ? "&example=" + example : "")) + '</div>';
  }
  window.POLYMER_STUDIO = { render, mount, normalize, compute, checkExample, plan, banner, lessonActivity, calcFields };
})();
