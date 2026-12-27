# Siemens SIMATIC S7-1200 / S7-1500 – Hướng dẫn chẩn đoán thực địa

> **Loại tài liệu:** hướng dẫn tra cứu và khoanh vùng sự cố, không phải bản dịch toàn văn System Manual. Nội dung dưới đây chỉ áp dụng ở mức nguyên tắc chung; tên menu, LED, mã sự kiện và giới hạn kỹ thuật phải đối chiếu đúng mã CPU, firmware và phiên bản TIA Portal.

## 1. Nhận dạng trước khi thao tác
Ghi order number (MLFB), CPU, firmware, module tín hiệu, module truyền thông, nguồn 24 VDC, cấu hình mạng và phiên bản TIA Portal. Chụp trạng thái LED trước khi reset. Phân biệt S7-1200 với S7-1500; không lấy sơ đồ chân, thông số module hoặc mã chẩn đoán của dòng này áp cho S7-300/400.

## 2. Thu thập dữ liệu lỗi
Trong TIA Portal, kết nối đúng CPU và đọc **Online & diagnostics**, **Diagnostic buffer**, trạng thái RUN/STOP, thông tin module và lỗi kênh. Lưu bản project đang chạy và upload/backup trước khi thay đổi. Ghi thời điểm lỗi, chế độ máy, thao tác ngay trước khi lỗi xuất hiện và các giá trị process liên quan. Không xóa diagnostic buffer trước khi lưu bằng chứng.

## 3. CPU STOP, ERROR hoặc khởi động lặp
- Kiểm tra nguồn 24 VDC tại CPU trong lúc khởi động và khi tải đóng; đo sụt áp tại đầu cực, không chỉ đo nguồn không tải.
- Đọc sự kiện đầu tiên trong Diagnostic buffer; phân biệt lỗi cấu hình, lỗi chương trình, lỗi module, lỗi bộ nhớ và lỗi nguồn.
- Kiểm tra thẻ nhớ đúng chủng loại, tình trạng tiếp xúc và trạng thái bảo vệ; không tự ý format.
- So sánh cấu hình phần cứng trong project với order number/firmware thực tế. Kiểm tra module thay thế có đúng mã và revision không.
- Nếu nghi lỗi chương trình, xác định block/OB và điều kiện phát sinh; không download project cũ khi chưa xác nhận phiên bản backup.

## 4. SF/BF, PROFINET hoặc mất remote I/O
Kiểm tra nguồn trạm ET 200 và module trước. Đối chiếu **PROFINET device name**, IP/subnet, topology, cổng switch, cáp và trạng thái link. Xác nhận tên thiết bị được gán đúng với cấu hình project; kiểm tra GSDML và mã module. Nếu chỉ một kênh lỗi, đọc channel diagnostics thay vì thay cả trạm. Với mạng có nhiều thiết bị trùng IP/tên, cô lập từng nhánh có kiểm soát để tìm thiết bị xung đột.

## 5. Ngõ vào/ra không đúng
So sánh trạng thái trong PLC tag/monitor với LED module và tín hiệu thực tế tại terminal. Kiểm tra nguồn field, common, kiểu PNP/NPN, relay/transistor, cực tính và dây hồi. Với analog, xác định đúng loại kênh (0–10 V, 4–20 mA, RTD, thermocouple), dải đo, kiểu đấu dây và cấu hình channel; kiểm tra đứt dây, shield, mass và scaling. Không force output khi cơ cấu máy chưa được cô lập an toàn.

## 6. Truyền thông và chương trình
Phân biệt PROFINET, PROFIBUS, Modbus TCP/RTU hay giao thức qua module riêng. Kiểm tra đúng địa chỉ, subnet, baud/parity, termination, station/device name, connection resource và vùng dữ liệu trao đổi. Với lỗi chu kỳ/watchdog, ghi cycle time, tải CPU và task/OB liên quan; không tăng watchdog để che lỗi xử lý quá thời gian.

## 7. An toàn và phục hồi
Đưa máy về trạng thái an toàn, khóa nguồn cơ cấu chấp hành trước khi thử I/O. Không bypass interlock, safety relay hoặc safety PLC. Sau sửa chữa, kiểm tra lại toàn bộ I/O, truyền thông, trình tự liên động và chức năng dừng khẩn cấp; lưu project, firmware và nhật ký trước/sau.

**Nguồn hãng:** [Siemens Industry Online Support – tài liệu SIMATIC](https://support.industry.siemens.com/). Chọn đúng S7-1200/S7-1500, mã CPU và firmware để tải System Manual, CPU Manual và manual module.
