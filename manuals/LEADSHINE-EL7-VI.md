# Leadshine EL7 – Ghi chú kỹ thuật tiếng Việt

**Phạm vi:** EL7 AC Servo Drive theo User Manual của Leadshine. EL7-EC là biến thể riêng, dùng manual EL7-EC khi nameplate ghi EL7-EC.
**Tài liệu gốc:** User Manual of EL7 AC Servo Drive, Chapter 6 – Alarm and Processing.
**Nguồn hãng:** [Leadshine](https://www.leadshine.com/)

## 1. Nhận dạng và phạm vi
- Đọc đầy đủ mã model, công suất, điện áp và suffix trên nameplate.
- Manual EL7 liệt kê các nhóm alarm về dòng điện, DC bus, quá tải, encoder, position deviation và EEPROM.
- Không suy diễn pinout hoặc dải điện áp từ một model EL7 sang model khác.

## 2. Alarm OEM đã đối chiếu
| Mã | Ý nghĩa theo manual |
|---|---|
| Er 0A0 / Er 0A1 | Current detection circuit error |
| Er 0A3 | U/V/W wire disconnection error |
| Er 0C0 | Over-voltage of DC bus |
| Er 0d0 / Er 0d2 | Under-voltage / lack of supply power |
| Er 0E0 / Er 0E1 | Over-current / over-current of IPM |
| Er 0f0 | Over-heat of drive |
| Er 100 / Er 101 | Over-load |
| Er 120 | Discharge overload |
| Er 150 / Er 151 | Encoder disconnection / communication error |
| Er 180 | Position overproof |
| Er 190 | Excessive vibration |

Mã lỗi được giữ nguyên theo bảng hãng; trình tự khoanh vùng trong Repair là hướng dẫn kỹ thuật, không thay thế chẩn đoán tại máy.

## 3. Quy trình chẩn đoán gợi ý
1. Ghi đúng mã Er và điều kiện xuất hiện; kiểm tra error history.
2. Tắt Servo-on, cô lập nguồn và chờ DC bus xả theo manual.
3. Kiểm tra nguồn cấp, PE, U/V/W, encoder và connector; không tháo lắp khi đang cấp điện.
4. Kiểm tra cơ cấu truyền động và tải thực tế.
5. So sánh mã motor/drive và thông số cài đặt với manual đúng biến thể.
6. Thử không tải trước khi thử có tải sau khi xác nhận an toàn.

## 4. Cảnh báo
- Nối PE tin cậy cho drive và motor.
- Không megger xuyên qua drive hoặc encoder.
- Điện trở tái sinh và heat sink có thể nóng sau khi ngắt điện.
- Không tắt nguồn trong khi EEPROM đang ghi dữ liệu.
- Không tự ý sửa parameter bảo vệ để xóa alarm.

## 5. Nguồn và trang tham khảo
- Leadshine EL7 User Manual: Chapter 6 – Alarm and Processing; Table 6.1 / 6.2, khoảng trang 108–109.
- Chapter 7: panel operation, abnormal alarm và trial run; phần cảnh báo an toàn trước khi vận hành.
- EL7-EC có manual riêng; chỉ mở tài liệu EL7-EC nếu model thực tế khớp.
- Tải PDF gốc từ tab **Manual** của module trong Repair-Handbook.
