# Báo cáo rà soát sổ tay Repair – 31/12/2026

> **Trạng thái: Đợt 1 đã xử lý các lỗi ưu tiên cao; chưa xác nhận toàn bộ alarm của mọi model.** Báo cáo này phân biệt phần đã sửa với phần còn phải đối chiếu manual OEM.

## 1. Phạm vi rà soát

- Dữ liệu pan bệnh và metadata manual trong `index.html`.
- Tài liệu Markdown trong `manuals/`.
- Renderer sơ đồ chân `assets/diagrams/device-pinouts.js` và `assets/diagrams/inverter-pinouts.js`.
- Đường dẫn Markdown/PDF nội bộ và nguồn manual OEM.
- Cú pháp JavaScript của các script classic và renderer.

## 2. Các lỗi nội dung đã phát hiện và xử lý

### 2.1 Hướng xử lý Servo bị sao chép
- Phát hiện 48 pan Servo cùng dùng một bộ sáu bước xử lý chung, không phân biệt alarm.
- Đã chặn đúng bộ bước trùng này khỏi giao diện để tránh gợi ý sai loại pan.
- Các mục chưa có hướng xử lý riêng vẫn giữ bước kiểm tra; không được coi là hướng dẫn sửa chữa đã xác minh.

### 2.2 HIKARI H9 – nhầm bảng mã giữa các đời
- H9VIA và H9VII dùng bảng mã theo manual riêng; nhóm STEP2 dừng ở E606.
- H9VIIA và H99V có thêm các mã E131, E607–E612 và E703 theo tài liệu riêng.
- E301/E302/E303/E304 được tách theo chức năng, không gom chung thành lỗi truyền thông.
- E601/E602/E603 và E607/E608/E609 được tách thành từng mã riêng.
- H9VI tạm không hiển thị fault list cho đến khi đối chiếu được bảng mã riêng; không mượn bảng H9VII.

### 2.3 JUKI SC-923 – bảng lỗi chưa đủ và có nguy cơ nhầm mã
- Mở rộng module lên 30 nhóm mã/trạng thái từ manual SC-923.
- E703/E704 được ghi là lỗi không tương thích panel/model hoặc version khi có IT panel.
- E730 encoder và E731 motor hole sensor tách riêng; manual không nêu quy trình đo riêng cho E731.
- Các mã grease-up E220/E221, lỗi nguồn, solenoid, IPM, EEPROM và nhóm IT panel được bổ sung.
- E000/E053 và E204/E205 được phân biệt là thông báo/trạng thái, không gom thành lỗi drive.

### 2.4 Pan biến tần đa hãng
- Bảng pan tổng quát đã được viết lại theo triệu chứng, không còn gán các mã OC/OV/UV/OL/PHF/OPF/SCF như mã chung cho mọi hãng.
- Mã OEM chỉ được hiển thị trong module đúng model/manual.

### 2.5 INVT Goodrive20 V2.1
- Bổ sung từ 3 nhóm lên 25 nhóm pan theo Chapter 6.2.3, trang in 111–117.
- Bao gồm OUt1–3, OC/OV, UV, OL, SPI/SPO, OH1/OH2, EF, CE, ItE, tE, EEP, PIDE, bCE, END, OL3, PCE, UPE/DNE, ETH1/ETH2, dEu, STo, LL và trạng thái PoFF.
- Sửa cách đọc fault history: P07.27 là lỗi hiện tại; P07.28–P07.32 là năm lỗi trước; P07.33–P07.56 lưu dữ liệu ba lần lỗi gần nhất.
- Link manual trỏ trực tiếp PDF OEM V2.1; không áp sang GD20-EU/GD200A.

### 2.6 Inovance SV660N
- Bảng trong module giới hạn theo Troubleshooting Guide Data Code 19011908 revision B00 (04/2023).
- Bổ sung E108.3 và E108.4; tách cảnh báo ghi EEPROM quá thường xuyên.
- Tách E920.0 (điện trở tái sinh quá tải) khỏi E922.0 (điện trở ngoài dưới giới hạn).
- E902.3 được đánh dấu B00-only; không áp cho revision khác khi chưa đối chiếu.
- Bản dịch dài chưa được phê duyệt, còn khối tiến độ lặp; đã gỡ khỏi link manualVi chính. Module liên kết bản tóm tắt ngắn đã kiểm soát và cổng tải OEM.

### 2.7 Sơ đồ chân và terminal Servo
- Các ký hiệu L1c/L2c, CN1, CN2, P-D-C được ghi rõ là ví dụ theo model, không phải chuẩn chung cho mọi servo.
- Không tạo sơ đồ chân HIKARI/JUKI nếu chưa có bảng pin assignment đúng hộp điều khiển và revision.

## 3. Manual và file nội bộ

- `index.html` có 65 tham chiếu Markdown; tất cả đều trỏ tới file tồn tại trong GitHub tree tại lần kiểm tra này.
- Repository có 92 file, gồm 73 Markdown và 1 PDF.
- PDF duy nhất được giữ lại: `manuals/original/MITSUBISHI_MR-J4_Troubleshooting_VI.pdf` (bản tiếng Việt của dự án).
- PDF OEM gốc không được lưu trong repository; dùng link/cổng tải chính hãng.
- Một số cổng OEM yêu cầu đăng nhập hoặc chọn đúng revision/model.

## 4. Kiểm tra kỹ thuật

- Không phát hiện lỗi cú pháp trong các script classic sau chỉnh sửa.
- Hai renderer sơ đồ chân qua kiểm tra cú pháp.
- Các tham chiếu Markdown nội bộ từ `index.html` đều tồn tại.
- Đây là kiểm tra cú pháp/tĩnh; vẫn cần kiểm tra giao diện thực tế sau khi Pages deploy thành công.

## 5. Những phần chưa được xác nhận hoàn tất

1. Bảng mã HIKARI H9VI cần đối chiếu riêng.
2. Các module INVT GD10/GD200A/GD27/GD350, Delta, Mitsubishi, LS, Schneider, Fuji, Siemens, Yaskawa, Panasonic, Omron và các dòng servo khác cần rà từng alarm theo manual đúng model/revision.
3. Bản dịch dài Inovance SV660N cần được đối chiếu toàn văn với PDF OEM trước khi có thể phê duyệt.
4. PLC và máy nén hiện có nhiều gợi ý ở trạng thái tham khảo/hypothesis; không được trình bày như mã lỗi OEM nếu chưa có manual xác nhận.
5. Sơ đồ chân mới chỉ được thêm khi có pin assignment rõ ràng; cần tiếp tục rà revision và biến thể connector.
6. Cần xác nhận Pages deployment và thử luồng giao diện trên trình duyệt sau các commit.

## 6. Quy ước khi tiếp tục rà soát

- Không có manual đúng model/revision: để trống mã lỗi hoặc ghi rõ “chưa xác minh”.
- Catalogue xác nhận model/tùy chọn, không thay troubleshooting manual.
- Tách Fault, Warning, Status và thông báo IT panel.
- Mỗi mã lỗi cần có nguyên nhân, phép kiểm tra và hướng xử lý tương ứng từ nguồn; không tái sử dụng một bộ fixes cho nhiều mã không liên quan.
- Ghi rõ voltage class, frame, suffix, firmware và revision khi ảnh hưởng tới mã lỗi hoặc sơ đồ chân.


## 7. Rà soát sâu Servo / Biến tần – Version 1.1.0

### 7.1 Lỗi logic nạp pan OEM
- Phát hiện các lời gọi mở rộng JUKI và Panasonic chạy trước khi module list được đăng ký; các lời gọi tìm module bằng `MODULES.find` bị no-op.
- Đã sửa bằng hàng đợi và replay sau khi `JUKI_SEWING_SERVO_MODULES` / `PANASONIC_MINAS_MODULES` được push vào `MODULES`.
- Đã chuyển phần mở rộng SC-500 E924 vào hàng đợi để không bị mất.

### 7.2 Các manual JUKI đã dùng để bổ sung
- SC-380 Engineer's Manual 29320900 No.01: E1/E2/E3/E4/E6/E8/E9, M5 và triệu chứng pedal/trimmer/presser lifter. Bản PDF là archive ngoài trang JUKI.
- SC-800 Engineer's Manual: E3/E4/E5/E6/E7/E10/E11/E13/E20/E22/E24/E30/E31/E33/E41/E42/E43. E43 chỉ khi có optional bobbin-thread remaining device AE-4/AE-5. Bản PDF là archive.
- SC-950/951: bảng lỗi DDL-9000C Engineer's Manual 40177390 No.E424-00; đã phân biệt warning/status và fault.
- SC-952: LU-2828V-7/LU-2860V-7 Instruction Manual và Engineer's Manual No.E434-01. Các mã motor phụ là theo ứng dụng/option của đầu LU này.
- SC-956A: LZ-2290C-S/SC-956A Instruction Manual, Section 5-7, printed pp.98–102. Tách khỏi SC-955/SC-957. Đối chiếu trực tiếp bảng pp.100–102 và loại E967/E979/E980/E986/E987 vì không có trong manual SC-956A; chỉ giữ E985/E988 cho return-to-origin. Các mã E967/E979/E980/E986/E987 thuộc manual LU-2828V-7/SC-952, không chuyển sang SC-956A.
- SV-520/550: Instruction Manual Rev 6B, Er-1…Er-12. Tách khỏi SV-71/SV-72/SV-82.

### 7.3 Panasonic MINAS
- Sửa thứ tự nạp các bộ lỗi A5/A6S/A7B/A7N; các bộ OEM mở rộng được replay sau khi mảng module đã đăng ký.
- MINAS A6 giữ bộ alarm A0–A6 theo Operating Instructions (Overall) và cổng tài liệu Panasonic.

### 7.4 Trạng thái theo nhóm
- **Biến tần:** 12 model OEM + 1 module pan theo triệu chứng; tất cả có ít nhất một bộ pan bệnh, manual/source riêng.
- **Servo:** các nhóm có manual đã được bổ sung pan tương ứng. Nhóm còn chờ manual lỗi đúng model: HIKARI H9VI, H9VIII/H9VIIC, H8V, HT92V, HW78V, HW76V/HW72V; JUKI SC-804/SC-900/SC-901, SC-955/SC-957, SV-71/SV-72/SV-82.
- Các nhóm chờ manual vẫn giữ thông tin model và nguồn tra cứu; không tự sinh mã lỗi hoặc pinout.

### 7.5 Kiểm tra kỹ thuật
- JavaScript classic inline syntax: pass.
- Kiểm tra tĩnh vị trí module push/replay: JUKI và Panasonic replay sau khi đăng ký mảng.
- Cần tiếp tục xác nhận GitHub Pages deployment và thử trực tiếp các tab Servo/Biến tần sau deploy.
