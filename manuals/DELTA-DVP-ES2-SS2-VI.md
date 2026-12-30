# Delta DVP-ES2 / EX2 / SS2 / SA2 / SX2 – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu. Nguồn OEM tham chiếu: [DVP-PLC Application Manual](https://filecenter.deltaww.com/Products/download/06/060301/Manual/DELTA_IA-PLC_DVP-PLC_PM_EN_20220407.pdf) và cổng [Delta Download Center](https://www.deltaww.com/en-US/download). Không thay manual riêng theo model/revision.

## 1. Nhận dạng
Ghi series ES2/EX2/SS2/SA2/SX2, số I/O, mã CPU, nguồn AC/DC, output relay/NPN/PNP, module bên trái/phải và version. Đặc biệt EX2 có biến thể analog tích hợp; không mặc định ES2/SS2 có cùng phần cứng.

## 2. Phần mềm
Xác định model và version trước khi chọn WPLSoft hoặc ISPSoft. Lưu project, PLC status, error indication và device monitor; backup trước khi ghi parameter.

## 3. Chẩn đoán
- **CPU không RUN/ERROR:** kiểm tra nguồn, LED, error/status bằng đúng phần mềm; so project và phần cứng.
- **DI/DO:** đối chiếu X/Y thực tế, LED, common và nguồn field; kiểm tra relay/transistor đúng suffix. Không suy ra chân terminal chỉ từ tên series.
- **Expansion:** kiểm tra mã module, vị trí lắp, connector, nguồn và giới hạn mở rộng.
- **Analog:** xác nhận CPU EX2 hoặc module analog thực tế; kiểm tra raw count, wiring, dải dòng/áp, common và scaling.
- **RS-232/RS-485:** kiểm tra đúng port, dây, polarity A/B, baud/parity, station và termination.
- **Ethernet:** chỉ kiểm tra với CPU/communication module có Ethernet; xác minh IP/subnet, link và protocol.
- **High-speed pulse/counter:** kiểm tra chức năng CPU, chân tương ứng, output transistor và giới hạn tần số theo manual.
- **Battery/retentive:** kiểm tra đúng model và vùng giữ dữ liệu; lưu chương trình/dữ liệu trước thay pin.
- **Project mismatch:** không chuyển project giữa ES2/SS2/EX2 chỉ dựa trên cùng phần mềm; so hardware configuration và instruction compatibility.

## 4. Ghi chú quan trọng
Không dùng mã device, system register hoặc error number của một series cho toàn bộ DVP. Nếu cần mã cụ thể, tra đúng operation manual và firmware. Catalogue không thay thế troubleshooting manual.

## 5. An toàn
Cô lập nguồn trước tháo dây/module. Không force Y hoặc bypass interlock trên máy đang hoạt động.

**Nguồn hãng:** [Delta DVP-PLC Application Manual](https://filecenter.deltaww.com/Products/download/06/060301/Manual/DELTA_IA-PLC_DVP-PLC_PM_EN_20220407.pdf) · [Delta Download Center](https://www.deltaww.com/en-US/download).
