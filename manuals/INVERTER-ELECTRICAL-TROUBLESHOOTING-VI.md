# Pan điện biến tần (VFD) – chẩn đoán theo triệu chứng

> **Loại tài liệu:** hướng dẫn tổng hợp để khoanh vùng pan điện. Đây **không phải bảng mã lỗi OEM** và không thay thế manual của đúng biến tần. Mọi mã alarm, ngưỡng điện áp/dòng, terminal, trị số điện trở hãm và thời gian xả DC bus phải tra theo đúng hãng, model, voltage class, frame và revision.

## 1. Nhận dạng trước khi đo

Ghi đầy đủ:

- Hãng, model/order code, voltage class, công suất và frame.
- Firmware/revision nếu có.
- Model motor, điện áp, dòng, tần số, tốc độ và sơ đồ đấu dây.
- Mã lỗi nguyên văn, lịch sử lỗi, tần số/dòng/tải và giai đoạn phát sinh: cấp nguồn, tăng tốc, chạy ổn định, giảm tốc hay dừng.

Không dùng mã lỗi của một hãng để giải thích mã tương tự ở hãng khác. Ví dụ, mã quá dòng, quá áp, thấp áp, mất pha và chạm đất có thể khác nhau giữa Delta, Fuji, Mitsubishi, LS, Schneider và INVT.

## 2. Pan theo triệu chứng

### 2.1 Dòng tăng cao / drive ngắt khi tăng tốc hoặc chạy tải

**Nguyên nhân cần xem xét**
- Tải cơ khí kẹt, ma sát lớn hoặc phanh không nhả.
- Cáp U/V/W hoặc motor có sự cố cách điện.
- Thời gian tăng tốc không phù hợp với tải/quán tính.
- Thông số motor hoặc sizing drive không đúng.

**Trình tự kiểm tra**
1. Ghi alarm nguyên văn, tần số, dòng và giai đoạn ACC/DEC/ổn định.
2. Kiểm tra cơ khí và phanh sau khi cô lập nguồn.
3. Chờ DC bus xả; kiểm tra U/V/W, motor và PE.
4. Tách motor/cáp khỏi drive trước khi đo cách điện; tuyệt đối không megger xuyên qua biến tần.
5. Đối chiếu nameplate motor với thông số cài đặt và định mức drive.

**Hướng xử lý:** xử lý kẹt cơ khí trước; sửa/thay cáp hoặc motor khi phép đo xác nhận hư hỏng; chỉ điều chỉnh ramp/thông số sau khi sao lưu và đối chiếu manual.

### 2.2 DC bus tăng cao / lỗi tái sinh khi giảm tốc

**Nguyên nhân cần xem xét**
- Nguồn vào vượt dải.
- Tải kéo hoặc quán tính trả năng lượng về DC bus.
- Giảm tốc quá nhanh hoặc đảo chiều liên tục.
- Điện trở/bộ hãm sai cấu hình hoặc hỏng.

**Trình tự kiểm tra**
1. Phân biệt lỗi xảy ra khi tăng tốc, giảm tốc hay chạy ổn định.
2. Đo nguồn vào theo nhãn drive và quy trình an toàn.
3. Đối chiếu sơ đồ DC bus/braking resistor của đúng model và frame.
4. Đánh giá quán tính, chu kỳ hãm, trị số/công suất điện trở theo bảng chọn OEM.

**Hướng xử lý:** điều chỉnh profile giảm tốc theo manual khi phù hợp; khôi phục mạch hãm đúng sơ đồ; chỉ thay điện trở đúng mã và định mức của hãng. Không tự lắp điện trở theo kinh nghiệm của drive khác.

### 2.3 Thấp áp / reset khi tải tăng

**Nguyên nhân cần xem xét**
- Nguồn cấp không đúng mức.
- Mất pha, cầu chì/contactor lỗi hoặc terminal lỏng.
- Dây cấp gây sụt áp khi tải.
- Nguồn nhà máy dao động khi thiết bị khác đóng tải.

**Trình tự kiểm tra**
1. Đọc voltage class trên nhãn drive.
2. Ghi thời điểm lỗi.
3. Người đủ chuyên môn đo nguồn vào khi không tải và khi lỗi xuất hiện.
4. Cô lập nguồn rồi kiểm tra cầu chì, contactor, đầu cos và dấu phát nhiệt.
5. Phân biệt nguồn điều khiển với nguồn mạch chính theo sơ đồ.

### 2.4 Chạm đất / dòng rò ở ngõ ra

**Nguyên nhân cần xem xét**
- Cáp U/V/W cọ xát, ẩm hoặc lão hóa.
- Motor suy giảm cách điện.
- Hộp cực/đầu nối bẩn hoặc ẩm.
- Chiều dài cáp và điện dung ký sinh.

**Trình tự kiểm tra**
1. Ghi điều kiện phát sinh.
2. LOTO, chờ DC bus xả và tách motor/cáp khỏi drive theo manual.
3. Đo cách điện motor/cáp theo quy trình phù hợp.
4. Kiểm tra PE, hộp cực, seal và dấu ẩm/oxy hóa.
5. Nếu lỗi vẫn xuất hiện sau khi tách tải theo quy trình OEM, chuyển kiểm tra drive.

### 2.5 Quá tải motor

Phân biệt quá tải motor với quá tải của chính biến tần. Kiểm tra tải cơ khí, phanh, duty cycle, dòng định mức, thông số motor và tình trạng làm mát. Không tăng ngưỡng bảo vệ để che tải quá mức.

### 2.6 Quá tải/quá nhiệt biến tần

Kiểm tra quạt, heatsink, lọc gió, khoảng hở lắp đặt, nhiệt độ tủ, luồng khí nóng hồi lưu và điều kiện derating. Ghi dòng/tần số/nhiệt độ khi lỗi xuất hiện. Không vận hành tiếp khi quạt hỏng hoặc trip nhiệt lặp lại.

### 2.7 Mất pha nguồn vào

Đây là nhánh **nguồn vào**. Đo điện áp pha-pha tại đầu vào theo nhãn drive; kiểm tra MCCB, cầu chì, contactor, terminal và cân bằng pha. Không nhầm với mất pha U/V/W ở đầu ra motor.

### 2.8 Mất pha đầu ra U/V/W

Kiểm tra toàn tuyến drive–contactor (nếu có)–cáp–motor. Tách motor/cáp khỏi drive trước khi đo. Không đóng/cắt contactor đầu ra khi drive đang phát PWM.

### 2.9 Điện trở hãm nóng

Ghi chu kỳ giảm tốc, tải quán tính và tần suất hãm. Kiểm tra trị số, công suất, đấu nối, thông gió và bộ hãm theo đúng bảng chọn OEM. Điện trở có thể rất nóng; không chạm khi chưa nguội và cô lập an toàn.

### 2.10 Cáp motor dài gây nhiễu/dòng rò

Ghi chiều dài, tiết diện và loại cáp; đối chiếu giới hạn cáp và yêu cầu output reactor/filter trong manual đúng model. Kiểm tra shield/PE và tách cáp tín hiệu khỏi cáp công suất. Không tự lắp reactor/filter không đúng định mức.

### 2.11 Mất phản hồi PID

Đo độc lập tín hiệu cảm biến; kiểm tra nguồn loop, cực tính, loại AI, scaling, shield và dây. Chỉ chỉnh PID sau khi tín hiệu phản hồi đã đúng và đã sao lưu tham số.

### 2.12 Lỗi lưu tham số/keypad/truyền thông

Ghi mã lỗi và lịch sử trước khi reset; sao lưu tham số nếu còn truy cập được. Kiểm tra nguồn, keypad, cáp, địa chỉ, baud rate, parity và protocol theo manual. Không nạp firmware hoặc file tham số khác model/revision.

### 2.13 Terminal nóng/lỏng hoặc contactor không đóng

Nếu có mùi khét, hồ quang hoặc terminal nóng bất thường, dừng máy theo quy trình và cô lập nguồn. Kiểm tra dấu cháy/oxy hóa, tiết diện dây, loại cos, chiều dài tuốt, moment siết theo manual, dòng tải, điện áp coil và interlock. Không siết terminal khi đang mang điện.

## 3. Quy tắc dùng mã lỗi OEM

- Mã hiển thị trên drive phải được ghi nguyên văn, kể cả dấu chấm, chữ hoa/thường và hậu tố.
- Chỉ hiển thị mã lỗi trong mục thiết bị khi manual đúng model/revision xác nhận.
- Không gom các mã như OC/OV/UV/OL/PHF/OPF/SCF thành một bảng chung cho mọi hãng.
- Ghi rõ mã nào là Fault, Warning, Trip hoặc trạng thái; không đánh đồng cảnh báo với lỗi dừng máy.
- Catalogue chỉ xác nhận model/tùy chọn; không được dùng thay manual troubleshooting.

## 4. An toàn

- Đo trong tủ điện đang mang điện chỉ do người đủ chuyên môn, có PPE và thiết bị đo đúng cấp an toàn thực hiện.
- Trước khi tháo dây/terminal/cáp: dừng máy, cô lập tất cả nguồn liên quan, LOTO và xác nhận hết điện.
- Chờ thời gian xả DC bus theo manual và đo xác nhận trước khi thao tác.
- Không megger xuyên qua biến tần; tách thiết bị điện tử theo hướng dẫn nhà sản xuất.
- Không đóng/cắt contactor đầu ra khi biến tần đang phát PWM.
- Không bypass E-stop, limit, interlock hoặc bảo vệ quá dòng/quá áp/quá nhiệt.

## 5. Trạng thái xác thực

Các pan trong tài liệu này là **gợi ý khoanh vùng theo triệu chứng**, không phải kết luận OEM và không phải ca sửa chữa đã xác nhận. Muốn nâng trạng thái cần có model cụ thể, mã lỗi nguyên văn, số đo trước/sau, nguyên nhân xác định và kết quả chạy thử.
