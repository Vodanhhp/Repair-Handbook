# Sổ tay chẩn đoán máy nén khí công nghiệp thông dụng

> **Phạm vi:** Tài liệu tham khảo hiện trường cho kỹ thuật viên bảo trì. Đây là hướng dẫn tổng hợp, không phải bản dịch đầy đủ của manual OEM và không thay thế tài liệu theo model/serial. Các tình huống trong web được đánh dấu **Chưa kiểm chứng** cho đến khi có hồ sơ sửa chữa thực tế.

## 1. Nhận diện đúng loại máy trước khi đo

| Công nghệ | Đặc điểm nhận dạng | Ứng dụng thường gặp | Điểm cần chú ý |
|---|---|---|---|
| Trục vít ngâm dầu (oil-injected rotary screw) | Hai rotor trục vít; có mạch dầu, lọc dầu, bình tách dầu, két giải nhiệt | Nhà xưởng chạy khí liên tục | Nhiệt độ dầu/đầu nén, separator, đường hồi dầu, van hút và load/unload |
| Trục vít không dầu (oil-free screw) | Cụm nén không phun dầu vào buồng nén; có thể nhiều cấp và làm mát trung gian | Thực phẩm, dược, điện tử, khí sạch | Không nhầm dầu bôi trơn hộp số/vòng bi với dầu trong khí nén; tuân thủ tiêu chuẩn độ sạch |
| Piston (reciprocating) | Xi-lanh, piston, thanh truyền, van hút/xả; thường có bình tích áp | Xưởng nhỏ, tải gián đoạn, yêu cầu áp cao | Nhiệt đầu nén, van lá, xéc-măng, gioăng, dây đai; không mặc định chạy liên tục |
| Scroll / xoắn ốc | Hai đĩa xoắn ốc tạo buồng nén; thường nhỏ, êm, có phiên bản không dầu | Phòng sạch, phòng thí nghiệm, điểm dùng nhỏ | Nhiệt, rò khí nội bộ, độ sạch và điều kiện làm mát |
| Ly tâm | Cánh công tác tốc độ cao, bộ khuếch tán; hệ thống điều khiển phức tạp | Nhà máy lớn, lưu lượng rất lớn | Surge, anti-surge, rung, tốc độ, nhiệt độ ổ trục và hệ thống dầu |

Không kết luận công nghệ chỉ từ hình dáng vỏ máy. Đọc nameplate, sơ đồ P&ID/điện và tài liệu của đúng model.

## 2. Các thương hiệu/dòng máy thường gặp

- **Atlas Copco GA / GA+ / GA VSD:** máy trục vít ngâm dầu; có phiên bản tốc độ cố định và biến tốc. Controller Elektronikon có nhiều thế hệ.
- **Ingersoll Rand R-Series / UP-Series:** máy trục vít công nghiệp; cần xác định chính xác series và controller.
- **Hitachi OSP / NEXT-Series:** nhiều thế hệ máy và bộ điều khiển; không dùng chung mã alarm nếu chưa đối chiếu.
- **Kobelco SG / VS-Series:** máy trục vít; xác định model, công suất, controller và kiểu làm mát.
- **Fusheng SA / SAV-Series:** máy trục vít phổ biến trong nhà xưởng; đối chiếu đúng model/serial và bộ điều khiển.
- **Máy piston công nghiệp:** có nhiều nhà sản xuất và cấu hình; phải xác định một cấp/hai cấp, bôi trơn/không dầu, áp suất định mức và duty cycle.

Các tên dòng trên là nhóm nhận diện để tra cứu, không khẳng định mọi model đều có cấu tạo, phụ tùng hoặc mã lỗi giống nhau.

## 3. Quy trình tiếp nhận pan

1. Ghi hãng, model đầy đủ, serial, năm sản xuất, công suất, điện áp và áp suất định mức trên nameplate.
2. Chụp màn hình controller; ghi nguyên văn alarm, mã phụ, lịch sử lỗi và firmware nếu hiển thị.
3. Ghi điều kiện xuất hiện: lúc cấp nguồn, khởi động, chuyển tải, chạy ổn định, giảm tải hay dừng.
4. Ghi áp suất, nhiệt độ, dòng motor, trạng thái load/unload và thời gian từ lúc khởi động đến khi lỗi.
5. Hỏi lịch sử gần nhất: thay dầu, lọc, separator, sửa motor, thay drive, vệ sinh cooler, thay đổi đường ống hoặc tải sử dụng.
6. So sánh với manual đúng model/serial và sơ đồ điện thực tế trước khi kết luận.

Không thay linh kiện chỉ dựa vào một triệu chứng đơn lẻ.

## 4. Trình tự khoanh vùng theo triệu chứng

### 4.1 Không khởi động / vừa chạy đã dừng

- Kiểm tra trạng thái E-stop, liên động cửa/tủ, nguồn điều khiển và permissive.
- Kiểm tra cầu chì, contactor, relay bảo vệ và nguồn ba pha theo sơ đồ.
- Đọc lịch sử alarm trước khi reset; phân biệt lỗi nguồn, lỗi điều khiển và điều kiện áp suất chưa cho phép restart.
- Nếu máy có VFD, đọc mã lỗi trực tiếp trên drive và tra đúng manual drive.

### 4.2 Chạy nhưng không tải / không lên áp

- Xác nhận controller có phát lệnh LOAD hay không.
- Kiểm tra lọc hút, van hút/inlet valve, van điện từ điều khiển và van xả tải.
- So sánh áp suất hiển thị với đồng hồ độc lập phù hợp.
- Kiểm tra rò rỉ đường ống, nhu cầu khí và dung tích bình.
- Chỉ nghi đầu nén suy giảm sau khi loại trừ lọc, van, cảm biến và rò rỉ hệ thống.

### 4.3 Nhiệt độ cao

- Kiểm tra két giải nhiệt, quạt, hướng gió và khả năng thoát khí nóng.
- Kiểm tra mức dầu, đúng chủng loại dầu, lịch sử thay dầu/lọc và rò rỉ.
- Xem xét nhiệt độ phòng máy, bụi bẩn và khí nóng hồi lưu.
- Kiểm tra van điều nhiệt/cảm biến theo sơ đồ và quy trình OEM.
- Không tự đặt ngưỡng nhiệt hoặc vô hiệu bảo vệ.

### 4.4 Áp suất dao động / đóng ngắt liên tục

- Ghi áp suất đóng tải/ngắt tải, tần suất khởi động và dung tích bình.
- So sánh cảm biến với đồng hồ chuẩn.
- Kiểm tra rò rỉ, nhu cầu khí biến thiên và dải điều khiển.
- Kiểm tra van tải/xả tải và tín hiệu điều khiển.
- Không nâng áp suất vượt định mức bình, đường ống và thiết bị sử dụng.

### 4.5 Dầu theo ra đường khí / hao dầu

- Phân biệt dầu xuất hiện ở đầu ra máy hay phát sinh từ thiết bị xử lý phía sau.
- Kiểm tra mức dầu theo đúng điều kiện quy định của nhà sản xuất.
- Kiểm tra phần tử tách dầu, gioăng và đường hồi dầu sau khi đã xả áp.
- Ghi lượng dầu tiêu hao theo giờ chạy; không châm dầu liên tục khi chưa tìm nguyên nhân.
- Mã separator và quy trình thay phải theo model/serial.

### 4.6 Motor hoặc biến tần trip

- Ghi chính xác mã lỗi trên controller và trên VFD (nếu có).
- Kiểm tra nguồn, mất pha, mất cân bằng, đầu nối, contactor và dòng tải.
- Kiểm tra tải cơ khí, đầu nén và tình trạng làm mát motor.
- Đọc manual của chính VFD; không lấy mã lỗi của một hãng drive áp cho hãng khác.
- Không megger xuyên qua biến tần; tách thiết bị điện tử theo hướng dẫn OEM.

## 5. Các hạng mục bảo dưỡng cần theo dõi

| Hạng mục | Dấu hiệu cần chú ý | Cách tiếp cận |
|---|---|---|
| Lọc gió | Tắc, móp, bụi bẩn, sụt lưu lượng | Theo dõi chỉ thị/chênh áp nếu máy có; thay đúng mã |
| Dầu máy | Thiếu, sai loại, đổi màu, nhiễm nước | Lấy mẫu/kiểm tra theo quy trình; dùng đúng dầu OEM |
| Lọc dầu | Chênh áp cao, bypass hoặc thiếu lưu lượng | Thay theo chu kỳ và điều kiện thực tế của hãng |
| Separator | Dầu cuốn theo khí, chênh áp tăng | Kiểm tra đúng part number và quy trình lắp |
| Cooler | Bám bụi, nhiệt độ cao | Vệ sinh đúng phương pháp, tránh làm hỏng lá tản nhiệt |
| Quạt | Không chạy, rung, sai chiều, tiếng ồn | Kiểm tra nguồn, motor, cánh và luồng gió |
| Van hút / van tải | Không load, lên áp chậm | Kiểm tra coil, khí điều khiển, cơ cấu và tín hiệu |
| Bình tích áp | Rò rỉ, ăn mòn, nước ngưng | Kiểm định và xả nước theo quy định; không tự hàn sửa bình chịu áp |

Chu kỳ thay thế, chênh áp giới hạn, nhiệt độ trip và loại dầu **không có một giá trị chung** cho mọi máy. Lấy thông số từ manual và điều kiện vận hành của đúng model.

## 6. An toàn bắt buộc

- Thực hiện khóa/treo thẻ (LOTO), cô lập nguồn điện và nguồn khí nén trước khi bảo trì.
- Xác nhận áp suất bằng 0 tại vị trí cần mở; không chỉ dựa vào đồng hồ trên màn hình.
- Chờ dầu, đầu nén, cooler và đường ống nguội trước khi thao tác.
- Không mở bình tách dầu, lọc, đường ống hoặc bình tích áp khi còn áp.
- Không bypass E-stop, van an toàn, bảo vệ nhiệt, bảo vệ áp suất hoặc relay motor.
- Không megger qua VFD, PLC, cảm biến, controller hoặc thiết bị điện tử; tách theo đúng manual.
- Công việc đo điện sống, kiểm tra mạch công suất và bình chịu áp chỉ do người đủ chuyên môn, phương tiện bảo vệ và quy trình được phép thực hiện.

## 7. Phân biệt mức độ xác minh trong Sổ tay

- **Từ manual hãng:** nội dung có căn cứ trong tài liệu đúng model/revision và có thể ghi trang/chương.
- **Giả thuyết chẩn đoán:** hướng khoanh vùng dựa trên nguyên lý chung; chưa chứng minh đúng với model cụ thể.
- **Đã kiểm chứng:** chỉ đánh dấu khi có hồ sơ sửa chữa thực tế, ghi rõ phép đo, nguyên nhân xác định và kết quả sau sửa.
- **Chưa kiểm chứng:** trạng thái mặc định cho các pan mới tạo. Không tự nâng trạng thái chỉ vì đã nhập ghi chú.

## 8. Tài liệu hãng tham khảo

- Atlas Copco – [Rotary screw compressors](https://www.atlascopco.com/vi-vn/compressors/products/air-compressor/rotary-screw-compressor), [Choosing compressor type](https://www.atlascopco.com/vi-vn/compressors/wiki/compressed-air-articles/choosing-compressor-type).
- Ingersoll Rand – [Air compressors](https://www.ingersollrand.com/en/air-compressors/), [Oil-flooded rotary screw compressors](https://www.ingersollrand.com/en-nam/air-compressors/oil-flooded-rotary/).
- Hitachi Global Air Power – [Official website](https://www.hitachiglobalairpower.com/).
- Kobelco – [Compressors](https://www.kobelco.co.jp/english/products/compressors/).
- Fusheng – [Official website](https://www.fusheng.com/).

**Lưu ý:** Trang sản phẩm không thay thế manual bảo trì. Khi có máy cụ thể, cần lấy đúng manual, wiring diagram, parts list và alarm list theo model/serial trước khi bổ sung mã lỗi hoặc thông số định lượng.


## 9. Bổ sung nhóm hãng và công nghệ thường gặp

### 9.1 Trục vít ngâm dầu

- **Kaeser CSD / ASD / ASK / BSD:** chú ý đúng thế hệ SIGMA CONTROL, cấu hình truyền động và hệ thống giải nhiệt. [Kaeser CSD Series](https://us.kaeser.com/products-and-solutions/rotary-screw-compressors/csd-series.aspx).
- **Sullair LS / ES:** có các cấu hình điều khiển công suất khác nhau; phải phân biệt cảnh báo controller và trip của drive. [Sullair LS Series](https://www.sullair.com/en/products/ls-series-industrial-compressors).
- **ELGi EG / EN:** dòng trục vít ngâm dầu; xác định model, công suất và bộ điều khiển. [ELGi tại Việt Nam](https://www.elgi.com/vn/elgi-rotary-screw-air-compressors/).

### 9.2 Trục vít không dầu

- ELGi có các dòng OF/AB được giới thiệu là giải pháp không dầu; phải xác minh đúng cấu hình và tiêu chuẩn chất lượng khí yêu cầu. Không áp dụng quy trình dầu/separator của máy ngâm dầu cho buồng nén không dầu. [ELGi rotary screw compressors](https://www.elgi.com/eu/rotary-screw-compressors/).

### 9.3 Piston công nghiệp

- **Quincy QR / QT:** dòng máy piston một cấp/hai cấp; cần tra đúng model và chế độ làm việc. [Quincy reciprocating piston compressors](https://www.quincycompressor.com/products/reciprocating-piston/).
- Với máy piston Puma, Fusheng hoặc các thương hiệu khác, chỉ dùng chung nguyên lý để khoanh vùng; cấu tạo van, dầu, áp suất và duty cycle phải theo manual riêng.

## 10. Pan bổ sung cho nhóm piston và máy không dầu

### Máy piston chạy nhưng không lên áp
Kiểm tra lọc hút, van hút/xả dạng lá, xéc-măng, xi lanh, rò rỉ và van một chiều bình. Xả hết áp trước khi tháo đầu nén hoặc van; không hàn sửa bình chịu áp.

### Đầu nén piston quá nóng
Kiểm tra cánh tản nhiệt, quạt bánh đà, dây đai, bôi trơn, van xả và chu kỳ làm việc. Không mặc định máy piston được phép chạy liên tục; kiểm tra duty cycle trong manual.

### Máy trục vít không dầu báo nhiệt độ/chất lượng khí
Phân biệt cảnh báo máy nén với sự cố bộ lọc, máy sấy và hệ thống xử lý khí sau máy. Chất lượng khí phải được đo/đánh giá theo tiêu chuẩn yêu cầu; không kết luận đạt chuẩn chỉ dựa vào nhãn “oil-free”.


## 10. Các series Đài Loan mới được tách riêng

Không dùng chung checklist máy trục vít cho piston hoặc scroll. Các series sau có hồ sơ riêng trên website và file hướng dẫn tiếng Việt trong `manuals/`:

- **SWAN TS-AD:** direct-drive fixed-speed; [trang hãng](https://www.swan-aircompressor.com/en/products/screw/direct-driven-screw).
- **SWAN TMV:** PM-VSD; lưu riêng lỗi VFD/motor PM và cấu hình TU; [trang hãng](https://www.swan-aircompressor.com/en/products/screw/variable-speed-screw).
- **SWAN SN/N-Type:** piston bôi trơn cưỡng bức, có lọc dầu và low-oil-pressure switch theo mô tả hãng; [trang hãng](https://www.swan-aircompressor.com/en/products/piston/pressure-lubricated-piston).
- **Fusheng GW:** scroll oil-free; không áp quy trình separator/dầu của trục vít ngâm dầu; [trang Fusheng Việt Nam](https://fusheng.com.vn/may-nen-khi-khong-dau-fusheng-dong-gw/).
- **Fusheng Piston:** có cấu hình một/hai/ba cấp; phải xác định đúng áp suất và cấp nén; [trang hãng](https://fusheng.com.vn/en/piston/).
- **DYNA B-Series:** listing nhà sản xuất trên Taiwantrade; chưa có service manual công khai được xác minh, phải lấy tài liệu đúng serial từ hãng/nhà phân phối.
- **PUMA PK:** catalogue nhà phân phối chỉ dùng nhận dạng model; không coi là service manual, xác minh nguồn gốc qua nameplate.

Tất cả pan mới ở trạng thái giả thuyết chẩn đoán (tick vàng). Không sử dụng ngưỡng áp/nhiệt, mã alarm, torque hoặc part number nếu chưa có manual đúng model/revision. Với máy nén và bình chịu áp: LOTO, xả áp, chờ nguội; tuyệt đối không bịt van an toàn hoặc hàn vá bình.
