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
