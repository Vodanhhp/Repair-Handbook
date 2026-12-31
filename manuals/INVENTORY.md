# Kiểm kê tài liệu Repair Handbook
*Cập nhật: 31/12/2026*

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


## Sơ đồ chân – phạm vi đã đối chiếu manual (31/12/2026)

Renderer: `assets/diagrams/device-pinouts.js`.

| Thiết bị/model | Phạm vi được hiển thị | Tài liệu căn cứ |
|---|---|---|
| Delta ASDA-B2 | Mạch lực, CN3/CN5; CN1 ghi rõ phụ thuộc mode/parameter | [ASDA-B2 User Manual – Chapter 3](https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf) |
| Mitsubishi MR-J4-A / 03A6 | TE1/TE2 và chức năng các connector; CN1 phụ thuộc control mode | [Manual SH030107](https://dl.mitsubishielectric.com/dl/fa/document/manual/servo/sh030107/sh030107u.pdf) |
| Panasonic MINAS A6 | X1–X6 và một số chân X4 được manual xác nhận; frame/variant caveat | [MINAS A6 Operating Instructions](https://mediap.industry.panasonic.eu/assets/custom-upload/Factory%20%26%20Automation/Industrial%20Motors/Manuals/mn_minas_a6_operation_instruction_pid_en.pdf) |
| Siemens S7-1200 CPU 1212C AC/DC/Relay 6ES7212-1BE40-0XB0 | X10/X11/X12 | [S7-1200 System Manual](https://cache.industry.siemens.com/dl/files/593/109741593/att_895681/v1/s71200_system_manual_en-US_en-US.pdf) |
| Omron E5CC | Terminal cơ bản/option, phụ thuộc suffix | [E5CC Instruction Manual](https://files.omron.eu/downloads/latest/manual/en/3686257-7_e5cc_instruction_manual_en.pdf?v=2) |
| Omron E3Z DC | Wire color/pin M8, phụ thuộc suffix NPN/PNP | [E3Z Instruction Sheet](https://files.omron.eu/downloads/latest/manual/en/5724207-2_e3z_instruction_sheet_en.pdf?v=1) |

**Chưa bật sơ đồ** cho các model khác khi chưa có đúng manual/hardware wiring diagram. Đặc biệt không dùng wiring diagram DSE6120 cho DSE6110; manual DSE ghi terminal 33–36 không có trên 6110. SX460 manual A043Y696 yêu cầu xem alternator wiring diagram để xác định đấu nối, nên chưa dựng pinout riêng chỉ từ tài liệu AVR. Compressor và máy đồng bộ cần đúng model/controller/serial diagram.


## Rà soát bổ sung sơ đồ chân servo / cảm biến (31/12/2026)

| Model | Phạm vi sơ đồ | Tài liệu hãng |
|---|---|---|
| Delta ASDA-A2 | Mạch lực, CN1 50-pin, CN2–CN7; CN1 26-pin/A2-XN/STO được cảnh báo là biến thể khác | [ASDA-A2 User Manual 20240510](https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-A2_UM_SC_20240510.pdf) |
| Mitsubishi MR-JE-A | CN1 signal pins và các connector; mode P/S/T có khác biệt chân lệnh | [MR-JE-A Instruction Manual SH030128](https://dl.mitsubishielectric.com/dl/fa/document/manual/servo/sh030128/sh030128j.pdf) |
| Leadshine EL7 | CN1 DB44, CN2 encoder, CN3 USB, CN4/CN5 chỉ trên RS variant | [EL7 AC Servo Drive User Manual](https://www.leadshine.com/upfiles/downloads/3e6c894dd58e36eb7ae550db1a831b33_1652862288796.pdf) |
| Omron E2E | DC 3-wire NPN/PNP và dây/pin theo family suffix | [E2E Datasheet D11E-EN-02A](https://edata.omron.com.au/eData/Prox/D11E-EN-02A.pdf) |

**Ghi chú đối chiếu:** ASDA-A2 CN1 pin map theo manual section 3.4.1; các DI/DO lập trình được nên không gán mặc định một chức năng cụ thể. MR-JE-A pin 2/19/27/41 đổi designation theo mode P/S/T. EL7-RS***Z mới có CN4/CN5 serial. E2E suffix C/B phân biệt NPN/PNP trong nhóm datasheet này; không áp ra mọi dòng E2E.


## Sơ đồ chân – bổ sung Lexium 28E và Panasonic CX-400 (31/12/2026)

| Thiết bị/model | Phạm vi sơ đồ | Tài liệu hãng |
|---|---|---|
| Schneider Lexium 28E | CN1 Sub-D 50-pin, CN2 encoder 6-pin, chức năng các cổng CN1–CN9; chỉ dòng LXM28E EtherCAT | [User Guide EIO0000002454.04 (09/2025)](https://download.se.com/files?p_Doc_Ref=EIO0000002454) |
| Panasonic CX-400 / CX-400 Ver.2 | Connector M8/M12, wire color, NPN/PNP; CX-44□ có input chọn BGS/FGS trên pin 2 M8 | [CX-400 Ver.2 – Panasonic Industry](https://industry.panasonic.com/ap/en/products/fasys/sensor/photoelectric/cx-400) |

**Cảnh báo phạm vi:** Lexium 28E không dùng chung sơ đồ với 28A/28S; CN1 Reserved/NC không đấu và VDD là nguồn nội bộ. CX-400 phải xác định đúng full model và connector; M8 pin 2 chỉ là sensing-mode input trên CX-44□, còn M12 pin 2 NC. Emitter của through-beam không có output black. Không suy ra NPN/PNP khi chưa xác định suffix.


## Hộp servo máy may HIKARI / JUKI (31/12/2026)

| Hãng / dòng | Đăng ký trong app | Phạm vi và tài liệu |
|---|---|---|
| HIKARI H9VI | Servo · HIKARI H9VI | [Electrical Control System manual](https://www.chinahikari.com/uploads/upload/files/20251104/6abcfbf9c47876c87a56b2a4f03d3fe6.pdf) |
| HIKARI H9VIA | Servo · HIKARI H9VIA | [Electrical Control Box manual](https://en.chinahikari.com/uploads/upload/files/20260304/910424216eef5743ef1f0b3ec72a8fbe.pdf) |
| HIKARI H9VII | Servo · HIKARI H9VII | [Electrical Control System manual V1.01](https://en.chinahikari.com/uploads/upload/files/20250530/b2905c1b6326f827373a26e0ab6d3e3c.pdf) |
| HIKARI H9VIIA | Servo · HIKARI H9VIIA | [Electrical Control manual V1.00](https://en.chinahikari.com/uploads/upload/files/20261013/f9ecaac29f2926cc255abb95f679978e.pdf) |
| HIKARI H99V | Servo · HIKARI H99V | [H99V Parts Book](https://www.chinahikari.com/uploads/upload/files/20251120/8f5351efd1346014fe3b01e07f09971d.pdf) – có fault codes và socket definitions |
| HIKARI H9VIII / H9VIIC | Servo · đăng ký model, chưa có fault/pinout | [HIKARI Download Center](https://en.chinahikari.com/download) |
| JUKI SC-500 / M50 | Servo · JUKI SC-500/M50 | [SC-500 catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc500.pdf) |
| JUKI SC-800 / 804 / 810 / 900 / 901 / 910 | Servo · nhóm control box cũ | [JUKI WebPartsList](https://www.juki.co.jp/partslist/?language=en); xác minh motor/head compatibility theo part number |
| JUKI SC-920 / M92; SC-921 / M51N; SC-922 / M51N | Servo · JUKI SC-920/921/922 | [JUKI manual directory](https://www.juki.co.jp/industrial_j/download_j/manual_j/sc920_921_922_923/) và [SC-921/922 product page](https://www.juki.co.jp/industrial_e/products_e/related_e/controlbox_motor_panel_e/detail.php?cd=SC-921_SC-922_M51N_CP-18_180_E) |
| JUKI SC-923 | Servo · JUKI SC-923 | [SC-923 Instruction Manual](https://www.juki.co.jp/industrial_j/download_j/manual_j/sc920_921_922_923/menu/sc923/pdf/instruction_eg.pdf) |
| JUKI SC-950 / SC-951 | Servo · JUKI SC-950/951 | [DDL-9000C manual](https://juki.com/pub/media/wysiwyg/products/DDL9000CSeries_manual.pdf) |
| JUKI SC-952 | Servo · đăng ký model, chưa có fault/pinout | [JUKI WebPartsList](https://www.juki.co.jp/partslist/?language=en) |
| JUKI SC-955 / SC-956A / SC-957 | Servo · đăng ký model, chưa có fault/pinout | [JUKI WebPartsList](https://www.juki.co.jp/partslist/?language=en) |
| JUKI LIMISERVO X G | Servo · XC-GMF / XL-G554 / XL-G754 | [LIMISERVO X G catalog](https://www.juki.co.jp/industrial_e/admin/pdata/filedata/524/LimiServoXG.pdf) |

**Phân loại:** Các bộ HIKARI H9 và JUKI SC/LIMISERVO được tài liệu hãng xác định là direct-drive/digital servo hoặc AC servo control system. Chưa tìm được model VFD độc lập đủ bằng chứng trong hai nhóm này, vì vậy không đưa nhầm vào category Biến tần. Những mã chưa có manual riêng được hiển thị như model tra cứu, không dùng chung alarm/pinout của model khác.


### Bổ sung HIKARI direct-drive servo machine families

| Series | Category trong app | Tài liệu |
|---|---|---|
| H8V / H8VF / H8VH | Servo · model registry; fault/pinout pending | [HIKARI H8V](https://hikarisewing.eu/en/hikari-h8v-lockstitch/) |
| HT92V1 / HT92V2 / HT92V5 / HT92V6 | Servo · model registry; fault/pinout pending | [HIKARI HT92V1/HT92V2](https://hikarisewing.eu/en/hikari-ht92v-lockstitch/) |
| HW78V | Servo · model registry; machine manual | [HW78V Instruction Manual](https://www.chinahikari.com/uploads/upload/files/20250530/43f42cf0fae89027134771d4dcd7d632.pdf) |
| HW76V / HW72V | Servo · model registry; fault/pinout pending | [HIKARI Coverstitch / Interlock series](https://hikarisewing.eu/en/coverstitch-interlock-machines/) |

**Phân biệt:** HX8V overlock được HIKARI mô tả là stepper-motor machine, không xếp vào Servo/VFD. Chưa gắn alarm hoặc sơ đồ chân cho 4 nhóm mới vì chưa có electrical-control manual đúng series.


### Bổ sung JUKI servo control box / motor

| Model | Category | Nguồn hãng |
|---|---|---|
| SC-510 / M51 | Servo · AC servo 750 W | [JUKI SC-510/M51 catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc510.pdf) |
| SC-810 | Servo · direct-drive control box cho DDL-9000A | [JUKI SC-810 catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc810.pdf) |
| SC-910 / SC-910N / M-91 | Servo/control box · direct-drive hoặc belt-drive với M91 | [SC-910N catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc910n.pdf); [SC-910/M91 manual](https://www.juki.co.jp/industrial_j/download_j/manual_j/dlu5494nip100c/2_EG-INSTRUCTION.pdf) |
| SV-520 / SV-71 / SV-72 / SV-82 | Servo motor/control systems | [JUKI Europe Control Box / Servomotor list](https://jukieurope.com/en/ism/products/control-box-servomotor) |

SC-510/M51 được tách khỏi SC-500/M50; không dùng chung pinout/drive parts.


| Model | Category | Tài liệu hãng |
|---|---|---|
| JUKI SC-380 | Servo · AC servomotor/controller | [DU-140/DU-141H-7 catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/du140.pdf) |
| JUKI SC-920C / M92 | Servo · control box / AC servomotor | [SC-920C/M92 catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc920c_m92_cp18_cp180.pdf) |


## Rà soát repository và link manual – 31/12/2026

- [Báo cáo rà soát kỹ thuật 31/12/2026](AUDIT-REPORT-2026-12-31.md) – kết quả đợt 1, lỗi đã sửa và phần còn chờ manual xác nhận.

- GitHub tree hiện có 92 file: 73 Markdown, 1 PDF và các file mã nguồn/tài nguyên khác.
- PDF duy nhất được giữ lại là bản tiếng Việt MELSERVO-J4 ở bảng phía trên. Không có PDF manual OEM gốc nào được lưu trong repository.
- Đã loại bỏ các tham chiếu local tới PDF OEM không tồn tại trong repo; thay bằng URL/cổng tải chính hãng hoặc ghi chú chọn đúng revision.
- Link OEM đã được bổ sung/cập nhật cho:
  - [INVT Goodrive20 Operation Manual V2.1](https://www.invt.com/uploads/file1/20250902/GD20%20VFD%20Manual_V2.1.pdf) – phân biệt GD20 với GD20-EU.
  - [Omron 1S User's Manual I586-E1-19](https://files.omron.eu/downloads/latest/manual/en/i586_1s_series_users_manual_en.pdf?v=0).
  - [SANYO DENKI SANMOTION R 3E M0010973C](https://products.sanyodenki.com/info/unauth/sanmotion/manual/en/SANMOTION_R_3E_M0010973C.pdf) – chỉ Type S, AC 200 V, linear motor.
  - [Siemens SINAMICS V90 Support](https://support.industry.siemens.com/cs/ww/en/view/109480673) – chọn đúng PTI/PN và voltage class.
  - [Inovance SV660N Downloads](https://www.inovance.eu/south-korea/downloads) – có thể yêu cầu đăng nhập hoặc liên hệ hãng để lấy đúng troubleshooting guide.
- Tài liệu nào chỉ là hướng dẫn tra cứu/triệu chứng phải giữ nhãn đó; không được gọi là bản dịch đầy đủ hoặc manual OEM.


## Bổ sung nguồn OEM đã rà soát – 31/12/2026

| Dòng/model | Tài liệu và phạm vi | Link OEM | Ghi chú xác thực |
|---|---|---|---|
| INVT Goodrive20 (GD20) | Operation Manual V2.1, Chapter 6.2.3, trang in 111–117 | [PDF chính hãng](https://www.invt.com/uploads/file1/20250902/GD20%20VFD%20Manual_V2.1.pdf) | Bảng fault đã nhập theo V2.1; không áp cho GD20-EU/GD200A. |
| JUKI SC-923 | Instruction Manual, error code list và CN51 external I/O | [PDF chính hãng](https://www.juki.co.jp/industrial_j/download_j/manual_j/sc920_921_922_923/menu/sc923/pdf/instruction_eg.pdf) | Phân biệt E703/E704 IT panel; E731 không có quy trình đo riêng trong bảng. |
| HIKARI H9VIA | Electrical Control Box Instruction Manual | [PDF OEM](https://en.chinahikari.com/uploads/upload/files/20260304/910424216eef5743ef1f0b3ec72a8fbe.pdf) | Mã STEP2 chỉ đến E606 theo tài liệu này; không dùng bảng H9VIIA. |
| HIKARI H9VII | Electrical Control System Instruction Manual V1.01 | [PDF OEM](https://en.chinahikari.com/uploads/upload/files/20250530/b2905c1b6326f827373a26e0ab6d3e3c.pdf) | Bảng mã riêng; không gộp E131/E607–E612 của H9VIIA. |
| HIKARI H9VIIA | Electrical Control Instruction Manual V1.00 | [PDF OEM](https://en.chinahikari.com/uploads/upload/files/20261013/f9ecaac29f2926cc255abb95f679978e.pdf) | Có mã E131, E607–E612 và E703; kiểm tra đúng đời. |
| HIKARI H9VI | Electrical Control System Instruction Manual | [PDF OEM](https://www.chinahikari.com/uploads/upload/files/20251104/6abcfbf9c47876c87a56b2a4f03d3fe6.pdf) | Link tài liệu đã ghi nhận; bảng lỗi chưa nhập do chưa đối chiếu đủ. |
| HIKARI H99V | Parts Book | [PDF OEM](https://www.chinahikari.com/uploads/upload/files/20251120/8f5351efd1346014fe3b01e07f09971d.pdf) | Parts book có fault/socket sections; không áp sơ đồ của H9VI/H9VII. |
| Inovance SV660N | Troubleshooting Guide Data Code 19011908 B00 | [Official Downloads](https://www.inovance.eu/south-korea/downloads) | Bản dịch dài đang ở trạng thái working draft; module chỉ liên kết bản tóm tắt đã kiểm soát. E902.3 chỉ dùng cho B00. |

### Trạng thái rà soát
- Các mục trên đã được ưu tiên kiểm tra do phát hiện nhầm bảng mã hoặc thiếu bảng lỗi.
- Các dòng còn lại trong inventory vẫn cần rà soát theo đúng manual/revision; việc có link catalogue không đồng nghĩa đã có fault table.


## Servo / inverter audit sources – 31/12/2026 · Version 1.1.0

| Dòng/model | Tài liệu / phạm vi | Link | Ghi chú |
|---|---|---|---|
| JUKI SC-380 | Engineer's Manual 29320900 No.01, Section 24 | [Bản lưu trữ](https://semsi.com.mx/Manuales/JUKI/SC-380EM01_e.pdf) · [JUKI catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/du140.pdf) | Bản manual archive ngoài JUKI; fault codes E1/E2/E3/E4/E6/E8/E9/M5. |
| JUKI SC-800 | Engineer's Manual, Section 6, printed pp.39–43 | [Bản lưu trữ](https://manuals.plus/m/931e9a84bc75ac93d401cff5939e62e1de227bf18e80f3fd4b7ade01c9c27c58.pdf) | Riêng SC-800/CP-60/160/360; không áp sang SC-804/900/901. |
| JUKI SC-950/951 | DDL-9000C Engineer's Manual 40177390 No.E424-00 | [JUKI official operator manual](https://juki.com/pub/media/wysiwyg/products/DDL9000CSeries_manual.pdf) · [Engineer manual archive](https://manualzz.com/doc/62146383/juki-ddl-9000c-fms--ddl-9000c-fsh--ddl-9000c-ssh-engineer-) | Error list, model SC-950/951; xác minh destination và revision. |
| JUKI SC-952 | LU-2828V-7/LU-2860V-7 Instruction Manual; Engineer's Manual No.E434-01 | [JUKI official manual](https://www.juki.co.jp/industrial_j/download_j/manual_j/lu2800v/menu/lu2828V-7/pdf/instruction_eg.pdf) · [Engineer manual archive](https://www.scribd.com/document/1103560814/LU-2828V-7-LU-2860V-7-Engineer-s-Manual-No-E434-01-pdf) | SC-952 trên đầu LU-2828V-7/LU-2860V-7; các lỗi motor phụ phụ thuộc option. |
| JUKI SC-956A | LZ-2290C-S/SC-956A Instruction Manual, Section 5-7 pp.98–102 | [Bản lưu trữ](https://www.manualzz.com/doc/59575162/juki-lz-2290cs--lz-2290cs-7-instruction-manual) | Không áp các lỗi riêng của SC-956A sang SC-955/SC-957. |
| JUKI SV-520/550 | Instruction Manual Rev 6B, Er-1…Er-12 | [Bản lưu trữ](https://www.manuallib.com/file/sv-520-user-manual/) · [JUKI/ISM product page](https://jukieurope.com/en/ism/product/sv-520) | Không áp mã Er sang SV-71/SV-72/SV-82 hoặc SC-series. |
| HIKARI H9VI | Electrical Control System Instruction Manual | [PDF OEM](https://www.chinahikari.com/uploads/upload/files/20251104/6abcfbf9c47876c87a56b2a4f03d3fe6.pdf) · [Official download center](https://en.chinahikari.com/download) | Manual link đã xác nhận; fault table chưa nhập vì chưa đối chiếu được nội dung đúng model. |

### Ghi chú chất lượng
- Manual archive ngoài trang hãng được ghi rõ là bản lưu trữ, không gọi là link OEM-hosted.
- Catalogue/product page chỉ xác nhận model và ứng dụng, không thay thế error list.
- Khi mã lỗi hoặc voltage class phụ thuộc destination/head/option, module phải ghi rõ phạm vi đó.
