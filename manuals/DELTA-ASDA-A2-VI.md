# Delta ASDA-A2 — Bản dịch kỹ thuật tiếng Việt

> Manual gốc chính: DELTA_IA-ASD_ASDA-A2_UM_EN_20240111 (revision 2024-01-11). Đây là bản dịch diễn giải các phần phục vụ sửa chữa, không phải bản dịch nguyên văn toàn bộ manual. Bảng mã ALxxx được đối chiếu với tài liệu ASDA-A2 revision cũ và cần xác nhận lại theo đúng biến thể/revision drive. Giữ nguyên mã và từ khóa gốc để tra cứu.

## 1. An toàn
- Chỉ kỹ thuật viên điện công nghiệp đủ chuyên môn được lắp đặt, đấu dây và bảo trì.
- Ngắt nguồn, khóa chống đóng điện lại; chờ tối thiểu 10 phút và xác nhận đèn CHARGE tắt trước khi thao tác đầu nối công suất.
- Không cấp nguồn lưới vào đầu ra motor U/V/W.
- Không tháo/cắm CN2 (encoder) hoặc CN8 (battery/absolute encoder tùy model) khi đang có điện.
- Khi initial trial run, bảo đảm trục motor đứng yên; tách cơ cấu truyền động khi cần và kiểm tra E-stop.

## 2. Nhận dạng biến thể
ASDA-A2 có nhiều biến thể 220 V / 400 V và hậu tố truyền thông/chức năng khác nhau. Đọc đầy đủ model trên nhãn drive và motor. Không mặc định mọi A2 đều có absolute encoder, battery box, EtherCAT, CANopen hoặc cùng sơ đồ nguồn. Đối chiếu đúng bảng drive–motor tương thích.

## 3. Terminal và thuật ngữ
| Từ khóa gốc | Giải thích |
|---|---|
| R/S/T | Nguồn mạch chính AC |
| L1C/L2C | Nguồn mạch điều khiển ở model tương ứng |
| DC24V/DC0V | Nguồn điều khiển ở một số biến thể |
| U/V/W | Ngõ ra công suất motor |
| CN1 | Tín hiệu điều khiển DI/DO/pulse |
| CN2 | Encoder feedback |
| CN8 | Battery box ở biến thể absolute encoder tương ứng |
| P/C/D | Terminal điện trở tái sinh |
| DI / DO | Digital Input / Digital Output |
| EMGS | Emergency Stop |
| NL / PL | Negative Limit / Positive Limit |
| ARST | Alarm Reset |
| Servo ON / Servo OFF | Cho phép / ngắt mô-men điều khiển |

Manual khuyến nghị tách cáp công suất và cáp encoder ít nhất 30 cm, không đi chung bó.

## 4. Bảng mã alarm ASDA-A2 — tham khảo
Bảng này dựa trên alarm list của các bản ASDA-A2 User Manual trước đây. Một số phiên bản/biến thể có khác biệt về tên hoặc hiển thị; đối chiếu manual đúng suffix trước khi kết luận.

| Mã gốc | Tên gốc | Nghĩa tiếng Việt |
|---|---|---|
| AL001 | Over current | Quá dòng |
| AL002 | Over voltage | Quá áp |
| AL003 | Under voltage | Thấp áp |
| AL004 | Motor combination error | Drive và motor không đúng cặp |
| AL005 | Regeneration error | Lỗi tái sinh |
| AL006 | Overload | Quá tải |
| AL007 | Over speed / Excessive speed deviation | Quá tốc / sai lệch tốc độ |
| AL008 | Abnormal pulse command | Lệnh xung bất thường |
| AL009 | Excessive deviation of position command | Sai lệch vị trí vượt ngưỡng |
| AL011 | Encoder error | Lỗi encoder |
| AL012 | Adjustment error | Lỗi hiệu chỉnh |
| AL013 | Emergency stop | Dừng khẩn cấp |
| AL014 | Reverse limit error | Giới hạn chiều ngược |
| AL015 | Forward limit error | Giới hạn chiều thuận |
| AL016 | IGBT overheat | IGBT quá nhiệt |
| AL017 | Abnormal EEPROM | Lỗi EEPROM |
| AL018 | Abnormal signal output | Ngõ ra tín hiệu bất thường |
| AL019 | Serial communication error | Lỗi truyền thông nối tiếp |
| AL020 | Serial communication timeout | Quá thời gian truyền thông |
| AL022 | Main circuit power lack phase | Mất pha nguồn mạch chính |
| ALE05 | Regeneration Error | Lỗi tái sinh (Delta FAQ xác nhận) |
| AL030 | Excessive torque protection | Bảo vệ mô-men quá mức, nếu đã cấu hình P1-57/P1-58 |

Lưu ý: AL005 trong bảng alarm và ALE05 trong FAQ đều chỉ Regeneration Error; cần đọc đúng mã trên drive và manual đúng revision.

## 5. Hướng dẫn khoanh vùng

### AL001 — Over current
Ghi điều kiện xuất hiện (Servo ON, JOG, tăng tốc, chạy hay va chạm). Cô lập nguồn, chờ xả điện; kiểm tra cáp U/V/W, connector, chạm chập/chạm đất và tải cơ khí kẹt. Đối chiếu drive–motor đúng cặp. Manual hướng dẫn kiểm tra kết nối motor-drive và short circuit.

### AL002 — Over voltage
Kiểm tra nguồn đầu vào bằng thiết bị đo phù hợp, so với định mức 220 V/400 V của đúng model. Kiểm tra nguồn sai cấu hình hoặc quá áp. Nếu lỗi xuất hiện lúc giảm tốc, kiểm tra thêm nhóm tái sinh ALE05.

### AL003 — Under voltage
Đối chiếu sơ đồ nguồn điều khiển và mạch chính theo đúng biến thể. Đo điện áp khi không tải và lúc Servo ON/tải tăng; kiểm tra cầu chì, contactor, terminal và sụt áp. Không thay đổi sơ đồ nguồn 220 V/400 V theo suy đoán.

### AL004 — Motor combination error
Đối chiếu mã motor, mã drive, công suất, điện áp và encoder với bảng tương thích. Không ghép motor khác model bằng cách thử tham số.

### AL005 / ALE05 — Regeneration error
Delta giải thích ALE05 xảy ra khi năng lượng trả về từ tải vượt khả năng xử lý của drive, làm điện áp DC Bus tăng.
1. Xác định lỗi có xuất hiện khi giảm tốc nhanh, đảo chiều hoặc dừng tải quán tính lớn.
2. Kiểm tra điện trở tái sinh nội/ngoài đúng model.
3. Đối chiếu P1-52 (resistance) và P1-53 (capacity) với thông số thực của điện trở.
4. Với điện trở ngoài, Delta hướng dẫn đấu P-C và để hở P-D; chỉ áp dụng đúng sơ đồ model.
5. Không chọn điện trở tùy ý; kiểm tra Ohm, công suất, giới hạn tối thiểu và nhiệt độ.

### AL006 — Overload
Kiểm tra kẹt cơ khí, ma sát, bạc đạn, ray trượt, vít me, chu kỳ tăng giảm tốc, công suất motor-drive và inertia ratio. Không tăng ngưỡng bảo vệ để ép máy chạy tiếp.

### AL007 — Over speed / speed deviation
Kiểm tra lệnh tốc độ từ PLC, tốc độ feedback, encoder, tải và giới hạn tốc độ. Đối chiếu định nghĩa alarm với revision manual đang dùng.

### AL008 / AL009 — Pulse command / Position deviation
Kiểm tra kiểu pulse command, tần số xung, dây CN1, common/ground, nhiễu và electronic gear ratio. Delta hướng dẫn dùng P1-44 và P1-45 để thiết lập electronic gear ratio; phải tính theo độ phân giải encoder và số pulse controller gửi, không sao chép máy khác.

### AL011 — Encoder error
Kiểm tra CN2, connector, khóa giắc, cáp đứt ngầm/gập và loại encoder tương thích. Với absolute encoder, kiểm tra battery box/dây pin theo đúng model và sao lưu dữ liệu trước thao tác.

### AL012 — Adjustment error
Ghi lại thao tác và parameter vừa thay đổi; kiểm tra điều kiện wiring/auto adjustment theo đúng manual. Backup parameter trước hiệu chỉnh. Không auto-tuning khi cơ cấu chưa an toàn.

### AL013–AL015 — EMGS / NL / PL
Manual A2 2024 nêu DI6–DI8 mặc định lần lượt là NL, PL, EMGS; cấu hình liên quan P2-15 đến P2-17. Kiểm tra gán chức năng DI, trạng thái ON/OFF, kiểu NO/NC, nguồn 24 VDC và công tắc thực tế. Không đấu tắt E-stop/limit.

### AL016 — IGBT overheat
Kiểm tra quạt, khe gió, bụi, nhiệt độ tủ, khoảng hở lắp đặt và tải. Không reset lặp lại khi drive còn quá nóng.

### AL017 — EEPROM
Ghi alarm và backup parameter. Kiểm tra nguồn/nhiễu; không reset hàng loạt khi chưa lưu cấu hình. Nếu lặp lại cần dịch vụ Delta.

### AL018–AL020 — Signal / Serial communication
Kiểm tra cáp, connector, baud rate, địa chỉ, protocol, parity, timeout, shield/ground và cấu hình hai đầu PLC-drive.

### AL022 — Main circuit power lack phase
Kiểm tra đủ pha, cầu chì, contactor và terminal theo model. Đo kiểm bởi người có chuyên môn; không đấu tắt bảo vệ pha.

### AL030 — Excessive torque protection (chỉ khi cấu hình)
Delta FAQ xác nhận P1-57 đặt ngưỡng torque và P1-58 đặt thời gian duy trì. Khi torque vượt ngưỡng trong thời gian cài đặt, AL030 xuất hiện và drive chuyển Servo Off. Kiểm tra va chạm, tải bất thường, cơ cấu kẹt và parameter đã được phê duyệt; không tăng ngưỡng để bỏ alarm.

## 6. Chạy thử và tuning
- Manual khuyến nghị trial run không tải trước; tháo tải/coupling/phụ kiện trên trục khi cần để tránh thương tích/hư hỏng.
- JOG bắt đầu tốc độ thấp; chỉ tăng khi motor chạy ổn định hai chiều và khu vực thử được bảo vệ.
- A2 có inertia estimation, manual/semi-auto/auto tuning và Notch filter để xử lý mechanical resonance. Thay đổi gain/filter cần backup parameter và kỹ sư có chuyên môn.
- Không sao chép tuning parameter từ máy khác.

## 7. Tài liệu chính hãng
- [Delta ASDA-A2 User Manual 2024-01-11 (PDF)](https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-A2_UM_EN_20240111.pdf)
- [Delta ASDA-A2 Catalogue (PDF, revision 2023-02-14)](https://filecenter.deltaww.com/Products/download/06/060201/Catalogue/DELTA_IA-ASDA_ASDA-A2_C_EN_20230214.pdf)
- [Delta FAQ — ALE05 / Regenerative resistor](https://www.deltaww.com/en-US/service-support/faq/209)
- [Delta FAQ — AL030 / P1-57 / P1-58](https://www.deltaww.com/en-US/service-support/faq/212)
- [Delta FAQ — Electronic gear ratio P1-44 / P1-45](https://www.deltaww.com/en-US/service-support/faq/213)

> Bản dịch diễn giải để tra cứu, không phải bản dịch được Delta chứng nhận và không thay thế manual gốc. Xác nhận đúng model, suffix, voltage class và revision trước khi thao tác.
