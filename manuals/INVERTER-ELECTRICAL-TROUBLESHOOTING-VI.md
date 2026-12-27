# Pan điện Biến tần (VFD) – sổ tay chẩn đoán theo triệu chứng

> **Phân loại:** hướng dẫn biên soạn để khoanh vùng pan điện cho biến tần. Các tình huống dưới đây đều ở trạng thái **giả thuyết / Chưa kiểm chứng**; không phải mã lỗi OEM, không phải bản dịch manual và không thay thế sơ đồ điện đúng model.

## Manual gốc tham khảo

- Delta Electronics, **MS300 Series User Manual**, English, 2024-04-30. PDF lưu tại `manuals/original/DELTA_MS300_User_Manual_EN_20240430.pdf`.
- Fuji Electric, **FRENIC-Mini (C2)** – ghi chú tra cứu tiếng Việt: `manuals/FUJI-FRENIC-MINI-C2-VI.md`.
- Mitsubishi Electric, **FR-D700 Instruction Manual (Basic)** IB-0600426ENG Ver.D, 2019-01; Applied Manual IB-0600438ENG Ver.H; Safety Stop Manual IB-0600366ENG Ver.K. Ghi chú: `manuals/MITSUBISHI-FR-D700-VI.md`.
- LS ELECTRIC, **SV-iG5A** – ghi chú tra cứu tiếng Việt: `manuals/LS-IG5A-VI.md`.
- Schneider Electric, **ATV320 Programming Manual** NVE41295 V06, 2025-07-04. PDF lưu tại `manuals/original/SCHNEIDER_ATV320_Programming_Manual_NVE41295-06_EN.pdf`.
- INVT, **Goodrive10/20/200A/27/350** – ghi chú tra cứu: `manuals/INVT-GD*.md`.

**Giới hạn:** mã lỗi và nguyên tắc đấu nối của từng hãng chỉ là căn cứ tham khảo. Sơ đồ chân, điện áp, định mức dòng, moment siết và giới hạn nguồn chỉ được lấy từ manual đúng model. Không áp dụng mã lỗi hoặc ngưỡng của một hãng cho hãng khác.

## Các pan điện bổ sung

| Mã pan | Hiện tượng | Vùng khoanh |
|---|---|---|
| OC1 / OC2 / OC3 / OCF | Báo quá dòng theo giai đoạn | Tải, cable U/V/W, motor, ramp |
| OV1 / OV2 / OV3 / OU / OUt | Báo quá áp DC bus | Nguồn, tải tái sinh, mach ham |
| UV / LU / Lvt / USF | Báo thấp áp DC bus / reset | Nguồn vào, mat pha, contactor |
| GF / EF / ETH / SCF3 | Báo cham dat / dong ro | Cable, motor, seal, chieu dai cable |
| OL1 / OLF / OLT | Báo quá tải motor | Tải, co khi, dong dinh muc, thong gio |
| OL2 / OLU / IOL | Báo quá tải bien tan | Tải, thong gio, sizing drive |
| OH / OH1 / OH2 / OHF / OHT | Báo quá nhiet | Quat, duong gio, bui ban, derating |
| COL / SPI / Lin | Báo mat pha dau vao | Nguồn, cau chi, contactor, can bang pha |
| SPO / OPL / OPF1 / OPF2 | Báo mat pha dau ra motor | Toan tuyen U/V/W, reactor, contactor, motor |
| dbH | Dien tro ham qua nhiet | Tai tái sinh, profile giam toc, thong gio |
| CABLE LENGTH / REACTOR | Cable motor qua dai gay dong ro/alarm | Chieu dai cable, AC reactor, shield |
| SCF1 / SCF3 / SCF4 | Báo ngan mach / IGBT short | Cable, motor, tang cong suat |
| CoF / PIDE | Báo mat phan hoi PID | Cam bien, cable, cau hinh PID |
| EEP / Er1 / Er2 / Er3 | Báo loi bo nho/tham so/keypad | Backup tham so, firmware, truyen thong |
| ItE | Báo loi phat hien dong | Connector, bui ban, mach phat hien dong |
| FAn | Báo loi quat lam mat | Quat, nguon quat, bui ban |
| CE / Err / Er6 / Er7 / Er8 | Báo loi truyen thong | Cable RS-485, dia chi, baud, nhieu |
| TERMINAL / CONTACTOR | Terminal nong/lỏng hoac contactor khong dong | Cos/day, moment, interlock, coil |

## Quy trinh chẩn doan

1. Nhan dang nhan drive va motor, ma order, revision, dien ap va cong suat.
2. Ghi ma loi, LED, trang thai may, tai dang dong va thoi diem phat sinh; khong reset truoc khi luu du lieu.
3. Tach nguon dong luc, cable motor, phan hoi va nguon I/O.
4. Do co muc tieu tai nguon va tai tai de tim sut ap; so voi datasheet dung ma.
5. Tach co khi va dien: kiem tra ket, bac dan, day dai, vit me truoc khi ket luan drive.
6. Chi ket luan drive/amplifier hong sau khi loai tru nguon, day, motor, tai va cau hinh.

## An toan

- Do trong tu dien dang mang dien chi do nguoi du chuyen mon, co PPE va thiet bi do dung cap an toan thuc hien.
- Truoc khi thao day/terminal/cable: dung may, cô lap tat ca nguon lien quan, LOTO va xac nhan het dien.
- Khong megger xuyen qua bien tan; tach thiet bi dien tu theo huong dan cua nha san xuat.
- Khong dong/cat contactor o dau ra khi bien tan dang chay.
- Khong bypass E-stop/limit/interlock hoac bao ve may.
- Khong dung chung dien ap, ma loi, pinout hay moment siet giua cac hang/model.

## Xac thuc

Tat ca pan la **Chua kiem chung**. Muon nang trang thai can model cu the, trieu chung thuc te, so do truoc/sau, nguyen nhan xac dinh va ket qua sua chua duoc ghi nhan.
EOF
echo done