# KEYENCE KV Series – Hướng dẫn chẩn đoán thực địa

> Phạm vi KV-8000/KV-7000/KV-5000/KV Nano. Mã lỗi, device memory, unit và chức năng thay đổi theo đời CPU; phải mở manual theo model.

### 1. Nhận dạng và lưu bằng chứng
Ghi mã CPU, unit mở rộng, firmware, KV STUDIO version và project version. Chụp RUN/ERR, unit LED và thông báo nguyên văn. Lưu Error History, CPU/Unit diagnostics, program location và trạng thái I/O trước khi clear.

### 2. CPU ERR / không RUN
Đọc error detail trong KV STUDIO, phân biệt lỗi syntax/program, parameter, memory, module và nguồn. Kiểm tra nguồn CPU khi tải field đóng, terminal, fuse và module mở rộng. So project CPU type, unit configuration và firmware; không tải project đời KV khác. Nếu lỗi còn sau khi loại trừ nguồn/cấu hình, lưu file chẩn đoán để chuyển KEYENCE.

### 3. DI/DO
So sensor, input LED, device monitor và điều kiện logic. Xác nhận common, sink/source, nguồn field, cực tính và filter. Với output, đối chiếu output monitor, LED, điện áp terminal, tải và relay trung gian. Không force output khi chưa cô lập cơ cấu nguy hiểm.

### 4. Expansion / high-speed / positioning
Đối chiếu unit model, thứ tự lắp, unit configuration và revision. Đọc unit error/diagnostics; kiểm tra nguồn, connector, bus và wiring. Với positioning/high-speed, kiểm tra limit, pulse mode, wiring driver, parameter range và servo ready theo manual module.

### 5. Ethernet / serial
Kiểm tra IP/subnet, node, port, link, protocol enable, station và connection status. Serial: xác nhận baud/parity/stop, RS-485 A/B, common và termination. Modbus: đối chiếu function code, register address, offset, word order và timeout theo thiết bị slave.

### 6. Analog
Xác định mã analog unit, loại input/output, range, channel enable và wiring. So raw value với giá trị đo tại terminal; rà scaling và broken-wire nếu module hỗ trợ. Không dùng thông số của KV-AD/DA unit khác model.

### Nguồn chính hãng
- [KEYENCE KV PLC User Manuals và error code lists](https://www.keyence.com/support/user/controls/plc/manual/building/)
- [KEYENCE PLC product information](https://www.keyence.com/products/controls/plc/)

**Quy tắc:** không ghi mã lỗi cụ thể nếu chưa xác nhận đúng CPU và manual tương ứng.
