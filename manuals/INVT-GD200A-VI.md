# INVT Goodrive200A (GD200A) – Ghi chú tra cứu tiếng Việt

> Ghi chú tra cứu, không phải bản dịch đầy đủ. Cần tải đúng manual GD200A theo model, voltage class và revision từ INVT Download Center.

## Phân biệt mã và hiện tượng

- OC1 / OC2 / OC3: quá dòng theo giai đoạn tăng tốc / giảm tốc / chạy ổn định.
- OV1 / OV2 / OV3: quá áp theo giai đoạn tăng tốc / giảm tốc / chạy ổn định.
- UV: thấp áp DC bus.
- OL1 / OL2: quá tải motor / quá tải biến tần.
- OH1 / OH2: quá nhiệt module chỉnh lưu / nghịch lưu.
- OUT1 / OUT2 / OUT3: bảo vệ tầng công suất theo pha; cần xác nhận tên mã trên đúng manual.
- SPI / SPO: mất pha đầu vào / đầu ra nếu có trong revision đang dùng.

## Trường hợp SPO cần lưu ý

INVT đã công bố ca GD200A-075G-4 báo SPO. Kiểm tra tĩnh mạch chính của drive và điện áp không tải chưa đủ kết luận. Trong ca này, cuộn output reactor nằm giữa biến tần và motor bị cháy, gây mất pha khi nối tải.

## Quy trình kiểm tra

1. Ghi model đầy đủ, mã lỗi và dữ liệu lịch sử.
2. Cô lập nguồn, chờ xả DC bus.
3. Kiểm tra toàn tuyến U/V/W, reactor, contactor, terminal và motor.
4. Tách motor/cáp khỏi drive trước khi đo cách điện.
5. Chỉ reset sau khi xử lý nguyên nhân; không bypass bảo vệ.

**Nguồn:** INVT product information GD200A và FAQ chính hãng về lỗi SPO trên GD200A-075G-4. Manual đúng model cần tra tại INVT Download Center.
