# Yaskawa Sigma-7 (SGD7S) — ghi chú kỹ thuật tiếng Việt

> Phạm vi ghi chú này tập trung **SGD7S EtherCAT 100/200 V** theo Product Manual SIEPS80000155. Sigma-7 còn có SGD7S analog/pulse, SGD7W MECHATROLINK và các biến thể khác; không áp dụng chéo nếu chưa xác minh mã.

## 1. Nhận dạng
- Ghi mã SERVOPACK (SGD7S-…), motor SGM7… và communication reference.
- Đối chiếu input class 100/200 V, công suất, motor code và loại encoder.
- Xác định EtherCAT, MECHATROLINK hay analog/pulse trước khi kiểm tra truyền thông.

## 2. Alarm đã đối chiếu
| Alarm | Tên |
|---|---|
| A.100 | Overcurrent Detected |
| A.101 | Motor Overcurrent Detected |
| A.300 | Regeneration Error |
| A.320 | Regenerative Overload |
| A.330 | Main Circuit Power Supply Wiring Error |
| A.400 | Overvoltage |
| A.410 | Undervoltage |
| A.510 | Overspeed |
| A.520 | Vibration Alarm |
| A.521 | Autotuning Alarm |
| A.710 | Instantaneous Overload |
| A.720 | Continuous Overload |

## 3. Trình tự kiểm tra
- **A.100/A.101:** kiểm tra motor cable U/V/W, encoder wiring, tải kẹt, heatsink và thông gió. A.100 có thể là lỗi power transistor hoặc quá nhiệt heatsink.
- **A.300/A.320:** kiểm tra mạch regenerative và điện trở hãm, tải quán tính, chu kỳ giảm tốc.
- **A.330:** xác nhận loại nguồn AC/DC được cài đặt và wiring mạch chính.
- **A.400/A.410:** đo nguồn đầu vào, kiểm tra contactor/terminal và hiện tượng tái sinh.
- **A.710/A.720:** kiểm tra overload characteristics, tải cơ, phanh và cáp motor/encoder.
- **A.520/A.521:** kiểm tra rung cơ khí và thực hiện tuning theo Product Manual.

## 4. An toàn
- Tắt nguồn, chờ xả DC bus theo hướng dẫn đúng SERVOPACK và xác nhận điện áp an toàn.
- Không tháo/cắm encoder hoặc motor cable khi có điện.
- Không tự ý đổi wiring điện trở tái sinh/jumper.
- Alarm nhóm dừng và khả năng reset khác nhau; xử lý nguyên nhân trước reset.

## 5. Tuning
- Backup parameter Pnxxx trước khi tuning.
- Cố định motor, đảm bảo tải không gây va chạm/rơi và thử ở điều kiện an toàn.
- Phân tích waveform/monitor trước khi chỉnh gain hoặc notch.

## 6. Nguồn
- Yaskawa, *Sigma-7S SERVOPACK with 100/200V Input and EtherCAT (CoE) Communication Reference Product Manual*, SIEPS80000155, revision V (2026-04-01): https://www.yaskawa.com/downloads/search-index/details?docnum=SIEPS80000155&showType=details
- Yaskawa, *Sigma-7 Series Catalogue (400 V family)*: tra tại [Yaskawa official download/search portal](https://www.yaskawa.com/downloads/search). Chỉ tham khảo lineup; không áp thông số 400 V cho SGD7S 100/200 V.
- Yaskawa, *Sigma-7 Digital Operator Operating Manual*, SIEPS80000133: https://www.yaskawa.com/downloads/search-index/details?docnum=SIEPS80000133&showType=details
