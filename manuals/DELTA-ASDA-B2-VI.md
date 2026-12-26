# Delta ASDA-B2 — Bản dịch kỹ thuật tiếng Việt

> Manual gốc: DELTA_IA-ASD_ASDA-B2_UM_EN_20230421 (revision 2023-04-21). Đây là bản dịch diễn giải các phần phục vụ bảo trì/sửa chữa, không phải bản dịch nguyên văn toàn bộ manual. Giữ nguyên alarm code, parameter, terminal và thuật ngữ tiếng Anh để tra cứu.

## 1. An toàn
- Chỉ người có chuyên môn điện công nghiệp được lắp đặt, đấu dây và bảo trì.
- Ngắt nguồn, khóa chống đóng điện lại; chờ ít nhất 10 phút và xác nhận đèn CHARGE tắt trước khi chạm đầu nối công suất.
- Không cấp nguồn lưới vào đầu ra motor U/V/W. Nguồn mạch chính đấu theo sơ đồ R/S/T đúng model.
- Không cắm/rút CN1, CN2 hoặc đầu nối motor khi drive đang có điện.
- Điện trở tái sinh có thể rất nóng sau vận hành.

## 2. Đầu nối và thuật ngữ
| Từ khóa gốc | Giải thích |
|---|---|
| R/S/T | Nguồn AC mạch chính |
| U/V/W | Ngõ ra công suất tới motor |
| CN1 | Cổng tín hiệu điều khiển, DI/DO và pulse |
| CN2 | Cổng encoder feedback |
| P/D/C | Đầu nối điện trở tái sinh |
| DI / DO | Digital Input / Digital Output |
| EMGS | Emergency Stop |
| ARST | Alarm Reset |
| Servo ON / Servo OFF | Cho phép / ngắt mô-men điều khiển |

Cáp công suất và cáp encoder không đi chung bó/máng; manual khuyến nghị tách ít nhất 30 cm. Dùng cáp encoder shielded đúng loại và đi dây theo sơ đồ Delta.

## 3. Bảng mã alarm ASDA-B2
| Mã gốc | Tên gốc | Nghĩa tiếng Việt |
|---|---|---|
| 001 | Over current | Quá dòng |
| 002 | Over voltage | Quá áp |
| 003 | Under voltage | Thấp áp |
| 004 | Motor combination error | Drive và motor không đúng cặp |
| 005 | Regeneration error | Lỗi tái sinh năng lượng |
| 006 | Overload | Quá tải |
| 007 | Over speed | Quá tốc |
| 008 | Abnormal pulse command | Lệnh xung bất thường |
| 009 | Excessive deviation of position command | Sai lệch vị trí vượt ngưỡng |
| 010 | Reserved | Dự phòng |
| 011 | Encoder error | Lỗi encoder / kết nối |
| 012 | Adjustment error | Lỗi hiệu chỉnh |
| 013 | Emergency stop | Dừng khẩn cấp |
| 014 | Reverse limit error | Giới hạn chiều ngược |
| 015 | Forward limit error | Giới hạn chiều thuận |
| 016 | IGBT overheat | IGBT quá nhiệt |
| 017 | Abnormal EEPROM | Lỗi EEPROM |
| 018 | Abnormal signal output | Ngõ ra tín hiệu bất thường |
| 019 | Serial communication error | Lỗi truyền thông nối tiếp |
| 020 | Serial communication time out | Quá thời gian truyền thông |
| 021 | Reserved | Dự phòng |
| 022 | Main circuit power lack phase | Mất pha nguồn mạch chính |
| 023 | Early warning for overload | Cảnh báo sớm quá tải |
| 024 | Encoder initial magnetic field error | Lỗi từ trường khởi tạo encoder |
| 025 | Encoder internal error | Lỗi nội bộ encoder |
| 026 | Unreliable internal data of encoder | Dữ liệu encoder không tin cậy |
| 027 | Encoder internal error | Lỗi nội bộ encoder |
| 030 | Motor crash error | Lỗi va chạm motor |
| 031 | Incorrect wiring of motor power line U/V/W/GND | Đấu sai dây công suất motor |
| 099 | DSP firmware upgrade | Nâng cấp firmware DSP |

## 4. Hướng dẫn xử lý các nhóm lỗi thường gặp

### 001 — Over current
Ghi lại lỗi xuất hiện lúc Servo ON, tăng tốc hay đang chạy. Cô lập nguồn và chờ xả điện; kiểm tra cáp U/V/W, đầu nối, chạm vỏ/chập pha và tình trạng cơ khí có kẹt hay va chạm. Đối chiếu drive–motor đúng cặp. Không reset liên tục hoặc nâng giới hạn dòng để che lỗi.

### 002 — Over voltage / 005 — Regeneration error
Kiểm tra lỗi có xuất hiện khi giảm tốc nhanh, dừng tải quán tính lớn hoặc đảo chiều không. Đo nguồn AC theo định mức model. Đối chiếu sơ đồ P/D/C và bảng điện trở tái sinh đúng công suất. Không tự lắp điện trở tùy ý; điện trở có thể nóng nguy hiểm.

### 003 — Under voltage
Xác minh mã drive và điện áp định mức; đo điện áp đầu vào lúc không tải và lúc Servo ON/tải tăng. Kiểm tra cầu chì, contactor, đầu cos và dấu phát nhiệt sau khi cô lập nguồn. Manual nêu điều kiện alarm phụ thuộc trạng thái Servo ON và cấu hình P2-66; không tự đổi parameter.

### 004 — Motor combination error
Kiểm tra mã motor và drive có nằm trong bảng tương thích không; xác minh công suất, điện áp, encoder và model đầy đủ. Không thử ghép motor khác loại bằng cách đổi tham số tùy ý.

### 006 / 023 — Overload / Early warning for overload
Kiểm tra kẹt cơ khí, bạc đạn, ray trượt, vít me, dây đai, tải tăng, chu kỳ tăng/giảm tốc và tỉ số truyền. Theo dõi monitor torque/load nếu có. Không tăng ngưỡng bảo vệ trước khi xử lý nguyên nhân tải.

### 007 / 009 — Over speed / Excessive deviation
Kiểm tra lệnh tốc độ/vị trí từ PLC, feedback encoder, cơ cấu truyền động, giới hạn tốc độ và profile tăng giảm tốc. Với lỗi sai lệch vị trí, kiểm tra cả pulse command, mất xung và độ rơ cơ khí.

### 008 — Abnormal pulse command
Kiểm tra kiểu pulse command, tần số lệnh, dây CN1, common/ground, nhiễu và cấu hình controller. So khớp kiểu xung giữa PLC và drive.

### 011 / 024–027 — Encoder
Kiểm tra CN2, khóa giắc, chân tiếp xúc, cáp đứt ngầm/gập và loại motor/encoder tương thích. Kiểm tra cáp encoder có đi sát cáp công suất không; giữ khoảng cách theo manual. Không cắm/rút khi có điện.

### 012 — Adjustment error
Ghi lại thao tác vừa thực hiện và tham số đã thay đổi. Kiểm tra điều kiện wiring/auto adjustment theo đúng manual; sao lưu tham số trước khi hiệu chỉnh lại. Không auto-tuning khi cơ cấu chưa được bảo vệ an toàn.

### 013–015 — Emergency stop / Limit
Kiểm tra E-stop, công tắc hành trình, trạng thái DI, nguồn 24 VDC, COM và chức năng DI được gán. Sau sửa chữa phải thử E-stop và hai chiều giới hạn. Tuyệt đối không đấu tắt liên động.

### 016 — IGBT overheat
Kiểm tra quạt, khe thông gió, bụi, nhiệt độ tủ, khoảng hở lắp đặt và tải làm việc. Không reset liên tục khi drive đang quá nhiệt.

### 017 — EEPROM
Ghi mã và backup tham số. Kiểm tra nguồn/nhiễu; không reset toàn bộ nếu chưa có bản sao cấu hình. Nếu tái diễn cần hỗ trợ dịch vụ Delta.

### 018–020 — Signal / Serial communication
Kiểm tra connector, cáp, baud rate, địa chỉ, protocol, parity, timeout, shield/ground và cấu hình hai đầu PLC-drive. Đối chiếu P3-00 đến P3-05.

### 022 — Main circuit power lack phase
Kiểm tra đủ pha, cầu chì, contactor, terminal và nguồn theo đúng model. Đo kiểm bởi người có chuyên môn; không đấu tắt bảo vệ pha.

### 030–031 — Motor crash / Motor power wiring
Với 030, kiểm tra va chạm, tải kẹt và giới hạn mô-men. Với 031, kiểm tra đúng sơ đồ U/V/W/GND và đầu nối. Không tráo dây khi drive đang có điện.

## 5. Lịch sử lỗi
Manual nêu P4-00 đến P4-04 là các thanh ghi lịch sử 5 lỗi gần nhất. Trước khi reset, chụp màn hình/ghi mã, thời điểm và trạng thái máy.

## 6. Tài liệu gốc
- [Delta ASDA-B2 User Manual 2023-04-21 (PDF)](https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf)
- Chapter 3 Wiring; Chapter 5 Trial Operation and Tuning; Chapter 7 alarm code display; Chapter 9 Troubleshooting.
- [Delta ASDA-B2 Catalogue (PDF)](https://filecenter.deltaww.com/Products/download/06/060201/Catalogue/DELTA_IA-ASDA_ASDA-B2_C_EN_20211018_Web.pdf)
- [Delta FAQ — Regenerative resistor](https://www.deltaww.com/en-US/service-support/faq/216)

> Bản dịch diễn giải phục vụ tra cứu, không thay thế manual gốc. Luôn xác nhận đúng model, điện áp và revision trước khi thao tác.
