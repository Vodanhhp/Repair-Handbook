# Omron SYSMAC CP / CJ / NX – Hướng dẫn chẩn đoán thực địa

> **Loại tài liệu:** hướng dẫn khoanh vùng sự cố, không phải bản dịch toàn văn manual. CP/CJ và NX khác kiến trúc, phần mềm, mã lỗi và cách cấu hình; luôn chọn tài liệu theo CPU cụ thể.

## 1. Nhận dạng hệ thống
Ghi mã CPU (CP1E/CP1L/CP2E, CJ1/CJ2, NX/NX1P2...), mã nguồn, module I/O, module mạng, firmware và phần mềm. CX-Programmer dùng cho nhiều CPU CP/CJ; Sysmac Studio dùng cho NX và các hệ hỗ trợ tương ứng. Xác nhận phiên bản phần mềm có hỗ trợ CPU/firmware. Sao lưu project, parameter, I/O table và dữ liệu cần thiết trước khi chỉnh sửa.

## 2. Đọc lỗi đúng cách
Ghi LED PWR, RUN, ERR/ALM, COMM và trạng thái từng module. Mở PLC Error Log / Event Log, ghi error code, error level, detail, timestamp và nguồn phát sinh. Không chỉ dựa vào đèn ERR chung. Lưu log trước khi clear hoặc power-cycle; lỗi xuất hiện đầu tiên thường quan trọng hơn lỗi kéo theo.

## 3. CPU không RUN hoặc báo ERR
- Đo nguồn tại CPU khi hệ thống hoạt động, kiểm tra sụt áp, terminal và nguồn phụ.
- Đọc lỗi CPU và phân biệt lỗi chương trình, parameter, memory, module bus hoặc phần cứng.
- Kiểm tra project có đúng CPU type, firmware và cấu hình module thực tế không.
- Kiểm tra pin/backup memory nếu model có sử dụng; thay theo đúng hướng dẫn để tránh mất dữ liệu.
- Nếu lỗi phát sinh sau khi thay module hoặc download project, so sánh cấu hình và phiên bản backup trước đó.

## 4. I/O hoặc expansion unit lỗi
Đối chiếu I/O table/unit number, mã module, thứ tự lắp, địa chỉ và khả năng tương thích. Kiểm tra nguồn cấp module, connector/bus, terminal block và LED. Với ngõ vào, so tín hiệu tại terminal với trạng thái monitor; với ngõ ra, kiểm tra nguồn field, common, relay/transistor và tải. Không tháo/lắp module khi đang cấp điện trừ khi manual của đúng hệ thống xác nhận hỗ trợ hot-swap.

## 5. Analog và cảm biến
Xác định loại kênh: điện áp, dòng, RTD hay thermocouple; kiểm tra cấu hình channel, dải đo, kiểu đấu dây và scaling. Đo tín hiệu tại cảm biến và tại terminal module bằng thiết bị phù hợp. Kiểm tra đứt dây, cực tính, shield, nối đất và nhiễu do cáp động lực. Phân biệt lỗi sensor, dây dẫn, module và giá trị engineering conversion trong chương trình.

## 6. Mạng và truyền thông
Phân biệt FINS, EtherNet/IP, EtherCAT, serial hoặc Modbus theo CPU/module. Kiểm tra node/address, IP/subnet, routing, baud/parity, termination, dây và trạng thái link. Với EtherCAT, kiểm tra topology, trạng thái slave và cáp/nguồn từng node; không thay đổi cấu hình network khi chưa có bản backup. Với Modbus, xác minh function code, register map, offset, kiểu dữ liệu và word order.

## 7. Xác nhận sau sửa
Kiểm tra lại RUN, event log, toàn bộ I/O, mạng, liên động và chu trình máy. Lưu project mới và ghi rõ module/firmware đã thay đổi.

**Nguồn hãng:** [Omron Industrial Automation – Manuals & Resources](https://automation.omron.com/en/us/support/resources/manuals). Tra theo mã CPU và module.
