# Inovance SV660N – Troubleshooting Guide
## Bản dịch tiếng Việt – Phần 1 (trang PDF 1–15)

> **Nguồn:** *SV660N Series Servo Drive Troubleshooting Guide*  
> **Hãng:** Inovance  
> **Data Code:** 19011908  
> **Revision:** B00 – 04/2023  
> **Phạm vi phần này:** trang PDF 1–15/93 (Lời nói đầu, an toàn, cấp độ lỗi/hiển thị và reset lỗi).
>
> Đây là bản dịch kỹ thuật theo từng phần, không phải bản dịch đã hoàn tất toàn bộ tài liệu. Mã lỗi, mã phụ, tên tham số, ký hiệu chân và tên chức năng được giữ nguyên như bản gốc. Những chỗ hình minh họa hoặc ký hiệu không trích xuất được từ văn bản sẽ không tự suy đoán.

---

# 1. Lời nói đầu
*Trang PDF 1–3*

## 1.1 Giới thiệu tài liệu

Cảm ơn bạn đã mua bộ điều khiển servo dòng SV660N do Inovance phát triển.

Bộ điều khiển servo AC hiệu suất cao SV660N có dải công suất từ **50 W đến 7,5 kW**. Thiết bị hỗ trợ giao thức truyền thông **EtherCAT** và có các giao diện truyền thông Ethernet để làm việc với bộ điều khiển chủ, phục vụ vận hành nhiều bộ servo theo cấu trúc mạng.

SV660N hỗ trợ thiết lập độ cứng, tự động nhận dạng/tinh chỉnh quán tính và chức năng ức chế rung, nhằm đơn giản hóa quá trình vận hành. Khi kết hợp với động cơ servo phản hồi nhanh dòng **MS1**, loại quán tính thấp hoặc trung bình, sử dụng encoder tuyệt đối 23-bit một vòng hoặc nhiều vòng, hệ thống có thể vận hành êm và ổn định.

Dòng SV660N hướng tới điều khiển nhanh và chính xác trong các thiết bị tự động hóa như: thiết bị sản xuất bán dẫn, máy gắn chip, máy đột PCB, máy vận chuyển, máy chế biến thực phẩm, máy công cụ và các máy móc truyền động.

Tài liệu này giới thiệu các cấp độ lỗi, quy trình xử lý sự cố, mã cảnh báo và mã lỗi của bộ điều khiển servo.

## 1.2 Các tài liệu liên quan

| Tên tài liệu | Data Code | Nội dung |
|---|---:|---|
| SV660N Series Servo Drive Hardware Guide | 19011432 | Hướng dẫn lắp đặt và đấu dây; gồm chuẩn bị trước khi lắp đặt, kiểm tra khi mở kiện hàng, vận chuyển, lắp đặt cơ khí và lắp đặt điện. |
| SV660N Series Servo Drive Selection Guide | 19011431 | Dữ liệu kỹ thuật, kích thước bộ servo; thông số và model của phụ kiện tùy chọn như phụ kiện lắp đặt, cáp và thiết bị điện ngoại vi. |
| SV660N Series Servo Drive Commissioning Guide | 19011433 | Hướng dẫn chạy thử/commissioning, mô tả tham số, bảng vận hành, phần mềm commissioning, quy trình chạy thử và danh sách tham số. |
| SV660N Series Servo Drive Function Guide | 19011434 | Các chức năng và tham số, gồm tổng quan chức năng, chức năng servo cơ bản, hiệu chỉnh và danh sách tham số. |
| SV660N Series Servo Drive Communication Guide | 19011435 | Chức năng và tham số truyền thông, gồm cấu hình EtherCAT, mô tả tham số và các ví dụ ứng dụng truyền thông. |
| SV660N Series Servo Drive Troubleshooting Guide | 19011908 | Cấp độ lỗi, quy trình xử lý sự cố, mã cảnh báo và mã lỗi. |
| SV660N Series Servo Drive Safety Guide | 19011883 | Chức năng an toàn, chứng nhận và tiêu chuẩn liên quan, đấu dây, quy trình commissioning, xử lý sự cố và các chức năng an toàn. |
| SV660N Series Servo Drive Manual Package | PS00005512 | Thông tin về lựa chọn, lắp đặt, commissioning, chức năng, xử lý sự cố và tham số của thiết bị. |

## 1.3 Lịch sử sửa đổi

| Ngày | Revision | Nội dung thay đổi |
|---|---|---|
| 2023-04 | B00 | Bổ sung cảnh báo E902.3; sửa mô tả H0b.34 (dạng hexadecimal). |
| 02/2023 | A02 | Bổ sung lỗi E664.0; bổ sung thông tin bảo hành trong phần lời nói đầu. |
| 01/2023 | A01 | Bổ sung mã lỗi và mã phụ vào các bảng “List of Warning Codes” và “List of Fault Codes”; sửa mô tả chức năng ghi nhật ký lỗi. |
| 08/2022 | A00 | Phát hành lần đầu. |

## 1.4 Cách lấy tài liệu

Tài liệu này không nằm trong bộ tài liệu giao kèm sản phẩm. Khi cần, có thể tải PDF theo một trong hai cách:

1. Đăng nhập website Inovance (www.inovance.com), chọn **Support > Download**, tìm theo từ khóa rồi tải PDF.
2. Quét mã QR trên thiết bị để truy cập thêm tài liệu.

## 1.5 Thỏa thuận bảo hành

Inovance cung cấp dịch vụ bảo hành trong thời hạn bảo hành được quy định trong đơn hàng đối với các lỗi hoặc hư hỏng không phát sinh do vận hành sai quy định. Công việc sửa chữa sau khi hết thời hạn bảo hành sẽ bị tính phí.

Bảo hành không bao gồm hư hỏng do:

- Không vận hành sản phẩm theo đúng hướng dẫn sử dụng.
- Các sự kiện nằm ngoài khả năng kiểm soát hợp lý của Inovance, ví dụ hỏa hoạn, ngập lụt và điện áp bất thường.
- Sử dụng sai chức năng.
- Ứng dụng ngoài phạm vi quy định.
- Các trường hợp bất khả kháng khác, bao gồm nhưng không giới hạn ở sét đánh, động đất và thời tiết cực đoan.

Phí bảo trì được tính theo bảng giá mới nhất của Inovance. Nếu hai bên có thỏa thuận khác thì áp dụng các điều khoản đã thống nhất.

---

# 2. Các lưu ý an toàn
*Trang PDF 5–11*

## 2.1 Tuyên bố an toàn

- Trước khi lắp đặt, sử dụng hoặc bảo trì thiết bị, phải đọc kỹ toàn bộ thông tin và biện pháp an toàn, đồng thời tuân thủ trong suốt quá trình thao tác. Để bảo đảm an toàn cho con người và thiết bị, phải tuân theo các ký hiệu trên thiết bị và mọi hướng dẫn an toàn trong tài liệu. Không tuân thủ có thể gây thương tích nghiêm trọng, tử vong hoặc hư hỏng thiết bị.
- Các mục “CAUTION”, “WARNING” và “DANGER” trong tài liệu không bao gồm tất cả biện pháp an toàn cần thực hiện; chúng chỉ bổ sung cho các biện pháp an toàn khác.
- Sử dụng thiết bị đúng các yêu cầu về môi trường đã quy định. Hư hỏng do sử dụng không đúng cách không thuộc phạm vi bảo hành.
- Inovance không chịu trách nhiệm đối với thương tích cá nhân hoặc thiệt hại tài sản do sử dụng thiết bị không đúng cách.

## 2.2 Cấp độ và định nghĩa cảnh báo

Bản trích xuất văn bản không thể hiện đầy đủ hình biểu tượng đi kèm trên trang gốc. Các định nghĩa được giữ theo đúng nội dung đọc được:

1. Không tuân thủ cảnh báo có thể dẫn đến thương tích nghiêm trọng hoặc tử vong.
2. Không tuân thủ cảnh báo có thể dẫn đến tử vong hoặc thương tích nghiêm trọng.
3. Không tuân thủ cảnh báo có thể dẫn đến thương tích nhẹ/trung bình hoặc hư hỏng thiết bị.

## 2.3 Hướng dẫn an toàn chung

- Một số hình minh họa trong tài liệu có thể được trình bày khi chưa lắp nắp hoặc tấm chắn bảo vệ. Phải lắp đầy đủ nắp và tấm chắn theo quy định trước khi vận hành, sau đó mới thao tác theo hướng dẫn.
- Hình minh họa trong tài liệu chỉ có tính tham khảo. Sản phẩm thực tế có thể khác.

## 2.4 Mở kiện hàng

**Không lắp đặt thiết bị nếu phát hiện:**

- Thiết bị hoặc phụ kiện bị hư hỏng, gỉ sét hoặc có dấu hiệu đã qua sử dụng.
- Có nước xâm nhập, thiếu linh kiện hoặc hư hỏng khi mở kiện.
- Danh sách đóng gói không khớp với thiết bị thực tế nhận được.

**Khi kiểm tra kiện hàng:**

- Kiểm tra bao bì còn nguyên vẹn hay không; có dấu hiệu hư hỏng, nước xâm nhập, ẩm ướt hoặc biến dạng hay không.
- Mở kiện theo đúng trình tự. Không đập hoặc tác động mạnh vào kiện hàng.
- Kiểm tra bề mặt thiết bị và phụ kiện xem có hư hỏng hoặc gỉ sét không.
- Đối chiếu số lượng và chủng loại trong kiện với danh sách đóng gói.

## 2.5 Bảo quản và vận chuyển

- Chỉ nhân viên chuyên môn đủ năng lực mới được vận chuyển sản phẩm kích thước lớn hoặc nặng bằng thiết bị nâng hạ chuyên dụng. Không tuân thủ có thể gây thương tích hoặc hư hỏng sản phẩm.
- Trước khi nâng sản phẩm theo phương thẳng đứng, phải xác nhận các bộ phận kết cấu như nắp trước và khối đầu nối đã được cố định chắc bằng vít. Nếu không, linh kiện có thể rơi, gây thương tích hoặc hư hỏng thiết bị.
- Không đứng hoặc ở bên dưới sản phẩm khi sản phẩm đang được thiết bị nâng hạ nhấc lên.
- Khi nâng bằng cáp thép, phải nâng ổn định với tốc độ đều để tránh rung hoặc va đập. Không xoay sản phẩm và không treo sản phẩm trong thời gian dài.
- Trong quá trình vận chuyển, thao tác cẩn thận và chú ý bước chân để tránh gây thương tích hoặc làm hỏng thiết bị.
- Khi bê thiết bị bằng tay, phải giữ chắc vỏ thiết bị để tránh các bộ phận rơi ra.
- Bảo quản và vận chuyển đúng yêu cầu quy định. Không để thiết bị trong môi trường có nước bắn, mưa, ánh nắng trực tiếp, điện trường mạnh, từ trường mạnh hoặc rung động mạnh.
- Tránh lưu kho thiết bị quá 3 tháng. Nếu lưu kho dài hạn, phải có biện pháp bảo vệ nghiêm ngặt hơn và thực hiện kiểm tra cần thiết.
- Đóng gói thiết bị đúng quy cách trước khi vận chuyển. Khi vận chuyển đường dài, sử dụng thùng kín.
- Không vận chuyển chung với thiết bị hoặc vật liệu có thể gây hư hại hoặc ảnh hưởng xấu đến sản phẩm.

## 2.6 Lắp đặt

- Việc lắp đặt phải do người đã được đào tạo về điện và có đủ kiến thức chuyên môn thực hiện.
- Đọc kỹ hướng dẫn an toàn và tài liệu sử dụng trước khi lắp đặt.
- Không lắp thiết bị tại nơi có điện trường hoặc từ trường mạnh.
- Trước khi lắp đặt, phải bảo đảm vị trí lắp có đủ độ bền cơ khí để chịu được trọng lượng thiết bị. Nếu không, có thể phát sinh nguy hiểm cơ khí.
- Để tránh điện giật, không mặc quần áo rộng hoặc đeo phụ kiện dễ vướng.
- Khi lắp thiết bị trong tủ điện hoặc máy hoàn chỉnh, phải dùng thiết bị làm mát (ví dụ quạt hoặc điều hòa) để duy trì môi trường ở nhiệt độ yêu cầu. Không bảo đảm làm mát có thể khiến thiết bị quá nhiệt hoặc gây cháy.
- Không tự ý cải tạo thiết bị.
- Không tự ý can thiệp vào bu lông cố định các bộ phận hoặc các bu lông được đánh dấu màu đỏ.
- Khi lắp trong tủ điện hoặc thiết bị đầu cuối, phải có biện pháp bảo vệ như vỏ chống cháy, vỏ điện hoặc vỏ cơ khí. Cấp bảo vệ IP phải đáp ứng tiêu chuẩn IEC và quy định pháp luật tại địa phương.
- Với thiết bị có nhiễu điện từ mạnh, chẳng hạn máy biến áp, phải lắp biện pháp che chắn để tránh gây lỗi cho bộ servo.
- Lắp thiết bị trên vật liệu chống cháy như kim loại và giữ thiết bị cách xa vật dễ cháy.
- Khi khoan lỗ trong quá trình lắp đặt, dùng vải hoặc giấy che phía trên thiết bị để tránh mạt kim loại, dầu và nước lọt vào bên trong. Sau khi lắp xong, phải lấy vật che ra để bảo đảm thông gió và làm mát.
- Nếu cơ cấu vốn chạy tốc độ không đổi bắt đầu vận hành ở tốc độ thay đổi và phát sinh cộng hưởng, có thể lắp cao su chống rung dưới chân động cơ hoặc sử dụng chức năng ức chế rung.

## 2.7 Đấu dây

- Việc lắp đặt, đấu dây, bảo trì, kiểm tra hoặc thay thế linh kiện chỉ được thực hiện bởi người có chuyên môn.
- Trước khi đấu dây, phải ngắt toàn bộ nguồn cấp cho thiết bị. Chờ đủ thời gian ghi trên nhãn cảnh báo của sản phẩm vì sau khi tắt nguồn vẫn còn điện áp dư. Đo điện áp DC của mạch chính và xác nhận điện áp đã thấp hơn mức an toàn. Không tuân thủ có thể gây điện giật.
- Không đấu dây, tháo nắp thiết bị hoặc chạm vào bo mạch PCB khi thiết bị đang có điện.
- Kiểm tra nối đất của thiết bị đã đúng chưa. Nối đất không đúng có thể gây điện giật.
- Không đấu nguồn đầu vào vào đầu ra của thiết bị; có thể làm hỏng thiết bị hoặc gây cháy.
- Khi nối bộ điều khiển với động cơ, phải bảo đảm thứ tự pha giữa bộ điều khiển và động cơ phù hợp để tránh động cơ quay ngược.
- Cáp đấu dây phải đáp ứng yêu cầu về tiết diện và chống nhiễu. Lớp shield của cáp phải được nối đất chắc chắn tại một đầu.
- Siết vít đầu nối theo mô-men quy định trong tài liệu. Siết quá lỏng hoặc quá chặt có thể gây quá nhiệt, hỏng điểm nối và dẫn đến cháy.
- Kiểm tra tất cả cáp đã đấu đúng; vỏ cách điện không bị hỏng và không còn vít hoặc vòng đệm rơi bên trong thiết bị. Nếu không, có thể gây điện giật hoặc hư hỏng thiết bị.
- Khi đấu dây, phải thực hiện đúng quy trình chống phóng tĩnh điện (ESD) và đeo vòng đeo tay chống tĩnh điện. Không tuân thủ có thể làm hỏng thiết bị hoặc mạch bên trong.
- Khi đấu mạch điều khiển, sử dụng cáp xoắn đôi có shield và nối shield vào terminal PE. Nếu không, thiết bị có thể hoạt động không bình thường.

## 2.8 Cấp nguồn

- Trước khi cấp nguồn, kiểm tra thiết bị đã được lắp đặt đúng, dây dẫn được cố định chắc chắn và động cơ có thể khởi động lại.
- Kiểm tra nguồn cấp đáp ứng yêu cầu của thiết bị để tránh hư hỏng hoặc cháy.
- Sau khi cấp nguồn, không mở cửa tủ hoặc nắp bảo vệ của thiết bị; không chạm vào terminal đấu dây và không tháo bất kỳ bộ phận nào.
- Sau khi đấu dây và cài đặt tham số, phải chạy thử để xác nhận thiết bị hoạt động an toàn.
- Trước khi cấp nguồn, xác nhận điện áp định mức của thiết bị phù hợp với điện áp nguồn. Cấp sai điện áp có thể gây cháy.
- Trước khi cấp nguồn, kiểm tra không có người ở gần thiết bị, động cơ hoặc các bộ phận cơ khí khác.

## 2.9 Vận hành

- Chỉ người có chuyên môn mới được vận hành thiết bị.
- Không chạm vào terminal đấu dây hoặc tháo bất kỳ bộ phận nào khi thiết bị đang hoạt động.
- Không chạm tay vào vỏ thiết bị, quạt hoặc điện trở để kiểm tra nhiệt độ vì có thể bị bỏng.
- Không để kim loại hoặc vật thể khác rơi vào thiết bị khi đang vận hành vì có thể gây cháy hoặc hư hỏng sản phẩm.

## 2.10 Bảo trì

- Việc lắp đặt, đấu dây, bảo trì, kiểm tra hoặc thay thế linh kiện chỉ được thực hiện bởi người có chuyên môn.
- Không bảo trì thiết bị khi đang có điện.
- Trước khi bảo trì, ngắt toàn bộ nguồn cấp và chờ đủ thời gian ghi trên nhãn cảnh báo của thiết bị.
- Khi động cơ nam châm vĩnh cửu (PM) quay, các terminal của động cơ vẫn có thể sinh ra điện áp cảm ứng ngay cả khi động cơ đã ngắt nguồn. Không tuân thủ có thể gây điện giật.
- Thực hiện kiểm tra, bảo trì định kỳ theo yêu cầu và lưu hồ sơ bảo trì.

## 2.11 Sửa chữa

- Việc lắp đặt, đấu dây, bảo trì, kiểm tra hoặc thay thế linh kiện chỉ được thực hiện bởi người có chuyên môn.
- Không sửa chữa thiết bị khi đang có điện.
- Trước khi kiểm tra và sửa chữa, ngắt toàn bộ nguồn cấp và chờ đủ thời gian ghi trên nhãn cảnh báo của thiết bị.
- Gửi yêu cầu sửa chữa theo thỏa thuận bảo hành.
- Khi cầu chì bị đứt, aptomat tác động hoặc thiết bị chống dòng rò (ELCB) tác động, phải chờ đủ thời gian ghi trên nhãn cảnh báo trước khi cấp điện hoặc vận hành lại.
- Khi thiết bị có lỗi hoặc hư hỏng, phải yêu cầu người có chuyên môn xử lý theo hướng dẫn sửa chữa và lưu hồ sơ sửa chữa.
- Thay thế các bộ phận hao mòn nhanh theo hướng dẫn thay thế.
- Không vận hành thiết bị đã hư hỏng.
- Sau khi thay thế thiết bị, phải kiểm tra lại đấu dây và cài đặt tham số.

## 2.12 Thải bỏ

- Thải bỏ thiết bị hết thời hạn sử dụng theo quy định và tiêu chuẩn tại địa phương.
- Tái chế thiết bị theo tiêu chuẩn xử lý chất thải công nghiệp để tránh gây ô nhiễm môi trường.

## 2.13 Lưu ý khác – phanh động năng (Dynamic Brake)

- Chức năng phanh động năng chỉ được dùng để dừng khẩn cấp khi xảy ra sự cố hoặc mất điện đột ngột. Không được cố ý tạo lỗi hoặc làm mất điện thường xuyên để kích hoạt phanh.
- Khi chạy ở tốc độ cao, phải bảo đảm khoảng thời gian giữa các lần vận hành chức năng phanh động năng lớn hơn **5 phút**; nếu không, mạch phanh động năng bên trong có thể bị hư hỏng.
- Chức năng này thường được dùng trong các cơ cấu quay. Khi phanh động năng hoạt động, sau khi nguồn động cơ bị ngắt, tải trên trục vẫn có thể tiếp tục kéo động cơ quay, khiến động cơ ở trạng thái tái sinh. Dòng điện ngắn mạch đi qua mạch phanh; nếu động cơ tiếp tục bị tải kéo quay, bộ điều khiển hoặc thậm chí động cơ có thể bị cháy.

## 2.14 Nhãn an toàn trên thiết bị

Để vận hành và bảo trì an toàn, phải tuân thủ các nhãn cảnh báo trên thiết bị; không làm hỏng hoặc tháo bỏ nhãn an toàn.

Nội dung các nhãn được trích xuất:

- Luôn phải nối terminal tiếp địa bảo vệ **PE**. Đọc tài liệu và tuân thủ hướng dẫn an toàn trước khi sử dụng.
- Không chạm vào các terminal trong vòng **15 phút** sau khi ngắt nguồn để tránh điện giật.
- Không chạm vào bộ tản nhiệt khi thiết bị đang có điện để tránh bị bỏng.

---

# 3. Cấp độ lỗi và hiển thị
*Trang PDF 12–13*

## 3.1 Phân cấp lỗi và cảnh báo

Lỗi và cảnh báo của bộ điều khiển servo được chia thành ba cấp theo mức độ nghiêm trọng:

- **No. 1 – Fault không thể reset (non-resettable fault).**
- **No. 1 – Fault có thể reset (resettable fault).**
- **No. 2 – Fault có thể reset.**
- **No. 3 – Warning có thể reset.**

Thứ tự mức độ nghiêm trọng: **No. 1 > No. 2 > No. 3**.

**Lưu ý:** “Có thể reset” nghĩa là màn hình keypad sẽ ngừng hiển thị lỗi/cảnh báo sau khi nhận được tín hiệu Reset.

## 3.2 Nhật ký lỗi và cảnh báo

Bộ điều khiển servo có thể ghi lại **10 lỗi/cảnh báo gần nhất** cùng các giá trị của tham số trạng thái tại thời điểm lỗi/cảnh báo xảy ra.

Nếu một lỗi hoặc cảnh báo lặp lại nằm trong 5 bản ghi gần nhất, sau khi lỗi được xóa, lỗi lặp lại vẫn có thể tiếp tục được ghi thêm một lần nữa trong nhật ký.

Sau khi reset, lỗi/cảnh báo vẫn được lưu trong nhật ký. Để xóa lỗi/cảnh báo khỏi nhật ký, đặt **H02.31 = 1**.

**Ghi chú:** Với model có hậu tố **-NS**, bộ điều khiển có thể ghi lại 20 lỗi.

## 3.3 Đọc mã lỗi/cảnh báo qua H0b.34

Đọc giá trị tham số **H0b.34** để lấy mã lỗi/cảnh báo. Giá trị này được biểu diễn ở dạng hexadecimal (hệ 16).

Ví dụ trong tài liệu: **H0b.34 = 0101 (hexadecimal)**. Bảng gốc tách giá trị này thành:

| Thành phần | Giá trị | Ý nghĩa |
|---|---:|---|
| Fault subcode | 0 | Mã phụ của lỗi |
| Fault Code | 101 | Mã lỗi |

Khi tra mã, phải giữ nguyên cả mã lỗi và mã phụ; không chỉ dựa vào một phần của giá trị H0b.34.

---

# 4. Reset lỗi
*Trang PDF 14–15*

## 4.1 Nguyên tắc reset

Lỗi và cảnh báo được chia theo ba cấp độ: No. 1, No. 2 và No. 3; trong đó No. 1 nghiêm trọng nhất.

“Có thể reset” nghĩa là keypad ngừng hiển thị lỗi/cảnh báo khi nhận được tín hiệu Reset.

## 4.2 Trình tự thao tác reset

Có thể reset hiển thị lỗi/cảnh báo bằng một trong hai cách:

- Đặt **H0d.01 (Fault reset) = 1**.
- Kích hoạt terminal DI đã được gán chức năng **DI function 2 – FunIN.2: ALM-RST** (reset lỗi và cảnh báo).

Yêu cầu theo từng cấp:

1. **Đối với lỗi No. 1 và No. 2:** tắt tín hiệu **S-ON** trước, sau đó đặt H0d.01 = 1 hoặc kích hoạt DI được gán FunIN.2.
2. **Đối với cảnh báo No. 3:** đặt H0d.01 = 1 hoặc kích hoạt DI được gán FunIN.2.

## 4.3 Lưu ý sau khi thay đổi tham số

- Một số lỗi/cảnh báo chỉ có thể reset sau khi nguyên nhân được khắc phục bằng cách thay đổi cài đặt. Tuy nhiên, thao tác reset không có nghĩa là các thay đổi cài đặt đã được kích hoạt.
- Nếu thay đổi chỉ có hiệu lực sau lần cấp nguồn tiếp theo (cấp lại nguồn R, S, T/L1C, L2C), phải thực hiện chu trình tắt/cấp nguồn lại.
- Nếu thay đổi có hiệu lực sau khi dừng, phải tắt tín hiệu S-ON. Bộ điều khiển chỉ có thể hoạt động bình thường sau khi thay đổi được kích hoạt.

## 4.4 Điều kiện tín hiệu DI FunIN.2 (ALM-RST)

Theo bảng hướng dẫn trong tài liệu:

| Mục | Nội dung |
|---|---|
| Start Process | FunIN.2 |
| Fault Symptom | ALM-RST |
| Cause | Tín hiệu reset lỗi/cảnh báo |
| Check method | Tùy loại cảnh báo, bộ servo có thể vẫn tiếp tục chạy sau khi reset cảnh báo. Nếu FunIN.2 được gán cho DI tốc độ thấp, thời gian duy trì thay đổi mức tác động của DI phải **lớn hơn 3 ms**. Nếu ngắn hơn, lệnh reset có thể không có hiệu lực. Không gán FunIN.2 cho DI tốc độ cao vì khi đó reset lỗi/cảnh báo có thể không hoạt động. |

Trạng thái tín hiệu:

- **Inactive:** không reset lỗi/cảnh báo.
- **Active:** thực hiện reset lỗi/cảnh báo.

---

## Đối chiếu nguồn và tiến độ

- Nguồn: `manuals/original/INOVANCE_SV660N_Troubleshooting_Guide_EN.pdf`
- Data Code: **19011908**
- Revision: **B00 (2023-04)**
- Phần đã dịch: **trang PDF 1–15/93**
- Phần tiếp theo: **trang PDF 16–30 – Description of Warning Codes**.

> Bản dịch được biên soạn để tra cứu kỹ thuật. Khi sửa chữa thực tế, phải đối chiếu đúng model, firmware, mã lỗi và hướng dẫn an toàn của thiết bị đang làm việc; không bỏ qua liên động hoặc thử reset khi nguyên nhân lỗi chưa được xử lý.


# 5. Mô tả mã cảnh báo
*Trang PDF 16–30*

Các bảng dưới đây được dịch theo cấu trúc của tài liệu gốc: **Nguyên nhân có thể – Cách xác nhận – Giải pháp**. Tên tham số, mã chức năng DI/DO, object dictionary và mã lỗi được giữ nguyên.

## 5.1 E108.0 – Lỗi ghi tham số (Parameter write error)
*Trang PDF 16*

**Mô tả:** Không thể ghi giá trị tham số vào EEPROM.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| Có lỗi trong quá trình ghi tham số. | Sửa một tham số bất kỳ, tắt rồi bật lại nguồn bộ servo; kiểm tra thay đổi có được lưu hay không. | Nếu thay đổi không được lưu và lỗi vẫn tiếp diễn sau nhiều lần tắt/bật nguồn, thay bộ điều khiển servo. |

## 5.2 E108.1 – Lỗi đọc tham số (Parameter read error)
*Trang PDF 16*

**Mô tả:** Không thể đọc giá trị tham số trong EEPROM. Thao tác đọc tham số bất thường và hệ thống báo lỗi đọc EEPROM.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| Thao tác đọc tham số bị lỗi. | Sửa một tham số bất kỳ, tắt rồi bật lại nguồn bộ servo; kiểm tra thay đổi có được lưu hay không. | Nếu thay đổi không được lưu và lỗi vẫn tiếp diễn sau nhiều lần tắt/bật nguồn, thay bộ điều khiển servo. |

## 5.3 E108.2 – Kiểm tra dữ liệu ghi vào EEPROM không hợp lệ
*Trang PDF 16*

**Mô tả:** Kiểm tra dữ liệu đã ghi vào EEPROM không đạt.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| Có lỗi trong quá trình ghi tham số. | Sửa một tham số bất kỳ, tắt rồi bật lại nguồn bộ servo; kiểm tra thay đổi có được lưu hay không. | Nếu thay đổi không được lưu và lỗi vẫn tiếp diễn sau nhiều lần tắt/bật nguồn, thay bộ điều khiển servo. |

## 5.4 E108.3 – Kiểm tra dữ liệu đọc từ EEPROM không hợp lệ
*Trang PDF 16*

**Mô tả:** Kiểm tra dữ liệu đọc từ EEPROM không đạt.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| Có lỗi trong quá trình đọc tham số. | Sửa một tham số bất kỳ, tắt rồi bật lại nguồn bộ servo; kiểm tra thay đổi có được lưu hay không. | Nếu thay đổi không được lưu và lỗi vẫn tiếp diễn sau nhiều lần tắt/bật nguồn, thay bộ điều khiển servo. |

## 5.5 E108.4 – Một mục dữ liệu bị đọc/ghi lưu trữ lặp lại nhiều lần
*Trang PDF 17*

**Mô tả:** Việc ghi lặp đi lặp lại cùng một tham số hoặc object dictionary vào EEPROM có thể làm hỏng EEPROM. Có thể đặt **bit 6 của H0A.71 = 1** để vô hiệu hóa cảnh báo này.

**Nguyên nhân:** Cùng một tham số được lưu quá nhiều lần.

**Cách xác nhận:**

1. Kiểm tra **H0b.90** và **H0b.91**:
   - H0b.90 hiển thị tham số hoặc object dictionary liên quan ở dạng hexadecimal.
   - Nếu H0b.91 = 15, H0b.90 hiển thị các biến nội bộ của phần mềm.
2. Dùng kênh oscilloscope **“34: Func test 1”** ở dạng hexadecimal để xem địa chỉ mà EEPROM đang lưu dữ liệu.
3. Dùng kênh oscilloscope **“35: Func Test 2”** để kiểm tra số lần lưu.

**Giải pháp:**

- Chỉ sửa chương trình bộ điều khiển chủ sau khi đã xác định chắc chắn các tham số cần lưu, tránh lưu tham số/object dictionary quá thường xuyên.
- Có thể thay đổi **H0E.01** để ngăn các tham số truyền thông liên quan bị lưu vào EEPROM.

| Giá trị H0E.01 | Chức năng |
|---:|---|
| 0 | Không lưu tham số ghi hoặc object dictionary ghi |
| 1 | Lưu tham số ghi |
| 2 | Lưu object dictionary ghi |
| 3 | Lưu cả tham số ghi và object dictionary ghi |

> Việc đặt bit 6 của H0A.71 chỉ được tài liệu nêu là cách vô hiệu hóa cảnh báo. Không dùng thao tác này để che giấu tình trạng ghi EEPROM bất thường khi chưa xác định nguyên nhân.

## 5.6 E120.3 – Công suất định mức động cơ và bộ điều khiển không khớp
*Trang PDF 17*

**Mô tả:** Công suất định mức của động cơ và bộ điều khiển servo không tương ứng.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| Công suất định mức động cơ và bộ điều khiển không khớp. | Tài liệu không nêu phương pháp kiểm tra riêng trong bảng này. | Thay động cơ hoặc bộ điều khiển cho đúng cặp. Nếu động cơ và bộ điều khiển vẫn có thể làm việc dù công suất không khớp, tài liệu cho phép đặt **bit 4 của H0A.71 = 1** để chặn cảnh báo. |

## 5.7 E121.0 – Lệnh S-ON trùng lặp (Duplicate S-ON instruction)
*Trang PDF 17*

**Mô tả:** Khi sử dụng một số chức năng phụ trợ, bộ điều khiển nhận thêm một tín hiệu S-ON không cần thiết.

- **Nguyên nhân:** Tín hiệu S-ON bên ngoài đang ON trong khi bộ servo đã được cho phép hoạt động từ bên trong.
- **Cách xác nhận:** Kiểm tra có sử dụng các chức năng phụ trợ **H0D.02, H0D.03 và H0D.12** hay không; đồng thời kiểm tra DI function 1 (**FunIN.1: S-ON signal**) có đang tác động không.
- **Giải pháp:** Hủy kích hoạt DI được gán **FunIN.1**, áp dụng cho cả DI phần cứng và DI ảo.

## 5.8 E122.0 – Lỗi cài đặt encoder tuyệt đối nhiều vòng
*Trang PDF 18*

**Mô tả:** Động cơ không phù hợp với chế độ vị trí tuyệt đối hoặc mã động cơ được cài đặt không đúng.

**Cách xác nhận:**

1. Kiểm tra nhãn động cơ để xác định động cơ có sử dụng encoder tuyệt đối nhiều vòng hay không.
2. Kiểm tra **H00.00 (motor code)** đã được cài đúng chưa.

**Giải pháp:** Cài lại H00.00 theo đúng nhãn động cơ hoặc sử dụng động cơ phù hợp.

## 5.9 E600.0 – Cảnh báo tự động nhận dạng quán tính thất bại
*Trang PDF 18–19*

**Mô tả và hướng xử lý trong tài liệu:**

- Không thể triệt rung: có thể cài thủ công các tham số notch **H09.12…H09.23** để giảm rung.
- Giá trị tự nhận dạng dao động quá lớn: tăng tốc độ vận hành tối đa, giảm thời gian tăng/giảm tốc và rút ngắn hành trình vít me trong quá trình ETune.
- Khớp nối cơ khí của tải bị lỏng hoặc lệch tâm: khắc phục lỗi cơ khí.
- Có cảnh báo trong khi tự nhận dạng khiến quá trình bị gián đoạn: xử lý nguyên nhân gây cảnh báo rồi thực hiện lại thao tác nhận dạng quán tính.
- Nếu tải có quán tính lớn và không thể triệt rung, trước hết tăng thời gian tăng/giảm tốc để bảo đảm dòng điện động cơ không bị bão hòa.

**Bảng nguyên nhân và kiểm tra:**

| Nguyên nhân có thể | Cách xác nhận |
|---|---|
| 1. Rung liên tục trong quá trình auto-tuning. | Kiểm tra bên trong cơ cấu; kiểm tra mô-men có dao động khi dừng hay không (không dùng FFT theo hướng dẫn ở dòng này). |
| 2. Giá trị tự nhận dạng dao động mạnh. | Tài liệu có câu mô tả ngưỡng “Three times more than last auto-tuned value for variation less than 5 times; 0.5 times more than last auto-tuned value for variation above 5 times”. Câu này bị lỗi bố cục khi trích xuất text nên chưa đủ căn cứ chuyển thành ngưỡng kỹ thuật tiếng Việt; cần đối chiếu trực tiếp hình bảng ở trang PDF 19 trước khi áp dụng. |
| 3. Khớp nối cơ khí của tải bị lỏng hoặc lệch tâm. | Kiểm tra độ chắc chắn và độ đồng tâm của các khớp nối cơ khí. |
| 4. Cảnh báo xuất hiện trong khi auto-tuning làm quá trình bị ngắt. | Xác định cảnh báo phát sinh trong quá trình tự nhận dạng. |
| 5. Tải có quán tính lớn khiến không thể triệt rung. | Kiểm tra điều kiện tải và tình trạng bão hòa dòng điện động cơ. |

**Giải pháp:**

1. Khắc phục lỗi rồi thực hiện lại auto-tuning quán tính.
2. Với rung không thể triệt, bật chức năng ức chế rung.
3. Bảo đảm các khớp nối cơ khí được liên kết chắc chắn.
4. Trong quá trình ETune, tăng tốc độ vận hành tối đa, giảm thời gian tăng/giảm tốc và rút ngắn hành trình vít me theo hướng dẫn của hãng.

## 5.10 E601.0 – Cảnh báo tìm gốc (Homing warning)
*Trang PDF 19–20*

**Mô tả:** Khi sử dụng chức năng homing, bộ servo không tìm thấy điểm gốc trong khoảng thời gian được đặt tại **H05.35h**.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Công tắc gốc bị lỗi. | Có quá trình tìm kiếm tốc độ cao nhưng không có quá trình tìm kiếm tốc độ thấp. Sau khi tìm kiếm tốc độ cao, quá trình tìm kiếm tốc độ thấp theo chiều ngược lại sẽ được thực hiện. Nếu dùng DI phần cứng, kiểm tra DI tương ứng có được gán trong nhóm **2003h** và kiểm tra dây. Thay đổi logic DI bằng tay, quan sát **H0B.03 (monitored DI status)** để xác nhận bộ servo có nhận được thay đổi mức DI hay không. Nếu tín hiệu gốc là tín hiệu Z mà không tìm thấy, kiểm tra điều kiện tín hiệu Z. | Nếu dùng DI phần cứng, kiểm tra chức năng DI được gán và dây đấu. Kiểm tra trạng thái DI qua H0B.03; nếu dùng tín hiệu Z, kiểm tra tín hiệu Z. |
| 2. Thời gian homing đặt quá ngắn. | Kiểm tra giá trị **H05.35h (time limit for homing)** có quá nhỏ không. | Tăng giá trị **H05.35**. |
| 3. Tốc độ tìm kiếm công tắc gốc ở tốc độ cao quá thấp. | Kiểm tra khoảng cách từ vị trí bắt đầu homing đến công tắc gốc; kiểm tra setpoint **6099.01h** có quá thấp khiến quá trình homing kéo dài không. | Tăng giá trị **6099.01h**. |

## 5.11 E601.1 – Lỗi công tắc homing
*Trang PDF 20*

**Mô tả:** Công tắc homing được cài đặt không đúng.

**Cách xác nhận:**

- Kiểm tra tín hiệu giới hạn ở cả hai phía có đang tác động không.
- Kiểm tra tín hiệu giới hạn và tín hiệu điểm giảm tốc/tín hiệu gốc có đồng thời tác động không.
- Kiểm tra giới hạn vị trí chiều thuận và chiều ngược có lần lượt được kích hoạt hay không.

**Giải pháp:** Cài đặt đúng vị trí của công tắc vật lý.

## 5.12 E601.2 – Lỗi cài đặt phương pháp homing
*Trang PDF 21*

**Mô tả:** Giá trị phương pháp homing quá lớn.

- **Cách xác nhận:** Kiểm tra giá trị phương pháp homing trong object dictionary **6098h**.
- **Giải pháp:** Thay đổi giá trị **6098h**.

## 5.13 E730.0 – Cảnh báo pin encoder
*Trang PDF 21*

**Mô tả:** Điện áp pin của encoder tuyệt đối thấp hơn **3,0 V**.

- **Nguyên nhân:** Điện áp pin encoder tuyệt đối thấp hơn 3,0 V.
- **Cách xác nhận:** Đo điện áp pin.
- **Giải pháp:** Thay pin mới có điện áp phù hợp.

**Ghi chú của hãng:** E731.0 và E733.0 có thể kích hoạt E730.0. Xem riêng E731.0 và E733.0 để biết các giải pháp khác.

## 5.14 E900.0 – Phanh khẩn cấp bằng DI (DI emergency braking)
*Trang PDF 21*

**Mô tả:** Logic của terminal DI (bao gồm DI phần cứng và DI ảo) được gán chức năng DI **34 (FunIN.34)** đang ở trạng thái tác động.

- **Nguyên nhân:** DI function 34 – EmergencyStop được kích hoạt.
- **Cách xác nhận:** Kiểm tra DI function 34 và xác nhận logic của DI được gán EmergencyStop có đang tác động không.
- **Giải pháp:** Kiểm tra chế độ vận hành và xóa tín hiệu phanh DI đang tác động, nhưng phải bảo đảm không làm suy giảm chức năng an toàn.

## 5.15 E901.0 – Chế độ dừng không hợp lệ
*Trang PDF 21*

**Mô tả:** Model NDB được cài chế độ dừng dành cho model DB.

- **Nguyên nhân:** Bộ điều khiển là loại NDB nhưng các cài đặt liên quan đến chế độ dừng lại được đặt theo loại DB.
- **Cách xác nhận:** Kiểm tra **H02.05 (605C), H02.06 (605E), H02.07 và H02.08**.
- **Giải pháp:** Sửa các cài đặt H02.05 (605C), H02.06 (605E), H02.07 và H02.08 cho phù hợp.

## 5.16 E902.0 – Cài đặt DI không hợp lệ
*Trang PDF 21–22*

**Mô tả:** Các tham số chức năng DI được đặt thành giá trị không hợp lệ.

- **Nguyên nhân:** Tham số chức năng DI (DI1…DI5) không hợp lệ.
- **Cách xác nhận:** Kiểm tra **H03.02, H03.04, H03.06, H03.08 và H03.10**.
- **Giải pháp:** Đặt các tham số chức năng DI về giá trị hợp lệ.

## 5.17 E902.1 – Cài đặt DO không hợp lệ
*Trang PDF 22*

**Mô tả:** Các tham số chức năng DO được đặt thành giá trị không hợp lệ.

- **Nguyên nhân:** Tham số chức năng DO (DO1…DO3) không hợp lệ.
- **Cách xác nhận:** Kiểm tra **H04.00, H04.02 và H04.04**.
- **Giải pháp:** Đặt các tham số chức năng DO về giá trị hợp lệ.

## 5.18 E902.2 – Cài đặt Torque Reach không hợp lệ
*Trang PDF 22*

**Mô tả:** Tham số DO được cài cho chức năng Torque Reach trong chế độ điều khiển mô-men không hợp lệ.

- **Cách xác nhận:** Kiểm tra **H07.22** có nhỏ hơn hoặc bằng **H07.23** hay không (đơn vị: 0,1%).
- **Giải pháp:** Đặt **H07.22 lớn hơn H07.23**.

## 5.19 E902.3 – Giá trị đích so sánh vị trí không hợp lệ
*Trang PDF 22*

**Mô tả:** Giá trị vị trí đích đặt trong nhóm H19 sau khi quy đổi qua tỷ số electronic gear vượt quá giới hạn **2³¹ − 1**.

- **Nguyên nhân:** Giá trị vị trí đích trong nhóm H19 sau quy đổi electronic gear vượt giới hạn.
- **Cách xác nhận:** Kiểm tra toàn bộ giá trị vị trí đích trong nhóm H19.
- **Giải pháp:** Sửa các giá trị đích cho phù hợp.

> Bản trích xuất text làm mất định dạng số mũ ở biểu thức giới hạn; biểu thức được trình bày lại theo dạng toán học 2³¹ − 1.

## 5.20 E908.0 – Không nhận dạng được model
*Trang PDF 22*

**Mô tả:** Hai byte kiểm tra đầu tiên của dữ liệu nhận dạng model không chính xác, cho thấy thao tác đọc tham số nhận dạng model thất bại.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Từ kiểm tra nhận dạng model lưu trong EEPROM không chính xác. | Kiểm tra cảnh báo còn xuất hiện sau khi khởi động lại hay không. | Đặt **H01-72 = 1** để tạm thời vô hiệu hóa chức năng nhận dạng model. |
| 2. Tham số model chưa được ghi vào bộ điều khiển trước khi xuất xưởng. | Kiểm tra các tham số có thể được lưu vào EEPROM hay không. | Tài liệu không nêu giải pháp riêng khác cho nguyên nhân này trong bảng. |

## 5.21 E909.0 – Cảnh báo quá tải động cơ
*Trang PDF 23–24*

**Mô tả:** Nhiệt tích lũy của động cơ đạt đến ngưỡng cảnh báo.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp động cơ và cáp encoder đấu không đúng hoặc tiếp xúc kém. | Kiểm tra đấu dây giữa bộ servo, động cơ và encoder theo đúng sơ đồ. | Đấu cáp theo sơ đồ chính xác; hãng khuyến nghị dùng cáp được cung cấp. Nếu dùng cáp đặt riêng, phải chế tạo và đấu theo hướng dẫn đấu dây. |
| 2. Tải quá nặng, mô-men hiệu dụng động cơ liên tục vượt mô-men định mức. | Xác nhận đặc tính quá tải của bộ servo/động cơ; kiểm tra tỷ lệ tải trung bình **H0b.12** có liên tục vượt 100,0% không. | Dùng bộ servo công suất lớn hơn và động cơ tương ứng; giảm tải và tăng thời gian tăng/giảm tốc. |
| 3. Tăng/giảm tốc quá thường xuyên hoặc quán tính tải quá lớn. | Kiểm tra tỷ số quán tính cơ khí hoặc thực hiện auto-tuning quán tính; xem **H08.15 (load moment of inertia ratio)**; kiểm tra chu kỳ vận hành riêng khi động cơ chạy theo chu kỳ. | Tăng thời gian tăng/giảm tốc. |
| 4. Gain cài không phù hợp hoặc mức stiffness quá cao. | Kiểm tra động cơ có rung hoặc phát tiếng ồn bất thường khi vận hành không. | Điều chỉnh lại gain. |
| 5. Cài sai model bộ servo hoặc động cơ. | Đọc nhãn bộ servo; xem model động cơ encoder nối tiếp trong **H00.05** và model bộ servo trong **H01.10**. | Cài đúng model bộ servo và model động cơ theo mục “Servo Drive Model and Nameplate” trong Selection Guide. |
| 6. Động cơ bị kẹt do nguyên nhân cơ khí, gây quá tải khi vận hành. | Dùng phần mềm hoặc keypad kiểm tra giá trị tham chiếu và tốc độ động cơ **H0b.00**. Theo chế độ: vị trí **H0b.13** (Position reference counter); tốc độ **H0b.01** (Speed reference); mô-men **H0b.02** (Internal torque reference). Kiểm tra trường hợp giá trị tham chiếu khác 0 hoặc rất lớn nhưng tốc độ động cơ vẫn bằng 0 RPM. | Loại bỏ các nguyên nhân cơ khí. |
| 7. Bộ điều khiển servo bị lỗi. | Tắt rồi cấp nguồn lại cho bộ servo. | Nếu lỗi vẫn còn sau khi tắt/cấp nguồn lại, thay bộ điều khiển servo. |

## 5.22 E910.0 – Quá áp mạch điều khiển
*Trang PDF 24–25*

**Mô tả:** Mạch điều khiển của bộ servo xảy ra quá áp.

**Cách xác nhận:**

1. Đo điện áp đầu vào trên cáp mạch điều khiển và đối chiếu với phạm vi sau:

| Loại bộ servo | Giá trị điện áp được nêu trong tài liệu | Dải cho phép theo sai lệch ±10% |
|---|---:|---:|
| Bộ servo 220 V | 220–240 V | 198–264 V |
| Bộ servo 380 V | 380–440 V | 342–484 V |

2. Kiểm tra cáp mạch điều khiển đã đấu đúng chưa và điện áp trên các dây mạch điều khiển **L1C, L2C** có nằm trong phạm vi quy định không.

**Giải pháp:** Đấu nối lại hoặc thay cáp.

## 5.23 E920.0 – Điện trở tái sinh quá tải
*Trang PDF 25–27*

**Mô tả:** Nhiệt tích lũy của điện trở tái sinh vượt quá giá trị đã đặt.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp nối điện trở tái sinh ngoài tiếp xúc kém, bị ngắt hoặc đứt. | Tháo điện trở tái sinh ngoài và đo điện trở; kiểm tra có giá trị “∞” (vô cùng) không. Đo giữa hai terminal **P⊕ và C**. | Thay điện trở tái sinh ngoài. Đo điện trở của điện trở mới, bảo đảm đúng giá trị danh định; đấu điện trở giữa P⊕ và C bằng cáp phù hợp. |
| 2. Dùng điện trở tái sinh bên trong nhưng dây giữa terminal nguồn P⊕ và D bị đứt hoặc ngắt. | Đo điện trở giữa **P⊕ và D**; kiểm tra có giá trị “∞” không. | Bảo đảm terminal **P⊕ và D** được nối cầu (jumper). |
| 3. Cài sai H02.25 (loại điện trở tái sinh) khi sử dụng điện trở ngoài. | Kiểm tra giá trị H02.25; đo điện trở đang dùng giữa P⊕ và C. | Cài H02.25 theo mục “Wiring and Setting of Regenerative Resistor” trong Hardware Guide: **H02.25 = 1** (điện trở ngoài, làm mát tự nhiên); **H02.25 = 2** (điện trở ngoài, làm mát cưỡng bức). |
| 4. Điện trở của điện trở tái sinh ngoài đang dùng quá lớn. | Đo điện trở giữa P⊕ và C; đối chiếu với cài đặt H02.25 theo hướng dẫn của hãng. | Chọn điện trở phù hợp theo mục “Specifications of the Regenerative Resistor” trong SV660N Commissioning Guide. |
| 5. Giá trị H02.27 (điện trở tái sinh ngoài) lớn hơn điện trở thực tế đang dùng. | Kiểm tra H02.27 có lớn hơn giá trị điện trở đo được giữa P⊕ và C hay không. | Cài H02.27 theo đúng điện trở thực tế đang sử dụng. |
| 6. Điện áp đầu vào mạch chính vượt phạm vi quy định. | Đo điện áp đầu vào mạch chính ở phía bộ servo. Tài liệu nêu: bộ servo 220 V, 220–240 V (sai lệch ±10%, 198–264 V); bộ servo 380 V, 380–440 V (sai lệch ±10%, 342–484 V). | Thay hoặc điều chỉnh nguồn cấp theo phạm vi quy định. |
| 7. Mô-men quán tính tải quá lớn. | Thực hiện auto-tuning quán tính theo mục “Inertia auto-tuning” trong Function Guide hoặc tính tổng quán tính cơ khí từ các thông số cơ khí; kiểm tra tỷ số quán tính tải thực tế có vượt 30 hay không. | Chọn điện trở tái sinh ngoài có công suất lớn hơn và đặt **H02.26** phù hợp với công suất thực tế. |
| 8. Tốc độ động cơ quá cao, không giảm tốc trong thời gian đã đặt; động cơ liên tục ở trạng thái giảm tốc trong chu kỳ. | Xem đường cong tốc độ động cơ trong quá trình chạy chu kỳ; kiểm tra động cơ có liên tục ở trạng thái giảm tốc không. | Nếu cho phép, giảm tải, tăng thời gian tăng/giảm tốc hoặc tăng chu kỳ vận hành động cơ. |
| 9. Công suất bộ servo hoặc điện trở tái sinh không đủ. | Xem đường cong tốc độ trong một chu kỳ riêng và tính xem năng lượng hãm cực đại có được hấp thụ hoàn toàn hay không. | Chọn điện trở tái sinh có công suất lớn hơn và cài H02.26 phù hợp; hoặc chọn bộ servo có công suất lớn hơn. |
| 10. Bộ điều khiển servo bị lỗi. | Tài liệu không nêu phương pháp xác nhận riêng trong bảng này. | Thay bộ điều khiển servo. |

## 5.24 E922.0 – Điện trở điện trở tái sinh ngoài quá nhỏ
*Trang PDF 27*

**Mô tả:** Giá trị **H02.27** (điện trở của điện trở tái sinh ngoài) thấp hơn **H02.21** (điện trở tối thiểu cho phép của điện trở tái sinh ngoài).

- **Điều kiện áp dụng:** Đang sử dụng điện trở tái sinh ngoài, với **H02.25 = 1 hoặc 2**.
- **Cách xác nhận:** Đo điện trở ngoài giữa terminal **P⊕ và C**; kiểm tra giá trị có thấp hơn H02.21 hay không.
- **Giải pháp:**
  - Nếu điện trở thực tế thấp hơn H02.21: thay bằng điện trở ngoài phù hợp với bộ servo, cài H02.27 theo giá trị điện trở thực tế rồi đấu điện trở mới giữa P⊕ và C.
  - Nếu không thấp hơn: đặt H02.27 khớp với giá trị điện trở ngoài thực tế.

## 5.25 E924.0 – Quá nhiệt transistor tái sinh
*Trang PDF 28*

**Mô tả:** Nhiệt độ ước tính của transistor tái sinh cao hơn **H0A.18 (IGBT overtemperature threshold)**.

- **Nguyên nhân:** Nhiệt độ tiếp giáp của transistor tái sinh quá cao; sau khi xảy ra quá tải, transistor tái sinh sẽ tự động bị tắt.
- **Cách xác nhận:** Nhiệt độ transistor tái sinh vượt ngưỡng được xác định bởi **H0A.49**.
- **Giải pháp:** Kiểm soát điều kiện làm việc và cách sử dụng transistor tái sinh.

## 5.26 E941.0 – Tham số đã sửa đổi sẽ có hiệu lực ở lần cấp nguồn tiếp theo
*Trang PDF 28*

**Mô tả:** Các tham số vừa sửa có mục “Effective time” là **Next power-on**.

- **Cách xác nhận:** Kiểm tra các tham số vừa sửa có đặt “Effective Time” là “Next power-on” hay không.
- **Giải pháp:** Tắt nguồn rồi cấp nguồn lại.

## 5.27 E942.0 – Lưu tham số quá thường xuyên
*Trang PDF 28*

**Mô tả:** Số lượng tham số được sửa trong một lần vượt quá **200**.

- **Nguyên nhân:** Quá nhiều tham số được sửa và lưu vào EEPROM (H0C.13 = 1) trong một khoảng thời gian ngắn.
- **Cách xác nhận:** Kiểm tra bộ điều khiển chủ có sửa tham số với khoảng thời gian quá ngắn hay không.
- **Giải pháp:** Kiểm tra chế độ vận hành. Với các tham số không cần lưu vào EEPROM, đặt **H0C.13 = 0**.

## 5.28 E950.0 – Cảnh báo quá hành trình chiều thuận (Forward overtravel)
*Trang PDF 28–29*

**Mô tả:** Logic của DI được gán chức năng 14 (**FunIN.14, P-OT, positive overtravel switch**) đang ở trạng thái hợp lệ/tác động.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. DI function 14 – P-OT (công tắc giới hạn chiều dương) đang tác động. | Kiểm tra có DI nào trong nhóm H03 được gán FunIN.14 không; kiểm tra logic DI tương ứng trong bit của **H0b.03 (Monitored DI status)** có đang tác động không. | Kiểm tra chế độ vận hành và chỉ khi bảo đảm điều kiện an toàn, gửi lệnh chạy ngược hoặc xoay động cơ để đưa logic DI gán FunIN.14 về trạng thái không tác động. |
| 2. Phản hồi vị trí servo chạm giới hạn vị trí phần mềm chiều dương. | Kiểm tra phản hồi vị trí **H0b.17** có gần giá trị **H0A.41** không; kiểm tra giới hạn vị trí phần mềm được đặt tại **H0A.40**. | Bảo đảm các giá trị tham chiếu của bộ servo phù hợp để phạm vi di chuyển của tải nằm trong giới hạn vị trí phần mềm. |

## 5.29 E952.0 – Cảnh báo quá hành trình chiều ngược (Reverse overtravel)
*Trang PDF 29*

**Mô tả:** Logic của DI được gán chức năng 15 (**FunIN.15, N-OT, negative overtravel switch**) đang ở trạng thái hợp lệ/tác động.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. DI function 15 – công tắc giới hạn âm đang tác động. | Kiểm tra DI trong nhóm H03 có được gán FunIN.15 không; kiểm tra logic DI tương ứng trong bit của **H0b.03 (Monitored DI status)** có đang tác động không. | Kiểm tra chế độ vận hành; chỉ khi bảo đảm điều kiện an toàn, gửi lệnh chạy thuận hoặc xoay động cơ để đưa logic DI gán FunIN.15 về trạng thái không tác động. |
| 2. Phản hồi vị trí servo chạm giới hạn vị trí phần mềm chiều âm. | Kiểm tra phản hồi vị trí **H0b.17** có gần giá trị **H0A.43** không; kiểm tra giới hạn vị trí phần mềm được đặt tại **H0A.40**. | Bảo đảm các giá trị tham chiếu của bộ servo phù hợp để phạm vi di chuyển của tải nằm trong giới hạn vị trí phần mềm. |

## 5.30 E980.0 – Lỗi thuật toán encoder
*Trang PDF 29*

**Mô tả:** Xảy ra lỗi thuật toán encoder.

- **Nguyên nhân có thể:** Encoder bị lỗi.
- **Cách xác nhận:** Tắt và cấp nguồn lại cho bộ servo vài lần. Nếu cảnh báo vẫn xuất hiện, tài liệu xác định encoder bị lỗi.
- **Giải pháp:** Thay động cơ servo.

## 5.31 EA41.0 – Lỗi bù dao động mô-men
*Trang PDF 29–30*

**Mô tả:** Chức năng bù mô-men không hoạt động thành công.

- **Nguyên nhân:** Chức năng bù dao động mô-men thất bại.
- **Cách xác nhận:** Tài liệu không nêu phương pháp kiểm tra riêng.
- **Giải pháp:** Tắt chức năng bù dao động mô-men.

---

## Đối chiếu nguồn và tiến độ

- Nguồn: `manuals/original/INOVANCE_SV660N_Troubleshooting_Guide_EN.pdf`
- Data Code: **19011908**
- Revision: **B00 (04/2023)**
- Phần đã dịch: **trang PDF 1–30/93**
- Phần tiếp theo: **trang PDF 31–84 – Fault Codes**.

> **Ghi chú cần kiểm tra hình gốc:** câu về ngưỡng biến thiên auto-tuning ở trang PDF 19 không được text extraction giữ đúng bố cục; bản dịch đã đánh dấu, không tự biến câu lỗi thành một ngưỡng kỹ thuật. Các thao tác liên quan P-OT/N-OT, EmergencyStop, reset hoặc vô hiệu hóa cảnh báo không được dùng để bỏ qua giới hạn hành trình và liên động an toàn.
