# Pan điện PLC – sổ tay chẩn đoán theo triệu chứng

> **Phân loại:** hướng dẫn biên soạn để khoanh vùng pan điện. 9 tình huống dưới đây đều ở trạng thái **giả thuyết / Chưa kiểm chứng**; không phải mã lỗi OEM, không phải bản dịch manual và không thay thế sơ đồ điện đúng mã CPU/module.

## Manual gốc tham khảo

**Siemens SIMATIC S7-1200 Programmable Controller – System Manual, V4.6, 11/2022, A5E02486680-AP.** [PDF chính hãng](https://cache.industry.siemens.com/dl/files/829/109814829/att_1120874/v1/s71200_system_manual_en-US_en-US.pdf). Mục 4.4 “Wiring guidelines”, PDF trang 54–55: nối đất, đi dây, bảo vệ quá dòng, tách dây tín hiệu khỏi dây AC/dây DC đóng cắt nhanh, nối shield, bảo vệ mạch input cấp nguồn ngoài và lắp chắc connector.

**Giới hạn:** nguyên tắc nối dây/EMC của Siemens chỉ là căn cứ tham khảo. Sơ đồ chân, ngưỡng DI/AI, dòng DO, cách đấu common, shield, moment siết và giới hạn nguồn chỉ được lấy từ manual đúng model/module. Không áp dụng pinout hoặc định mức S7-1200 cho Mitsubishi, Omron, Delta, Schneider, Rockwell, KEYENCE, Panasonic, ABB, Beckhoff hay WAGO.

## 9 pan điện bổ sung

| Mã pan | Hiện tượng | Vùng khoanh |
|---|---|---|
| 24VDC DROP | PLC reset/chập chờn khi tải đóng | Nguồn, cầu chì, terminal, 0V, sụt áp có tải |
| 24VDC OVERLOAD | Nguồn sụt/bảo vệ khi thêm tải | Tổng dòng, chập nhánh, cuộn cảm, phân phối nguồn |
| DI ALWAYS OFF | Cảm biến sáng nhưng PLC không nhận | PNP/NPN, common, nguồn sensor, ngưỡng DI, dây |
| DI FALSE ON | DI tự ON không đúng lúc | Rò dây, cảm biến, nhiễu, shield/ground |
| DO NO OUTPUT | Lệnh ON nhưng tải không chạy | Nguồn field, loại DO, cầu chì, tải, dây |
| RELAY CONTACT | LED ON nhưng relay không cấp tải | COM/NO/NC, nguồn ngoài, tiếp điểm, tải |
| TRANSISTOR DO | DO transistor không đóng hoặc chập ON | Sourcing/sinking, cực tính, dòng rò, quá tải |
| AI VALUE FLUCTUATES | Analog dao động | Shield, loop supply, cấu hình, ground, dây |
| HOT / LOOSE TERMINAL | Terminal nóng hoặc tín hiệu chập chờn | Cos/dây, moment, quá tải, oxy hóa |

## Quy trình chẩn đoán

1. Nhận dạng nhãn CPU/module, mã order/catalog, revision, kiểu output và sơ đồ terminal.
2. Ghi LED, alarm/event, trạng thái máy, tải đang đóng và thời điểm phát sinh; không reset trước khi lưu dữ liệu.
3. Tách nguồn CPU, nguồn logic module, field supply, nguồn cảm biến và nguồn tải.
4. Đo có mục tiêu tại nguồn và tại tải để tìm sụt áp; so với datasheet đúng mã.
5. Tách cảm biến → dây → terminal → LED module → trạng thái online. Với DO: lệnh → LED → nguồn nhóm → terminal → tải.
6. Chỉ kết luận module hỏng sau khi loại trừ nguồn, dây, tải, cấu hình và đấu nối.

## An toàn

- Đo trong tủ điện đang mang điện chỉ do người đủ chuyên môn, có PPE và thiết bị đo đúng cấp an toàn thực hiện.
- Trước khi tháo dây/module/terminal: dừng máy, cô lập tất cả nguồn liên quan, LOTO và xác nhận hết điện.
- Không megger qua CPU, module I/O, cảm biến, transmitter hoặc thiết bị điện tử còn kết nối.
- Không force output, câu tắt DI, bypass E-stop/cửa an toàn hoặc bảo vệ máy.
- Không dùng chung ngưỡng điện áp, mã lỗi, pinout hay moment siết giữa các hãng/model.

## Xác thực

Tất cả 9 pan là **Chưa kiểm chứng**. Muốn nâng trạng thái cần model/module cụ thể, triệu chứng thực tế, số đo trước/sau, nguyên nhân xác định và kết quả sửa chữa được ghi nhận.
