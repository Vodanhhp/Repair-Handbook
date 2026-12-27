# Schneider Electric Lexium 28E – Ghi chú kỹ thuật tiếng Việt

**Phạm vi:** Lexium 28E servo drive và BCH2 motor.
**Tài liệu gốc:** Lexium 28E and BCH2 Servo Drive System User Guide, EIO0000002454.04, 09/2025; firmware reference V1.78.
**Nguồn hãng:** [Schneider Electric – EIO0000002454](https://www.se.com/us/en/download/document/EIO0000002454/)

## 1. Nhận dạng thiết bị
- Dòng drive: LXM28E.
- Motor family: BCH2.
- Manual có mô tả EtherCAT, HMI 7-segment, parameter P0–P9, diagnostics, commissioning và error codes.
- Không nhầm với Lexium 28A hoặc Lexium 28S. Kiểm tra mã drive/motor, điện áp và revision trước khi thao tác.

## 2. Alarm OEM đã xác minh
| Mã | Ý nghĩa theo manual | Tham chiếu |
|---|---|---|
| AL001 | Short circuit giữa motor phases (và phase-to-ground tùy biến thể) | Trang 119 |
| AL003 | DC bus undervoltage; điều kiện monitor liên quan P4-24 LVL | Trang 198 |
| AL006 | Motor overload monitoring | P2-65, trang 191 |
| AL009 | Position deviation vượt ngưỡng P2-35 PDEV | P2-35, trang 191 |

Mã alarm được lấy từ tài liệu hãng. Causes/checks trong Repair là hướng khoanh vùng, không khẳng định linh kiện hỏng nếu chưa đo kiểm.

## 3. Một số điểm cần nhớ
- HMI hiển thị mã lỗi dạng ALnnn; parameter P0-01 chứa mã lỗi được phát hiện gần nhất.
- P4-00…P4-04 lưu lịch sử lỗi theo thứ tự mới nhất đến cũ hơn.
- AL001: manual mô tả drive monitor motor phases để phát hiện short circuit; khi phát hiện sẽ disable power stage.
- AL003: manual nêu DC bus thấp hơn P4-24 × √2 thì phát hiện AL003. Không tự ý thay đổi threshold để che lỗi.
- AL006: kiểm tra motor overload monitoring và đặc tuyến tải đúng BCH2.
- AL009: kiểm tra position deviation monitoring, target/actual position và cơ khí.

## 4. An toàn và commissioning
- Chỉ người có chuyên môn phù hợp mới làm việc với thiết bị điện công nghiệp.
- Cô lập nguồn và chờ DC bus xả trước khi tháo dây.
- Không bypass STO, limit switch hoặc interlock.
- Holding brake không phải safety function hay service brake; tải có thể rơi phải có biện pháp giữ độc lập.
- Không thay đổi cấu hình output BRKR hoặc reset factory khi chưa xác minh mạch phanh; manual cảnh báo có thể gây nhả phanh ngoài ý muốn.
- Không megger xuyên qua drive/encoder; tách thiết bị điện tử theo hướng dẫn hãng.

## 5. Nguồn và trang tham khảo
- EIO0000002454.04, 09/2025: About the Book / Validity Note, trang 9–10.
- Drive Installation – Monitoring / AL001, trang 119.
- Monitoring Functions, trang 90.
- P2-35 PDEV / AL009 và P2-65 / AL006, trang 191.
- P4-24 LVL / AL003, trang 198.
- Alert Codes and Error Codes, bắt đầu trang 262.
- Tải PDF gốc từ tab **Manual** của module trong Repair-Handbook.
