# DSE – Bộ điều khiển tổ máy phát điện

## Tài liệu hãng
- [DSE6110 MKIII / DSE6120 MKIII downloads](https://www.deepseaelectronics.com/genset/manual-auto-start-control-modules/dse6110-mkiii/downloads)
- [DSE7410 / DSE7420 downloads](https://www.deepseaelectronics.com/genset/manual-auto-start-control-modules/dse7410/downloads)
- [DSE Document Hub](https://www.deepseaelectronics.com/documenthub)

Các trang tải có Operator Manual, Installation Instructions, Typical Wiring Diagram và Software Manual theo từng model.

## Không phát lệnh đề / Fail to Start
1. Ghi đúng mã module, firmware, alarm và event log.
2. Kiểm tra nguồn DC tại module khi có lệnh đề.
3. Kiểm tra remote start, E-stop, interlock và input bảo vệ.
4. So sánh output module với relay trung gian, dây và solenoid theo wiring diagram.
5. Backup file cấu hình trước mọi thay đổi.

## Báo lỗi sensor không đúng thực tế
1. Đo độc lập thông số thật bằng thiết bị phù hợp.
2. Xác định đúng mã sender và đặc tuyến điện trở/điện áp.
3. Đo tín hiệu tại sensor và terminal module.
4. Kiểm tra dây, mass, nguồn DC, input type và sender curve.
5. Chỉ thay module khi đã chứng minh sensor và dây tốt.

## An toàn
Không bypass E-stop, low oil pressure, high temperature hoặc overspeed. DSE chỉ là bộ điều khiển; cần phân biệt lỗi input/sensor, lỗi điều khiển và lỗi cơ khí/điện của tổ máy.
