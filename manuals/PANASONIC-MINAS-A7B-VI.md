# Panasonic MINAS A7B – tài liệu tham khảo

## Phạm vi
MINAS A7B là nhánh servo driver EtherCAT. Panasonic liệt kê Operating Instructions (Overall), Tuning và tài liệu kỹ thuật riêng.

## Manual chính hãng
- [Panasonic – MINAS A7B Series, mục Manual](https://industry.panasonic.com/global/en/downloads?series_cd=3903&tab=manual)
- [Panasonic – ví dụ trang sản phẩm A7B MADN081BE](https://industry.panasonic.com/global/en/products/motor/fa-motor/ac-servo_driver/number/madn081be)

## Lưu ý chẩn đoán
Không nhập mã alarm khi chưa đối chiếu manual A7B. Khi có lỗi truyền thông, cần phân biệt alarm drive, trạng thái EtherCAT master, cáp/mạng và cấu hình ESI; không tự quy kết lỗi driver.

## An toàn
Ghi lại alarm và trạng thái network trước khi reset. Cô lập nguồn trước khi thao tác dây động lực và chờ xả tụ theo manual.
