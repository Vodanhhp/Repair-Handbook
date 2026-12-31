# Mitsubishi MELSERVO-J4 (MR-J4) — ghi chú kỹ thuật tiếng Việt

> Tài liệu nền: **MELSERVO-J4 Troubleshooting Guide**, bản tiếng Việt do Mitsubishi Electric phát hành; catalogue MELSERVO-J4 tiếng Anh. Đây là ghi chú chẩn đoán theo manual, không thay thế manual đầy đủ. Đọc đúng hậu tố amplifier (A/B), điện áp, công suất và loại motor.

## 1. Nhận dạng trước khi sửa
- Ghi đủ mã MR-J4-xxxA / xxxB / hậu tố RJ, voltage class và mã motor HG-xxx.
- MR-J4-A là general-purpose interface; MR-J4-B dùng SSCNET III/H ở các cấu hình tương ứng. Không tráo manual giữa các biến thể.
- Đối chiếu bảng tương thích amplifier–motor trong catalogue trước khi cấp nguồn.

## 2. An toàn
- Mitsubishi hướng dẫn tắt nguồn và chờ ít nhất 15 phút hoặc đến khi đèn tắt; xác nhận điện áp P+–N- an toàn trước khi thao tác.
- Không cấp nguồn vào đầu ra U/V/W; đấu đúng pha U/V/W với motor.
- Trước reset alarm, phải ngắt lệnh chạy để tránh khởi động ngoài ý muốn.
- Tản nhiệt, điện trở hãm và motor có thể nóng sau khi tắt nguồn.

## 3. Alarm đã đối chiếu
| Alarm | Ý nghĩa trong manual | Hướng khoanh vùng |
|---|---|---|
| AL.32 | Overcurrent | Cáp U/V/W, chạm đất/ngắn mạch, motor, encoder CN2, nhiễu và dao động |
| AL.33 | Overvoltage | Nguồn chính, điện trở hãm, wiring/cài đặt Pr.PA02, tải tái sinh |
| AL.50 / AL.51 | Overload | Tải cơ, phanh, cáp motor/encoder, công suất, cộng hưởng |
| AL.52 | Excessive position deviation | Lệnh xung, U/V/W, encoder, tải kẹt, giới hạn mô-men và profile tăng giảm tốc |

## 4. Trình tự chẩn đoán đề xuất
1. Ghi alarm chính xác gồm cả subcode, thời điểm và trạng thái máy.
2. Sao lưu parameter nếu drive còn truy cập được.
3. Cô lập nguồn, chờ xả điện theo nhãn/manual và xác nhận an toàn.
4. Kiểm tra cơ khí, motor cable, encoder cable, terminal và nguồn.
5. Chỉ đo điện trở/cách điện sau khi tách đúng thiết bị điện tử theo quy trình.
6. Chạy thử có kiểm soát, tốc độ thấp, giới hạn hành trình và E-stop đã xác nhận.

## 5. Ghi chú quan trọng
- Không tự suy ra voltage class từ tên dòng MR-J4.
- Không tăng gain hoặc giới hạn overload để che lỗi cơ khí.
- Không bypass E-stop, limit hoặc STO.
- Mã alarm và cách reset có thể khác theo model/firmware; đối chiếu manual cụ thể.

## 6. Nguồn
- Mitsubishi Electric, *MELSERVO-J4 Troubleshooting Guide* (Vietnamese), [PDF gốc trong repo](original/MITSUBISHI_MR-J4_Troubleshooting_VI.pdf).
- Mitsubishi Electric, *MELSERVO-J4 Catalogue*: [trang sản phẩm chính hãng](https://www.mitsubishielectric.com/fa/products/drv/servo/items/mr_j4/). Catalogue chỉ dùng để nhận dạng lineup/compatibility, không thay manual troubleshooting.
- Hỗ trợ sản phẩm: https://www.mitsubishielectric.com/fa/products/drv/servo/items/mr_j4/
