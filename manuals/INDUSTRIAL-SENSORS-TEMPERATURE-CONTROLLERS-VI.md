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

