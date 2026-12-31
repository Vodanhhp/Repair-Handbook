# Inovance SV660N — ghi chú kỹ thuật tiếng Việt

> Tài liệu nền: *SV660N Series Servo Drive Troubleshooting Guide*, data code 19011908B00 (2023-04) và *Commissioning Guide*, data code 19011433. Kiểm tra bản mới hơn trên cổng Inovance trước khi sửa thiết bị khác revision.

## 1. Nhận dạng
- SV660N hỗ trợ EtherCAT; dải công suất 50 W–7.5 kW theo tài liệu dòng.
- Phối hợp motor MS1; một số cấu hình dùng encoder absolute 23-bit single/multi-turn.
- Ghi đủ mã drive, motor, suffix (-NS nếu có), voltage class và firmware.

## 2. Cách đọc lỗi
- Fault/warning chia thành 3 cấp; có lỗi không reset được cho đến khi sửa nguyên nhân.
- Drive lưu lịch sử lỗi và một số giá trị trạng thái. Đọc H0b.34 để xác định fault/warning code dạng hexadecimal.
- H0d.01 là Fault reset; FunIN.2 có thể được gán ALM-RST theo cấu hình.

## 3. Mã lỗi đã đối chiếu
| Mã | Ý nghĩa |
|---|---|
| E740.2 | Absolute encoder error – lỗi truyền thông phía RX encoder |
| E108.0 | Parameter write error |
| E108.1 | Parameter read error |
| E108.2 | Invalid check on data written in EEPROM |
| E902.3 | Invalid position comparison target – giá trị H19 sau electronic gear vượt giới hạn |
| E909.0 | Motor overload warning |
| E920.0 | Regenerative resistor overloaded |
| E922.0 | External regenerative resistor resistance too small |

## 4. Hướng chẩn đoán
- **E740.2:** kiểm tra H00.00 motor code, cáp/connector encoder, tiếp địa và nhiễu.
- **E108.x:** backup parameter; xác minh ghi/đọc EEPROM sau power cycle có kiểm soát. Nếu lặp lại, liên hệ hãng.
- **E902.3:** kiểm tra target position trong group H19 và electronic gear ratio; tính lại giới hạn số.
- **E909.0:** kiểm tra tích lũy nhiệt motor, tải cơ, phanh và duty cycle.
- **E920.0/E922.0:** kiểm tra điện trở tái sinh, trị số tối thiểu, wiring và chu kỳ giảm tốc.

## 5. An toàn
- Ngắt nguồn, chờ xả DC bus theo đúng hướng dẫn; không thao tác terminal công suất khi còn điện.
- Không reset lặp lại khi chưa xử lý nguyên nhân.
- Không dùng lệnh ALM-RST như cách bỏ qua liên động hoặc lỗi bảo vệ.
- Không thay đổi electronic gear hoặc motor code khi servo đang enable.

## 6. Nguồn
- Inovance, *SV660N Series Servo Drive Troubleshooting Guide*, Data Code 19011908, revision B00 (04/2023): yêu cầu tải đúng tài liệu tại [cổng Downloads chính thức Inovance](https://www.inovance.eu/south-korea/downloads); trang có thể yêu cầu đăng nhập hoặc liên hệ hãng để cấp đúng guide.
- Inovance, *SV660N Series Servo Drive Commissioning Guide*, Data Code 19011433: tra tại [SV660N official product/download page](https://www.inovance.eu/south-korea/products/servo-drives-motors/sv660-servo-drives).
- Không lưu PDF OEM trong repository. Bản dịch Troubleshooting Guide tiếng Việt là tài liệu chọn lọc theo trang và vẫn cần kiểm định bảng mã/giá trị trước khi dùng làm quy trình sửa chữa.
