# Rockwell Automation – Micro800 / CompactLogix / ControlLogix
## Hướng dẫn chẩn đoán thực địa

> Hướng dẫn khoanh vùng, không thay manual theo catalog number. Micro800 khác Logix 5000 về phần mềm, cấu hình và fault table.

### 1. Nhận dạng và backup
Ghi catalog number, series, firmware, chassis, nguồn, module local/remote I/O và adapter. Micro800 dùng Connected Components Workbench theo phiên bản hỗ trợ; CompactLogix/ControlLogix dùng Studio 5000 Logix Designer theo revision. Upload project, controller properties, I/O tree, tags, task configuration và fault log; lưu bản gốc riêng.

### 2. Controller fault / watchdog
Lưu Major Fault Type/Code, Minor Fault, extended information, task/program/routine và timestamp trước khi clear. So task period, watchdog, execution time, periodic/event task và thay đổi gần nhất. Kiểm tra instruction, index/array, memory, task overlap và lệnh MSG chờ. Không chỉ tăng watchdog hoặc xóa fault để đưa máy RUN.

### 3. I/O connection / RPI
Mở I/O tree và Module Properties; ghi connection status, fault code, RPI và module revision. Kiểm tra nguồn module, chassis/backplane, adapter, cáp, switch, electronic keying, catalog/series và AOP/EDS. Manual Logix mô tả I/O connection fault có thể cấu hình gây Major Fault; không inhibit module để che lỗi.

### 4. EtherNet/IP
Kiểm tra IP/subnet/gateway, duplicate IP, port/switch, DLR/linear/star topology và link counters. Kiểm tra path, slot, assembly, produced/consumed tags, connection limit và RPI. Phân biệt lỗi vật lý, CIP connection và mapping dữ liệu.

### 5. DI/DO / analog
So field signal, module LED, tag monitor và terminal measurement. Kiểm tra sink/source, common, field supply, relay/transistor, fuse và tải. Analog: xác nhận module catalog, range, data format, scaling, channel diagnostics và wiring. Không force output khi chưa cô lập cơ cấu.

### 6. Memory / firmware
Ghi SD/nonvolatile memory, controller revision, project revision và boot image. Không download project/firmware khác revision khi chưa xác nhận compatibility. Kiểm tra retentive data, recipe và controller mode sau restore.

### Nguồn chính hãng
- [Logix 5000 Major, Minor, and I/O Faults – 1756-PM014](https://literature.rockwellautomation.com/idc/groups/literature/documents/pm/1756-pm014_-en-p.pdf)
- [CompactLogix 5370 Controllers User Manual](https://literature.rockwellautomation.com/idc/groups/literature/documents/um/1769-um021_-en-p.pdf)
- [Rockwell Literature Library](https://www.rockwellautomation.com/en-us/support/documentation.html)

**Quy tắc:** chỉ ghi mã fault khi tài liệu đúng controller xác nhận. Pan suy từ triệu chứng phải để tick vàng, không tự đặt mã OEM.
