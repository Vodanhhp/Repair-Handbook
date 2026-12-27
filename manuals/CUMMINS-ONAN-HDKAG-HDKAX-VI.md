# Cummins Onan HDKAG / HDKAX – Sổ tay chẩn đoán

## Tài liệu gốc
- [HDKAG Service Manual 0981-0516 (PDF)](https://www.cummins.com/sites/default/files/2024-10/0981-0516-i9-hdkag-service-manual.pdf)
- [HDKAX Service Manual 0981-0522 (PDF)](https://www.cummins.com/sites/default/files/2024-10/0981-0522-i32-hdkax-service-manual.pdf)
- [Cummins Manuals & Technical Documents](https://www.cummins.com/en-apac/support/manuals)

Manual HDKAG xác nhận có phần troubleshooting cho control và generator set, kèm basic wiring diagrams/schematics. HDKAX có service manual riêng. Không dùng chéo sơ đồ hoặc thông số giữa hai họ.

## Trình tự chẩn đoán – không đề / không nổ
1. Ghi model, serial, controller, alarm và trạng thái trước khi reset.
2. Kiểm tra ắc quy, sụt áp lúc đề, mass, fuse, relay và solenoid.
3. Kiểm tra Emergency Stop, remote start và các interlock.
4. Nếu động cơ quay nhưng không nổ, chuyển sang kiểm tra nhiên liệu và engine manual đúng động cơ.
5. Chỉ kết luận lỗi controller sau khi đã xác nhận nguồn, input, output và dây dẫn.

## Trình tự chẩn đoán – chạy nhưng không có AC
1. Đo tần số và điện áp đầu ra; ghi cả không tải và có tải.
2. Kiểm tra CB, cầu chì, terminal và sơ đồ đầu ra đúng model.
3. Kiểm tra sensing, AVR và hệ kích từ theo manual.
4. Kiểm tra PMG/diode/cuộn dây chỉ theo phép đo và giới hạn hãng.
5. Không áp dụng một trị số kích từ chung cho mọi tổ máy.

## Lưu ý
Tình huống trong web là hướng dẫn khoanh vùng theo manual, chưa được xác nhận là ca sửa thực tế. Cô lập auto-start/ATS, ắc quy và tải trước khi thao tác; không bypass E-stop hoặc bảo vệ.
