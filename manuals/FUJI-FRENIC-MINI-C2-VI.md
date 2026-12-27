# Fuji Electric FRENIC-Mini (C2) – ghi chú tra cứu tiếng Việt

> Phạm vi: FRENIC-Mini C2. Xác nhận model, điện áp, ROM/revision và cấu hình motor. Không dùng mã của FRENIC-Mini đời cũ hoặc dòng FRENIC khác nếu chưa đối chiếu.

## Mã trip phổ biến

| Mã | Ý nghĩa |
|---|---|
| OC1 / OC2 / OC3 | Quá dòng khi tăng tốc / giảm tốc / chạy ổn định |
| OU1 / OU2 / OU3 | Quá áp DC link khi tăng tốc / giảm tốc / chạy ổn định |
| LU | Thấp áp DC link |
| Lin | Mất pha đầu vào |
| OPL | Mất pha đầu ra |
| OH1 | Quá nhiệt heatsink |
| OH2 | Tín hiệu báo lỗi ngoài |
| OH4 | Bảo vệ motor bằng PTC thermistor |
| OL1 / OL2 | Quá tải motor 1 / motor 2 |
| OLU | Quá tải bộ biến tần |
| dbH | Quá nhiệt điện trở hãm |
| CoF | Đứt/mất tín hiệu phản hồi PID |
| Er1 / Er2 / Er3 | Lỗi bộ nhớ / truyền thông keypad / CPU |
| Er6 / Er7 / Er8 | Lỗi trình tự vận hành / tuning / RS-485 |

## Quy trình chung

1. Phân biệt OC1/2/3 và OU1/2/3 theo đúng giai đoạn ACC, dEC hay tốc độ ổn định.
2. Ghi trip history (máy lưu bốn trip gần nhất) cùng dữ liệu vận hành.
3. Đo nguồn đầu vào, kiểm tra mất cân bằng pha, terminal, contactor và cầu chì.
4. Kiểm tra tải, ramp, dây motor và cách điện sau khi tách khỏi biến tần.
5. Với OH1/OLU kiểm tra thông gió, quạt, nhiệt độ và tải; với OPL kiểm tra cả dây và cuộn dây motor.

## Cảnh báo

Cô lập nguồn và xác nhận DC link đã xả trước khi thao tác. Không đo megger khi motor/cáp còn nối với drive. Điện trở hãm có thể nóng; không thay trị số nếu chưa đối chiếu bảng chọn của hãng.
