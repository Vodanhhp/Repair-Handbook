# INVT Goodrive10 (GD10) – Ghi chú tra cứu tiếng Việt

> Tài liệu tóm lược để tra cứu nhanh, không thay thế manual gốc GD10 V2.9. Xác nhận đúng model, điện áp, công suất và revision trước khi thao tác.

## Tra mã lỗi

Manual hãng đặt phần xử lý lỗi tại Chapter 6, mục 6.2.3. Nhóm mã được liệt kê gồm:

| Mã | Ý nghĩa |
|---|---|
| OC1 / OC2 / OC3 | Quá dòng khi tăng tốc / giảm tốc / chạy ổn định |
| OV1 / OV2 / OV3 | Quá áp khi tăng tốc / giảm tốc / chạy ổn định |
| UV | Thấp áp DC bus |
| OL1 / OL2 | Quá tải motor / quá tải biến tần |
| OH1 / OH2 | Quá nhiệt module chỉnh lưu / nghịch lưu |
| EF / CE | Lỗi ngoài / truyền thông RS485 |
| EEP / PIDE / OL3 / LL | Lỗi EEPROM / mất phản hồi PID / quá tải điện tử / thiếu tải |

## Quy trình trước khi reset

1. Ghi lại mã lỗi, tần số, dòng, điện áp bus và điều kiện tải.
2. Đọc lịch sử tại P07.27–P07.32; dữ liệu vận hành liên quan nằm ở các tham số P07 tiếp theo.
3. Kiểm tra nguồn, motor, cáp U/V/W, tải cơ khí và thông gió theo đúng lỗi.
4. Chỉ reset sau khi đã xử lý nguyên nhân. Không reset lặp để ép máy chạy.

## An toàn

Cô lập nguồn, chờ DC bus xả và đo xác nhận hết điện. Không đo cách điện xuyên qua biến tần; phải tách drive khỏi motor/cáp trước khi megger.

**Nguồn:** INVT Goodrive10 Series VFD Manual V2.9, Chapter 6.2.3, trang in 81–82.
