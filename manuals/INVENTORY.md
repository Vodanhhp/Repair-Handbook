# Kiểm kê tài liệu gốc và tài liệu tiếng Việt
*Cập nhật: 27/12/2026 — đã trích xuất metadata, số trang và mẫu trang đầu/mục lục trực tiếp từ cả 21 PDF bằng Poppler; đối chiếu từng Markdown theo trang vẫn đang tiếp tục.*

## Kết quả đếm từ GitHub

- PDF trong `manuals/original/`: **21**
- File Markdown trong `manuals/`: **42 tổng cộng**, gồm **39 tài liệu kỹ thuật + 1 README + 1 file kiểm kê + 1 báo cáo PDF-SOURCE-AUDIT**.
- Kích thước file Markdown chỉ dùng để nhận diện sơ bộ, không chứng minh mức độ dịch.
- Số trang, revision chính xác và nội dung bên trong PDF **đã trích xuất trực tiếp và được ghi trong mục I**.

## A. Danh sách 21 PDF gốc

| # | File PDF | Nhận diện sơ bộ | File Markdown liên quan | Đánh giá ghép ban đầu |
|---:|---|---|---|---|
| 1 | `DELTA_IA-ASDA_ASDA-A2_C_EN_20230214.pdf` | Catalogue Delta ASDA-A2, 72 trang; tạo 14/02/2023 | `DELTA-ASDA-A2-VI.md` | Catalogue, không phải manual vận hành |
| 2 | `DELTA_IA-ASDA_ASDA-B2_C_EN_20211018_Web.pdf` | Catalogue Delta ASDA-B2, 40 trang; tạo 19/10/2021 | `DELTA-ASDA-B2-VI.md` | Catalogue, không phải manual vận hành |
| 3 | `DELTA_IA-ASD_ASDA-A2_UM_EN_20240111.pdf` | Delta ASDA-A2 User Manual, 781 trang; tạo/sửa 11/01/2024 | `DELTA-ASDA-A2-VI.md` | Markdown 1.639 từ là diễn giải chọn lọc, không phải bản dịch đầy đủ |
| 4 | `DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf` | PDF 353 trang; cover và metadata cho thấy được đóng gói bởi Artisan Technology Group, không phải PDF hãng sạch | `DELTA-ASDA-B2-VI.md` | Nguồn nghi vấn/repackaged; phải kiểm tra thêm trước khi dùng làm nguồn dịch chuẩn |
| 5 | `FUJI_ALPHA7_Catalog_EN.pdf` | Catalogue Fuji Alpha7 | `FUJI-ALPHA7-VI.md` | Chỉ dùng đối chiếu thông tin sản phẩm; không thay manual |
| 6 | `FUJI_ALPHA7_VC_Users_Manual_EN.pdf` | Fuji Alpha7 VC User's Manual | `FUJI-ALPHA7-VI.md` | Ứng viên nguồn manual; phải xác minh đúng biến thể VC |
| 7 | `INOVANCE_SV660N_Commissioning_Guide_EN.pdf` | SV660N Commissioning Guide, 407 trang; tạo 29/08/2023, sửa 08/12/2025 | `INOVANCE-SV660N-VI.md` | Hướng dẫn commissioning; không phải toàn bộ user manual |
| 8 | `INOVANCE_SV660N_Troubleshooting_Guide_EN.pdf` | SV660N Troubleshooting Guide, 93 trang; mục lục có warning, fault codes và fault table | `INOVANCE-SV660N-VI.md` | Nguồn phù hợp nhất làm pilot dịch sửa lỗi trọn tài liệu |
| 9 | `LEADSHINE_EL7_User_Manual_EN.pdf` | EL7 AC Servo Drive User Manual, 201 trang; tạo 18/05/2022 | `LEADSHINE-EL7-VI.md` | File VI 480 từ là ghi chú tra cứu, chưa phải bản dịch |
| 10 | `MITSUBISHI_MELSERVO-J4_Catalog_EN.pdf` | Catalogue Mitsubishi MELSERVO-J4 | `MITSUBISHI-MR-J4-VI.md` | Catalogue, không thay manual/troubleshooting |
| 11 | `MITSUBISHI_MR-J4_Troubleshooting_VI.pdf` | PDF tiếng Việt, 127 trang; metadata/revision chưa rõ | `MITSUBISHI-MR-J4-VI.md` | Cần xác định nguồn phát hành và đối chiếu nội dung |
| 12 | `MITSUBISHI_MR-JE_A_Positioning_Mode_EN.pdf` | Tài liệu chế độ định vị MR-JE-A | `MITSUBISHI-MR-JE-VI.md` | Tài liệu chuyên đề, không phải toàn bộ manual |
| 13 | `MITSUBISHI_MR-JE_Troubleshooting_EN.pdf` | Servo Amplifier Instruction Manual (Trouble Shooting), 92 trang; mã SH(NA)030166ENG-G | `MITSUBISHI-MR-JE-VI.md` | Nguồn xử lý lỗi đúng dòng; file VI là ghi chú ngắn |
| 14 | `OMRON_1S_Series_Users_Manual_I586_EN.pdf` | Omron 1S EtherCAT User's Manual, 1.060 trang; mã I586-E1-19 | `OMRON-1S-VI.md` | File VI 348 từ chỉ là ghi chú tra cứu |
| 15 | `PANASONIC_MINAS_A6_Catalogue_EN.pdf` | Catalogue MINAS A6 Family/MINAS E, 234 trang; mã AQCTB0100E-2 202303-y | `PANASONIC-MINAS-A6-VI.md` | Catalogue, không thay manual |
| 16 | `PANASONIC_MINAS_A6_Operating_Instructions_EN.pdf` | MINAS A6 Operating Instructions (Overall), 681 trang; mã IME87 Z0816-6094 | `PANASONIC-MINAS-A6-VI.md` | File VI 498 từ là diễn giải chọn lọc, không phải bản dịch đầy đủ |
| 17 | `SANYO_DENKI_SANMOTION_R_3E_Manual_EN.pdf` | SANMOTION R 3E Instruction Manual, mã M0010973C, 448 trang; analog/pulse, linear motor | `SANYO-SANMOTION-R3E-VI.md` | Chỉ áp dụng đúng cấu hình linear motor; file VI là ghi chú |
| 18 | `SIEMENS_SINAMICS_G120C_Operating_Instructions_EN_0226.pdf` | SINAMICS G120C Operating Instructions, 480 trang; edition 02/2026, FW V4.7 SP14, A5E34263257B AM | `SIEMENS-G120C-VI.md` | Mẫu text trang đầu có lỗi mã hóa; cần xử lý trước khi dịch phần bị lỗi |
| 19 | `SIEMENS_SINAMICS_V90_PN_Operating_Instructions_EN.pdf` | SINAMICS V90 / SIMOTICS S-1FL6 Operating Instructions, 330 trang | `SIEMENS-V90-VI.md` | File VI là ghi chú tra cứu, chưa phải bản dịch |
| 20 | `YASKAWA_SIGMA-7S_Product_Manual_EN.pdf` | Sigma-7S EtherCAT (CoE) Product Manual, 652 trang; SIEP S80000155V <21>-0, April 2026 | `YASKAWA-SIGMA-7-VI.md` | Chỉ đúng biến thể EtherCAT/CoE, không đại diện mọi Sigma-7 |
| 21 | `YASKAWA_SIGMA-7_Catalog_400V_EN.pdf` | Catalogue Yaskawa Sigma-7 400 V | `YASKAWA-SIGMA-7-VI.md` | Catalogue, không thay manual |

**Lưu ý đếm:** Danh sách API GitHub xác nhận có đúng **21 file PDF**. Con số 20 trong README và nhật ký cũ là số liệu cũ, cần được cập nhật.

## B. Các tài liệu Markdown chưa thấy PDF cùng model rõ ràng trong thư mục gốc

Các file dưới đây chưa có PDF cùng model/series rõ ràng trong danh sách 21 PDF hiện tại; tạm xếp **chưa có bản gốc đối chiếu trong repo**, không kết luận là không tồn tại trên website hãng:

- `AVR-EXCITATION-DIAGNOSTICS-VI.md`
- `CUMMINS-ONAN-HDKAG-HDKAX-VI.md`
- `DELTA-MS300-VI.md`
- `DELTA-PLC-VI.md`
- `DSE-GENSET-CONTROLLER-VI.md`
- `FUJI-FRENIC-MINI-C2-VI.md`
- `INVT-GD10-VI.md`, `INVT-GD20-VI.md`, `INVT-GD200A-VI.md`, `INVT-GD27-VI.md`, `INVT-GD350-VI.md`
- `LEROY-SOMER-LSA-VI.md`
- `LS-IG5A-VI.md`, `LS-L7NH-VI.md`, `LS-XGB-XGT-VI.md`
- `MECC-ALTE-ECO-ECP-VI.md`
- `MITSUBISHI-FR-D700-VI.md`
- `MITSUBISHI-MELSEC-VI.md`
- `OMRON-SYSMAC-VI.md`
- `SCHNEIDER-ATV320-VI.md`, `SCHNEIDER-LEXIUM-28E-VI.md`, `SCHNEIDER-MODICON-VI.md`
- `SIEMENS-S7-VI.md`
- `STAMFORD-AVK-ALTERNATORS-VI.md`
- `YASKAWA-GA500-VI.md`

## C. Các cặp có PDF cùng model/series sơ bộ

- Delta ASDA-A2, ASDA-B2
- Fuji Alpha7 (cần xác minh biến thể VC)
- Inovance SV660N
- Leadshine EL7
- Mitsubishi MR-J4, MR-JE
- Omron 1S
- Panasonic MINAS A6
- Sanyo Denki SANMOTION R 3E
- Siemens SINAMICS G120C, V90 PN
- Yaskawa Sigma-7 / Sigma-7S (cần xác minh model cụ thể)

Đây chỉ là ghép theo tên model/series, **chưa chứng minh file Markdown đã dịch từ PDF đó**.

## D. Việc tiếp theo trong giai đoạn kiểm kê

1. Số lượng PDF đã xác minh là 21; tiếp tục kiểm tra metadata và nội dung từng file.
2. Lấy metadata từng PDF: số trang, tiêu đề bên trong, revision/ngày phát hành, loại tài liệu.
3. Mở từng Markdown liên quan, so mục lục/mã lỗi/thông số với PDF; phân loại “hướng dẫn tra cứu”, “bản dịch một phần” hoặc “chưa đối chiếu”.
4. Cập nhật bảng ghép cuối cùng, không suy diễn từ tên file.
5. Sửa `manuals/README.md` và `JOURNAL.md` theo số liệu đã xác minh.

## E. Trạng thái hiện tại

**Đã hoàn thành bước trích xuất metadata/số trang/mẫu trang đầu và mục lục của cả 21 PDF.** Bảng ghép chưa chứng minh các Markdown đã được dịch từ PDF tương ứng; cần so nội dung theo chương/trang.

### Metadata còn phải xác minh cho từng PDF

- Tiêu đề thực tế trong trang bìa và trang thông tin tài liệu.
- Số trang PDF.
- Mã tài liệu, revision/version và ngày phát hành ghi bên trong PDF.
- Phạm vi model/biến thể được hỗ trợ.
- Mục lục, nhóm cảnh báo, bảng mã lỗi và các chương sửa chữa/bảo trì.

Không điền số trang, revision hoặc ngày phát hành chỉ dựa trên tên file nếu chưa đọc được PDF. Catalogue, commissioning guide, operating instructions và troubleshooting guide phải giữ đúng phân loại riêng.


## F. Metadata đã xác minh được bước đầu từ nội dung PDF công khai

Các dòng dưới đây có kết quả tra cứu tài liệu cùng tên/model. Chúng là **metadata tham chiếu**, chưa thay thế việc đọc trực tiếp file PDF đang lưu trong repo và đối chiếu checksum/ấn bản.

| PDF trong repo | Metadata xác minh được | Kết luận hiện tại |
|---|---|---|
| `DELTA_IA-ASD_ASDA-A2_UM_EN_20240111.pdf` | Tên tài liệu: ASDA-A2 Series User Manual; 781 trang; bản ngày 11/01/2024 theo mã tài liệu/tên ấn bản. Mục lục có lắp đặt, đấu dây, chạy thử, tham số và troubleshooting (Chương 10). [Nguồn tham chiếu](https://manuals.plus/m/0846c6f4ac1a246a9431d9a2fef3d262d087baa9454b3cd715a5bd580b94f902) | Manual người dùng đầy đủ; ứng viên tốt để làm bản dịch mẫu. Cần xác nhận PDF trong repo đúng cùng ấn bản. |
| `INOVANCE_SV660N_Commissioning_Guide_EN.pdf` | SV660N Series Servo Drive Commissioning Guide; Data code 19011433; revision A02; 192 trang theo bản tham chiếu. [Nguồn tham chiếu](https://device.report/m/843b75e2f7fa5365d8d804487fb2609daec8c099fdcb7b593334b7373d2b9ba7) | Tài liệu commissioning chuyên đề, không phải toàn bộ user manual. Cần xác nhận bản PDF lưu trong repo trùng revision A02. |
| `LEADSHINE_EL7_User_Manual_EN.pdf` | User Manual of EL7 AC Servo Drive; Record of Revisions ghi Rev 1.0, 13/04/2022. Mục lục thể hiện chương Alarm and Processing bắt đầu trang 108, phần xử lý alarm từ trang 111. [Nguồn tham chiếu](https://www.leadshine.com/upfiles/downloads/3e6c894dd58e36eb7ae550db1a831b33_1652862288796.pdf) | Manual người dùng có phần cảnh báo/xử lý lỗi. Tổng số trang của file trong repo chưa xác minh. |
| `PANASONIC_MINAS_A6_Operating_Instructions_EN.pdf` | Operating Instructions (Overall), AC Servo Motor & Driver, MINAS A6 series; bản tham chiếu trực tuyến có 560 trang. [Nguồn tham chiếu](https://device.report/m/009b85aa3747575106b1c3c0aa9a1eb549dc96410ecb89e2aaeb51e249cb56fe) | Hướng dẫn vận hành tổng thể; cần xác minh PDF trong repo có đúng cùng ấn bản/số trang. |
| `SIEMENS_SINAMICS_G120C_Operating_Instructions_EN_0226.pdf` | SINAMICS G120C Operating Instructions; Edition 02/2026; firmware V4.7 SP14; mã tài liệu A5E34263257B AM. [Nguồn Siemens](https://cache.industry.siemens.com/dl/files/116/109818116/att_1354200/v1/G120C_op_instr_0226_en-US.pdf) | Tài liệu lắp đặt, commissioning, bảo trì; không phải List Manual chuyên mã lỗi. Cần kiểm tra số trang của file trong repo. |
| `DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf` | ASDA-B2 Series User Manual; bản tham chiếu cho ấn bản 2023 được ghi nhận 351 trang. [Nguồn tham chiếu](https://www.otomasyonavm.com/en/delta-servo-drives-k-13/delta-asda-b2-k-13) | Manual người dùng có phần lắp đặt, đấu dây, vận hành và troubleshooting; cần xác nhận chính xác ấn bản của PDF trong repo. |

### Chưa đủ dữ liệu để chốt metadata

Với các PDF còn lại, chưa ghi số trang/revision vào bảng khi chưa có bằng chứng trực tiếp. Đặc biệt, chưa tìm được metadata đủ chắc chắn cho bản troubleshooting SV660N, Fuji Alpha7 VC, Omron 1S, Siemens G120C/V90 PN, Yaskawa Sigma-7S và các tài liệu Mitsubishi/Delta còn lại. Tiếp tục xác minh từng tài liệu, không suy đoán theo tên file.


## G. Kết quả xác minh tiếp theo từ nguồn hãng

| PDF trong repo | Kết quả đối chiếu nguồn | Trạng thái ghép |
|---|---|---|
| `FUJI_ALPHA7_VC_Users_Manual_EN.pdf` | Trang tải chính thức Fuji Electric liệt kê riêng **ALPHA7 VC Type User's Manual**, mã tài liệu **24C7-E-0147**; cùng trang cũng liệt kê SX và VV là các manual riêng. [Fuji Electric – ALPHA7 Downloads](https://www.fujielectric.com/products/drives_inverters/servo/product_series/alpha7_download_pr.html) | **Khớp series/biến thể VC ở mức cao**. Cần kiểm tra mã 24C7-E-0147 và revision trên PDF trong repo. Không dùng manual SX/VV thay thế. |
| `SANYO_DENKI_SANMOTION_R_3E_Manual_EN.pdf` | Trang tải chính thức SANYO DENKI liệt kê manual **M0010973C** cho SANMOTION R 3E Type S, AC 200 V, analog/pulse input, linear motor; PDF trực tiếp có mục lục 12 chương, trong đó Chương 8 là Maintenance/troubleshooting. [Danh mục manual chính hãng](https://products.sanyodenki.com/info/download/en/sanmotion/manuals/sanmotion_r_3e.html) · [PDF M0010973C](https://products.sanyodenki.com/info/unauth/sanmotion/manual/en/SANMOTION_R_3E_M0010973C.pdf) | **Khớp họ máy nhưng giới hạn biến thể cụ thể**. Phải xác nhận PDF repo có mã M0010973C; không áp dụng mặc định cho motor quay hoặc bản EtherCAT. |
| `MITSUBISHI_MR-JE_Troubleshooting_EN.pdf` | Trang tải chính thức Mitsubishi liệt kê tài liệu riêng **MR-JE SERVO AMPLIFIER INSTRUCTION MANUAL (TROUBLE SHOOTING)**, mã SH-030166, Ver.G, đăng ký 11/2025. [Mitsubishi Electric FA – Servo manuals](https://www.mitsubishielectric.com/fa/download/search.page?kisyu=%2Fservo&mode=manual) | **Đúng loại tài liệu và series**; cần xác nhận mã SH-030166/Ver.G trong PDF repo. Đây là troubleshooting manual, không phải toàn bộ user manual. |
| `MITSUBISHI_MR-JE_A_Positioning_Mode_EN.pdf` | Mitsubishi liệt kê riêng **MR-JE-_A SERVO AMPLIFIER INSTRUCTION MANUAL (POSITIONING MODE)**, mã SH-030150, Ver.D, đăng ký 11/2025. Cùng trang tải còn có manual MR-JE-A, MR-JE-B, MR-JE-C và Modbus riêng. [Mitsubishi Electric FA – Servo manuals](https://www.mitsubishielectric.com/fa/download/search.page?kisyu=%2Fservo&mode=manual) | **Khớp loại tài liệu chuyên đề**; cần xác nhận mã SH-030150/Ver.D trong PDF repo. Không coi là manual chung của toàn bộ MR-JE. |
| `PANASONIC_MINAS_A6_Operating_Instructions_EN.pdf` | Trang tải chính thức Panasonic cho MINAS A6 liệt kê **MINAS A6 Series Operating Instructions (Overall)** tiếng Anh, file 63.0 MB, cập nhật 27/04/2026. [Panasonic Industry – MINAS A6 manuals](https://industry.panasonic.com/global/en/downloads?part_no=MQMF022A1U2&small_g_cd=205&tab=manual) | **Khớp tên tài liệu/series**; dung lượng repo 62.6 MB gần tương đương nhưng vẫn cần kiểm tra mã tài liệu, revision và trang cuối của chính file repo. |
| `YASKAWA_SIGMA-7S_Product_Manual_EN.pdf` | Trang Yaskawa có nhiều Product Manual riêng theo option/application của Sigma-7S, ví dụ Dynamic Brake SIEPS80000173 và Tracking Application SIEPS80000189. [Yaskawa – Sigma-7S Dynamic Brake](https://www.yaskawa.com/downloads/search-index/details?docnum=SIEPS80000173&showType=details) · [Yaskawa – Tracking Application](https://www.yaskawa.com/downloads/search-index/details?docnum=SIEPS80000189&showType=details) | **Chưa ghép được**. Tên file repo quá chung; cần số tài liệu (SIEP/SIEPS), revision và phạm vi option trên bìa PDF. Không lấy các manual option này làm nguồn cho toàn bộ Sigma-7S. |
| `SIEMENS_SINAMICS_V90_PN_Operating_Instructions_EN.pdf` | Kết quả tìm kiếm hiện ra tài liệu V-ASSISTANT Online Help và Information Guide, không phải Operating Instructions tương ứng. [Siemens V90 Information Guide](https://cache.industry.siemens.com/dl/files/791/109737791/att_884151/v1/V90_information_guide_0416.pdf?download=true) | **Chưa xác minh**. Không ghép tài liệu trợ giúp phần mềm với manual vận hành phần cứng. Cần tra đúng mã A5E của PDF trong repo. |

### Ghi chú phân loại quan trọng

- Tên series trùng nhau không có nghĩa phạm vi áp dụng trùng nhau. Đặc biệt với Fuji ALPHA7 VC, SANYO DENKI R 3E linear/rotary/EtherCAT và Mitsubishi MR-JE-A/B/C.
- Các trang tải hãng có thể hiển thị phiên bản mới hơn file đang lưu trong repo. Khi khác revision, phải ghi rõ bản lưu và bản hãng hiện hành; không âm thầm thay nội dung.
- Kết quả ở mục này là đối chiếu metadata qua trang hãng, chưa phải kiểm tra nội dung toàn bộ PDF trong repo.


## H. Rà soát nội dung 39 tài liệu Markdown – 27/12/2026

Đã đọc phần mở đầu, tiêu đề mục và đếm từ của 38 file kỹ thuật ban đầu; sau đó bổ sung file bản dịch pilot SV660N. Tổng hiện tại là **39 file kỹ thuật**. Số từ là phép đếm theo văn bản Markdown hiện tại (tách theo khoảng trắng), chỉ dùng để đánh giá quy mô tài liệu; không chứng minh độ chính xác hoặc mức độ tương ứng với PDF gốc.

| File Markdown | Số từ xấp xỉ | Phân loại theo nội dung tự mô tả |
|---|---:|---|
| `AVR-EXCITATION-DIAGNOSTICS-VI.md` | 886 | Sổ tay chẩn đoán/tra cứu |
| `CUMMINS-ONAN-HDKAG-HDKAX-VI.md` | 268 | Ghi chú chẩn đoán, có liên kết manual hãng |
| `DELTA-ASDA-A2-VI.md` | 1.639 | Diễn giải chọn lọc nội dung manual; chưa ghi phạm vi trang đầy đủ |
| `DELTA-ASDA-B2-VI.md` | 1.431 | Diễn giải chọn lọc nội dung manual; chưa ghi phạm vi trang đầy đủ |
| `DELTA-MS300-VI.md` | 473 | Ghi chú kỹ thuật/tra cứu |
| `DELTA-PLC-VI.md` | 505 | Hướng dẫn chẩn đoán thực địa |
| `DSE-GENSET-CONTROLLER-VI.md` | 211 | Ghi chú tra cứu bộ điều khiển |
| `FUJI-ALPHA7-VI.md` | 465 | Ghi chú kỹ thuật/tra cứu |
| `FUJI-FRENIC-MINI-C2-VI.md` | 355 | Ghi chú tra cứu |
| `INOVANCE-SV660N-VI.md` | 431 | Ghi chú kỹ thuật dựa trên commissioning/troubleshooting guide |
| `INOVANCE-SV660N-TROUBLESHOOTING-VI.md` | 27.920 | Bản dịch theo trang Troubleshooting Guide 19011908 B00; đã dịch text trang PDF 1–92/93; bảng mã lỗi trang 87–91 đã rà soát đối chiếu; trang 93 chưa kiểm tra hình gốc; QA toàn văn còn tiếp tục |
| `INVT-GD10-VI.md` | 301 | Tóm lược tra cứu |
| `INVT-GD20-VI.md` | 336 | Ghi chú kỹ thuật/tra cứu |
| `INVT-GD200A-VI.md` | 285 | Ghi chú tra cứu |
| `INVT-GD27-VI.md` | 171 | Tóm lược tra cứu |
| `INVT-GD350-VI.md` | 400 | Tóm lược tra cứu |
| `LEADSHINE-EL7-VI.md` | 480 | Ghi chú kỹ thuật/tra cứu |
| `LEROY-SOMER-LSA-VI.md` | 169 | Sổ tay khoanh vùng đầu phát |
| `LS-IG5A-VI.md` | 339 | Ghi chú tra cứu |
| `LS-L7NH-VI.md` | 401 | Ghi chú kỹ thuật/tra cứu |
| `LS-XGB-XGT-VI.md` | 464 | Hướng dẫn chẩn đoán thực địa |
| `MECC-ALTE-ECO-ECP-VI.md` | 171 | Sổ tay khoanh vùng đầu phát |
| `MITSUBISHI-FR-D700-VI.md` | 320 | Ghi chú kỹ thuật/tra cứu |
| `MITSUBISHI-MELSEC-VI.md` | 559 | Hướng dẫn chẩn đoán thực địa |
| `MITSUBISHI-MR-J4-VI.md` | 460 | Ghi chú kỹ thuật dựa trên troubleshooting guide/catalogue |
| `MITSUBISHI-MR-JE-VI.md` | 497 | Ghi chú kỹ thuật/tra cứu |
| `OMRON-1S-VI.md` | 348 | Ghi chú kỹ thuật/tra cứu theo manual I586 |
| `OMRON-SYSMAC-VI.md` | 543 | Hướng dẫn chẩn đoán thực địa |
| `PANASONIC-MINAS-A6-VI.md` | 498 | Ghi chú kỹ thuật diễn giải chọn lọc |
| `SANYO-SANMOTION-R3E-VI.md` | 414 | Ghi chú kỹ thuật theo đúng phạm vi linear motor Type S |
| `SCHNEIDER-ATV320-VI.md` | 338 | Ghi chú kỹ thuật/tra cứu |
| `SCHNEIDER-LEXIUM-28E-VI.md` | 485 | Ghi chú kỹ thuật/tra cứu |
| `SCHNEIDER-MODICON-VI.md` | 475 | Hướng dẫn chẩn đoán thực địa |
| `SIEMENS-G120C-VI.md` | 291 | Ghi chú kỹ thuật/tra cứu |
| `SIEMENS-S7-VI.md` | 644 | Hướng dẫn chẩn đoán thực địa |
| `SIEMENS-V90-VI.md` | 468 | Ghi chú kỹ thuật/tra cứu |
| `STAMFORD-AVK-ALTERNATORS-VI.md` | 222 | Ghi chú tra cứu đầu phát |
| `YASKAWA-GA500-VI.md` | 302 | Ghi chú tra cứu |
| `YASKAWA-SIGMA-7-VI.md` | 432 | Ghi chú kỹ thuật/tra cứu |

### Kết luận rà soát

1. **Chưa có cơ sở xác nhận bất kỳ file nào là bản dịch đầy đủ.** Hầu hết tự mô tả là ghi chú, tóm lược hoặc hướng dẫn khoanh vùng; các file Delta ASDA-A2/B2 tự mô tả là diễn giải chọn lọc, nhưng chưa ghi rõ phạm vi trang/chương để kiểm chứng.
2. 38 tài liệu kỹ thuật trước đây chủ yếu là ghi chú/tra cứu ngắn (khoảng 169–1.639 từ). File mới `INOVANCE-SV660N-TROUBLESHOOTING-VI.md` là bản dịch theo trang nhưng đã dịch phần văn bản trích xuất trang PDF 1–92/93; trang 93 không có text trích xuất, chuyển sang rà soát kỹ thuật và xác minh hình trang cuối.
3. Những file có liên kết manual hãng nhưng không có PDF gốc lưu trong repo vẫn phải xếp riêng là “có nguồn tham chiếu ngoài repo”, không phải “đã đối chiếu PDF gốc trong repo”.
4. Bước rà soát này mới xác nhận được cấu trúc và nội dung Markdown; chưa xác minh được bìa, revision, mã tài liệu, số trang hoặc nội dung từng trang của 21 PDF. Kết nối hiện tại đọc được danh sách/tên/kích thước/đường dẫn PDF trên GitHub nhưng chưa trích xuất được phần văn bản bên trong PDF. Vì vậy, không tự điền metadata còn thiếu.
5. Ưu tiên pilot dịch trọn SV660N Troubleshooting Guide (93 trang) vì tập trung fault/warning và có fault table rõ; sau pilot mới mở rộng sang manual dài như Delta ASDA-A2 781 trang.



## I. Kết quả trích xuất trực tiếp 21 PDF trong repo – 27/12/2026

Báo cáo tự động: [PDF-SOURCE-AUDIT.md](PDF-SOURCE-AUDIT.md). GitHub Actions run #163 kết thúc `success`. Poppler trích xuất được văn bản cho 21/21 PDF; “OK” chỉ nghĩa là có text, không đảm bảo font mapping hoàn hảo hoặc nội dung đã được kiểm chứng kỹ thuật từng trang.

| PDF | Trang | Kết quả |
|---|---:|---|
| Delta ASDA-A2 Catalogue | 72 | Catalogue |
| Delta ASDA-B2 Catalogue | 40 | Catalogue |
| Delta ASDA-A2 User Manual | 781 | Manual, mục lục có lắp đặt, đấu dây và troubleshooting |
| Delta ASDA-B2 User Manual (file hiện có) | 353 | Cover/metadata có dấu hiệu đóng gói bởi Artisan Technology Group; cần xác minh bản sạch của hãng |
| Fuji ALPHA7 Catalogue | 44 | Catalogue |
| Fuji ALPHA7 VC User's Manual | 528 | Nêu ALPHA7 series và VC type |
| Inovance SV660N Commissioning Guide | 407 | Số trang thực tế trong repo; khác nguồn tham chiếu cũ 192 trang |
| Inovance SV660N Troubleshooting Guide | 93 | Mục lục có fault level, reset, warning codes, fault codes, internal faults và fault table |
| Leadshine EL7 User Manual | 201 | Có chương safety, product introduction và alarm processing |
| Mitsubishi MELSERVO-J4 Catalogue | 446 | Catalogue |
| Mitsubishi MR-J4 Troubleshooting (VI) | 127 | PDF tiếng Việt, metadata/revision chưa rõ |
| Mitsubishi MR-JE-A Positioning Mode | 396 | Mã SH-030150-C |
| Mitsubishi MR-JE Troubleshooting | 92 | Mã SH(NA)030166ENG-G; alarm/warning list, remedies, drive recorder |
| Omron 1S EtherCAT User's Manual | 1.060 | Mã I586-E1-19 |
| Panasonic MINAS A6 Catalogue | 234 | Mã AQCTB0100E-2 202303-y |
| Panasonic MINAS A6 Operating Instructions (Overall) | 681 | Mã IME87 Z0816-6094; khác nguồn tham chiếu cũ 560 trang |
| SANYO DENKI SANMOTION R 3E | 448 | Mã M0010973C; analog/pulse, linear motor |
| Siemens SINAMICS G120C Operating Instructions | 480 | Edition 02/2026, FW V4.7 SP14, A5E34263257B AM; mẫu text đầu có lỗi mã hóa |
| Siemens SINAMICS V90 / SIMOTICS S-1FL6 | 330 | Operating Instructions |
| Yaskawa Sigma-7S EtherCAT (CoE) Product Manual | 652 | SIEP S80000155V <21>-0, April 2026; phạm vi EtherCAT/CoE |
| Yaskawa Sigma-7 400 V Catalogue | 202 | Catalogue |

### Kết luận và điều chỉnh

- Inovance SV660N Commissioning Guide trong repo là **407 trang**, không phải 192 trang như nguồn tham chiếu ngoài repo trước đó.
- Panasonic MINAS A6 Operating Instructions trong repo là **681 trang**, không phải 560 trang như nguồn tham chiếu cũ.
- Delta ASDA-B2 User Manual hiện có dấu hiệu là bản đóng gói lại bởi bên thứ ba; chưa xem là bản hãng đã xác minh.
- Yaskawa Sigma-7S PDF trong repo là tài liệu **EtherCAT (CoE)**, không phải product manual chung cho mọi cấu hình Sigma-7S.
- Siemens G120C có dấu hiệu lỗi mã hóa text ở mẫu trang đầu; cần cách trích xuất khác/OCR trước khi dịch phần bị lỗi.
- Không có cơ sở xác nhận bất kỳ Markdown hiện tại nào là bản dịch toàn văn.

### Pilot được chọn

Đã bắt đầu pilot **Inovance SV660N Troubleshooting Guide (93 trang)**. File `INOVANCE-SV660N-VI.md` khoảng 431 từ vẫn là ghi chú cũ; bản dịch theo trang nằm riêng tại `INOVANCE-SV660N-TROUBLESHOOTING-VI.md`, đã dịch phần văn bản trích xuất trang PDF **1–92/93**; trang 93 chưa xác nhận bằng hình ảnh. Cần rà soát toàn văn trước khi gắn nhãn bản dịch kiểm định. Phần còn lại phải tiếp tục dịch theo chương, giữ nguyên mã lỗi, điều kiện xuất hiện, bước kiểm tra, giải pháp, cảnh báo và số trang gốc; không tự thêm ngưỡng đo hoặc nguyên nhân ngoài nguồn.


## Tài liệu máy nén khí mới bổ sung

| Tài liệu / nhóm thiết bị | Phân loại | Trạng thái |
|---|---|---|
| COMPRESSED-AIR-COMPRESSOR-DIAGNOSTICS-VI.md | Sổ tay chẩn đoán hiện trường tổng hợp | Hướng dẫn tham khảo; không phải bản dịch manual OEM |
| Atlas Copco GA / GA+ / VSD | Nhóm thiết bị trong web | Pan giả thuyết; cần manual đúng model/controller |
| Ingersoll Rand R / UP | Nhóm thiết bị trong web | Pan giả thuyết; cần manual đúng model/controller |
| Hitachi OSP / NEXT | Nhóm thiết bị trong web | Pan giả thuyết; cần manual đúng model/controller |
| Kobelco SG / VS | Nhóm thiết bị trong web | Pan giả thuyết; cần manual đúng model/controller |
| Fusheng SA / SAV | Nhóm thiết bị trong web | Pan giả thuyết; cần manual đúng model/controller |

Chưa có PDF manual máy nén khí gốc được lưu trong manuals/original/ ở lượt bổ sung này. Không coi trang sản phẩm hãng là manual bảo trì. Cần lấy đúng manual theo model/serial trước khi phát triển mã alarm, thông số và quy trình sửa chữa chi tiết.

| Kaeser CSD / ASD / ASK / BSD | Nhóm trục vít ngâm dầu trong web | Pan giả thuyết; manual đúng series/controller còn cần bổ sung |
| Sullair LS / ES | Nhóm trục vít ngâm dầu trong web | Pan giả thuyết; manual đúng model/controller còn cần bổ sung |
| ELGi EG / EN / OF / AB | Nhóm trục vít ngâm dầu và không dầu trong web | Phải phân biệt công nghệ; pan giả thuyết |
| Quincy QR / QT | Nhóm piston trong web | Pan giả thuyết; cần manual đúng model/duty cycle |


## PLC bổ sung trong đợt mở rộng

| Hãng / nền tảng | Phạm vi | Trạng thái |
|---|---|---|
| Rockwell Allen-Bradley Micro800 / CompactLogix / ControlLogix | Controller fault, remote I/O và EtherNet/IP | Pan giả thuyết; cần manual theo catalog number/firmware |
| KEYENCE KV-8000 / KV-7000 / KV-5000 / KV Nano | CPU diagnostic và Ethernet/serial | Pan giả thuyết; cần manual đúng CPU |
| Panasonic FP0H / FP-XH / FP7 / FP-X | CPU/program và digital I/O | Pan giả thuyết; cần manual đúng CPU/unit |
| ABB AC500 / AC500-eCo | CPU diagnostic và fieldbus/remote I/O | Pan giả thuyết; cần manual đúng CPU/firmware |
| Beckhoff CX / IPC / EtherCAT | TwinCAT runtime và EtherCAT terminal | Pan giả thuyết; cần hardware manual và TwinCAT build tương ứng |
| WAGO PFC / 750 Series | Controller runtime và 750 I/O bus | Pan giả thuyết; cần manual đúng controller/coupler/module |

Tài liệu tổng hợp: [PLC-ADDITIONAL-PLATFORMS-VI.md](./PLC-ADDITIONAL-PLATFORMS-VI.md). Không coi các tình huống này là mã lỗi chính thức hoặc pan đã sửa thực tế.


## Linh kiện dùng chung – bộ điều khiển nhiệt và cảm biến

| Hãng / dòng | Nhóm | Nguồn tài liệu | Tình trạng dữ liệu |
|---|---|---|---|
| Omron E5CC | Bộ điều khiển nhiệt độ | E5_C/E5_C-T Datasheet và E5CC-U Instruction Manual chính hãng | Có tài liệu; thông số output/nguồn tùy suffix; pan tổng hợp chưa kiểm chứng |
| Omron E3Z | Cảm biến quang | E3Z Datasheet và Operating Procedures | Có tài liệu; NPN/PNP, loại quang tùy mã; pan chưa kiểm chứng |
| Omron E2E / E2E NEXT | Cảm biến tiệm cận điện cảm | E2E datasheet/catalogue và trang thông số model hãng | Có tài liệu; 2/3 dây, AC/DC, NO/NC tùy mã; pan chưa kiểm chứng |
| KEYENCE PZ-G | Cảm biến quang | PZ-G Series official specifications | Có thông số hãng; NPN/PNP và kiểu quang tùy mã; pan chưa kiểm chứng |
| Panasonic CX-400 | Cảm biến quang | CX-400 Ver.2 specifications, catalogue và instruction manuals | Có tài liệu theo từng nhóm model; pan chưa kiểm chứng |

Tài liệu tổng hợp: [INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md). Không thêm RKC/Autonics hoặc dòng khác trong đợt này vì chưa hoàn tất xác minh tài liệu đúng model trong nguồn đã tra; sẽ bổ sung khi tìm được datasheet/manual hãng đủ tin cậy.


## Linh kiện dùng chung – bổ sung áp suất, mức và đầu dò nhiệt

| Hãng / dòng | Nhóm | Nguồn tài liệu | Tình trạng |
|---|---|---|---|
| Panasonic DP-100 | Cảm biến áp suất khí | DP-100 Ver.2 specs + Instruction Manual | Có tài liệu; dải low/high, NPN/PNP và analog tùy suffix; pan chưa kiểm chứng |
| Omron E2K-L | Cảm biến mức điện dung ngoài ống | Official specs, lineup, instruction sheet | Có tài liệu; chỉ dùng với ống phi kim đúng kích thước và chất lỏng phù hợp; pan chưa kiểm chứng |
| Omron E52 | Pt100 / thermocouple K/J/R | E52 datasheet CSM_E52_DS_E_22_9 | Có datasheet chi tiết; model quyết định dải nhiệt/kết cấu; pan chưa kiểm chứng |
| Omron E8F2 | Cảm biến áp suất khí đời cũ | Official datasheet + instruction sheet | Đã ngừng sản xuất 09/2024; chỉ hỗ trợ bảo trì thiết bị hiện hữu; pan chưa kiểm chứng |

Tài liệu chi tiết: [INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md).


## Linh kiện dùng chung – bổ sung lưu lượng và công tắc áp suất

| Hãng / dòng | Nhóm | Nguồn tài liệu | Tình trạng |
|---|---|---|---|
| Omron E8FC-25 | Cảm biến lưu lượng + nhiệt độ chất lỏng | Instruction Manual 3129431-7F + product page | Có manual chính hãng; có mã lỗi OEM và 4 pan điện/đo lường; xác định NPN/PNP/IO-Link theo suffix |
| SMC PF3W | Công tắc lưu lượng nước | Catalogue + Web Catalogue | Có catalogue; rated flow theo model; dự kiến discontinued cuối 09/2027 |
| SMC IS10 | Công tắc áp suất cơ khí reed | Catalogue IS10 | Có catalogue; tiếp điểm 1a thụ động, không phải NPN/PNP/analog |

Tài liệu chi tiết: [INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md). Tất cả pan tổng hợp vẫn chưa kiểm chứng.


## Ghi chú mã lỗi OEM E8FC-25

Instruction Manual 3129431-7F xác nhận các chỉ báo: `Err ↔ 545*` (lỗi nội bộ; kiểm tra wiring, nguồn và specification), `Err ↔ oUL` (ngắn mạch tải output), `Err ↔ dAL` (lỗi vùng nhớ; initialize set values), `Err ↔ tUnE` (tuning thất bại; kiểm tra điều kiện tại mục tuning). Các trường hợp đã được thêm vào giao diện/tài liệu. Đây là nguồn OEM, nhưng tình trạng ca sửa chữa vẫn **Chưa kiểm chứng tại hiện trường**.


## Linh kiện dùng chung – bổ sung áp suất thủy lực, phao mức và lưu lượng khí

| Hãng / dòng | Nhóm | Nguồn tài liệu | Ghi chú |
|---|---|---|---|
| Danfoss MBS 3000 / 3050 | Transmitter áp suất thủy lực | Datasheet AI308930736185en-000201 + product page | Range/output/reference/connector tùy mã; MBS3050 có pulse-snubber |
| Gems LS-7 | Công tắc phao mức đơn điểm | Series page + PN 139276 specifications + downloads | NO/NC theo hướng lắp trên đa số model; thông số điện/cơ khác theo part number |
| SMC PFMB7 | Cảm biến lưu lượng khí nén | Catalogue CAT130-SW-PFMB + Web Catalogue | Dry air/N₂; PFMB7201 discontinued 09/2021, không nhầm PFMB7202 |

Tài liệu chi tiết: [INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md). 9 pan mới ở trạng thái giả thuyết / Chưa kiểm chứng.


## Linh kiện dùng chung – bổ sung áp suất khí, cảm biến từ xi lanh và chuyển đổi Pt100

| Hãng / dòng | Nhóm | Nguồn tài liệu | Ghi chú |
|---|---|---|---|
| SMC ISE20A | Cảm biến áp suất khí nén | CAT.EUS100-114E-UK + product page + operation manual | -0.1 đến 1.0 MPa; NPN/PNP và analog tùy suffix; IP40 |
| SMC D-M9N / D-M9P / D-M9B | Cảm biến từ xi lanh | D-#S-TF2Z259EN Instruction Manual + cylinder catalogue | NPN 3-wire / PNP 3-wire / 2-wire; kiểm tra đúng mã và actuator |
| Phoenix Contact MINI MCR-SL-PT100-UI-NC 2864273 | Bộ chuyển đổi Pt100 sang analog | Official product page / technical data | Pt100 IEC 60751, 2/3/4-wire, 4–20mA; cần cấu hình DIP |

Tài liệu chi tiết: [INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md). 9 pan mới ở trạng thái giả thuyết / **Chưa kiểm chứng**.


## Linh kiện – encoder, cảm biến tốc độ và bộ đếm xung

| Hãng / dòng | Nhóm | Nguồn tài liệu | Ghi chú |
|---|---|---|---|
| Omron E6B2-CWZ6C/5B/3E/1X | Encoder incremental | Omron Vietnam E6B2-C official specifications | NPN/PNP/voltage/line-driver khác nhau theo mã; A/B/Z; 6.000 r/min max |
| Autonics PRD DC 2-wire | Cảm biến tiệm cận phát hiện xung tốc độ | Autonics Product Catalog PRD Series, page 96 | Response frequency và khoảng cách phụ thuộc Ø, flush/non-flush |
| Autonics CT Series | Bộ đếm xung lập trình | Product Manual TCD220014AC | 1/30/1k/5k/10k cps; NPN/PNP; UD-C quadrature; prescale |

Tài liệu chi tiết và 9 pan tham khảo (Chưa kiểm chứng): [INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md](./INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md).
