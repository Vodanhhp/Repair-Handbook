# Beckhoff CX / IPC / TwinCAT / EtherCAT – Hướng dẫn chẩn đoán thực địa

> Ghi TwinCAT 2 hay TwinCAT 3, build/runtime, CPU/IPC, EtherCAT master, coupler và thứ tự terminal. Không activate cấu hình hoặc scan topology trên dây chuyền đang chạy nếu chưa có kế hoạch bảo trì.

### 1. Thu thập bằng chứng
Ghi CX/IPC type, TwinCAT build, runtime, license, PLC project, task cycle và EtherCAT topology. Lưu Event Logger, PLC task state, exception, master state, slave AL Status, WcState và topology. Backup boot project, configuration và project file.

### 2. PLC runtime / task STOP
Phân biệt TwinCAT system state CONFIG/STOP/RUN với trạng thái PLC runtime/task. Đọc Event Logger và exception; kiểm tra task cycle, cycle overrun, priority và lỗi chương trình. Với floating-point exception, rà phép chia 0, overflow/invalid operation và NaN/Inf; không tắt exception để che lỗi. Kiểm tra license/build/runtime sau cập nhật hoặc thay IPC.

### 3. EtherCAT WcState / AL Status
Beckhoff mô tả WcState=0 là cyclic real-time communication hợp lệ; WcState=1 là không hợp lệ ở chu kỳ gần nhất. Khi WcState lỗi, input process data có thể giữ giá trị hợp lệ cuối cùng; không nhầm dữ liệu cũ với sensor ổn định. Đọc AL Status code, master diagnostics, topology, port/link và terminal order. Kiểm tra nguồn coupler/terminal, E-bus, cáp, shield, connector và Distributed Clocks nếu dùng.

### 4. DI/DO / analog terminal
So terminal LED, process image, PLC variable và field measurement. Kiểm tra terminal model, channel configuration, supply, common và mapping. Analog: xác nhận range, raw value, scaling, sensor supply và wiring.

### 5. ADS / TCP-IP
Kiểm tra AMS Net ID, ADS route, port, firewall, IP và trạng thái target. Với OPC UA/Modbus/TCP, xác nhận endpoint, security, client-server và timeout. Không đổi IP/route khi chưa lưu cấu hình hiện tại.

### Nguồn chính hãng
- [Beckhoff EtherCAT WcState](https://infosys.beckhoff.com/content/1033/b110_ethercat_optioninterface/1984417163.html)
- [Beckhoff TwinCAT Documentation](https://infosys.beckhoff.com/)
- [Beckhoff Download Finder](https://www.beckhoff.com/en-en/support/download-finder/)

**Quy tắc:** WcState/AL Status là chẩn đoán bus, không phải kết luận module hỏng. Kiểm tra topology và nguồn trước khi thay slave/terminal.
