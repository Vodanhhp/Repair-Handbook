# SANYO DENKI SANMOTION R 3E — ghi chú kỹ thuật tiếng Việt (linear motor)

> Phạm vi: SANMOTION R 3E Type S, AC 200 V, analog/pulse, linear motor theo manual M0010973C. Không áp dụng cho rotary motor, EtherCAT variant, SANMOTION R ADVANCED MODEL hoặc SANMOTION G.

## Nhận dạng
- Ghi model amplifier và motor, điện áp, công suất và loại feedback.
- Manual đang lưu là bản cho linear motor; nếu máy dùng rotary motor phải lấy manual đúng mã RS3_…A_ trước khi thao tác.
- Kiểm tra giao diện lệnh và loại encoder trước khi đối chiếu wiring.

## Nội dung manual phục vụ sửa chữa
Manual R 3E M0010973C bao gồm: specifications, installation, wiring, operation, servo tuning, digital operator, maintenance/troubleshooting, STO, lựa chọn linear motor và regenerative resistor.

## Nhóm pan thường gặp cần khoanh vùng
- Alarm overcurrent / power module: kiểm tra U/V/W, chạm đất, motor cable, tải và amplifier.
- Alarm overvoltage / regeneration: kiểm tra nguồn, regenerative resistor, tải quán tính và giảm tốc.
- Overload: kiểm tra tải, phanh, ma sát, motor sizing và duty cycle.
- Encoder / feedback: kiểm tra connector, cáp, loại encoder và tiếp địa.
- Vibration / positioning: kiểm tra nền máy, coupling, tải, inertia và tuning.
- EtherCAT/command communication (chỉ với đúng biến thể có giao tiếp tương ứng): kiểm tra trạng thái link và cấu hình master.

> Không gán số alarm chung cho toàn bộ SANMOTION R; phải tra alarm code theo amplifier type và revision cụ thể.

## Quy trình
1. Ghi model amplifier, motor, mã alarm và trạng thái hiển thị.
2. Kiểm tra cơ khí, nguồn, cáp motor/encoder và regenerative resistor theo sơ đồ đúng model.
3. Cô lập nguồn và xác nhận DC bus an toàn trước khi tháo dây.
4. Sao lưu parameter; xem monitor trước khi tuning.
5. Tuning theo trình tự manual, tải được cố định và hành trình an toàn.
6. Xác nhận STO, phanh và liên động trước khi đưa máy về sản xuất.

## An toàn
- Ngắt nguồn và xác nhận hết điện trước khi chạm terminal.
- Không tráo dây motor, không tháo encoder đang có điện.
- Điện trở tái sinh và heatsink có thể nóng.
- Không bypass STO hoặc interlock; không tuning khi tải có nguy cơ rơi/va chạm.

## Nguồn
- SANYO DENKI, *SANMOTION R 3E Model Instruction Manual*, M0010973C.
- [Manual M0010973C – PDF chính hãng, Type S / AC 200 V / linear motor](https://products.sanyodenki.com/info/unauth/sanmotion/manual/en/SANMOTION_R_3E_M0010973C.pdf).
- [Trang tải SANMOTION R 3E chính hãng](https://products.sanyodenki.com/info/download/en/sanmotion/manuals/sanmotion_r_3e.html). Phải chọn đúng amplifier/rotary/linear/voltage variant; không dùng M0010973C cho rotary motor.
