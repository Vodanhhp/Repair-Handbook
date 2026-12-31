# INVT Goodrive20 (GD20) – Bảng mã lỗi và ghi chú sửa chữa

> **Phạm vi chính xác:** Goodrive20 Series theo *Goodrive20 Series VFD Operation Manual* English V2.1, Chapter 6.2.3, trang in 111–117. Không áp dụng tự động cho GD20-EU, GD10, GD200A hoặc firmware/revision khác.

## Tài liệu OEM

- [Goodrive20 Series VFD Operation Manual V2.1 – PDF chính hãng](https://www.invt.com/uploads/file1/20250902/GD20%20VFD%20Manual_V2.1.pdf).
- [INVT Goodrive20 Series product page](https://www.invt.com/products/gd20-series-vfd-14).
- PDF OEM không được lưu trong repository.

## Bảng mã theo manual V2.1

| Mã hiển thị | Ý nghĩa theo manual | Vùng kiểm tra chính |
|---|---|---|
| OUt1 / OUt2 / OUt3 | Bảo vệ pha U / V / W của module inverter | ACC quá nhanh, IGBT/power unit, dây driving, nối đất, nhiễu |
| OC1 / OC2 / OC3 | Quá dòng khi tăng tốc / giảm tốc / chạy ổn định | Ramp, nguồn, tải, motor/cáp, mất pha đầu ra, nhiễu |
| OV1 / OV2 / OV3 | Quá áp khi tăng tốc / giảm tốc / chạy ổn định | Nguồn vào, năng lượng tái sinh, braking components, DEC time |
| UV | Thấp áp DC bus | Nguồn vào và sụt áp |
| OL1 / OL2 | Quá tải motor / quá tải VFD | Dòng định mức motor, tải, ACC time, sizing drive, nguồn |
| SPI / SPO | Mất pha nguồn vào / mất pha đầu ra | R/S/T đầu vào / U/V/W, motor và cáp |
| OH1 / OH2 | Quá nhiệt module chỉnh lưu / module inverter | OH1 có nêu quạt, đường gió, nhiệt độ môi trường và thời gian quá tải; OH2 trong bảng chỉ có tên lỗi, cần kiểm tra theo đúng frame và liên hệ hãng nếu còn lỗi |
| EF | Lỗi ngoài | Terminal SI và thiết bị ngoại vi được gán chức năng External Fault |
| CE | Lỗi truyền thông RS-485 | Baud rate, địa chỉ, dây, cực tính và nhiễu |
| ItE | Lỗi phát hiện dòng | Connector control panel, mạch khuếch đại/current detection |
| tE | Lỗi autotuning motor | Công suất motor, thông số nameplate, tải khi autotuning, kết nối và giới hạn tần số |
| EEP | Lỗi thao tác EEPROM | Đọc/ghi tham số, EEPROM và main control panel |
| PIDE | Mất tín hiệu phản hồi PID | Tín hiệu feedback và nguồn cảm biến |
| bCE | Lỗi braking unit | Mạch hãm/power device và điện trở hãm ngoài |
| END | Đạt giới hạn thời gian chạy nội bộ | Thời gian chạy cài đặt; liên hệ nhà cung cấp để xác nhận chính sách |
| OL3 | Cảnh báo quá tải điện tử | Tải và ngưỡng overload pre-alarm |
| PCE | Lỗi truyền thông keypad | Connector/cáp keypad, chiều dài cáp, nhiễu và mạch truyền thông |
| UPE / DNE | Lỗi upload / download tham số qua keypad | Kết nối keypad, nhiễu và dữ liệu lưu trong keypad |
| ETH1 / ETH2 | Lỗi ngắn mạch chạm đất | Motor/cáp ngõ ra, current detection và thông số công suất motor P2 |
| dEu | Lỗi sai lệch tốc độ | Tải nặng/stall và control parameters |
| STo | Lỗi maladjustment | Tham số synchronous motor, kết quả autotuning, kết nối motor |
| LL | Cảnh báo thiếu tải điện tử | Tải và ngưỡng underload pre-alarm |
| PoFF | Trạng thái mất nguồn hệ thống | Manual xếp trong mục “Other states”, không phải mã fault thông thường; kiểm tra nguồn/DC voltage |

**Lưu ý:** các mã trong bảng là mã của Goodrive20 V2.1. Không dùng chúng làm mã chung cho biến tần hãng khác. Với OH2, không tự chuyển nguyên nhân của OH1 sang OH2 vì manual V2.1 không liệt kê bước xử lý riêng trong bảng.

## Đọc lịch sử lỗi trước khi reset

- **P07.27:** loại lỗi hiện tại.
- **P07.28–P07.32:** loại của năm lỗi trước đó.
- **P07.33–P07.40:** dữ liệu tại lỗi hiện tại (tần số, tần số tham chiếu ramp, điện áp/dòng ngõ ra, DC bus, nhiệt độ, trạng thái terminal vào/ra).
- **P07.41–P07.48:** dữ liệu tại lỗi gần nhất trước lỗi hiện tại.
- **P07.49–P07.56:** dữ liệu tại lỗi liền trước nữa.

Manual nêu các nhóm P07 này để xác nhận trạng thái thực tế tại thời điểm fault. Hãy ghi lại trước khi nhấn STOP/RST hoặc power-cycle.

## Trình tự xử lý

1. Ghi nguyên văn mã, thời điểm phát sinh, tần số, dòng, bus voltage và giai đoạn ACC/DEC/chạy ổn định.
2. Đọc P07.27–P07.56 để lưu lại dữ liệu lỗi.
3. Kiểm tra nguồn vào, tải cơ khí, motor/cáp và terminal theo đúng nhánh lỗi.
4. Với lỗi ngõ ra, tách motor/cáp khỏi drive trước khi đo cách điện; không megger xuyên qua biến tần.
5. Với lỗi truyền thông, đối chiếu baud rate, địa chỉ và wiring.
6. Chỉ reset sau khi đã loại trừ nguyên nhân. Nếu không tìm được nguyên nhân, manual yêu cầu liên hệ INVT.

## An toàn

- Chỉ thợ điện đủ chuyên môn mới bảo trì biến tần.
- Cô lập nguồn, chờ thời gian xả được ghi trên nhãn và đo xác nhận DC bus trước khi chạm mạch.
- Không megger xuyên qua drive.
- Không đóng/cắt contactor đầu ra khi drive đang phát PWM.
- Không bypass bảo vệ, không tăng ngưỡng overload để che tải vượt định mức.
