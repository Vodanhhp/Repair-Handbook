# Mitsubishi MELSEC-F FX3U / FX3UC – Hướng dẫn tra cứu chẩn đoán

> **Loại tài liệu:** hướng dẫn tra cứu, không phải bản dịch toàn văn. Nguồn OEM: [FX3U Series User’s Manual – Hardware Edition, JY997D16501](https://dl.mitsubishielectric.com/dl/fa/document/manual/plc_fx/jy997d16501/jy997d16501y.pdf). Cần chọn đúng revision và model.

## 1. Nhận dạng
Chụp nhãn FX3U/FX3UC, mã đầy đủ, suffix nguồn AC/DC, MR relay hay MT transistor, số I/O, module mở rộng, adapter và memory cassette. Không áp terminal hoặc thông số FX5U sang FX3U.

## 2. Phần mềm và dữ liệu
Xác định project dùng GX Works2 hay GX Developer và version. Upload/backup chương trình, parameter, comment và device data khi có thể. Ghi LED POWER/RUN/ERROR, mã lỗi và thời điểm phát sinh trước khi reset.

## 3. Chẩn đoán theo nhánh
- **CPU ERROR/STOP:** đọc error information bằng công cụ phù hợp; kiểm tra nguồn, chương trình, module đặc biệt và cấu hình thực tế.
- **Output không tác động:** mục troubleshooting của manual FX3U hướng dẫn kiểm tra wiring ngoài, thử trạng thái output có kiểm soát, connection của extension cable và khả năng chương trình ghi đè/reset coil. Chỉ force trong trạng thái máy an toàn.
- **DI bất thường:** kiểm tra input LED, điện áp tại terminal, common và wiring theo đúng AC/DC input variant.
- **Expansion/adapter:** kiểm tra đúng module, extension cable, connector và nguồn; tắt nguồn trước tháo/lắp theo manual.
- **HSC/pulse:** xác nhận đúng kênh/chân hỗ trợ trên CPU, wiring encoder/driver, common và tần số trong giới hạn manual.
- **Communication:** phân biệt built-in port, adapter và board; xác nhận đúng cáp, protocol, baud/parity, station number và cấu hình thiết bị đối tác.
- **Battery/memory:** kiểm tra đúng loại CPU và memory cassette; sao lưu chương trình/dữ liệu trước thay thế.
- **Lỗi sau download:** so mã CPU, project, parameter, module và version phần mềm; không download chéo FX3U/FX3UC nếu chưa xác nhận.

## 4. Nghiệm thu
Kiểm tra lại toàn bộ I/O, expansion, truyền thông, counter/pulse và trình tự máy. Lưu project sau sửa và ghi rõ revision.

## 5. An toàn
Không tháo module khi chưa cô lập nguồn. Không force output hoặc bỏ liên động trên máy đang nối cơ cấu chấp hành.

**Nguồn hãng:** [FX3U Hardware Manual JY997D16501](https://dl.mitsubishielectric.com/dl/fa/document/manual/plc_fx/jy997d16501/jy997d16501y.pdf) · [Mitsubishi FA manual search](https://www.mitsubishielectric.com/fa/download/search.page?kisyu=%2Fplc_fx&mode=manual).
