# Bộ điều khiển nhiệt độ và cảm biến công nghiệp – tra cứu linh kiện & pan bệnh

> Phạm vi: các thiết bị có tài liệu hãng tra được. Thông số dưới đây chỉ áp dụng trong phạm vi model/series được ghi; phải đọc đầy đủ mã suffix trên tem trước khi đấu dây hoặc thay thế. Pan bệnh là gợi ý chẩn đoán tổng hợp, **chưa kiểm chứng thực tế**, không phải mã lỗi OEM.

## 1. Bộ điều khiển nhiệt độ Omron E5CC

**Tài liệu hãng**
- [E5_C / E5_C-T Digital Temperature Controller Datasheet](https://assets.omron.eu/downloads/latest/datasheet/en/h177_e5_c_e5_c-t_digital_temperature_controller_datasheet_en.pdf)
- [E5CC-U Instruction Manual](https://files.omron.eu/downloads/latest/manual/en/3686278-0_e5cc-u_instruction_manual_en.pdf?v=1)
- [Trang sản phẩm E5CC](https://industrial.omron.eu/en/products/E5CC-QX3A5M-001)

**Thông tin có căn cứ:** kích thước 1/16 DIN 48 × 48 mm; nguồn tùy mã 100–240 VAC hoặc 24 VAC/24 VDC; hỗ trợ nhiều loại thermocouple/RTD; một số phiên bản nhận analog; output có thể là relay, voltage pulse 12 VDC điều khiển SSR hoặc linear current tùy cấu hình. Không áp sơ đồ terminal của một suffix cho toàn bộ E5CC.

### Pan tham khảo (chưa kiểm chứng)
1. **Màn hình tắt/chập chờn:** kiểm tra mã nguồn cấp theo suffix, cầu chì/MCB nhánh, terminal lỏng và sụt áp khi tải đóng; chỉ kết luận controller hỏng sau khi nguồn ngoài đã đúng.
2. **S.ERR/lỗi input:** đối chiếu input type với thermocouple/RTD thực tế; kiểm tra cực tính, dây bù, đứt dây và sơ đồ RTD 2/3-wire.
3. **PV dao động/lệch:** kiểm tra dây sensor đi chung dây công suất, shielding/ground theo manual, đầu dò lỏng, vị trí đo và input/scaling; so sánh với thiết bị đo độc lập.
4. **Có lệnh OUT nhưng heater không nóng:** xác định output relay/SSR pulse/analog theo mã; kiểm tra interlock, cầu chì tải, SSR/contactor, heater và dây tải.

**An toàn:** heater và mạch công suất có thể gây điện giật/bỏng. LOTO, xác nhận hết điện và chờ nguội. Không ép output hoặc vô hiệu bảo vệ quá nhiệt.

## 2. Cảm biến quang Omron E3Z

**Tài liệu hãng**
- [E3Z Datasheet](https://assets.omron.eu/downloads/latest/datasheet/en/e701_e3z_datasheet_en.pdf)
- [E3Z Operating Procedures / tài liệu tải](https://www.omron.com.vn/products/family/407/download/catalog.html)
- [E3Z Omron Việt Nam](https://www.omron.com.vn/products/family/407/)

**Thông tin có căn cứ:** E3Z có nhiều kiểu through-beam, retro-reflective và diffuse-reflective; nguồn và khoảng cách phát hiện phụ thuộc model; output open-collector NPN hoặc PNP tùy mã; có Light-ON/Dark-ON tùy phiên bản. Datasheet series nêu các đặc tính khoảng cách khác nhau theo kiểu quang, không dùng một con số chung cho mọi E3Z.

### Pan tham khảo (chưa kiểm chứng)
1. **Sensor có nguồn nhưng PLC không nhận:** xác định NPN/PNP, common DI, kiểu sink/source, dây output và tải.
2. **LED không đổi khi vật đi qua:** xác định kiểu quang; căn chỉnh emitter/receiver hoặc reflector; kiểm tra khoảng cách, vật trong suốt/bóng, sensitivity và Light/Dark-ON.
3. **Tác động giả/chập chờn:** kiểm tra ánh sáng ngoài, bụi dầu trên lens, rung gá, nguồn DC nhiễu, route dây và giới hạn chống giao thoa của model.

## 3. Cảm biến tiệm cận điện cảm Omron E2E

**Tài liệu hãng**
- [E2E Data Sheet / catalogue](https://www.omron.com.vn/products/family/3181/download/catalog.html)
- [E2E NEXT – model và datasheet](https://industrial.omron.eu/en/products/E2E-X20MD2L18-2M)
- [E2E DC 2-wire product family](https://automation.omron.com/en/us/products/family/E2E%20DC%202-Wire)

**Thông tin có căn cứ:** E2E có nhiều biến thể AC/DC, 2-wire/3-wire, NPN/PNP, NO/NC. Ví dụ model E2E-X20MD2L18 là M18 non-flush, khoảng cách 20 mm, DC 2-wire, NC; ví dụ này không đại diện cho cả series. Cảm biến 2 dây có dòng rò/điện áp dư cần xét khi ghép với input PLC.

### Pan tham khảo (chưa kiểm chứng)
1. **Không phát hiện vật:** kiểm tra mã model, sensing distance, flush/non-flush, nguồn, cực tính và vật chuẩn.
2. **Luôn ON:** kiểm tra vật kim loại/gá trong vùng nhạy, NO/NC, dòng rò 2-wire và ngưỡng input PLC; phân biệt sensor lỗi với PLC input.
3. **Chập chờn khi rung/chạy tải:** kiểm tra gá, cáp gãy ngầm, khoảng cách sát ngưỡng và sụt áp/nhiễu nguồn.

## 4. Cảm biến quang KEYENCE PZ-G

**Tài liệu hãng**
- [PZ-G Series Specifications](https://www.keyence.com/products/sensor/photoelectric/pz-g/specs/)
- [PZ-G Series product/downloads](https://www.keyence.com/products/sensor/photoelectric/pz-g/)

**Thông tin có căn cứ:** trang hãng liệt kê các kiểu through-beam, diffuse-reflective và retro-reflective; nguồn 10–30 VDC (ripple P-P 10%); output NPN/PNP tùy model; bảo vệ ngược cực/quá dòng/surge; IP67. Mã suffix quyết định loại output và cấu hình.

### Pan tham khảo (chưa kiểm chứng)
1. **Có nguồn nhưng output không đổi:** kiểm tra cặp emitter/receiver, nguyên lý quang, căn chỉnh, reflector, vật chuẩn và tương thích NPN/PNP.
2. **Báo vật giả:** kiểm tra phản xạ nền, ánh sáng ngoài, nhiễu giữa sensor, gá rung và nguồn/dây.
3. **Output yếu/mất sau khi đấu tải:** kiểm tra cực tính, tải vượt định mức, chập dây và connector; không thử chập output để kiểm tra bảo vệ.

## 5. Cảm biến quang Panasonic CX-400

**Tài liệu hãng**
- [CX-400 Ver.2 Product specifications](https://industry.panasonic.com/global/en/products/fasys/sensor/photoelectric/cx-400)
- [CX-400 Ver.2 Datasheet/catalogue download](https://industry.panasonic.com/global/en/downloads?series_cd=1462&tab=catalog)
- [CX-400 User Manuals](https://industry.panasonic.com/global/en/downloads?series_cd=1462&tab=manual)

**Thông tin có căn cứ:** dòng CX-400 có nhiều họ model và nguyên lý quang; trang series nêu IP67, giới hạn môi trường và đặc tính chống giao thoa ở các cấu hình được hỗ trợ. Sơ đồ chân, nguồn, output và cáp phải tra theo CX-41□/42□/44□/46□/48□/49□ cụ thể.

### Pan tham khảo (chưa kiểm chứng)
1. **Không phát hiện sản phẩm:** xác định đúng model/kiểu quang, emitter/receiver, nguồn, khoảng cách và căn chỉnh.
2. **Mất tín hiệu từng lúc:** kiểm tra gá rung, lens/reflector bẩn, nguồn DC, route cáp và khoảng cách lắp sensor lân cận.
3. **Tác động giả do nền/ánh sáng:** kiểm tra phản xạ nền, góc lắp, ánh sáng ngoài và sensitivity theo manual.

## Nguyên tắc đo kiểm chung

- Ghi lại mã đầy đủ trên tem, điện áp nguồn, loại output, trạng thái LED và điều kiện lỗi trước khi tháo.
- Phân biệt NPN/PNP, NO/NC, 2-wire/3-wire và relay/SSR pulse; không đoán theo màu dây nếu chưa có sơ đồ đúng mã.
- Không dùng megger qua cảm biến/controller điện tử đang nối với PLC.
- Không bypass sensor an toàn, cửa bảo vệ, E-stop hoặc interlock.
- Các pan trên là tình huống suy luận theo nguyên lý và tài liệu tham chiếu; chỉ chuyển thành **Đã kiểm chứng** khi có ghi nhận sửa chữa thực tế và bằng chứng.



---

## 6. Cảm biến áp suất Panasonic DP-100

**Tài liệu hãng**
- [DP-100 Ver.2 Specifications](https://industry.panasonic.com/global/en/products/fasys/pressure/pressure/dp-100)
- [DP-100 Instruction Manual](https://industry.panasonic.eu/storage/download-files/import/mn_63120_2801_en_dp100.pdf)

**Thông tin có căn cứ:** DP-101 là loại áp suất thấp, dải danh định -100 đến +100 kPa; DP-102 là loại áp suất cao, -0.100 đến +1.000 MPa. Nguồn 12–24 VDC ±10%. Output so sánh NPN/PNP open-collector tùy mã, tối đa 100 mA. Một số bản đa chức năng có analog 1–5 V hoặc 4–20 mA; không phải mọi model đều có analog. Môi chất là khí không ăn mòn.

### Pan tham khảo (chưa kiểm chứng)
1. **Mất màn hình/không lên nguồn:** kiểm tra nguồn DC, connector/cáp, cực tính và sụt áp.
2. **Giá trị áp suất sai/không ổn định:** kiểm tra chọn dải low/high, đơn vị, zero, đường lấy áp rò/tắc, xung áp và đối chiếu đồng hồ chuẩn.
3. **Màn hình có áp nhưng PLC không nhận:** kiểm tra NPN/PNP, NO/NC, threshold, common DI và việc đúng model có analog hay không.

**An toàn:** xả áp trước khi tháo. Không dùng với chất lỏng hoặc khí ăn mòn; không vượt rated/withstand pressure.

## 7. Cảm biến mức chất lỏng Omron E2K-L

**Tài liệu hãng**
- [E2K-L Specifications](https://www.omron.com.vn/products/family/475/specification.html)
- [E2K-L Lineup](https://www.omron.com.vn/products/family/475/lineup.html)
- [E2K-L Instruction Sheet](https://www.omron.com.vn/products/family/475/download/manual.html)

**Thông tin có căn cứ:** cảm biến điện dung lắp ngoài ống bypass phi kim. E2K-L13MC dùng ống đường kính 8–11 mm, thành tối đa 1 mm; E2K-L26MC dùng ống 12–26 mm, thành tối đa 1.5 mm. Nguồn 12–24 VDC (hoạt động 10.8–30 VDC), output NPN open-collector NO/NC tùy mã, tải tối đa 100 mA, IP66. Omron cảnh báo có thể không phát hiện ổn định với chất lỏng có hằng số điện môi/độ dẫn thấp, lượng thay đổi nhỏ, bọt khí, màng nhớt hoặc cặn bám.

### Pan tham khảo (chưa kiểm chứng)
1. **Mức thay đổi nhưng sensor không tác động:** kiểm tra vật liệu/đường kính/độ dày ống, loại chất lỏng, lượng thay đổi, vị trí mark và sensitivity.
2. **Báo mức giả khi có bọt/cặn:** kiểm tra màng bám trong ống, bọt khí, vị trí sensor và độ ổn định gá.
3. **Đèn sensor sáng nhưng PLC không nhận:** xác định model NO/NC, NPN output, common DI và wiring.

**An toàn:** không tháo ống đang chứa chất lỏng nóng, độc hoặc áp lực; cô lập và xả hệ thống trước thao tác.

## 8. Đầu dò nhiệt Omron E52 – Pt100 / Thermocouple

**Tài liệu hãng**
- [E52 Temperature Sensor Datasheet CSM_E52_DS_E_22_9](https://files.omron.eu/downloads/latest/datasheet/en/e52_temperature_sensor_datasheet_en.pdf?v=3)
- [E52 Omron Việt Nam – specifications](https://www.omron.com.vn/products/family/3150/specification.html)

**Thông tin có căn cứ:** series có Pt100 class JIS B, loại 3 dây; thermocouple K (CA), J (IC), R (PR) với cấp chính xác và cấu tạo sheath tùy model. Một số model Pt100 sheathed được ghi dải -196 đến 450°C trong điều kiện dry air; không áp dải này cho toàn bộ series hoặc toàn bộ cụm đầu dò. Cần tra đúng mã, đường kính, vật liệu sheath và kiểu grounded/non-grounded.

### Pan tham khảo (chưa kiểm chứng)
1. **PV báo lỗi/nhảy cực trị:** kiểm tra đứt dây, terminal, loại input và đấu Pt100 3-wire/thermocouple đúng sơ đồ.
2. **Nhiệt độ lệch/trôi:** kiểm tra lão hóa đầu dò, dây bù, điện trở dây, cực tính thermocouple, vị trí và tiếp xúc nhiệt.
3. **Đáp ứng chậm/dao động:** kiểm tra đường kính/sheath, độ ngập, tiếp xúc, rung và route dây tín hiệu.

**An toàn:** không đo megger qua đầu dò đang nối module điện tử; không tháo đầu dò khỏi đường ống/bồn nóng hoặc có áp lực.

## 9. Cảm biến áp suất Omron E8F2 – thiết bị đời cũ

**Lưu ý trạng thái:** Omron công bố E8F2 đã ngừng sản xuất từ tháng 09/2024. Nội dung này chỉ phục vụ nhận diện/bảo trì thiết bị đang vận hành, không phải đề xuất mua mới.

**Tài liệu hãng**
- [E8F2 Datasheet](https://files.omron.eu/downloads/latest/datasheet/en/d086_e8f2_pressure_sensor_datasheet_en.pdf)
- [E8F2 Instruction Sheet](https://www.omron.com.vn/products/family/506/download/manual.html)
- [Trang Omron ghi trạng thái discontinued](https://www.omron.com.vn/products/family/506/specification.html)

**Thông tin có căn cứ:** nguồn 12–24 VDC ±10%; A01 dải 0–100 kPa, B10 dải 0–1 MPa, AN0 dải 0 đến -101 kPa. Môi chất non-corrosive, non-flammable gas. Output NPN/PNP open-collector tùy mã, tải tối đa 30 mA; linear 1–5 V chỉ có ở các phiên bản tương ứng. IP50. Áp suất chịu đựng 400 kPa với A01/AN0 và 1.5 MPa với B10.

### Pan tham khảo (chưa kiểm chứng)
1. **Mất hiển thị/nguồn chập chờn:** kiểm tra 12–24 VDC, ripple, cáp liền và cực tính.
2. **Hiển thị sai dải/chiều:** xác định A01/B10/AN0, đơn vị, zero, đường lấy áp và đối chiếu đồng hồ chuẩn.
3. **Có hiển thị nhưng PLC không nhận:** kiểm tra NPN/PNP, tải tối đa 30 mA, common và phiên bản có analog hay không.

**An toàn:** không vượt áp suất chịu đựng; không thay bằng model khác nếu chưa đối chiếu ren, dải áp, output, logic và kích thước.

## Quy tắc chung cho nhóm áp suất, mức và nhiệt

- Ghi nguyên mã model/suffix, dải đo, loại output và sơ đồ terminal trước khi thay thế.
- Cảm biến áp suất khí không mặc nhiên dùng được cho chất lỏng; phải kiểm tra môi chất cho phép.
- Cảm biến mức điện dung lắp ngoài ống cần thử nghiệm với đúng vật liệu ống và chất lỏng thực tế.
- Pt100 và thermocouple không dùng chung wiring; phải xác định loại phần tử, số dây, cực tính và dây bù.
- Tất cả pan của bốn profile mới là gợi ý tổng hợp, state hypothesis / **Chưa kiểm chứng**; không phải mã lỗi OEM.


---

## 10. Cảm biến lưu lượng Omron E8FC-25

**Tài liệu hãng**
- [E8FC official product page](https://industrial.omron.eu/en/products/e8fc-flow-sensors)
- [E8FC-25 Instruction Manual – Omron Vietnam PDF](https://www.omron.com.vn/data_pdf/mnu/e8fc-25__series_inst-3129431-7f.pdf)
- [Danh sách manual E8FC](https://www.omron.com.vn/products/family/3720/download/manual.html)

**Thông tin có căn cứ:** E8FC-25 là NPN; E8FC-25D là PNP COM2; E8FC-25T là PNP COM3. Nguồn 15–30 VDC, tuyệt đối không cấp AC. Cỡ ống 3/8, 1/2, 3/4, 1 inch có rated flow lần lượt 0.6–14; 1–30; 1.5–60; 2–100 L/min. Chất lỏng phải không ăn mòn vật liệu tiếp xúc; ví dụ nước hoặc chất lỏng có độ dẫn điện tương đương nước. Áp suất cho phép ghi trong manual 10 MPa. OUT1/OUT2: tối đa 30 VDC, 100 mA; analog 4–20 mA với tải tối đa 350 Ω. M12 4 chân: pin 1 +V, pin 3 0V, pin 4 Q/CQ; pin 2 đổi chức năng theo mode. IP67; nhiệt độ chất lỏng 0–85°C.

### Pan bệnh – có mã OEM trong manual và pan tổng hợp
1. **Không sáng màn hình:** kiểm tra dây/connector và nguồn; kiểm tra eco display mode.
2. **Err ↔ oUL:** manual xác định tải output bị ngắn mạch; kiểm tra dây/tải rồi mới cấp lại.
3. **Err ↔ dAL:** manual xác định lỗi vùng nhớ; ghi lại cấu hình trước khi initialize.
4. **Err ↔ 545x:** manual mô tả lỗi nội bộ; kiểm tra wiring, nguồn và đúng specification; thực hiện power cycle theo manual.
5. **Err ↔ tUnE:** tuning thất bại; kiểm tra điều kiện tuning và các điều kiện loại trừ trong mục tuning của manual.
6. **Flow bằng 0/thấp:** kiểm tra ống đầy, bọt khí, tắc nghẽn, cỡ ống, rated flow, zero-cut và response time.

**An toàn:** không cấp AC; không dùng với chất lỏng ăn mòn/cháy nổ hoặc có tạp chất; dừng dòng, xả áp trước khi tháo. Không kết nối pin 2 với IO-Link master khi đang ở analog current output mode.

## 11. Công tắc lưu lượng nước SMC PF3W

**Tài liệu hãng**
- [SMC PF3W Web Catalogue](https://www.smcworld.com/webcatalog/en-vn/series/PF3W1-E)
- [SMC PF3W Catalogue PDF](https://www.smcworld.com/catalog/en/switch_sensor/PF3W1-E/6-8-p0329-0357-pf3w_en/data/6-8-p0329-0357-pf3w_en.pdf)

**Thông tin có căn cứ:** phương pháp đo Karman vortex. Các model tích hợp: PF3W704 0.5–4; PF3W720 2–16; PF3W740 5–40; PF3W711 10–100; PF3W721 50–250 L/min. Với cấu hình PF3W7 nêu trong catalogue: nước/dung dịch ethylene glycol nước có độ nhớt ≤3 mPa·s; nhiệt độ chất lỏng 0–90°C. Nguồn 12–24 VDC ±10% ở chế độ switch; bản IO-Link cần 18–30 VDC. NPN/PNP open collector tùy mã, tải tối đa 80 mA, điện áp áp dụng tối đa 30 V (NPN). IP65. Độ chính xác ±3% FS và repeatability ±2% FS theo điều kiện catalogue.

**Vòng đời:** SMC thông báo PF3W dự kiến ngừng sản xuất vào cuối tháng 09/2027; cần cân nhắc PF3W-Z khi thiết kế mới và xác nhận thay thế theo mã đầy đủ.

### Pan tham khảo (chưa kiểm chứng)
1. **Hiển thị 0/thấp:** đối chiếu rated range, model, đầy ống, bọt khí, lọc tắc, hướng dòng và đoạn ống thẳng.
2. **Có hiển thị nhưng PLC không nhận:** phân biệt switch, analog 1–5V/4–20mA và IO-Link; kiểm tra nguồn, output, common, threshold và NPN/PNP.
3. **Giá trị dao động/sai:** kiểm tra độ nhớt, loại môi chất, bọt khí, rung, xung dòng và lắp đặt.

**An toàn:** không áp dụng cho hóa chất nếu chưa kiểm tra tương thích vật liệu ướt. Rated range khác display/set range; không đặt ngưỡng bảo vệ ngoài rated range.

## 12. Công tắc áp suất cơ SMC IS10

**Tài liệu hãng**
- [SMC IS10 Web Catalogue](https://www.smcworld.com/webcatalog/en-ph/switches-sensors-controllers/mechanical-pressure-switches/IS10-E/)
- [SMC IS10 Catalogue PDF](https://ca01.smcworld.com/catalog/BEST-5-6-en/pdf/6-p0917-0919-is10_en.pdf)

**Thông tin có căn cứ:** IS10-01 dùng khí/khí trơ; áp suất vận hành tối đa 0.7 MPa, proof pressure 1.0 MPa; dải đặt 0.1–0.4 MPa, option 0.1–0.6 MPa. Tiếp điểm reed 1a (NO), tải tối đa AC 2 VA / DC 2 W; điện áp tới 100 VAC/DC, dòng tối đa phụ thuộc điện áp (50 mA ở ≤24V, 40 mA tại 48V, 20 mA tại 100V). Hysteresis cố định ≤0.08 MPa; repeatability ±0.05 MPa; IP40; nhiệt độ -5 đến 60°C, không đóng băng.

### Pan tham khảo (chưa kiểm chứng)
1. **Áp suất đạt nhưng switch không đóng:** kiểm tra ngưỡng ON/OFF, áp kế, đường lấy áp, reed contact và dây.
2. **Tiếp điểm đóng/ngắt liên tục:** kiểm tra dao động áp suất, hysteresis, rung cơ khí và terminal.
3. **Tiếp điểm đo được nhưng PLC không nhận:** kiểm tra dòng wetting/input current, common, rating tải tiếp điểm và dây 2 lõi; cân nhắc relay interface đúng tải.

**An toàn:** IS10 là tiếp điểm thụ động, không phải NPN/PNP hoặc analog. Không vượt áp suất vận hành 0.7 MPa; không tăng tải tiếp điểm vượt rating. Cô lập điện và xả khí trước tháo.

## Quy tắc bổ sung cho lưu lượng và công tắc áp suất

- Luôn đối chiếu rated flow range, không dùng display range để suy ra vùng đảm bảo độ chính xác.
- Phân biệt NPN, PNP, relay/reed contact, analog và IO-Link trước khi nối PLC.
- Kiểm tra pinout theo đúng mã model và mode; đặc biệt pin 2 của E8FC có chức năng thay đổi.
- Pan tổng hợp được gắn **Chưa kiểm chứng**; chỉ các mã lỗi E8FC ghi rõ là mã OEM trích manual. Không gán mã lỗi hãng cho PF3W hoặc IS10.
