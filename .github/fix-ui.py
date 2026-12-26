#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sua cac cho sai trong index.html (idempotent: chay nhieu lan van cho cung ket qua)."""
import io

PATH = "index.html"

REPLACEMENTS = [
    # 1. The manual is fully translated now (7 chapters) -> update note, label, status.
    (
        "note:'Bản gốc tiếng Bồ Đào Nha (in kèm tiếng Anh). Đã dịch tiếng Việt: bảng thuật ngữ, "
        "Chương I (an toàn), Chương II (hệ thống), Chương VI mục 8–10 (mài dao), Chương VII "
        "(bảo trì, kiểm tra, dữ liệu kỹ thuật). Chưa dịch: Chương III, IV, V và phần còn lại của Chương VI.',"
        "act:'D8002S-ban-dich-tieng-Viet.html',actLabel:'Mở bản dịch tiếng Việt',status:'Đã dịch 1 phần'",
        "note:'Bản gốc tiếng Bồ Đào Nha (in kèm tiếng Anh). Đã dịch đủ 7 chương (I–VII) sang tiếng Việt, "
        "kèm bảng thuật ngữ và bảng từ khóa gốc của từng chương. Bản dịch mở ở trang riêng.',"
        "act:'D8002S-ban-dich-tieng-Viet.html',actLabel:'Mở bản dịch tiếng Việt (7 chương)',status:'Đã dịch đủ 7 chương'",
    ),
    # 2. Footer: bo nhan "Demo 0.1".
    ("'<div class=\"foot\">Demo 0.1 · '", "'<div class=\"foot\">Sổ tay 247 · '"),
    # 3. So trang PDF dung so trang PDF (khong tron so trang in).
    #    Chapter I: trang in 6 -> PDF 11-12; trang in 12 (muc 1.7.10) -> PDF 17-18; trang in 13 (muc 1.8) -> PDF 18.
    (
        "Chapter I, PDF tr. 6–7 và tr. 13",
        "Chapter I, mục 1.7.6 (PDF tr. 11–12) và mục 1.8 (PDF tr. 18)",
    ),
    ("Chapter I, PDF tr. 6–7", "Chapter I, mục 1.7.6 (PDF tr. 11–12)"),
    ("Chapter I, PDF tr. 12", "Chapter I, mục 1.7.10 (PDF tr. 17–18)"),
    ("Chapter I, PDF tr. 17–18", "Chapter I, mục 1.7.10 (PDF tr. 17–18)"),
    #    Chapter VII: PDF = trang in + 193.
    ("Chapter VII, PDF tr. 4–5", "Chapter VII, mục 1.2–1.3 (PDF tr. 197–199)"),
    ("Chapter VII, PDF tr. 3–4", "Chapter VII, mục 1.1 (PDF tr. 196–197)"),
    # 4. Bo doan ghi chu thua trong nguon cua pan benh knife-size-not-reset.
    ("PDF tr. 112–113 (PDF pages 113–114)", "PDF tr. 112–113"),
]


def main():
    with io.open(PATH, "r", encoding="utf-8") as f:
        html = f.read()
    changed = 0
    for old, new in REPLACEMENTS:
        n = html.count(old)
        if n:
            html = html.replace(old, new)
            changed += n
            print("replaced %d: %s" % (n, old[:70]))
    if changed:
        with io.open(PATH, "w", encoding="utf-8", newline="") as f:
            f.write(html)
    print("total replacements:", changed)


if __name__ == "__main__":
    main()
