# Panasonic FP Series – Hướng dẫn chẩn đoán thực địa

> Phạm vi FP0H/FP-XH/FP7/FP-X. Tài liệu tham chiếu chi tiết bên dưới là FP0H; không dùng system register, error code hoặc terminal của FP0H cho các dòng FP khác.

### 1. Nhận dạng
Ghi mã CPU, loại output PNP/NPN, expansion, communication cassette, firmware và phiên bản FPWIN GR/Pro. Lưu Status Display, self-diagnostic code, operation/positioning/network error và program location trước khi clear. Backup program, system register, data register, comment và parameter.

### 2. ERR/ALM và self-diagnostic
FP0H Basic User Manual hướng dẫn đọc self-diagnostic code bằng programming tool. Syntax error (mã 1–9) cần chuyển PROG và dùng total-check để tìm vị trí lỗi. Với operation error code 45, manual hướng dẫn kiểm tra địa chỉ trong DT90017/DT90018 trước khi hủy lỗi. Không power-cycle hoặc clear log trước khi lưu mã và dữ liệu; một số thao tác có thể xóa operation memory.

### 3. DI/DO
So LED input/output với monitor trong FPWIN và điện áp tại terminal. Nếu output LED ON, kiểm tra terminal, tải và nguồn; nếu điện áp tải đúng mà tải không hoạt động, kiểm tra tải. Nếu output monitor ON nhưng LED không sáng, kiểm tra trùng output hoặc phần cứng output. Nếu input LED OFF, kiểm tra dây, nguồn sensor và điện áp tại terminal. Chỉ Force I/O trong chế độ thử nghiệm an toàn; manual cảnh báo Force Cancel có thể xóa chương trình đã lưu trong PLC.

### 4. Positioning / pulse
Kiểm tra Servo ON, nguồn servo amplifier, dây pulse, CW/CCW hoặc Pulse/Sign mode. Đọc positioning error detail và kiểm tra parameter range, startup/target speed, acceleration/deceleration, limit input. Không lấy giá trị tốc độ/system register FP0H áp sang FP-XH/FP7.

### 5. Ethernet / COM
Xác định built-in Ethernet hay communication cassette/module. Kiểm tra IP, node, MEWTOCOL/Modbus, baud/parity, timeout và network error detail. Đối chiếu đúng manual truyền thông và CPU.

### Nguồn chính hãng
- [FP0H CPU Basic User's Manual WUME-FP0HBAS-15](https://industry.panasonic.eu/storage/download-files/import/mn_fp0h_cpu_basic_pid_en.pdf)
- [FP0H Product & Manual List](https://industry.panasonic.eu/products/automation-devices-solutions/programmable-logic-controllers-plc/fp-series-plcs/plc-fp0h)
- [Panasonic Industry Downloads](https://industrial.panasonic.com/ww/downloads)

**Quy tắc:** mã lỗi chỉ ghi tick xanh khi trùng manual/CPU nêu rõ; pan suy từ triệu chứng giữ tick vàng.
