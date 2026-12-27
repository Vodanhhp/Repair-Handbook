# Omron SYSMAC CP / CJ / NX – Ghi chú tra cứu

## Phần mềm
- CX-Programmer: CP1E/CP1L/CP2E và nhiều CPU CJ.
- Sysmac Studio: NX/NX1P2.
- Ghi PWR, RUN, ERR/ALM, COMM; đọc PLC Error Log / Event Log.

## Pan thường gặp
- ERR/ALM: đọc error code, error level, detail và timestamp trước khi clear.
- I/O bus/expansion: kiểm tra unit number, I/O table, nguồn module, connector và khả năng tương thích CPU.
- Mất truyền thông: xác định FINS, EtherNet/IP, serial hay Modbus; kiểm tra node, IP, baud/parity, routing và register map.

Không áp mã lỗi NX sang CP/CJ. Không tháo module khi đang cấp nguồn nếu manual không cho phép hot-swap.

**Tài liệu:** Omron Industrial Automation Support / manuals; tra theo CPU cụ thể.
