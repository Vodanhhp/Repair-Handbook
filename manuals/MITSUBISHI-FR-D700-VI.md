# Mitsubishi FREQROL FR-D700 – Ghi chú kỹ thuật tiếng Việt

> **Phạm vi:** FR-D700(-G), theo đúng model/voltage class trên nameplate. Không áp dụng tự động cho FR-E700, FR-D800 hoặc dòng FREQROL khác.

## Tài liệu gốc
- Mitsubishi Electric, **FR-D700 Instruction Manual (Basic)**, IB-0600426ENG, Ver.D, 2019-01.
- **Applied Manual:** IB-0600438ENG, Ver.H, 2018-06.
- **Safety Stop Manual:** IB-0600366ENG, Ver.K, 2023-10.
- Trang tải chính thức: [Mitsubishi Electric FA – FREQROL Inverter Manuals](https://www.mitsubishielectric.com/fa/download/search.page?kisyu=%2Finv&mode=manual).

## Mã trip được manual liệt kê
- E.OC1: Overcurrent trip during acceleration.
- E.OC2: Overcurrent trip during constant speed.
- E.OC3: Overcurrent trip during deceleration or stop.
- E.OV1: Regenerative overvoltage trip during acceleration.
- E.OV2: Regenerative overvoltage trip during constant speed.
- E.OV3: Regenerative overvoltage trip during deceleration or stop.
- E.THT: Inverter overload trip (electronic thermal relay).
- E.THM: Motor overload trip (electronic thermal relay).
- E.FIN: Fin overheat; E.UVT: Undervoltage.

## Quy trình kiểm tra chung
1. Ghi mã trip chính xác, trạng thái RUN/STOP, tần số, tải và lịch sử lỗi.
2. Cô lập nguồn, chờ thời gian xả DC bus theo manual; xác nhận an toàn trước khi chạm vào terminal.
3. Kiểm tra nguồn vào, cầu chì, contactor và đầu nối.
4. Kiểm tra U/V/W, motor và cơ cấu tải; tách motor khỏi drive trước khi đo cách điện.
5. Với lỗi quá dòng: kiểm tra kẹt cơ khí, thời gian ramp, cáp/motor và sizing.
6. Với lỗi tái sinh/quá áp: kiểm tra nguồn, quán tính/tải kéo và mạch hãm theo đúng cấu hình.
7. Với E.THT/E.THM: kiểm tra tải, quạt, thông gió và dòng định mức motor.

## An toàn
- Không đóng/cắt contactor giữa drive và motor khi drive đang phát PWM.
- Không đo megger xuyên qua biến tần.
- Không reset lặp lại khi chưa loại trừ chập, chạm đất hoặc quá tải.
- Không thay đổi bảo vệ nhiệt hoặc mạch hãm để che nguyên nhân.
