# Mitsubishi MELSEC FX / iQ-F / Q / iQ-R – Hướng dẫn chẩn đoán thực địa

> **Loại tài liệu:** hướng dẫn tra cứu sự cố, không phải bản dịch toàn văn manual. MELSEC là nhiều họ CPU khác nhau; mã lỗi, special relay/register, chân đấu và chức năng phải xác nhận theo đúng CPU.

## 1. Nhận dạng và sao lưu
Ghi đầy đủ mã CPU (FX3, FX5, Q, iQ-R...), mã module mở rộng, phiên bản firmware, nguồn, module truyền thông và phần mềm. GX Works2 thường dùng cho một số dòng FX/Q đời trước; GX Works3 dùng cho FX5/iQ-F và iQ-R theo danh sách hỗ trợ. Không suy ra phần mềm chỉ từ tên MELSEC. Trước khi sửa, upload chương trình, parameter, comment, module configuration và dữ liệu cần thiết; lưu riêng bản gốc không chỉnh sửa.

## 2. CPU ERR/ALM hoặc STOP
- Chụp LED POWER/RUN/ERR và BATT nếu có; ghi trạng thái ngay khi cấp nguồn.
- Mở PLC Diagnostics / Error History, ghi nguyên văn error code, detail, step/program và thời điểm.
- Kiểm tra nguồn cấp CPU và nguồn module khi đang tải; kiểm tra terminal, cầu chì, common và tiếp địa.
- Đối chiếu CPU, module, firmware và project. Kiểm tra parameter, memory, pin backup (nếu model sử dụng) và expansion bus.
- Không xóa lỗi trước khi ghi lại dữ liệu. Không thay pin khi chưa thực hiện đúng quy trình giữ dữ liệu của model.

## 3. Ngõ vào/ra sai hoặc không nhận
Xác định loại module và kiểu ngõ ra trước: relay, transistor sink/source; xác định common/S/S, nguồn field và sơ đồ chân. Theo dõi X/Y trong monitor đồng thời quan sát LED module và đo tại terminal. Nếu monitor ON nhưng tải không chạy, kiểm tra nguồn ngoài, cầu chì, relay trung gian, dây và tải. Nếu LED sáng nhưng monitor không đổi, kiểm tra mapping, địa chỉ I/O, cấu hình module và lỗi bus. Với analog, kiểm tra đúng dải điện áp/dòng, chân COM, shield, scaling và cấu hình channel.

## 4. Truyền thông
Trước hết xác định giao thức: serial, CC-Link, Ethernet, Modbus RTU/TCP hay mạng chuyên dụng. Kiểm tra mã module/adapter, parameter mạng, station number, baud rate, parity, stop bit, termination, cực tính A/B, IP/subnet và trùng địa chỉ. Với Modbus, xác nhận function code, địa chỉ bắt đầu, offset 0/1-based, kiểu dữ liệu, word order và thời gian timeout. Không dùng bảng địa chỉ của FX3U cho FX5U, Q hoặc iQ-R nếu chưa xác minh.

## 5. Chương trình và chu kỳ quét
Nếu logic chạy sai, ghi trạng thái thiết bị tại thời điểm lỗi, monitor rung/step và xác định điều kiện chuyển trạng thái. Kiểm tra timer/counter, latch, interlock, tác vụ ngắt và dữ liệu retentive. Nếu scan time tăng, tìm vòng lặp, lệnh truyền thông chờ lâu hoặc xử lý quá nhiều trong một chu kỳ; không chỉ tăng watchdog để che nguyên nhân.

## 6. Kiểm tra sau sửa chữa
Thử từng nhóm I/O ở chế độ bảo trì, xác nhận chiều tác động, interlock, trình tự máy và dừng khẩn cấp. Đối chiếu lại project online/offline, lưu bản backup mới kèm ngày giờ và mô tả thay đổi.

**Nguồn hãng:** [Mitsubishi Electric FA – Download / Manuals](https://www.mitsubishielectric.com/fa/). Chọn đúng series FX, iQ-F, Q hoặc iQ-R và mã CPU.
