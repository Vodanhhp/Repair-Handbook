# WAGO PFC / 750 Series – Hướng dẫn chẩn đoán thực địa

> Phạm vi PFC100/PFC200/PFC300 và WAGO-I/O-SYSTEM 750/753. Xác định item number, generation, coupler/controller, firmware, runtime và fieldbus trước khi áp dụng.

### 1. Nhận dạng và backup
Ghi item number đầy đủ của controller, coupler và từng module 750/753. Ghi firmware, CODESYS/e!COCKPIT version, runtime, fieldbus và thứ tự module. Backup application, boot project, parameter, web management config và dữ liệu cần thiết.

### 2. Controller/application STOP
Phân biệt controller boot failure với CODESYS application STOP. Đọc controller LED, web-based management, runtime log, application exception và task cycle. Kiểm tra nguồn, SD/flash, boot project, runtime version và package. Không factory reset hoặc format SD trước khi lưu cấu hình và dữ liệu.

### 3. 750/753 I/O bus
Kiểm tra thứ tự module thực tế so với project/process image; xác nhận đúng coupler và module item number. Đọc bus/coupler diagnostics; kiểm tra field supply, internal bus, connector và module LED. Nếu mất một module, xác định module đầu tiên gây lỗi và kiểm tra module tiếp sau theo topology. Cô lập nguồn trước tháo/lắp; không mặc định hot-swap.

### 4. DI/DO / analog
So process image với LED và terminal measurement. Kiểm tra field supply, common, sensor wiring, output load, fuse và channel diagnostics. Analog: xác nhận range, 2/3/4-wire, loop supply, scaling và raw value.

### 5. Ethernet / fieldbus
Kiểm tra IP/subnet, port, link, route, protocol enable và connection diagnostics. Xác định PFC có vai trò EtherCAT/EtherNet-IP master hay slave theo đúng item number/firmware. Với Modbus/CANopen, kiểm tra node, baud, termination, timeout và register mapping.

### Nguồn chính hãng
- [WAGO I/O System 750/753 documentation navigator](https://www.wago.com/wagoweb/documentation/navigate/nm0750p___en.htm)
- [WAGO PFC200 Controller](https://www.wago.com/us/pfc200)
- [WAGO Downloads](https://www.wago.com/global/service/downloads)

**Quy tắc:** không ghi một mã lỗi chung cho toàn bộ 750/PFC. Mã lỗi/LED phải gắn item number, firmware và manual tương ứng.
