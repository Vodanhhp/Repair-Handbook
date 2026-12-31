# Omron 1S Series — ghi chú kỹ thuật tiếng Việt

> Phạm vi: R88D-1SN…-ECT / R88M-1… thuộc 1S-series EtherCAT theo User's Manual I586-E1-19. Không áp dụng bảng lỗi này cho dòng G5, G5-series hoặc 1S incremental encoder variant nếu khác manual.

## Nhận dạng và cấu hình
- Ghi đủ mã Servo Drive R88D và Servo Motor R88M, hậu tố ECT, công suất và điện áp.
- Dòng này tích hợp EtherCAT; kiểm tra topology, node và trạng thái EtherCAT cùng trạng thái servo.
- Đối chiếu cặp drive–motor, loại encoder và cáp trước khi thay linh kiện.

## Alarm đã xác nhận trong I586
| Error No. (hex main.sub) | Ý nghĩa |
|---|---|
| 14.00 | Overcurrent Error |
| 15.00 | Servo Drive Overheat |
| 15.01 | Motor Overheat Error |
| 16.00 | Overload Error |
| 18.00 | Regeneration Overload Error |
| 18.01 | Regeneration Circuit Error |
| 18.02 | Regeneration Processing Error |

## Trình tự chẩn đoán
1. Ghi main/sub error number, event code, trạng thái EtherCAT và thời điểm xuất hiện.
2. Kiểm tra history/event log trước khi reset.
3. Cô lập nguồn, chờ xả điện theo manual và xác nhận an toàn trước khi tháo connector.
4. Kiểm tra U/V/W, cáp encoder, cáp điện trở tái sinh, tiếp địa và tải cơ.
5. Với overload, xem load ratio; với regeneration overload, đối chiếu loại/trị số điện trở và profile giảm tốc.
6. Chạy thử ở điều kiện không tải hoặc tải nhẹ chỉ khi quy trình máy cho phép.

## Lưu ý an toàn
- Không tháo/cắm cáp motor, encoder hoặc EtherCAT khi drive còn điện.
- Không megger xuyên qua Servo Drive; tách thiết bị điện tử theo hướng dẫn.
- Không bỏ qua STO, E-stop hoặc interlock.
- Error No. là mã hex main/sub; không đọc nhầm thành mã thập phân.

## Nguồn
- Omron, *1S-series with Built-in EtherCAT Communications User's Manual*, I586-E1-19, Chapter 12 Troubleshooting, PDF pp. 12-20–12-23 và Appendix.
- [Omron 1S User's Manual I586-E1-19 (PDF chính hãng)](https://files.omron.eu/downloads/latest/manual/en/i586_1s_series_users_manual_en.pdf?v=0).
- [Trang sản phẩm Omron 1S](https://industrial.omron.eu/en/products/1s-servo-motor). PDF gốc không lưu trong repository.
