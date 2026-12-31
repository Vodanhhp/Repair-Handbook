# Kiểm kê tài liệu Repair Handbook
*Cập nhật: 28/12/2026*

## Quyết định lưu trữ đã thống nhất

- GitHub là nơi lưu mã nguồn website và toàn bộ dữ liệu kỹ thuật dạng chữ: máy, module, pan bệnh, manual tiếng Việt, datasheet và metadata.
- Không lưu PDF manual/catalogue/datasheet gốc của nhà sản xuất trong repository.
- Tài liệu gốc được mở bằng liên kết đến trang tài liệu/tải xuống chính thức của nhà sản xuất; liên kết mở ở tab mới.
- Chỉ lưu PDF tiếng Việt do dự án biên soạn hoặc có quyền lưu trữ.
- Supabase không phải kho dữ liệu kỹ thuật chính thức; tiếp tục đảm nhiệm đăng nhập và các dữ liệu nghiệp vụ cần thiết của ứng dụng.

## PDF tiếng Việt hiện được giữ lại

| File | Nội dung | Trạng thái |
|---|---|---|
| `manuals/original/MITSUBISHI_MR-J4_Troubleshooting_VI.pdf` | Tài liệu khắc phục lỗi Mitsubishi MELSERVO-J4 bằng tiếng Việt | Giữ lại; cần tiếp tục xác minh nguồn/revision và đối chiếu kỹ thuật |

## Quy tắc gắn nguồn

1. Ghi rõ hãng, dòng máy, model/biến thể và revision nếu xác định được.
2. Manual gốc phải dẫn tới trang tài liệu chính hãng, không dẫn tới bản PDF tự lưu trên GitHub.
3. Không dùng catalogue thay cho manual vận hành hoặc troubleshooting guide.
4. Nội dung tiếng Việt phải ghi rõ là bản dịch đầy đủ, bản dịch một phần hay hướng dẫn tra cứu.
5. Không tự tạo mã alarm, tham số, ngưỡng đo hoặc trình tự sửa chữa không có nguồn xác nhận.
6. Khi trang hãng thay đổi URL, cập nhật liên kết trong dữ liệu máy/module và kiểm tra nút mở tab mới.

## Kiểm tra sau khi thay đổi

- Danh mục máy/module vẫn được đọc từ GitHub.
- Tài liệu gốc mở trang hãng trong tab mới.
- PDF tiếng Việt còn lại mở được trên website.
- Không còn đường dẫn website trỏ tới các file PDF gốc đã xóa.


## PLC – manual và pan bệnh

- 12 nhóm PLC trong danh mục; mỗi nhóm có tối thiểu 11 pan bệnh theo triệu chứng.
- Siemens S7: [System Manual S7-1200](https://cache.industry.siemens.com/dl/files/221/107623221/att_69705/v1/s71200_system_manual_en-US_en-US.pdf).
- Mitsubishi MELSEC FX5U: [Hardware/Troubleshooting Manual](https://dl.mitsubishielectric.com/dl/fa/document/manual/plcf/jy997d55301/jy997d55301u.pdf).
- Omron SYSMAC: [Manuals & Resources](https://automation.omron.com/en/us/support/resources/manuals).
- Delta DVP: [DVP-PLC Application Manual](https://filecenter.deltaww.com/Products/download/06/060301/Manual/DELTA_IA-PLC_DVP-PLC_PM_EN_20220407.pdf).
- Schneider M221: [Programming Guide EIO0000003297](https://download.se.com/doc/EIO0000003297/M221-Programming-Guide-EN-EIO0000003297-04.pdf).
- LS XGB: [XGB Hardware User Manual](https://www.ls-electric.com/upload/customer/download/1236/XGB-%20HARDWARE%28IEC%29_ENG_V1.2.pdf).
- Rockwell Logix: [Major, Minor, and I/O Faults 1756-PM014](https://literature.rockwellautomation.com/idc/groups/literature/documents/pm/1756-pm014_-en-p.pdf).
- KEYENCE KV: [PLC User Manuals](https://www.keyence.com/support/user/controls/plc/manual/building/).
- Panasonic FP0H: [CPU Basic User's Manual](https://industry.panasonic.eu/storage/download-files/import/mn_fp0h_cpu_basic_pid_en.pdf).
- ABB AC500: [Diagnosis System](https://help.plc.abb.com/AC500_Diagnosis_System_general.html).
- Beckhoff: [EtherCAT WcState](https://infosys.beckhoff.com/content/1033/b110_ethercat_optioninterface/1984417163.html).
- WAGO PFC/750: [I/O System 750/753 documentation](https://www.wago.com/wagoweb/documentation/navigate/nm0750p___en.htm).

PDF/manual gốc vẫn mở từ website hãng; repository chỉ giữ tài liệu hướng dẫn tiếng Việt và metadata, không lưu PDF gốc của nhà sản xuất.


### PLC – mở rộng theo model cụ thể (30/12/2026)

Ngoài 12 nền tảng PLC đã có, danh mục bổ sung 7 model/series riêng (mỗi series 11 pan bệnh, tổng 77 pan mới):

- Siemens S7-200 SMART / SMART G2 – [System Manual](https://cache.industry.siemens.com/dl/files/610/109745610/att_1154700/v1/s7-200_SMART_system_manual_en-US.pdf).
- Mitsubishi MELSEC-F FX3U / FX3UC – [Hardware Manual JY997D16501](https://dl.mitsubishielectric.com/dl/fa/document/manual/plc_fx/jy997d16501/jy997d16501y.pdf).
- Omron SYSMAC CP1E E/N/NA – [CP1E Manuals W479/W480](https://www.omron.com.vn/products/family/2064/download/manual.html).
- Delta DVP-ES2 / EX2 / SS2 / SA2 / SX2 – [DVP-PLC Application Manual](https://filecenter.deltaww.com/Products/download/06/060301/Manual/DELTA_IA-PLC_DVP-PLC_PM_EN_20220407.pdf).
- Panasonic FP-XH – [FP-XH product/manual page](https://industry.panasonic.eu/products/automation-devices-solutions/programmable-logic-controllers-plc/fp-series-plcs/plc-fp-xh).
- KEYENCE KV Nano – [KV Nano Manuals](https://www.keyence.com/support/user/controls/plc/manual/terminal/).
- LS ELECTRIC XGB XBC/XEC/XBM – [XGB Main Units](https://www.ls-electric.com/products/category/Smart_Automation_Solution/PLC/XGB_Main_Units).

Mỗi dòng có file hướng dẫn tiếng Việt riêng trong `manuals/`; manual OEM vẫn mở từ trang/cổng chính hãng, không tải PDF gốc vào repository.


## Máy nén khí Đài Loan – bổ sung theo series/model (30/12/2026)

Đã thêm 7 nhóm series cụ thể, mỗi nhóm 11 pan chẩn đoán theo triệu chứng (77 pan mới). Tài liệu tiếng Việt là **hướng dẫn tra cứu biên soạn**, không tuyên bố là bản dịch/service manual OEM.

| Series/model | Công nghệ | Tài liệu tiếng Việt | Nguồn model |
|---|---|---|---|
| SWAN TS-AD (TS-22/37/55/75-AD) | Trục vít direct-drive fixed-speed | `SWAN-TS-AD-VI.md` | [SWAN TS-AD](https://www.swan-aircompressor.com/en/products/screw/direct-driven-screw) |
| SWAN TMV (TMV11Z–TMV160TU) | Trục vít PM-VSD | `SWAN-TMV-VI.md` | [SWAN TMV](https://www.swan-aircompressor.com/en/products/screw/variable-speed-screw) |
| SWAN SN / N-Type | Piston bôi trơn cưỡng bức | `SWAN-SN-PISTON-VI.md` | [SWAN SN](https://www.swan-aircompressor.com/en/products/piston/pressure-lubricated-piston) |
| Fusheng GW | Scroll oil-free | `FUSHENG-GW-SCROLL-VI.md` | [Fusheng GW](https://fusheng.com.vn/may-nen-khi-khong-dau-fusheng-dong-gw/) |
| Fusheng Piston | Piston 1/2/3 cấp | `FUSHENG-PISTON-VI.md` | [Fusheng Piston](https://fusheng.com.vn/en/piston/) |
| DYNA B40–B400 | Trục vít | `DYNA-B-SERIES-VI.md` | [DYNA manufacturer listing](https://www.taiwantrade.com/products/detail.html?productid=1057611) |
| PUMA PK2–PK15 | Piston truyền động dây đai | `PUMA-PK-PISTON-VI.md` | [PUMA catalogue reference](https://www.transnationalasso.com/PDF/Puma/CataloguePuma.pdf) |

### Phân loại độ tin cậy nguồn
- SWAN và Fusheng: trang sản phẩm chính hãng; thông số chỉ dùng ở phạm vi hãng công bố, vẫn cần đối chiếu nhãn/serial.
- DYNA: Taiwantrade listing của nhà sản xuất xác nhận series/model và xuất xứ; chưa xác minh service manual công khai. Không coi listing là manual sửa chữa.
- PUMA: catalogue nhà phân phối tham chiếu model PK và motor Taiwan; chưa xác minh service manual OEM hoặc xuất xứ toàn bộ máy. Bắt buộc kiểm tra nameplate/nhà nhập khẩu trước khi áp dụng.
- Không tạo mã alarm, giá trị trip, torque, part number hoặc trình tự đại tu khi không có manual đúng model/revision.

PDF/catalogue gốc không được lưu trong repo; link hãng/nguồn tham chiếu mở ở tab mới theo quy ước.


## Sơ đồ chân biến tần – bản vẽ lại theo manual (31/12/2026)

Đã bổ sung tab sơ đồ chân cho 12 dòng: Delta MS300, Mitsubishi FR-D700, Schneider ATV320, Siemens SINAMICS G120C, INVT GD20, GD10, GD200A, GD350, GD27, LS SV-iG5A, Fuji FRENIC-Mini C2 và Yaskawa GA500. Mỗi dòng có SVG riêng, chia nhóm terminal mạch động lực và điều khiển, thể hiện jack/vít đấu dây, manual nguồn và giới hạn biến thể. Đây là hình vẽ lại để tra cứu, không phải ảnh OEM. Layout có thể khác theo công suất, điện áp, frame, kiểu vỏ hoặc option; phải đọc nameplate và manual đúng mã trước khi đấu.


**Hiệu chỉnh nguồn/biến thể sau rà soát:** GD200A 015G/018P-and-lower dùng sơ đồ main R/S/T, (+)/PB, U/V/W/PE; không hiển thị P1/DC− như nhóm 037G/045P trở lên. GD27 dùng Quick Start Guide V1.4, Table 2-1 (p.3), có R/S/T hoặc L/N, (+)/(-), PB, U/V/W/PE, +10V, AI1/AI2, AO1, S1–S4, HDIA, Y1, relay, RS485 và H1/H2. Các giới hạn này được cập nhật trong SVG renderer.
