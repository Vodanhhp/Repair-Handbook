# LS MECAPION L7NH — ghi chú kỹ thuật tiếng Việt

> Phạm vi: L7NH EtherCAT, bản manual L7NH Drive 200/400 V. Mã model có nhiều mức công suất và nguồn; phải đọc đúng nhãn, không áp thông số chung cho mọi suffix.

## Nhận dạng
- Ghi đủ model L7NHA… hoặc L7NH…; phân biệt bản 200 V và 400 V.
- L7NH hỗ trợ EtherCAT, nhiều loại encoder (tùy cấu hình), rotary/direct/linear motor.
- Kiểm tra đúng motor/encoder được drive hỗ trợ và cấu hình EtherCAT CoE.

## Nhóm bảo vệ hãng công bố
LS MECAPION công bố các nhóm protection: overcurrent, overload, overvoltage, insufficient voltage, main/control power input problem, overspeed, motor cable, overheat, encoder, over-regenerative, sensor và communication problem. Mã hiển thị cụ thể phải tra bảng alarm trong đúng revision L7NH manual.

## Pan thường gặp
- **Overcurrent / motor cable:** kiểm tra U/V/W, chạm đất, đầu cos, motor cable và tải cơ.
- **Overvoltage / over-regenerative:** kiểm tra nguồn, điện trở tái sinh, tải quán tính và thời gian giảm tốc.
- **Insufficient voltage:** kiểm tra nguồn vào, contactor, cầu chì, terminal và sụt áp.
- **Encoder / sensor:** kiểm tra đúng loại encoder, connector, nguồn feedback, shielding và nhiễu.
- **EtherCAT communication:** kiểm tra link/activity, dây mạng, topology, node/CoE state và cấu hình master.
- **Overheat / overload:** kiểm tra tải, phanh, thông gió, nhiệt độ tủ và duty cycle.

## Quy trình
1. Chụp mã alarm 5-digit, LED RUN/ERR và trạng thái EtherCAT.
2. Sao lưu parameter bằng công cụ phù hợp nếu drive còn truy cập được.
3. Ngắt nguồn, chờ xả DC bus theo manual và đo xác nhận an toàn.
4. Kiểm tra nguồn, U/V/W, encoder, STO và cáp EtherCAT.
5. Kiểm tra cơ cấu tải, phanh và thông gió.
6. Chỉ reset sau khi nguyên nhân được xử lý; commissioning lại theo đúng motor code và firmware.

## An toàn
- Không thao tác terminal công suất hoặc encoder khi đang cấp nguồn.
- Không bypass STO1/STO2 hoặc tín hiệu EMG.
- Không tự đổi encoder type, motor code hoặc thông số EtherCAT để xóa alarm.
- Cẩn trọng bản 200/400 V; đo kiểm bởi người có chuyên môn.

## Nguồn
- LS MECAPION, *L7NH Drive 200/400 V Manual*, Ver. 1.8 (Korean).
- [Trang tải manual L7NH Ver.1.8 của LS MECAPION](https://lsmecapion.com/bbs/board.php?bo_table=manual&sca=Servo&wr_id=11232).
- [Trang thông số L7NH tại LS ELECTRIC Việt Nam](https://www.ls-electric.com.vn/solution/l7nh-2/)
