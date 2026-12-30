# Panasonic FP-XH – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu, không phải bản dịch toàn văn. Trang hãng cung cấp nhiều manual riêng: Basic, Communication, Positioning/PWM/High-speed Counter và Programming. Chọn đúng mã tài liệu/revision trước thao tác.

## 1. Nhận dạng
Ghi mã CPU FP-XH-C14/C30/C60, hậu tố R/P/T và biến thể nguồn AC/DC; ghi cassette, expansion, firmware. Không gộp đặc tính các loại output. RTEX/điều khiển nhiều trục chỉ áp dụng cấu hình M8N tương ứng.

## 2. Phần mềm và lỗi
Xác định FPWIN GR7/FPWIN Pro và version. Upload project, ghi error code, system register/PLC status, LED và module configuration trước clear/reset.

## 3. Nhánh kiểm tra
- **CPU không RUN/error:** đọc error history theo phần mềm và manual; kiểm tra nguồn, project, cassette và expansion.
- **DI/DO:** so LED/monitor/terminal; xác nhận sink/source, relay/transistor, nguồn field và common.
- **Expansion/cassette:** kiểm tra đúng loại cassette, connector, vị trí và số lượng expansion.
- **Analog:** xác nhận cassette/module có analog; kiểm tra raw value, dải tín hiệu và wiring.
- **Communication:** đối chiếu Communication Manual; xác định port/cassette, protocol, station, baud và wiring.
- **HSC/PWM/positioning:** kiểm tra đúng CPU và manual Positioning; xác nhận chân chức năng, mode và tần số.
- **RTEX:** chỉ chẩn đoán khi model M8N/thiết bị RTEX được trang bị; đọc alarm và topology theo manual riêng.
- **Battery/data retention:** kiểm tra đúng option và hướng dẫn thay pin; backup vùng dữ liệu trước thao tác.
- **Program/scan:** lưu project và error detail; rà logic, interrupt, high-speed task và communication timeout.

## 4. Tài liệu gốc
[FP-XH product/manual page](https://industry.panasonic.eu/products/automation-devices-solutions/programmable-logic-controllers-plc/fp-series-plcs/plc-fp-xh) – chọn Basic, Communication, Positioning hoặc Programming đúng nhu cầu. Không dùng manual FP0H/FP7 thay thế.

## 5. An toàn
Không force output hoặc kích pulse khi cơ cấu chuyển động chưa được cô lập. Không thay đổi parameter servo/RTEX khi chưa backup và có quy trình chạy thử.
