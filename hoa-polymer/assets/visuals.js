(function () {
  "use strict";
  const data = window.POLYMER_DATA;
  const polymers = new Map(data.polymers.map((p) => [p.id, p]));
  const atomic = { C: 12, H: 1, O: 16, N: 14, Cl: 35.5, F: 19 };
  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  const fmt = (n) => {
    const s = Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
    return s.replace(".", ",");
  };

  function panels(title, items, caption, extraSvg = "") {
    return (
      '<figure class="visual"><div class="visual-title">' +
      title +
      "</div>" +
      extraSvg +
      '<div class="diagram-panels">' +
      items
        .map(
          ([head, text]) =>
            '<div class="diagram-panel"><strong>' +
            head +
            "</strong><p>" +
            text +
            "</p></div>",
        )
        .join("") +
      "</div><figcaption>" +
      caption +
      "</figcaption></figure>"
    );
  }

  function flow(title, start, end, condition, caption, extraSvg = "") {
    return (
      '<figure class="visual"><div class="visual-title">' +
      title +
      "</div>" +
      extraSvg +
      '<div class="reaction-flow">' +
      '<div class="molecule chemical">' +
      start +
      '</div><div class="chem-step"><span>' +
      condition +
      '</span><b aria-label="tạo thành">⟶</b></div>' +
      '<div class="molecule product chemical">' +
      end +
      "</div></div><figcaption>" +
      caption +
      "</figcaption></figure>"
    );
  }

  // ---- 2D Structural SVG Engine for all 19 Polymers ----
  function svgWrap(viewBox, label, body) {
    return (
      '<svg class="chem-svg" viewBox="' +
      viewBox +
      '" role="img" aria-label="' +
      escape(label) +
      '">' +
      body +
      "</svg>"
    );
  }

  function atomBadge(x, y, text, tone = "neutral", w = 0) {
    const bw = w || Math.max(36, text.length * 9.5 + 16);
    const bh = 28;
    return (
      '<g class="svg-atom tone-' +
      tone +
      '">' +
      '<rect x="' +
      (x - bw / 2) +
      '" y="' +
      (y - bh / 2) +
      '" width="' +
      bw +
      '" height="' +
      bh +
      '" rx="8"/>' +
      '<text x="' +
      x +
      '" y="' +
      (y + 5) +
      '" text-anchor="middle">' +
      escape(text) +
      "</text></g>"
    );
  }

  function bracketPair(x1, x2, yTop, yBot, subscript) {
    return (
      '<g class="svg-bracket" fill="none" stroke-width="2.2">' +
      '<path d="M' +
      (x1 + 9) +
      " " +
      yTop +
      " H" +
      x1 +
      " V" +
      yBot +
      " H" +
      (x1 + 9) +
      '"/>' +
      '<path d="M' +
      (x2 - 9) +
      " " +
      yTop +
      " H" +
      x2 +
      " V" +
      yBot +
      " H" +
      (x2 - 9) +
      '"/>' +
      "</g>" +
      '<text class="svg-sub" x="' +
      (x2 + 8) +
      '" y="' +
      (yBot + 3) +
      '">' +
      escape(subscript) +
      "</text>"
    );
  }

  function benzeneSvg(cx, cy, r = 20) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
    }
    return (
      '<g class="svg-ring">' +
      '<polygon points="' +
      pts.join(" ") +
      '" fill="none" stroke-width="2"/>' +
      '<circle cx="' +
      cx +
      '" cy="' +
      cy +
      '" r="' +
      (r * 0.54).toFixed(1) +
      '" fill="none" stroke-width="1.6"/>' +
      "</g>"
    );
  }

  const vinylSpecs = {
    PE: { left: "CH₂", right: "CH₂", top: "", bottom: "", tone: "c" },
    PP: { left: "CH₂", right: "CH", top: "", bottom: "CH₃", tone: "c" },
    PVC: { left: "CH₂", right: "CH", top: "", bottom: "Cl", tone: "cl" },
    PS: { left: "CH₂", right: "CH", top: "", bottom: "C₆H₅", tone: "ring" },
    PAN: { left: "CH₂", right: "CH", top: "", bottom: "CN", tone: "n" },
    PMMA: { left: "CH₂", right: "C", top: "CH₃", bottom: "COOCH₃", tone: "o" },
    PTFE: { left: "CF₂", right: "CF₂", top: "", bottom: "", tone: "f" },
    GLUE: { left: "CH₂", right: "C", top: "CN", bottom: "COOCH₃", tone: "n" },
  };

  const dieneSpecs = {
    BUNA: { sub: "H", subText: "", tone: "c", co: "" },
    ISOPRENE: { sub: "CH₃", subText: "CH₃", tone: "c", co: "" },
    CHLORO: { sub: "Cl", subText: "Cl", tone: "cl", co: "" },
    BS: { sub: "H", subText: "", tone: "ring", co: "C₆H₅" },
    BN: { sub: "H", subText: "", tone: "n", co: "CN" },
  };

  function vinylSvg(id, mode) {
    const s = vinylSpecs[id];
    const p = polymers.get(id);
    const poly = mode === "polymer";
    const cy = s.top ? 82 : 66;
    let body = "";
    // Bonds
    body += '<g class="svg-bond">';
    if (poly) {
      body += '<line x1="66" y1="' + cy + '" x2="128" y2="' + cy + '"/>';
      body += '<line x1="292" y1="' + cy + '" x2="354" y2="' + cy + '"/>';
      body += '<line x1="168" y1="' + cy + '" x2="252" y2="' + cy + '"/>';
    } else {
      body += '<line class="pi-bond" x1="166" y1="' + (cy - 5) + '" x2="254" y2="' + (cy - 5) + '"/>';
      body += '<line x1="166" y1="' + (cy + 5) + '" x2="254" y2="' + (cy + 5) + '"/>';
    }
    if (s.top) body += '<line x1="270" y1="' + (cy - 14) + '" x2="270" y2="' + (cy - 40) + '"/>';
    if (s.bottom) body += '<line x1="270" y1="' + (cy + 14) + '" x2="270" y2="' + (cy + 40) + '"/>';
    body += "</g>";

    if (poly) {
      body += bracketPair(98, 322, s.top ? 16 : 36, s.bottom ? 142 : 98, "n");
    }

    body += atomBadge(146, cy, s.left, "c", 54);
    body += atomBadge(270, cy, s.right, "c", 50);
    if (s.top) body += atomBadge(270, cy - 52, s.top, id === "GLUE" ? "n" : "c");
    if (s.bottom) {
      if (s.bottom === "C₆H₅") {
        body += benzeneSvg(270, cy + 58, 19);
        body += '<text class="svg-caption" x="302" y="' + (cy + 62) + '">C₆H₅</text>';
      } else {
        body += atomBadge(270, cy + 52, s.bottom, s.tone, s.bottom.length > 4 ? 76 : 0);
      }
    }
    if (!poly) {
      body += '<text class="svg-tag" x="210" y="' + (cy - 16) + '" text-anchor="middle">nối đôi C=C</text>';
    } else {
      body += '<text class="svg-tag" x="210" y="' + (cy - 16) + '" text-anchor="middle">mở thành nối đơn</text>';
    }
    return svgWrap("0 0 420 162", (p ? p.name : id) + " · " + (poly ? "mắt xích" : "monomer"), body);
  }

  function dieneSvg(id, mode) {
    const s = dieneSpecs[id];
    const p = polymers.get(id);
    const poly = mode === "polymer";
    let body = "";
    const y = 74;
    if (!s.co) {
      const xs = [85, 165, 255, 335];
      body += '<g class="svg-bond">';
      if (poly) {
        body += '<line x1="26" y1="' + y + '" x2="' + xs[0] + '" y2="' + y + '"/>';
        body += '<line x1="' + xs[3] + '" y1="' + y + '" x2="394" y2="' + y + '"/>';
        body += '<line x1="' + xs[0] + '" y1="' + y + '" x2="' + xs[1] + '" y2="' + y + '"/>';
        body += '<line class="pi-bond" x1="' + xs[1] + '" y1="' + (y - 5) + '" x2="' + xs[2] + '" y2="' + (y - 5) + '"/>';
        body += '<line x1="' + xs[1] + '" y1="' + (y + 5) + '" x2="' + xs[2] + '" y2="' + (y + 5) + '"/>';
        body += '<line x1="' + xs[2] + '" y1="' + y + '" x2="' + xs[3] + '" y2="' + y + '"/>';
      } else {
        body += '<line class="pi-bond" x1="' + xs[0] + '" y1="' + (y - 5) + '" x2="' + xs[1] + '" y2="' + (y - 5) + '"/>';
        body += '<line x1="' + xs[0] + '" y1="' + (y + 5) + '" x2="' + xs[1] + '" y2="' + (y + 5) + '"/>';
        body += '<line x1="' + xs[1] + '" y1="' + y + '" x2="' + xs[2] + '" y2="' + y + '"/>';
        body += '<line class="pi-bond" x1="' + xs[2] + '" y1="' + (y - 5) + '" x2="' + xs[3] + '" y2="' + (y - 5) + '"/>';
        body += '<line x1="' + xs[2] + '" y1="' + (y + 5) + '" x2="' + xs[3] + '" y2="' + (y + 5) + '"/>';
      }
      if (s.subText) body += '<line x1="' + xs[1] + '" y1="' + (y + 14) + '" x2="' + xs[1] + '" y2="116"/>';
      body += "</g>";
      if (poly) body += bracketPair(48, 372, 34, 134, "n");
      body += atomBadge(xs[0], y, "CH₂", "c", 48);
      body += atomBadge(xs[1], y, s.subText ? "C" : "CH", "c", 42);
      body += atomBadge(xs[2], y, "CH", "c", 44);
      body += atomBadge(xs[3], y, "CH₂", "c", 48);
      if (s.subText) body += atomBadge(xs[1], 122, s.subText, s.tone, 42);
      body +=
        '<text class="svg-tag" x="210" y="28" text-anchor="middle">' +
        (poly ? "Cộng 1,4: còn 1 nối đôi C2=C3 ở giữa" : "Diene liên hợp: 2 nối đôi ở (1,2) và (3,4)") +
        "</text>";
    } else {
      // BS or BN copolymer
      body += '<g class="svg-bond">';
      if (poly) {
        body += '<line x1="18" y1="' + y + '" x2="232" y2="' + y + '"/>';
        body += '<line x1="232" y1="' + y + '" x2="402" y2="' + y + '"/>';
        body += '<line class="pi-bond" x1="88" y1="' + (y - 5) + '" x2="144" y2="' + (y - 5) + '"/>';
        body += '<line x1="88" y1="' + (y + 5) + '" x2="144" y2="' + (y + 5) + '"/>';
      } else {
        body += '<line class="pi-bond" x1="48" y1="' + (y - 4) + '" x2="178" y2="' + (y - 4) + '"/>';
        body += '<line class="pi-bond" x1="258" y1="' + (y - 4) + '" x2="368" y2="' + (y - 4) + '"/>';
        body += '<line x1="258" y1="' + (y + 4) + '" x2="368" y2="' + (y + 4) + '"/>';
      }
      body += '<line x1="342" y1="' + (y + 14) + '" x2="342" y2="112"/>';
      body += "</g>";
      if (poly) body += bracketPair(34, 386, 36, 138, "n");
      body += atomBadge(70, y, "CH₂", "c", 46);
      body += atomBadge(116, y, "CH=CH", "c", 62);
      body += atomBadge(170, y, "CH₂", "c", 46);
      if (!poly) body += '<text class="svg-plus" x="218" y="' + (y + 5) + '" text-anchor="middle">+</text>';
      body += atomBadge(274, y, "CH₂", "c", 46);
      body += atomBadge(342, y, "CH", "c", 44);
      if (s.co === "C₆H₅") {
        body += benzeneSvg(342, 128, 17);
        body += '<text class="svg-caption" x="372" y="132">C₆H₅</text>';
      } else {
        body += atomBadge(342, 124, "CN", "n", 44);
      }
      body +=
        '<text class="svg-tag" x="210" y="26" text-anchor="middle">' +
        (poly ? "Đồng trùng hợp: xen kẽ hai loại mắt xích" : "Hai monomer cùng tham gia mở nối đôi") +
        "</text>";
    }
    return svgWrap("0 0 420 156", (p ? p.name : id) + " · " + (poly ? "mắt xích" : "monomer"), body);
  }

  function condensationSvg(id, mode) {
    const p = polymers.get(id);
    const poly = mode === "polymer";
    const y = 78;
    let body = "";
    if (id === "N6" || id === "ENANG") {
      const mid = id === "N6" ? "(CH₂)₅" : "(CH₂)₆";
      const countLabel = id === "N6" ? "5 C + 1 C = 6 C" : "6 C + 1 C = 7 C";
      body += '<g class="svg-bond">';
      if (poly) {
        body += '<line x1="34" y1="' + y + '" x2="386" y2="' + y + '"/>';
      } else {
        body += '<line x1="68" y1="' + y + '" x2="352" y2="' + y + '"/>';
      }
      body += "</g>";
      if (poly) {
        body += bracketPair(66, 354, 42, 114, "n");
        body += atomBadge(118, y, "NH", "n", 46);
        body += atomBadge(210, y, mid, "c", 74);
        body += atomBadge(302, y, "CO", "o", 46);
        body += '<text class="svg-tag" x="210" y="28" text-anchor="middle">Liên kết amide –CO–NH– · ' + countLabel + "</text>";
      } else {
        body += atomBadge(94, y, "H₂N", "n", 52);
        body += atomBadge(205, y, mid, "c", 74);
        body += atomBadge(318, y, "COOH", "o", 64);
        body += '<text class="svg-tag" x="210" y="28" text-anchor="middle">Tách –H ở NH₂ và –OH ở COOH thành H₂O</text>';
      }
    } else if (id === "N66") {
      body += '<g class="svg-bond">';
      body += poly ? '<line x1="16" y1="' + y + '" x2="404" y2="' + y + '"/>' : '<line x1="42" y1="' + y + '" x2="180" y2="' + y + '"/><line x1="238" y1="' + y + '" x2="382" y2="' + y + '"/>';
      body += "</g>";
      if (poly) {
        body += bracketPair(28, 392, 42, 114, "n");
        body += atomBadge(66, y, "NH", "n", 40);
        body += atomBadge(128, y, "(CH₂)₆", "c", 62);
        body += atomBadge(194, y, "NH–CO", "amide", 68);
        body += atomBadge(266, y, "(CH₂)₄", "c", 62);
        body += atomBadge(342, y, "CO", "o", 42);
        body += '<text class="svg-tag" x="210" y="28" text-anchor="middle">2 liên kết amide / mắt xích · tách 2nH₂O</text>';
      } else {
        body += atomBadge(52, y, "H₂N", "n", 46);
        body += atomBadge(108, y, "(CH₂)₆", "c", 56);
        body += atomBadge(162, y, "NH₂", "n", 46);
        body += '<text class="svg-plus" x="208" y="' + (y + 5) + '" text-anchor="middle">+</text>';
        body += atomBadge(256, y, "HOOC", "o", 56);
        body += atomBadge(314, y, "(CH₂)₄", "c", 56);
        body += atomBadge(372, y, "COOH", "o", 56);
        body += '<text class="svg-tag" x="210" y="28" text-anchor="middle">Diamine (6 C) + Diacid (6 C) → Nylon-6,6</text>';
      }
    } else if (id === "PET") {
      body += '<g class="svg-bond">';
      body += poly ? '<line x1="16" y1="' + y + '" x2="404" y2="' + y + '"/>' : '<line x1="44" y1="' + y + '" x2="176" y2="' + y + '"/><line x1="240" y1="' + y + '" x2="382" y2="' + y + '"/>';
      body += "</g>";
      if (poly) {
        body += bracketPair(28, 392, 42, 114, "n");
        body += atomBadge(62, y, "O", "o", 34);
        body += atomBadge(126, y, "(CH₂)₂", "c", 62);
        body += atomBadge(194, y, "O–CO", "ester", 62);
        body += atomBadge(270, y, "C₆H₄", "ring", 58);
        body += atomBadge(344, y, "CO", "o", 42);
        body += '<text class="svg-tag" x="210" y="28" text-anchor="middle">Polyester: nhóm –CO–O– nằm trên mạch chính</text>';
      } else {
        body += atomBadge(50, y, "HO", "o", 40);
        body += atomBadge(108, y, "(CH₂)₂", "c", 58);
        body += atomBadge(164, y, "OH", "o", 40);
        body += '<text class="svg-plus" x="208" y="' + (y + 5) + '" text-anchor="middle">+</text>';
        body += atomBadge(256, y, "HOOC", "o", 56);
        body += atomBadge(314, y, "C₆H₄", "ring", 54);
        body += atomBadge(372, y, "COOH", "o", 56);
        body += '<text class="svg-tag" x="210" y="28" text-anchor="middle">Ethylene glycol (62) + Terephthalic acid (166)</text>';
      }
    } else if (id === "PPF") {
      if (poly) {
        body += '<g class="svg-bond">';
        body += '<line x1="42" y1="78" x2="94" y2="78"/>';
        body += '<line x1="138" y1="78" x2="282" y2="78"/>';
        body += '<line x1="326" y1="78" x2="378" y2="78"/>';
        body += '<line x1="116" y1="54" x2="116" y2="38"/>';
        body += '<line x1="304" y1="54" x2="304" y2="38"/>';
        body += "</g>";
        body += benzeneSvg(116, 78, 22);
        body += benzeneSvg(304, 78, 22);
        body += atomBadge(116, 28, "OH", "o", 38);
        body += atomBadge(304, 28, "OH", "o", 38);
        body += atomBadge(210, 78, "CH₂", "c", 48);
        body += '<text class="svg-tag" x="210" y="132" text-anchor="middle">Các vòng phenol nối qua cầu –CH₂– (mạng nhiệt rắn)</text>';
      } else {
        body += benzeneSvg(118, 82, 22);
        body += '<line class="svg-bond" x1="118" y1="60" x2="118" y2="40"/>';
        body += atomBadge(118, 30, "OH", "o", 38);
        body += '<text class="svg-plus" x="195" y="86" text-anchor="middle">+</text>';
        body += atomBadge(284, 82, "HCHO", "o", 74);
        body += '<text class="svg-tag" x="210" y="132" text-anchor="middle">Phenol + Formaldehyde (xúc tác H⁺, t°) → tách H₂O</text>';
      }
    } else if (id === "CELL") {
      if (poly) {
        body += '<g class="svg-bond">';
        body += '<line x1="42" y1="78" x2="90" y2="78"/>';
        body += '<line x1="140" y1="78" x2="280" y2="78"/>';
        body += '<line x1="330" y1="78" x2="378" y2="78"/>';
        body += "</g>";
        body += bracketPair(62, 358, 38, 122, "n");
        body += atomBadge(116, 78, "C₆H₁₀O₅", "o", 78);
        body += atomBadge(210, 78, "O", "ester", 34);
        body += atomBadge(304, 78, "C₆H₁₀O₅", "o", 78);
        body += '<text class="svg-tag" x="210" y="26" text-anchor="middle">Mạch thẳng các gốc β-glucose nối qua cầu –O– (M₀ = 162)</text>';
      } else {
        body += atomBadge(145, 78, "C₆H₁₂O₆ (180)", "o", 120);
        body += '<text class="svg-plus" x="234" y="83" text-anchor="middle">−</text>';
        body += atomBadge(302, 78, "H₂O (18)", "cl", 94);
        body += '<text class="svg-tag" x="210" y="26" text-anchor="middle">Gốc trong mạch mất 1 H₂O so với glucose tự do: 180 − 18 = 162</text>';
      }
    }
    return svgWrap("0 0 420 150", (p ? p.name : id) + " · " + (poly ? "mắt xích" : "monomer"), body);
  }

  function massBreakdownHtml(id) {
    const p = polymers.get(id);
    if (!p) return "";
    if (!p.formula || !p.mass) {
      return (
        '<div class="mol-mass-empty"><strong>' +
        escape(p.name) +
        "</strong> · " +
        escape(p.method) +
        ". Mắt xích có cấu trúc đồng trùng hợp hoặc mạng lưới nên không quy về một hệ số M₀ cố định như polymer mạch đều.</div>"
      );
    }
    const parts = [...p.formula.matchAll(/([A-Z][a-z]?)(\d*)/g)].map((m) => {
      const el = m[1];
      const cnt = Number(m[2] || 1);
      const val = cnt * atomic[el];
      const pct = Math.round((val / p.mass) * 1000) / 10;
      return { el, cnt, val, pct, tone: el.toLowerCase() };
    });
    return (
      '<div class="mol-mass">' +
      '<div class="mol-mass-head"><span>Công thức 1 mắt xích: <strong class="chemical">' +
      escape(p.formula) +
      '</strong></span><strong>M₀ = ' +
      fmt(p.mass) +
      " amu</strong></div>" +
      '<div class="mass-bar">' +
      parts
        .map(
          (x) =>
            '<span class="mass-seg tone-' +
            x.tone +
            '" style="width:' +
            Math.max(x.pct, 6) +
            '%" title="' +
            x.el +
            ": " +
            fmt(x.val) +
            " amu (" +
            fmt(x.pct) +
            '%)"></span>',
        )
        .join("") +
      "</div>" +
      '<div class="mol-atom-list">' +
      parts
        .map(
          (x) =>
            '<div class="mol-atom-item"><span class="dot tone-' +
            x.tone +
            '"></span><strong>' +
            x.cnt +
            " " +
            x.el +
            "</strong><span>" +
            x.cnt +
            " × " +
            fmt(atomic[x.el]) +
            " = " +
            fmt(x.val) +
            " (" +
            fmt(x.pct) +
            "%)</span></div>",
        )
        .join("") +
      "</div></div>"
    );
  }

  function polymerSvg(id, mode = "polymer") {
    if (vinylSpecs[id]) return vinylSvg(id, mode);
    if (dieneSpecs[id]) return dieneSvg(id, mode);
    return condensationSvg(id, mode);
  }

  function polymerWidget(id, compact = false) {
    const p = polymers.get(id);
    if (!p) return "";
    const hasMass = Boolean(p.formula && p.mass);
    const body =
      '<div class="mol-widget ' +
      (compact ? "compact" : "") +
      '" data-mol-widget>' +
      '<div class="mol-head">' +
      '<span class="mol-title">' +
      escape(p.name) +
      "</span>" +
      '<div class="mol-tabs" role="group" aria-label="Chế độ xem mô hình ' +
      escape(p.name) +
      '">' +
      '<button type="button" class="mol-tab" data-mol-mode="monomer" aria-pressed="false">Monomer</button>' +
      '<button type="button" class="mol-tab" data-mol-mode="polymer" aria-pressed="true">Mắt xích [ ]ₙ</button>' +
      (hasMass
        ? '<button type="button" class="mol-tab" data-mol-mode="mass" aria-pressed="false">Đếm M₀</button>'
        : "") +
      "</div></div>" +
      '<div class="mol-panel" data-mol-panel="monomer" hidden>' +
      polymerSvg(id, "monomer") +
      '<p class="mol-eq chemical">Đầu vào: ' +
      escape(p.monomer) +
      "</p></div>" +
      '<div class="mol-panel" data-mol-panel="polymer">' +
      polymerSvg(id, "polymer") +
      '<p class="mol-eq chemical">' +
      (p.mass ? "[" + escape(p.repeat) + "]ₙ · M₀ = " + fmt(p.mass) : escape(p.repeat)) +
      "</p></div>" +
      (hasMass
        ? '<div class="mol-panel" data-mol-panel="mass" hidden>' +
          massBreakdownHtml(id) +
          "</div>"
        : "") +
      "</div>";

    if (compact) return body;
    return (
      '<figure class="visual">' +
      body +
      "<figcaption>" +
      escape(p.method + ". " + p.note) +
      "</figcaption></figure>"
    );
  }

  function renderCompactModel(id) {
    return polymerWidget(id, true);
  }

  // ---- Conceptual SVG schematics ----
  function conceptSvg(kind) {
    if (kind === "addition") {
      return svgWrap(
        "0 0 420 110",
        "Mở nối đôi C=C để trùng hợp",
        '<g class="svg-bond"><line class="pi-bond" x1="56" y1="50" x2="114" y2="50"/><line x1="56" y1="58" x2="114" y2="58"/><line x1="114" y1="54" x2="114" y2="86"/><line x1="252" y1="54" x2="368" y2="54"/><line x1="330" y1="54" x2="330" y2="86"/></g>' +
          atomBadge(42, 54, "CH₂", "c", 44) +
          atomBadge(114, 54, "CH", "c", 38) +
          atomBadge(114, 92, "R", "o", 32) +
          '<text class="svg-plus" x="184" y="60" text-anchor="middle">⟶</text>' +
          bracketPair(242, 378, 28, 102, "n") +
          atomBadge(274, 54, "CH₂", "c", 44) +
          atomBadge(330, 54, "CH", "c", 38) +
          atomBadge(330, 92, "R", "o", 32),
      );
    }
    if (kind === "condensation") {
      return svgWrap(
        "0 0 420 105",
        "Nối nhóm COOH và NH2 tách H2O",
        '<g class="svg-bond"><line x1="22" y1="54" x2="178" y2="54"/><line x1="234" y1="54" x2="334" y2="54"/></g>' +
          atomBadge(56, 54, "–CO[OH]", "o", 74) +
          atomBadge(140, 54, "[H]NH–", "n", 74) +
          '<text class="svg-plus" x="205" y="60" text-anchor="middle">⟶</text>' +
          atomBadge(284, 54, "–CO–NH–", "amide", 84) +
          '<text class="svg-plus" x="342" y="60" text-anchor="middle">+</text>' +
          atomBadge(384, 54, "H₂O", "cl", 48),
      );
    }
    if (kind === "hydrolysis") {
      return svgWrap(
        "0 0 420 100",
        "Thủy phân cellulose tách thành glucose",
        '<g class="svg-bond"><line x1="22" y1="52" x2="174" y2="52"/></g>' +
          atomBadge(70, 52, "C₆H₁₀O₅", "o", 80) +
          atomBadge(138, 52, "+ H₂O", "cl", 58) +
          '<text class="svg-plus" x="208" y="58" text-anchor="middle">⟶</text>' +
          atomBadge(308, 52, "C₆H₁₂O₆ (180)", "c", 132),
      );
    }
    if (kind === "retained") {
      return svgWrap(
        "0 0 420 108",
        "Cộng Br2 vào nối đôi mạch chính",
        '<g class="svg-bond"><line x1="22" y1="52" x2="174" y2="52"/><line class="pi-bond" x1="68" y1="47" x2="128" y2="47"/><line x1="244" y1="52" x2="398" y2="52"/><line x1="296" y1="52" x2="296" y2="86"/><line x1="348" y1="52" x2="348" y2="86"/></g>' +
          atomBadge(98, 52, "–CH=CH–", "c", 90) +
          '<text class="svg-plus" x="208" y="58" text-anchor="middle">+ Br₂ ⟶</text>' +
          atomBadge(296, 52, "CH", "c", 36) +
          atomBadge(348, 52, "CH", "c", 36) +
          atomBadge(296, 90, "Br", "cl", 34) +
          atomBadge(348, 90, "Br", "cl", 34),
      );
    }
    return "";
  }

  function render(key) {
    if (Array.isArray(key)) return key.map(render).join("");
    if (polymers.has(key)) return polymerWidget(key, false);
    if (key === "addition")
      return flow(
        "Mở nối đôi để nối mạch",
        "n CH₂=CH–R",
        "[–CH₂–CH(R)–]ₙ",
        "Trùng hợp",
        "R là nhóm thế và được giữ lại. Với monomer vinyl, mắt xích giữ thành phần nguyên tố của monomer.",
        conceptSvg("addition"),
      );
    if (key === "condensation")
      return flow(
        "Nối hai nhóm chức",
        "–COOH + H₂N–",
        "–CO–NH– + H₂O",
        "Tạo liên kết amide",
        "OH của COOH và H của NH₂ góp thành phân tử nước. Khi monomer có đủ hai đầu phản ứng, mạch tiếp tục lớn lên.",
        conceptSvg("condensation"),
      );
    if (key === "thermal")
      return panels(
        "Cấu trúc ảnh hưởng cách gia công",
        [
          [
            "Nhiệt dẻo",
            "Gia nhiệt → mềm/chảy trong điều kiện phù hợp → tạo hình → để nguội.",
          ],
          [
            "Nhiệt rắn",
            "Đóng rắn thành mạng → giữ hình → thường phân hủy khi gia nhiệt mạnh.",
          ],
          [
            "Chọn theo vật liệu",
            "PE, PP là ví dụ nhiệt dẻo. PPF đóng rắn là ví dụ mạng nhiệt rắn.",
          ],
        ],
        "Đây là cách phân nhóm khái quát. Nhiệt độ và phương pháp gia công phụ thuộc từng sản phẩm.",
      );
    if (key === "hydrolysis")
      return flow(
        "Thủy phân hoàn toàn cellulose",
        "(C₆H₁₀O₅)ₙ + n H₂O",
        "n C₆H₁₂O₆",
        "H⁺, nhiệt hoặc enzyme",
        "Cắt liên kết giữa các gốc và thêm nước. M của một gốc là 162, còn M glucose là 180.",
        conceptSvg("hydrolysis"),
      );
    if (key === "retained")
      return flow(
        "Biến đổi nối đôi, giữ mạch chính",
        "[–CH₂–CH=CH–CH₂–]ₙ + n Br₂",
        "[–CH₂–CHBr–CHBr–CH₂–]ₙ",
        "Phản ứng cộng",
        "Hai Br gắn vào hai C của nối đôi. Chuỗi carbon vẫn liên tục trong mô hình này.",
        conceptSvg("retained"),
      );
    if (key === "side-ester")
      return flow(
        "PMMA: đổi nhóm thế, giữ mạch carbon",
        "[–CH₂–C(CH₃)(COOCH₃)–]ₙ + nNaOH",
        "[–CH₂–C(CH₃)(COONa)–]ₙ + nCH₃OH",
        "Thủy phân ester ở nhóm thế",
        "Nhóm COOCH₃ thành COONa và tạo methanol. Các liên kết C–C của mạch chính không bị cắt; n được giữ trong mô hình này.",
      );
    if (key === "degree")
      return '<figure class="visual"><div class="visual-title">Từ mắt xích đến mạch dài</div><div class="polymer-chain" data-chain></div><div class="visual-controls"><label>Số mắt xích minh họa <input data-chain-count type="range" min="2" max="9" value="5"><output>5</output></label><span class="pill">n ≈ M / M₀</span></div><figcaption>Ô minh họa đại diện một mắt xích. Phân tử thực thường có số mắt xích lớn hơn nhiều.</figcaption></figure>';
    if (key === "crosslink")
      return '<figure class="visual canvas-figure"><div class="visual-title">Mạch cao su và cầu nối</div><canvas data-drawing="crosslink" role="img" aria-label="Ba chuỗi cao su có thể kéo giãn, với các cầu nối sulfur giữa chúng"></canvas><div class="visual-controls"><label>Mức kéo <input data-stretch type="range" min="0" max="100" value="0"><output>0%</output></label><button class="button small" data-crosslink aria-pressed="true">Có cầu nối sulfur</button></div><figcaption>Các đoạn màu cam biểu diễn cầu nối sulfur. Đây là sơ đồ cấu trúc, không mô phỏng định lượng lực hay độ giãn thực.</figcaption></figure>';
    if (key === "composite")
      return '<figure class="visual canvas-figure"><div class="visual-title">Hai vai trò trong một vật liệu</div><canvas data-drawing="composite" role="img" aria-label="Các sợi carbon đậm nằm trong khối nền polymer màu xanh"></canvas><div class="visual-controls"><span class="pill green">Xanh nhạt · nền polymer</span><span class="pill">Đường đậm · cốt sợi</span></div><figcaption>Nền bao bọc và liên kết. Cốt góp gia cường. Phương sợi có ảnh hưởng tới tính chất cơ học.</figcaption></figure>';
    if (key === "fibers")
      return panels(
        "Phân loại theo nguồn gốc",
        [
          ["Thiên nhiên", "Bông · len · tơ tằm"],
          ["Bán tổng hợp", "Cellulose → visco, cellulose acetate"],
          ["Tổng hợp", "Capron · nylon-6,6 · PAN · PET"],
        ],
        "Trong phân loại phổ thông, visco thuộc tơ nhân tạo/bán tổng hợp dù sợi cuối là cellulose tái sinh.",
      );
    if (key === "origin")
      return panels(
        "Nguồn gốc polymer",
        [
          [
            "Có sẵn trong tự nhiên",
            "Tinh bột · cellulose · protein · cao su thiên nhiên",
          ],
          ["Chế biến polymer tự nhiên", "Tơ visco · cellulose acetate"],
          ["Tổng hợp từ monomer", "PE · PVC · PAN · nylon · cao su buna"],
        ],
        "Phân loại nguồn gốc khác với phân loại theo tính dẻo, tính đàn hồi hoặc khả năng kéo sợi.",
      );
    if (key === "plastics")
      return panels(
        "Cấu tạo gợi ứng dụng",
        [
          ["Chất dẻo", "PE · PP · PVC · PS · PMMA · PTFE · PPF"],
          ["Cao su", "Buna · isoprene · buna-S · buna-N"],
          ["Tơ tổng hợp", "Capron · nylon-6,6 · PAN · PET"],
        ],
        "Đây là nhóm ứng dụng tiêu biểu của chương. Một polymer trong kỹ thuật có thể dùng cho nhiều loại sản phẩm.",
      );
    if (key === "glue")
      return panels(
        "Ba loại keo, ba cách nhận diện",
        [
          ["Nhựa vá săm", "Cao su + dung môi hữu cơ"],
          [
            "Epoxy hai thành phần",
            "Nhựa epoxy + chất đóng rắn amine → mạng polymer",
          ],
          ["Urea–formaldehyde", "Urea + HCHO → polymer + H₂O"],
        ],
        "Keo tạo lớp liên kết bề mặt. Lựa chọn vật liệu, tỉ lệ và điều kiện sử dụng phụ thuộc sản phẩm cụ thể.",
      );
    if (key === "ethanol")
      return flow(
        "Theo dõi tỉ lệ và hiệu suất",
        "2 C₂H₅OH<br><small>92 g · H₁ = 50%</small>",
        "1 C₄H₆ → 1 mắt xích buna<br><small>54 g · H₂ = 80%</small>",
        "H toàn bộ = 0,40",
        "C₂H₅OH chuyển hóa theo 2C₂H₅OH → C₄H₆ + 2H₂O + H₂. Đọc hệ số mol trước khi tính khối lượng.",
      );
    if (key === "methane")
      return flow(
        "Tỉ lệ carbon qua các bước",
        "2 CH₄<br><small>2 mol khí methane</small>",
        "1 C₂H₂ → 1 C₂H₃Cl → 1 mắt xích PVC",
        "Tỉ lệ 2 : 1",
        "Hiệu suất toàn quá trình áp dụng một lần lên lượng lý thuyết. Với Vₘ = 24,79 L/mol cần đổi m³ sang L.",
      );
    if (key === "environment")
      return panels(
        "Vật liệu sau sử dụng",
        [
          ["Giảm phát sinh", "Chọn lượng dùng phù hợp, giảm đồ dùng một lần."],
          [
            "Tái sử dụng đúng thiết kế",
            "Đối chiếu hướng dẫn sử dụng của sản phẩm.",
          ],
          ["Phân loại và thu gom", "Làm theo hệ thống thu gom tại địa phương."],
        ],
        "Phân mảnh là chia vật liệu thành mảnh nhỏ. Phân hủy hoàn toàn là một quá trình khác.",
      );
    if (key === "comparison")
      return panels(
        "Bài nhận biết lí thuyết",
        [
          ["Da thật", "Thành phần có protein, khác PVC về cấu tạo."],
          [
            "Giả da PVC",
            "Có polymer mang Cl, thường có thêm các lớp và phụ gia.",
          ],
          [
            "Quan sát có hướng dẫn",
            "Chỉ dùng mô tả hoặc thí nghiệm do giáo viên tổ chức.",
          ],
        ],
        "Không tự đốt hoặc hít khói mẫu. Nhiệt phân PVC có thể tạo HCl và các sản phẩm phân hủy khác.",
      );
    if (key === "ric")
      return panels(
        "Ký hiệu tái chế nhựa thông dụng (RIC 1–6)",
        [
          ["Số 1 · PET", "Chai nước suối, nước ngọt dùng 1 lần. Tránh đựng nước nóng nhiều lần."],
          ["Số 2 · HDPE", "Bình sữa, chai chất tẩy rửa. Bền cơ học, khá an toàn và dễ tái chế."],
          ["Số 3 · PVC", "Ống nước, vỏ bọc dây điện. Chứa Cl; không dùng đựng thực phẩm nóng."],
          ["Số 4 · LDPE", "Túi nilon mềm, màng bọc thực phẩm. Mềm dẻo, chịu nhiệt thấp."],
          ["Số 5 · PP", "Hộp đựng thực phẩm, ống hút, nắp chai. Bền cơ học, chịu nhiệt tốt hơn."],
          ["Số 6 · PS", "Hộp xốp thức ăn nhanh, cốc dùng 1 lần. Tránh đồ nóng/lò vi sóng."],
        ],
        "Ký hiệu tam giác số giúp nhận diện loại nhựa để phân loại thu gom, không có nghĩa sản phẩm dễ phân hủy sinh học.",
      );
    return "";
  }

  // ---- Per-Question Tailored Model Renderer ----
  function renderQuestionModel(q, guide) {
    if (!guide || !guide.model) return "";
    const m = guide.model;
    if (m.type === "molecule") {
      const ids = Array.isArray(m.polymer) ? m.polymer : [m.polymer];
      return (
        '<div class="q-model q-model-molecule">' +
        '<div class="q-model-head"><strong>Mô hình cấu tạo trọng tâm</strong><span class="chemical">' +
        escape(m.callout) +
        "</span></div>" +
        '<div class="q-model-grid">' +
        ids.map((id) => polymerWidget(id, true)).join("") +
        "</div>" +
        '<p class="q-model-focus">' +
        escape(m.focus) +
        "</p></div>"
      );
    }
    if (m.type === "compare") {
      return (
        '<div class="q-model q-model-compare">' +
        '<div class="q-model-head"><strong>' +
        escape(m.title) +
        "</strong></div>" +
        '<div class="q-table-scroll"><table class="q-compare-table"><thead><tr>' +
        m.headers.map((h) => "<th>" + escape(h) + "</th>").join("") +
        "</tr></thead><tbody>" +
        m.rows
          .map((row) => {
            const ok = Boolean(row[row.length - 1]);
            const cells = row.slice(0, -1);
            return (
              '<tr class="' +
              (ok ? "row-right" : "row-wrong") +
              '">' +
              cells
                .map(
                  (cell, idx) =>
                    "<td>" +
                    (idx === cells.length - 1
                      ? '<span class="q-status-tag ' +
                        (ok ? "right" : "wrong") +
                        '">' +
                        (ok ? "✓ " : "✕ ") +
                        escape(cell) +
                        "</span>"
                      : escape(cell)) +
                    "</td>",
                )
                .join("") +
              "</tr>"
            );
          })
          .join("") +
        "</tbody></table></div></div>"
      );
    }
    if (m.type === "classify") {
      return (
        '<div class="q-model q-model-classify">' +
        '<div class="q-model-head"><strong>' +
        escape(m.title) +
        "</strong><span>Tiêu chí: " +
        escape(m.criterion) +
        "</span></div>" +
        '<div class="q-classify-cols">' +
        '<div class="q-classify-box right"><h5>Đạt tiêu chí (' +
        m.matched.length +
        ")</h5><ul>" +
        m.matched
          .map(
            (x) =>
              "<li><strong>" +
              escape(x.name) +
              "</strong><span>" +
              escape(x.reason) +
              "</span></li>",
          )
          .join("") +
        "</ul></div>" +
        '<div class="q-classify-box wrong"><h5>Loại ra (' +
        m.excluded.length +
        ")</h5><ul>" +
        m.excluded
          .map(
            (x) =>
              "<li><strong>" +
              escape(x.name) +
              "</strong><span>" +
              escape(x.reason) +
              "</span></li>",
          )
          .join("") +
        "</ul></div></div></div>"
      );
    }
    if (m.type === "calc") {
      const barHtml = m.bar
        ? '<div class="q-bar-wrap"><div class="q-bar-label">' +
          escape(m.bar.label) +
          '</div><div class="mass-bar">' +
          m.bar.parts
            .map(
              (pt) =>
                '<span class="mass-seg tone-' +
                escape(pt.tone) +
                '" style="width:' +
                Math.max(pt.pct, 6) +
                '%" title="' +
                escape(pt.name) +
                '"></span>',
            )
            .join("") +
          '</div><div class="q-bar-legend">' +
          m.bar.parts
            .map(
              (pt) =>
                '<span><i class="dot tone-' +
                escape(pt.tone) +
                '"></i>' +
                escape(pt.name) +
                "</span>",
            )
            .join("") +
          "</div></div>"
        : "";
      return (
        '<div class="q-model q-model-calc">' +
        '<div class="q-model-head"><strong>' +
        escape(m.title) +
        '</strong><code class="q-formula">' +
        escape(m.formula) +
        "</code></div>" +
        '<div class="q-given">' +
        m.given
          .map(
            ([k, v]) =>
              '<div class="q-given-item"><span>' +
              escape(k) +
              "</span><strong>" +
              escape(v) +
              "</strong></div>",
          )
          .join("") +
        "</div>" +
        '<div class="q-calc-steps">' +
        m.steps
          .map(
            ([step, expr, val]) =>
              '<div class="q-calc-row"><span>' +
              escape(step) +
              '</span><span class="chemical">' +
              escape(expr) +
              "</span><strong>" +
              escape(val) +
              "</strong></div>",
          )
          .join("") +
        "</div>" +
        barHtml +
        '<div class="q-calc-result"><span>Kết quả</span><strong>' +
        escape(m.result) +
        (m.unit ? " " + escape(m.unit) : "") +
        "</strong></div>" +
        (m.sanity ? '<p class="q-model-sanity">Kiểm tra nhanh: ' + escape(m.sanity) + "</p>" : "") +
        "</div>"
      );
    }
    if (m.type === "chain") {
      const cells = [];
      m.nodes.forEach((node, idx) => {
        cells.push(
          '<div class="q-chain-node"><strong class="chemical">' +
            escape(node.formula) +
            "</strong><span>" +
            escape(node.label) +
            "</span><b>" +
            escape(node.amount) +
            "</b></div>",
        );
        if (m.arrows[idx]) {
          cells.push(
            '<div class="q-chain-arrow"><span>' +
              escape(m.arrows[idx].ratio) +
              '</span><b aria-hidden="true">' +
              (m.direction === "reverse" ? "⟵" : "⟶") +
              "</b><small>" +
              escape(m.arrows[idx].eff) +
              "</small></div>",
          );
        }
      });
      return (
        '<div class="q-model q-model-chain">' +
        '<div class="q-model-head"><strong>' +
        escape(m.title) +
        '</strong><span>' +
        (m.direction === "reverse" ? "Chiều tính ngược (chia H)" : "Chiều tính xuôi (nhân H)") +
        "</span></div>" +
        '<div class="q-chain-track">' +
        cells.join("") +
        "</div>" +
        '<p class="q-chain-summary chemical">' +
        escape(m.summary) +
        "</p>" +
        (m.sanity ? '<p class="q-model-sanity">Kiểm tra nhanh: ' + escape(m.sanity) + "</p>" : "") +
        "</div>"
      );
    }
    if (m.type === "tf_grid") {
      return (
        '<div class="q-model q-model-tf">' +
        '<div class="q-model-head"><strong>' +
        escape(m.title) +
        "</strong></div>" +
        (m.polymer ? '<div class="q-model-inline-svg">' + polymerWidget(m.polymer, true) + "</div>" : "") +
        '<p class="q-model-focus">' +
        escape(m.summary) +
        "</p>" +
        '<div class="q-tf-matrix">' +
        m.rows
          .map(
            (r) =>
              '<div class="q-tf-item ' +
              (r.verdict ? "right" : "wrong") +
              '"><span class="q-tf-badge">' +
              escape(r.tag) +
              ") " +
              (r.verdict ? "Đúng" : "Sai") +
              '</span><div><strong>' +
              escape(r.concept) +
              "</strong><p>" +
              escape(r.fix) +
              "</p></div></div>",
          )
          .join("") +
        "</div></div>"
      );
    }
    return "";
  }

  // ---- Canvas & Hero Renderers ----
  function canvasContext(canvas) {
    const width = Math.max(240, canvas.getBoundingClientRect().width);
    const height = canvas.getBoundingClientRect().height || 180;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const c = canvas.getContext("2d");
    c.scale(dpr, dpr);
    return { c, w: width, h: height };
  }

  function drawComposite(canvas) {
    const { c, w, h } = canvasContext(canvas);
    const x = w * 0.07,
      y = 25,
      bw = w * 0.86,
      bh = h - 54;
    c.fillStyle = "#d4eadd";
    c.beginPath();
    c.roundRect(x, y, bw, bh, 14);
    c.fill();
    c.save();
    c.beginPath();
    c.roundRect(x, y, bw, bh, 14);
    c.clip();
    for (let i = -4; i < 18; i++) {
      c.strokeStyle = i % 2 ? "#235946" : "#3e795e";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(x + (i * bw) / 10, y + bh + 20);
      c.lineTo(x + (i * bw) / 10 + 52, y - 20);
      c.stroke();
      c.strokeStyle = "#88ac95";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x + (i * bw) / 10 + 5, y + bh + 20);
      c.lineTo(x + (i * bw) / 10 + 57, y - 20);
      c.stroke();
    }
    c.restore();
    c.strokeStyle = "#a5cdb5";
    c.lineWidth = 1;
    c.strokeRect(x + 8, y + 8, bw - 16, bh - 16);
  }

  function drawCrosslink(canvas) {
    const { c, w, h } = canvasContext(canvas),
      figure = canvas.closest("figure");
    const stretch = Number(figure.querySelector("[data-stretch]").value) / 100;
    const linked =
      figure.querySelector("[data-crosslink]").getAttribute("aria-pressed") ===
      "true";
    const pad = 20,
      step = (w - 2 * pad) / 18,
      amp = 10 * (1 - stretch * 0.7);
    const ys = [h * 0.25, h * 0.5, h * 0.75];
    c.strokeStyle = "#238669";
    c.lineWidth = 3;
    c.lineCap = "round";
    for (const base of ys) {
      c.beginPath();
      for (let i = 0; i <= 18; i++) {
        let x = pad + i * step,
          y = base + Math.sin(i * 1.15) * amp;
        if (!i) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
    }
    if (linked)
      for (let j = 0; j < 2; j++)
        for (let i = 3; i < 18; i += 5) {
          let x = pad + i * step;
          c.strokeStyle = "#cd7a42";
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(x, ys[j] + Math.sin(i * 1.15) * amp);
          c.lineTo(x + 10, ys[j + 1] + Math.sin(i * 1.15) * amp);
          c.stroke();
          c.fillStyle = "#cd7a42";
          c.beginPath();
          c.arc(
            x + 5,
            (ys[j] + ys[j + 1]) / 2 + Math.sin(i * 1.15) * amp,
            3,
            0,
            Math.PI * 2,
          );
          c.fill();
        }
  }

  function hero(canvas) {
    const { c, w, h } = canvasContext(canvas);
    const points = [];
    for (let i = 0; i < 13; i++) {
      const t = i / 12;
      points.push([
        w * 0.1 + t * w * 0.78,
        h * 0.56 + Math.sin(i * 0.85) * h * 0.2 - i * 3,
        12 + Math.cos(i * 0.85) * 3,
      ]);
    }
    c.lineCap = "round";
    c.lineWidth = 7;
    c.strokeStyle = "#64927e";
    for (let i = 1; i < points.length; i++) {
      c.beginPath();
      c.moveTo(points[i - 1][0], points[i - 1][1]);
      c.lineTo(points[i][0], points[i][1]);
      c.stroke();
    }
    const atoms = [];
    points.forEach(([x, y, r], i) => {
      for (let j = 0; j < 2; j++) {
        const ax = x + (j ? 12 : -8),
          ay = y + (j ? -1 : 1) * (26 + 6 * Math.sin(i));
        c.strokeStyle = "#acc9b7";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(ax, ay);
        c.stroke();
        atoms.push([ax, ay, 6, "#dce9df", "#fafffc"]);
      }
      atoms.push([x, y, r, "#0c624d", "#60b390"]);
    });
    for (const [x, y, r, dark, light] of atoms) {
      c.shadowColor = "#1c4f3d33";
      c.shadowBlur = 8;
      c.shadowOffsetY = 6;
      const g = c.createRadialGradient(x - r * 0.3, y - r * 0.4, 1, x, y, r);
      g.addColorStop(0, light);
      g.addColorStop(1, dark);
      c.fillStyle = g;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.shadowBlur = 0;
      c.shadowOffsetY = 0;
    }
  }

  function mount(root = document) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll("[data-mol-widget]").forEach((widget) => {
      if (widget.dataset.molMounted === "1") return;
      widget.dataset.molMounted = "1";
      widget.querySelectorAll("[data-mol-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.molMode;
          widget.querySelectorAll("[data-mol-mode]").forEach((b) => {
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          widget.querySelectorAll("[data-mol-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.molPanel !== mode;
          });
        });
      });
    });

    root.querySelectorAll("[data-chain]").forEach((chain) => {
      const figure = chain.closest("figure"),
        slider = figure.querySelector("input");
      const update = () => {
        figure.querySelector("output").textContent = slider.value;
        chain.innerHTML = Array.from(
          { length: Number(slider.value) },
          (_, i) =>
            (i ? '<span class="chain-link"></span>' : "") +
            '<span class="unit">CH₂–CH₂</span>',
        ).join("");
      };
      slider.addEventListener("input", update);
      update();
    });

    root.querySelectorAll("[data-drawing]").forEach((canvas) => {
      const draw = () => {
        if (canvas.getBoundingClientRect().width > 0)
          (canvas.dataset.drawing === "composite"
            ? drawComposite
            : drawCrosslink)(canvas);
      };
      if (canvas.dataset.drawing === "crosslink") {
        const fig = canvas.closest("figure");
        fig.querySelector("[data-stretch]").addEventListener("input", (e) => {
          fig.querySelector("output").textContent = e.target.value + "%";
          draw();
        });
        fig.querySelector("[data-crosslink]").addEventListener("click", (e) => {
          const b = e.currentTarget;
          const active = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", active);
          b.textContent = active ? "Có cầu nối sulfur" : "Mạch chưa nối ngang";
          draw();
        });
      }
      draw();
      canvas.closest("details")?.addEventListener("toggle", draw);
      if (typeof ResizeObserver !== "undefined") {
        const observer = new ResizeObserver(draw);
        observer.observe(canvas);
      }
    });

    root.querySelectorAll("[data-hero]").forEach((canvas) => {
      hero(canvas);
      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(() => hero(canvas)).observe(canvas);
      }
    });
  }

  window.POLYMER_VISUALS = {
    render,
    renderCompactModel,
    renderQuestionModel,
    mount,
    escape,
  };
})();
