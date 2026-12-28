# Panasonic MINAS A7N – tài liệu tham khảo

## Phạm vi
MINAS A7N là nhánh servo driver RTEX. Không dùng mã alarm hoặc quy trình EtherCAT của A7B thay cho A7N.

## Manual chính hãng
- [Panasonic – MINAS A7N Series, mục Manual](https://industry.panasonic.com/global/en/downloads?series_cd=3902&tab=manual)

## Pan lỗi / hướng khoanh vùng đã nhập
- Nhóm hiện tượng mất truyền thông RTEX: đây là nhóm chẩn đoán, **không phải mã alarm Err do Panasonic đặt**.
- Manual A7N mô tả giám sát phản hồi RTEX và cho biết có thể kiểm tra nguyên nhân alarm bằng RTEX alarm command.
- Kiểm tra cáp STP, connector, shield/ground, routing cáp, trạng thái node/host và chu kỳ truyền thông theo đúng manual A7N cùng tài liệu bộ điều khiển chủ.

Chưa thêm mã Err cụ thể cho A7N trong mục này khi chưa trích được đúng bảng protection function của bản manual A7N tương ứng. Không sao chép mã từ A7B hoặc nguồn không chính hãng.

## An toàn
Ghi lại trạng thái RTEX, alarm drive và trạng thái master trước khi reset. Cô lập nguồn và tuân thủ thời gian xả tụ trước khi thao tác phần công suất.
