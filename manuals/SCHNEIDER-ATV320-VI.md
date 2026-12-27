# Schneider Altivar Machine ATV320 – Ghi chú kỹ thuật tiếng Việt

> **Phạm vi:** Altivar Machine ATV320. Đối chiếu suffix, điện áp, firmware và revision trước khi dùng parameter hoặc sơ đồ.

## Tài liệu gốc
- Schneider Electric, **ATV320 Programming Manual**, document NVE41295, English V06, 2025-07-04.
- PDF lưu tại `manuals/original/SCHNEIDER_ATV320_Programming_Manual_NVE41295-06_EN.pdf`.
- [Trang tải chính thức Schneider Electric](https://www.se.com/nl/en/download/document/NVE41295/).

## Mã lỗi thường gặp
| Code | Ý nghĩa |
|---|---|
| OCF | Overcurrent |
| USF | Undervoltage |
| OHF | Drive overheating |
| OLF | Motor overload |
| OPF1 / OPF2 | Mất 1 pha / 3 pha ngõ ra motor |
| SCF1 / SCF3 / SCF4 | Ngắn mạch motor / chạm đất / IGBT short circuit |

## Pan bệnh
### OCF – Overcurrent
- Kiểm tra tải, kẹt cơ khí, ramp, cáp U/V/W và motor.
- Tách motor/cáp khỏi drive trước khi đo cách điện.
- Kiểm tra cấu hình motor và định mức drive; không tăng current limit để xóa lỗi.

### USF – Undervoltage
- Schneider FAQ xác nhận nguyên nhân thường gặp là nguồn thấp hoặc transient voltage dip.
- Đo điện áp line-to-line và kiểm tra sụt áp khi tải khởi động.
- Kiểm tra DC bus tại PA-PC bởi người đủ chuyên môn.
- Đối chiếu nhóm [UNDERVOLTAGE MGT] (USb-); không hạ ngưỡng để che lỗi.

### OHF – Drive overheating
- Kiểm tra quạt, đường gió, bụi bẩn, khoảng hở lắp đặt và nhiệt độ tủ.
- Kiểm tra tải và điều kiện derating.
- Không chạy tiếp khi quạt hỏng hoặc drive quá nhiệt lặp lại.

## An toàn
- Đo DC bus PA-PC là phép đo điện áp nguy hiểm.
- Không cắm/rút cáp motor khi drive đang cấp điện; không megger xuyên qua drive.
- Không bypass STO, interlock hoặc bảo vệ nhiệt.

## Nguồn đối chiếu
- ATV320 Programming Manual NVE41295 V06.
- Schneider Electric FAQ000224208 – What is a USF fault on ATV320: [FAQ chính thức](https://www.se.com/vn/vi/faqs/FAQ000224208/).
