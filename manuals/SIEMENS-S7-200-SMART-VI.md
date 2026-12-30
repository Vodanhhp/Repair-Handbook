# Siemens SIMATIC S7-200 SMART / SMART G2 – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu biên soạn, không phải bản dịch toàn văn. Nguồn OEM: [S7-200 SMART System Manual](https://cache.industry.siemens.com/dl/files/610/109745610/att_1154700/v1/s7-200_SMART_system_manual_en-US.pdf). Tài liệu SMART G2 có revision riêng; không dùng manual đời cũ thay cho G2.

## 1. Nhận dạng
Ghi chính xác mã CPU SR/ST, phiên bản SMART hay SMART G2, firmware, mã module mở rộng, nguồn cấp và loại output. Không nhầm S7-200 SMART với S7-200 cổ điển hoặc S7-1200.

## 2. Phần mềm và bằng chứng
Dùng STEP 7-Micro/WIN SMART đúng phiên bản hỗ trợ CPU. Lưu project đang chạy, trạng thái CPU, LED ERROR/STOP, thông tin module và lỗi hiển thị trước khi reset. Không lấy tên menu hoặc chức năng của TIA Portal áp sang Micro/WIN SMART.

## 3. Nhánh kiểm tra chính
- **CPU không khởi động/ERROR:** đo nguồn tại terminal trong lúc khởi động và lúc tải đóng; kiểm tra wiring, nhiễu, nối đất và cấu hình. Manual có Hardware troubleshooting guide; đối chiếu triệu chứng cụ thể trong bảng của manual.
- **Output không hoạt động:** manual nêu các khả năng gồm wiring lỏng/sai, tải quá mức, thiết bị gây surge và output bị force. So logic, LED, terminal và tải; kiểm tra mạch dập xung cho tải cảm theo hướng dẫn wiring.
- **DI không nhận:** so cảm biến, LED input và trạng thái monitor; kiểm tra nguồn sensor, kiểu đấu và common đúng CPU/module.
- **Mất expansion:** ghi đúng mã module, thứ tự, nguồn và connector; so cấu hình phần cứng với thực tế.
- **Analog/communication:** chỉ kiểm tra chức năng được đúng CPU/module hỗ trợ; đối chiếu dải, wiring và giao thức trong manual tương ứng.
- **Scan/program:** lưu lỗi và project; khoanh vùng block/logic vừa sửa, không thay watchdog hoặc force I/O để che lỗi.

## 4. Khôi phục
Backup project trước download. Không nạp project S7-1200/TIA hoặc project SMART khác biến thể khi chưa xác nhận compatibility. Sau sửa, thử DI/DO, truyền thông và liên động ở chế độ bảo trì.

## 5. An toàn
Cô lập nguồn trước tháo đấu nối; không force output khi cơ cấu có thể chuyển động; không bypass E-stop hoặc safety.

**Nguồn hãng:** [Siemens S7-200 SMART System Manual](https://cache.industry.siemens.com/dl/files/610/109745610/att_1154700/v1/s7-200_SMART_system_manual_en-US.pdf) · [Siemens support](https://support.industry.siemens.com/).
