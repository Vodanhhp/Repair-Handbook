# Yaskawa GA500 – ghi chú tra cứu tiếng Việt

> Phạm vi: AC Drive GA500. Đối chiếu mã model, điện áp, firmware và Technical Manual tương ứng. Mã dưới đây là fault; cần phân biệt alarm/minor fault và trạng thái cảnh báo trên keypad.

## Mã fault thường gặp

| Mã | Ý nghĩa |
|---|---|
| oC | Overcurrent |
| GF | Ground fault |
| ov | Overvoltage |
| Uv1 | DC bus undervoltage |
| oL1 | Motor overload |
| oL2 | Drive overload |
| oH1 | Heatsink overheat |
| PF | Input phase loss |
| LF | Output phase loss |
| rH | Braking resistor overheat |
| rr | Dynamic braking transistor fault |
| CPFxx | Lỗi phần cứng/control circuit theo mã phụ |

## Quy trình chung

1. Ghi đúng ký tự hoa/thường của mã, fault history, tần số và trạng thái tải.
2. Với oC/GF, cô lập nguồn; kiểm tra motor, cáp U/V/W và PE. Tách cáp khỏi drive trước khi đo cách điện.
3. Với ov, xem xét nguồn cấp và năng lượng tái sinh; kiểm tra thời gian giảm tốc và hệ thống hãm đúng cấu hình.
4. Với Uv1/PF/LF, đo nguồn và kiểm tra pha/terminal/cầu chì; phân biệt mất pha đầu vào và đầu ra.
5. Với oL1/oL2/oH1, kiểm tra tải, dòng, chu kỳ làm việc, thông gió và quạt.
6. Với lỗi phần cứng CPFxx, ghi đủ mã phụ và chuyển kiểm tra theo quy trình hãng.

## Cảnh báo

Không reset lặp lại để tiếp tục chạy khi chưa tìm nguyên nhân. Điện áp DC bus còn tồn tại sau khi ngắt nguồn; tuân thủ thời gian xả và đo xác nhận. Không bypass STO, interlock hoặc bảo vệ quá tải.
