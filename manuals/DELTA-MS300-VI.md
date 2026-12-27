# Delta MS300 – Ghi chú kỹ thuật tiếng Việt

> **Phạm vi:** Delta Standard Compact Drive MS300. Không mặc định áp dụng cho MS300 IP66/NEMA 4X hoặc MS300 High Speed nếu mã model/revision khác. Luôn chụp nameplate và xác định voltage class trước khi tra cứu.

## Tài liệu gốc
- Delta Electronics, **MS300 Series User Manual**, English, bản 2024-04-30.
- PDF lưu tại `manuals/original/DELTA_MS300_User_Manual_EN_20240430.pdf`.
- Nguồn hãng: [Delta File Center – MS300 User Manual](https://filecenter.deltaww.com/Products/download/06/060101/Manual/DELTA_IA-MDS_MS300_UM_EN_20240430.pdf).

## Phạm vi và cấu trúc
- Ngõ vào nguồn: R/L1, S/L2, T/L3; ngõ ra motor: U/T1, V/T2, W/T3; PE nối đất bảo vệ.
- Các tham số thường cần nhận diện: Pr.00-10 (Control Mode), Pr.00-20 (Master Frequency Command Source), Pr.00-21 (Operation Command Source), Pr.01-12/01-13 (Acceleration/Deceleration Time), Pr.05-01 (Motor Rated Current).
- Đọc đúng mã trên keypad; các mã tương tự nhau có thể biểu thị giai đoạn lỗi khác nhau.

## Pan bệnh và hướng khoanh vùng
### Over-current trong acceleration
1. Ghi lại mã, tần số, dòng và thời điểm phát sinh.
2. Kiểm tra cơ khí, phanh, tải và khả năng quay tự do.
3. Cô lập nguồn, chờ DC bus xả; kiểm tra cáp U/V/W, motor và PE.
4. Đối chiếu dòng định mức motor và drive. Không tăng bảo vệ để che tải quá mức.

### DC bus over-voltage / regenerative
1. Phân biệt lỗi khi tăng tốc, giảm tốc hay chạy ổn định.
2. Kiểm tra điện áp nguồn và tải có kéo motor/tái sinh hay không.
3. Kiểm tra braking unit/resistor theo đúng mã drive và bảng chọn OEM.
4. Không tự ý lắp điện trở hoặc thay đổi ngưỡng bảo vệ.

### Ground fault / leakage current
1. Tách motor/cáp khỏi drive trước khi đo cách điện.
2. Kiểm tra cáp, đầu nối, hộp cực motor và PE.
3. Xem xét chiều dài cáp motor và dòng rò ký sinh; manual có phần hướng dẫn về AC output reactor và motor cable length.
4. Nếu lỗi vẫn xuất hiện khi đã tách motor/cáp, chuyển kiểm tra drive theo quy trình hãng.

## An toàn
- Delta cảnh báo điện áp nguy hiểm còn lưu trong DC bus sau khi tắt nguồn. Chỉ thao tác sau khi POWER LED tắt và đo xác nhận điện áp còn dư dưới 25 VDC theo cảnh báo của manual.
- Không nối U/V/W trực tiếp vào lưới AC.
- Không megger xuyên qua biến tần; chỉ người đủ chuyên môn thực hiện đo điện áp và cách điện.

## Lưu ý về mã lỗi
Các mã oCA/ovA/GFF được ghi ở trang pan bệnh như **mã tham khảo cần xác minh theo firmware, keypad và revision**. Bản manual hãng 2024 được lưu ở đây dùng làm căn cứ wiring, parameter, cable length và safety; không suy rộng mã từ MS300 IP66/high-speed hoặc revision khác.
