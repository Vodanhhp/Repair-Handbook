# Fuji Electric ALPHA7 — ghi chú kỹ thuật tiếng Việt

> ALPHA7 có các loại SX, VV, VC và nhiều amplifier/motor code. Nội dung này tập trung các chức năng và alarm chung trong tài liệu ALPHA7; phần điều khiển phải theo đúng type.

## Nhận dạng
- Ghi mã amplifier RYT…F7 và motor GYS/GYG/GYB… đầy đủ.
- Xác định SX/VV/VC type, voltage class, capacity, encoder và giao tiếp.
- Không áp sơ đồ terminal hoặc parameter của VC sang VV/SX nếu manual không xác nhận.

## Alarm hãng công bố
| Mã hiển thị | Ý nghĩa |
|---|---|
| OC1 / OC2 | Over Current |
| OS | Over Speed |
| LvC / LvP | Low Control Voltage / Power Low Voltage |
| Hv | Overvoltage |
| Et1 / Et2 | Encoder Trouble |
| EC | Encoder Communication Error |
| OL1 / OL2 / OL3 | Over Load |
| rH1 / rH2 | Regenerative Resistor Overheat |
| rH3 | Regenerative Transistor Error |
| oF | Deviation Overflow |
| AH / EH | Amplifier / Encoder Overheat |
| dL1 / dL2 / dL3 | Absolute Data Lost |

## Pan và khoanh vùng
- **OC1/OC2:** kiểm tra U/V/W, chạm đất/ngắn mạch, motor cable, tải kẹt và amplifier.
- **Hv:** đo nguồn đúng voltage class; kiểm tra tải tái sinh, điện trở và giảm tốc.
- **Et1/Et2/EC:** kiểm tra connector encoder, tuyến cáp, nhiễu, tiếp địa và tương thích motor-amplifier.
- **OL1/OL2/OL3:** kiểm tra tải, phanh, ma sát, duty cycle và công suất.
- **rH1/rH2/rH3:** kiểm tra điện trở tái sinh, wiring, thông gió và chu kỳ giảm tốc.
- **oF:** kiểm tra lệnh vị trí, feedback, tải kẹt, profile và độ ổn định vòng điều khiển.
- **AH/EH:** kiểm tra nhiệt độ tủ, quạt, khe gió và motor/encoder.

## Trình tự kiểm tra
1. Chụp mã alarm, ghi type SX/VV/VC và model amplifier.
2. Đọc alarm history/monitor; không reset liên tục.
3. Cô lập nguồn và xác nhận DC bus an toàn.
4. Kiểm tra nguồn, PE, U/V/W, encoder và mạch tái sinh.
5. Kiểm tra cơ cấu, phanh và tải.
6. Backup parameter trước khi dùng loader/auto tuning; thử máy có kiểm soát.

## An toàn
- Không cắm/rút connector khi drive đang có điện.
- Không megger qua amplifier; tách cáp/motor theo quy trình hãng.
- Không tăng ngưỡng overload, bỏ qua interlock hoặc thay điện trở tái sinh tùy ý.
- STO và các chức năng safety phải giữ đúng thiết kế máy.

## Nguồn
- Fuji Electric, *ALPHA7 SX/VV/VC User's Manuals* và *ALPHA7 Instruction Manual*.
- [Fuji Electric ALPHA7 official download page](https://www.fujielectric.com/products/drives_inverters/servo/product_series/alpha7_download_pr.html). Chọn đúng VC/VV/SX, điện áp và revision; PDF OEM không lưu trong repository.
- [Trang download chính thức Fuji Electric](https://www.fujielectric.com/products/drives_inverters/servo/product_series/alpha7_download_pr.html)
