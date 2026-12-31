# Siemens SINAMICS G120C – Ghi chú kỹ thuật tiếng Việt

> **Phạm vi:** SINAMICS G120C. Xác minh mã 6SL..., power module, firmware và phiên bản manual; không dùng lẫn tài liệu G120/G120D.

## Tài liệu gốc
- Siemens, **SINAMICS G120C Operating Instructions**, English 02/2026.
- PDF gốc không lưu trong repository theo quy ước dự án; sử dụng cổng Siemens Support/Download ở trên để chọn đúng firmware và revision.
- [Siemens SiePortal – SINAMICS G120C](https://sieportal.siemens.com/en-ww/products-services/10176713).
- List Manual / Fault Messages: [Siemens Industry Online Support – 109751318](https://support.industry.siemens.com/cs/ww/en/view/109751318).

## Cách đọc trạng thái
- Fxxxxx: Fault; thường làm drive dừng và cần acknowledge sau khi đã xử lý nguyên nhân.
- Axxxxx: Warning; không nhất thiết làm dừng drive.
- Ghi lại fault history và trạng thái vận hành trước khi acknowledge.

## Các mã đã đối chiếu
| Code | Ý nghĩa |
|---|---|
| F30004 | Converter overtemperature |
| F30005 | I2t inverter overload |
| F30011 | Line phase failure |
| F30015 | Motor cable phase failure |
| F30021 | Ground fault |

## Quy trình kiểm tra
1. Ghi mã Fxxxxx/Axxxxx, tần số, dòng, tải và thời điểm phát sinh.
2. Cô lập nguồn, chờ DC link xả theo manual.
3. Kiểm tra nguồn vào, cầu chì và pha nguồn với F30011.
4. Kiểm tra motor cable/terminal và motor với F30015/F30021; tách cáp khỏi drive trước khi đo cách điện.
5. Với F30005, đối chiếu dòng định mức motor/power module và chu kỳ tải.
6. Với F30004, kiểm tra quạt, lọc gió, nhiệt độ môi trường và thông gió tủ.
7. Chỉ acknowledge sau khi nguyên nhân được loại trừ.

## An toàn
- Không đo cách điện xuyên qua power module.
- Không reset liên tục hoặc bypass protective functions.
- Không thao tác DC link khi chưa đo xác nhận an toàn.
