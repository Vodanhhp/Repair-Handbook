# INVT Goodrive350 (GD350) – Ghi chú tra cứu tiếng Việt

> Tóm lược tra cứu theo Goodrive350 Series VFD Manual V1.1. GD350 IP54/IP55/IP65 và các suffix khác có thể khác phần cứng, firmware và phụ kiện; phải đọc đúng nhãn máy.

## Mã lỗi trong nhóm P07

| Mã | Ý nghĩa |
|---|---|
| OUt1 / OUt2 / OUt3 | Bảo vệ pha U / V / W của tầng công suất |
| OC1 / OC2 / OC3 | Quá dòng khi tăng tốc / giảm tốc / chạy ổn định |
| OV1 / OV2 / OV3 | Quá áp khi tăng tốc / giảm tốc / chạy ổn định |
| UV | Thấp áp DC bus |
| OL1 / OL2 | Quá tải motor / quá tải biến tần |
| SPI / SPO | Mất pha đầu vào / đầu ra |
| OH1 / OH2 | Quá nhiệt module chỉnh lưu / nghịch lưu |
| CE / ItE / tE | Lỗi truyền thông / phát hiện dòng / autotuning motor |
| bCE / PIDE / EEP | Lỗi bộ hãm / phản hồi PID / EEPROM |
| ETH1 / ETH2 | Lỗi chạm đất theo nhóm fault list |
| dEu / STo / LL | Sai lệch tốc độ / tự tuning không phù hợp / thiếu tải |
| ENC1O / ENC1D / ENC1Z | Lỗi encoder theo nhóm fault list |

Tra loại lỗi hiện tại và lịch sử ở P07.27–P07.32; dùng các tham số P07 tiếp theo để xem dữ liệu tại thời điểm lỗi.

## Một số hướng khoanh vùng

- **SPO:** kiểm tra đủ ba pha trên toàn tuyến U/V/W, gồm reactor và contactor trung gian; không chỉ đo đầu ra drive khi không tải.
- **ItE:** kiểm tra connector, bụi bẩn và mạch phát hiện dòng theo quy trình dịch vụ; không kết luận cảm biến dòng hỏng chỉ từ mã.
- **OC / OV:** ghi giai đoạn phát sinh, dòng, bus voltage và trạng thái tải; kiểm tra motor, cáp, quán tính và mạch hãm.

## An toàn

Cô lập nguồn và xác nhận DC bus hết điện. Không megger xuyên qua biến tần, không bỏ nối đất PE và không vô hiệu bảo vệ để ép chạy.

**Nguồn:** INVT Goodrive350 Series VFD Manual V1.1, bảng loại lỗi P07.27–P07.32.
