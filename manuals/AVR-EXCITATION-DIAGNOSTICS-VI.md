# Chẩn đoán AVR, kích từ, PMG và diode quay – sổ tay kỹ thuật

> Tài liệu hướng dẫn khoanh vùng dựa trên manual hãng. Không thay thế sơ đồ điện đúng serial/model. Các pan trong web đều ở trạng thái **Chưa kiểm chứng thực tế**.

## 1. Nhận dạng hệ thống trước khi đo

Ghi lại:
- Model và serial đầu phát; mã winding / frame; điện áp và tần số định mức.
- Model AVR, revision/firmware và vị trí jumper / selector.
- Kiểu cấp nguồn AVR: **SHUNT (từ stator)**, **AREP (cuộn phụ)** hay **PMG**.
- Sơ đồ terminal box và sơ đồ diode quay đúng model.

Không thể suy ra kiểu kích từ chỉ bằng hãng đầu phát. Cùng một họ alternator có thể có nhiều cấu hình.

## 2. Sơ đồ nguyên lý theo tầng

### SHUNT / self-excited (nguyên lý khái quát)
Stator output → AVR power/sensing → exciter stator → exciter rotor → rotating rectifier/diode → main rotor field → main stator output.

### PMG-excited
PMG rotor/stator → AVR power; main stator → AVR sensing; AVR → exciter stator → exciter rotor → rotating diode bridge → main rotor field.

### AREP
Hai cuộn phụ cấp nguồn cho AVR theo thiết kế hãng; một thành phần phản ánh điện áp và một thành phần hỗ trợ theo dòng tải. Phải dùng sơ đồ AREP của đúng alternator/AVR.

Đây là sơ đồ khối để hiểu đường đi năng lượng, không phải sơ đồ chân terminal.

## 3. Quy trình khoanh vùng “không lên điện”

1. Xác nhận động cơ đạt tốc độ và tần số định mức.
2. Đọc đúng manual và xác định AVR đang lấy nguồn từ đâu.
3. Kiểm tra cầu chì, terminal, sensing, dây nguồn AVR.
4. Kiểm tra nguồn PMG / auxiliary winding theo điểm đo và giới hạn của manual.
5. Nếu nguồn AVR đủ, kiểm tra output field và exciter stator.
6. Kiểm tra diode quay / varistor, exciter rotor và main rotor field.
7. Chỉ kết luận AVR hỏng sau khi loại trừ nguồn cấp, sensing, dây và tải.

## 4. Kiểm tra diode quay

- Dừng máy, cô lập nguồn tự khởi động, ATS và tải; khóa và treo thẻ.
- Nhận dạng đúng cụm chỉnh lưu, cực tính và mã diode từ sơ đồ máy.
- Tách ít nhất một đầu diode khỏi mạch nếu quy trình yêu cầu để tránh đường đo song song.
- Dùng diode-test kiểm tra cả hai chiều; so sánh các diode cùng loại / cùng nhánh.
- Kiểm tra varistor/surge suppressor theo hướng dẫn riêng; không mặc định varistor có thể đo giống diode.
- Thay đúng loại, dòng, điện áp ngược, cấu trúc và cực tính theo phụ tùng hãng.

Không có một trị số diode hoặc điện trở chung áp dụng cho mọi đầu phát.

## 5. Kiểm tra PMG và cuộn kích từ

- Đo điện trở từng pha PMG ở trạng thái cô lập và so sánh giữa các pha / với manual.
- Đo điện áp PMG chỉ theo đúng tốc độ và điều kiện thử mà hãng quy định.
- Kiểm tra continuity và điện trở exciter field / exciter armature / main rotor field theo bảng đúng model.
- Đo cách điện sau khi tách AVR, diode, varistor và các linh kiện điện tử khỏi mạch.
- Nếu số đo không cân bằng hoặc lệch lớn so với tài liệu, cần xác định nguyên nhân dây/terminal trước khi kết luận hỏng cuộn.

## 6. Phân biệt các biểu hiện

| Hiện tượng | Nhánh cần ưu tiên kiểm tra |
|---|---|
| Không lên điện áp, tần số đạt | Nguồn AVR, sensing, PMG/AREP/SHUNT, residual magnetism tùy hệ |
| Điện áp thấp và tần số thấp | Động cơ / governor trước AVR |
| Đúng không tải nhưng tụt mạnh khi tải | Dòng tải, kích từ, diode quay, rotor/exciter |
| Điện áp dao động cùng tần số | Governor / tốc độ động cơ |
| Điện áp dao động nhưng tần số ổn định | Sensing, AVR stability, nguồn kích từ, kết nối |
| DSR báo A-05 | Excitation overcurrent; xem nguyên nhân tải/cuộn field và alarm memory |
| DSR báo A-08 | Underexcitation/loss of excitation; xác minh field circuit và cấu hình |

## 7. Manual chính hãng

- [STAMFORD SX460 (PDF)](https://www.stamford-avk.com/sites/stamfordavk/files/2019-03/A043Y696_SX460_EN.pdf)
- [STAMFORD AS440 (PDF)](https://www.stamford-avk.com/sites/stamfordavk/files/2019-03/A043Y697_AS440_EN.pdf)
- [STAMFORD MX321 (PDF)](https://www.stamford-avk.com/sites/stamfordavk/files/2021-01/STAMFORD-MX321-Automatic-Voltage-Regulator.pdf)
- [STAMFORD MX341 (PDF)](https://www.stamford-avk.com/sites/stamfordavk/files/2023-01/STAMFORD-MX341-Automatic-Voltage-Regulator.pdf)
- [STAMFORD AVR manuals library](https://www.stamford-avk.com/downloads/avr-manuals)
- [Leroy-Somer R450 (PDF)](https://www.leroy-somer.com/documentation_pdf/notices_pdf/4531a_en.pdf)
- [Mecc Alte DSR (PDF)](https://www.meccalte.com/downloads/Manuale_DSR_EN.pdf)
- [Mecc Alte DER1 (PDF)](https://www.meccalte.com/downloads/Manuale_DER1_EN.pdf)
- [Mecc Alte DER2 (PDF)](https://www.meccalte.com/downloads/Manual_DER2_EN.pdf)
- [Mecc Alte Download Area](https://www.meccalte.com/en/download-area)

## 8. Cảnh báo bắt buộc

- Điện áp đầu ra máy phát và đầu cực AVR có thể gây chết người.
- Không đo sống nếu không có quy trình, PPE, dụng cụ đúng cấp và người giám sát phù hợp.
- Không nối tắt E-stop, bảo vệ quá tốc, áp suất dầu, nhiệt độ hoặc protection của AVR.
- Không megger xuyên qua AVR, diode, varistor, controller hoặc mạch điện tử.
- Không dùng sơ đồ chân của model khác, kể cả cùng hãng.
- Không thực hiện field flashing / field forcing theo trí nhớ; chỉ dùng quy trình trong manual đúng AVR/alternator.
