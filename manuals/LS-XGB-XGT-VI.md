# LS ELECTRIC XGB / XGK / XGI – Hướng dẫn chẩn đoán thực địa

> **Loại tài liệu:** hướng dẫn tra cứu sự cố, không phải bản dịch toàn văn manual. XGB, XGK và XGI khác cấu trúc CPU, module, phần mềm và vùng nhớ; phải xác minh đúng model.

## 1. Nhận dạng và sao lưu
Ghi mã CPU, mã base/rack, module I/O, module truyền thông, firmware và nguồn. XG5000 dùng cho nhiều dòng XGB/XGK/XGI tùy phiên bản. Kiểm tra CPU support trước khi online. Upload project, parameter, I/O assignment, comment và cấu hình mạng; lưu bản backup không chỉnh sửa.

## 2. ERR/STOP hoặc CPU không RUN
Ghi PWR/RUN/STOP/ERR và LED trên từng module. Trong XG5000, đọc PLC error history, CPU status, module information và chi tiết lỗi. Kiểm tra nguồn CPU khi tải hoạt động, terminal, cầu chì, pin/memory nếu model có sử dụng, parameter, chương trình và expansion bus. Nếu lỗi sau khi thay module, đối chiếu mã module, vị trí slot, cấu hình I/O và khả năng tương thích. Không clear error history trước khi lưu.

## 3. I/O không nhận hoặc sai địa chỉ
Đối chiếu I/O assignment, module code, slot/base, số điểm I/O và địa chỉ được cấp. So sánh monitor với LED và đo tại terminal. Kiểm tra nguồn field, common, sink/source, relay/transistor output, cầu chì và tải. Với analog, xác nhận loại module, dải điện áp/dòng, channel enable, scaling, wiring và trạng thái đứt dây. Nếu monitor đúng nhưng tải không chạy, kiểm tra tầng output/nguồn ngoài; nếu LED thay đổi nhưng monitor không đổi, kiểm tra cấu hình và bus.

## 4. Cnet / FEnet / Modbus và Ethernet
Nhận dạng đúng module và giao thức. Kiểm tra station number, node, IP/subnet, baud/parity, stop bit, termination, dây A/B, link status và trùng địa chỉ. Với Modbus, xác minh master/slave, function code, register offset, word order, data type và timeout. Với FEnet, kiểm tra cấu hình IP và kết nối vật lý; không áp thông số của module khác mã.

## 5. Lỗi chương trình hoặc scan time
Theo dõi step/rung và trạng thái biến ngay khi lỗi xuất hiện. Kiểm tra timer/counter, latch, vùng nhớ giữ lại, ngắt, task và điều kiện liên động. Ghi scan time trước/sau; tìm vòng lặp hoặc tác vụ truyền thông chờ lâu. Không sửa vùng nhớ hệ thống nếu chưa có manual đúng CPU.

## 6. Nghiệm thu
Thử từng nhóm I/O ở chế độ bảo trì, kiểm tra chiều tác động, alarm, liên động, truyền thông và dừng khẩn cấp. Lưu project mới, firmware, module list và nhật ký thay đổi.

**Nguồn hãng:** [LS ELECTRIC – Download Center](https://www.ls-electric.com/). Chọn XGB/XGK/XGI, CPU và module chính xác; Master-K là họ đời trước, không dùng thông số thay thế.
