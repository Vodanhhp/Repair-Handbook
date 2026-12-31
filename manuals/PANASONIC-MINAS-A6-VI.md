# Panasonic MINAS A6 — ghi chú kỹ thuật tiếng Việt

> Tài liệu nền: *MINAS A6 Series Operating Instructions (Overall)* và *MINAS A6 Family Catalogue*. Bản ghi chú diễn giải các phần phục vụ bảo trì; không phải bản dịch nguyên văn toàn bộ tài liệu.

## 1. Nhận dạng dòng
- Ghi mã driver và motor đầy đủ, ví dụ driver MAD… / MBD… và motor MSMF / MHMF.
- Phân biệt position control type, communication type và multifunction type. Tính năng Full-closed, absolute encoder, RTEX/EtherCAT phụ thuộc model.
- Xác nhận voltage class và frame trước khi đối chiếu wiring.

## 2. An toàn
- Tắt nguồn, chờ thời gian ghi trên nhãn driver và xác nhận không còn nguy cơ điện giật trước khi vận chuyển, đấu dây hoặc kiểm tra.
- Nối đất motor và driver; lắp E-stop và bảo vệ quá dòng/nhiệt theo thiết kế máy.
- Không bật/tắt nguồn chính liên tục để reset lỗi.
- Không cắm/rút connector khi drive còn điện.

## 3. Alarm được nêu trong manual
| Alarm | Tên | Diễn giải |
|---|---|---|
| A0 | Overload protection | Load factor đạt ngưỡng bảo vệ theo đặc tính thời gian |
| A1 | Over-regeneration alarm | Regenerative load factor đạt ngưỡng |
| A2 | Battery alarm | Điện áp pin encoder thấp |
| A3 | Fan alarm | Quạt dừng |
| A4 | Encoder communication alarm | Lỗi truyền thông encoder liên tiếp |
| A5 | Encoder overheat alarm | Encoder báo quá nhiệt |
| A6 | Oscillation detection alarm | Phát hiện dao động/rung |
| A7 | Lifetime detection alarm | Cảnh báo tuổi thọ tụ hoặc quạt |
| A8 / A9 | External scale alarm | Lỗi thước ngoài hoặc truyền thông thước |

## 4. Hướng chẩn đoán
- **A0:** kiểm tra tải cơ, phanh, duty cycle, load factor và đặc tính motor.
- **A1:** xác nhận frame driver, điện trở tái sinh nội/ngoài, Pr0.16, thời gian giảm tốc và tải quán tính.
- **A2:** xác định motor dùng absolute encoder hay không; kiểm tra battery box/pin theo đúng cấu hình.
- **A3:** kiểm tra quạt, khe thông gió, bụi và nhiệt độ tủ.
- **A4/A5:** kiểm tra connector/cáp encoder, tiếp địa, nhiễu và nhiệt độ.
- **A6:** kiểm tra cơ khí, inertia ratio, gain và adaptive filter bằng PANATERM theo quy trình hãng.

## 5. Cài đặt và thử máy
- Manual có các phần Connection, Setup, JOG trial run, Gain Adjustment, Real-Time Auto-Gain Tuning và Adaptive Filter.
- Ghi backup parameter trước khi thay đổi. Không dùng bộ gain từ máy khác nếu tải/cơ cấu khác.
- Thử JOG tốc độ thấp, vùng chuyển động an toàn và E-stop đã kiểm tra.

## 6. Nguồn
- Panasonic, *MINAS A6 Series Operating Instructions (Overall)*: [PDF chính hãng](https://mediap.industry.panasonic.eu/assets/custom-upload/Factory%20%26%20Automation/Industrial%20Motors/Manuals/mn_minas_a6_operation_instruction_pid_en.pdf).
- Panasonic, *MINAS A6 Family Catalogue*, [Panasonic MINAS A6 Family Catalogue – official download portal](https://industry.panasonic.eu/).
- Panasonic download center: https://industry.panasonic.com/global/en/downloads?series_cd=3514&tab=manual
