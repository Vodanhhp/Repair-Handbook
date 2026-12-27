# LS ELECTRIC SV-iG5A – ghi chú tra cứu tiếng Việt

> Phạm vi: SV-iG5A 0.4–22 kW, class 200 V / 400 V. Đối chiếu model, điện áp, revision và kiểu keypad trước khi dùng. Không áp dụng tự động cho iG5, iC5, iS7 hoặc dòng khác.

## Mã bảo vệ thường gặp

| Mã hiển thị | Ý nghĩa theo tài liệu |
|---|---|
| OC1 | Over-current trip |
| OC2 | ARM short current fault trip |
| GF | Ground fault trip |
| IOL | Inverter overload fault trip |
| OLT | Overload fault trip |
| OHt / OHT | Overheat fault trip (cách viết tùy tài liệu/revision) |
| POt | Output open-phase fault trip |
| OUt / Ovt | Over-voltage trip (cần đối chiếu đúng bảng hiển thị của revision) |
| Lvt | Low-voltage trip |
| EtH / ETH | Electronic thermal |
| COL | Input phase loss |
| FAn | Cooling fan fault |
| EEP | Parameter save error |
| Err | Communication error |
| rErr | Remote keypad communication error |
| nEt / ntC | NTC open (đối chiếu đúng bản manual) |

## Quy trình chung

1. Ghi lại mã trip, tần số, dòng và trạng thái ACC / dEC / steady trước khi reset.
2. Cô lập nguồn, chờ tối thiểu theo manual và đo xác nhận DC link dưới 30 V trước khi chạm vào mạch.
3. Kiểm tra nameplate, sơ đồ nguồn, dây U/V/W, motor, PE và tải cơ khí.
4. Khi đo cách điện, tách motor/cáp khỏi biến tần; tuyệt đối không megger xuyên qua drive.
5. Chỉ reset sau khi đã loại trừ nguyên nhân; kiểm tra lịch sử lỗi H1–H5.

## Cảnh báo

Không tháo nắp khi còn điện; sau khi cắt nguồn vẫn có điện tích DC link. Không bypass bảo vệ, không đóng/cắt contactor ở đầu ra khi biến tần đang chạy. Auto-restart có thể làm motor tự khởi động.
