# ABB AC500 / AC500-eCo – Hướng dẫn chẩn đoán thực địa

> AC500 standard, AC500-eCo và AC500-S safety khác phần cứng, firmware và yêu cầu an toàn. Không dùng hướng dẫn sửa safety CPU thay cho CPU tiêu chuẩn.

### 1. Nhận dạng và backup
Ghi order number CPU, terminal unit, module S500, firmware, Automation Builder version và fieldbus. Lưu diagnostic buffer, CPU display, LED PWR/RUN/ERR, module diagnostics và project/boot application. Backup project, parameter, boot project và cấu hình fieldbus trước khi sửa.

### 2. CPU ERR / STOP
ABB phân loại chẩn đoán E1 fatal, E2 severe, E3 light, E4 warning; phản ứng LED/ứng dụng phụ thuộc cấu hình. Dùng PLC Browser diagshow all hoặc Automation Builder để đọc chi tiết lỗi và device phát sinh. Kiểm tra nguồn, terminal, firmware, boot application và cấu hình CPU. Nếu ERR nhấp nháy nhanh hoặc báo fatal system error, dừng thao tác tại chỗ và liên hệ ABB.

### 3. S500 I/O / terminal unit
Kiểm tra đúng module và terminal unit tương thích, vị trí lắp, nguồn UP/ZP nếu module yêu cầu. Đọc diagnostics; kiểm tra field supply, fuse, wiring và bus. Sau thay module, xác nhận đúng type/revision; không giả định mọi module hỗ trợ hot-swap.

### 4. DI/DO / analog
So field signal, channel LED, application variable và terminal measurement. Kiểm tra nguồn cảm biến, common, short circuit, fuse và output load. Analog: kiểm tra loại module, range, wiring, loop supply, scaling và channel diagnostic.

### 5. Fieldbus
Xác định đúng interface/module và protocol: PROFINET, EtherNet/IP, Modbus, CANopen hoặc serial. Kiểm tra node, IP, topology, timeout, bus termination và diagnostics remote I/O. Không thay đổi safety communication hoặc logic safety khi chưa có thẩm quyền.

### Nguồn chính hãng
- [ABB AC500 Diagnosis System](https://help.plc.abb.com/AC500_Diagnosis_System_general.html)
- [ABB AC500 System Manual](https://library.e.abb.com/public/2ec967e9ddde42739dce171949b568bb/System_Manual_V3%2C%202%2C%20en_US.pdf)
- [ABB Automation Builder](https://new.abb.com/plc/automationbuilder)

**Quy tắc:** mã lỗi/class/reset phải tra đúng CPU/firmware; không xóa diagnostic để làm mất dấu lỗi.
