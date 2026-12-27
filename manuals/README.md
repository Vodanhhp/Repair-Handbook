# Danh mục tài liệu Repair Handbook

## Lưu ý quan trọng về tình trạng bản dịch

Các file `.md` trong thư mục này hiện **không đồng nghĩa với bản dịch toàn văn manual gốc**. Phần lớn là ghi chú tra cứu, tóm tắt mã lỗi hoặc hướng dẫn khoanh vùng do biên soạn từ tài liệu hãng. Không được hiểu chúng là bản dịch đầy đủ nếu chưa có đối chiếu trang-mục với PDF gốc.

Tôi đã rà soát danh mục hiện có:
- Có **42 file Markdown tổng cộng**: 39 tài liệu kỹ thuật, 1 README, 1 file kiểm kê (`INVENTORY.md`) và 1 báo cáo trích xuất PDF (`PDF-SOURCE-AUDIT.md`).
- Có 21 PDF trong `manuals/original/`; trong đó có manual, troubleshooting guide và cả catalogue, không phải tất cả đều là manual dịch tương ứng.
- Nhóm PLC tổng quát (Siemens S7, Mitsubishi MELSEC, Omron SYSMAC, Delta PLC, Schneider Modicon, LS XGB/XGT) trước đây chỉ là ghi chú rất ngắn. Các file này đã được mở rộng thành hướng dẫn chẩn đoán thực địa, nhưng **vẫn không phải bản dịch toàn văn** và hiện chưa có PDF gốc tương ứng được lưu trong thư mục `original`.
- Nhóm INVT GD10/GD20/GD200A/GD27/GD350 và nhóm AVR/máy phát cũng là tài liệu tóm lược/tra cứu. Cần bổ sung PDF đúng revision và đối chiếu từng chương trước khi gọi là bản dịch.
- Nhóm servo có một số PDF gốc tương ứng trong `original/`; cần đối chiếu theo đúng model, revision và số trang. Catalogue không thay thế User Manual hoặc Troubleshooting Manual.

## Quy ước trạng thái từ nay

| Nhãn | Ý nghĩa |
|---|---|
| **Bản dịch đầy đủ** | Đã đối chiếu từ đầu đến cuối với đúng PDF gốc; giữ nguyên cấu trúc chương, bảng, cảnh báo, thông số, sơ đồ và số trang. |
| **Bản dịch một phần** | Chỉ rõ chương/mục/trang đã dịch; không suy rộng thành toàn bộ manual. |
| **Hướng dẫn tra cứu** | Nội dung biên soạn để chẩn đoán nhanh; không phải bản dịch. |
| **Chưa có bản gốc đối chiếu** | Chưa có PDF đúng model/revision hoặc nguồn hãng đủ để xác nhận. |

## Quy tắc biên soạn
1. Không rút gọn bảng mã lỗi, thông số cài đặt, trình tự đo, sơ đồ đấu dây hoặc cảnh báo an toàn trong phần được công bố là bản dịch.
2. Giữ nguyên mã tham số, tên chân, ký hiệu điện, đơn vị và mã lỗi; thêm giải thích tiếng Việt bên cạnh, không tự đổi tên.
3. Mỗi bản dịch phải ghi model/series, revision, ngôn ngữ và ngày phát hành của PDF gốc; ghi rõ chương, mục và trang đã dịch.
4. Nếu không có bản gốc, chỉ xuất bản dưới nhãn “Hướng dẫn tra cứu” hoặc “Chưa có bản gốc đối chiếu”.
5. Không tự tạo giá trị điện trở, điện áp, dòng, thời gian xả tụ, mã lỗi hay ngưỡng hiệu chỉnh. Các giá trị phải trích từ manual đúng model.
6. Khi có khác biệt giữa các revision, tách riêng hoặc ghi rõ khác biệt; không ghép bảng của nhiều đời máy thành một bảng chung.

## Tiến độ bản dịch theo trang\n\n- `INOVANCE-SV660N-VI.md`: ghi chú kỹ thuật/tra cứu cũ, không phải bản dịch toàn văn.\n- `INOVANCE-SV660N-TROUBLESHOOTING-VI.md`: bản dịch theo nguồn `SV660N Series Servo Drive Troubleshooting Guide`, Data Code 19011908, Revision B00 (04/2023). Đã dịch phần văn bản trích xuất ở trang PDF **1–92/93**; trang 93 không có text trích xuất và cần kiểm tra hình gốc. Bản dịch đang QA kỹ thuật; bảng mã lỗi trang PDF 87–91 đã được rà soát đối chiếu, còn kiểm tra hình trang 93 và rà soát toàn văn.\n- Báo cáo số trang, metadata và mẫu mục lục của PDF: [`PDF-SOURCE-AUDIT.md`](./PDF-SOURCE-AUDIT.md).\n- Bảng ghép và trạng thái đối chiếu: [`INVENTORY.md`](./INVENTORY.md).\n\n## PDF gốc đang lưu trong repository

Mở thư mục [manuals/original](./original/) để xem các PDF đã được đưa vào repo. Một số file là catalogue hoặc tài liệu troubleshooting riêng, nên cần xác định đúng loại tài liệu trước khi dịch.

## Nguồn tải chính hãng cho các nhóm còn thiếu
- [Siemens Industry Online Support](https://support.industry.siemens.com/)
- [Mitsubishi Electric FA](https://www.mitsubishielectric.com/fa/)
- [Omron Manuals & Resources](https://automation.omron.com/en/us/support/resources/manuals)
- [Delta Download Center](https://downloadcenter.deltaww.com/)
- [Schneider Electric Download Center](https://www.se.com/ww/en/download/)
- [LS ELECTRIC](https://www.ls-electric.com/)
- [INVT Download Center](https://www.invt.com/download)
- [STAMFORD / AvK Downloads](https://www.stamford-avk.com/downloads)
- [Leroy-Somer manuals](https://www.leroy-somer.com/_iframe/en/epg/downloads/manuals/search.php)
- [Mecc Alte Download Area](https://www.meccalte.com/en/download-area)


## Máy nén khí công nghiệp

- [Sổ tay chẩn đoán máy nén khí công nghiệp](./COMPRESSED-AIR-COMPRESSOR-DIAGNOSTICS-VI.md): tài liệu hướng dẫn hiện trường tổng hợp, **không phải bản dịch toàn văn manual OEM**.
- Danh mục web hiện có các nhóm Atlas Copco GA, Ingersoll Rand R/UP, Hitachi OSP/NEXT, Kobelco SG/VS và Fusheng SA/SAV.
- Các pan mới mặc định **Chưa kiểm chứng** và không đại diện cho mã alarm chính thức. Khi có máy cụ thể, phải bổ sung manual, wiring diagram, parts list và alarm list đúng model/serial trước khi ghi mã lỗi hoặc thông số.

- Bổ sung thêm Kaeser CSD/ASD/ASK/BSD, Sullair LS/ES, ELGi EG/EN và Quincy QR/QT piston; có thêm tình huống máy piston và máy trục vít không dầu. Tất cả pan vẫn **Chưa kiểm chứng** cho đến khi có manual đúng model và hồ sơ sửa chữa thực tế.


## Các nền tảng PLC bổ sung

- [Sổ tay chẩn đoán PLC bổ sung](./PLC-ADDITIONAL-PLATFORMS-VI.md): Rockwell Allen-Bradley, KEYENCE KV, Panasonic FP, ABB AC500, Beckhoff TwinCAT/EtherCAT và WAGO PFC/750. Đây là tài liệu tham khảo tổng hợp, không phải bản dịch manual OEM.
- Danh mục web có thêm 6 hồ sơ; mỗi hồ sơ gồm hai tình huống khoanh vùng ban đầu. Tất cả pan ở trạng thái **Chưa kiểm chứng**; không có mã alarm hoặc ngưỡng đo OEM tự đặt.

- [Pan điện PLC – nguồn, DI/DO và module](./PLC-ELECTRICAL-TROUBLESHOOTING-VI.md) – 9 tình huống tham khảo, đều chưa kiểm chứng.


## Pan điện Servo

- [Sổ tay pan điện Servo](./SERVO-ELECTRICAL-TROUBLESHOOTING-VI.md): tài liệu hướng dẫn hiện trường tổng hợp cho servo drive, **không phải bản dịch toàn văn manual OEM**.
- Gồm 15 tình huống pan điện theo triệu chứng: nguồn AC/điều khiển, cáp U/V/W, encoder/feedback, tái sinh, nối đất/shield, xung lệnh, I/O, contactor, quá nhiệt, cách điện, EMC và terminal.
- Tất cả pan ở trạng thái **Chưa kiểm chứng**; không tự tạo mã lỗi OEM, ngưỡng đo, pinout hay tham số. Cần manual đúng model/revision và hồ sơ sửa chữa thực tế để nâng trạng thái.
## Bộ điều khiển nhiệt độ và cảm biến công nghiệp

- [Tra cứu bộ điều khiển nhiệt độ và cảm biến công nghiệp](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md): Omron E5CC, Omron E3Z, Omron E2E, KEYENCE PZ-G và Panasonic CX-400.
- Các dòng trên được thêm vào mục **Linh phụ kiện** dùng chung, không buộc phải gắn với một máy cụ thể. Mỗi linh kiện có trang thông số, link tài liệu hãng và pan bệnh tham khảo.
- Tài liệu chính hãng chỉ được dùng cho đúng model/series; pan do tổng hợp đều ở trạng thái **Chưa kiểm chứng**. Chưa có tài liệu hãng đáng tin cậy thì không thêm model đó.

- Bổ sung 4 hồ sơ: Panasonic DP-100 (áp suất), Omron E2K-L (mức chất lỏng), Omron E52 (Pt100/thermocouple) và Omron E8F2 (áp suất, đã discontinued – chỉ tham khảo bảo trì). Chi tiết trong [tài liệu linh kiện](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md). Thêm 12 pan tổng hợp, tất cả chưa kiểm chứng.

- Bổ sung 3 profile linh kiện: Omron E8FC-25 (cảm biến lưu lượng), SMC PF3W (công tắc lưu lượng nước), SMC IS10 (công tắc áp suất cơ). Thêm 12 pan bệnh; riêng E8FC có mã OEM Err/oUL, Err/dAL, Err/545x, Err/tUnE tham chiếu manual. Xem [tài liệu linh kiện](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md).


## Pan điện Biến tần (VFD)

- [Sổ tay pan điện Biến tần](./INVERTER-ELECTRICAL-TROUBLESHOOTING-VI.md): tài liệu hướng dẫn hiện trường tổng hợp cho biến tần (VFD), **không phải bản dịch toàn văn manual OEM**.
- Gồm 18 tình huống pan điện theo triệu chứng: quá dòng/quá áp/thấp áp, cham dat, quá tải motor/bien tan, quá nhiệt, mat pha dau vao/dau ra, dien tro ham, cable qua dai, ngan mach, PID, EEPROM, phat hien dong, quat, truyen thong, terminal/contactor.
- Mã lỗi tham khao tu manual: Delta MS300, Fuji FRENIC-Mini C2, Mitsubishi FR-D700, LS iG5A, Schneider ATV320, INVT GD10/20/200A/27/350.
- Tat ca pan o trang thai **Chua kiem chung**; khong tu tao ma loi OEM, nguong do, pinout hay tham so.
- Bổ sung 3 profile: Danfoss MBS 3000/3050 (áp suất thủy lực), Gems LS-7 (công tắc mức phao) và SMC PFMB7 (lưu lượng khí nén). Thêm 9 pan tham khảo, tất cả chưa kiểm chứng. Chi tiết trong [tài liệu linh kiện](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md).


- Bổ sung 3 profile linh kiện có tài liệu hãng: SMC ISE20A (cảm biến áp suất khí nén), SMC D-M9N/P/B (cảm biến từ xi lanh) và Phoenix Contact MINI MCR-SL-PT100-UI-NC 2864273 (bộ chuyển đổi Pt100 sang analog). Thêm 9 pan tổng hợp, tất cả **Chưa kiểm chứng**; thông số được khóa theo đúng model/suffix trong [tài liệu linh kiện](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md).

- Bổ sung 3 profile linh kiện có tài liệu hãng: Omron E6B2-C incremental encoder, Autonics PRD proximity sensor dùng phát hiện tốc độ/xung, Autonics CT Series programmable counter. Thêm 9 pan tổng hợp, tất cả **Chưa kiểm chứng**; chú ý output/suffix và tần số xung trong [tài liệu linh kiện](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md).
