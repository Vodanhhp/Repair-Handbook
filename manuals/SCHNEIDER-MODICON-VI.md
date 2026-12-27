# Schneider Modicon M221 / M241 / M251 / M340 – Hướng dẫn chẩn đoán thực địa

> **Loại tài liệu:** hướng dẫn khoanh vùng sự cố, không phải bản dịch toàn văn manual. M221, M241/M251 và M340 không dùng chung toàn bộ project, firmware, phần mềm hoặc mã chẩn đoán.

## 1. Nhận dạng hệ thống
Ghi reference CPU, firmware, mã nguồn, module mở rộng, module truyền thông và phần mềm. M221 thường cấu hình bằng EcoStruxure Machine Expert – Basic; M241/M251 và M340 dùng công cụ phù hợp theo dòng và phiên bản (Machine Expert/Control Expert). Xác nhận chính xác model trước khi mở project. Upload và lưu application, parameter, cấu hình mạng và bản backup trước khi transfer.

## 2. ERR/STOP hoặc controller không RUN
Ghi LED PWR/RUN/ERR/STAT và trạng thái module. Đọc controller diagnostics/event log, ghi lỗi đầu tiên, timestamp và detail. Kiểm tra nguồn tại CPU khi tải đóng, cầu chì, terminal, nguồn module, firmware/application compatibility, cấu hình phần cứng và trạng thái thẻ SD nếu model sử dụng. Nếu lỗi liên quan watchdog/task, ghi cycle time, task period và tải xử lý; không tăng giới hạn thời gian chỉ để che lỗi.

## 3. Ethernet hoặc Modbus TCP mất kết nối
Kiểm tra link LED, cáp, switch, IP/subnet, gateway và thiết bị trùng IP. Xác định PLC đóng vai client hay server, chức năng truyền thông đã enable chưa, đúng port/Unit ID/function code và vùng mapping chưa. Kiểm tra timeout, số kết nối đồng thời và chu kỳ polling. Với Modbus serial, kiểm tra baud/parity/stop bit, station, dây A/B, common và termination theo sơ đồ. Đối chiếu register offset và kiểu dữ liệu giữa PLC-HMI-drive.

## 4. Expansion và I/O
Đối chiếu mã module, thứ tự lắp, bus/connector, nguồn cấp và cấu hình project. So sánh trạng thái I/O trong monitor với LED và phép đo tại terminal. Xác định relay/transistor, common và nguồn field. Với analog, kiểm tra loại kênh (0–10 V, 4–20 mA, RTD, TC), wiring, dải đo, scaling và trạng thái đứt dây. Không áp dụng cấu hình analog của module khác mã.

## 5. Chương trình và task
Khi logic không chạy đúng, theo dõi task/routine, điều kiện enable, biến trạng thái, timer/counter, latch và interlock. Kiểm tra biến bị ghi ở nhiều task, chu kỳ cập nhật dữ liệu và trạng thái truyền thông. Nếu lỗi xuất hiện sau thay firmware, so sánh phiên bản project và thư viện.

## 6. Phục hồi và nghiệm thu
Trước download/transfer, xác nhận máy đã ở trạng thái an toàn và backup có thể khôi phục. Sau sửa, kiểm tra từng I/O, truyền thông, liên động, alarm và dừng khẩn cấp. Lưu log và bản project mới, ghi rõ CPU, firmware và thay đổi.

**Nguồn hãng:** [Schneider Electric Download Center](https://www.se.com/ww/en/download/). Tìm theo reference CPU M221/M241/M251/M340 và firmware.
