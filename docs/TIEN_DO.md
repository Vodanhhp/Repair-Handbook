# Tiến độ · Sơ đồ chân Repair Handbook (kiểu datasheet)

Cập nhật: 2027-01-02

## Đã xong
- [x] Đợt 1: 12 model biến tần (assets/diagrams/inverter-pinouts.js) chuyển sang schema `pins`.
- [x] Đợt 2: các model thiết bị (servo, PLC, cảm biến, bộ điều nhiệt) trong assets/diagrams/device-pinouts.js.
- [x] Xóa 3 file SVG chân cũ; chân chỉ lấy từ manual/datasheet hãng, có ghi nguồn từng model.
- [x] Renderer mới assets/diagrams/pinout-schematic.js: sơ đồ mạch điện kiểu datasheet (nền trắng, nét mảnh, ký hiệu IEC), khối U1 giữa, dây màu theo loại tín hiệu.
- [x] Nút "Xem sơ đồ" mở toàn màn hình: zoom hai ngón / nút + − / phím + −, kéo để di chuyển, "Về giữa", "Đóng" hoặc Esc. SVG chỉ dựng khi bấm nên trang vẫn nhẹ.
- [x] Nút "Bảng chân" ẩn/hiện bảng chữ. Đã bỏ tab "Sơ đồ" bị trùng.
- [x] Sửa lỗi bấm "Xem sơ đồ" mà khung trắng: SVG thiếu width/height nên co về 0.
- [x] Kiểm tra trên trang live: máy tính và khổ điện thoại 375px, hình vừa khung và căn giữa, zoom, kéo, đóng đều chạy.
- [x] APK Android: gói www có assets/diagrams và `zoomEnabled: true`; build thủ công thành công, đã kiểm tra bên trong APK.
- [x] Workflow build-apk.yml chỉ chạy tay (workflow_dispatch). Đẩy code lên main chỉ cập nhật web.
- [x] Rà lại toàn bộ dữ liệu chân so với manual hãng (2027-01-02): 12 biến tần không phát hiện sai cần sửa. Thiết bị sửa 2 model:
  - `asda-b2`: CN1 đúng 44 chân, xóa 6 chân bịa (45–50); chân 29 = GND analog signal ground (không phải /HPULSE). Theo Delta ASDA-B2 manual p.3-18/3-19.
  - `asda-a2`: chân 20 VCC = +12 V (không phải +5 V); chân 12/13/19/44 = GND analog; chân 36 SIGN, 37 /SIGN, 35 PULL HI (SIGN), 39 PULL HI (PULSE); chân 48 OCZ open-collector. Theo Delta ASDA-A2 manual p.3-33/3-35.
  - `omron-e2e`: đổi URL manual sang datasheet chính thức còn mở được.

## Đang làm
- [ ] Cài APK mới (release apk-latest) trên điện thoại, gỡ app cũ trước, rồi thử "Xem sơ đồ", zoom, kéo thực tế.

## Còn lại (khi cần)
- [ ] Bổ sung pin map chi tiết cho các model hiện chỉ ở mức connector: mr-j4, mr-je, minas-a6 (X4 một phần), leadshine-el7, lexium-28e (cần manual pin table từng mode).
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
- `6a70285b` dữ liệu chân đã rà theo manual (device-pinouts.js)
