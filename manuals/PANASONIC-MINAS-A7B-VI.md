# Panasonic MINAS A7B – tài liệu tham khảo

## Phạm vi
MINAS A7B là nhánh servo driver EtherCAT. Phân biệt đúng model Standard / Multi-function / Application specialized và revision manual.

## Manual chính hãng
- [Panasonic – MINAS A7B Series, mục Manual](https://industry.panasonic.com/global/en/downloads?series_cd=3903&tab=manual)
- [Panasonic – ví dụ trang sản phẩm A7B MADN081BE](https://industry.panasonic.com/global/en/products/motor/fa-motor/ac-servo_driver/number/madn081be)
- Technical Reference – Communication Specification: [PDF chính hãng](https://industry.panasonic.eu/storage/custom-upload/Factory%20%26%20Automation/Industrial%20Motors/Manuals/mn_minas_a7b_ethercat_communcation_specification_pid_en.pdf)

## Pan lỗi đã nhập
- Err11.0.0: Control power supply undervoltage protection.
- Err12.0.0: Overvoltage protection.
- Err13.1.0: Main power supply undervoltage protection (AC interrupt detection).
- Err16.0.0: Overload protection.

Các mã và tên alarm trên được đối chiếu tài liệu A7B của Panasonic. Khi đọc lỗi EtherCAT cần ghi đủ main/sub/primary-cause number; không chỉ ghi một số rút gọn. Không lấy mã A7B áp sang A7N/RTEX. Nội dung kiểm tra là hướng khoanh vùng, không thay thế bảng handling chính thức và không được reset trước khi loại bỏ nguyên nhân.

## An toàn
Ghi lại alarm và trạng thái network trước khi reset. Cô lập nguồn trước khi thao tác dây động lực và chờ xả tụ theo manual. Không thay đổi ESI, mapping hoặc chu kỳ EtherCAT khi chưa backup cấu hình.
