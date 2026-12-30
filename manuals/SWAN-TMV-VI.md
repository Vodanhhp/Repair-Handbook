# SWAN TMV – Hướng dẫn tra cứu chẩn đoán trục vít biến tần nam châm vĩnh cửu

> Hướng dẫn tra cứu biên soạn, không phải bản dịch toàn văn/service manual. Nguồn hãng: [TMV Variable-Speed Screw](https://www.swan-aircompressor.com/en/products/screw/variable-speed-screw). Model công bố gồm TMV11Z, TMV11TU, TMV15, TMV15TU, TMV22, TMV22TU, TMV37, TMV37TU, TMV75TU, TMV110TU, TMV160TU.

## 1. Nhận dạng bắt buộc
Chụp nhãn máy, motor PM, VFD, controller, số lượng motor, mã air-end, serial và firmware. Một số cấu hình TMV có biến thể TU hoặc giải pháp hai motor/two-stage; không suy rộng cấu tạo giữa các mã.

## 2. Chẩn đoán theo nhánh
- **Không RUN/drive trip:** lưu mã trip trên controller và VFD riêng; kiểm tra nguồn, permissive, E-stop, contactor và trạng thái DC bus theo manual drive.
- **Áp suất dao động/không giữ áp:** ghi áp thực, setpoint, tần số và trạng thái load; so sensor với đồng hồ; kiểm tra rò khí và dải điều khiển.
- **Motor PM quá nhiệt/dòng bất thường:** so thông số nameplate; kiểm tra quạt, thông gió, cáp và đầu nối; dùng đúng quy trình kiểm tra motor PM.
- **VFD quá nhiệt:** kiểm tra lọc gió/tản nhiệt, quạt tủ, nhiệt độ môi trường và khoảng hở thông gió.
- **Tốc độ không theo nhu cầu:** lưu trend áp suất/tần số; kiểm tra sensor, mode điều khiển, giới hạn min/max và tín hiệu tải.
- **Lỗi truyền thông controller–drive:** kiểm tra nguồn điều khiển, cáp/giắc, địa chỉ và cấu hình đúng manual.
- **Rung/ồn:** kiểm tra chân máy, đường ống, coupling và quạt; không tự kết luận lỗi rotor từ âm thanh.
- **Nhiệt/áp cao:** kiểm tra cooler, quạt, dầu, van và cảm biến độc lập.
- **Lỗi sau đổi parameter:** backup parameter, so sánh trước/sau; khôi phục đúng bản theo serial.
- **Nước ngưng/khí không đạt:** kiểm tra drain, dryer, lọc và điểm sương.

## 3. Lưu ý khi đo điện
Không megger qua VFD, module công suất hoặc motor PM đang nối drive. Cô lập và tháo cáp theo đúng quy trình OEM; chờ xả DC bus và xác nhận hết điện bằng thiết bị phù hợp. Không thay đổi tần số, giới hạn dòng hoặc tốc độ cực đại khi chưa có thông số được duyệt.

## 4. An toàn
LOTO; xả áp và chờ nguội trước mở mạch khí/dầu. Không bypass bảo vệ drive, nhiệt hoặc áp suất.

**Nguồn hãng:** [SWAN TMV product page](https://www.swan-aircompressor.com/en/products/screw/variable-speed-screw). Trang hãng mô tả cấu tạo PM-VFD và catalogue; service manual phải chọn theo model/serial.
