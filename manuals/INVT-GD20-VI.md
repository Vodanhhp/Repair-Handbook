# INVT Goodrive20 (GD20) – Ghi chú kỹ thuật tiếng Việt

> **Phạm vi:** Goodrive20 Series theo Operation Manual English V2.1. GD20-EU/GD200A là các dòng khác; không mặc định dùng chung code, parameter hoặc wiring.

## Tài liệu gốc
- INVT, **Goodrive20 Series VFD Operation Manual**, English V2.1.
- [INVT – Goodrive20 Series VFD Operation Manual V2.1 (PDF chính hãng)](https://www.invt.com/uploads/file1/20250902/GD20%20VFD%20Manual_V2.1.pdf).
- [INVT – Goodrive20 Series product page](https://www.invt.com/products/gd20-series-vfd-14). Không nhầm với GD20-EU; hai dòng có manual/revision riêng.
- PDF gốc không lưu trong repository theo quy ước dự án.

## Fault code được manual liệt kê
- OC1 / OC2 / OC3: Overcurrent during acceleration / deceleration / constant speed.
- OV1 / OV2 / OV3: Overvoltage during acceleration / deceleration / constant speed.
- UV: Bus undervoltage.
- OL1: Motor overload; OL2: VFD overload.
- OH1 / OH2: Rectifier module / inverter module overheat.
- SPI / SPO: Input / output phase loss.
- ItE: Current detection fault.

## Ghi lại lịch sử lỗi
- P07.28…P07.32: fault type gần nhất và lịch sử fault.
- P07.33: running frequency tại thời điểm fault.
- P07.35/P07.36/P07.37: output voltage/current/DC bus voltage tại thời điểm fault.
- Keypad hiển thị mã fault nhấp nháy và TRIP indicator sáng khi có fault.

## Quy trình kiểm tra
1. Ghi OC/OV/UV/OL code và thông tin fault history trước khi reset.
2. Kiểm tra nguồn vào, cầu chì và mất pha.
3. Kiểm tra tải cơ khí, motor cable, motor và nối đất.
4. Với OC: xác định giai đoạn acceleration/deceleration/constant speed; kiểm tra ramp, tải và ngắn mạch.
5. Với OV: kiểm tra nguồn, tải tái sinh và braking components theo model.
6. Với OL1/OL2: kiểm tra tải, dòng định mức motor, sizing và thông gió.
7. Nếu lỗi còn khi tách motor/cáp, chuyển sang kiểm tra drive theo quy trình hãng.

## An toàn
- Chỉ người đủ chuyên môn mới lắp đặt, vận hành và bảo trì.
- Chờ xả điện DC bus và đo xác nhận an toàn trước khi chạm mạch lực.
- Không megger qua biến tần; không vô hiệu hóa bảo vệ quá tải/quá áp.
