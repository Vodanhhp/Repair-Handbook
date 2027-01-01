# Tiến độ · Sơ đồ chân Repair Handbook (kiểu datasheet)

Cập nhật: 2027-01-02

## Đã xong
- [x] Đợt 1: 12 model biến tần (assets/diagrams/inverter-pinouts.js) chuyển sang schema `pins`, tổng 407 chân.
- [x] Đợt 2: 13 model thiết bị (servo, PLC, cảm biến, bộ điều nhiệt) trong assets/diagrams/device-pinouts.js, tổng 270 chân.
- [x] Xóa 3 file SVG chân cũ; chân chỉ lấy từ manual/datasheet hãng, có ghi nguồn từng model.
- [x] Renderer mới assets/diagrams/pinout-schematic.js: sơ đồ mạch điện kiểu datasheet (nền trắng, nét mảnh, ký hiệu IEC), khối U1 giữa, dây màu theo loại tín hiệu.
- [x] Nút "Xem sơ đồ" mở toàn màn hình: zoom bằng hai ngón / nút + − / phím + −, kéo để di chuyển (1 ngón hoặc chuột), nút "Về giữa", "Đóng" hoặc Esc. SVG chỉ dựng khi bấm nên trang vẫn nhẹ.
- [x] Nút "Bảng chân" ẩn/hiện bảng chữ. Đã bỏ tab "Sơ đồ" bị trùng với nút "Xem sơ đồ".
- [x] Sửa lỗi bấm "Xem sơ đồ" mà khung trắng: SVG thiếu width/height nên co về 0; đã thêm kích thước và căn vừa màn hình.
- [x] Kiểm tra trên trang live: máy tính và khổ điện thoại 375px, hình vừa khung và căn giữa, zoom, kéo, đóng đều chạy.
- [x] APK Android: gói www đã có assets/diagrams (inverter-pinouts.js, device-pinouts.js, pinout-schematic.js) và `zoomEnabled: true`; build GitHub Actions cho commit 9070741a thành công, đã tải về kiểm tra bên trong APK.
- [x] Workflow build-apk.yml chỉ chạy tay (workflow_dispatch). Đẩy code lên main giờ chỉ cập nhật web, không tự build APK.

## Đang làm
- [ ] Cài APK mới (release apk-latest) trên điện thoại, gỡ app cũ trước, rồi thử bấm "Xem sơ đồ", zoom, kéo thực tế.

## Còn lại (khi cần)
- [ ] Thêm model mới nếu Tuấn muốn (mỗi model phải có manual/datasheet hãng để đối chiếu chân).
- [ ] Zoom cả trang trong app (đã để lại sau).

## Commit chính trên nhánh main
- `dc8877c` thêm renderer đợt 1, xóa SVG cũ
- `77293b1` sửa lỗi vẽ chân
- `097c1e18` đợt 2 device-pinouts.js
- `db26dd04`, `1751acfc` renderer kiểu datasheet + overlay + sửa khung/nhãn
- `ba656db4`, `a8a10144`, `08cc8ac8` sửa lỗi mở sơ đồ không thấy hình
- `39f5b742` bỏ tab "Sơ đồ" trùng, thêm nút "Bảng chân"
- `9070741a` APK gói kèm assets/diagrams + bật zoomEnabled + thêm docs/TIEN_DO.md
- `8b82c7b7` workflow build-apk.yml chỉ chạy tay
