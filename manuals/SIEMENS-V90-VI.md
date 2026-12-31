# Siemens SINAMICS V90 + SIMOTICS S-1FL6 — ghi chú kỹ thuật tiếng Việt

> Phạm vi: tài liệu vận hành SINAMICS V90 / SIMOTICS S-1FL6. V90 có biến thể PTI và PN (PROFINET), nguồn và motor có nhiều cấp điện áp. Luôn đối chiếu mã order number và phiên bản manual.

## Nhận dạng
- Ghi mã 6SL3210… của drive, mã 1FL6… của motor và PTI/PN variant.
- Xác định nguồn vào, điện áp motor, encoder, phanh và loại điều khiển.
- V-ASSISTANT dùng để commissioning, monitor và tuning; không áp dụng parameter giữa PTI/PN tùy tiện.

## Các nhóm pan cần tra manual
| Hiện tượng | Hướng kiểm tra theo manual |
|---|---|
| Drive báo fault khi cấp nguồn | Kiểm tra nguồn đầu vào, wiring, PE và đúng voltage class |
| Overcurrent / motor không quay | Kiểm tra U/V/W, motor cable, short/ground fault và tải cơ |
| DC-link overvoltage khi giảm tốc | Kiểm tra tải tái sinh, điện trở hãm và thời gian giảm tốc |
| Motor overload / quá nhiệt | Kiểm tra tải, phanh, duty cycle, thông gió và motor-drive pairing |
| Không nhận lệnh PLC | Phân biệt PTI với PN; kiểm tra pulse input hoặc PROFINET, telegram và cấu hình PLC |
| Motor rung / sai vị trí | Kiểm tra coupling, tải, motor data, encoder và tuning |

> Các hàng trên là nhóm triệu chứng và quy trình khoanh vùng; không gán số F/A cụ thể khi chưa xác minh đúng phiên bản PTI/PN và firmware.

## Quy trình
1. Ghi mã fault/alarm đầy đủ trên BOP/V-ASSISTANT và trạng thái PLC.
2. Xác nhận PTI hay PN; không dùng sơ đồ giao tiếp của biến thể còn lại.
3. Cô lập nguồn tối thiểu 5 phút theo manual, sau đó kiểm tra thiết bị đã hết điện.
4. Kiểm tra terminal nguồn, PE, dây U/V/W, encoder và brake.
5. Kiểm tra nguồn 24 V cho drive/brake và sụt áp trên cáp phanh nếu motor không nhả.
6. Commissioning/JOG ở tốc độ thấp, motor không tải nếu điều kiện máy cho phép; kiểm soát vùng chuyển động.

## An toàn
- Manual yêu cầu chờ ít nhất 5 phút sau khi ngắt nguồn trước khi đấu dây và xác nhận thiết bị hết điện.
- Không đảo pha U/V/W để thử; không đấu nguồn lưới vào đầu ra motor.
- Không thường xuyên đóng/ngắt nguồn để reset.
- STO phải đấu theo thiết kế an toàn; tuyệt đối không bypass.

## Nguồn
- Siemens, *SINAMICS V90, SIMOTICS S-1FL6 Operating Instructions*, 6SL3298-0AV60-0BP0 (PTI, English).
- Siemens, *SINAMICS V90, SIMOTICS S-1FL6 Operating Instructions*, A5E37208830 (PN, English).
- [SINAMICS V90 Operating Instructions – PTI, 6SL3298-0AV60-0BP0 (PDF Siemens)](https://support.industry.siemens.com/cs/attachments/93005218/SINAMICS_V90_OPI_en-US_en-US.pdf).
- [Siemens Support – SINAMICS V90](https://support.industry.siemens.com/cs/ww/en/view/109480673): chọn đúng PTI/PN, voltage class và revision trước khi tải.
- PDF OEM không lưu trong repository.
