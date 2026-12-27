# Delta DVP / AS / AH – Hướng dẫn chẩn đoán thực địa

> **Loại tài liệu:** hướng dẫn tra cứu sự cố, không phải bản dịch toàn văn manual. DVP, AS và AH có cấu trúc, vùng nhớ đặc biệt, phần mềm và module khác nhau; không áp dụng chéo địa chỉ hoặc special relay/register.

## 1. Nhận dạng và backup
Ghi mã CPU chính xác, mã module mở rộng, firmware, nguồn, module truyền thông và loại ngõ ra. WPLSoft hỗ trợ một số dòng DVP đời cũ; ISPSoft hỗ trợ nhiều dòng DVP/AS/AH tùy phiên bản và model. Kiểm tra danh sách tương thích trước khi kết nối. Upload chương trình, parameter, comment và cấu hình module; lưu file gốc riêng, không ghi đè.

## 2. CPU ERROR/STOP
Ghi trạng thái POWER/RUN/ERROR và LED module. Kết nối phần mềm, đọc PLC status, error detail, program step, scan time và module status. Kiểm tra nguồn 24 VDC/nguồn CPU khi tải đóng, terminal, cầu chì, pin/memory nếu model có dùng và expansion bus. Nếu lỗi xuất hiện sau download, thay CPU hoặc module, đối chiếu project, firmware và cấu hình phần cứng. Không reset liên tục khi chưa lưu error detail.

## 3. I/O không hoạt động
- Theo dõi X/Y trong monitor và so với LED module.
- Kiểm tra đúng địa chỉ I/O, slot/module order, I/O assignment và cấu hình expansion.
- Xác định output relay hay transistor, kiểu sink/source và common; kiểm tra nguồn field, tải, cầu chì và relay trung gian.
- Với input, đo tín hiệu tại terminal, kiểm tra cảm biến PNP/NPN, common và cực tính.
- Với analog, xác định chính xác model module và dải 0–10 V, ±10 V hoặc 4–20 mA theo tài liệu; kiểm tra scaling, dây shield và nối mass.

Nếu monitor thay đổi nhưng thiết bị ngoài không tác động, tập trung vào tầng output/nguồn field/tải. Nếu LED có tín hiệu nhưng PLC không nhận, kiểm tra mapping, common và module bus.

## 4. Truyền thông
Xác định RS-232/RS-485, Modbus RTU/ASCII/TCP, Ethernet hoặc giao thức Delta riêng. Kiểm tra baud rate, parity, stop bit, station, địa chỉ A/B, termination, IP/subnet và trùng địa chỉ. Đối với Modbus, xác minh master/slave, function code, register offset, vùng thanh ghi, kiểu dữ liệu, word order và timeout. Không suy đoán offset chỉ từ địa chỉ hiển thị trên HMI.

## 5. Chương trình và scan time
Monitor rung/step tại thời điểm lỗi; kiểm tra interlock, timer/counter, latch, xung cạnh, vùng nhớ retentive và điều kiện chuyển trạng thái. Nếu scan time bất thường, tìm vòng lặp, tác vụ truyền thông chờ, lệnh xử lý nặng hoặc module lỗi. Sao lưu trước khi thay đổi chương trình.

## 6. Kiểm tra sau sửa
Thử từng nhóm I/O, xác nhận đúng chiều tác động, dừng khẩn cấp, liên động và trình tự tự động. Lưu project sau sửa, ghi CPU/module/firmware và nội dung thay đổi.

**Nguồn hãng:** [Delta Download Center](https://downloadcenter.deltaww.com/). Chọn đúng PLC DVP/AS/AH, CPU và module.
