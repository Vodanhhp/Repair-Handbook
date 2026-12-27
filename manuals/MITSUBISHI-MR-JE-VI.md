# Mitsubishi MELSERVO MR-JE – Ghi chú kỹ thuật tiếng Việt

**Phạm vi:** MR-JE-_A / MR-JE-_B / MR-JE-_C. Phải đọc đầy đủ mã amplifier và mode điều khiển trước khi áp dụng.
**Tài liệu gốc:** Servo Amplifier Instruction Manual (Trouble Shooting), SH-030166 Ver.G. Bản MR-JE-_A Positioning Mode SH-030150 Ver.C là tài liệu riêng cho biến thể A ở Positioning Mode.
**Nguồn hãng:** [Mitsubishi Electric – Servo manuals](https://www.mitsubishielectric.com/fa/download/search.page?kisyu=%2Fservo&mode=manual)

## 1. Nhận dạng thiết bị
- Dòng: MELSERVO-JE.
- Các biến thể được manual troubleshooting bao phủ: MR-JE-_A, MR-JE-_B, MR-JE-_C.
- Không suy luận kiểu giao tiếp, pinout hoặc cách reset chỉ từ tên MR-JE; đối chiếu hậu tố A/B/C, sơ đồ máy và revision manual.
- Manual troubleshooting mô tả riêng cách xóa alarm theo từng biến thể. MR-JE-A dùng RES/SET/MR Configurator2; B có error reset từ controller/CPU reset tùy tình huống; C có các phương thức reset tương ứng.

## 2. Các alarm OEM đã đối chiếu
| Alarm | Ý nghĩa trong manual | Ghi chú kiểm tra |
|---|---|---|
| AL.10.1 | Voltage drop in the power | Kiểm tra nguồn cấp và sụt áp |
| AL.16 | Encoder initial communication error | Đọc detail number 16.x, kiểm tra feedback |
| AL.30 | Regenerative error | Kiểm tra hệ tái sinh, tải và giảm tốc |
| AL.50 / AL.51 | Overload 1 / Overload 2 | Kiểm tra tải, duty cycle và làm mát |

Các mã trên là mã OEM. Phần causes/checks trong Repair là trình tự khoanh vùng thực tế, cần xác nhận bằng phép đo và đúng biến thể.

## 3. Trình tự kiểm tra cơ bản
1. Ghi mã alarm đầy đủ, detail number, trạng thái máy và điều kiện xuất hiện.
2. Tắt Servo-on, dừng máy theo quy trình an toàn, cô lập nguồn.
3. Chờ tối thiểu 15 phút và xác nhận charge lamp tắt trước khi kiểm tra dây.
4. Kiểm tra cơ khí, nguồn, U/V/W, encoder và regenerative resistor theo đúng sơ đồ.
5. Chỉ reset sau khi nguyên nhân đã được loại bỏ và bảo đảm không có lệnh chạy ngoài ý muốn.

## 4. Cảnh báo quan trọng
- Không reset lặp lại AL.30, AL.45, AL.46, AL.50, AL.51. Manual yêu cầu loại bỏ nguyên nhân, để nguội ít nhất 30 phút rồi mới tiếp tục.
- Sau AL.25 Absolute position erased, phải thực hiện lại home position setting theo manual trước khi chạy định vị.
- Không megger xuyên qua servo amplifier/encoder.
- Không đấu contactor giữa đầu ra U/V/W của amplifier và motor.
- Không dùng manual MR-JE-A Positioning Mode làm tài liệu thay thế cho MR-JE-B/C.

## 5. Nguồn và trang tham khảo
- SH-030166 Ver.G: Chapter 1 – Servo Amplifier Troubleshooting; alarm list, remedies, warning list.
- SH-030166 Ver.G: AL.16 detail 16.x; AL.30; AL.50/AL.51.
- SH-030150 Ver.C: MR-JE-_A Positioning Mode – tài liệu bổ sung riêng cho A.
- Tải PDF gốc từ tab **Manual** của module trong Repair-Handbook.
