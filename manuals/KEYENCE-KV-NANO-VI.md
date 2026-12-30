# KEYENCE KV Nano – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu. Nguồn OEM: [KV Nano Micro PLC Manuals](https://www.keyence.com/support/user/controls/plc/manual/terminal/). Manual có bản terminal-block và connector type; chọn đúng CPU.

## 1. Nhận dạng
Ghi mã KV Nano, kiểu terminal/connector, mã expansion I/O, analog/temperature unit và communication unit. Không lấy sơ đồ chân của bản terminal block áp cho bản connector.

## 2. Phần mềm và dữ liệu
Dùng KV STUDIO tương thích CPU. Lưu program, error history, CPU/unit status, program location, communication settings và cấu hình thực tế trước reset/download.

## 3. Khoanh vùng
- **CPU error/không RUN:** đọc error history và vị trí chương trình; phân biệt lỗi CPU, unit, chương trình và nguồn.
- **DI/DO:** so monitor, LED và terminal; xác định đúng base type, polarity và tải output.
- **Expansion:** kiểm tra unit order, mã module, connector và nguồn; đối chiếu cấu hình online/offline.
- **Analog/temperature:** kiểm tra đúng unit N3AM/NC4AD/NC2DA/NC4TP hoặc mã thực tế; tra manual unit riêng, không suy đoán pin/dải.
- **Network/serial:** kiểm tra đúng communication unit, protocol, IP/port hoặc serial parameter; lưu communication error.
- **High-speed/positioning:** xác nhận CPU/unit hỗ trợ và cấu hình output; kiểm tra encoder/driver, wiring và giới hạn.
- **Memory/project:** backup program/data; so CPU model, KV STUDIO version và unit configuration.
- **Scan/task:** lưu error location và cycle behavior; rà loop/interrupt/communication trước khi sửa.

## 4. Nguồn hãng
[KEYENCE Micro PLC Manuals](https://www.keyence.com/support/user/controls/plc/manual/terminal/) có User’s Manual và Instruction Manual cho CPU, analog/temperature, communication/network và expansion. Mã lỗi chỉ ghi khi trích đúng manual/model.

## 5. An toàn
Không force output hoặc thay đổi network/positioning parameter trên máy đang chạy. Cô lập nguồn trước tháo unit.
