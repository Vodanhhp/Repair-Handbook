# Tiến độ · Sơ đồ chân Repair Handbook (kiểu datasheet)

Cập nhật: 2027-01-02

## Phiên bản 1.2.0 (2027-01-02)
- [x] Nâng version `index.html` từ 1.1.0 lên 1.2.0: thêm bộ dữ liệu sơ đồ chân cho linh kiện/phụ kiện (trung tu).
- [x] Rà 58 mã trong `PART_MODULES` của main (51 mã trong mảng const + 7 mã `PART_MODULES.push`), đối chiếu manual/datasheet/catalog hãng.
- [x] Thêm 40 entry sơ đồ chân vào `assets/diagrams/device-pinouts.js` (cảm biến, contactor, relay, điện trở hãm, filter EMC, cáp encoder, option card, quạt); cả 40 id đều có trong `PART_MODULES` nên nút "Xem sơ đồ" hiện trên trang từng mã.
- [x] Giữ nguyên 12 biến tần, các model thiết bị hiện có, giao diện và `PART_MODULES`; không sửa `pinout-schematic.js`.
- [x] 4 mã đã có sơ đồ từ trước (`omron-e5cc`, `omron-e3z`, `omron-e2e`, `panasonic-cx400`) giữ nguyên.
- [x] 13 mã không thêm vì tài liệu không có sơ đồ chân/bảng chân (chỉ có thông số, kích thước, sơ đồ lắp): `schneider-compact-nsx`, `mitsubishi-nf-ws-v`, `abb-tmax-xt`, `mitsubishi-fr-abr`, `schneider-atv-reactor`, `omron-mx2-reactor`, `mitsubishi-fr-reactor`, `mte-rl-dc-link`, `siemens-motion-connect-encoder`, `mitsubishi-encoder-cable`, `lapp-oelflex-servo-encoder`, `omron-mx2-internal-fan`, `mitsubishi-freqrol-fan`.
- [x] `autonics-ct-counter` không thêm vì tài liệu chỉ có hình wiring, không có bảng chân dạng chữ đủ để xác minh từng terminal. Tổng: 44/58 mã có sơ đồ chân (4 mã cũ + 40 mã mới), 14 mã không có bảng chân trong tài liệu hãng.
- [x] Sửa phần tra cứu: `hasRepairPartPinout` / `renderRepairPartPinout` nhận cả entry trong `P` và trong `D`, để sơ đồ của mã linh kiện hiện đúng trên trang linh phụ kiện.
- [x] Kiểm tra cú pháp JS và tải `index.html`; kiểm tra cả 44 mã có sơ đồ đều render được, không lỗi.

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
