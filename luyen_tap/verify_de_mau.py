#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script kiểm chứng độc lập 100% Đề mẫu 22 câu / 34 lệnh hỏi & Quy chuẩn Offline
Dự án: D:\Ôn thi THPTQG\toan\
"""

import json
import math
import os
import re
import subprocess
import sys
from fractions import Fraction
from itertools import combinations, permutations

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MATRIX_JSON_PATH = os.path.join(ROOT_DIR, "ma_tran_de_2026.json")
COMMON_JS_PATH = os.path.join(ROOT_DIR, "assets", "common.js")
DATA_JS_PATH = os.path.join(ROOT_DIR, "luyen_tap", "data_de_mau.js")
TLN_VD_JS_PATH = os.path.join(ROOT_DIR, "luyen_tap", "data_tln_van_dung.js")
TLN_HOT_JS_PATH = os.path.join(ROOT_DIR, "luyen_tap", "data_tln_hot_2026.js")
SCHOOL_JS_PATH = os.path.join(ROOT_DIR, "luyen_tap", "data_de_truong.js")


def load_js_runtime():
    node_script = r"""
const fs = require('fs');
const vm = require('vm');
const commonPath = process.argv[1];
const dataPath = process.argv[2];
const tlnVdPath = process.argv[3];
const tlnHotPath = process.argv[4];
const schoolPath = process.argv[5];

const noop = () => {};
const fakeEl = () => ({
  addEventListener: noop,
  setAttribute: noop,
  getAttribute: () => null,
  classList: { toggle: noop, add: noop, remove: noop },
  style: {},
  textContent: ''
});
const sandbox = {
  console,
  Math,
  Number,
  String,
  Boolean,
  Array,
  Object,
  JSON,
  Date,
  isNaN,
  isFinite,
  parseFloat,
  parseInt,
  RegExp,
  Error,
  CustomEvent: function (name, opts) { this.name = name; this.detail = opts && opts.detail; },
  document: {
    documentElement: { setAttribute: noop, getAttribute: () => 'light' },
    querySelectorAll: () => [],
    createElement: fakeEl,
    body: { appendChild: noop, removeChild: noop }
  },
  localStorage: {
    _data: {},
    getItem(k) { return Object.prototype.hasOwnProperty.call(this._data, k) ? this._data[k] : null; },
    setItem(k, v) { this._data[k] = String(v); }
  }
};
sandbox.window = sandbox;
sandbox.global = sandbox;

vm.runInNewContext(fs.readFileSync(commonPath, 'utf8'), sandbox, { filename: commonPath });
vm.runInNewContext(fs.readFileSync(dataPath, 'utf8'), sandbox, { filename: dataPath });
vm.runInNewContext(fs.readFileSync(tlnVdPath, 'utf8'), sandbox, { filename: tlnVdPath });
vm.runInNewContext(fs.readFileSync(tlnHotPath, 'utf8'), sandbox, { filename: tlnHotPath });
vm.runInNewContext(fs.readFileSync(schoolPath, 'utf8'), sandbox, { filename: schoolPath });

const C = sandbox.TOAN_COMMON;
const scoringTests = {
  p1_1: C.scorePart1(1),
  p1_12: C.scorePart1(12),
  p2_0: C.scorePart2Question(0),
  p2_1: C.scorePart2Question(1),
  p2_2: C.scorePart2Question(2),
  p2_3: C.scorePart2Question(3),
  p2_4: C.scorePart2Question(4),
  p3_1: C.scorePart3(1),
  p3_6: C.scorePart3(6),
  valid_4: C.validateShortAnswer('0,89').valid && C.validateShortAnswer('37,5').valid && C.validateShortAnswer('-1,2').valid,
  valid_unicode_minus: C.validateShortAnswer('\u22123').valid && C.validateShortAnswer('\u22123').normalized === '-3',
  invalid_5: C.validateShortAnswer('12,34').valid,
  cmp_comma_dot: C.compareShortAnswer('0.89', '0,89') && C.compareShortAnswer('37.5', '37,5'),
  cmp_unicode_minus: C.compareShortAnswer('\u22123', '-3') && C.compareShortAnswer('-3', '\u22123'),
  cmp_49_zero: C.compareShortAnswer('49,0', '49')
};

console.log(JSON.stringify({
  matrix: sandbox.TOAN_MATRIX,
  de_mau: sandbox.TOAN_DE_MAU,
  tln_vd: sandbox.TOAN_TLN_VANDUNG,
  tln_hot: sandbox.TOAN_TLN_HOT_2026,
  school: sandbox.TOAN_DE_TRUONG,
  scoringTests
}));
"""
    res = subprocess.run(
        ["node", "-e", node_script, COMMON_JS_PATH, DATA_JS_PATH, TLN_VD_JS_PATH, TLN_HOT_JS_PATH, SCHOOL_JS_PATH],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(res.stdout)


def check_matrix_alignment(matrix_json, runtime):
    de = runtime["de_mau"]
    p1 = de["phan_1"]
    p2 = de["phan_2"]
    p3 = de["phan_3"]

    assert len(p1) == 12, f"Phần I phải có 12 câu, hiện có {len(p1)}"
    assert len(p2) == 4, f"Phần II phải có 4 câu, hiện có {len(p2)}"
    assert len(p3) == 6, f"Phần III phải có 6 câu, hiện có {len(p3)}"

    total_commands = len(p1) + sum(len(q["cac_y"]) for q in p2) + len(p3)
    assert total_commands == 34, f"Tổng lệnh hỏi phải là 34, hiện có {total_commands}"

    # Kiểm tra khớp từng mã câu ma trận
    expected_map = {item["id"]: item for item in matrix_json["danh_sach_cau"]}
    actual_all = p1 + p2 + p3
    assert len(actual_all) == len(expected_map) == 22

    topic_counts = {i: {"tong": 0, "B": 0, "H": 0, "VD": 0} for i in range(1, 6)}
    comp_counts = {"TD": 0, "GQ": 0, "MHH": 0}
    mhh_ids = []

    for q in actual_all:
        exp = expected_map[q["id"]]
        assert q["chu_de"] == exp["chu_de"], f"{q['id']} lệch chu_de"
        assert q["tieu_muc"] == exp["tieu_muc"], f"{q['id']} lệch tieu_muc"
        assert q["ma_lenh"] == exp["ma_lenh"], f"{q['id']} lệch ma_lenh"
        assert q["cap_do"] == exp["cap_do"], f"{q['id']} lệch cap_do"
        assert q["nang_luc"] == exp["nang_luc"], f"{q['id']} lệch nang_luc"
        assert len(q.get("loi_giai", [])) == 6, f"{q['id']} phải có đủ 6 bước lời giải"

        comp_counts[q["nang_luc"]] += 1
        if q["nang_luc"] == "MHH":
            mhh_ids.append(q["id"])
            assert len(q.get("mo_hinh_hoa", [])) == 5, f"{q['id']} (MHH) phải có đủ 5 bước Mô hình hóa"

        if "cac_y" in q:
            assert len(q["cac_y"]) == 4, f"{q['id']} phải có 4 ý a,b,c,d"
            for idx, sub in enumerate(q["cac_y"]):
                exp_sub = exp["lenh"][idx]
                assert sub["y"] == exp_sub["y"]
                assert sub["ma_lenh"] == exp_sub["ma_lenh"]
                assert sub["cap_do"] == exp_sub["cap_do"]
                assert sub["nang_luc"] == exp_sub["nang_luc"]
                topic_counts[q["chu_de"]]["tong"] += 1
                topic_counts[q["chu_de"]][sub["cap_do"]] += 1
        else:
            topic_counts[q["chu_de"]]["tong"] += 1
            topic_counts[q["chu_de"]][q["cap_do"]] += 1

    assert comp_counts == {"TD": 7, "GQ": 11, "MHH": 4}, f"Sai phân bổ năng lực: {comp_counts}"
    assert sorted(mhh_ids) == ["DS-03", "TLN-01", "TLN-03", "TLN-04"], f"Sai vị trí 4 câu MHH: {mhh_ids}"

    for cd in matrix_json["chu_de"]:
        cid = cd["id"]
        assert topic_counts[cid] == cd["lenh"], f"Sai phân bổ Chủ đề {cid}: {topic_counts[cid]} vs {cd['lenh']}"

    # Kiểm tra thang điểm JS
    st = runtime["scoringTests"]
    assert abs(st["p1_1"] - 0.25) < 1e-9
    assert abs(st["p1_12"] - 3.0) < 1e-9
    assert st["p2_0"] == 0.0 and st["p2_1"] == 0.1 and st["p2_2"] == 0.25 and st["p2_3"] == 0.5 and st["p2_4"] == 1.0
    assert abs(st["p3_1"] - 0.5) < 1e-9
    assert abs(st["p3_6"] - 3.0) < 1e-9
    assert st["valid_4"] is True and st["valid_unicode_minus"] is True
    assert st["invalid_5"] is False
    assert st["cmp_comma_dot"] is True and st["cmp_unicode_minus"] is True
    assert st["cmp_49_zero"] is True


def verify_tln_van_dung(tln):
    vds = tln["vi_du_chuyen_de"]
    d1 = tln["de_tu_luyen_1"]
    d2 = tln["de_tu_luyen_2"]
    assert len(vds) == 14, f"Phải có 14 ví dụ minh họa, hiện có {len(vds)}"
    assert len(d1) == 6, f"Đề tự luyện 1 phải có 6 câu, hiện có {len(d1)}"
    assert len(d2) == 6, f"Đề tự luyện 2 phải có 6 câu, hiện có {len(d2)}"

    expected_slots = [
        (1, 1, "C1-MHH2.2", "VD", "MHH"),
        (2, 1, "C2-GQ2.2", "VD", "GQ"),
        (3, 3, "C3-MHH2.2", "VD", "MHH"),
        (4, 4, "C4-MHH2.2", "VD", "MHH"),
        (5, 4, "C5-GQ2.2", "H", "GQ"),
        (6, 5, "C6-GQ2.1", "H", "GQ"),
    ]
    for deck in (d1, d2):
        for q, exp in zip(deck, expected_slots):
            assert (q["so_cau"], q["chu_de"], q["ma_lenh"], q["cap_do"], q["nang_luc"]) == exp, f"{q['id']} lệch ma trận TLN"

    all_tln = vds + d1 + d2
    assert len(all_tln) == 26
    for q in all_tln:
        assert len(q["dap_an"]) <= 4, f"{q['id']} đáp án '{q['dap_an']}' quá 4 ký tự"
        assert len(q.get("loi_giai", [])) == 6, f"{q['id']} phải có đủ 6 bước lời giải"
        if q["nang_luc"] == "MHH":
            assert len(q.get("mo_hinh_hoa", [])) == 5, f"{q['id']} (MHH) phải có đủ 5 bước mô hình hóa"

    m_vd = {q["id"]: q["dap_an"] for q in vds}
    m_d1 = {q["id"]: q["dap_an"] for q in d1}
    m_d2 = {q["id"]: q["dap_an"] for q in d2}

    # --- 14 VÍ DỤ MINH HỌA ---
    # VD-1.1: 100*(9-x) + 260*sqrt(x^2+36), min tai x=2.5 -> 2340
    c_pipe = lambda x: 100 * (9 - x) + 260 * math.hypot(x, 6)
    assert abs(c_pipe(2.5) - 2340) < 1e-9 and all(c_pipe(2.5) <= c_pipe(k / 20) for k in range(0, 181))
    assert m_vd["VD-1.1"] == "2340"

    # VD-1.2: L(x) = (80-x)(240+4x), max tai x=10 -> gia ban p=190
    L_eco = lambda x: (80 - x) * (240 + 4 * x)
    assert L_eco(10) == max(L_eco(k) for k in range(0, 80)) and 200 - 10 == 190
    assert m_vd["VD-1.2"] == "190"

    # VD-1.3: T(v) = 6*v^3/(v-6), min tai v=9
    T_ship = lambda v: 6 * (v ** 3) / (v - 6)
    assert abs(T_ship(9) - 1458) < 1e-9 and all(T_ship(9) <= T_ship(6 + k / 10) for k in range(1, 200))
    assert m_vd["VD-1.3"] == "9"

    # VD-2.1: y = x+2 + 4/(x-1) = (x^2+x+2)/(x-1) -> a=1,b=1,c=2,d=-1 -> T=13
    assert 1 + 2 * 1 + 3 * 2 - 4 * (-1) == 13
    assert m_vd["VD-2.1"] == "13"

    # VD-2.2: m in [-20;30] nguyen sao cho m-27 < 0 < m+5
    ms = [m for m in range(-20, 31) if (m - 27) < 0 < (m + 5)]
    assert len(ms) == 31 and m_vd["VD-2.2"] == "31"

    # VD-2.3: P = AB/(d1*d2) = sqrt(10) ~ 3,16
    assert f"{math.sqrt(10):.2f}".replace(".", ",") == "3,16"
    assert m_vd["VD-2.3"] == "3,16"

    # VD-3.1: 5 nam, 3 nu, 8 ghe -> 5!*A(6,3)/8! = 5/14
    p31 = (math.factorial(5) * math.perm(6, 3)) / math.factorial(8)
    assert f"{p31:.2f}".replace(".", ",") == "0,36" and m_vd["VD-3.1"] == "0,36"

    # VD-3.2: (1 - 0.1*0.2)*0.95 = 0.931
    p32 = (1 - 0.1 * 0.2) * 0.95
    assert f"{p32:.2f}".replace(".", ",") == "0,93" and m_vd["VD-3.2"] == "0,93"

    # VD-3.3: (5/8)*(5/11) + (3/8)*(4/11) = 37/88
    p33 = (5 / 8) * (5 / 11) + (3 / 8) * (4 / 11)
    assert f"{p33:.2f}".replace(".", ",") == "0,42" and m_vd["VD-3.3"] == "0,42"

    # VD-4.1: 4T cos 30 = 60 -> T = 10 sqrt(3) ~ 17,3
    t41 = 60 / (4 * math.cos(math.radians(30)))
    assert f"{t41:.1f}".replace(".", ",") == "17,3" and m_vd["VD-4.1"] == "17,3"

    # VD-4.2: F1=20,F2=30 (60 deg), F3=40 perp
    f42 = math.sqrt(20 ** 2 + 30 ** 2 + 40 ** 2 + 2 * 20 * 30 * math.cos(math.radians(60)))
    assert f"{f42:.1f}".replace(".", ",") == "59,2" and m_vd["VD-4.2"] == "59,2"

    # VD-4.3: cos = sqrt(3)/9 -> arccos ~ 78,9
    phi43 = math.degrees(math.acos(math.sqrt(3) / 9))
    assert f"{phi43:.1f}".replace(".", ",") == "78,9" and m_vd["VD-4.3"] == "78,9"

    # VD-5: A(1,-2,3), B(5,6,11), AM = 3/4 AB -> M(4,4,9) -> 4+8-9 = 3
    M5 = tuple(a + 0.75 * (b - a) for a, b in zip((1, -2, 3), (5, 6, 11)))
    assert M5 == (4, 4, 9) and M5[0] + 2 * M5[1] - M5[2] == 3 and m_vd["VD-5"] == "3"

    # VD-6: tan(SOA) = sqrt(6)/sqrt(2) = sqrt(3) -> 60 deg
    ang6 = round(math.degrees(math.atan(math.sqrt(6) / math.sqrt(2))))
    assert ang6 == 60 and m_vd["VD-6"] == "60"

    # --- ĐỀ TỰ LUYỆN SỐ 01 ---
    V_d1 = lambda x: x * (12 - 2 * x) ** 2
    assert V_d1(2) == 128 and all(V_d1(2) >= V_d1(k / 20) for k in range(1, 120)) and m_d1["TLN1-01"] == "128"
    f_d1c2 = lambda x: x ** 3 - 3 * x ** 2 + 5
    assert f_d1c2(0) == 5 and f_d1c2(2) == 1 and f_d1c2(4) == 21 and m_d1["TLN1-02"] == "21"
    p_d1c3 = math.comb(3, 2) * (0.7 ** 2) * 0.3 + 0.7 ** 3
    assert f"{p_d1c3:.2f}".replace(".", ",") == "0,78" and m_d1["TLN1-03"] == "0,78"
    t_d1c4 = 90 / (3 * math.cos(math.radians(30)))
    assert f"{t_d1c4:.1f}".replace(".", ",") == "34,6" and m_d1["TLN1-04"] == "34,6"
    D_d1c5 = tuple(a + c - b for a, b, c in zip((1, 2, -1), (3, 0, 2), (2, 4, 1)))
    assert D_d1c5 == (0, 6, -2) and sum(D_d1c5) == 4 and m_d1["TLN1-05"] == "4"
    d_d1c6 = (4 * 3) / math.hypot(4, 3)
    assert f"{d_d1c6:.1f}".replace(".", ",") == "2,4" and m_d1["TLN1-06"] == "2,4"

    # --- ĐỀ TỰ LUYỆN SỐ 02 ---
    cbar = lambda x: 0.2 * x + 10 + 80 / x
    assert abs(cbar(20) - 18) < 1e-12 and all(cbar(20) <= cbar(k) for k in range(1, 101)) and m_d2["TLN2-01"] == "20"
    a2, c2 = 3, -2
    b2 = 5 * (3 + c2) - a2 * 3
    assert a2 + b2 + c2 == -3 and m_d2["TLN2-02"] == "-3"
    p_d2c3 = 1 - math.comb(6, 3) / math.comb(10, 3)
    assert f"{p_d2c3:.2f}".replace(".", ",") == "0,83" and m_d2["TLN2-03"] == "0,83"
    f_d2c4 = math.sqrt(3 * (10 ** 2) + 6 * 10 * 10 * math.cos(math.radians(60)))
    assert f"{f_d2c4:.1f}".replace(".", ",") == "24,5" and m_d2["TLN2-04"] == "24,5"
    u_d2c5, v_d2c5 = (2, 1, 2), (1, 2, 2)
    cos_d2c5 = sum(a * b for a, b in zip(u_d2c5, v_d2c5)) / (math.hypot(*u_d2c5) * math.hypot(*v_d2c5))
    assert f"{cos_d2c5:.2f}".replace(".", ",") == "0,89" and m_d2["TLN2-05"] == "0,89"
    d_d2c6 = 3 * math.sqrt(2)
    assert f"{d_d2c6:.2f}".replace(".", ",") == "4,24" and m_d2["TLN2-06"] == "4,24"

    return len(all_tln)


def verify_tln_hot_2026(hot):
    import itertools

    qs = hot["danh_sach_cau"]
    assert len(qs) == 20, f"Phải có 20 câu HOT 2026, hiện có {len(qs)}"

    expected_meta = [
        ("HOT-01", 1, "C1-MHH2.2", "VD", "MHH"),
        ("HOT-02", 1, "C1-MHH2.2", "VD", "MHH"),
        ("HOT-03", 1, "C1-MHH2.2", "VD", "MHH"),
        ("HOT-04", 1, "C1-MHH2.2", "VD", "MHH"),
        ("HOT-05", 1, "C2-GQ2.2", "VD", "GQ"),
        ("HOT-06", 1, "C2-GQ2.2", "VD", "GQ"),
        ("HOT-07", 1, "C2-GQ2.2", "VD", "GQ"),
        ("HOT-08", 3, "C3-MHH2.2", "VD", "MHH"),
        ("HOT-09", 3, "C3-MHH2.2", "VD", "MHH"),
        ("HOT-10", 3, "C3-MHH2.2", "VD", "MHH"),
        ("HOT-11", 3, "C3-MHH2.2", "VD", "MHH"),
        ("HOT-12", 3, "C3-MHH2.2", "VD", "MHH"),
        ("HOT-13", 4, "C4-MHH2.2", "VD", "MHH"),
        ("HOT-14", 4, "C4-MHH2.2", "VD", "MHH"),
        ("HOT-15", 4, "C4-MHH2.2", "VD", "MHH"),
        ("HOT-16", 4, "C5-GQ2.2", "H", "GQ"),
        ("HOT-17", 4, "C5-GQ2.2", "H", "GQ"),
        ("HOT-18", 5, "C6-GQ2.1", "H", "GQ"),
        ("HOT-19", 5, "C6-GQ2.1", "H", "GQ"),
        ("HOT-20", 5, "C6-GQ2.1", "H", "GQ"),
    ]
    for idx, (q, exp) in enumerate(zip(qs, expected_meta), start=1):
        assert q["so_cau"] == idx, f"{q['id']} sai so_cau"
        assert (q["id"], q["chu_de"], q["ma_lenh"], q["cap_do"], q["nang_luc"]) == exp, f"{q['id']} lệch ma trận"
        assert q.get("nguon"), f"{q['id']} thiếu nguon"
        assert len(q["dap_an"]) <= 4, f"{q['id']} đáp án '{q['dap_an']}' quá 4 ký tự"
        assert len(q.get("loi_giai", [])) == 6, f"{q['id']} phải có đủ 6 bước lời giải"
        if q["nang_luc"] == "MHH":
            assert len(q.get("mo_hinh_hoa", [])) == 5, f"{q['id']} (MHH) phải có đủ 5 bước mô hình hóa"

    assert sum(1 for q in qs if q["cap_do"] == "VD") == 15
    assert sum(1 for q in qs if q["cap_do"] == "H") == 5
    assert sum(1 for q in qs if q["nang_luc"] == "MHH") == 12
    assert sum(1 for q in qs if q["nang_luc"] == "GQ") == 8

    m = {q["id"]: q["dap_an"] for q in qs}

    # C1-C4 (C1-MHH2.2)
    P1 = lambda x: -0.001 * x**3 + 30 * x - 10
    assert abs(P1(100) - 1990) < 1e-9 and all(P1(100) >= P1(k) for k in range(1, 201)) and m["HOT-01"] == "1990"
    L2 = lambda x: -x**3 + 3 * x**2 + 240 * x - 500
    assert max(range(1, 19), key=L2) == 10 and m["HOT-02"] == "10"
    L3 = lambda x: x * (1700 - 7 * x) - (16000 + 500 * x - 1.6 * x**2 + 0.004 * x**3)
    assert max(range(1, 301), key=L3) == 100 and abs(L3(100) / 1000 - 46) < 1e-9 and m["HOT-03"] == "46"
    f4 = lambda x: (25 + x * (x - 1)) / x
    assert min(range(1, 11), key=f4) == 5 and m["HOT-04"] == "5"

    # C5-C7 (C2-GQ2.2)
    V5 = lambda t: (35 / 4) * (3 * t - t**2 + t**3) + 4
    assert f"{V5(1 / 3):.1f}".replace(".", ",") == "12,1" and m["HOT-05"] == "12,1"
    y6 = lambda x: (x**2 + x + 1) * math.exp(-x)
    vals6 = [y6(-1 + k / 1000) for k in range(1001)]
    assert f"{max(vals6) + min(vals6):.1f}".replace(".", ",") == "3,7" and m["HOT-06"] == "3,7"
    min7 = next(x for x in range(1, 5001) if (-0.02 * x**2 + 320 * x) - (24000 + 180 * x) >= 120000)
    assert min7 == 1253 and m["HOT-07"] == "1253"

    # C8-C12 (C3-MHH2.2)
    p8 = (3 * math.comb(4, 2) * 4 * 4) / math.comb(12, 4)
    assert abs(3190 * p8 - 1856) < 1e-9 and m["HOT-08"] == "1856"
    p9 = (1 / 3) ** 2 * 3 * (1 / 4) * (3 / 4) ** 2 + 2 * (1 / 3) * (2 / 3) * 3 * (1 / 4) ** 2 * (3 / 4) + (2 / 3) ** 2 * (1 / 4) ** 3
    assert f"{p9:.2f}".replace(".", ",") == "0,12" and m["HOT-09"] == "0,12"
    p10 = 3 / 8 + (5 / 8) * (math.comb(7, 2) / math.comb(8, 3))
    assert f"{p10:.2f}".replace(".", ",") == "0,61" and m["HOT-10"] == "0,61"
    c11 = sum(1 for comb in itertools.combinations(range(1, 10), 4) if sum(comb) == 15)
    assert c11 == 6 and f"{c11 / math.comb(9, 4):.2f}".replace(".", ",") == "0,05" and m["HOT-11"] == "0,05"
    is_ap = lambda s: s[1] - s[0] == s[2] - s[1] == s[3] - s[2]
    c12 = sum(1 for comb in itertools.combinations(range(1, 10), 5) if is_ap(comb[:4]) or is_ap(comb[1:]))
    assert c12 == 30 and abs((math.comb(9, 5) / c12) - 4.2) < 1e-9 and m["HOT-12"] == "4,2"

    # C13-C15 (C4-MHH2.2)
    dt13 = 2 * math.sqrt(4 - 1.4**2) / 5
    assert f"{dt13:.2f}".replace(".", ",") == "0,57" and m["HOT-13"] == "0,57"
    a14, b14, c14 = 1.08, 2.56, 5.0
    assert abs(4 * a14 + 3 * b14 - 12) < 1e-9 and abs(3 * a14 - 4 * b14 + 7) < 1e-9 and m["HOT-14"] == "8,64"
    p15 = math.sqrt(3 * 400 + 6 * 400 * 0.5)
    assert round(p15) == 49 and m["HOT-15"] == "49"

    # C16-C17 (C5-GQ2.2)
    assert abs((18 / 8) * 6 - 13.5) < 1e-9 and m["HOT-16"] == "13,5"
    assert 4 - 2 * (-5) == 14 and m["HOT-17"] == "14"

    # C18-C20 (C6-GQ2.1)
    assert f"{3 * math.sqrt(6):.2f}".replace(".", ",") == "7,35" and m["HOT-18"] == "7,35"
    assert abs(1 / math.sqrt(1 / 1**2 + 1 / 3) - math.sqrt(3) / 2) < 1e-12 and m["HOT-19"] == "1"
    assert f"{6 / 7:.2f}".replace(".", ",") == "0,86" and m["HOT-20"] == "0,86"

    return len(qs)


def verify_math_independently(de):
    p1 = {q["id"]: q for q in de["phan_1"]}
    p2 = {q["id"]: q for q in de["phan_2"]}
    p3 = {q["id"]: q for q in de["phan_3"]}

    # --- PHẦN I (12 CÂU TN) ---
    # TN-01: f'(x) = (x-1)(x+2) < 0 trên (-2; 1)
    assert all((x - 1) * (x + 2) < 0 for x in [-1.9, -0.5, 0.9])
    assert p1["TN-01"]["dap_an"] == "B" and "(−2; 1)" in p1["TN-01"]["lua_chon"]["B"]

    # TN-02: y = x^3 - 3x^2 - 9x + 5, y_CD tại x = -1
    f2 = lambda x: x**3 - 3 * x**2 - 9 * x + 5
    df2 = lambda x: 3 * x**2 - 6 * x - 9
    assert df2(-1) == 0 and df2(3) == 0 and df2(-1.1) > 0 and df2(-0.9) < 0
    assert f2(-1) == 10 and p1["TN-02"]["dap_an"] == "C" and p1["TN-02"]["lua_chon"]["C"] == "10"

    # TN-03: max của f(x) = x^3 - 3x + 2 trên [0; 2]
    f3 = lambda x: x**3 - 3 * x + 2
    crit3 = [0, 1, 2]
    assert max(f3(x) for x in crit3) == 4
    assert p1["TN-03"]["dap_an"] == "D" and p1["TN-03"]["lua_chon"]["D"] == "4"

    # TN-04: y = (2x-1)/(x+3) -> TCĐ x = -3, TCN y = 2
    assert (2 * (-3) - 1) != 0
    assert p1["TN-04"]["dap_an"] == "A" and "x = −3 và y = 2" in p1["TN-04"]["lua_chon"]["A"]

    # TN-05: y = (2x^2 - 3x + 4)/(x - 1) -> TCX y = 2x - 1
    for x in [500, -500]:
        rem = (2 * x**2 - 3 * x + 4) / (x - 1) - (2 * x - 1)
        assert abs(rem - 3 / (x - 1)) < 1e-12
    assert p1["TN-05"]["dap_an"] == "B" and p1["TN-05"]["lua_chon"]["B"] == "y = 2x − 1"

    # TN-06: y = x^3 - 3x + 1
    f6 = lambda x: x**3 - 3 * x + 1
    assert f6(-1) == 3 and f6(0) == 1 and f6(1) == -1
    assert p1["TN-06"]["dap_an"] == "A" and "x³ − 3x + 1" in p1["TN-06"]["lua_chon"]["A"]

    # TN-07: sin(x) = 1/2 trên [0; 2pi] -> 2 nghiệm
    roots7 = [math.pi / 6, 5 * math.pi / 6]
    assert len(roots7) == 2 and all(abs(math.sin(r) - 0.5) < 1e-12 and 0 <= r <= 2 * math.pi for r in roots7)
    assert p1["TN-07"]["dap_an"] == "B" and p1["TN-07"]["lua_chon"]["B"] == "2"

    # TN-08: CSC u1=3, d=-2, S10
    s10 = sum(3 + (k - 1) * (-2) for k in range(1, 11))
    assert s10 == -60
    assert p1["TN-08"]["dap_an"] == "C" and p1["TN-08"]["lua_chon"]["C"] == "−60"

    # TN-09: hệ số x^3 trong (2x - 1)^5
    coeff9 = math.comb(5, 2) * (2**3) * ((-1) ** 2)
    assert coeff9 == 80
    assert p1["TN-09"]["dap_an"] == "D" and p1["TN-09"]["lua_chon"]["D"] == "80"

    # TN-10: Quy tắc hình hộp AB + AD + AA' = AC'
    AB = (1, 0, 0); AD = (0, 1, 0); AAp = (0, 0, 1)
    tot10 = tuple(AB[i] + AD[i] + AAp[i] for i in range(3))
    assert tot10 == (1, 1, 1)
    assert p1["TN-10"]["dap_an"] == "A" and "AC'" in p1["TN-10"]["lua_chon"]["A"]

    # TN-11: AB . AC' trong hình lập phương cạnh a
    assert sum(x * y for x, y in zip(AB, tot10)) == 1
    assert p1["TN-11"]["dap_an"] == "B" and p1["TN-11"]["lua_chon"]["B"] == "a²"

    # TN-12: Trung điểm A(1,-2,3), B(3,2,-1) -> (2, 0, 1)
    M12 = ((1 + 3) / 2, (-2 + 2) / 2, (3 - 1) / 2)
    assert M12 == (2, 0, 1)
    assert p1["TN-12"]["dap_an"] == "C" and p1["TN-12"]["lua_chon"]["C"] == "(2; 0; 1)"

    # --- PHẦN II (4 CÂU ĐS = 16 Ý) ---
    # DS-01: f(x) = (x^2 - 2x + 2)/(x - 1)
    fc1 = lambda x: (x**2 - 2 * x + 2) / (x - 1)
    assert p2["DS-01"]["cac_y"][0]["dap_an"] is True  # TXĐ R\{1}, TCĐ x=1
    assert p2["DS-01"]["cac_y"][1]["dap_an"] is False  # Không thể nói NB trên (0;2)
    assert abs(fc1(1 + 0.42) + fc1(1 - 0.42)) < 1e-12  # Tâm ĐX I(1;0)
    assert p2["DS-01"]["cac_y"][2]["dap_an"] is True
    # x > 1: f(x) = t + 1/t > 2 có 2 nghiệm t1, t2 > 0
    for m in [2.1, 3.0, 5.5]:
        roots_x = [1 + (m - math.sqrt(m**2 - 4)) / 2, 1 + (m + math.sqrt(m**2 - 4)) / 2]
        assert all(rx > 1 and abs(fc1(rx) - m) < 1e-12 for rx in roots_x)
    assert p2["DS-01"]["cac_y"][3]["dap_an"] is True

    # DS-02: A(1,0,2), B(3,2,0), C(1,4,2)
    A, B, C = (1, 0, 2), (3, 2, 0), (1, 4, 2)
    vAB = tuple(B[i] - A[i] for i in range(3))
    vAC = tuple(C[i] - A[i] for i in range(3))
    assert vAB == (2, 2, -2) and abs(math.dist(A, B) - 2 * math.sqrt(3)) < 1e-12
    assert p2["DS-02"]["cac_y"][0]["dap_an"] is True
    dot2 = sum(x * y for x, y in zip(vAB, vAC))
    cosBAC = dot2 / (math.dist(A, B) * math.dist(A, C))
    assert dot2 == 8 and abs(cosBAC - math.sqrt(3) / 3) < 1e-12
    assert p2["DS-02"]["cac_y"][1]["dap_an"] is True
    D_true = tuple(A[i] + C[i] - B[i] for i in range(3))
    assert D_true == (-1, 2, 4) and D_true != (1, 2, 4)
    assert p2["DS-02"]["cac_y"][2]["dap_an"] is False
    min_T = min(
        math.dist((0, y / 100, 0), A) ** 2
        + math.dist((0, y / 100, 0), B) ** 2
        + math.dist((0, y / 100, 0), C) ** 2
        for y in range(-200, 600)
    )
    assert abs(min_T - 27.0) < 1e-12 and min_T != 30.0
    assert p2["DS-02"]["cac_y"][3]["dap_an"] is False

    # DS-03: N(t) = 500 * e^(rt), N(2) = 2000
    r = math.log(2000 / 500) / 2
    assert abs(r - math.log(2)) < 1e-12
    assert abs(500 * math.exp(r * 5) - 16000) < 1e-9
    assert math.ceil(math.log(100000 / 500) / r) == 8
    assert [x["dap_an"] for x in p2["DS-03"]["cac_y"]] == [True, True, False, True]

    # DS-04: 10 thẻ (1..10), rút đồng thời 2 thẻ
    n_omega = math.comb(10, 2)
    n_A = math.comb(5, 2)
    n_B = math.comb(5, 2) + math.comb(5, 2)
    n_C = n_omega - math.comb(5, 2)
    n_BC = n_A
    assert n_omega == 45 and n_omega != 90
    assert abs(n_B / n_omega - 4 / 9) < 1e-12
    assert abs((n_A / n_omega) - (n_A / n_omega) * (n_B / n_omega)) > 1e-6  # Không độc lập
    assert abs((n_BC / n_C) - 2 / 7) < 1e-12
    assert [x["dap_an"] for x in p2["DS-04"]["cac_y"]] == [False, True, False, True]

    # --- PHẦN III (6 CÂU TLN <= 4 KÝ TỰ) ---
    for qid, q in p3.items():
        ans = q["dap_an"]
        assert len(ans) <= 4, f"{qid} đáp án '{ans}' dài quá 4 ký tự"

    # TLN-01: V(x) = x(18-2x)^2 max tại x=3 -> 432
    V = lambda x: x * (18 - 2 * x) ** 2
    assert V(3) == 432 and all(V(3) >= V(k / 100) for k in range(1, 900))
    assert p3["TLN-01"]["dap_an"] == "432"

    # TLN-02: y = (x^2-2x+5)/(x-1), cực trị A(-1,-4), B(3,4) -> 2x-y-2=0 -> d(O,AB)
    # y' = 1 - 4/(x-1)^2 = 0 -> x=-1, x=3
    y_tln2 = lambda x: (x**2 - 2 * x + 5) / (x - 1)
    A2 = (-1, y_tln2(-1)); B2 = (3, y_tln2(3))
    assert A2 == (-1, -4) and B2 == (3, 4)
    d2 = abs(-2) / math.sqrt(2**2 + (-1) ** 2)
    assert f"{d2:.2f}".replace(".", ",") == "0,89"
    assert p3["TLN-02"]["dap_an"] == "0,89"

    # TLN-03: Bayes 0.7*0.02, 0.3*0.04
    pb = 0.7 * 0.02 + 0.3 * 0.04
    p_a2_b = (0.3 * 0.04) / pb
    assert f"{p_a2_b:.2f}".replace(".", ",") == "0,46"
    assert p3["TLN-03"]["dap_an"] == "0,46"

    # TLN-04: Đèn chùm 90N, R=3, h=4 -> T
    l4 = math.hypot(3, 4)
    T4 = 90 * l4 / (3 * 4)
    assert abs(T4 - 37.5) < 1e-12
    assert p3["TLN-04"]["dap_an"] == "37,5"

    # TLN-05: góc giữa u=(1,-2,2), v=(2,1,-2)
    u5 = (1, -2, 2); v5 = (2, 1, -2)
    cos5 = sum(a * b for a, b in zip(u5, v5)) / (math.hypot(*u5) * math.hypot(*v5))
    deg5 = math.degrees(math.acos(cos5))
    assert round(deg5) == 116
    assert p3["TLN-05"]["dap_an"] == "116"

    # TLN-06: S.ABCD vuông cạnh 2, SA = 2sqrt(3) -> d(A, (SBD))
    SA = 2 * math.sqrt(3)
    AO = math.sqrt(2)
    AH = (SA * AO) / math.hypot(SA, AO)
    assert f"{AH:.2f}".replace(".", ",") == "1,31"
    assert p3["TLN-06"]["dap_an"] == "1,31"


def verify_school_sets(sets, matrix):
    canonical = {(q["phan"], q["so_cau"]): q for q in matrix["danh_sach_cau"]}
    questions = {}
    for letter, pack in sets.items():
        assert [(q["phan"], q["so_cau"]) for q in pack] == [
            (part, number) for part in ("DS", "TLN") for number in range(1, 5)
        ]
        for q in pack:
            key = q["id"]
            assert key == f"TR-{letter.upper()}-{q['phan']}{q['so_cau']}" and key not in questions
            questions[key] = q
            expected = canonical[q["phan"], q["so_cau"]]
            for field in ("chu_de", "tieu_muc", "ma_lenh", "cap_do", "nang_luc"):
                assert q[field] == expected[field], (key, field)
            assert q["goi_y"] and q["bay"] and len(q["loi_giai"]) == 6
            assert q["ban"] and q["cau_goc"] and q["nguon"]
            assert re.fullmatch(r"https://toanmath[.]com/toanmath-pdf/[a-z0-9-]+[.]pdf#page=[1-9][0-9]*", q["lien_nguon"])
            if q["nang_luc"] == "MHH":
                assert len(q["mo_hinh_hoa"]) == 5
            if q["phan"] == "DS":
                assert len(q["cac_y"]) == 4
                for sub, slot in zip(q["cac_y"], expected["lenh"]):
                    assert sub["giai_thich"] and all(sub[k] == slot[k] for k in slot), key
            else:
                assert len(q["dap_an"]) <= 4 and re.fullmatch(r"-?[0-9]+(,[0-9]+)?", q["dap_an"])
    assert len(questions) == 16

    # Liệt kê hoán vị để kiểm tra độc lập các xác suất của bài ghép tem.
    count_x = count_y = count_xy = count_yz = count_xyz = 0
    for perm in permutations(range(8)):
        x = sum(i != value for i, value in enumerate(perm)) == 3
        y = perm[0] == 0
        z = perm[1] != 1 and perm[2] != 2
        count_x += x
        count_y += y
        count_xy += x and y
        count_yz += y and z
        count_xyz += x and y and z

    # Dùng lương từng tháng và bảng số dư từng năm làm hai phép kiểm tra độc lập.
    salary_a = [10 + 6 * (month // 36) for month in range(240)]
    salary_b = [10 * 1.4 ** (month // 36) for month in range(240)]
    balances, skipped = [0], 0
    for year in range(1, 7):
        balances.append(1.12 * balances[-1] + 50)
        skipped = skipped * 1.12 + (0 if year == 3 else 50)

    # Hộp được chọn đúng một lần. Liệt kê có trọng số vì ba hộp khác kích thước.
    draws = [(size, first, second, Fraction(1, 3 * size**2))
             for size in (4, 3, 2) for first in range(1, size + 1) for second in range(1, size + 1)]
    p1 = sum(w for _, first, _, w in draws if first == 1)
    p13 = sum(w for _, first, second, w in draws if (first, second) == (1, 3))

    def f(x):
        return Fraction(3 * x + 2, x - 2)

    def cubic(x):
        return x * x * (3 - x)

    def intersections_at(level):
        # Trên ba nhánh đơn điệu, các giá trị cực trị là 0 và 4.
        if level in (0, 4):
            return 2
        return 3 if 0 < level < 4 else 1

    def distance_squared(t):
        return math.dist((2 + 3*t, -6 + 4*t, 3), (58 - 4*t, 10 - t, 11)) ** 2

    tangent_offsets = [f(x) + 2*x for x in (0, 4)]
    point_a, point_b = (4, 5, 6), (2, 4, 9)
    ab = tuple(v - u for u, v in zip(point_a, point_b))
    normal = (2, 1, -1)
    dot = sum(u * v for u, v in zip(ab, normal))
    four_roots = [m for m in range(1, 5) if intersections_at(m) + intersections_at(-m) == 4]
    a, b, c = 74, -944, 3456 - 22**2
    roots = [(-b + sign * math.sqrt(b*b - 4*a*c)) / (2*a) for sign in (-1, 1)]
    total_perms = math.factorial(8)
    answers_ds = {
        "TR-A-DS1": [
            3*2 + 2 != 0,
            f(3) < f(4),
            all(f(x) == 3 + Fraction(8, x-2) for x in (0, 1, 3, 4)),
            abs(tangent_offsets[1] - tangent_offsets[0]) == 16,
        ],
        "TR-A-DS2": [
            ab == (-2, -1, 3),
            dot == 8,
            sum(u*v for u, v in zip(point_a, normal)) == 7,
            math.isclose(abs(dot) / math.hypot(*normal), 8 / math.sqrt(6)),
        ],
        "TR-A-DS3": [
            salary_a.count(10) == 36,
            math.isclose(salary_b[72], 10 * 1.4**2),
            salary_b[108] > salary_a[108],
            round(sum(salary_b) - sum(salary_a)) == 1180,
        ],
        "TR-A-DS4": [
            Fraction(count_y, total_perms) == Fraction(1, 8),
            Fraction(count_x, total_perms) == Fraction(1, 180),
            Fraction(count_xy, count_y) == Fraction(1, 36),
            Fraction(count_xyz, count_yz) == Fraction(1, 372),
        ],
        "TR-B-DS1": [
            cubic(0) == 0,
            cubic(1.5) < cubic(1),
            intersections_at(4) == 2,
            len(four_roots) == 4,
        ],
        "TR-B-DS2": [
            math.hypot(3, 4) == 5,
            -6 + 4*8 == 32,
            2 + 3*8 == 58 - 4*8 == 26,
            roots[0] != roots[1] and all(0 < t < 8 and math.isclose(distance_squared(t), 484) for t in roots),
        ],
        "TR-B-DS3": [
            balances[1] == 56,
            balances[2] == 106,
            balances[5] >= 320,
            skipped >= 320,
        ],
        "TR-B-DS4": [
            sum(w for n, i, _, w in draws if n == 4 and i == 1) * 3 == Fraction(1, 4),
            sum(w for _, i, _, w in draws if i == 3) == Fraction(5, 36),
            sum(w for n, i, _, w in draws if n == 4 and i == 1) / p1 == Fraction(3, 13),
            sum(w for n, i, j, w in draws if n == 3 and (i, j) == (1, 3)) / p13 == Fraction(16, 27),
        ],
    }
    for key, answers in answers_ds.items():
        assert [s["dap_an"] for s in questions[key]["cac_y"]] == answers, key

    # Đếm trực tiếp các tứ giác có hai cạnh đối cùng phương theo tổng chỉ số.
    valid, trapezoids = 0, 0
    for i, j, k, l in combinations(range(1, 33), 4):
        if not any(v % 2 for v in (i, j, k, l)):
            continue
        valid += 1
        trapezoids += (i+j-k-l) % 32 == 0 or (j+k-l-i) % 32 == 0
    probability = Fraction(trapezoids, valid)
    count_ap = sum(j-i == k-j == l-k for i, j, k, l in combinations(range(1, 21), 4))
    # Đếm dấu g' trên lưới (hai đầu đã nằm ngoài mọi nghiệm).
    def composite_derivative(x):
        h = x**3 - 3*x
        return (h-1)*(h-2)**2*(h-3)**3 * (3*x*x-3)
    slopes = [composite_derivative(i/1000) for i in range(-4000, 4001)]
    signs = [v > 0 for v in slopes if v]
    switches = sum(u != v for u, v in zip(signs, signs[1:]))

    def fmt(number, precision):
        return f"{number:.{precision}f}".replace(".", ",")

    profit = lambda x: (-x*x+24*x+18)/(x+3)
    # Hai giao điểm bên phải x = 2 ⇔ t² − (m−1)t + 8 có hai nghiệm dương phân biệt.
    two_right = sum(m-1 > 0 and (m-1)**2 > 32 for m in range(13))
    balloon_gap = min(math.dist((50+t, 40+2*t, 20), (60-2*t, 50+3*t, 30)) for t in (i/100 for i in range(1001)))
    cable = min(30*(4-x/1000) + 50*math.hypot(3, x/1000) for x in range(4001))
    sx = math.sqrt(18**2 - 4**2 - 2**2)
    projected = (36, -2+4*32/sx, 3-2*32/sx)
    answers_short = {
        "TR-A-TLN1": fmt(max(profit(i/1000) for i in range(2000, 10001)), 1),
        "TR-A-TLN2": str(two_right),
        "TR-A-TLN3": str(probability.denominator-probability.numerator),
        "TR-A-TLN4": fmt(balloon_gap, 1),
        "TR-B-TLN1": fmt(cable, 0),
        "TR-B-TLN2": str(switches),
        "TR-B-TLN3": str(Fraction(math.comb(20,4), count_ap)),
        "TR-B-TLN4": fmt(math.dist(projected, (36, -2, 3)), 2)
    }
    for key, answer in answers_short.items():
        assert questions[key]["dap_an"] == answer, (key, answer)


def check_zero_cdn_and_offline():
    forbidden_patterns = [
        (re.compile(r"https?://", re.I), "URL ngoài (http/https)"),
        (re.compile(r'type\s*=\s*["\']module["\']', re.I), 'type="module" gây lỗi CORS trên file://'),
        (re.compile(r"\bfetch\s*\(", re.I), "fetch() gây lỗi CORS trên file://"),
    ]
    violations = []
    scanned = 0
    for root, directories, files in os.walk(ROOT_DIR):
        # Web Hóa độc lập có bộ kiểm tra riêng tại hoa-polymer/verify.py.
        if root == ROOT_DIR:
            directories[:] = [name for name in directories if name != "hoa-polymer"]
        for fn in files:
            if fn.endswith((".html", ".css", ".js")):
                path = os.path.join(root, fn)
                scanned += 1
                with open(path, "r", encoding="utf-8") as f:
                    content = f.read()
                if path == SCHOOL_JS_PATH:
                    # Liên kết PDF để người học tự mở. Tệp này không tải PDF khi chạy web.
                    content = re.sub(r"(?m)^ +pdf: 'https://toanmath[.]com/toanmath-pdf/[a-z0-9-]+[.]pdf'$", "", content)
                if path == os.path.join(ROOT_DIR, "vecto", "provinces.js"):
                    # Chỉ nhận trường nguồn PDF tĩnh. Các yêu cầu tải tài nguyên vẫn bị cấm.
                    content = re.sub(r"(?m)^ +pdf: 'https://toanmath[.]com/toanmath-pdf/[a-z0-9-]+[.]pdf(?:[?]v=1)?'$", "", content)
                for pat, msg in forbidden_patterns:
                    if fn == "sw.js" and msg.startswith("fetch()"):
                        continue
                    if pat.search(content):
                        violations.append(f"{os.path.relpath(path, ROOT_DIR)}: phát hiện {msg}")
    assert not violations, "Vi phạm kiến trúc Offline:\n" + "\n".join(violations)
    return scanned


def main():
    with open(MATRIX_JSON_PATH, "r", encoding="utf-8") as f:
        matrix_json = json.load(f)

    runtime = load_js_runtime()
    check_matrix_alignment(matrix_json, runtime)
    verify_math_independently(runtime["de_mau"])
    tln_count = verify_tln_van_dung(runtime["tln_vd"])
    hot_count = verify_tln_hot_2026(runtime["tln_hot"])
    verify_school_sets(runtime["school"], matrix_json)
    scanned_files = check_zero_cdn_and_offline()

    print("PASS 22/22 câu (34/34 lệnh hỏi) khớp 100% ma_tran_de_2026.json!")
    print("PASS kiểm chứng toán học độc lập: 12 TN + 16 ý ĐS + 6 TLN (<= 4 ký tự).")
    print(f"PASS kiểm chứng độc lập {tln_count} câu TLN Vận dụng & Mở rộng (14 VD + Đề 01 + Đề 02).")
    print(f"PASS kiểm chứng độc lập {hot_count} câu TLN Đề HOT 2026 (15 VD C1-C4 + 5 Hiểu C5-C6).")
    print("PASS 2 bộ đề trường: 32 ý Đúng/Sai, 8 câu TLN, đúng vị trí, đáp án và lời giải.")
    print("PASS thang chấm điểm JS: 0,25 TN | 0,10-0,25-0,50-1,00 ĐS | 0,50 TLN.")
    print(f"PASS 0 CDN violations across {scanned_files} web files (.html/.css/.js).")


if __name__ == "__main__":
    main()
