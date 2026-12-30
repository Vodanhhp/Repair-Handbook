# LS ELECTRIC XGB XBC / XEC / XBM – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu, không phải bản dịch toàn văn. Nguồn OEM: [XGB Main Units](https://www.ls-electric.com/products/category/Smart_Automation_Solution/PLC/XGB_Main_Units). Chọn manual đúng type và mã main unit.

## 1. Nhận dạng
Ghi XBC hay XEC, type E/S/SU/H/U, XBM slim, mã CPU, firmware, nguồn và output. XEC dùng chuẩn IEC; không mặc định project/instruction tương thích với mọi XBC/XBM.

## 2. Phần mềm
Dùng XG5000 phù hợp. Backup project, parameter, PLC mode, error/warning history, module configuration và network status trước thay đổi.

## 3. Nhánh kiểm tra
- **CPU STOP/error:** đọc error/warning detail và PLC mode; kiểm tra nguồn, project, firmware, module và task.
- **DI/DO:** so monitor/LED/terminal; xác định relay/transistor, common và nguồn field đúng model.
- **Expansion:** kiểm tra stage/slot, mã module, connector và nguồn; số tầng mở rộng thay đổi theo type.
- **Analog:** chỉ áp dụng module analog thực tế; kiểm tra raw data, channel configuration, range và wiring.
- **Ethernet/Cnet/fieldbus:** xác nhận main unit có interface tích hợp hay cần module; kiểm tra IP, port, station, baud và network diagnostic.
- **High-speed/pulse:** kiểm tra CPU type, output transistor và chức năng positioning được hỗ trợ; đối chiếu đúng manual.
- **Battery/memory:** kiểm tra model có battery/retentive option hay không; backup trước thao tác.
- **Project compatibility:** so XBC/XEC/XBM, type, firmware và XG5000; không nạp project khác loại để thử.
- **Scan/program:** ghi cycle/task/error location; khoanh vùng logic, interrupt và communication timeout.

## 4. Lưu ý theo type
Trang hãng phân biệt XBC/XEC U, H, SU, E và XBM; thông số I/O, tốc độ xử lý, số tầng expansion và chức năng mạng khác nhau. Không lấy số liệu catalogue của H-type áp cho E-type.

## 5. An toàn
Cô lập nguồn trước tháo module. Không force output hoặc bypass safety/interlock; kiểm tra lại toàn bộ trình tự sau sửa.

**Nguồn hãng:** [LS ELECTRIC XGB Main Units](https://www.ls-electric.com/products/category/Smart_Automation_Solution/PLC/XGB_Main_Units) · [LS ELECTRIC Downloads](https://www.ls-electric.com/support/download).
