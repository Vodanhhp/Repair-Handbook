# Omron SYSMAC CP1E (E / N / NA) – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu, không phải bản dịch toàn văn. Cổng OEM: [CP1E Manuals – Omron Vietnam](https://www.omron.com.vn/products/family/2064/download/manual.html). Tài liệu chính cần đối chiếu: W479 CPU Unit User’s Manual (Hardware), W480 (Software), W461 (Introduction).

## 1. Nhận dạng
Ghi mã CPU đầy đủ và phân biệt CP1E-E, CP1E-N, CP1E-NA; loại output relay/transistor, built-in port, expansion và firmware. Không suy luận tính năng truyền thông từ chữ CP1E chung.

## 2. Phần mềm và lưu dữ liệu
Dùng CX-Programmer tương thích CPU. Upload project; lưu PLC Error Log, trạng thái RUN/STOP, thông tin CPU và module. Ghi LED PWR/RUN/ERR/INH/COMM nếu có trên đúng model.

## 3. Các nhánh chẩn đoán
- **CPU không RUN/ERR:** đọc error code và error log bằng CX-Programmer; phân biệt fatal/non-fatal và lỗi chương trình, phần cứng, nguồn.
- **DI/DO:** so trạng thái terminal LED và CIO/monitor; kiểm tra nguồn field, common, kiểu output và tải.
- **Expansion:** đối chiếu mã unit, thứ tự và giới hạn kết nối của đúng CPU; kiểm tra connector và nguồn.
- **Analog:** chỉ áp dụng cho CPU/option/unit có analog; kiểm tra loại tín hiệu, raw value, scaling và wiring.
- **Serial/Ethernet:** xác nhận model có port/chức năng tương ứng; kiểm tra pinout/cáp, baud, parity, node/Unit No., IP và protocol.
- **High-speed counter/pulse:** xác nhận CPU và output type hỗ trợ; đối chiếu chân input/output, mode và giới hạn trong manual.
- **Battery/memory:** kiểm tra trạng thái pin và vùng dữ liệu giữ lại theo đúng mã CPU; backup trước thay pin hoặc clear memory.
- **Lỗi sau download:** so CPU type, project, memory allocation, unit setup và CX-Programmer version.

## 4. Không áp dụng chung
Không lấy địa chỉ CIO/DM, system setting, sơ đồ chân hoặc chức năng built-in của CP1L/CP1H/NX để áp cho CP1E. W479 và W480 là hai manual khác mục đích.

## 5. An toàn
Không force output nếu máy chưa được cô lập cơ cấu. Không bypass safety; backup trước transfer/clear memory.

**Nguồn hãng:** [Omron CP1E manual download page](https://www.omron.com.vn/products/family/2064/download/manual.html).
