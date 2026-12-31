> <badge> BẢN DỊCH LÀM VIỆC – CHƯA PHÊ DUYỆT </badge>
>
> File này là bản dịch nghiên cứu theo Data Code 19011908 B00, được ghép từ nhiều đợt biên soạn. Hiện còn các khối “Đối chiếu nguồn và tiến độ” lặp lại và chưa được rà soát bố cục toàn văn với PDF OEM. **Không dùng file này làm manual sửa chữa chính thức và không lấy riêng một đoạn để kết luận pan.**
>
> Khi tra cứu trên ứng dụng, dùng bản tóm tắt đã kiểm soát tại `manuals/INOVANCE-SV660N-VI.md` và mở manual OEM đúng revision từ cổng Downloads Inovance. Bản dịch dài này chỉ giữ làm tài liệu nghiên cứu nội bộ cho đến khi được đối chiếu toàn văn.
>
# Inovance SV660N – Troubleshooting Guide
## Bản dịch tiếng Việt – Phần 1 (trang PDF 1–15)

> **Nguồn:** *SV660N Series Servo Drive Troubleshooting Guide*  
> **Hãng:** Inovance  
> **Data Code:** 19011908  
> **Revision:** B00 – 04/2023  
> **Nguồn tải OEM:** [Inovance official Downloads](https://www.inovance.eu/south-korea/downloads) / [SV660N product page](https://www.inovance.eu/south-korea/products/servo-drives-motors/sv660-servo-drives). Tài liệu có thể yêu cầu đăng nhập hoặc liên hệ hãng. PDF gốc không được lưu trong repository.  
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

> **Cảnh báo revision:** Nội dung dịch trong file này đang bám theo revision **B00 (04/2023)** của Data Code 19011908. Mã E902.3 trong B00 được mô tả là target position trong H19 sau quy đổi electronic gear vượt giới hạn; các bản sao/revision khác có thể mô tả E902.3 khác. Không áp mô tả B00 cho drive đang dùng B01 hoặc revision khác nếu chưa đối chiếu đúng PDF OEM.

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

- Nguồn: `cổng tải OEM Inovance (https://www.inovance.eu/south-korea/downloads)`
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

- Nguồn: `cổng tải OEM Inovance (https://www.inovance.eu/south-korea/downloads)`
- Data Code: **19011908**
- Revision: **B00 (04/2023)**
- Phần đã dịch: **trang PDF 1–30/93**
- Phần tiếp theo: **trang PDF 31–83 – Fault Codes**.

> **Ghi chú cần kiểm tra hình gốc:** câu về ngưỡng biến thiên auto-tuning ở trang PDF 19 không được text extraction giữ đúng bố cục; bản dịch đã đánh dấu, không tự biến câu lỗi thành một ngưỡng kỹ thuật. Các thao tác liên quan P-OT/N-OT, EmergencyStop, reset hoặc vô hiệu hóa cảnh báo không được dùng để bỏ qua giới hạn hành trình và liên động an toàn.


# 6. Mã lỗi (Fault Codes)
*Trang PDF 31–44 – phần đầu chương Fault Codes*

> Phần này dịch các bảng nguyên nhân, cách xác nhận và giải pháp theo tài liệu gốc. Những lỗi liên quan FPGA, MCU, chip mã hóa, STO hoặc phần công suất thường không phải lỗi có thể xử lý bằng cách thay đổi tham số. Khi tài liệu yêu cầu thay bộ servo hoặc liên hệ Inovance, không tự ý can thiệp phần cứng hay nạp firmware không đúng phiên bản.

## 6.1 E101.0 – Tham số từ nhóm H02 trở lên bất thường
*Trang PDF 31–32*

**Mô tả:** Tổng số tham số thay đổi; tình trạng này thường xảy ra sau khi cập nhật phần mềm. Giá trị tham số trong các nhóm H02 trở lên vượt giới hạn cho phép, cũng thường xuất hiện sau khi cập nhật phần mềm.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Điện áp nguồn cấp cho mạch điều khiển bị sụt tức thời. | Kiểm tra mạch điều khiển L1C, L2C có bị mất nguồn hoặc xảy ra mất điện tức thời không. Đo điện áp đầu vào cáp mạch điều khiển ở phía không phải bộ servo: loại 220 V có giá trị 220–240 V, sai lệch cho phép ±10% (198–264 V); loại 380 V có giá trị 380–440 V, sai lệch cho phép ±10% (342–484 V). | Khôi phục tham số hệ thống về mặc định bằng **H02.31 = 1**, sau đó ghi lại tham số. Nếu nguồn không đủ công suất, tăng công suất nguồn hoặc thay nguồn có công suất lớn hơn, rồi khôi phục mặc định và ghi lại tham số. |
| 2. Mất điện tức thời trong khi lưu tham số. | Kiểm tra có xảy ra mất điện tức thời trong quá trình lưu tham số không. | Cấp nguồn lại, khôi phục tham số hệ thống về mặc định bằng **H02.31 = 1**, rồi ghi lại tham số. |
| 3. Số lần ghi trong một khoảng thời gian vượt giới hạn. | Kiểm tra có mất điện tức thời khi lưu tham số không; kiểm tra bộ điều khiển chủ có cập nhật tham số quá thường xuyên không. | Nếu bộ servo bị lỗi, thay bộ servo. Có thể thay đổi chế độ ghi rồi ghi lại tham số theo hướng dẫn của hãng. |
| 4. Phần mềm được cập nhật. | Kiểm tra các tham số nhóm H02 trở lên có vượt giới hạn trên/dưới do cập nhật phần mềm không. | Đặt lại model bộ servo và model động cơ; khôi phục tham số hệ thống về mặc định bằng **H02.31 = 1**. |
| 5. Bộ servo bị lỗi. | Nếu lỗi vẫn còn sau khi khôi phục tham số mặc định và đã tắt/bật nguồn bộ servo nhiều lần, bộ servo có thể bị lỗi. | Thay bộ servo. |

## 6.2 E101.1 – Lỗi tham số trong nhóm H00/H01
*Trang PDF 32*

**Mô tả:** Tổng số tham số thay đổi, thường xảy ra sau khi cập nhật phần mềm. Giá trị tham số trong nhóm H00 hoặc H01 vượt giới hạn cho phép. Khi khởi tạo lúc cấp nguồn, bộ servo kiểm tra giới hạn trên/dưới của các tham số H00 và H01; nếu vượt giới hạn, keypad hiển thị E101.1.

- Tham số động cơ trong nhóm **H00** được đọc từ encoder.
- Tham số bộ servo trong nhóm **H01** được ánh xạ theo model bộ servo được xác định bởi **H01-10**.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| Giá trị tham số trong H00/H01 vượt giới hạn trên hoặc dưới. | Kiểm tra nhóm H00 và H01 để tìm tham số có giá trị vượt giới hạn; xác nhận dải giá trị của tham số đó có bất thường không. | Thay động cơ hoặc bộ servo. |

## 6.3 E101.2 – Lỗi địa chỉ khi đọc/ghi sau khi số lượng tham số thay đổi
*Trang PDF 32*

**Mô tả:** Số lượng tham số thay đổi sau khi cập nhật phần mềm, dẫn đến lỗi địa chỉ trong thao tác đọc/ghi.

- **Cách xác nhận:** Đọc **H0b.90** và **H0b.91** để xác định số nhóm tham số bất thường.
- **Giải pháp:** Sửa các giá trị sai và khôi phục cài đặt mặc định.

## 6.4 E101.9 – Lỗi kiểm tra khởi tạo thuộc tính tham số
*Trang PDF 32–33*

**Mô tả:** Kiểm tra khởi tạo thuộc tính tham số không đạt.

- **Cách xác nhận:** Kiểm tra **H0A.99 = AA5C**.
- **Giải pháp:** Nếu lỗi vẫn còn sau khi khởi động lại nhiều lần, thay bộ servo.

## 6.5 E102.0 – Lỗi thiết lập truyền thông FPGA
*Trang PDF 33*

**Mô tả:** Không thể thiết lập truyền thông giữa MCU và FPGA.

- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn, xác định bộ servo có lỗi theo hướng dẫn của hãng.
- **Giải pháp:** Thay bộ servo.

## 6.6 E102.1 – Lỗi khởi động khởi tạo FPGA
*Trang PDF 33*

**Mô tả:** FPGA không khởi động được.

- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.
- **Giải pháp:** Thay bộ servo.

## 6.7 E102.8 – Không khớp phiên bản FPGA và MCU
*Trang PDF 33*

**Mô tả:** Phiên bản phần mềm của MCU và FPGA không tương thích.

**Cách xác nhận:**
1. Kiểm tra phiên bản MCU tại **H01.00** có dạng **9xx.x** hay không (chữ số thứ tư hiển thị trên màn hình panel là 9).
2. Kiểm tra phiên bản FPGA tại **H01.01** có dạng **9xx.x** hay không (chữ số thứ tư hiển thị trên màn hình panel là 9).

**Giải pháp:** Liên hệ Inovance để được hỗ trợ kỹ thuật; cập nhật phần mềm FPGA hoặc MCU đúng phiên bản.

## 6.8 E104.1 – MCU hết thời gian phản hồi (MCU breakdown)
*Trang PDF 33–34*

**Mô tả:** Truy cập MCU bị quá thời gian chờ.

Tài liệu liệt kê các nguyên nhân có thể:
- FPGA bị lỗi.
- Bắt tay truyền thông giữa FPGA và HOST bị lỗi.
- Thao tác truy cập giữa HOST và bộ đồng xử lý (coprocessor) bị quá thời gian.

**Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.

**Giải pháp:** Thay bộ servo.

## 6.9 E104.2 – Quá thời gian vận hành vòng dòng điện (FPGA breakdown)
*Trang PDF 34*

**Mô tả:** Thời gian lập lịch ngắt mô-men của MCU bất thường. Lỗi này chỉ được báo trong quá trình chạy thử/commissioning.

- **Nguyên nhân có thể:** FPGA bị lỗi; hoặc quá trình bắt tay truyền thông giữa FPGA và MCU bất thường.
- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.
- **Giải pháp:** Thay bộ servo.

## 6.10 E104.4 – Quá thời gian cập nhật lệnh MCU
*Trang PDF 34*

**Mô tả:** Lấy thời điểm bắt đầu ngắt làm mốc; nếu thời điểm ghi lệnh vào MCU muộn hơn thời điểm FPGA bắt đầu bộ điều chỉnh vị trí và tốc độ, cảnh báo sẽ được phát ra.

- **Nguyên nhân có thể:** Thời gian truyền thông encoder được cài không phù hợp hoặc thời gian tính toán lệnh quá dài.
- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.
- **Giải pháp theo tài liệu:** 1) Ẩn các chức năng không cần thiết; 2) thay bộ servo.

## 6.11 E120.0 – Không xác định được model encoder
*Trang PDF 34–35*

**Mô tả:** Khi khởi tạo lúc cấp nguồn, bộ servo nhận dạng model encoder. Nếu model encoder không đáp ứng yêu cầu, E120.0 xuất hiện.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Mã sản phẩm của động cơ hoặc bộ servo không tồn tại. | Kiểm tra nhãn bộ servo và động cơ để xác nhận đang sử dụng bộ servo SV660N và động cơ encoder 23-bit. Kiểm tra **H00.00 (Motor code)** có đặt là **14101** không. Kiểm tra mã bộ servo tại **H01.02** có tồn tại không. | Nếu mã động cơ không xác định, đặt **H00.00 = 14101** khi dùng bộ servo SV660N với động cơ servo encoder 23-bit. Nếu thiếu mã bộ servo, cài đúng model theo nhãn máy. |
| 2. Công suất định mức động cơ không phù hợp với bộ servo. | Kiểm tra mã bộ servo **H01.02** có tương thích với mã động cơ loại encoder nối tiếp **H00.05** không. | Thay các sản phẩm không tương thích bằng đúng cặp động cơ/bộ servo. |

## 6.12 E120.1 – Không xác định được model động cơ
*Trang PDF 35*

**Mô tả:** Khi khởi tạo lúc cấp nguồn, bộ servo kiểm tra model động cơ được xác định bởi **H00.00**. Nếu model không tồn tại, E120.1 xuất hiện.

- **Nguyên nhân:** Model động cơ được xác định bởi H00.00 không hợp lệ.
- **Cách xác nhận:** Kiểm tra giá trị H00.00 có khớp với động cơ đang sử dụng không.
- **Giải pháp:** Sửa giá trị H00.00 cho đúng.

## 6.13 E120.2 – Không tồn tại model bộ servo
*Trang PDF 35*

**Mô tả:** Khi khởi tạo lúc cấp nguồn, bộ servo kiểm tra model được xác định bởi **H01.10**. Nếu model không tồn tại, E120.2 xuất hiện.

- **Nguyên nhân:** H01.10 không chính xác.
- **Cách xác nhận:** Kiểm tra giá trị H01.10.
- **Giải pháp:** Tắt chức năng tự động nhận dạng model bộ servo và cài thủ công H01.10 thành giá trị phù hợp.

## 6.14 E120.5 – Dòng điện động cơ và bộ servo không tương thích
*Trang PDF 35–36*

**Mô tả:** Dòng điện đầu ra định mức của bộ servo cao hơn nhiều so với dòng điện định mức của động cơ. Cần dùng bộ servo có dòng điện đầu ra định mức thấp hơn hoặc động cơ có dòng điện định mức cao hơn.

- **Nguyên nhân có thể:** Giá trị tỷ lệ nội bộ không bình thường.
- **Cách xác nhận:** Kiểm tra model bộ servo có đúng không. Nếu hệ số lấy mẫu dòng điện được cài quá lớn, phép tính có thể bị tràn.
- **Giải pháp:** Thay bộ servo.

## 6.15 E120.6 – FPGA không tương thích với model động cơ
*Trang PDF 36*

**Mô tả:**
- Cài đặt model động cơ không đúng có thể gây không tương thích và làm bộ servo hoạt động bất thường.
- Model động cơ đã cài đúng nhưng encoder của động cơ không được bộ servo hỗ trợ.

- **Nguyên nhân:** Phiên bản phần mềm FPGA và H00.00 không tương thích.
- **Cách xác nhận:** Kiểm tra phiên bản phần mềm FPGA tại **H01.01** có hỗ trợ model động cơ đặt trong H00.00 không.
- **Giải pháp:** Cập nhật phần mềm FPGA để hỗ trợ model động cơ hoặc thay động cơ phù hợp.

## 6.16 E120.7 – Lỗi kiểm tra model
*Trang PDF 36*

**Mô tả:** Không thể nhận dạng tham số model của bộ servo.

- **Nguyên nhân:** Kiểm tra CRC của tham số model thất bại.
- **Cách xác nhận:** Kiểm tra tham số model có chưa được nạp/chương trình hóa hoặc đã bị mất không.
- **Giải pháp:** Nạp lại tham số model theo quy trình của nhà sản xuất.

## 6.17 E120.8 – Lỗi kiểm tra tham số nhiệt độ mối nối
*Trang PDF 36*

**Mô tả:** Tham số nhiệt độ mối nối (junction temperature) được nhận dạng không chính xác.

- **Nguyên nhân:** Kiểm tra CRC của tham số nhiệt độ mối nối thất bại.
- **Cách xác nhận:** Kiểm tra tham số nhiệt độ mối nối có tồn tại không.
- **Giải pháp:** Nạp lại tham số nhiệt độ mối nối theo quy trình của nhà sản xuất.

## 6.18 E122.1 – Nhiều DI được gán cùng một chức năng
*Trang PDF 36–37*

**Mô tả:** Cùng một chức năng được gán cho nhiều đầu vào DI; hoặc số thứ tự chức năng DI vượt quá số lượng tối đa được phép.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Nhiều DI được gán cùng một chức năng. | Kiểm tra các tham số **H03.02, H03.04…H03.20** và **H17.00, H17.02…H17.30** có được đặt cùng một số chức năng DI khác 0 hay không. | Gán số chức năng DI khác nhau cho các tham số. Sau đó cấp điện lại cho mạch điều khiển để kích hoạt việc gán; hoặc tắt tín hiệu S-ON và gửi tín hiệu RESET để kích hoạt việc gán. |
| 2. Số chức năng DI vượt quá số lượng tối đa cho phép. | Kiểm tra chương trình MCU có được cập nhật không. | Khôi phục tham số hệ thống về mặc định bằng **H02.31 = 1**, sau đó khởi động lại bộ servo. |

## 6.19 E122.3 – Giới hạn trên ở chế độ quay quá cao
*Trang PDF 37*

**Mô tả:** Ở chế độ quay tuyệt đối, giới hạn trên (dải tham chiếu) của vị trí một vòng cơ khí vượt quá **2³¹**.

- **Nguyên nhân:** Giới hạn trên của vị trí một vòng cơ khí vượt quá 2³¹ trong chế độ quay vị trí tuyệt đối.
- **Cách xác nhận:** Khi bộ servo chạy ở chế độ quay tuyệt đối (**H02.01 = 2**), kiểm tra tỷ số truyền cơ khí, giới hạn trên của vị trí một vòng cơ khí và tỷ số electronic gear.
- **Giải pháp:** Đặt lại tỷ số truyền cơ khí, giới hạn trên vị trí một vòng cơ khí và tỷ số electronic gear để bảo đảm giới hạn trên (dải tham chiếu) của vị trí một vòng cơ khí không vượt quá 2³¹.

## 6.20 E136.0 – Lỗi kiểm tra tham số động cơ trong ROM encoder
*Trang PDF 37–38*

**Mô tả:** Khi đọc tham số trong ROM encoder, bộ servo phát hiện không có tham số được lưu hoặc giá trị tham số không nhất quán với giá trị đặt.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Model bộ servo không tương thích với model động cơ. | Kiểm tra thiết bị đang dùng có phải bộ servo dòng SV660N và động cơ tương thích không. | Thay bộ servo và động cơ tương thích. |
| 2. Kiểm tra tham số bị lỗi hoặc không có tham số được lưu trong ROM của encoder tăng dần loại serial. | Kiểm tra có dùng cáp encoder do Inovance cung cấp không; tham khảo mục “Matching Cables”. Cáp phải được kết nối chắc chắn, không trầy xước, đứt gãy hoặc tiếp xúc kém. Đo các tín hiệu **PS+, PS−, +5V và GND** ở hai đầu cáp; so sánh tín hiệu hai đầu. Tra sơ đồ chân trong chương “Wiring” của User Guide. | Dùng cáp encoder do Inovance cung cấp; bảo đảm đầu nối động cơ chắc chắn và vít bộ servo được siết đúng. Nếu cần, thay cáp encoder mới. Đi dây encoder tách biệt với cáp nguồn (R/S/T, U/V/W). |
| 3. Bộ servo bị lỗi. | Khởi động lại bộ servo; nếu lỗi vẫn còn. | Thay bộ servo. |

## 6.21 E136.1 – Lỗi đọc tham số động cơ trong ROM encoder
*Trang PDF 38*

**Mô tả:**
- Cáp encoder bị ngắt kết nối.
- Truyền thông encoder bị lỗi do nhiễu.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp encoder kết nối không đúng. | Kiểm tra kết nối cáp encoder. Kiểm tra rung động môi trường có quá lớn làm lỏng hoặc hư hỏng encoder/cáp không. | Đấu cáp encoder theo đúng sơ đồ. Kết nối lại và bảo đảm đầu nối encoder chắc chắn. |
| 2. Bộ servo bị lỗi. | Khởi động lại bộ servo; nếu lỗi vẫn còn. | Thay bộ servo. |

## 6.22 E140.0 – Lỗi kiểm tra chip mã hóa
*Trang PDF 38–39*

**Mô tả:** Kiểm tra chip mã hóa thất bại.

- **Nguyên nhân:** Phần mềm mã hóa chưa được nạp.
- **Cách xác nhận:** Tắt nguồn rồi cấp nguồn lại; kiểm tra lỗi còn xuất hiện không.
- **Giải pháp:** Liên hệ nhà sản xuất để nạp lại phần mềm mã hóa.

## 6.23 E140.1 – Tính toán khóa MCU thất bại
*Trang PDF 39*

**Mô tả theo phần mô tả của tài liệu:** Phiên bản chip mã hóa không chính xác.

- **Nguyên nhân:** Truyền thông giữa MCU và chip mã hóa bị lỗi.
- **Cách xác nhận:** Tắt nguồn rồi cấp nguồn lại; kiểm tra lỗi còn xuất hiện không.
- **Giải pháp:** Liên hệ nhà sản xuất để nạp lại phần mềm mã hóa.

## 6.24 E140.2 – Lỗi phiên bản chip mã hóa
*Trang PDF 39*

**Mô tả theo phần mô tả của tài liệu:** MCU không thiết lập được truyền thông với chip mã hóa.

- **Nguyên nhân:** Phần mềm mã hóa chưa được nạp.
- **Cách xác nhận:** Tắt nguồn rồi cấp nguồn lại; kiểm tra lỗi còn xuất hiện không.
- **Giải pháp:** Liên hệ nhà sản xuất để nạp lại phần mềm mã hóa.

> **Lưu ý đối chiếu:** phần mô tả của E140.1 và E140.2 trong tài liệu có vẻ không khớp hoàn toàn với tên mã lỗi và nguyên nhân trong bảng. Bản dịch giữ nguyên nội dung nguồn, không tự hoán đổi hai mô tả này.

## 6.25 E150.0 – Trạng thái an toàn STO được kích hoạt
*Trang PDF 39*

**Mô tả:** Bảo vệ đầu vào STO được kích hoạt, đưa hệ thống về trạng thái an toàn.

- **Nguyên nhân:** Hai nguồn đầu vào 24 V bị ngắt đồng thời, làm chức năng STO tác động.
- **Cách xác nhận:**
  1. Kiểm tra chức năng STO có đang được kích hoạt không.
  2. Kiểm tra nguồn cấp 24 V cho STO có bình thường không.
  3. Nếu đã xử lý các nguyên nhân trên mà lỗi vẫn còn, bộ servo có thể bị lỗi.
- **Giải pháp theo tài liệu:**
  - Không cần biện pháp khắc phục khi STO đang được kích hoạt đúng chủ đích. Sau khi terminal STO trở lại trạng thái bình thường, xóa lỗi bằng chức năng reset lỗi.
  - Kiểm tra nguồn 24 V cấp cho STO ổn định; siết lại các dây bị lỏng hoặc mất kết nối.
  - Nếu vẫn lỗi sau khi khắc phục các nguyên nhân trên, thay bộ servo.

## 6.26 E150.1 – Trạng thái đầu vào STO bất thường
*Trang PDF 39–40*

**Mô tả:** Đầu vào đơn kênh của STO không hoạt động đúng.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Nguồn cấp đầu vào STO bất thường. | Kiểm tra nguồn cấp STO có bình thường không. | Kiểm tra nguồn 24 V cho STO ổn định; siết lại dây bị lỏng hoặc mất kết nối. |
| 2. Điện trở đầu vào STO bất thường. | Sau khi STO được kích hoạt và nguồn 24 V bị ngắt do điện trở đầu vào bị trôi giá trị, chỉ có một tín hiệu STO được gửi tới MCU. | Thay bộ servo. |
| 3. STO không hoạt động hiệu quả. | Nếu lỗi vẫn còn sau khi xử lý các nguyên nhân trước. | Thay bộ servo. |

## 6.27 E150.2 – Điện áp 5 V của Buffer đo được bất thường
*Trang PDF 40*

**Mô tả:** MCU giám sát nguồn 5 V của PWM Buffer để phát hiện quá áp hoặc thấp áp. Khi điện áp bất thường, E150.2 xuất hiện.

- **Nguyên nhân:** Điện áp 5 V cấp cho STO Buffer bất thường do thấp áp hoặc quá áp.
- **Cách xác nhận:** Khởi động lại để kiểm tra lỗi có được xóa không. Nếu không, điện áp 5 V cấp cho Buffer bất thường.
- **Giải pháp:** Thay bộ servo.

## 6.28 E150.3 – Chẩn đoán phần cứng mạch đầu vào STO thất bại
*Trang PDF 40*

**Mô tả:** Xảy ra ngắn mạch tại optocoupler của mạch phần cứng phía trước thuộc STO.

- **Nguyên nhân:** Optocoupler phía trước của STO1 hoặc STO2 bị ngắn mạch.
- **Cách xác nhận:** Khởi động lại; nếu lỗi vẫn còn và keypad tiếp tục hiển thị E150.3.
- **Giải pháp:** Thay bộ servo.

## 6.29 E150.4 – Phát hiện phần cứng PWM Buffer thất bại
*Trang PDF 40*

**Mô tả:** IC PWM Buffer xảy ra lỗi trong quá trình kiểm tra khởi tạo khi cấp nguồn; tín hiệu PWM không thể bị chặn.

- **Nguyên nhân:** Kiểm tra khi cấp nguồn của STO Buffer thất bại.
- **Cách xác nhận:** Khởi động lại; nếu lỗi vẫn còn và keypad tiếp tục hiển thị E150.4.
- **Giải pháp:** Thay bộ servo.

## 6.30 E201.0 – Quá dòng pha P
*Trang PDF 40–41*

**Mô tả:** Dòng điện chạy qua cực dương của mạch DC-AC cao bất thường.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Gain cài không phù hợp làm động cơ dao động. | Kiểm tra rung hoặc tiếng ồn lớn khi khởi động/vận hành; hoặc xem “Current feedback” trong phần mềm. | Tài liệu liệt kê: 1) sửa các tham số động cơ; 2) sửa tham số vòng dòng điện; 3) sửa tham số vòng tốc độ nếu cài sai gây dao động; 4) nếu bộ servo hoạt động bất thường, thay bộ servo. |
| 2. Cáp encoder bị lão hóa, ăn mòn, đấu sai hoặc lỏng. | Kiểm tra có dùng cáp encoder của Inovance không; kiểm tra cáp có lão hóa, ăn mòn hoặc kết nối lỏng không. Tắt tín hiệu S-ON và quay trục động cơ bằng tay; quan sát **H0b.17h (Electrical angle – góc điện)** có thay đổi theo chuyển động trục không. | Hàn lại, siết chặt hoặc thay cáp encoder. |

## 6.31 E201.1 – Quá dòng pha U
*Trang PDF 42*

**Mô tả:** Dòng điện pha U được thu nhận cao hơn ngưỡng.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp động cơ tiếp xúc kém. | Kiểm tra cáp nguồn bộ servo và cáp động cơ tại các pha U, V, W có bị lỏng không. | Siết chặt các cáp bị lỏng hoặc mất kết nối. |
| 2. Cáp động cơ bị chạm đất. | Sau khi xác nhận cáp nguồn và cáp động cơ đã kết nối đúng, kiểm tra điện trở cách điện giữa phía U/V/W và dây PE có ở mức MΩ không. | Nếu cách điện động cơ kém, thay động cơ. |
| 3. Các dây U/V/W của động cơ bị ngắn mạch. | Ngắt cáp động cơ; kiểm tra ngắn mạch giữa các pha U/V/W và kiểm tra có ba via trong phần đấu dây không. | Đấu cáp động cơ đúng cách. |
| 4. Động cơ hư hỏng do quá nhiệt. | Ngắt cáp động cơ; đo điện trở giữa ba pha U, V, W và kiểm tra độ cân bằng. | Thay động cơ nếu điện trở giữa các pha không cân bằng. |

## 6.32 E201.2 – Quá dòng pha V
*Trang PDF 43*

**Mô tả:** Dòng điện pha V được thu nhận cao hơn ngưỡng.

Các nguyên nhân, cách xác nhận và giải pháp được tài liệu nêu giống E201.1:

1. **Cáp động cơ tiếp xúc kém:** kiểm tra cáp nguồn bộ servo và cáp động cơ ở U/V/W; siết chặt cáp lỏng hoặc mất kết nối.
2. **Cáp động cơ chạm đất:** kiểm tra điện trở cách điện giữa phía U/V/W và PE sau khi xác nhận đấu dây; nếu cách điện động cơ kém, thay động cơ.
3. **Các dây U/V/W ngắn mạch:** ngắt cáp động cơ, kiểm tra ngắn mạch giữa các pha và ba via; đấu dây lại đúng.
4. **Động cơ hư hỏng do quá nhiệt:** ngắt cáp động cơ, đo điện trở giữa U/V/W; thay động cơ nếu điện trở không cân bằng.

## 6.33 E201.4 – Quá dòng pha N
*Trang PDF 44*

**Mô tả:** Dòng điện chạy qua cực âm của mạch DC-AC cao bất thường.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Gain cài không phù hợp làm động cơ dao động. | Kiểm tra rung hoặc tiếng ồn lớn khi khởi động/vận hành; hoặc xem “Current feedback” trong phần mềm. | Điều chỉnh gain. |
| 2. Cáp encoder bị lão hóa, ăn mòn, đấu sai hoặc lỏng. | Kiểm tra có dùng cáp encoder của Inovance không; kiểm tra cáp có lão hóa, ăn mòn hoặc kết nối lỏng không. | Hàn lại, siết chặt hoặc thay cáp encoder. |

---

## Đối chiếu nguồn và tiến độ

- Nguồn: `cổng tải OEM Inovance (https://www.inovance.eu/south-korea/downloads)`
- Data Code: **19011908**
- Revision: **B00 (04/2023)**
- Phạm vi đã dịch: **trang PDF 1–44/93**.
- Phần tiếp theo: **trang PDF 45–59**, tiếp tục chương Fault Codes.

### Cảnh báo kỹ thuật khi áp dụng phần này

1. Các kiểm tra điện trở cách điện chỉ thực hiện khi đã cô lập nguồn, xác nhận hết điện và tháo tách động cơ/cáp khỏi bộ servo theo đúng quy trình. **Không dùng megohmmeter đo trực tiếp đầu ra U/V/W của bộ servo hoặc đo qua encoder/bo điện tử.**
2. Các kiểm tra STO liên quan trực tiếp đến chức năng an toàn. Không nối tắt, vô hiệu hóa hoặc giả lập tín hiệu STO để cho máy chạy.
3. Không tự nạp firmware MCU/FPGA, phần mềm mã hóa hoặc tham số model khi chưa có đúng file, đúng phiên bản và quy trình của Inovance.
4. Việc quay trục bằng tay chỉ thực hiện khi đã ngắt nguồn, giải phóng năng lượng nguy hiểm và bảo đảm cơ cấu máy không thể chuyển động gây tai nạn.
5. Các đề xuất “thay bộ servo/động cơ” trong tài liệu là hướng xử lý của hãng sau khi xác nhận nguyên nhân; không thay linh kiện chỉ dựa trên một mã lỗi đơn lẻ.


# 7. Mã lỗi – tiếp theo
*Trang PDF 45–59*

## 7.1 E201.4 – Quá dòng pha N (tiếp theo)
*Trang PDF 45*

**Nguyên nhân và xử lý bổ sung:**

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 3. Điện trở tái sinh bị quá dòng. | Kiểm tra điện trở tái sinh ngoài giữa các terminal **P⊕ và C** có điện trở quá nhỏ hoặc bị ngắn mạch không. | Thay bằng điện trở tái sinh có giá trị điện trở phù hợp và đấu dây lại. |
| 4. Quá dòng do dòng hãm chồng lên dòng pha. | Kiểm tra truyền động có tăng tốc đột ngột trong lúc hãm không. Dùng phần mềm commissioning Inovance kiểm tra phản hồi điện áp có vượt ngưỡng nhả không và lệnh mô-men có tăng đột ngột không. | Tăng thời gian tăng/giảm tốc. |
| 5. Bộ servo bị lỗi. | Tắt S-ON, quay trục động cơ bằng tay và kiểm tra **H0b.17 (Electrical angle)** có thay đổi theo góc quay không. Ngắt cáp động cơ, tắt/bật nguồn bộ servo; nếu lỗi vẫn còn. | Thay bộ servo. |

## 7.2 E208.2 – Quá thời gian truyền thông encoder
*Trang PDF 45*

**Mô tả:** Không nhận được dữ liệu do encoder gửi về một cách bình thường. Bộ servo không nhận được dữ liệu phản hồi encoder trong ba chu kỳ liên tiếp.

**Nguyên nhân có thể:**
- Cáp encoder đấu không đúng.
- Cáp encoder kết nối lỏng.
- Cáp encoder quá dài.
- Truyền thông encoder bị nhiễu.
- Encoder bị lỗi.

**Cách xác nhận:** Kiểm tra **bit 12 của H0b.30**. Kiểm tra đường cáp encoder, chiều dài cáp, đầu nối và ảnh hưởng nhiễu.

**Giải pháp theo tài liệu:**
1. Kiểm tra model động cơ có đúng không.
2. Kiểm tra cáp encoder có đúng loại không.
3. Kiểm tra phiên bản encoder tại **H00.04** đã được cài đúng chưa.
4. Nếu bộ servo hoạt động bất thường, thay bộ servo.

## 7.3 E208.4 – Quá thời gian vận hành vòng dòng điện FPGA
*Trang PDF 45–46*

**Mô tả:** Thời gian vận hành vòng dòng điện vượt ngưỡng thời gian cho phép.

- **Nguyên nhân:** FPGA vận hành quá thời gian.
- **Cách xác nhận:** Kiểm tra mã lỗi nội bộ tại **H0b.45**. Giá trị **4208** biểu thị vòng dòng điện vận hành quá thời gian.
- **Giải pháp:** Vô hiệu hóa một số chức năng không cần thiết để giảm tải vận hành của vòng dòng điện, theo đúng cấu hình được nhà sản xuất hỗ trợ.

## 7.4 E210.0 – Đầu ra bị ngắn mạch xuống đất
*Trang PDF 46*

**Mô tả:** Trong quá trình tự kiểm tra khi cấp nguồn, bộ servo phát hiện dòng điện pha động cơ hoặc điện áp bus bất thường:
- Điện áp bus DC vượt ngưỡng xả.
- Dòng điện pha U của bộ servo SIZE C/D/E lớn hơn giá trị đặt.
- Xảy ra quá dòng pha P và pha N ở bộ servo SIZE A và B.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp nguồn đầu ra bộ servo U/V/W bị chạm đất. | Ngắt cáp động cơ; đo/kiểm tra cáp đầu ra U/V/W của bộ servo có bị ngắn mạch xuống PE không. | Đấu nối lại hoặc thay cáp nguồn đầu ra bộ servo. |
| 2. Động cơ bị chạm đất. | Sau khi xác nhận cáp nguồn và cáp động cơ đấu đúng, kiểm tra điện trở cách điện giữa phía U/V/W và PE có ở mức MΩ không. | Thay động cơ. |
| 3. Bộ servo bị lỗi. | Ngắt cáp nguồn khỏi bộ servo; tắt/bật nguồn nhiều lần nhưng lỗi vẫn còn. | Thay bộ servo. |
| 4. Tốc độ động cơ quá cao trong khi phát hiện chạm đất theo pha. | Kiểm tra khi cấp nguồn động cơ có đang ở trạng thái phát điện không. | Giảm tốc độ động cơ. |
| 5. Điện áp xả thấp hơn điện áp bus. | Kiểm tra giá trị ngưỡng xả **H01.41** và điện áp bus **H0b.26**. Chức năng xả được kích hoạt khi điện áp bus vượt ngưỡng xả; điều này có thể làm phát sinh E210.0 lúc cấp nguồn. | 1) Đo điện áp bus thực tế và so sánh với H0b.26; 2) kiểm tra H01.41; 3) kiểm tra điện áp nguồn đầu vào. |

## 7.5 E234.0 – Động cơ mất kiểm soát tốc độ (Runaway)
*Trang PDF 46–48*

**Mô tả:**
- Ở chế độ điều khiển mô-men, chiều lệnh mô-men ngược với chiều phản hồi tốc độ.
- Ở chế độ điều khiển vị trí hoặc tốc độ, chiều phản hồi tốc độ ngược với chiều lệnh tốc độ.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp U/V/W đấu sai thứ tự pha. | Kiểm tra cáp nguồn bộ servo đã được đấu đúng thứ tự pha ở cả hai đầu chưa. | Đấu cáp U/V/W đúng thứ tự pha. |
| 2. Quá trình xác định pha ban đầu của rotor bị lỗi do tín hiệu nhiễu khi cấp nguồn. | Thứ tự pha U/V/W đúng nhưng Er.234 xuất hiện khi bộ servo được Enable. | Tắt nguồn rồi cấp nguồn lại. |
| 3. Model encoder sai hoặc encoder đấu dây không đúng. | Đối chiếu nhãn bộ servo và động cơ, xác nhận đúng bộ servo Inovance SV660N và động cơ encoder 23-bit. | Dùng bộ servo và động cơ tương thích. Với SV660N và động cơ encoder 23-bit, đặt **H00.00 = 14101**. Kiểm tra lại model động cơ, loại encoder và kết nối cáp encoder. |
| 4. Cáp encoder bị lão hóa, ăn mòn, đấu sai hoặc lỏng. | Kiểm tra cáp encoder Inovance có được sử dụng không; kiểm tra cáp có lão hóa, ăn mòn hoặc lỏng không. Tắt S-ON, quay trục bằng tay và quan sát **H0b.10 (Electrical angle)** có thay đổi không. | Hàn lại, siết chặt hoặc thay cáp encoder. |
| 5. Tải trọng trọng lực quá lớn trong ứng dụng trục đứng. | Kiểm tra tải trên trục đứng; điều chỉnh tham số phanh **H02.09…H02.12** và kiểm tra lỗi có được khắc phục không. | Giảm tải trục đứng, tăng mức stiffness hoặc ẩn lỗi chỉ khi việc đó không ảnh hưởng đến tính năng an toàn và vận hành bình thường. |
| 6. Cài đặt tham số không phù hợp làm rung quá mức. | Kiểm tra mức stiffness có được đặt quá cao, gây rung quá mức không. | Đặt mức stiffness phù hợp để tránh rung quá mức. |

> **Ghi chú trong tài liệu gốc:** Có câu hướng dẫn đặt **H0A.12 = 0** để ẩn lỗi runaway trong ứng dụng động cơ kéo trục đứng hoặc bị tải kéo ngược. Đây là thao tác che/ẩn lỗi, không phải sửa nguyên nhân. Không áp dụng nếu chưa đánh giá rủi ro và không được phép làm suy giảm bảo vệ an toàn.

## 7.6 E320.0 – Điện trở tái sinh quá tải
*Trang PDF 48*

**Mô tả:** Điện trở tái sinh bị quá tải.

- **Nguyên nhân:** Nhiệt tích lũy của điện trở tái sinh vượt quá khả năng chịu nhiệt tối đa của điện trở.
- **Cách xác nhận:** Kiểm tra **H0b.67** có vượt 100% không.
- **Giải pháp theo tài liệu:**
  1. Kiểm tra có dòng xả lớn do điện áp bus cao không.
  2. Bảo đảm động cơ không bị tải kéo chạy ngược.
  3. Thay bộ servo nếu xác định bộ servo bị lỗi.

## 7.7 E400.0 – Quá áp mạch chính
*Trang PDF 48–51*

**Mô tả:** Điện áp bus DC giữa **P⊕ và N⊖** vượt ngưỡng quá áp.

| Loại bộ servo | Điện áp bình thường | Ngưỡng được ghi trong tài liệu |
|---|---:|---:|
| 220 V | 310 V | 420 V |
| 380 V | 540 V | 760 V |

> **Lưu ý về bản gốc:** Dòng mô tả mức 420 V/760 V trong tài liệu tiếng Anh dùng cụm “undervoltage level”, không khớp với tên lỗi E400.0 là quá áp. Bản dịch ghi đây là ngưỡng được nêu trong tài liệu, không tự coi đó là thông số đã được xác minh độc lập.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Điện áp đầu vào mạch chính quá cao. | Kiểm tra thông số nguồn đầu vào và đo điện áp tại cáp R/S/T phía bộ servo. Loại 220 V: 220–240 V, sai lệch ±10% (198–264 V). Loại 380 V: 380–440 V, sai lệch ±10% (342–484 V). | Thay hoặc điều chỉnh nguồn cấp theo phạm vi quy định. |
| 2. Nguồn cấp không ổn định hoặc bị ảnh hưởng bởi sét. | Kiểm tra nguồn có không ổn định, bị ảnh hưởng bởi sét hoặc nằm ngoài dải quy định không. | Lắp thiết bị chống xung phù hợp; sau đó cấp lại nguồn mạch chính và mạch điều khiển. Nếu lỗi vẫn còn, thay bộ servo. |
| 3. Điện trở tái sinh bị lỗi. | Nếu dùng điện trở tích hợp (**H02.25 = 0**), kiểm tra P⊕ và D có được nối cầu không; nếu có, đo điện trở giữa C và D. Nếu dùng điện trở ngoài (**H02.25 = 1 hoặc 2**), đo điện trở ngoài giữa P⊕ và C. Đối chiếu mục “Specifications of the regenerative resistor” trong Commissioning Guide. | Nếu điện trở có giá trị vô cùng, điện trở tái sinh có thể bị đứt bên trong. Nếu dùng điện trở tích hợp, chuyển sang điện trở ngoài phù hợp và tháo cầu nối P⊕–D. Điện trở ngoài phải có điện trở tương đương và công suất bằng hoặc lớn hơn điện trở tích hợp. Nếu dùng điện trở ngoài, đấu điện trở mới giữa P⊕ và C. Cài **H02.26** (công suất điện trở tái sinh ngoài) và **H02.27** (điện trở ngoài) theo đúng thông số linh kiện. |
| 4. Điện trở ngoài quá lớn, khiến khả năng hấp thụ năng lượng hãm không đủ. | Đo điện trở ngoài giữa P⊕ và C, so sánh với giá trị khuyến nghị. | Thay điện trở có giá trị phù hợp, đấu giữa P⊕ và C; cài H02.26 và H02.27 theo thông số thực tế. |
| 5. Động cơ tăng/giảm tốc đột ngột, năng lượng hãm cực đại vượt khả năng hấp thụ. | Kiểm tra thời gian tăng/giảm tốc. Đo điện áp bus DC giữa P⊕ và N⊖; xem điện áp có vượt giá trị lỗi trong giai đoạn giảm tốc không. | Sau khi xác nhận điện áp đầu vào mạch chính nằm trong phạm vi quy định, tăng thời gian tăng/giảm tốc nếu điều kiện vận hành cho phép. |
| 6. Giá trị lấy mẫu điện áp bus sai lệch lớn so với giá trị đo thực tế. | Kiểm tra **H0b.26 (Bus voltage)**: tài liệu nêu loại 220 V khi H0b.26 > 420 V; loại 380 V khi H0b.26 > 760 V. Đo điện áp bus giữa P⊕ và N⊖ để so sánh với H0b.26. | Liên hệ Inovance để được hỗ trợ kỹ thuật. |
| 7. Bộ servo bị lỗi. | Tắt/bật nguồn mạch chính nhiều lần; nếu lỗi vẫn còn. | Thay bộ servo. |

## 7.8 E410.0 – Thấp áp mạch chính
*Trang PDF 51–52*

**Mô tả:** Điện áp bus DC giữa **P⊕ và N⊖** thấp hơn ngưỡng thấp áp.

| Loại bộ servo | Điện áp bình thường | Ngưỡng lỗi thấp áp |
|---|---:|---:|
| 220 V | 310 V | 200 V (model S5R5: 180 V) |
| 380 V | 540 V | 380 V |

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Nguồn mạch chính không ổn định hoặc mất nguồn. | Kiểm tra thông số nguồn và đo điện áp đầu vào tại phía nguồn của cáp R/S/T phía bộ servo. Đối chiếu dải điện áp 220–240 V (loại 220 V) hoặc 380–440 V (loại 380 V), sai lệch ±10%. Đo điện áp cả ba pha. | Tăng công suất nguồn cấp. |
| 2. Mất điện tức thời. | Theo dõi điện áp nguồn. | Tăng công suất nguồn cấp. |
| 3. Điện áp nguồn giảm khi máy đang chạy. | Kiểm tra nguồn mạch chính có đang cấp cho thiết bị khác làm thiếu công suất và sụt áp không. | Tăng công suất nguồn cấp. |
| 4. Bộ servo ba pha được cấp bằng nguồn một pha, gây mất pha. | Kiểm tra đấu dây mạch chính và việc ẩn phát hiện mất pha (**H0A.00**). | Thay cáp và đấu đúng ba pha R/S/T. |
| 5. Bộ servo bị lỗi. | Kiểm tra **H0b.26 (Bus voltage)**: loại 220 V khi H0b.26 < 200 V; loại 380 V khi H0b.26 < 380 V. Nếu lỗi vẫn còn sau khi tắt/bật nguồn mạch chính nhiều lần. | Thay bộ servo. |

## 7.9 E410.1 – Mất điện mạch chính
*Trang PDF 52–53*

**Mô tả:** Xảy ra mất pha ở bộ servo ba pha; nguồn cấp bị ngắt trong quá trình vận hành.

**Cách xác nhận:**
- Kiểm tra thông số nguồn và đo điện áp đầu vào phía R/S/T của bộ servo.
- Loại 220 V: 220–240 V, sai lệch ±10%; loại 380 V: 380–440 V, sai lệch ±10%.
- Đo điện áp cả ba pha.
- Theo dõi nguồn cấp để xác định có thiết bị khác dùng chung nguồn gây thiếu công suất/sụt áp không.
- Kiểm tra giá trị điện áp bus **200B.1Bh (Bus voltage)** theo ngưỡng tài liệu nêu: bộ 220 V, H0b.27h < 200 V; bộ 380 V, H0b.27h < 380 V.

**Giải pháp theo tài liệu:**
- Tăng công suất nguồn cấp.
- Nếu lỗi vẫn còn sau nhiều chu kỳ tắt/bật mạch chính, thay bộ servo.
- Kiểm tra đấu dây mạch chính; thay cáp và đấu đúng các dây ba pha **R/S/T hoặc L1/L2/L3**.

## 7.10 E420.0 – Mất pha mạch chính
*Trang PDF 53–54*

**Mô tả:** Xảy ra mất pha ở bộ servo ba pha.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp đầu vào ba pha đấu không đúng. | Kiểm tra cáp giữa phía nguồn và các terminal đầu vào mạch chính R/S/T của bộ servo có tốt và được siết chắc không. | Thay cáp và đấu lại đúng các dây mạch chính. |
| 2. Dùng nguồn một pha cho bộ servo ba pha. | Kiểm tra thông số nguồn và đo điện áp đầu vào mạch chính. | Bộ servo 0,75 kW (**H01.10 = 5**) có thể dùng nguồn một pha. Chỉ khi điện áp đầu vào đáp ứng thông số, tài liệu mới cho phép đặt **H0A.00 = 2** (không phát cảnh báo/lỗi mất pha). |
| 3. Nguồn ba pha mất cân bằng hoặc điện áp các pha quá thấp. | Đo điện áp cả ba pha. Loại 220 V: 220–240 V, sai lệch ±10% (198–264 V). Loại 380 V: 380–440 V, sai lệch ±10% (342–484 V). | Nếu điện áp đạt chuẩn, tài liệu nêu có thể đặt H0A.00 = 2 để không phát cảnh báo/lỗi mất pha. Nếu điện áp ngoài dải, thay hoặc điều chỉnh nguồn cấp. |

> Không đặt H0A.00 = 2 chỉ để xóa lỗi khi chưa xác nhận đúng model 0,75 kW và điều kiện nguồn theo tài liệu. Không dùng cài đặt này để che giấu mất pha thực tế.

## 7.11 E430.0 – Thấp áp nguồn mạch điều khiển
*Trang PDF 54–55*

**Mô tả:** Điện áp nguồn điều khiển của bộ servo SIZE C/D/E thấp hơn giá trị lỗi.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Nguồn điều khiển của bộ servo SIZE C/D/E không ổn định hoặc bị mất. | Kiểm tra thông số nguồn và đo điện áp đầu vào mạch chính: loại 220 V là 220–240 V, sai lệch ±10% (198–264 V); loại 380 V là 380–440 V, sai lệch ±10% (342–484 V). Đo cả ba pha. | Tăng công suất nguồn cấp. |
| 2. Nguồn điều khiển của bộ servo SIZE C/D/E tiếp xúc kém. | Kiểm tra cáp mạch điều khiển có đấu đúng không; đo điện áp trên cáp **L1C, L2C** và đối chiếu dải quy định. | Đấu lại hoặc thay cáp. |

## 7.12 E500.0 – Động cơ quá tốc
*Trang PDF 55–56*

**Mô tả:** Tốc độ thực tế của động cơ vượt ngưỡng quá tốc.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Thứ tự pha cáp động cơ sai. | Kiểm tra cáp nguồn bộ servo đã được đấu đúng thứ tự pha ở cả hai đầu chưa. | Đấu đúng thứ tự pha U/V/W. |
| 2. Cài đặt H0A.08 không phù hợp. | Kiểm tra ngưỡng quá tốc có thấp hơn tốc độ tối đa cần dùng không. Tài liệu nêu: nếu **H0A.08 = 0**, ngưỡng = 1,2 × tốc độ tối đa động cơ; nếu **H0A.08 ≠ 0** và nhỏ hơn 1,2 × tốc độ tối đa, ngưỡng lấy theo H0A.08. | Cài lại ngưỡng quá tốc theo yêu cầu cơ khí. |
| 3. Lệnh tham chiếu đầu vào vượt ngưỡng quá tốc. | Kiểm tra tốc độ tương ứng với lệnh tham chiếu có vượt ngưỡng không. Với CSP, kiểm tra tỷ số gear **6091.01h/6091.02h** và mức tăng vị trí trong một chu kỳ đồng bộ. Với PP, kiểm tra tỷ số gear và **6081h (Profile velocity)**. Với HM, kiểm tra tỷ số gear và **6099.01h/6099.02h**. Với PV/CSV, kiểm tra tốc độ mục tiêu **60FFh**, giới hạn tốc độ **H06.06…H06.09** và tốc độ profile tối đa **607Fh**. Với điều khiển mô-men, kiểm tra giới hạn tốc độ **H07.17**. | **CSP:** giảm mức tăng tham chiếu vị trí mỗi chu kỳ đồng bộ; bộ điều khiển chủ phải bao phủ đường dốc vị trí khi tạo tham chiếu. **PP:** giảm 6081h hoặc tăng thời gian tăng/giảm tốc 6083h/6084h. **HM:** giảm 6099.01h/6099.02h hoặc tăng đường dốc tăng/giảm tốc 609Ah. Giảm tỷ số gear theo điều kiện thực tế. **Điều khiển tốc độ:** giảm tốc độ mục tiêu, giới hạn tốc độ và tỷ số gear; ở PV tăng đường dốc 6083h/6084h; ở CSV bộ điều khiển chủ phải bao phủ đường dốc tốc độ. **Điều khiển mô-men:** đặt giới hạn tốc độ thấp hơn ngưỡng quá tốc. |
| 4. Tốc độ động cơ vượt lố. | Dùng phần mềm kiểm tra phản hồi tốc độ có vượt ngưỡng quá tốc không. | Điều chỉnh gain hoặc điều kiện vận hành cơ khí. |
| 5. Bộ servo bị lỗi. | Tắt/bật nguồn bộ servo; nếu lỗi vẫn còn. | Thay bộ servo. |

## 7.13 E500.1 – Tràn giá trị phản hồi tốc độ
*Trang PDF 56–57*

**Mô tả:** Phép đo tốc độ của FPGA bị tràn.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Tốc độ nội bộ FPGA bị tràn. | Kiểm tra cáp nguồn bộ servo đã đấu đúng thứ tự pha ở cả hai đầu chưa. | Đấu đúng thứ tự pha U/V/W. |
| 2. Tốc độ động cơ vượt lố. | Dùng phần mềm kiểm tra phản hồi tốc độ có vượt ngưỡng quá tốc không. | Điều chỉnh gain hoặc điều kiện vận hành cơ khí. |

## 7.14 E500.2 – Lỗi phản hồi tốc độ 2
*Trang PDF 57*

**Mô tả:** MCU phát hiện mức tăng phản hồi vị trí nhận từ FPGA quá lớn.

- **Nguyên nhân:** Truyền thông giữa các bo mạch bên trong bộ servo bị lỗi.
- **Cách xác nhận:** Tắt/bật nguồn nhiều lần; nếu cảnh báo vẫn còn.
- **Giải pháp:** Thay bộ servo.

## 7.15 E602.0 – Tự động chỉnh góc thất bại
*Trang PDF 57*

**Mô tả:** Phản hồi encoder xuất hiện rung bất thường trong quá trình tự động chỉnh góc.

- **Nguyên nhân:** Dữ liệu phản hồi từ encoder bất thường.
- **Cách xác nhận:** Kiểm tra truyền thông encoder có bị nhiễu không.
- **Giải pháp:** Kiểm tra và sửa đấu dây encoder.

## 7.16 E602.2 – Đảo thứ tự pha U/V/W
*Trang PDF 57*

**Mô tả:** Phát hiện thứ tự pha U/V/W sai trong quá trình tự động chỉnh góc.

- **Nguyên nhân:** Đấu dây U/V/W không đúng.
- **Cách xác nhận:** Kiểm tra thứ tự pha U/V/W của động cơ.
- **Giải pháp theo tài liệu:** Đổi chéo hai trong ba dây U/V/W rồi thực hiện lại auto-tuning. Chỉ thao tác sau khi đã cô lập nguồn và đối chiếu đúng sơ đồ đấu dây của model; không đổi dây khi thiết bị đang có điện.

## 7.17 E605.0 – Tốc độ quá cao khi bật S-ON
*Trang PDF 57*

**Mô tả:** Khi bật bộ servo SIZE A/B, tốc độ động cơ vượt tốc độ định mức.

- **Nguyên nhân:** Bộ servo được Enable khi động cơ vẫn đang quay.
- **Cách xác nhận:** Kiểm tra bộ servo có được Enable khi động cơ đang được truyền động hay không.
- **Giải pháp:** Chỉ Enable bộ servo khi động cơ đã dừng hẳn.

## 7.18 E620.0 – Động cơ quá tải
*Trang PDF 58–59*

**Mô tả:** Nhiệt tích lũy của động cơ đạt ngưỡng lỗi.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp động cơ và cáp encoder đấu không đúng hoặc tiếp xúc kém. | Kiểm tra đấu dây giữa bộ servo, động cơ và encoder theo đúng sơ đồ. | Đấu dây đúng sơ đồ; hãng khuyến nghị dùng cáp Inovance. Nếu dùng cáp đặt riêng, phải chế tạo và đấu theo hướng dẫn. |
| 2. Tải quá nặng, mô-men hiệu dụng động cơ liên tục vượt mô-men định mức. | Kiểm tra đặc tính quá tải của bộ servo/động cơ; xem tỷ lệ tải trung bình **H0b.12** có liên tục vượt 100,0% không. | Dùng bộ servo công suất lớn hơn và động cơ tương ứng; hoặc giảm tải, tăng thời gian tăng/giảm tốc. |
| 3. Tăng/giảm tốc quá thường xuyên hoặc quán tính tải quá lớn. | Tính tỷ số quán tính cơ khí hoặc thực hiện auto-tuning quán tính; kiểm tra **H08.00 (Load inertia ratio)** và chu kỳ vận hành riêng khi động cơ chạy theo chu kỳ. | Tăng thời gian tăng/giảm tốc trong chu kỳ vận hành riêng. |
| 4. Gain không phù hợp hoặc mức stiffness quá cao. | Kiểm tra động cơ có rung hoặc phát tiếng ồn bất thường khi chạy không. | Điều chỉnh lại gain. |
| 5. Cài sai model bộ servo hoặc động cơ. | Kiểm tra nhãn bộ servo; kiểm tra model động cơ **H00.00** và model bộ servo **H01.10** được lưu trong encoder bus. Tham khảo “Servo Drive Model and Nameplate” trong Hardware Guide. | Cài đúng model bộ servo H01.10 và model động cơ. |
| 6. Động cơ bị kẹt do nguyên nhân cơ khí, dẫn đến quá tải khi vận hành. | Dùng phần mềm hoặc keypad kiểm tra tham chiếu và tốc độ động cơ **H0b.00**. Theo chế độ: vị trí **H0b.13** (Position reference counter); tốc độ **H0b.01** (Speed reference); mô-men **H0b.02** (Internal torque reference). Kiểm tra trường hợp tham chiếu khác 0 nhưng tốc độ động cơ bằng 0 rpm. | Loại bỏ nguyên nhân cơ khí. |
| 7. Bộ servo bị lỗi. | Tắt/bật nguồn bộ servo; nếu lỗi vẫn còn. | Thay bộ servo. |

**Chú ý của tài liệu:** Khi E620.0 xuất hiện, dừng bộ servo ít nhất **30 giây** trước khi thực hiện thao tác tiếp theo.

## 7.19 E630.0 – Bảo vệ quá nhiệt khi động cơ bị kẹt
*Trang PDF 59 – phần mô tả và hai nguyên nhân đầu; nội dung tiếp tục ở trang sau*

**Mô tả:** Tốc độ thực tế của động cơ thấp hơn **10 rpm**, nhưng lệnh mô-men đạt giới hạn và trạng thái này kéo dài trong khoảng thời gian được xác định bởi **H0A.32**.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Mất pha đầu ra U/V/W, đứt dây hoặc sai thứ tự pha tại bộ servo. | Chạy thử động cơ không tải; kiểm tra kết nối cáp và thứ tự pha. | Đấu lại cáp theo đúng sơ đồ hoặc thay cáp. |
| 2. Tham số động cơ không đúng, đặc biệt là số cặp cực; chưa thực hiện angle auto-tuning. | Xem nhóm H00 để kiểm tra số cặp cực. Thực hiện angle auto-tuning nhiều lần và kiểm tra giá trị **H00.28** có nhất quán giữa các lần hay không. | Sửa các giá trị tham số động cơ. |

---

## Đối chiếu nguồn và tiến độ

- Nguồn: `cổng tải OEM Inovance (https://www.inovance.eu/south-korea/downloads)`
- Data Code: **19011908**
- Revision: **B00 (04/2023)**
- Phạm vi đã dịch: **trang PDF 1–59/93**.
- Phần tiếp theo: **trang PDF 60–74**, tiếp tục chương Fault Codes.

### Cảnh báo kỹ thuật bổ sung

1. Với E210.0, E400.0, E410.0, E410.1 và E420.0, phải đo điện áp theo đúng cấp điện áp và sơ đồ của model. Không suy luận chỉ từ mã lỗi.
2. Điện trở tái sinh và bus DC có thể còn điện áp nguy hiểm sau khi ngắt nguồn. Chờ thời gian xả theo tài liệu phần cứng, xác nhận điện áp đã về mức an toàn trước khi chạm vào terminal.
3. Không ẩn E234.0 (runaway) hoặc vô hiệu hóa phát hiện mất pha chỉ để máy chạy lại. Chỉ thay đổi tham số bảo vệ khi đúng model, đúng điều kiện hãng cho phép và đã đánh giá đầy đủ rủi ro.
4. Không đổi thứ tự pha U/V/W, không tháo/đấu cáp động cơ hoặc encoder khi bộ servo đang có điện.


# 8. Mã lỗi – tiếp theo
*Trang PDF 60–74*

## 8.1 E630.0 – Bảo vệ quá nhiệt khi động cơ bị kẹt (tiếp theo)
*Trang PDF 60*

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 3. Nhiễu truyền thông lệnh. | Kiểm tra lệnh gửi từ bộ điều khiển chủ có bị rung/gián đoạn không; kiểm tra truyền thông EtherCAT có bị nhiễu không. | Kiểm tra đường truyền thông giữa bộ điều khiển chủ và bộ servo có bị nhiễu không. |
| 4. Động cơ bị kẹt do nguyên nhân cơ khí. | Dùng phần mềm hoặc keypad kiểm tra tham chiếu và tốc độ động cơ **H0b.00**. Theo chế độ: vị trí **H0b.13**; tốc độ **H0b.01**; mô-men **H0b.02**. Kiểm tra tham chiếu khác 0 nhưng tốc độ bằng 0 rpm; kiểm tra dạng sóng phản hồi dòng điện/lệnh mô-men. | Kiểm tra các bộ phận cơ khí có bị kẹt hoặc lệch tâm không; loại bỏ nguyên nhân cơ khí. |

**Nhắc lại ghi chú của hãng:** Khi E620.0 xuất hiện, dừng bộ servo ít nhất 30 giây trước khi thao tác tiếp theo.

## 8.2 E640.0 – Quá nhiệt mối nối IGBT
*Trang PDF 60–61*

**Mô tả:** Nhiệt độ IGBT đạt ngưỡng lỗi được xác định bởi **H0A.18**.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Nhiệt độ môi trường quá cao. | Đo nhiệt độ môi trường; xem lịch sử lỗi bằng cách đặt **H0b.33** và đọc **H0b.34** để kiểm tra có lỗi/cảnh báo quá tải E620.0, E630.0, E650.0, E909.0, E920.0 hoặc E922.0 không. | Cải thiện làm mát bộ servo để giảm nhiệt độ môi trường. |
| 2. Bộ servo bị khởi động lại nhiều lần để reset lỗi quá tải. | Xem lịch sử lỗi H0b.33/H0b.34 để kiểm tra các lỗi/cảnh báo quá tải nêu trên. | Thay đổi phương pháp reset lỗi. Sau khi quá tải, chờ 30 giây rồi mới reset. Tăng công suất bộ servo và động cơ; tăng thời gian tăng/giảm tốc và giảm tải. |
| 3. Quạt bị hỏng. | Kiểm tra quạt có hoạt động bình thường khi máy chạy không. | Thay bộ servo. |
| 4. Lắp bộ servo sai hướng hoặc khoảng hở giữa các bộ servo không phù hợp. | Kiểm tra vị trí lắp đặt bộ servo. | Lắp đặt theo đúng yêu cầu. |
| 5. Bộ servo bị lỗi. | Tắt nguồn 5 phút rồi cấp nguồn lại; nếu lỗi vẫn còn. | Thay bộ servo. |

## 8.3 E640.1 – Quá nhiệt diode hồi tiếp (Flywheel diode)
*Trang PDF 61–62*

**Mô tả:** Nhiệt độ diode hồi tiếp đạt ngưỡng lỗi được xác định bởi **H0A.18**.

Các nguyên nhân, cách xác nhận và giải pháp giống nhóm xử lý quá nhiệt E640.0:
- **Nhiệt độ môi trường quá cao:** đo nhiệt độ môi trường; kiểm tra lịch sử lỗi H0b.33/H0b.34. Cải thiện điều kiện làm mát.
- **Reset lỗi quá tải nhiều lần:** kiểm tra các lỗi E620.0, E630.0, E650.0, E909.0, E920.0, E922.0. Sau khi quá tải, chờ 30 giây trước khi reset; cân nhắc công suất bộ servo/động cơ, thời gian tăng/giảm tốc và tải.
- **Quạt hỏng:** kiểm tra hoạt động của quạt; giải pháp theo tài liệu là thay bộ servo.
- **Lắp đặt sai hướng hoặc khoảng hở không đúng:** lắp bộ servo theo yêu cầu.
- **Bộ servo bị lỗi:** nếu lỗi còn sau khi tắt nguồn 5 phút rồi bật lại, thay bộ servo.

## 8.4 E650.0 – Quá nhiệt bộ tản nhiệt
*Trang PDF 62–63*

**Mô tả:** Nhiệt độ module công suất của bộ servo cao hơn ngưỡng quá nhiệt.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Nhiệt độ môi trường quá cao. | Đo nhiệt độ môi trường. | Cải thiện điều kiện làm mát bộ servo để hạ nhiệt độ môi trường. |
| 2. Bộ servo bị khởi động lại nhiều lần để reset lỗi quá tải. | Xem nhật ký lỗi bằng **H0b.33/H0b.34**; kiểm tra có các lỗi/cảnh báo quá tải E620.0, E630.0, E650.5, E909.0, E920.0 hoặc E922.0 không. | Thay đổi phương pháp reset lỗi; sau khi quá tải, chờ 30 giây rồi mới reset. Tăng công suất bộ servo và động cơ, tăng thời gian tăng/giảm tốc và giảm tải. |
| 3. Quạt bị hỏng. | Kiểm tra quạt có hoạt động bình thường khi máy chạy không. | Thay bộ servo. |
| 4. Lắp bộ servo sai hướng hoặc khoảng hở giữa các bộ servo không phù hợp. | Kiểm tra việc lắp đặt. | Lắp bộ servo theo đúng yêu cầu. |
| 5. Bộ servo bị lỗi. | Tắt nguồn 5 phút rồi cấp nguồn lại; nếu lỗi vẫn còn. | Thay bộ servo. |

**Ghi chú của tài liệu:** Khi E620.0 xuất hiện, dừng bộ servo ít nhất 30 giây trước khi thao tác tiếp.

## 8.5 E660.0 – Nhiệt độ động cơ quá cao
*Trang PDF 63*

**Mô tả:** Nhiệt độ của động cơ làm mát bằng không khí quá cao.

- **Nguyên nhân:** Nhiệt độ động cơ làm mát bằng không khí quá cao.
- **Cách xác nhận:** Đo và kiểm tra nhiệt độ động cơ.
- **Giải pháp:** Để động cơ nguội xuống.

## 8.6 E661.0 – STune thất bại
*Trang PDF 63–64*

**Mô tả:** Trong quá trình điều chỉnh, gain giảm xuống giới hạn dưới.

Tài liệu nêu các giới hạn khi ETune:
- Gain vòng vị trí < **5**.
- Gain vòng tốc độ < **5**.
- Gain vòng model < **10**.

**Cách xác nhận:** Kiểm tra hệ thống có triệt được cộng hưởng rung không. Biên độ dao động mô-men có vượt giá trị đặt **H09.11** không.

**Giải pháp theo tài liệu:**
1. Cài notch filter thủ công.
2. Thay đổi tỷ số electronic gear để cải thiện độ phân giải lệnh; tăng hằng số thời gian bộ lọc lệnh trong giao diện cấu hình tham số.
3. Kiểm tra máy có dao động tuần hoàn không.
4. Đặt **H09.58 = 1** để xóa các tham số ức chế cộng hưởng, sau đó thực hiện lại STune.

## 8.7 E662.0 – ETune thất bại
*Trang PDF 64–65*

**Mô tả:** Cần kiểm tra hiện tượng cộng hưởng xuất hiện trong quá trình ETune có phải không thể triệt được hay không.

- **Cách xác nhận:** Kiểm tra có tiếng ồn bất thường hoặc dao động mô-men trong quá trình vận hành không.
- **Giải pháp theo tài liệu:**
  1. Nếu không thể tự động triệt rung, cài notch filter thủ công.
  2. Thay đổi tỷ số electronic gear để cải thiện độ phân giải lệnh; tăng hằng số thời gian bộ lọc lệnh trong giao diện cấu hình tham số.
  3. Tăng giá trị **H09.11** ở mức phù hợp.
  4. Kiểm tra máy có dao động tuần hoàn không.
  5. Kiểm tra ngưỡng định vị có đặt quá thấp không; tăng thời gian tăng/giảm tốc của lệnh tham chiếu.

## 8.8 E664.0 – Cộng hưởng quá mạnh
*Trang PDF 65*

**Mô tả:** Hệ thống servo xuất hiện cộng hưởng và biên độ dao động mô-men lớn hơn ngưỡng **H09.54**.

**Cách xác nhận:** Kiểm tra có tiếng ồn bất thường hoặc dao động mô-men trong khi vận hành không.

**Giải pháp theo tài liệu:**
1. Kiểm tra tỷ số quán tính hoặc các tham số gain vòng điều khiển đã được đặt đúng chưa.
2. Kiểm tra các tham số cộng hưởng đã được cài đúng chưa.
3. Tăng giá trị **H09.54**, hoặc đặt **H09.54 = 0** để vô hiệu hóa chức năng này.

> Đặt H09.54 = 0 là vô hiệu hóa chức năng giám sát/ức chế liên quan theo mô tả của tài liệu, không phải khắc phục nguyên nhân cộng hưởng. Không tắt chức năng nếu chưa đánh giá ảnh hưởng đến máy và chất lượng điều khiển.

## 8.9 E731.0 – Lỗi pin encoder
*Trang PDF 65–66*

**Mô tả:** Điện áp pin của encoder tuyệt đối thấp hơn **2,9 V**.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Pin không được kết nối khi tắt nguồn. | Kiểm tra pin có được kết nối trong thời gian mất nguồn không. | Đặt **H0d.20 = 1** để xóa lỗi. |
| 2. Điện áp pin encoder quá thấp. | Đo điện áp pin. | Dùng pin mới có điện áp phù hợp. |

## 8.10 E733.0 – Lỗi đếm nhiều vòng encoder
*Trang PDF 66*

**Mô tả:** Xảy ra lỗi đếm nhiều vòng của encoder.

- **Nguyên nhân:** Encoder bị lỗi.
- **Cách xác nhận:** Đặt **H0d.20 = 2** để xóa lỗi; nếu E733.0 vẫn xuất hiện sau khi khởi động lại.
- **Giải pháp:** Thay động cơ.

## 8.11 E735.0 – Tràn bộ đếm nhiều vòng encoder
*Trang PDF 66*

**Mô tả:** Bộ đếm nhiều vòng của encoder tuyệt đối bị tràn.

- **Nguyên nhân:** Số vòng quay thuận vượt **32767** hoặc số vòng quay ngược vượt **32768**.
- **Cách xác nhận:** Khi bộ servo chạy ở chế độ vị trí tuyến tính tuyệt đối (**H02.01 = 1**), kiểm tra **H0b.70 (Number of absolute encoder revolutions)** có bằng 32767 hoặc 32768 không.
- **Giải pháp:** Đặt **H0d.20 = 2**, cấp nguồn lại. Thực hiện homing nếu cần thiết.

## 8.12 E740.0 – Quá thời gian truyền thông encoder tuyệt đối
*Trang PDF 66*

**Mô tả:** Truyền thông giữa bộ servo và encoder tuyệt đối bị quá thời gian.

- **Nguyên nhân:** Truyền thông giữa bộ servo và encoder bị timeout.
- **Cách xác nhận:** Kiểm tra đấu dây encoder và cấp nguồn lại cho bộ servo.
- **Giải pháp theo tài liệu:**
  1. Kiểm tra phiên bản encoder **H00.04** đã cài đúng chưa.
  2. Kiểm tra phiên bản phần mềm bộ servo **H01.00**.
  3. Kiểm tra các kết nối cáp encoder.
  4. Thay động cơ servo.

## 8.13 E740.2 – Lỗi encoder tuyệt đối
*Trang PDF 67*

**Mô tả:** Xảy ra lỗi truyền thông ở phía RX của encoder.

- **Nguyên nhân:** Truyền thông giữa bộ servo và encoder bị lỗi.
- **Cách xác nhận:** Kiểm tra **H0b.28** có khác 0 không.
- **Giải pháp theo tài liệu:**
  1. Kiểm tra **H00.00 (Motor code)** đã cài đúng chưa.
  2. Kiểm tra cáp encoder đấu đúng chưa.
  3. Kiểm tra bộ servo và động cơ đã nối đất đúng chưa. Có thể quấn vòng từ (magnetic ring) trên cáp encoder để giảm nhiễu theo hướng dẫn của hãng.

## 8.14 E740.3 – Lỗi tính toán vị trí một vòng encoder tuyệt đối
*Trang PDF 67*

**Mô tả:** Encoder bị lỗi.

- **Cách xác nhận:** Kiểm tra **bit 7 của H0b.28** có được đặt bằng 1 không.
- **Giải pháp theo tài liệu:**
  1. Kiểm tra phiên bản encoder **H00.04** có phù hợp không.
  2. Kiểm tra cáp encoder có đúng loại và tình trạng tốt không.
  3. Thay động cơ.

## 8.15 E740.6 – Lỗi ghi encoder
*Trang PDF 67–68*

**Mô tả:** Thao tác ghi dữ liệu vào encoder thất bại.

**Nguyên nhân:** Lỗi xảy ra khi ghi độ lệch vị trí sau quá trình angle auto-tuning.

**Cách xác nhận:**
- Thay bằng cáp encoder mới. Nếu thay cáp xong lỗi không còn, cáp cũ bị hỏng.
- Giữ động cơ ở một vị trí cố định, cấp nguồn hệ thống nhiều lần và quan sát **H0b.17 (Electrical angle)**.
- Khi vị trí động cơ không thay đổi, độ lệch góc điện phải nằm trong **±30°**.

**Giải pháp:** Thay cáp encoder mới. Nếu thay cáp mà lỗi vẫn còn, encoder có thể bị lỗi; khi đó thay động cơ servo.

## 8.16 E760.0 – Encoder quá nhiệt
*Trang PDF 68*

**Mô tả:** Nhiệt độ encoder tuyệt đối quá cao.

- **Cách xác nhận:** Đo nhiệt độ encoder hoặc động cơ.
- **Giải pháp:** Tắt tín hiệu **S-ON** và chờ encoder nguội xuống.

## 8.17 E765.0 – Encoder Nikon quá nhiệt hoặc quá tốc
*Trang PDF 68*

**Mô tả trong tài liệu:** Nhiệt độ encoder Nikon quá cao.

- **Nguyên nhân:** Nhiệt độ động cơ quá cao.
- **Cách xác nhận:** Kiểm tra nhiệt độ môi trường hoặc tỷ lệ tải trung bình có quá cao không.
- **Giải pháp:** Tắt tín hiệu S-ON và chờ encoder nguội xuống.

## 8.18 E939.0 – Cáp nguồn động cơ bị ngắt
*Trang PDF 68*

**Mô tả:** Cáp ba pha động cơ bị đứt.

- **Cách xác nhận:** Kiểm tra đấu dây nguồn U/V/W.
- **Giải pháp:** 1) Kiểm tra cáp nguồn có bị ngắt hoặc tiếp xúc kém không; kết nối lại cáp. 2) Thay động cơ servo.

## 8.19 EA33.0 – Lỗi kiểm tra đọc/ghi encoder
*Trang PDF 68–69*

**Mô tả:** Các tham số encoder bất thường.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Cáp encoder tăng dần loại serial bị ngắt hoặc lỏng. | Kiểm tra đấu dây. | Kiểm tra đấu nhầm, đứt dây hoặc tiếp xúc kém. Đi cáp động cơ và cáp encoder theo hai tuyến riêng. |
| 2. Lỗi khi đọc/ghi tham số encoder tăng dần loại serial. | Tắt/bật nguồn bộ servo nhiều lần; nếu lỗi vẫn còn. | Thay động cơ servo. |

## 8.20 EB00.0 – Sai lệch vị trí quá lớn
*Trang PDF 69–70*

**Mô tả:** Ở chế độ điều khiển vị trí, sai lệch vị trí lớn hơn giá trị **6065h**.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Mất pha đầu ra U/V/W hoặc sai thứ tự pha tại bộ servo. | Chạy thử động cơ không tải và kiểm tra đấu dây. | Đấu lại theo sơ đồ đúng hoặc thay cáp. |
| 2. Cáp U/V/W của bộ servo hoặc cáp encoder bị ngắt. | Kiểm tra đấu dây. | Đấu lại đúng thứ tự; cáp nguồn bộ servo phải đúng thứ tự ở cả hai đầu. Thay cáp nếu cần và bảo đảm kết nối chắc chắn. |
| 3. Động cơ bị kẹt do nguyên nhân cơ khí. | Dùng phần mềm/keypad kiểm tra tham chiếu và tốc độ **H0b.00**. Tham chiếu theo chế độ: vị trí **H0b.13**, tốc độ **H0b.01**, mô-men **H0b.02**. Kiểm tra tham chiếu khác 0 nhưng tốc độ bằng 0 rpm. | Loại bỏ nguyên nhân cơ khí. |
| 4. Gain quá thấp. | Kiểm tra gain vòng vị trí và vòng tốc độ: bộ gain thứ nhất **H08.00–H08.02**, bộ gain thứ hai **H08.03–H08.05**. | Điều chỉnh gain thủ công hoặc thực hiện gain auto-tuning. |
| 5. Mức tăng tham chiếu vị trí quá lớn. | Ở CSP: kiểm tra tỷ số gear **6091.01h/6091.02h** và mức tăng vị trí trong mỗi chu kỳ đồng bộ. Ở PP: kiểm tra tỷ số gear và **6081h (Profile velocity)**. Ở HM: kiểm tra tỷ số gear và **6099.01h/6099.02h**. | CSP: giảm mức tăng tham chiếu vị trí mỗi chu kỳ đồng bộ; bộ điều khiển chủ phải bao phủ đường dốc vị trí khi tạo tham chiếu. PP: giảm 6081h hoặc tăng thời gian tăng/giảm tốc 6083h/6084h. HM: giảm 6099.01h/6099.02h hoặc tăng đường dốc 609Ah. Giảm tỷ số gear theo điều kiện thực tế. |
| 6. Giá trị 6065h không đủ cho điều kiện vận hành. | Kiểm tra giá trị đặt của **6065h** có quá thấp không. | Tăng giá trị đặt 6065h. |
| 7. Bộ servo hoặc động cơ bị lỗi. | Dùng chức năng oscilloscope trong phần mềm theo dõi dạng sóng tham chiếu vị trí, phản hồi vị trí, tham chiếu tốc độ và tham chiếu mô-men. | Nếu tham chiếu vị trí khác 0 nhưng phản hồi vị trí luôn bằng 0, thay bộ servo hoặc động cơ. |

## 8.21 EB00.1 – Tràn sai lệch vị trí
*Trang PDF 70–72*

**Mô tả:** Sai lệch vị trí quá lớn.

Tài liệu liệt kê các nguyên nhân và kiểm tra tương tự EB00.0, gồm:
1. Mất pha đầu ra U/V/W hoặc sai thứ tự pha: chạy thử không tải và kiểm tra đấu dây; đấu lại theo sơ đồ hoặc thay cáp.
2. Cáp U/V/W hoặc cáp encoder bị ngắt: kiểm tra đấu dây, đúng thứ tự ở cả hai đầu và thay cáp nếu cần.
3. Động cơ bị kẹt cơ khí: kiểm tra H0b.00 và các giá trị tham chiếu H0b.13/H0b.01/H0b.02; loại bỏ nguyên nhân cơ khí.
4. Gain quá thấp: kiểm tra gain vòng vị trí/tốc độ ở **H08.00–H08.02** và **H08.03–H08.05**; điều chỉnh thủ công hoặc gain auto-tuning.
5. Mức tăng tham chiếu vị trí quá lớn: kiểm tra tỷ số gear và các tham số tương ứng theo CSP/PP/HM như mục EB00.0; giảm mức tăng tham chiếu hoặc điều chỉnh đường dốc/tỷ số gear phù hợp.
6. Bộ servo hoặc động cơ bị lỗi: dùng oscilloscope theo dõi tham chiếu vị trí, phản hồi vị trí, tham chiếu tốc độ và mô-men. Nếu tham chiếu vị trí khác 0 nhưng phản hồi vị trí luôn bằng 0, thay bộ servo hoặc động cơ.

## 8.22 EB01.1 – Mức tăng tham chiếu vị trí trong một lần quá lớn
*Trang PDF 72–73*

**Mô tả:** Mức tăng vị trí đích quá lớn.

- **Cách xác nhận:** Dùng phần mềm kiểm tra mức thay đổi giữa hai vị trí đích liền kề.
- **Giải pháp theo tài liệu:**
  1. Kiểm tra tốc độ tối đa của động cơ có đáp ứng yêu cầu ứng dụng không. Nếu đáp ứng, giảm mức tăng tham chiếu vị trí đích để giảm tốc độ tham chiếu profile. Nếu không đáp ứng, thay động cơ servo.
  2. Trước khi chuyển chế độ hoặc Enable bộ servo, kiểm tra vị trí đích có khớp với phản hồi vị trí hiện tại không.
  3. Trình tự truyền thông của bộ điều khiển chủ có thể bất thường, gây dữ liệu slave sai. Kiểm tra lại trình tự truyền thông của bộ điều khiển chủ.

## 8.23 EB01.2 – Mức tăng tham chiếu vị trí liên tục quá lớn
*Trang PDF 73–74*

**Mô tả:** Mức tăng vị trí đích quá lớn và tình trạng này tiếp tục xảy ra.

**Cách xác nhận:** Dùng phần mềm kiểm tra mức thay đổi giữa hai vị trí đích liền kề.

**Giải pháp theo tài liệu:**
1. Kiểm tra tốc độ tối đa của động cơ có đáp ứng yêu cầu ứng dụng không. Nếu đáp ứng, giảm mức tăng tham chiếu vị trí đích để giảm tốc độ tham chiếu profile. Nếu không đáp ứng, thay động cơ servo.
2. Trước khi chuyển chế độ hoặc Enable bộ servo, kiểm tra vị trí đích có khớp với phản hồi vị trí hiện tại không.
3. Kiểm tra trình tự truyền thông của bộ điều khiển chủ; trình tự bất thường có thể gây dữ liệu slave sai.

## 8.24 EB01.3 – Tràn tham chiếu
*Trang PDF 74*

**Mô tả:** Vị trí đích vẫn đang được truyền đi khi tín hiệu giới hạn servo hoặc giới hạn vị trí phần mềm được kích hoạt và giới hạn trên/dưới 32-bit đã đạt tới.

- **Nguyên nhân:** Bộ điều khiển chủ tiếp tục gửi lệnh vị trí sau khi tín hiệu giới hạn servo hoặc giới hạn vị trí phần mềm đã tác động, làm giá trị chạm giới hạn 32-bit.
- **Cách xác nhận:** Kiểm tra bộ điều khiển chủ có tiếp tục gửi lệnh sau khi bộ servo báo cảnh báo quá hành trình không.
- **Giải pháp theo tài liệu:**
  1. Bộ điều khiển chủ nên đọc tín hiệu giới hạn servo; tài liệu khuyến nghị dùng bit 0 và bit 1 của **60FD**.
  2. Khi phát hiện tín hiệu giới hạn servo đang tác động, bộ điều khiển chủ phải ngừng gửi lệnh theo hướng giới hạn đó.

---

## Đối chiếu nguồn và tiến độ

- Nguồn: `cổng tải OEM Inovance (https://www.inovance.eu/south-korea/downloads)`
- Data Code: **19011908**
- Revision: **B00 (04/2023)**
- Phạm vi đã dịch: **trang PDF 1–74/93**.
- Phần tiếp theo: **trang PDF 75–89**, tiếp tục chương Fault Codes.

### Cảnh báo kỹ thuật bổ sung

1. Các mã quá nhiệt yêu cầu kiểm tra tải, thông gió, quạt và nhiệt độ; không reset liên tục để tiếp tục chạy khi nguyên nhân quá nhiệt chưa được xử lý.
2. Không ẩn lỗi runaway hoặc tắt chức năng bảo vệ cộng hưởng/mất pha chỉ để máy chạy. Phải đánh giá ảnh hưởng đến an toàn và cơ khí trước mọi thay đổi tham số.
3. Với encoder tuyệt đối, thao tác xóa lỗi đếm nhiều vòng hoặc homing có thể ảnh hưởng tọa độ máy. Phải xác nhận mốc cơ khí và quy trình phục hồi gốc trước khi chạy tự động.
4. Với các lỗi sai lệch vị trí, quá tốc và tràn tham chiếu, phải kiểm tra cả lệnh từ PLC/host controller, tỷ số electronic gear, chu kỳ đồng bộ và giới hạn hành trình; không chỉ chỉnh gain để che triệu chứng.


# 9. Mã lỗi – tiếp theo và bảng tổng hợp
*Trang PDF 75–89*

## 9.1 EB01.4 – Vị trí đích vượt giới hạn vị trí một vòng cơ khí ở chế độ tuyệt đối một vòng
*Trang PDF 75*

**Mô tả:** Vị trí đích vượt giới hạn trên/dưới của vị trí một vòng trong chế độ tuyệt đối một vòng.

- **Cách xác nhận:** Kiểm tra vị trí đích đã đặt có nằm trong giới hạn trên/dưới của một vòng không.
- **Giải pháp:** Đặt vị trí đích trong phạm vi giới hạn trên/dưới.

## 9.2 EB03.0 – Tỷ số electronic gear vượt giới hạn H05.02
*Trang PDF 75*

**Mô tả:** Tỷ số electronic gear **H05.02** vượt phạm vi:

\[
0{,}001 \;\text{đến}\; 4000 \times \frac{\text{độ phân giải encoder}}{10000}
\]

- **Nguyên nhân:** Tỷ số electronic gear sau quy đổi vượt giá trị lớn nhất hoặc nhỏ hơn giá trị nhỏ nhất cho phép.
- **Cách xác nhận:** Kiểm tra tỷ số electronic gear có nằm trong phạm vi trên không.
- **Giải pháp:** Điều chỉnh giá trị H05.02.

## 9.3 EB03.1 – Tỷ số electronic gear 1 vượt giới hạn
*Trang PDF 75*

**Mô tả:** Tỷ số electronic gear thứ nhất vượt phạm vi 0,001 đến 4000 × độ phân giải encoder/10000.

- **Nguyên nhân:** Tỷ số electronic gear 1 vượt giá trị lớn nhất hoặc nhỏ hơn giá trị nhỏ nhất cho phép.
- **Cách xác nhận:** Kiểm tra tỷ số electronic gear 1 có nằm trong phạm vi quy định không.
- **Giải pháp:** Tài liệu ghi “The electronic gear ratio 1 is used (H05.07/H05.09)”. Câu này không diễn đạt rõ thao tác cần làm; cần đối chiếu hướng dẫn tham số tương ứng trước khi áp dụng, không tự suy diễn cách cài.

## 9.4 EE08.0 – Mất tín hiệu đồng bộ SYNC
*Trang PDF 75–76*

**Mô tả:** Tín hiệu SYNC bị tắt khi mạng EtherCAT đang ở trạng thái OP.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Không tạo được tín hiệu SYNC do lỗi phần cứng. | Dùng chức năng oscilloscope trong phần mềm kiểm tra chu kỳ tín hiệu SYNC có bằng 0 không. | Thay bộ servo; liên hệ Inovance để bảo trì. |
| 2. Dữ liệu slave nhận được bất thường trong truyền thông đồng bộ. | Kiểm tra có dùng cáp xoắn đôi chống nhiễu có shield không; kiểm tra nối đất bộ servo; kiểm tra cổng Ethernet bộ servo có hỏng không. | Dùng cáp xoắn đôi chống nhiễu có shield; đấu cáp theo hướng dẫn; kiểm tra trạng thái kết nối mạng qua đèn LED đầu tiên bên trái. |
| 3. Dữ liệu master truyền đi bất thường trong truyền thông đồng bộ. | Dùng oscilloscope thực hoặc oscilloscope trong phần mềm đo chu kỳ đồng bộ. Nếu chu kỳ bằng 0, đồng hồ đồng bộ của host controller chưa được kích hoạt. Kiểm tra đồng hồ đồng bộ có sai lệch quá lớn không. | Nếu chu kỳ bằng 0, kiểm tra cáp mạng đi vào cổng IN và đi ra cổng OUT của từng slave; nếu đúng thứ tự, khởi động lại mạng. Nếu chu kỳ khác 0 và nằm trong phạm vi dao động cho phép **2 µs** của bộ servo, tăng ngưỡng mất đồng bộ của slave **H0E.32h**. |
| 4. Khi Enable servo, trạng thái mạng chuyển từ OP sang non-OP. | Kiểm tra trạng thái mạng có chuyển từ OP sang non-OP không. | Kiểm tra chương trình chuyển đổi trạng thái mạng của host controller. |

## 9.5 EE08.1 – Lỗi chuyển đổi trạng thái
*Trang PDF 76–77*

**Mô tả:** Khi bộ servo được Enable, trạng thái mạng EtherCAT chuyển từ OP sang trạng thái khác.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Thao tác sai của master hoặc người vận hành. | Kiểm tra master có chuyển trạng thái mạng khi bộ servo được Enable không. | Kiểm tra chương trình chuyển đổi trạng thái mạng của host controller. |
| 2. Dữ liệu slave nhận được bất thường trong truyền thông đồng bộ. | Kiểm tra cáp xoắn đôi có shield, nối đất bộ servo và cổng Ethernet có hỏng không. | Dùng cáp xoắn đôi có shield, đấu theo hướng dẫn; kiểm tra trạng thái kết nối qua đèn LED đầu tiên bên trái. |
| 3. Dữ liệu master truyền đi bất thường trong truyền thông đồng bộ. | Đo chu kỳ đồng bộ. Nếu bằng 0, đồng hồ đồng bộ của host controller chưa kích hoạt; nếu có chu kỳ, kiểm tra sai lệch đồng hồ. | Nếu chu kỳ bằng 0, kiểm tra chiều IN/OUT của cáp mạng ở từng slave rồi khởi động lại mạng. Nếu chu kỳ khác 0 và nằm trong phạm vi dao động 2 µs, tăng **H0E.32h**. |
| 4. Khi Enable servo, mạng chuyển từ OP sang non-OP. | Kiểm tra trạng thái mạng có chuyển từ OP sang non-OP không. | Kiểm tra chương trình chuyển đổi trạng thái mạng của host controller. |

## 9.6 EE08.3 – Cáp mạng kết nối không đúng
*Trang PDF 77–78*

**Mô tả:** Cáp mạng của bộ servo được kết nối không đúng. Trong **H0E.29**:
- 16 bit thấp biểu thị số lần mất kết nối cổng IN.
- 16 bit cao biểu thị số lần mất kết nối cổng OUT.

- **Nguyên nhân:** Kết nối vật lý của đường truyền không ổn định hoặc dữ liệu quá trình bị mất do cắm/rút cáp mạng.
- **Cách xác nhận:** Kiểm tra đầu nối cáp mạng có chắc không; hiện trường có rung mạnh không; cáp có bị cắm/rút trong khi vận hành không; có dùng cáp do Inovance cung cấp không.
- **Giải pháp:** Theo dõi sự thay đổi của H0E.29 để kiểm tra kết nối cổng mạng. Dùng cáp mạng mới có khả năng kết nối ổn định.

## 9.7 EE08.4 – Lỗi bảo vệ mất khung dữ liệu
*Trang PDF 78*

**Mô tả:** Dữ liệu PDO bị hỏng do nhiễu EMC hoặc cáp mạng chất lượng thấp.

- **Nguyên nhân:** Mất dữ liệu do nhiễu EMC, cáp mạng kém chất lượng hoặc kết nối không đúng.
- **Cách xác nhận:** Kiểm tra 16 bit cao của **H0E-25** có tăng không.
- **Giải pháp:** Kiểm tra nối đất bộ servo và khắc phục vấn đề EMC; dùng đúng loại cáp mạng Inovance chỉ định; kiểm tra kết nối cáp mạng.

## 9.8 EE08.5 – Lỗi truyền khung dữ liệu
*Trang PDF 78*

**Mô tả:** Slave phía trên phát hiện khung dữ liệu bị hỏng và đánh dấu lỗi; khung dữ liệu đó tiếp tục được chuyển đến slave phía dưới, gây cảnh báo.

- **Nguyên nhân:** Trạm upstream phát hiện khung dữ liệu lỗi và chuyển tiếp trạng thái lỗi.
- **Cách xác nhận:** Khi lỗi xuất hiện, kiểm tra có lỗi xử lý dữ liệu do lỗi truyền **H0E.27** hoặc khung không hợp lệ **H0E.28** không; kiểm tra bộ đếm RX-ERR của Port0 có không tăng không.
- **Giải pháp:** Kiểm tra trạm upstream để xác định nguyên nhân.

## 9.9 EE08.6 – Quá thời gian cập nhật dữ liệu
*Trang PDF 78–79*

**Mô tả:** Slave đang ở trạng thái OP nhưng không nhận được khung dữ liệu trong thời gian dài.

- **Nguyên nhân:** Khung dữ liệu bị mất/hủy ở slave upstream hoặc hiệu năng master không đáp ứng.
- **Cách xác nhận:** Dùng phần mềm kiểm tra độ lệch pha giữa SYNC và IRQ có vượt giá trị **H0E.22 × chu kỳ truyền thông** không.
- **Giải pháp:** Kiểm tra tải CPU của master có quá cao không; tăng thời gian truyền thông hoặc tăng H0E.22. Kiểm tra có mất liên kết ở slave upstream không.

## 9.10 EE09.0 – Lỗi cài đặt giới hạn vị trí phần mềm
*Trang PDF 79*

**Mô tả:** Giới hạn dưới của vị trí phần mềm lớn hơn hoặc bằng giới hạn trên.

- **Cách xác nhận:** Kiểm tra **607D.01h** và **607D.02h**.
- **Giải pháp:** Đặt lại 607D.01h và 607D.02h, bảo đảm giới hạn dưới nhỏ hơn giới hạn trên.

## 9.11 EE09.1 – Lỗi cài đặt điểm gốc
*Trang PDF 79*

**Mô tả:** Home offset vượt giới hạn trên/dưới.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Home offset nằm ngoài giới hạn phần mềm. | Khi encoder làm việc ở chế độ incremental, absolute linear hoặc single-turn absolute, kiểm tra home offset có nằm ngoài giới hạn vị trí phần mềm không. | Đặt home offset nằm trong giới hạn vị trí phần mềm. |
| 2. Home offset vượt giới hạn trên/dưới ở chế độ quay. | Khi encoder làm việc ở chế độ rotation, kiểm tra home offset có vượt giới hạn trên/dưới của vị trí một vòng cơ khí không. | Đặt home offset trong giới hạn trên/dưới của vị trí một vòng cơ khí. |

## 9.12 EE09.2 – Tỷ số gear vượt giới hạn
*Trang PDF 79*

**Mô tả:** Tỷ số electronic gear vượt phạm vi **0,001 đến 4000 × độ phân giải encoder/10000**.

- **Cách xác nhận:** Kiểm tra tỷ số **6091.01h/6091.02h** có vượt phạm vi trên không.
- **Giải pháp:** Cài tỷ số gear trong phạm vi quy định.

## 9.13 EE09.3 – Lỗi cài đặt phương thức homing
*Trang PDF 79–80*

**Mô tả:** MCU không nhận được tín hiệu đồng bộ khi truyền thông servo chuyển sang trạng thái OP.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. Đồng hồ đồng bộ truyền thông được cấu hình không đúng. | Dùng master khác (ví dụ Beckhoff hoặc PLC Omron) để thử và so sánh giữa các master. | Sửa cấu hình truyền thông của master. |
| 2. Cổng IN và OUT đấu ngược. | Kiểm tra kết nối cổng IN và OUT. | Kết nối IN và OUT đúng thứ tự. |
| 3. Chip điều khiển slave bị hỏng. | Nếu thay master mà lỗi vẫn còn, dùng oscilloscope đo tín hiệu do IC điều khiển slave tạo ra. Nếu không có tín hiệu, IC điều khiển slave bị hỏng. | Liên hệ Inovance để thay IC điều khiển slave. |
| 4. Chân MCU bị hỏng. | Dùng oscilloscope kiểm tra tín hiệu từ IC điều khiển slave. Nếu có tín hiệu nhưng MCU không nhận đúng, chân MCU có thể bị hỏng. | Liên hệ Inovance để thay IC MCU. |

## 9.14 EE09.5 – Ánh xạ PDO vượt giới hạn
*Trang PDF 80*

**Mô tả:** Các object được ánh xạ trong TPDO hoặc RPDO vượt quá **40 byte**.

- **Cách xác nhận:** Trong các tham số xử lý servo của host controller, kiểm tra số lượng sub-index được cấu hình bởi **1600h** hoặc **1A00h**.
- **Giải pháp:** Tổng object ánh xạ trong TPDO hoặc RPDO không được vượt 40 byte.

## 9.15 EE10.0 – Lỗi cài đặt Mailbox
*Trang PDF 80–81*

**Mô tả:** Kiểm tra các điều kiện sau:
- Kênh SM đã được bật chưa.
- Chiều đọc/ghi đã được cấu hình đúng chưa.
- Chế độ mailbox có phù hợp không (single buffer mode).
- Độ dài dữ liệu nhận có nằm trong phạm vi đặt không.
- Địa chỉ dữ liệu nhận có nằm trong phạm vi đặt không.
- Vùng nhớ mailbox đọc/ghi có bị chồng lấn không.

- **Nguyên nhân có thể:** Master cấu hình sai hoặc file XML của slave không đúng.
- **Cách xác nhận:** Keypad hiển thị mã lỗi.
- **Giải pháp:** Kiểm tra cấu hình các kênh **SM0** và **SM1**.

## 9.16 EE10.1 – Lỗi cài đặt SM2
*Trang PDF 81*

**Mô tả:** Các điều kiện lỗi có thể gồm:
- Index object dictionary được ánh xạ PDO vượt phạm vi **0x1600–0x170A**.
- Khi SM2 chưa bật, độ dài SM hoặc RxPDO khác 0.
- Độ dài RxPDO không khớp.
- Không ghi được dữ liệu.
- Ở trạng thái PREOP, địa chỉ RxPDO nằm ngoài vùng địa chỉ đặt trước; hoặc ở trạng thái khác PREOP, địa chỉ SM2 trùng địa chỉ bắt đầu RxPDO.
- Bộ nhớ SM2 chồng lấn với SM1 hoặc SM3.

**Nguyên nhân có thể:** Master cấu hình sai hoặc file XML slave sai.

**Cách xác nhận:** Kiểm tra cấu hình SM2; kiểm tra index của object dictionary ánh xạ RxPDO có vượt giới hạn không (tài liệu ghi index tối đa là **0x0A**).

**Giải pháp:** Cấu hình đúng kênh SM2 và bảo đảm index object dictionary ánh xạ RxPDO hợp lệ.

## 9.17 EE10.2 – Lỗi cấu hình SM3
*Trang PDF 81–82*

**Mô tả:** Các điều kiện lỗi có thể gồm:
- Index object dictionary được ánh xạ PDO vượt phạm vi **0x1A00–0x1B0A**.
- Khi SM3 chưa bật, độ dài SM hoặc TxPDO khác 0.
- Độ dài TxPDO không khớp.
- Không đọc được dữ liệu.
- Ở PREOP, địa chỉ TxPDO nằm ngoài vùng địa chỉ cho phép; hoặc ở trạng thái khác PREOP, địa chỉ SM3 trùng địa chỉ bắt đầu TxPDO.
- Buffer tràn; bộ nhớ SM2 chồng lấn SM3, SM0 hoặc SM1.

**Nguyên nhân có thể:** Master cấu hình sai hoặc file XML slave sai.

**Cách xác nhận:** Kiểm tra cấu hình kênh SM3; kiểm tra index object dictionary ánh xạ TxPDO có vượt giới hạn không (tài liệu ghi index tối đa là **0x1A**).

**Giải pháp:** Cấu hình đúng kênh SM3 và bảo đảm index object dictionary ánh xạ TxPDO hợp lệ.

## 9.18 EE10.3 – Lỗi cài đặt PDO watchdog
*Trang PDF 82*

**Mô tả:** Watchdog được bật nhưng bộ đếm bằng 0; hoặc watchdog không bật nhưng bộ đếm khác 0.

- **Nguyên nhân:** Cấu hình watchdog không đúng.
- **Cách xác nhận:** Kiểm tra cài đặt của master.
- **Giải pháp:** Cấu hình đúng thời gian watchdog.

## 9.19 EE10.4 – Bảo vệ lỗi PLL chưa hoàn tất (không có tín hiệu đồng bộ)
*Trang PDF 82*

**Mô tả:** Trong quá trình chuyển từ SAFEOP sang OP, DC được bật nhưng không chạy.

- **Nguyên nhân:** Trong SAFEOP_2_OP, DC được bật nhưng không chạy.
- **Cách xác nhận:** Kiểm tra cài đặt của master.
- **Giải pháp:** Bảo đảm tín hiệu **SYNC0** được tạo ra.

**Ghi chú của tài liệu:** Khi kết nối hơn **25 bộ servo SV660N** với PLC **Omron NX701**, cần sửa chiều dài cáp được định nghĩa trong master. Tài liệu tính theo chiều dài **36 m cho mỗi bộ servo**.

## 9.20 EE11.0 – Lỗi kiểm tra ESI
*Trang PDF 82–83*

**Mô tả:** Nạp file XML thất bại trong quá trình truyền thông EtherCAT.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. File cấu hình XML chưa được nạp. | Kiểm tra phiên bản XML hiển thị tại **H0E.96** có bình thường không. | Nạp file XML. |
| 2. Bộ servo bị lỗi và file XML bị sửa đổi trái phép. | Kiểm tra số phiên bản XML có hiển thị không. | Đặt **H0E.37 = 1** rồi cấp nguồn lại theo hướng dẫn của hãng. |

## 9.21 EE11.1 – Lỗi đọc EEPROM
*Trang PDF 83*

**Mô tả:** Truyền thông EEPROM của thiết bị EtherCAT bên ngoài bị lỗi.

- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.
- **Giải pháp:** Thay bộ servo.

## 9.22 EE11.2 – Cập nhật EEPROM thất bại
*Trang PDF 83*

**Mô tả:** Truyền thông bình thường nhưng thông điệp trong EEPROM bị sai hoặc bị mất.

- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.
- **Giải pháp:** Thay bộ servo.

## 9.23 EE11.3 – ESI không khớp với bộ servo
*Trang PDF 83*

**Mô tả:** File ESI và bộ servo không tương thích.

- **Nguyên nhân:** File XML được nạp không tương thích với bộ servo; hoặc bộ servo bị lỗi và file XML đã bị sửa đổi trái phép.
- **Cách xác nhận:** Kiểm tra phiên bản XML hiển thị tại **H0E.96** có bình thường không.
- **Giải pháp:** Nạp file XML phù hợp.

## 9.24 EE12.0 – Lỗi khởi tạo EtherCAT
*Trang PDF 83*

**Mô tả:** Khởi tạo thiết bị ngoại vi EtherCAT thất bại sau khi cấp nguồn.

| Nguyên nhân có thể | Cách xác nhận | Giải pháp theo tài liệu |
|---|---|---|
| 1. File cấu hình thiết bị chưa được nạp. | Khi host controller quét slave, Slave ID bị rỗng. | Nạp file cấu hình thiết bị. |
| 2. Bộ servo bị lỗi. | Xác nhận bộ servo bị lỗi. | Thay bộ servo. |

## 9.25 EE13.0 – Lỗi cài đặt chu kỳ đồng bộ EtherCAT
*Trang PDF 83*

**Mô tả:** Sau khi hệ thống chuyển sang chế độ chạy, chu kỳ đồng bộ không phải bội số nguyên của **125 µs** hoặc **250 µs**.

- **Cách xác nhận:** Kiểm tra cài đặt chu kỳ đồng bộ trong bộ điều khiển.
- **Giải pháp:** Sửa chu kỳ đồng bộ thành bội số nguyên của 125 µs hoặc 250 µs.

## 9.26 EE15.0 – Sai lệch chu kỳ đồng bộ EtherCAT quá lớn
*Trang PDF 84*

**Mô tả:** Sai lệch chu kỳ đồng bộ vượt ngưỡng.

- **Nguyên nhân:** Sai lệch chu kỳ đồng bộ của bộ điều khiển quá lớn.
- **Cách xác nhận:** Đo chu kỳ đồng bộ của bộ điều khiển bằng oscilloscope số hoặc chức năng oscilloscope trong phần mềm.
- **Giải pháp:** Tăng giá trị **H0E.32**.

**Ghi chú của tài liệu:** Có thể xóa lỗi hoặc khởi động lại nguồn sau 30 giây kể từ khi xảy ra quá tải.

## 9.27 EE16.0 – Lỗi truyền thông giữa MCU và ESC
*Trang PDF 84*

**Mô tả:** Truyền thông giữa MCU và ESC bị quá thời gian.

- **Cách xác nhận:** Khởi động lại nhiều lần; nếu lỗi vẫn còn.
- **Giải pháp:** Thay bộ servo.

## 9.28 Các lỗi nội bộ cần liên hệ Inovance
*Trang PDF 84*

Tài liệu yêu cầu liên hệ Inovance để được hỗ trợ kỹ thuật khi xuất hiện một trong các lỗi nội bộ sau:
- **E602.0:** Angle auto-tuning failure.
- **E220.0:** Phase sequence incorrect.
- **EA40.0:** Parameter auto-tuning failure.
- **E111.0:** Internal parameter error.

## 9.29 Danh sách mã cảnh báo (List of Warning Codes)
*Trang PDF 85–86*

Bảng dưới đây dịch tên cảnh báo và giữ nguyên mã lỗi, cấp độ, khả năng reset và mã 603Fh/203Fh của tài liệu gốc.

| Mã cảnh báo | Tên cảnh báo | Cấp độ | Reset được | 603Fh | 203Fh |
|---|---|---:|---|---|---|
| E108.0 | Lỗi ghi tham số | No. 3 | Có | 0x5530 | 0x01500150 |
| E108.1 | Lỗi đọc tham số | No. 3 | Có | 0x5530 | 0x11500150 |
| E108.2 | Kiểm tra dữ liệu ghi vào EEPROM không hợp lệ | No. 3 | Có | 0x5530 | 0x21500150 |
| E108.3 | Kiểm tra dữ liệu đọc từ EEPROM không hợp lệ | No. 3 | Có | 0x5530 | 0x31500150 |
| E108.4 | Một mục dữ liệu bị đọc thường xuyên | No. 3 | Có | 0x0108 | 0x41500150 |
| E120.3 | Động cơ và bộ servo không khớp công suất | No. 1 | Không | 0x7122 | 0x31200120 |
| E121.0 | Lệnh S-ON trùng lặp | No. 3 | Có | 0x0121 | 0x01210121 |
| E122.0 | Lỗi cài đặt encoder tuyệt đối nhiều vòng | No. 3 | Có | 0x6320 | 0x01220122 |
| E600.0 | Tự động nhận dạng quán tính thất bại | No. 3 | Có | 0x0600 | 0x06000600 |
| E601.0 | Cảnh báo homing | No. 3 | Có | 0x0601 | 0x06010601 |
| E601.1 | Lỗi công tắc homing | No. 3 | Có | 0x0601 | 0x16010601 |
| E601.2 | Lỗi cài đặt chế độ homing | No. 3 | Có | 0x6320 | 0x26010601 |
| E730.0 | Cảnh báo pin encoder | No. 3 | Có | 0x7305 | 0x07300730 |
| E900.0 | Phanh khẩn cấp bằng DI | No. 3 | Có | 0x0900 | 0x09000900 |
| E901.0 | Chế độ dừng không hợp lệ | No. 3 | Có | 0x0901 | 0x09010901 |
| E902.0 | Cài đặt DI không hợp lệ | No. 3 | Có | 0x6320 | 0x09020902 |
| E902.1 | Cài đặt DO không hợp lệ | No. 3 | Có | 0x0902 | 0x19020902 |
| E902.2 | Cài đặt Torque Reach không hợp lệ | No. 3 | Có | 0x0902 | 0x29020902 |
| E902.3 | Giá trị đích so sánh vị trí không hợp lệ | No. 3 | Có | 0x0902 | 0x39020902 |
| E908.0 | Nhận dạng model thất bại | No. 3 | Có | 0x0908 | 0x09080908 |
| E909.0 | Động cơ quá tải | No. 3 | Có | 0x3230 | 0x09090909 |
| E910.0 | Quá áp mạch điều khiển | No. 3 | Có | 0x3210 | 0x09100910 |
| E920.0 | Điện trở tái sinh quá tải | No. 3 | Có | 0x3210 | 0x09200920 |
| E922.0 | Điện trở tái sinh ngoài quá nhỏ | No. 3 | Có | 0x6320 | 0x09220922 |
| E924.0 | Transistor tái sinh quá nhiệt | No. 3 | Có | 0x3230 | 0x09240924 |
| E941.0 | Tham số đã sửa sẽ có hiệu lực ở lần cấp nguồn tiếp theo | No. 3 | Có | 0x6320 | 0x09410941 |
| E942.0 | Lưu tham số quá thường xuyên | No. 3 | Có | 0x7600 | 0x09420942 |
| E950.0 | Cảnh báo quá hành trình chiều thuận | No. 3 | Có | 0x5443 | 0x09500950 |
| E952.0 | Cảnh báo quá hành trình chiều ngược | No. 3 | Có | 0x5444 | 0x09520952 |
| E980.0 | Lỗi thuật toán encoder | No. 3 | Có | 0x0980 | 0x09800980 |
| EA41.0 | Bù dao động mô-men thất bại | No. 3 | Có | 0x0A41 | 0x0A410A41 |

## 9.30 Bảng mã lỗi (Fault Code Table) – phần 1
*Trang PDF 87–89*

**Cách đọc bảng:** “No. 1/No. 2” là cấp độ lỗi theo phân loại của Inovance; “Reset được” được giữ theo bảng gốc. Các mã 603Fh và 203Fh phải giữ nguyên khi tích hợp chẩn đoán EtherCAT.

### Bảng 9-1. Lỗi No. 1 không reset được

| Mã lỗi | Tên lỗi | Cấp độ | Reset được | 603Fh | 203Fh |
|---|---|---:|---|---|---|
| E101.0 | Tham số nhóm H02 trở lên bất thường | No. 1 | Không | 0x6320 | 0x01010101 |
| E101.1 | Lỗi tham số nhóm H00/H01 | No. 1 | Không | 0x6320 | 0x11010101 |
| E101.2 | Lỗi địa chỉ đọc/ghi sau khi số lượng tham số thay đổi | No. 1 | Không | 0x6320 | 0x21010101 |
| E101.9 | Lỗi kiểm tra khởi tạo thuộc tính tham số | No. 1 | Không | 0x0101 | 0x91010101 |
| E102.0 | Lỗi thiết lập truyền thông FPGA | No. 1 | Không | 0x7500 | 0x01020102 |
| E102.1 | Lỗi khởi động khởi tạo FPGA | No. 1 | Không | 0x7500 | 0x11020102 |
| E102.8 | Không khớp phiên bản FPGA và MCU | No. 1 | Không | 0x7500 | 0x81020102 |
| E104.1 | MCU hết thời gian phản hồi (MCU breakdown) | No. 1 | Không | 0x7500 | 0x11040104 |
| E104.2 | FPGA hết thời gian vận hành | No. 1 | Không | 0x7500 | 0x21040104 |
| E104.4 | Quá thời gian cập nhật lệnh MCU | No. 1 | Không | 0x7500 | 0x41040104 |
| E120.0 | Không xác định được model encoder | No. 1 | Không | 0x7122 | 0x01200120 |
| E120.1 | Không xác định được model động cơ | No. 1 | Không | 0x7122 | 0x11200120 |
| E120.2 | Không xác định được model bộ servo | No. 1 | Không | 0x7122 | 0x21200120 |
| E120.5 | Dòng điện động cơ và bộ servo không tương thích | No. 1 | Không | 0x7122 | 0x51200120 |
| E120.6 | FPGA không tương thích với model động cơ | No. 1 | Không | 0x7122 | 0x61200120 |
| E120.7 | Lỗi kiểm tra model | No. 1 | Không | 0x0120 | 0x71200120 |
| E120.8 | Lỗi kiểm tra tham số nhiệt độ mối nối | No. 1 | Không | 0x0120 | 0x81200120 |
| E136.0 | Lỗi kiểm tra tham số động cơ trong ROM encoder | No. 1 | Không | 0x7305 | 0x01360136 |
| E136.1 | Lỗi đọc tham số động cơ trong ROM encoder | No. 1 | Không | 0x7305 | 0x11360136 |
| E140.0 | Lỗi kiểm tra chip mã hóa | No. 1 | Không | 0x0140 | 0x01400140 |
| E140.1 | Tính toán khóa MCU thất bại | No. 1 | Không | 0x0140 | 0x21400140 |
| E140.2 | Lỗi phiên bản chip mã hóa | No. 1 | Không | 0x0140 | 0x31400140 |
| E201.0 | Quá dòng pha P | No. 1 | Không | 0x2312 | 0x02010201 |
| E201.1 | Quá dòng pha U | No. 1 | Không | 0x2312 | 0x12010201 |
| E201.2 | Quá dòng pha V | No. 1 | Không | 0x2312 | 0x22010201 |
| E201.4 | Quá dòng pha N | No. 1 | Không | 0x2312 | 0x42010201 |
| E210.0 | Đầu ra bị ngắn mạch xuống đất | No. 1 | Không | 0x2330 | 0x02100210 |
| E234.0 | Động cơ mất kiểm soát tốc độ (Runaway) | No. 1 | Không | 0x0234 | 0x02340234 |
| E740.0 | Quá thời gian truyền thông encoder tuyệt đối | No. 1 | Không | 0x0740 | 0x07400740 |
| E740.2 | Lỗi encoder tuyệt đối | No. 1 | Không | 0x7305 | 0x27400740 |
| E740.3 | Lỗi tính toán vị trí một vòng encoder tuyệt đối | No. 1 | Không | 0x7305 | 0x37400740 |
| E740.6 | Lỗi ghi encoder | No. 1 | Không | 0x7305 | 0x67400740 |
| E765.0 | Encoder Nikon quá nhiệt hoặc quá tốc | No. 1 | Không | 0x0765 | 0x07650765 |
| EA33.0 | Lỗi kiểm tra đọc/ghi encoder | No. 1 | Không | 0x7305 | 0x0A330A33 |
| EE12.0 | Lỗi khởi tạo EtherCAT | No. 1 | Không | 0x0E12 | 0x0E120E12 |
| EE16.0 | Lỗi truyền thông MCU và ESC | No. 1 | Không | 0x0E16 | 0x0E160E16 |

### Bảng 9-2. Lỗi No. 1 có thể reset – phần đã có trong trang PDF 88–89

| Mã lỗi | Tên lỗi | Cấp độ | Reset được | 603Fh | 203Fh |
|---|---|---:|---|---|---|
| E150.0 | Trạng thái an toàn STO được kích hoạt | No. 1 | Có | 0x0150 | 0x01500150 |
| E150.1 | Trạng thái đầu vào STO bất thường | No. 1 | Có | 0x0150 | 0x11500150 |
| E150.2 | Lỗi nguồn 5 V Buffer | No. 1 | Có | 0x0150 | 0x21500150 |
| E150.3 | Chẩn đoán phần cứng mạch đầu vào STO thất bại | No. 1 | Có | 0x0150 | 0x31500150 |
| E150.4 | Chẩn đoán phần cứng PWM Buffer thất bại | No. 1 | Có | 0x0150 | 0x41500150 |
| E208.2 | Quá thời gian truyền thông encoder | No. 1 | Có | 0x0208 | 0x22080208 |
| E208.4 | Quá thời gian vận hành vòng dòng điện FPGA | No. 1 | Có | 0x0208 | 0x42080208 |
| E320.0 | Điện trở tái sinh quá tải | No. 1 | Có | 0x0320 | 0x03200320 |
| E400.0 | Quá áp mạch chính | No. 1 | Có | 0x3210 | 0x04000400 |
| E410.0 | Thấp áp mạch chính | No. 1 | Có | 0x3220 | 0x04100410 |
| E410.1 | Mất điện mạch chính | No. 1 | Có | 0x0410 | 0x14100410 |
| E500.0 | Động cơ quá tốc | No. 1 | Có | 0x8400 | 0x05000500 |
| E500.1 | Tràn giá trị phản hồi tốc độ | No. 1 | Có | 0x8400 | 0x15000500 |
| E500.2 | Xung phản hồi vị trí FPGA quá tốc | No. 1 | Có | 0x0500 | 0x25000500 |
| E602.0 | Tự động chỉnh góc thất bại | No. 1 | Có | 0x0602 | 0x06020602 |
| E602.2 | Đảo thứ tự pha U/V/W | No. 1 | Có | 0x0602 | 0x26020602 |
| E605.0 | Tốc độ quá cao khi bật S-ON | No. 1 | Có | 0x8400 | 0x06050605 |
| E620.0 | Động cơ quá tải | No. 1 | Có | 0x3230 | 0x06200620 |
| E630.0 | Bảo vệ quá nhiệt khi động cơ bị kẹt | No. 1 | Có | 0x7121 | 0x06300630 |
| E640.0 | Quá nhiệt mối nối IGBT | No. 1 | Có | 0x4210 | 0x06400640 |
| E640.1 | Quá nhiệt diode hồi tiếp | No. 1 | Có | 0x0640 | 0x16400640 |
| E650.0 | Quá nhiệt bộ tản nhiệt | No. 1 | Có | 0x4210 | 0x06500650 |
| E660.0 | Nhiệt độ động cơ quá cao | No. 1 | Có | 0x4210 | 0x06600660 |
| E939.0 | Cáp nguồn động cơ bị ngắt | No. 1 | Có | 0x0939 | 0x09390939 |

### Bảng 9-3. Lỗi No. 2 có thể reset – phần đã có trong trang PDF 89

| Mã lỗi | Tên lỗi | Cấp độ | Reset được | 603Fh | 203Fh |
|---|---|---:|---|---|---|
| E122.1 | Nhiều DI được gán cùng một chức năng | No. 2 | Có | 0x6320 | 0x11220122 |
| E122.3 | Giới hạn trên ở chế độ quay quá cao | No. 2 | Có | 0x6320 | 0x31220122 |
| E420.0 | Mất pha mạch chính | No. 2 | Có | 0x3130 | 0x04200420 |
| E430.0 | Thấp áp nguồn mạch điều khiển | No. 2 | Có | 0x3120 | 0x04300430 |
| E661.0 | STune thất bại | No. 2 | Có | 0x0661 | 0x06610661 |
| E662.0 | ETune thất bại | No. 2 | Có | 0x0662 | 0x06620662 |
| E664.0 | Cộng hưởng quá mạnh | No. 2 | Có | 0x0664 | 0x06640664 |
| E731.0 | Lỗi pin encoder | No. 2 | Có | 0x7305 | 0x07310731 |

Bảng mã lỗi ở trang PDF 90–91 được tiếp tục tại mục 10 bên dưới. Trang PDF 92 chỉ có mã tài liệu 19011908B00.

---

## Đối chiếu nguồn và tiến độ

- Nguồn: `cổng tải OEM Inovance (https://www.inovance.eu/south-korea/downloads)`
- Data Code: **19011908**
- Revision: **B00 (04/2023)**
- Phạm vi đã dịch: **trang PDF 1–92/93**.
- Đã dịch xong phần nội dung và bảng tổng hợp mã lỗi; vẫn cần một lượt rà soát kỹ thuật toàn văn trước khi gắn nhãn bản dịch hoàn chỉnh.

### Lưu ý khi cấu hình EtherCAT và bảo vệ

1. Không tự ý tăng ngưỡng mất đồng bộ, watchdog hoặc thay đổi SM/PDO chỉ để xóa cảnh báo. Phải kiểm tra chu kỳ SYNC, cáp, nối đất, cấu hình ESI/XML và tải CPU master.
2. Không đổi chiều cổng IN/OUT khi hệ thống đang hoạt động; phải dừng và cô lập theo quy trình.
3. Không nạp XML/ESI hoặc thay đổi tham số EtherCAT nếu chưa xác nhận đúng phiên bản bộ servo và cấu hình PLC.
4. Những mã trong bảng tổng hợp có cấp độ/reset khác nhau; không suy luận rằng mọi lỗi đều có thể reset chỉ vì keypad cho phép thao tác reset.


# 10. Bảng mã lỗi – phần cuối
*Trang PDF 90–92*

### Bảng 10-1. Lỗi No. 2 có thể reset – phần tiếp theo

| Mã lỗi | Tên lỗi | Cấp độ | Reset được | 603Fh | 203Fh |
|---|---|---:|---|---|---|
| E733.0 | Lỗi đếm nhiều vòng encoder | No. 2 | Có | 0x7305 | 0x07330733 |
| E735.0 | Tràn bộ đếm nhiều vòng encoder | No. 2 | Có | 0x7305 | 0x07350735 |
| E760.0 | Encoder quá nhiệt | No. 2 | Có | 0x4210 | 0x07600760 |
| EB00.0 | Sai lệch vị trí quá lớn | No. 2 | Có | 0x8611 | 0x0B000B00 |
| EB00.1 | Tràn sai lệch vị trí | No. 2 | Có | 0x8611 | 0x1B000B00 |
| EB01.1 | Mức tăng tham chiếu vị trí trong một lần quá lớn | No. 2 | Có | 0x6320 | 0x1B010B01 |
| EB01.2 | Mức tăng tham chiếu vị trí liên tục quá lớn | No. 2 | Có | 0x6320 | 0x2B010B01 |
| EB01.3 | Tràn tham chiếu | No. 2 | Có | 0x6320 | 0x3B010B01 |
| EB01.4 | Vị trí đích vượt giới hạn vị trí một vòng cơ khí ở chế độ tuyệt đối một vòng | No. 2 | Có | 0x6320 | 0x4B016B01 |
| EB03.0 | Tỷ số electronic gear vượt giới hạn H05.02 | No. 2 | Có | 0x0B03 | 0x0B030B03 |
| EB03.1 | Tỷ số electronic gear 1 vượt giới hạn | No. 2 | Có | 0x0B03 | 0x1B030B03 |
| EE08.0 | Mất tín hiệu đồng bộ SYNC | No. 2 | Có | 0x0E08 | 0x0E080E08 |
| EE08.1 | Lỗi chuyển đổi trạng thái | No. 2 | Có | 0x0E08 | 0x1E080E08 |
| EE08.3 | Cáp mạng kết nối không đúng | No. 2 | Có | 0x0E08 | 0x3E080E08 |
| EE08.4 | Lỗi bảo vệ mất khung dữ liệu | No. 2 | Có | 0x0E08 | 0x4E080E08 |
| EE08.5 | Lỗi truyền khung dữ liệu | No. 2 | Có | 0x0E08 | 0x5E080E08 |
| EE08.6 | Quá thời gian cập nhật dữ liệu | No. 2 | Có | 0x0E08 | 0x6E080E08 |
| EE09.0 | Lỗi cài đặt giới hạn vị trí phần mềm | No. 2 | Có | 0x6320 | 0x0E090E09 |
| EE09.1 | Lỗi cài đặt điểm gốc | No. 2 | Có | 0x6320 | 0x1E090E09 |
| EE09.2 | Tỷ số gear vượt giới hạn | No. 2 | Có | 0x6320 | 0x2E090E09 |
| EE09.3 | Lỗi cài đặt phương thức homing | No. 2 | Có | 0x6320 | 0x3E090E09 |
| EE09.5 | Ánh xạ PDO vượt giới hạn | No. 2 | Có | 0x6320 | 0x5E090E09 |

### Bảng 10-2. Lỗi No. 2 có thể reset – phần cuối

| Mã lỗi | Tên lỗi | Cấp độ | Reset được | 603Fh | 203Fh |
|---|---|---:|---|---|---|
| EE10.0 | Lỗi cài đặt Mailbox | No. 2 | Có | 0x0E10 | 0x0E100E10 |
| EE10.1 | Lỗi cài đặt SM2 | No. 2 | Có | 0x0E10 | 0x1E100E10 |
| EE10.2 | Lỗi cấu hình SM3 | No. 2 | Có | 0x0E10 | 0x2E100E10 |
| EE10.3 | Lỗi cài đặt PDO watchdog | No. 2 | Có | 0x0E10 | 0x3E100E10 |
| EE10.4 | Bảo vệ lỗi PLL chưa hoàn tất (không có tín hiệu đồng bộ) | No. 2 | Có | 0x0E10 | 0x4E100E10 |
| EE11.0 | Lỗi kiểm tra ESI | No. 2 | Có | 0x5530 | 0x0E110E11 |
| EE11.1 | Lỗi đọc EEPROM | No. 2 | Có | 0x5530 | 0x1E110E11 |
| EE11.2 | Cập nhật EEPROM thất bại | No. 2 | Có | 0x5530 | 0x2E110E11 |
| EE11.3 | ESI không khớp với bộ servo | No. 2 | Có | 0x0E11 | 0x3E110E11 |
| EE13.0 | Lỗi cài đặt chu kỳ đồng bộ EtherCAT | No. 2 | Có | 0x6320 | 0x0E130E13 |
| EE15.0 | Sai lệch chu kỳ đồng bộ EtherCAT quá lớn | No. 2 | Có | 0x0E15 | 0x0E150E15 |

### Trang cuối tài liệu
*Trang PDF 92*

Mã nhận dạng tài liệu ở trang cuối: **19011908B00**.

---

## Hoàn tất phần dịch theo trang – chờ rà soát kỹ thuật

- Nguồn: `SV660N Series Servo Drive Troubleshooting Guide`
- Data Code: **19011908**
- Revision: **B00 – 04/2023**
- Tổng số trang PDF: **93**.
- Phạm vi nội dung văn bản đã dịch: **trang PDF 1–92/93**.
- Trang PDF 93 không có văn bản trích xuất trong bản text; cần xem hình trang gốc để xác nhận có nội dung đồ họa hay chỉ là trang bìa cuối.
- Các chương chính đã được dịch: lời nói đầu, an toàn, phân cấp lỗi và reset, mã cảnh báo, mã lỗi, danh sách cảnh báo và bảng mã lỗi.
- Đây là **bản dịch theo từng trang đã đi hết tài liệu**, chưa được gọi là bản dịch đã kiểm định cuối cùng. Bước tiếp theo là đối chiếu lại toàn bộ bảng, ký hiệu, giá trị hex, trang gốc và các câu có dấu hiệu lỗi trong PDF.

### Các điểm cần rà soát đặc biệt
1. E140.1/E140.2: phần mô tả và bảng nguyên nhân trong PDF không nhất quán.
2. E400.0: nhãn “undervoltage level” trong đoạn mô tả không khớp với mã lỗi quá áp.
3. EB03.1: câu giải pháp của bản gốc không rõ nghĩa.
4. Các biểu tượng an toàn và một số bố cục bảng không được trích xuất thành văn bản; phải xem trực tiếp trang PDF trước khi hoàn tất kiểm định.
5. Bảng mã lỗi No. 2/No. 3 cần đối chiếu từng mã và từng giá trị 603Fh/203Fh với hình PDF gốc.


> **Đính chính đánh số trang sau rà soát:** Các phần Fault Codes từ mục 6 trở đi đã được đối chiếu lại theo số trang PDF vật lý. Các tham chiếu trước đó bị lệch +1 do vị trí dấu ngắt trang trong file text trích xuất; toàn bộ nhãn trang trong phần 6–10 đã được hiệu chỉnh về số trang PDF thực. Trang 93 không có text extraction, nên không tính là trang nội dung đã dịch.
