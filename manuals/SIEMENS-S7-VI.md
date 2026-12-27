# Siemens SIMATIC S7-1200 / S7-1500 – Ghi chú tra cứu

> Không thay thế System Manual của đúng CPU. S7-300/400 là họ khác, cần STEP 7/firmware tương ứng.

## Công cụ
- TIA Portal: Online & diagnostics, Diagnostic buffer, Accessible devices.
- Ghi order number, firmware, trạng thái RUN/STOP, ERROR, MAINT, SF/BF.

## Pan thường gặp
- CPU STOP/ERROR: lưu Diagnostic buffer; kiểm tra nguồn 24V, memory card, cấu hình thiết bị, firmware và lỗi chương trình.
- SF/BF hoặc mất remote I/O: kiểm tra nguồn ET200, topology PROFINET, device name, IP/subnet, switch, GSDML và module order number.
- I/O lỗi: so module/channel diagnostics với terminal, nguồn field và wiring.

**An toàn:** backup project trước khi download/clear lỗi; không force output hoặc ép RUN khi chưa đảm bảo máy an toàn.

**Tài liệu:** Siemens SIMATIC S7-1200 System Manual và TIA Portal diagnostics. Mã event phụ thuộc CPU/firmware.
