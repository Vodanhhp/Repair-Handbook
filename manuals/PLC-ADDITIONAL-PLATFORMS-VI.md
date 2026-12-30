# Sổ tay chẩn đoán tham khảo – các nền tảng PLC bổ sung

> **Phạm vi:** tài liệu hiện trường tổng hợp để định hướng thu thập dữ liệu và khoanh vùng ban đầu. Đây **không phải bản dịch manual OEM**, không phải danh sách mã lỗi chính thức và không thay thế tài liệu đúng mã CPU, firmware, module hoặc project.

## Nguyên tắc trước khi chẩn đoán

1. Chụp nhãn CPU/controller: hãng, model đầy đủ, catalog/order number, series, firmware và module đi kèm.
2. Ghi hiện tượng nguyên văn, thời điểm, chế độ máy, LED, mã lỗi và lịch sử event trước khi reset.
3. Backup project, parameter, cấu hình mạng và dữ liệu chẩn đoán trước khi ghi/nạp bất cứ thứ gì.
4. Tách lỗi nguồn, phần cứng I/O, cấu hình, chương trình, truyền thông và thiết bị ngoại vi.
5. Không áp mã lỗi, vùng nhớ, địa chỉ I/O, terminal pinout hoặc thao tác reset giữa các đời PLC.
6. Chỉ force/monitor tín hiệu khi đã đánh giá tác động thực tế và có người phụ trách máy xác nhận trạng thái an toàn.

## Các nền tảng bổ sung trong danh mục

### Rockwell Automation – Micro800 / CompactLogix / ControlLogix

- **Phần mềm:** Connected Components Workbench cho Micro800; Studio 5000 Logix Designer cho CompactLogix/ControlLogix theo model.
- **Cần lưu:** catalog number, series, firmware, controller mode, Major/Minor Fault, extended fault information, I/O tree, module revision và AOP.
- **Pan tham khảo:** controller fault/không RUN; mất remote I/O hoặc EtherNet/IP.
- **Không làm:** xóa fault trước khi lưu dữ liệu; inhibit module/force tag để che lỗi; tải project hoặc firmware không khớp controller.

### KEYENCE – KV-8000 / KV-7000 / KV-5000 / KV Nano

- **Phần mềm:** KV STUDIO; phải xác nhận phiên bản hỗ trợ đúng CPU.
- **Cần lưu:** mã CPU, LED RUN/ERR, error history, program location, unit status, cấu hình Ethernet/serial.
- **Pan tham khảo:** CPU error/không RUN; mất kết nối HMI hoặc thiết bị ngoại vi.
- **Không làm:** dùng chung mã lỗi, địa chỉ device hoặc system setting giữa các đời KV khi chưa có manual đối chiếu.

### Panasonic – FP0H / FP-XH / FP7 / FP-X

- **Phần mềm:** FPWIN GR/FPWIN Pro tùy thế hệ.
- **Cần lưu:** model CPU, loại I/O, system register, error code, expansion unit và phiên bản project.
- **Pan tham khảo:** PLC báo lỗi/không RUN; input không được nhận hoặc output không tác động.
- **Không làm:** áp system register hoặc sơ đồ terminal của FP7 cho FP-X/FP0H.

### ABB – AC500 / AC500-eCo

- **Phần mềm:** Automation Builder theo CPU/firmware.
- **Cần lưu:** CPU type, firmware, diagnostic buffer, task/application state, S500 I/O và fieldbus diagnostics.
- **Pan tham khảo:** CPU diagnostic/STOP; mất remote I/O hoặc fieldbus.
- **Không làm:** thay đổi logic/parameter safety hoặc download application khi chưa có backup, thẩm quyền và quy trình an toàn.

### Beckhoff – CX / IPC / EtherCAT

- **Phần mềm:** TwinCAT 2 hoặc TwinCAT 3; ghi rõ build, runtime và license.
- **Cần lưu:** TwinCAT state, PLC task exception, Event Logger, EtherCAT master/slave state, AL status, topology và terminal order.
- **Pan tham khảo:** runtime/PLC task STOP; EtherCAT mất slave hoặc lỗi state.
- **Không làm:** activate configuration, restart IPC, scan topology hoặc tháo/lắp terminal trên máy đang chạy nếu chưa có kế hoạch bảo trì và xác nhận an toàn.

### WAGO – PFC / 750 Series

- **Phần mềm:** CODESYS/e!COCKPIT tùy controller và thế hệ.
- **Cần lưu:** controller order number, firmware/runtime, coupler, thứ tự module 750, field supply và process image.
- **Pan tham khảo:** application/controller STOP; mất module I/O hoặc coupler báo lỗi bus.
- **Không làm:** mặc định các controller/coupler dùng chung runtime, protocol hoặc cấu hình; tháo terminal khi chưa cô lập nguồn.

## Checklist hồ sơ cho mỗi ca sửa chữa

- [ ] Ảnh nhãn CPU/controller và toàn bộ module liên quan.
- [ ] Model, firmware, phần mềm và phiên bản project.
- [ ] Ảnh LED và mã lỗi nguyên văn trước reset.
- [ ] File backup project/parameter (nếu được phép).
- [ ] Sơ đồ nguồn, I/O, network và thiết bị ngoại vi.
- [ ] Kết quả đo có điểm đo, điều kiện tải, thiết bị đo và người thực hiện.
- [ ] Nguyên nhân đã xác nhận, hành động sửa, kết quả chạy thử và thời gian theo dõi.

## Trạng thái xác thực

Các pan suy luận từ triệu chứng/manual nhưng chưa có hồ sơ sửa chữa thực tế mang trạng thái tick vàng. Chỉ chuyển sang tick xanh khi có hồ sơ sửa chữa, bằng chứng đo/kiểm tra, nguyên nhân được xác nhận và kết quả vận hành sau sửa. Không tự động xác thực chỉ vì đã ghi chú cách sửa.

## Cổng tài liệu chính hãng

- [Rockwell Automation – Literature Library](https://www.rockwellautomation.com/en-us/support/documentation.html)
- [KEYENCE – User Support](https://www.keyence.com/support/user/)
- [Panasonic Industry – Downloads](https://industrial.panasonic.com/ww/downloads)
- [ABB – AC500 PLC](https://new.abb.com/plc)
- [Beckhoff – Download Finder](https://www.beckhoff.com/en-en/support/download-finder/)
- [WAGO – Downloads](https://www.wago.com/global/service/downloads)

**Lưu ý:** cổng tài liệu là điểm bắt đầu tìm manual. Trước khi ghi mã alarm, trị số điện áp/dòng, thời gian watchdog, terminal hoặc quy trình thay module vào sổ tay riêng, phải tải và kiểm tra đúng tài liệu theo model/serial/revision.


## Mở rộng dữ liệu PLC – 30/12/2026

Mỗi một trong 12 nền tảng PLC trong ứng dụng hiện có ít nhất 11 pan bệnh: Siemens S7, Mitsubishi MELSEC, Omron SYSMAC, Delta DVP/AS/AH, Schneider Modicon, LS XGB/XGT, Rockwell Logix, KEYENCE KV, Panasonic FP, ABB AC500, Beckhoff TwinCAT và WAGO PFC.

Các nhóm triệu chứng mới gồm: nguồn CPU/reset, CPU STOP/watchdog, DI, DO, expansion/I/O bus, analog, Ethernet, serial/fieldbus và memory/firmware. Đây là pan theo triệu chứng, không phải mã lỗi OEM. Trường source trong từng pan dẫn tới tài liệu hãng và công cụ chẩn đoán tương ứng. Các địa chỉ đặc biệt hoặc mã lỗi chỉ được nêu trong phạm vi CPU/manual xác nhận.

Tài liệu hướng dẫn riêng đã tạo cho Rockwell, KEYENCE, Panasonic FP, ABB AC500, Beckhoff TwinCAT và WAGO PFC. Sáu dòng PLC còn lại tiếp tục dùng tài liệu tiếng Việt riêng đã có trong thư mục manuals.


## Bổ sung model cụ thể trong các hãng đang có – 30/12/2026

Đã tách riêng 7 series/model phổ biến để tránh gộp triệu chứng và đặc tính phần cứng giữa các đời PLC cùng hãng. Mỗi series có 11 pan theo triệu chứng (77 pan mới), trạng thái tick vàng, kèm hướng kiểm tra và nguồn OEM:

| Series/model | Tài liệu hướng dẫn tiếng Việt | Căn cứ hãng |
|---|---|---|
| Siemens S7-200 SMART / SMART G2 | `SIEMENS-S7-200-SMART-VI.md` | [S7-200 SMART System Manual](https://cache.industry.siemens.com/dl/files/610/109745610/att_1154700/v1/s7-200_SMART_system_manual_en-US.pdf) |
| Mitsubishi FX3U / FX3UC | `MITSUBISHI-FX3U-VI.md` | [FX3U Hardware Manual JY997D16501](https://dl.mitsubishielectric.com/dl/fa/document/manual/plc_fx/jy997d16501/jy997d16501y.pdf) |
| Omron CP1E E/N/NA | `OMRON-CP1E-VI.md` | [Omron CP1E Manuals W479/W480](https://www.omron.com.vn/products/family/2064/download/manual.html) |
| Delta DVP-ES2/EX2/SS2/SA2/SX2 | `DELTA-DVP-ES2-SS2-VI.md` | [DVP-PLC Application Manual](https://filecenter.deltaww.com/Products/download/06/060301/Manual/DELTA_IA-PLC_DVP-PLC_PM_EN_20220407.pdf) |
| Panasonic FP-XH | `PANASONIC-FP-XH-VI.md` | [FP-XH Manuals](https://industry.panasonic.eu/products/automation-devices-solutions/programmable-logic-controllers-plc/fp-series-plcs/plc-fp-xh) |
| KEYENCE KV Nano | `KEYENCE-KV-NANO-VI.md` | [KV Nano User Manuals](https://www.keyence.com/support/user/controls/plc/manual/terminal/) |
| LS ELECTRIC XGB XBC/XEC/XBM | `LS-XGB-XBC-XEC-VI.md` | [XGB Main Units](https://www.ls-electric.com/products/category/Smart_Automation_Solution/PLC/XGB_Main_Units) |

### Quy tắc kỹ thuật riêng

- Siemens SMART không dùng chung phần mềm/diagnostic của S7-1200; phân biệt SMART và SMART G2.
- Mitsubishi FX3U phân biệt FX3UC, AC/DC, MR/MT và extension/adapter; manual FX3U có quy trình troubleshooting output.
- Omron CP1E phân biệt E/N/NA; W479 (hardware) và W480 (software) không thay thế nhau.
- Delta EX2 có biến thể analog tích hợp; không gán đặc tính analog cho ES2/SS2.
- Panasonic FP-XH hậu tố R/P/T và nguồn AC/DC khác nhau; RTEX chỉ áp dụng cấu hình M8N.
- KEYENCE KV Nano có bản terminal-block và connector; phải chọn đúng manual và pinout.
- LS XGB XBC/XEC/XBM có type E/S/SU/H/U; I/O, expansion và hiệu năng không giống nhau.

Các pan mới chỉ là gợi ý chẩn đoán theo triệu chứng, không phải mã alarm OEM. Không đưa con số alarm, chân đấu hoặc giới hạn điện chưa xác minh vào dữ liệu.
