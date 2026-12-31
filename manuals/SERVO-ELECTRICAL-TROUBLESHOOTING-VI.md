# Pan điện Servo – sổ tay chẩn đoán theo triệu chứng

> **Phân loại:** hướng dẫn biên soạn để khoanh vùng pan điện cho servo drive. Các tình huống dưới đây đều ở trạng thái **giả thuyết / Chưa kiểm chứng**; không phải mã lỗi OEM, không phải bản dịch manual và không thay thế sơ đồ điện đúng model.

## Manual gốc tham khảo

**Delta ASDA-B2 User Manual (2023)**, Chapter 3 Wiring; Chapter 5 Trial Operation; Chapter 7 alarm list; Chapter 9 Troubleshooting. [PDF chính hãng Delta](https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf). PDF OEM không lưu trong repository.

**Giới hạn:** nguyên tắc đấu nối của Delta chỉ là căn cứ tham khảo. Sơ đồ chân, điện áp, định mức dòng, moment siết và giới hạn nguồn chỉ được lấy từ manual đúng model. Không áp dụng pinout hoặc định mức của ASDA-B2 cho Mitsubishi, Yaskawa, Panasonic, Schneider, Inovance, Leadshine hay các dòng servo khác.

## Các pan điện bổ sung

> **Lưu ý về ký hiệu chân:** L1c/L2c, CN1, CN2 và P-D-C là ký hiệu xuất hiện trên một số dòng cụ thể (ví dụ Delta ASDA-B2); không phải terminal chung cho mọi servo drive. Chỉ dùng ký hiệu/chân đấu khi manual đúng model xác nhận.

| Mã pan | Hiện tượng | Vùng khoanh |
|---|---|---|
| SERVO POWER / MAIN AC | Drive không lên nguồn hoặc reset khi đóng contactor | Nguồn AC, cầu chì, contactor, sụt áp |
| CONTROL POWER | Lên nguồn chính nhưng không Servo ON | Nguồn điều khiển, cầu chì, terminal đúng model |
| UVW SHORT / EARTH FAULT | Báo quá dòng/chạm đất khi Servo ON | Cáp U/V/W, motor, cách điện |
| ENCODER CABLE / FEEDBACK | Báo lỗi encoder hoặc mất phản hồi | Connector feedback đúng model, cáp và shield |
| ENCODER NOISE | Encoder chập chờn khi rung/đóng tải | Tuyến cáp, shield, nối đất |
| REGENERATIVE RESISTOR | Quá áp DC bus khi giảm tốc | Điện trở tái sinh, terminal theo đúng manual, profile |
| PHASE LOSS | Báo mất pha hoặc reset khi tải tăng | Pha nguồn, cầu chì, contactor |
| GROUNDING / SHIELDING | Nhiễu/alarm ngẫu nhiên | Nối đất, shield, EMC |
| COMMAND INPUT / PULSE | Không nhận xung hoặc chạy sai quãng đường | Dạng xung, mức điện áp, connector lệnh, gear ratio |
| DO / RELAY OUTPUT | Ngõ ra không tác động hoặc dính | Nguồn field, loại output, terminal |
| CONTACTOR / MAIN RELAY | Contactor chính không đóng hoặc dính | Coil, nguồn, interlock |
| THERMAL / OVERHEAT | Quá nhiệt, báo quá tải nhiệt | Thông gió, heatsink, tải, duty |
| INSULATION / MEGGER | Suy giảm cách điện motor/cáp | Cáp U/V/W, motor, đầu nối |
| EMI / NOISE | Nhiễu gây rung/alarm ngẫu nhiên | Tuyến cáp, shield, bộ lọc EMC |
| TERMINAL HOT / LOOSE | Terminal nóng/lỏng | Cos/dây, moment, quá tải |

## Quy trình chẩn đoán

1. Nhận dạng nhãn drive và motor, mã order, revision, điện áp và công suất.
2. Ghi alarm, LED, trạng thái máy, tải đang đóng và thời điểm phát sinh; không reset trước khi lưu dữ liệu.
3. Tách nguồn động lực, nguồn điều khiển, cáp motor, cáp encoder và nguồn I/O.
4. Đo có mục tiêu tại nguồn và tại tải để tìm sụt áp; so với datasheet đúng mã.
5. Tách cơ khí và điện: kiểm tra kẹt, bạc đạn, dây đai, vít me trước khi kết luận drive.
6. Chỉ kết luận drive/amplifier hỏng sau khi loại trừ nguồn, dây, motor, tải và cấu hình.

## An toàn

- Đo trong tủ điện đang mang điện chỉ do người đủ chuyên môn, có PPE và thiết bị đo đúng cấp an toàn thực hiện.
- Trước khi tháo dây/terminal/cáp: dừng máy, cô lập tất cả nguồn liên quan, LOTO và xác nhận hết điện.
- Không megger xuyên qua drive; tách thiết bị điện tử theo hướng dẫn của nhà sản xuất.
- Không tháo/cắm U/V/W hoặc encoder khi đang cấp điện.
- Không bypass E-stop/limit/interlock hoặc bảo vệ máy.
- Không dùng chung điện áp, mã lỗi, pinout hay moment siết giữa các hãng/model.

## Xác thực

Tất cả pan là **Chưa kiểm chứng**. Muốn nâng trạng thái cần model cụ thể, triệu chứng thực tế, số đo trước/sau, nguyên nhân xác định và kết quả sửa chữa được ghi nhận.
