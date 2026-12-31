# NHẬT KÝ DỰ ÁN – REPAIR HANDBOOK
*Cập nhật: 31/12/2026*

## 1. Định hướng đã thống nhất

Người dùng muốn xây dựng **sổ tay sửa chữa máy thực dụng**, dùng để tra cứu và xử lý sự cố từ manual, datasheet và kinh nghiệm sửa chữa thực tế. Trợ lý chủ động giữ vai trò định hướng kỹ thuật, đề xuất thứ tự công việc và cảnh báo khi dự án có nguy cơ đi chệch mục tiêu. Người dùng dễ bị phân tán giữa nhiều ý tưởng; vì vậy mỗi lần làm việc cần chốt rõ việc đang làm, việc tiếp theo và việc chưa làm. Không mở rộng tràn lan khi hạng mục hiện tại chưa đạt chuẩn.

## 2. Nguyên tắc bắt buộc

1. **Manual gốc là căn cứ chính.** Khi có PDF đúng model/revision, phải dịch và đối chiếu theo từng chương, mục, bảng và trang; không thay bản dịch bằng vài đoạn tóm tắt.
2. Phân loại trung thực từng tài liệu:
   - **Bản dịch đầy đủ:** đã đối chiếu toàn bộ manual gốc từ đầu đến cuối.
   - **Bản dịch một phần:** ghi rõ chương/mục/trang đã dịch.
   - **Hướng dẫn tra cứu:** nội dung biên soạn để hỗ trợ chẩn đoán, không phải bản dịch.
   - **Chưa có bản gốc đối chiếu:** chưa có PDF đúng model/revision.
3. Không tự tạo hoặc suy đoán mã lỗi, chân đấu, tham số, giá trị điện áp/dòng/điện trở, ngưỡng đo hay trình tự hiệu chỉnh. Nội dung suy luận AI phải được đánh dấu là gợi ý và kiểm tra lại theo manual.
4. Giữ nguyên mã model, mã lỗi, tên tham số, ký hiệu chân, đơn vị và thuật ngữ cần thiết. Bảng biểu, sơ đồ, cảnh báo, quy trình đo và hiệu chỉnh phải được giữ đầy đủ trong phạm vi đã công bố dịch.
5. **Không tự đánh dấu pan bệnh là “Đã kiểm chứng”.** Chỉ xác nhận khi có bằng chứng sửa chữa thực tế; ghi rõ model, triệu chứng, phép đo, nguyên nhân và kết quả.
6. An toàn điện và cơ khí là bắt buộc. Không hướng dẫn thử nghiệm nguy hiểm, bypass liên động hoặc đo sống thiếu điều kiện an toàn.
7. Không coi GitHub Actions đang chạy/chờ là đã triển khai. Chỉ xác nhận website cập nhật khi workflow thành công.

## 3. Tình trạng ghi nhận ngày 27/12/2026

- Repo: [Vodanhhp/Repair-Handbook](https://github.com/Vodanhhp/Repair-Handbook)
- Thư mục tài liệu: [manuals/](https://github.com/Vodanhhp/Repair-Handbook/tree/main/manuals)
- Số lượng file và PDF trong repository đã thay đổi theo các lần cập nhật; luôn dùng `manuals/INVENTORY.md` và GitHub tree hiện tại làm nguồn kiểm kê, không dựa vào con số lịch sử trong nhật ký.
- Đã nhận ra nhiều file tiếng Việt trước đây chỉ là bản tóm tắt/hướng dẫn ngắn, không tương xứng với manual gốc. Không được tiếp tục giới thiệu các file đó là bản dịch đầy đủ.
- Đã mở rộng 6 hướng dẫn PLC (Siemens, Mitsubishi, Omron, Delta, Schneider, LS) theo hướng tra cứu thực địa. **Đây vẫn là hướng dẫn biên soạn, chưa phải bản dịch toàn văn manual.**
- Đã tạo `manuals/README.md` để giải thích trạng thái và quy tắc tài liệu.
- Các nhóm INVT, AVR, máy phát điện và servo vẫn cần rà soát nguồn gốc, đúng model/revision và mức độ dịch. Một số nhóm có tài liệu gốc, nhưng cần ghép đúng PDF với đúng file tiếng Việt trước khi dịch.
- Một số PDF trong kho là catalogue hoặc tài liệu hướng dẫn riêng, không được mặc định xem là manual sửa chữa đầy đủ.
- Gần đây đã thêm chức năng ghi nhận sửa chữa thực tế ở từng pan; dữ liệu hiện lưu trong localStorage của trình duyệt, chưa đồng bộ giữa các thiết bị/tài khoản.

## 4. Lộ trình ưu tiên – không nhảy cóc

### Giai đoạn A – Kiểm kê và ghép đúng tài liệu gốc
- [ ] Liệt kê toàn bộ PDF trong `manuals/original/`: tên, hãng, model/series, loại tài liệu, revision/ngày phát hành, số trang.
- [ ] Liệt kê toàn bộ file tiếng Việt và số từ/số mục.
- [ ] Ghép từng file tiếng Việt với PDF gốc tương ứng; đánh dấu thiếu nguồn, sai model hoặc chưa xác định được revision.
- [ ] Chọn đúng manual sửa chữa/vận hành/bảo trì; tách catalogue khỏi manual.
- [ ] Cập nhật trạng thái cho từng tài liệu trong danh mục.

### Giai đoạn B – Làm một bản dịch mẫu đạt chuẩn
- [ ] Chọn một manual có PDF gốc đầy đủ, đúng model và có giá trị thực tế cho công việc sửa chữa.
- [ ] Dịch theo từng chương, giữ nguyên cấu trúc, bảng lỗi, sơ đồ, thông số, cảnh báo và quy trình.
- [ ] Đối chiếu ngược từng phần với PDF gốc; ghi số trang nguồn.
- [ ] Kiểm tra thuật ngữ kỹ thuật và tính nhất quán.
- [ ] Chỉ sau khi bản mẫu đạt chuẩn mới áp dụng quy trình đó cho các manual khác.

### Giai đoạn C – Dịch lần lượt theo ưu tiên
- [ ] Ưu tiên tài liệu phục vụ máy và thiết bị người dùng thường sửa chữa; sau đó mới mở rộng sang các dòng khác.
- [ ] Mỗi manual hoàn thành phải có trạng thái, model/revision, nguồn PDF, phạm vi trang đã dịch và ngày cập nhật.
- [ ] Nếu chưa có PDF gốc đúng model, chỉ được viết hướng dẫn tra cứu riêng; không gọi đó là bản dịch.

### Giai đoạn D – Nâng chất lượng dữ liệu pan bệnh
- [ ] Mỗi pan cần triệu chứng, điều kiện xuất hiện, nguyên nhân có căn cứ, thứ tự kiểm tra, phép đo, hướng khắc phục và cảnh báo an toàn.
- [ ] Liên kết pan với đúng manual/chương/trang khi có căn cứ.
- [ ] Tách rõ “gợi ý AI”, “theo manual” và “đã xác nhận bằng sửa chữa thực tế”.
- [ ] Thu thập ghi nhận thực tế để cải thiện nội dung, không tự nâng trạng thái xác thực.

## 5. Cách làm việc từ nay

Mỗi phiên làm việc cần bắt đầu bằng việc xác định **đang ở giai đoạn nào và đầu việc kế tiếp duy nhất là gì**. Hoàn thành một đầu việc thì cập nhật nhật ký, ghi commit và trạng thái triển khai. Nếu phát hiện việc mới hấp dẫn nhưng chưa phải ưu tiên, ghi vào mục việc để sau, không chuyển hướng ngay.

Trợ lý được chủ động đề xuất và phản biện, không chỉ đồng ý theo mọi ý tưởng. Khi dữ liệu chưa đủ, phải nói rõ còn thiếu gì và dừng ở mức kết luận có thể chứng minh. Người dùng không cần tự nhớ toàn bộ lộ trình; nhật ký này là điểm khôi phục tiến độ sau mỗi lần quay lại.

## 6. Việc kế tiếp

**Việc kế tiếp duy nhất: hoàn thành bảng kiểm kê 21 PDF gốc và ghép chúng với 39 tài liệu Markdown hiện có.** Chưa dịch tràn lan thêm tài liệu mới trước khi biết chính xác tài liệu gốc nào đang có, tài liệu nào thiếu và file tiếng Việt nào cần làm lại.


## 7. Ý tưởng sản phẩm – lời mời cài đặt PWA trên Android (27/12/2026)

Đã thống nhất đưa vào danh sách cải tiến sau, **chưa triển khai ngay** vì ưu tiên hiện tại vẫn là kiểm kê và đối chiếu tài liệu gốc.

- Khi người dùng truy cập Repair Handbook bằng Android và đã sử dụng trang một lúc, hiển thị lời mời cài đặt PWA.
- Không bật ngay khi vừa vào trang. Dự kiến chờ khoảng 30–45 giây và ưu tiên chỉ hiện sau khi người dùng có tương tác/tra cứu.
- Lời mời dạng nhỏ, không che nội dung: “Cài Repair Handbook – Tra cứu tài liệu và lỗi máy nhanh hơn”.
- Có lựa chọn “Cài đặt” và “Để sau”. Nếu từ chối, tạm ẩn khoảng 7 ngày; nếu đã cài thì không hiện lại.
- Dùng sự kiện cài đặt PWA của trình duyệt (ví dụ `beforeinstallprompt` khi được hỗ trợ), không tự tải APK.
- Nếu trình duyệt không cung cấp lời mời cài đặt trực tiếp, có thể hiển thị hướng dẫn thêm vào màn hình chính.
- Chỉ hiển thị khi trang đáp ứng điều kiện cài đặt PWA và không làm phiền người dùng; cần kiểm tra trên Android Chrome thực tế.


## 8. Tiến độ kiểm kê cấu trúc repo – 27/12/2026

Đã truy vấn trực tiếp danh sách file trên nhánh `main` của GitHub và xác nhận lại số lượng:

- **21 PDF** trong `manuals/original/` (không phải 20 như số liệu cũ).
- **39 file Markdown tổng cộng**, gồm **38 tài liệu kỹ thuật và 1 README** (không phải 39 tài liệu kỹ thuật).
- Đã tạo `manuals/INVENTORY.md` với danh sách PDF và ghép sơ bộ theo model/series với các file Markdown.
- Đã cập nhật `manuals/README.md` và nhật ký theo số lượng chính xác.
- Ghép theo tên model chỉ là ứng viên, chưa chứng minh nội dung Markdown đã được dịch từ PDF đó.
- Chưa xác minh số trang, tiêu đề bên trong PDF, revision chính xác và mức độ tương ứng theo từng chương. Chưa có cơ sở gọi file Markdown nào là bản dịch đầy đủ.

**Nhận xét quan trọng:** trong 21 PDF có catalogue, tài liệu commissioning, operating instructions, troubleshooting và product/user manuals. Phải phân loại đúng loại tài liệu trước khi chọn bản dịch mẫu.

### Việc tiếp theo duy nhất

Tiếp tục Giai đoạn A: lấy metadata và mục lục của 21 PDF (số trang, tiêu đề, model, revision/ngày phát hành, loại tài liệu), sau đó so sánh nội dung từng file Markdown với nguồn phù hợp. Không bắt đầu dịch mới ở bước này.


## 9. Tiếp tục kiểm kê nguồn tài liệu – 27/12/2026

Đã tiếp tục triển khai trên GitHub nhánh `main`:

- Xác nhận lại: 21 PDF gốc; 40 Markdown trong `manuals/` (38 tài liệu kỹ thuật + 1 README + 1 file kiểm kê).
- Sửa tiêu đề bảng kiểm kê bị ghi nhầm “20 PDF” thành “21 PDF”.
- Bổ sung metadata tham chiếu có căn cứ cho 4 tài liệu:
  - Delta ASDA-A2 User Manual: 781 trang, ấn bản 11/01/2024.
  - Inovance SV660N Commissioning Guide: Data code 19011433, revision A02, 192 trang.
  - Leadshine EL7 User Manual: Rev 1.0, ngày 13/04/2022; mục xử lý alarm từ trang 108.
  - Panasonic MINAS A6 Operating Instructions (Overall): nguồn tham chiếu công khai 560 trang.
- Các metadata trên vẫn phải được xác nhận là trùng đúng file PDF đang lưu trong repo; chưa được coi là kiểm tra trực tiếp toàn bộ PDF.
- Đã liên kết `manuals/INVENTORY.md` từ README gốc.

Commit:
- `72a084481aa51f9750fe24586bf1f7c276004baa` — sửa số lượng và trạng thái metadata.
- `253349d8881e8c37e58cefe59d5cd72044b5f34a` — bổ sung metadata tham chiếu.
- Ghi chú cập nhật README: `67d5b837239debe25df8defd8772b04095db5bd0`.

**Việc tiếp theo duy nhất:** tiếp tục xác minh metadata của các PDF còn lại (trang bìa, số trang, revision, loại tài liệu), sau đó mới đối chiếu từng Markdown. Chưa bắt đầu dịch thêm hoặc mở rộng danh mục thiết bị.


### Bổ sung metadata tham chiếu trong lượt tiếp tục

- Siemens SINAMICS G120C: xác định được ấn bản Operating Instructions 02/2026, FW V4.7 SP14, mã A5E34263257B AM; chưa ghi số trang vì chưa xác nhận trang cuối của PDF trong repo.
- Delta ASDA-B2: tìm được tài liệu User Manual bản tham chiếu 2023, 351 trang; cần xác nhận trùng đúng ấn bản file trong repo.
- Mitsubishi MR-JE: tìm được tài liệu Instruction Manual cùng series có chương Troubleshooting/Alarm list; chưa đủ căn cứ khẳng định trùng đúng file troubleshooting trong repo.
- Yaskawa Sigma-7S: kết quả tìm kiếm hiện có các manual chuyên biệt theo option/application, chưa đủ căn cứ để ghép với file Product Manual chung trong repo.

Commit kiểm kê bổ sung: `117fd5e0f117f1f9d4297aab789967db7c3ecb1d`.

Tiếp tục chỉ cập nhật metadata khi nguồn khớp đúng model/tài liệu; không tự lấy manual cùng series để thay thế một manual khác.


## 10. Tiếp tục xác minh nguồn manual – 27/12/2026

Đã tra cứu danh mục tải tài liệu chính hãng và cập nhật mục G trong `manuals/INVENTORY.md`.

- Fuji ALPHA7 VC: hãng xác nhận manual VC riêng, mã 24C7-E-0147; cần đối chiếu mã trên PDF repo.
- SANYO DENKI SANMOTION R 3E: tìm được manual M0010973C cho Type S, AC 200 V, analog/pulse, linear motor. Không áp dụng nhầm cho biến thể rotary/EtherCAT.
- Mitsubishi MR-JE: tìm được mã troubleshooting SH-030166 Ver.G và positioning mode SH-030150 Ver.D trên danh mục hãng; cần xác nhận PDF repo trùng mã/phiên bản.
- Panasonic MINAS A6: trang hãng liệt kê Operating Instructions (Overall), tiếng Anh, 63.0 MB, cập nhật 27/04/2026; dung lượng gần file repo nhưng vẫn cần xác minh revision.
- Yaskawa Sigma-7S: Product Manual có nhiều tài liệu riêng theo option/application; file tên chung hiện chưa ghép được.
- Siemens V90 PN: kết quả hiện có là V-ASSISTANT Online Help/Information Guide, không phải Operating Instructions; giữ trạng thái chưa xác minh.

Commit kiểm kê: `f8694663b76ba703145b06676796498e5579ea3d`.

**Việc tiếp theo:** đọc metadata ngay trên bìa/trang revision của các PDF repo để chốt mã tài liệu và revision; không suy diễn theo tên series.


## 11. Rà soát toàn bộ 38 tài liệu kỹ thuật – 27/12/2026

Đã tiếp tục kiểm tra trực tiếp trên nhánh `main`:

- Xác nhận thư mục `manuals/` hiện có **40 file Markdown**: 38 tài liệu kỹ thuật, 1 README và 1 bảng kiểm kê `INVENTORY.md`. Thư mục `manuals/original/` có **21 PDF**.
- Sửa các số liệu cũ trong `manuals/INVENTORY.md`, `manuals/README.md` và nhật ký: trước đó đã bỏ sót file kiểm kê khi đếm Markdown; đồng thời sửa chỗ còn ghi 20 PDF thành 21 PDF.
- Đọc phần mở đầu, tiêu đề mục và đếm từ của đủ 38 file kỹ thuật. Đã thêm bảng rà soát ở mục H trong `manuals/INVENTORY.md`.
- Kết quả: nội dung hiện có chủ yếu là ghi chú kỹ thuật, tóm lược mã lỗi và hướng dẫn chẩn đoán thực địa. Delta ASDA-A2/B2 tự mô tả là diễn giải chọn lọc manual, nhưng chưa có phạm vi trang/chương đầy đủ. Chưa có cơ sở xác nhận file nào là bản dịch toàn văn.
- Đã phân biệt rõ “có nguồn tham chiếu ngoài repo” với “đã đối chiếu PDF gốc lưu trong repo”. Không coi liên kết manual hãng hoặc tên file tương tự là bằng chứng đã dịch đúng nguồn.
- Chưa thể kiểm tra trực tiếp bìa, revision, mã tài liệu, số trang và mục lục của 21 PDF trong lượt này: công cụ GitHub hiện chỉ cung cấp được danh sách và metadata file PDF, chưa trích xuất được phần văn bản bên trong file nhị phân. Không điền số liệu theo phỏng đoán.

Các commit trong lượt này:
- `ee67da8a8a1585a1006ace80c220def4c0b313ac` — sửa số lượng file trong inventory.
- `dea10cc3feb3b91b0805fd98b3ca1eee35e863de` — sửa số lượng trong manuals README.
- `9071292013b655567d4f4df2dbb7a8880a06f478` — cập nhật số liệu trong nhật ký.
- `b160530eb1e73e667a80e2075271e2c68b9160b1` — rà soát đủ 38 tài liệu kỹ thuật và bổ sung bảng phân loại/số từ vào inventory.

### Kết luận và việc tiếp theo

Giai đoạn kiểm kê cấu trúc và rà soát sơ bộ 38 Markdown đã hoàn thành. **Giai đoạn A chưa thể đóng** vì còn thiếu bước đọc trực tiếp 21 PDF để xác nhận metadata và ghép nội dung theo trang.

Khi có khả năng trích xuất PDF, tiếp tục đối chiếu từng file gốc; ưu tiên xác nhận Delta ASDA-A2 User Manual để làm ứng viên bản dịch mẫu. Không mở thêm dòng thiết bị, không dịch hàng loạt và không triển khai lời mời cài PWA ở thời điểm này.


## 12. Sửa lỗi workflow GitHub Pages tự hủy – 27/12/2026

Trong lúc kiểm tra các lần deploy sau khi cập nhật inventory, phát hiện workflow `.github/workflows/pages.yml` có hai bước tự tải PDF rồi commit ngược về `main`, nhưng message commit không có `[skip ci]`. Vì workflow dùng `concurrency.cancel-in-progress: true`, commit do chính workflow tạo có thể kích hoạt lượt chạy mới và hủy lượt deploy đang thực hiện.

Đã sửa cả hai message commit đầu tiên để thêm `[skip ci]`, thống nhất với các bước archive phía sau. Mục tiêu là để workflow hiện tại tiếp tục đến bước upload/deploy, không tự kích hoạt vòng chạy mới chỉ vì nó lưu thêm PDF vào repo.

Commit sửa workflow: `0f3e2a69f7e8005516e8659f7825ee8a52cf1cf6`.

Các lần chạy trước đó đã có trạng thái `cancelled`; sau khi sửa, phải chờ một lượt chạy mới hoàn tất và kiểm tra `conclusion: success` mới xác nhận deploy thành công. Không được suy ra website đã cập nhật chỉ từ việc commit đã lên GitHub.


## 13. Đọc trực tiếp 21 PDF và chọn tài liệu pilot – 27/12/2026

Đã triển khai bước trích xuất PDF thật trên GitHub Actions, thay vì chỉ dựa vào tên file/kích thước. Workflow cài Poppler, chạy `pdfinfo` và `pdftotext -layout` trên toàn bộ PDF trong `manuals/original/`, rồi tạo báo cáo `manuals/PDF-SOURCE-AUDIT.md` gồm số trang, metadata, mẫu trang đầu và mẫu mục lục.

Kết quả kiểm tra:
- Xác nhận lại có **21 PDF gốc**; workflow run #164 (`52063927649`) hoàn tất **success**.
- Delta ASDA-A2 User Manual trong repo là **781 trang**; catalogue A2 riêng là 72 trang, không được nhầm catalogue với manual.
- Delta ASDA-B2 User Manual trong repo có 353 trang nhưng trang đầu/metadata cho thấy được đóng gói bởi Artisan Technology Group; tạm coi là nguồn nghi vấn, chưa dùng làm bản gốc chuẩn.
- Inovance SV660N Commissioning Guide trong repo là **407 trang**, không phải 192 trang như nguồn tham chiếu bên ngoài trước đó.
- Inovance SV660N Troubleshooting Guide là **93 trang**, mục lục có fault level/display, fault reset, warning codes, fault codes, internal faults và fault table.
- Panasonic MINAS A6 Operating Instructions trong repo là **681 trang**, không phải 560 trang như nguồn tham chiếu cũ.
- Omron 1S EtherCAT User's Manual là 1.060 trang; Yaskawa Sigma-7S PDF là manual EtherCAT (CoE) cụ thể, không phải manual chung cho mọi biến thể.
- Siemens G120C có dấu hiệu lỗi mã hóa ở phần text trích xuất trang đầu; phải xử lý trước khi dịch phần bị ảnh hưởng.
- Không có cơ sở xác nhận các file Markdown hiện tại là bản dịch toàn văn; chúng vẫn được phân loại là ghi chú/hướng dẫn tra cứu hoặc diễn giải chọn lọc.

Đã cập nhật `manuals/INVENTORY.md` để ghi kết quả trích xuất trực tiếp, phân loại đúng manual/catalogue/troubleshooting/commissioning và chỉ rõ các nguồn còn nghi vấn. Commit: `f2bd4f36b71c5a5a8c2748a9652c622c20442d0e`.

### Quyết định pilot

Chọn **Inovance SV660N Troubleshooting Guide (93 trang)** làm bản dịch pilot đầu tiên vì nội dung tập trung vào xử lý sự cố, phạm vi gọn hơn manual hàng trăm trang và có bảng mã lỗi rõ. File `INOVANCE-SV660N-VI.md` hiện chỉ khoảng 431 từ nên là ghi chú tóm tắt, không phải bản dịch.

### Việc tiếp theo duy nhất

Sửa workflow để trích xuất toàn văn riêng PDF SV660N Troubleshooting Guide thành artifact tạm (không commit toàn bộ text có bản quyền vào repo). Tải artifact về để dịch tuần tự theo trang/chương, đối chiếu từng mã lỗi và cảnh báo với PDF gốc. Chỉ sau khi pilot được kiểm tra mới mở rộng sang manual dài hơn.

Tính năng mời cài PWA trên Android vẫn để sau giai đoạn tài liệu; chưa triển khai.


### Bổ sung bước lấy toàn văn nguồn pilot

Đã sửa `.github/workflows/pages.yml` để trích xuất riêng toàn văn tiếng Anh của `INOVANCE_SV660N_Troubleshooting_Guide_EN.pdf` bằng `pdftotext -layout`, sau đó tải lên GitHub Actions artifact tạm có tên `sv660n-troubleshooting-source-text`, thời hạn lưu 3 ngày. File text không được commit vào repo và không được đưa vào GitHub Pages; chỉ dùng nội bộ để dịch/đối chiếu theo trang.

Commit workflow: `a38f0ac1d1944eabebef9f4af0cade4c0600e3d9`. Cần chờ workflow run mới hoàn tất, tải artifact, kiểm tra số dòng/số từ và bắt đầu dịch theo từng chương. Không khẳng định đã dịch xong cho đến khi đối chiếu đủ 93 trang.


## 14. Bản dịch pilot Inovance SV660N – phần 1 – 27/12/2026

Workflow run #165 (`52064214775`) hoàn tất **success**. Artifact `sv660n-troubleshooting-source-text` được tạo tạm thời, tải về và giải nén để đọc toàn văn. File text có 22.034 từ, 5.308 dòng; có 92 trang chứa text, trong khi PDF có 93 trang vật lý (một trang không có text trích xuất).

Đã xác nhận trực tiếp từ phần lời nói đầu của PDF:
- Tên: *SV660N Series Servo Drive Troubleshooting Guide*.
- Data Code: **19011908**.
- Revision: **B00**, tháng 04/2023.
- Revision B00 bổ sung cảnh báo E902.3 và sửa mô tả H0b.34 dạng hexadecimal.
- Nội dung mục lục: Safety Precautions; Fault Level and Display; Fault Reset; Description of Warning Codes; Fault Codes; List of Warning Codes; Fault Code Table.

Đã tạo file dịch riêng, không ghi đè file ghi chú kỹ thuật hiện có:
- `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`
- Commit: `63bf52329de3254e1fbfdd6b1f6272db178f420d`
- Phạm vi hoàn thành: trang PDF 1–15/93, gồm lời nói đầu, lịch sử revision, tài liệu liên quan, an toàn, phân cấp lỗi/hiển thị và reset lỗi.
- Phần tiếp theo: trang PDF 16–30, dịch trọn chương Description of Warning Codes.

Lưu ý kỹ thuật: text extraction không thể hiện đầy đủ một số biểu tượng hình ảnh ở trang an toàn; bản dịch giữ định nghĩa bằng chữ và không tự gán nhãn biểu tượng chưa đọc được. Các mã, tham số, thời gian và điều kiện trong phần dịch được giữ theo nguồn gốc.

**Nguyên tắc:** giữ file `INOVANCE-SV660N-VI.md` làm ghi chú tra cứu cũ; file mới là bản dịch theo từng trang, chỉ gắn nhãn “bản dịch đầy đủ” sau khi hoàn tất và đối chiếu đủ toàn bộ tài liệu.


## 15. Mở rộng bản dịch pilot SV660N đến trang 30 – 27/12/2026

Đã tiếp tục dịch trực tiếp từ file text trích xuất của PDF gốc và cập nhật:
- `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`: hoàn thành phần 1, trang PDF 1–15 và phần 2, trang PDF 16–30.
- Nội dung mới bao gồm các mã cảnh báo E108.0–E108.4, E120.3, E121.0, E122.0, E600.0, E601.0–E601.2, E730.0, E900.0, E901.0, E902.0–E902.3, E908.0, E909.0, E910.0, E920.0, E922.0, E924.0, E941.0, E942.0, E950.0, E952.0, E980.0 và EA41.0.
- Một câu trong bảng kiểm tra E600.0 ở trang PDF 19 bị lỗi bố cục khi trích xuất text; đã đánh dấu cần kiểm tra hình gốc, không tự tạo ngưỡng kỹ thuật.
- Giữ nguyên file `INOVANCE-SV660N-VI.md` làm ghi chú cũ; không ghi đè hoặc gọi nhầm nó là bản dịch toàn văn.
- Cập nhật `manuals/README.md` và `manuals/INVENTORY.md`: hiện có 42 file Markdown trong thư mục, gồm 39 tài liệu kỹ thuật, README, inventory và PDF audit report.

Commits:
- `7da476fdee16bdb372c6e2f7d61918f7aa32625b` — dịch cảnh báo SV660N trang 16–30.
- `0c24be69bf9baa4499f63c1f689630873f32edfb` — cập nhật danh mục và tiến độ dịch.
- `c76b5a695cc2c88e79f57f51af7100758d06f5d9` — cập nhật inventory và số lượng file.

### Việc tiếp theo duy nhất

Tiếp tục dịch **trang PDF 31–45**, thuộc chương Fault Codes. Giữ bảng nguyên nhân/cách xác nhận/giải pháp, ghi rõ tham số và trang gốc; khi gặp nội dung text extraction không rõ thì đánh dấu để kiểm tra hình PDF, không suy đoán. PWA install prompt vẫn để sau giai đoạn tài liệu.


## 16. Bản dịch pilot SV660N mở rộng đến trang 45 – 27/12/2026

Đã tiếp tục đọc trực tiếp nội dung PDF gốc từ artifact text của workflow và dịch phần đầu chương **Fault Codes**, trang PDF 31–45.

### Phạm vi mới
- File: `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`
- Commit bản dịch: `d45d26449ff23d3dbc4e9e9f9c3cdf553b4e9ad6`
- Đã bổ sung các mã: E101.0, E101.1, E101.2, E101.9, E102.0, E102.1, E102.8, E104.1, E104.2, E104.4, E120.0, E120.1, E120.2, E120.5, E120.6, E120.7, E120.8, E122.1, E122.3, E136.0, E136.1, E140.0, E140.1, E140.2, E150.0–E150.4, E201.0, E201.1, E201.2 và E201.4.
- Giữ nguyên tên tham số, giá trị cài đặt, mã chức năng, ngưỡng và tên tín hiệu theo tài liệu.
- Đánh dấu sự không nhất quán trong mô tả E140.1/E140.2 của chính tài liệu gốc; không tự hoán đổi nội dung.
- Bổ sung cảnh báo về đo cách điện: phải cô lập và tháo tách khỏi bộ servo; tuyệt đối không megger trực tiếp đầu ra U/V/W hoặc đo qua encoder/bo điện tử. Không vô hiệu hóa STO, không tự nạp firmware MCU/FPGA.

### Cập nhật chỉ mục
- `manuals/README.md` cập nhật tiến độ 1–45/93.
- `manuals/INVENTORY.md` cập nhật ước lượng 13.446 từ và tiến độ 1–45/93.
- Commit README: `9d734dbdfb966b3db16290dd912745bb1d13c47f`.
- Commit inventory: `18f3039e4550ebfff41e5c5de3357ac9033428fb`.

### Bước kế tiếp
Tiếp tục dịch **trang PDF 46–60** từ Fault Codes, không mở thêm họ thiết bị mới. Sau mỗi phần, cập nhật tiến độ, đối chiếu các bảng và kiểm tra lỗi dịch thuật trước khi coi là hoàn tất.


## 17. Bản dịch pilot SV660N mở rộng đến trang 60 – 27/12/2026

Đã dịch tiếp trực tiếp từ văn bản trích xuất PDF gốc, trang PDF 46–60, tiếp tục chương Fault Codes.

### Phạm vi mới
- File: `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`
- Commit bản dịch: `86c90000d26da6e72cd57c5c60bf7f8c8103d44d`
- Bổ sung và hoàn thiện các mục: E201.4 (phần tiếp), E208.2, E208.4, E210.0, E234.0, E320.0, E400.0, E410.0, E410.1, E420.0, E430.0, E500.0, E500.1, E500.2, E602.0, E602.2, E605.0, E620.0 và phần đầu E630.0.
- Giữ nguyên tham số, object dictionary, giá trị điện áp, cấp điện áp và tên chế độ điều khiển như CSP/PP/HM/PV/CSV.
- Đánh dấu lỗi diễn đạt trong nguồn E400.0: bảng gọi 420 V/760 V là “undervoltage level” dù mã lỗi là quá áp; không tự sửa thành dữ kiện đã xác minh.
- Ghi rõ E630.0 còn tiếp tục từ trang PDF 61.
- Bổ sung cảnh báo về điện áp bus/tụ DC, điện trở tái sinh, không ẩn runaway hoặc vô hiệu hóa phát hiện mất pha chỉ để máy chạy lại.

### Cập nhật chỉ mục
- `manuals/README.md` cập nhật tiến độ 1–60/93.
- `manuals/INVENTORY.md` cập nhật ước lượng 17.879 từ và tiến độ 1–60/93.
- Commit README: `ca9b57459d5bf4a670de0dcc4eb7ac8bab370bca`.
- Commit inventory: `d33b31ddc2577fdeaf5cc08f782e13b9c6af6da9`.

### Bước kế tiếp
Tiếp tục dịch **trang PDF 61–75**, bắt đầu bằng phần tiếp theo của E630.0. Đối chiếu kỹ các ngưỡng điện áp và cảnh báo; nếu văn bản nguồn tự mâu thuẫn thì phải đánh dấu, không âm thầm sửa.


## 18. Bản dịch pilot SV660N mở rộng đến trang 75 – 27/12/2026

Đã dịch tiếp trang PDF 61–75, hoàn thành thêm các mã lỗi và phần tiếp nối bảng nguyên nhân/kiểm tra/giải pháp.

### Phạm vi mới
- File: `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`
- Commit bản dịch: `972d3331c5bf117491f6f69b493311dd42bd8711`
- Bổ sung/hoàn thiện: E630.0 (phần tiếp), E640.0, E640.1, E650.0, E660.0, E661.0, E662.0, E664.0, E731.0, E733.0, E735.0, E740.0, E740.2, E740.3, E740.6, E760.0, E765.0, E939.0, EA33.0, EB00.0, EB00.1, EB01.1, EB01.2 và EB01.3.
- Giữ nguyên các tham số H0A/H0b/H08/H09, object dictionary 60FD/6065h/6091h và các ngưỡng được ghi trong manual.
- Bổ sung lưu ý không reset liên tục lỗi quá nhiệt, không tắt bảo vệ để che lỗi; kiểm tra homing/tọa độ trước khi xóa lỗi encoder nhiều vòng; xem xét lệnh PLC/host controller khi có sai lệch vị trí/quá tốc/tràn tham chiếu.

### Cập nhật chỉ mục
- `manuals/README.md` cập nhật tiến độ 1–75/93.
- `manuals/INVENTORY.md` cập nhật ước lượng 21.433 từ và tiến độ 1–75/93.
- Commit README: `224ef4da7a11bb5739be954c84d17b224f2caed4`.
- Commit inventory: `e48eb91c663c88dc7cd0663ed29b8a6098eb38f9`.

### Bước kế tiếp
Tiếp tục dịch **trang PDF 76–90**. Sau đó xử lý phần trang 91–93, đối chiếu mục lục và toàn bộ mã lỗi để hoàn thành bản dịch; chưa gắn nhãn toàn văn cho đến khi rà soát xong.


## 19. Hoàn tất dịch theo trang SV660N đến hết PDF – 27/12/2026

Đã dịch tiếp trang PDF 76–90 và hoàn thiện các bảng tổng hợp ở trang 91–93.

### Phạm vi mới
- File: `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`
- Commit trang 76–90: `2fbd2e1d06c5d9d27fc3a1efef2b4bb8e08f7391`
- Commit bảng cuối và trạng thái 1–93/93: `6aa79addedfb635643120aa57a8874919844c649`
- Bổ sung các lỗi EB01.4, EB03.0, EB03.1; nhóm EtherCAT EE08–EE16; bảng danh sách cảnh báo; bảng mã lỗi No.1 và No.2; các mã reset, error code 603Fh và auxiliary code 203Fh.
- Phần bảng No.2 từ trang 91–92 đã được bổ sung. Trang 93 xác nhận mã tài liệu 19011908B00.
- Các lỗi và chỗ mơ hồ trong nguồn tiếp tục được đánh dấu, gồm E400.0, EB03.1, E140.1/E140.2; không tự suy diễn cách sửa.
- Bổ sung cảnh báo khi cấu hình EtherCAT, ESI/XML, PDO, SYNC, watchdog; không thay đổi cấu hình bảo vệ để che cảnh báo.

### Cập nhật chỉ mục
- `manuals/README.md`: ghi nhận đã dịch theo trang 1–93/93, đang chờ rà soát kỹ thuật cuối.
- `manuals/INVENTORY.md`: cập nhật ước lượng 27.804 từ, trạng thái chờ rà soát.
- Commit README: `5cf6f1dd1ebcd8768e28eb043dd5f5d3cebf4d9b`.
- Commit inventory: `8b16f1a4d72daf12d5d48549e28a23bd97805148`.

### Trạng thái thực tế
Đã đi hết 93 trang theo bản text extraction, nhưng **chưa được gọi là bản dịch đã kiểm định**. Còn một lượt rà soát toàn văn với PDF gốc, đặc biệt các bảng mã lỗi/hex, biểu tượng an toàn và các câu nguồn không nhất quán.

### Bước kế tiếp duy nhất
Thực hiện rà soát chất lượng bản dịch từ đầu đến cuối bằng cách đối chiếu các phần dịch với PDF gốc; ưu tiên xác minh các điểm đã đánh dấu trước, sau đó kiểm tra bảng mã lỗi và các tham số/giá trị hex. Chưa chuyển sang dịch manual khác hoặc thêm họ thiết bị mới cho đến khi pilot này được kiểm định.


## 20. Đính chính số trang vật lý và kiểm tra danh sách mã – 27/12/2026

Trong lượt rà soát, phát hiện dấu ngắt trang đầu file text tạo một chunk rỗng trước trang PDF đầu tiên. Các nhãn trang của phần Fault Codes (mục 6–10) trước đó bị lệch +1 so với số trang PDF vật lý. Đã hiệu chỉnh toàn bộ nhãn trang trong file dịch theo số trang PDF thực.

### Đính chính quan trọng
- PDF có **93 trang vật lý**.
- File text extraction có văn bản ở trang PDF **1–92**; chunk cuối tương ứng trang PDF 93 không có văn bản trích xuất. Chưa kết luận trang 93 là trang trắng vì chưa xem ảnh trang đó.
- Phạm vi dịch hiện xác nhận là **toàn bộ văn bản trích xuất trang PDF 1–92/93**; trang 93 cần kiểm tra hình gốc.
- File dịch sau hiệu chỉnh: `manuals/INOVANCE-SV660N-TROUBLESHOOTING-VI.md`.
- Commit hiệu chỉnh số trang: `a660f86f25f411779bc8f6bcd8d22e74354a57f6`.
- Commit README: `f8baad124246f1954f0a3b0b018266bdb89bde26`.
- Commit inventory: `430d6431f49f9cbc0172641ffa18d122929a76d8`.
- Số từ ước lượng sau đính chính: **27.919**.

### Kiểm tra tự động danh sách mã
Đã trích danh sách mã từ nguồn và đối chiếu sự hiện diện trong bản dịch: **136/136 mã nhận dạng được trong text nguồn đều có mặt trong file dịch**. Đây mới là kiểm tra sự hiện diện của mã, không thay thế kiểm tra ý nghĩa, giá trị tham số hoặc nội dung bảng.

### Bước kế tiếp
1. Kiểm tra hình PDF trang 93 để xác định có nội dung cần dịch hay không.
2. Đối chiếu các điểm nguồn đã đánh dấu: E140.1/E140.2, E400.0, EB03.1 và biểu tượng an toàn.
3. Rà soát lại các bảng mã lỗi và mã hex 603Fh/203Fh.
4. Chỉ sau các bước trên mới chuyển trạng thái tài liệu sang “đã kiểm định”.


## 21. Triển khai PWA và lời mời cài đặt Android – 27/12/2026

Đã bổ sung lớp PWA cho website Repair Handbook, giữ nguyên ứng dụng web hiện tại và không chuyển sang APK.

### Thành phần đã thêm
- `manifest.webmanifest`: tên ứng dụng, tên ngắn, màu giao diện, chế độ standalone, phạm vi và đường dẫn khởi chạy tương đối để phù hợp GitHub Pages.
- `icons/repair-handbook.svg`: biểu tượng ứng dụng dạng vector.
- `sw.js`: đăng ký Service Worker, lưu bộ khung giao diện để có thể mở lại trang chính khi mất mạng; không cố tải toàn bộ PDF/manual vào cache.
- `pwa.js`: chỉ hoạt động trên Android; phát hiện chế độ đã cài, ghi nhớ trạng thái “đã cài”, xử lý lời mời cài đặt gốc của trình duyệt và hướng dẫn cài thủ công khi trình duyệt không phát sự kiện cài đặt.

### Quy tắc lời mời
- Không bật ngay khi vừa mở web.
- Chỉ bắt đầu đếm sau tương tác đầu tiên của người dùng; chờ 40 giây rồi mới hiện lời mời.
- Có nút “Cài đặt”, “Để sau” và nút đóng.
- Chọn “Để sau” hoặc đóng thì ẩn trong 7 ngày.
- Khi ứng dụng đã cài hoặc đang chạy ở chế độ standalone thì không hiện lại.
- Không hiện trên máy tính hoặc iPhone/iPad.

### Giới hạn cần kiểm tra sau deploy
- Cài đặt PWA cần HTTPS và trình duyệt Android tương thích. GitHub Pages đáp ứng HTTPS.
- Một số trình duyệt không phát `beforeinstallprompt`; khi đó giao diện sẽ chỉ cách mở menu trình duyệt và chọn “Cài đặt ứng dụng” / “Thêm vào màn hình chính”.
- Cache hiện chỉ giữ app shell; dữ liệu/manual chưa được đồng bộ hoặc tải offline toàn bộ. Không được quảng bá tính năng offline đầy đủ.

### Commit triển khai
- `5fc5bd378bd7a4d434471d85aef190efc1379210` — thêm manifest hooks và giao diện lời mời.
- `16eede4309ad11932464059ca3cffaee9b5efaad` — manifest PWA.
- `c288085de2d4424c7614cedd4a25059e793dd2b8` — icon SVG.
- `145b8287a9ccf2b391f06f2aa94e6684bb25456f` — lời mời cài đặt Android.
- `acfb70d72abc8cfe53b42641689f4e0efbbae256` — Service Worker.

### Việc tiếp theo
Chờ GitHub Actions chạy xong, kiểm tra website thực tế trên Android Chrome: manifest, Service Worker, lời mời sau 40 giây tương tác, thao tác “Để sau”, cài đặt và mở lại ở chế độ standalone. Chỉ xác nhận PWA hoạt động hoàn chỉnh sau khi kiểm tra các bước này.


### Bổ sung – xác nhận GitHub Pages deploy thành công (27/12/2026)

- GitHub Actions run `52067612034` hoàn tất với kết quả `success`.
- Commit được deploy: `3e1459133e998729345aeb98ef4621bea855e92d`.
- Các bước tải manual, trích xuất metadata, xuất text SV660N, Setup Pages, upload artifact và Deploy đều hoàn tất.
- Artifact `github-pages` đã được tạo (389,550,076 bytes), chưa hết hạn.
- Artifact `sv660n-troubleshooting-source-text` cũng được tạo (43,897 bytes), chưa hết hạn.
- Đã kiểm tra lại trên nhánh main: HTML có liên kết manifest, banner và pwa.js; manifest là JSON hợp lệ; mã lời mời có giới hạn Android, chờ 40 giây sau tương tác và thời gian hoãn 7 ngày.
- Chưa xác nhận cài đặt thực tế trên điện thoại Android. Cần thử trên thiết bị để kiểm tra trình duyệt có cung cấp lời mời cài đặt gốc và icon hiển thị đúng.


## 22. Bộ biểu tượng Repair Handbook đơn sắc – 27/12/2026

Đã thay bộ nhận diện PWA sang phong cách kim loại đơn sắc theo giao diện web: nền than chì đen, bánh răng và cờ lê thép bạc, viền chrome; không dùng xanh lá, vàng hoặc màu nhấn.

- Cập nhật `icons/repair-handbook.svg`: favicon và biểu tượng ứng dụng dạng vector.
- Thêm `icons/repair-handbook-maskable.svg`: phiên bản maskable có vùng an toàn cho launcher Android.
- Cập nhật `manifest.webmanifest` để dùng icon đơn sắc cho PWA; màu theme/background đồng bộ nền xám đen của giao diện.
- Cập nhật `index.html` để trình duyệt nhận favicon mới.
- Nâng cache Service Worker lên v2 và thêm hai icon vào app shell để thiết bị tải lại biểu tượng mới.

Lưu ý: SVG là định dạng vector; Chromium hiện đại hỗ trợ SVG manifest icons. Chưa xác nhận trực tiếp trên mọi launcher Android; cần kiểm tra sau deploy.


## 23. Rà soát kỹ thuật pilot SV660N – 27/12/2026

Đã tiếp tục kiểm tra bản dịch với nguồn text xuất trực tiếp từ PDF gốc (Data Code 19011908, B00 – 04/2023).

### Kết quả đã kiểm tra
- Đối chiếu bảng mã lỗi ở các trang PDF 87–91: tên mã, cấp độ, khả năng reset, Error Code (603Fh) và Aux. Code (203Fh) trong các bảng dịch đã khớp với dữ liệu trích xuất nguồn ở các dòng đã rà soát.
- Xác nhận trang PDF 92 có mã tài liệu `19011908B00`; trang PDF 93 không có text trích xuất. Chưa kiểm tra được ảnh trang 93 nên chưa kết luận trang này hoàn toàn trống.
- Giữ nguyên các điểm bất nhất trong nguồn: E140.1/E140.2; nhãn “undervoltage level” ở mô tả E400.0; câu giải pháp EB03.1; E650.0 tham chiếu E650.5 trong lịch sử lỗi; tiêu đề E765.0 nói quá nhiệt hoặc quá tốc nhưng phần mô tả chỉ nói nhiệt độ.
- Kiểm tra lại các điều kiện nguy hiểm liên quan đến H0A.00, H0A.12 và H09.54: bản dịch có ghi chú không dùng thao tác vô hiệu hóa/ẩn bảo vệ để che lỗi thực tế.
- Chỉnh cách diễn đạt E630.0 thành “Bảo vệ quá nhiệt khi động cơ bị kẹt” để sát cụm “Motor stall overtemperature protection”.

### Trạng thái
Bản dịch đã hoàn thành phần text extraction trang PDF 1–92/93; bảng mã lỗi trang 87–91 đã được rà soát đối chiếu ở lượt này. Đây vẫn là **bản dịch đang QA**, chưa được gắn nhãn hoàn tất/đã kiểm định. Việc còn lại: kiểm tra ảnh trang 93, rà soát tiếp các bảng thông số và giá trị trong những chương hướng dẫn xử lý, đối chiếu các cảnh báo an toàn và hoàn tất checklist kỹ thuật.


## 24. Bổ sung nhóm máy nén khí công nghiệp – 27/12/2026

Đã mở danh mục riêng **Máy nén khí** trong ứng dụng và bổ sung 5 nhóm máy thường gặp: Atlas Copco GA / GA+ / GA VSD; Ingersoll Rand R-Series / UP-Series; Hitachi OSP / NEXT-Series; Kobelco SG / VS-Series; Fusheng SA / SAV-Series.

Đã bổ sung các tình huống pan ban đầu: không khởi động, không tải/không lên áp, nhiệt độ cao, lưu lượng thấp, dầu lẫn trong khí/hao dầu, áp suất dao động và bảo vệ motor/drive.

Tạo tài liệu hướng dẫn hiện trường manuals/COMPRESSED-AIR-COMPRESSOR-DIAGNOSTICS-VI.md gồm nhận diện công nghệ máy nén, quy trình tiếp nhận pan, trình tự khoanh vùng, hạng mục bảo dưỡng và an toàn.

**Quy tắc kỹ thuật:** các pan mới đều ở trạng thái hypothesis / **Chưa kiểm chứng**. Chúng là tình huống chẩn đoán tổng hợp, không được coi là mã alarm OEM hay hướng dẫn thay thế manual. Chưa đưa ra mã lỗi, ngưỡng nhiệt/áp, trị số đo hoặc tham số cài đặt khi chưa có manual đúng model/serial.

**Việc cần làm tiếp:** lấy manual chính hãng theo từng model/serial thực tế; ưu tiên máy trục vít đang vận hành trong nhà xưởng, sau đó bổ sung dòng piston công nghiệp và máy không dầu theo tài liệu riêng. Kiểm tra GitHub Actions và giao diện danh mục sau deploy.


## 25. Mở rộng danh mục máy nén khí – 27/12/2026

Bổ sung thêm 4 hồ sơ thiết bị vào danh mục máy nén khí của web:
- Kaeser CSD / ASD / ASK / BSD – trục vít ngâm dầu, chú ý bộ điều khiển SIGMA CONTROL.
- Sullair LS / ES – trục vít ngâm dầu, chú ý các cấu hình điều khiển công suất.
- ELGi EG / EN / OF – phân biệt máy ngâm dầu và không dầu.
- Quincy QR / QT – máy nén piston một cấp/hai cấp.

Mỗi hồ sơ có các pan khởi động/điều khiển, nhiệt độ, áp suất/lưu lượng hoặc chất lượng khí phù hợp với nhóm máy. Đã bổ sung thêm phần piston và không dầu trong tài liệu chẩn đoán tổng hợp.

**Phân loại kỹ thuật:** các pan mới đều ở trạng thái hypothesis / **Chưa kiểm chứng**. Tài liệu hãng được liên kết hiện là trang sản phẩm chính thức để nhận diện series, chưa phải manual bảo trì đầy đủ. Không tạo mã alarm hoặc trị số cài đặt khi chưa có tài liệu đúng model/serial.

**Quy mô danh mục:** 9 hồ sơ thiết bị máy nén khí trong web; bao gồm các dòng trục vít ngâm dầu, trục vít có nhóm không dầu và piston. Chưa bổ sung hồ sơ ly tâm riêng vì cần manual về surge/anti-surge, rung và hệ thống điều khiển chuyên biệt.

Ghi chú triển khai: các thay đổi danh mục máy nén khí trong đợt này đã được gom hoàn tất ở commit nội dung; chờ workflow Pages chạy trên commit cuối cùng.


## 26. Mở rộng danh mục PLC – 27/12/2026

Bổ sung 6 nền tảng PLC/PAC vào ứng dụng, mỗi nền tảng có 2 tình huống chẩn đoán ban đầu:
- Rockwell Automation Allen-Bradley Micro800 / CompactLogix / ControlLogix.
- KEYENCE KV-8000 / KV-7000 / KV-5000 / KV Nano.
- Panasonic FP0H / FP-XH / FP7 / FP-X.
- ABB AC500 / AC500-eCo.
- Beckhoff CX / IPC / TwinCAT EtherCAT.
- WAGO PFC / 750 Series.

Tạo tài liệu manuals/PLC-ADDITIONAL-PLATFORMS-VI.md để ghi phần mềm, dữ liệu cần thu thập, hướng khoanh vùng và giới hạn an toàn cho từng nền tảng. Các liên kết hiện tại là cổng tài liệu chính hãng để tra manual, không được mô tả là bản dịch manual.

**Quy tắc xác thực:** 12 pan mới đều đặt state `hypothesis` / **Chưa kiểm chứng**. Không tự tạo mã lỗi OEM, ngưỡng đo, pinout hay tham số. Chỉ xác thực khi có manual đúng model/firmware và hồ sơ sửa chữa thực tế có bằng chứng.

**Quy mô:** danh mục PLC từ 6 lên 12 hồ sơ nền tảng; tổng cộng thêm 12 tình huống tham khảo. Cần tiếp tục ưu tiên lấy manual gốc của các CPU đang gặp tại xưởng để phát triển pan có mã lỗi và quy trình cụ thể.


## 27. Mở rộng pan điện PLC theo manual gốc – 27/12/2026

Đã bổ sung một nhóm pan điện PLC riêng gồm **9 tình huống**: nguồn 24 VDC sụt khi tải đóng; nguồn quá tải/chập nhánh; DI không nhận cảm biến; DI tự ON do rò/nhiễu; DO có lệnh nhưng tải không chạy; relay output có LED nhưng tiếp điểm không cấp tải; transistor output không đóng/chập ON; analog AI dao động; terminal nóng/lỏng.

Nguồn manual gốc tham khảo: Siemens S7-1200 System Manual V4.6 (11/2022), mục 4.4 Wiring guidelines, PDF tr.54–55. Dùng làm căn cứ cho nguyên tắc nối đất, bảo vệ quá dòng, tách dây tín hiệu khỏi dây công suất, shielding và kiểm tra connector. Không dùng manual Siemens để suy ra pinout/ngưỡng/định mức cho PLC hãng khác.

Tất cả 9 pan mới được đặt state hypothesis / **Chưa kiểm chứng**. Đây là tình huống chẩn đoán theo nguyên lý điện, không phải mã lỗi OEM và không phải kết luận đã được manual xác nhận cho mọi PLC. Mỗi pan yêu cầu tra manual đúng CPU/module trước khi đo hoặc thay thế.

Đã thêm nhóm tra cứu trên giao diện, tạo manuals/PLC-ELECTRICAL-TROUBLESHOOTING-VI.md và liên kết từ manuals/README.md.

**Việc tiếp theo:** rà soát manual gốc cụ thể của Mitsubishi, Omron, Delta, Schneider, Rockwell… để bổ sung sơ đồ/đặc tính đúng mã module. Không nâng trạng thái pan khi chưa có biên bản sửa chữa thực tế.


## 28. Mở rộng pan điện Servo theo manual gốc – 27/12/2026

Đã bổ sung một nhóm pan điện Servo riêng gồm **15 tình huống**: nguồn AC chính sụt/reset khi đóng contactor; nguồn điều khiển L1c/L2c sụt; cáp U/V/W chập/chạm đất; lỗi cáp encoder/feedback; encoder chập chờn do nhiễu; điện trở tái sinh quá áp DC bus; mất pha nguồn; nối đất/shield không đúng; không nhận xung lệnh/chạy sai quãng đường; ngõ ra DO/relay không tác động; contactor chính không đóng/dính; quá nhiệt drive/motor; suy giảm cách điện motor/cáp; nhiễu EMC; terminal nóng/lỏng.

Nguồn manual gốc tham khảo: Delta ASDA-B2 User Manual (2023), Chapter 3 Wiring; Chapter 5 Trial Operation; Chapter 7 alarm list; Chapter 9 Troubleshooting. Manual gốc tham khảo: [Delta ASDA-B2 User Manual (PDF chính hãng)](https://filecenter.deltaww.com/Products/download/06/060201/Manual/DELTA_IA-ASD_ASDA-B2_UM_EN_20230421.pdf). PDF OEM không lưu trong repository.

Tất cả 15 pan mới được đặt state hypothesis / **Chưa kiểm chứng**. Đây là tình huống chẩn đoán theo nguyên lý điện, không phải mã lỗi OEM và không phải kết luận đã được manual xác nhận cho mọi servo drive. Mỗi pan yêu cầu tra manual đúng model/revision trước khi đo hoặc thay thế.

Đã thêm nhóm tra cứu trên giao diện (category Servo), tạo `manuals/SERVO-ELECTRICAL-TROUBLESHOOTING-VI.md` và liên kết từ `manuals/README.md`.

**Việc tiếp theo:** rà soát manual gốc cụ thể của Mitsubishi, Yaskawa, Panasonic, Schneider, Inovance, Leadshine… để bổ sung sơ đồ/đặc tính đúng mã drive. Không nâng trạng thái pan khi chưa có biên bản sửa chữa thực tế.
## 28. Mở rộng mục Linh phụ kiện – bộ điều khiển nhiệt và cảm biến – 27/12/2026

Đã thêm 5 hồ sơ linh kiện dùng chung vào mục **Linh phụ kiện**, không gắn cứng với một máy:
- Omron E5CC – bộ điều khiển nhiệt độ.
- Omron E3Z – cảm biến quang.
- Omron E2E / E2E NEXT – cảm biến tiệm cận điện cảm.
- KEYENCE PZ-G – cảm biến quang.
- Panasonic CX-400 – cảm biến quang.

Mỗi trang linh kiện có phạm vi model, thông số có căn cứ, link datasheet/manual hoặc trang thông số chính hãng, lưu ý đấu nối và các pan bệnh tổng hợp. Đã thêm 16 tình huống pan bệnh (4 cho E5CC, 3 cho E3Z, 3 cho E2E, 3 cho PZ-G, 3 cho CX-400); tất cả đặt `state: hypothesis` / **Chưa kiểm chứng**. Đây là pan suy luận theo nguyên lý điện, wiring và symptom thường gặp, không phải mã lỗi OEM hay xác nhận của hãng.

Nguồn hãng đã tham chiếu: Omron E5_C/E5_C-T Datasheet và E5CC-U Instruction Manual; Omron E3Z Datasheet/Operating Procedures; Omron E2E datasheet/catalogue và model pages; KEYENCE PZ-G specifications; Panasonic CX-400 Ver.2 specifications/catalogue/manual downloads. Những thông số thay đổi theo suffix được ghi rõ, không áp một sơ đồ hoặc định mức chung cho cả series.

Đã cập nhật trang web để hiển thị linh kiện dùng chung trong danh mục Linh phụ kiện, tìm kiếm toàn cục, trang chi tiết datasheet và danh sách pan liên quan. Tạo tài liệu `manuals/INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md`, cập nhật README và INVENTORY.

**Giới hạn:** chưa thêm RKC/Autonics hoặc cảm biến khác khi chưa xác minh được manual/datasheet chính hãng phù hợp model. Không có tài liệu thì bỏ qua, không tự tạo thông số. Không tự nâng pan sang Đã kiểm chứng; cần biên bản sửa chữa thực tế.


## 29. Mở rộng Linh phụ kiện – áp suất, mức chất lỏng và đầu dò nhiệt – 27/12/2026

Bổ sung 4 hồ sơ vào danh mục linh kiện dùng chung:
- Panasonic DP-100: cảm biến áp suất khí, có bản low-pressure DP-101 và high-pressure DP-102; NPN/PNP và analog tùy suffix.
- Omron E2K-L: cảm biến mức điện dung lắp ngoài ống bypass phi kim; đã ghi giới hạn đường kính/thành ống và cảnh báo về đặc tính chất lỏng, bọt/cặn.
- Omron E52: đầu dò Pt100 3-wire và thermocouple K/J/R; ghi rõ dải nhiệt là theo cấu hình/model, không áp chung cả series.
- Omron E8F2: cảm biến áp suất khí đời cũ; đánh dấu rõ discontinued 09/2024, chỉ giữ để tra cứu/bảo trì thiết bị hiện hữu.

Bổ sung 12 pan bệnh tổng hợp (3 pan mỗi hồ sơ), tất cả state hypothesis / **Chưa kiểm chứng**. Nội dung tập trung vào nguồn cấp, dây/cáp, output NPN/PNP, dải đo, đường lấy áp, điều kiện lắp cảm biến mức, dây Pt100/thermocouple và lỗi đo nhiệt. Không tự tạo mã alarm OEM.

Nguồn hãng: Panasonic DP-100 Ver.2 specifications + instruction manual; Omron E2K-L specifications/lineup/instruction sheet; Omron E52 datasheet CSM_E52_DS_E_22_9; Omron E8F2 datasheet/instruction sheet và trang sản phẩm ghi discontinued. Những thông số phụ thuộc mã suffix được ghi rõ.

Đã cập nhật index.html, tài liệu manuals/INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md, README, INVENTORY và JOURNAL. Tổng danh mục linh kiện dùng chung hiện có 9 profile: 5 profile trước + 4 profile mới.

**Giới hạn:** pan mới chưa được xác thực tại hiện trường; cần ghi lại model thực tế, triệu chứng, phép đo và kết quả sửa chữa trước khi đánh dấu Đã kiểm chứng. E8F2 không được đề xuất mua mới.


## 30. Mở rộng Linh phụ kiện – lưu lượng và công tắc áp suất – 27/12/2026

Bổ sung 3 profile có tài liệu hãng:
- Omron E8FC-25: cảm biến lưu lượng/nhiệt độ chất lỏng. Dùng đúng mã NPN E8FC-25, PNP COM2 E8FC-25D, PNP COM3 E8FC-25T; nguồn 15–30 VDC, không cấp AC. Manual có các mục lỗi OEM Err/oUL (short output), Err/dAL (memory), Err/545x (internal error), Err/tUnE (tuning failed), và hướng dẫn troubleshooting màn hình/nguồn.
- SMC PF3W: công tắc lưu lượng nước Karman vortex; đã ghi rated flow riêng từng model, điều kiện chất lỏng và nguồn/output. SMC nêu PF3W dự kiến discontinued cuối tháng 09/2027; lưu ý hướng PF3W-Z cho thiết kế mới.
- SMC IS10: công tắc áp suất cơ reed contact 1a, 0.1–0.4 MPa (option 0.1–0.6 MPa), không phải NPN/PNP hay analog; đã ghi giới hạn tải tiếp điểm và áp suất vận hành.

Bổ sung 12 pan bệnh (6 E8FC, 3 PF3W, 3 IS10), trong đó E8FC có mã OEM lấy trực tiếp từ Instruction Manual; pan PF3W/IS10 là suy luận kỹ thuật, không gán alarm code hãng. Tất cả đều ở trạng thái hypothesis / Chưa kiểm chứng.

Nguồn: Omron E8FC-25 Instruction Manual 3129431-7F và trang sản phẩm; SMC PF3W catalogue/Web Catalogue; SMC IS10 catalogue/Web Catalogue. Đã cập nhật index.html, tài liệu linh kiện, README, INVENTORY và JOURNAL.

**Lưu ý kỹ thuật:** E8FC pin 2 thay đổi chức năng theo mode; không nối pin 2 vào IO-Link master khi đang dùng analog current output. PF3W rated range khác display/set range. IS10 là tiếp điểm reed thụ động, cần đối chiếu tải input PLC với contact rating.


## 29. Mở rộng pan điện Biến tần (VFD) theo manual gốc – 27/12/2026

Đã bổ sung một nhóm pan điện Biến tần riêng gồm **18 tình huống**: quá dòng theo giai đoạn (OC1/OC2/OC3/OCF); quá áp DC bus (OV/OU/OUt); thấp áp DC bus (UV/LU/Lvt/USF); cham dat/dong ro (GF/EF/ETH/SCF3); quá tải motor (OL1/OLF/OLT); quá tải bien tan (OL2/OLU/IOL); quá nhiet (OH/OHF/OHT); mat pha dau vao (COL/SPI/Lin); mat pha dau ra (SPO/OPL/OPF); dien tro ham qua nhiet (dbH); cable motor qua dai/AC reactor; ngan mach/IGBT (SCF1/SCF3/SCF4); mat phan hoi PID (CoF/PIDE); loi EEPROM/tham so/keypad (EEP/Er); loi phat hien dong (ItE); loi quat (FAn); loi truyen thong (CE/Err); terminal/contactor.

Nguon manual gốc tham khao: Delta MS300 User Manual (2024); Fuji FRENIC-Mini C2; Mitsubishi FR-D700 (IB-0600426ENG/IB-0600438ENG/IB-0600366ENG); LS SV-iG5A; Schneider ATV320 Programming Manual NVE41295 V06; INVT Goodrive10/20/200A/27/350.

Tat ca 18 pan moi duoc dat state hypothesis / **Chua kiem chung**. Day la tinh huong chan doan theo nguyen ly dien, khong phai ma loi OEM va khong phai ket luan da duoc manual xac nhan cho moi bien tan. Moi pan yeu cau tra manual dung model/revision truoc khi do hoac thay the.

Da them nhom tra cuu tren giao dien (category Bien tan), tao `manuals/INVERTER-ELECTRICAL-TROUBLESHOOTING-VI.md` va lien ket tu `manuals/README.md`.

**Viec tiep theo:** ra soat manual goc cu the cua tung hang (Delta, Fuji, Mitsubishi, LS, Schneider, INVT) de bo sung so do/dac tinh dung ma drive. Khong nang trang thai pan khi chua co bien ban sua chua thuc te.
## 31. Mở rộng Linh phụ kiện – áp suất thủy lực, phao mức, lưu lượng khí – 27/12/2026

Bổ sung 3 profile có tài liệu hãng:
- Danfoss MBS 3000 / MBS 3050: transmitter áp suất thủy lực. Đã ghi range 0–1 đến 0–600 bar, output và nguồn theo từng loại, gauge/absolute, AISI 316L; phân biệt MBS3050 có pulse-snubber với MBS3000 tiêu chuẩn.
- Gems LS-7: công tắc phao mức đơn điểm lắp bên hông bồn. Đã ghi rõ thông số thay đổi theo part number; PN 139276 chỉ dùng làm ví dụ, không khái quát cho cả series.
- SMC PFMB7: cảm biến lưu lượng khí nén cho dry air/N₂. Đã ghi rated range PFMB7501/7102/7202, pressure range, nguồn và output theo suffix; cảnh báo PFMB7201 discontinued 09/2021, không nhầm với PFMB7202.

Bổ sung 9 pan tham khảo (3 mỗi dòng). Tất cả trạng thái hypothesis / Chưa kiểm chứng; không bịa alarm code OEM cho các model không công bố.

Nguồn: Danfoss datasheet AI308930736185en-000201; Gems LS-7 official product page and PN 139276 details; SMC PFMB7 catalogue CAT130-SW-PFMB and official web catalogue. Đã cập nhật index.html, tài liệu linh kiện, README, INVENTORY và JOURNAL.

**Điểm kỹ thuật cần nhớ:** MBS3000 output/nguồn tùy suffix; LS-7 contact rating và specific gravity tùy part number; PFMB7201 (cũ) khác PFMB7202 (catalogue PFMB7 hiện hành).


## 32. Mở rộng Linh phụ kiện – áp suất khí nén, cảm biến từ xi lanh và bộ chuyển đổi Pt100 – 27/12/2026

Bổ sung 3 profile dùng chung:
- SMC ISE20A: cảm biến áp suất khí nén, rated pressure -0.100 đến 1.000 MPa, nguồn 12–24 VDC, hai switch output và analog tùy suffix; IP40.
- SMC D-M9: phân biệt D-M9N (NPN 3-wire), D-M9P (PNP 3-wire), D-M9B (2-wire); ghi rõ dòng tải, leakage, thời gian đáp ứng và lưu ý lắp ở tâm vùng tác động.
- Phoenix Contact MINI MCR-SL-PT100-UI-NC mã 2864273: Pt100 IEC 60751, 2/3/4-wire, output cấu hình 4–20 mA, nguồn riêng 19.2–30 VDC, tải dưới 500 Ω tại 20 mA.

Thêm 9 pan tổng hợp (3 pan mỗi profile), tất cả state hypothesis / **Chưa kiểm chứng**. Không gán mã alarm OEM cho các profile này.

Nguồn: SMC CAT.EUS100-114E-UK và ISE20A product/operation manuals; SMC D-#S-TF2Z259EN Instruction Manual; Phoenix Contact official technical data item 2864273.

Đã cập nhật index.html, tài liệu linh kiện, README, INVENTORY và JOURNAL. Đồng thời dọn các marker xung đột merge còn sót trong README/JOURNAL; giữ lại nội dung của cả hai nhánh thay vì xóa phần ghi chép Servo hoặc Linh phụ kiện.

**Lưu ý kỹ thuật:** D-M9 không có short-circuit protection tích hợp; ISE20A IP40 không chống nước; Phoenix 2864273 là module có nguồn cấp riêng, không phải loop-powered.


## 33. Mở rộng Linh kiện – encoder, cảm biến tốc độ và bộ đếm xung – 27/12/2026

Bổ sung 3 profile và 9 pan tổng hợp, tất cả state hypothesis / **Chưa kiểm chứng**:
- Omron E6B2-C: phân biệt CWZ6C NPN, CWZ5B PNP, CWZ3E voltage output, CWZ1X line-driver; ghi rõ A/B/Z, P/R, response frequency, tốc độ và tải trục.
- Autonics PRD DC 2-wire: dùng phát hiện mục tiêu kim loại quay; ghi rõ response frequency theo Ø và flush/non-flush, nhấn mạnh không thay encoder khi cần chiều/vị trí góc.
- Autonics CT Series: tốc độ đếm 1/30/1k/5k/10k cps, NPN/PNP, mode UD-C quadrature, prescale và cảnh báo dội tiếp điểm.

Đã cập nhật index.html, tài liệu linh kiện, README, INVENTORY và JOURNAL. Nguồn chính hãng: Omron E6B2-C Vietnam specifications; Autonics PRD Series catalogue; Autonics CT Series Product Manual TCD220014AC.

Không gán mã lỗi OEM. Các tình huống là giả thuyết chẩn đoán, chưa được người dùng xác nhận ngoài hiện trường.

## 34. Tạm dừng mở rộng danh mục Linh phụ kiện – 27/12/2026

Theo yêu cầu của người dùng, tạm dừng việc bổ sung linh kiện mới tại đây. Giữ nguyên các nội dung đã triển khai; chưa mở thêm profile hoặc pan bệnh mới cho đến khi người dùng yêu cầu tiếp tục.

### Điểm dừng hiện tại

- Đợt cập nhật gần nhất đã bổ sung 3 profile:
  - Omron E6B2-C – encoder vòng quay gia tăng.
  - Autonics PRD – cảm biến tiệm cận dùng phát hiện tốc độ/vòng quay.
  - Autonics CT Series – bộ đếm xung.
- Đã thêm 9 pan chẩn đoán tổng hợp (3 pan mỗi profile); tất cả vẫn ở trạng thái `hypothesis` / **Chưa kiểm chứng**.
- Đã cập nhật `index.html`, `manuals/INDUSTRIAL-SENSORS-TEMPERATURE-CONTROLLERS-VI.md`, `manuals/README.md`, `manuals/INVENTORY.md` và nhật ký.
- Commit gần nhất: `8c837f80b86c89eda2f1d53092e944469d9a70ca`.
- Tại lần kiểm tra cuối cùng, GitHub Actions Pages run `52116542404` và APK run `52116542359` còn ở trạng thái `in_progress`. Chưa ghi nhận kết quả thành công; khi quay lại cần kiểm tra trạng thái hai workflow này trước khi kết luận triển khai.

### Hướng tiếp tục đã dự kiến

Khi người dùng yêu cầu tiếp tục, ưu tiên nghiên cứu theo thứ tự:
1. Loadcell (cảm biến lực/cân).
2. Bộ khuếch đại hoặc transmitter cân (weighing amplifier/transmitter).
3. Cảm biến lực (force sensor).

Chỉ thêm model có manual/datasheet chính hãng đủ căn cứ. Với mỗi profile phải ghi rõ mã model/suffix, nguyên lý, thông số và cách đấu nối theo tài liệu; không suy rộng thông số giữa các biến thể. Mỗi pan mới tiếp tục để **Chưa kiểm chứng** cho đến khi có bằng chứng sửa chữa thực tế. Không tự tạo mã lỗi OEM, ngưỡng đo hoặc quy trình hiệu chuẩn.

**Trạng thái phiên:** Đã tạm dừng theo yêu cầu. Không tự động tiếp tục mở rộng; chờ người dùng quay lại và yêu cầu làm tiếp.


## 35. Super Admin vĩnh viễn – 27/12/2026

- Người dùng xác nhận dự án cần xử lý là Repair-Handbook (ZPE Handbook).
- Kiểm tra ban đầu phát hiện giao diện quản trị hiển thị nút gia hạn và khóa tài khoản cho mọi subscription; client chỉ có bypass hết hạn sau khi gọi RPC. Các RPC SQL cũ chưa bảo vệ riêng role `super_admin`.
- Đã xác định Supabase project đang dùng bởi Repair-Handbook là Loto Lab (`dwugmvuzmsclqxqlsldz`), không phải BAOTRI Mini.
- Đã áp dụng migration `repair_super_admin_lifetime_access`:
  - `repair_ensure_subscription`: nhận diện `repair_admins.role='super_admin'`, tự bảo đảm subscription `lifetime` và `expires_at=NULL` trước khi trả kết quả.
  - `repair_admin_extend_subscription`: chỉ Super Admin được gọi và từ chối gia hạn tài khoản Super Admin.
  - `repair_admin_set_blocked`: chỉ Super Admin được gọi và từ chối khóa tài khoản Super Admin.
- Đã sửa `index.html`: xác định vai trò trước khi gọi RPC; thẻ tài khoản Super Admin hiển thị “Super Admin · Vĩnh viễn”, không có nút gia hạn/khóa.
- Đã lưu migration tại `supabase/migrations/202612270001_repair_super_admin_lifetime_access.sql`.
- Kiểm thử SQL trong transaction rollback: RPC trả subscription lifetime; thao tác khóa và gia hạn chính tài khoản Super Admin đều bị từ chối; dữ liệu sau rollback vẫn `status=lifetime`, `expires_at=NULL`.
- Các tài khoản thường giữ nguyên logic trial/hạn sử dụng/gia hạn/khóa.
- Các commit triển khai: giao diện `a8cccc7b369032f01de17af9349ec007d0f98fdb`; migration lưu trong repo `6c02a0cfa7d22b59b489f12d98d67dc98e196a94`. Migration đã được áp dụng trực tiếp vào Supabase.
- Cần kiểm tra trạng thái GitHub Pages deployment sau các commit. Chưa xác nhận giao diện thực tế trên trình duyệt cho đến khi deployment hoàn tất.


## 36. Khắc phục lỗi đăng nhập Google – RLS gói vĩnh viễn của Super Admin – 27/12/2026

- Người dùng báo đăng nhập Google xong bị thông báo “Không xác minh được phiên đăng nhập”.
- Đối chiếu Supabase logs xác nhận Google OAuth/PKCE thành công (HTTP 200), nhận diện thiết bị thành công (RPC `repair_claim_device` HTTP 200), nhưng RPC `repair_ensure_subscription` trả HTTP 403.
- Lỗi PostgreSQL cụ thể: `new row violates row-level security policy for table repair_subscriptions`. Nguyên nhân: hàm `repair_ensure_subscription` mới ghi trạng thái `lifetime` cho Super Admin, trong khi policy INSERT cũ chỉ cho phép tự tạo bản ghi `trial`.
- Đã áp dụng migration `repair_subscriptions_super_admin_lifetime_rls` trên Supabase: bổ sung policy INSERT chỉ cho phép người dùng đã xác thực tạo bản ghi của chính mình khi đồng thời có role `super_admin`, `status='lifetime'`, `expires_at IS NULL`. Không cấp quyền lifetime cho tài khoản thường và không thay đổi quyền SELECT dữ liệu người khác.
- Kiểm thử trực tiếp với JWT role `authenticated` của tài khoản Super Admin trong transaction: `repair_ensure_subscription()` trả về `status=lifetime`, `expires_at=null`; transaction đã rollback sau kiểm thử. Không cần xóa tài khoản, xóa phiên Google hay tạo lại dữ liệu.
- Đã lưu migration tại `supabase/migrations/202612270002_repair_subscriptions_super_admin_lifetime_rls.sql`.
- Đây là lỗi do policy RLS bị thiếu khi thay đổi logic Super Admin ở mục 35; không phải lỗi Google OAuth hoặc do người dùng thao tác sai.
- Cần xác nhận lại đăng nhập trên website sau khi triển khai commit sửa lỗi. Không kết luận hoàn tất trước khi kiểm tra đăng nhập thực tế.
- Theo quyết định trước đó của người dùng, workflow build APK được chuyển sang chỉ chạy thủ công (`workflow_dispatch`), không tự build APK theo mỗi lần push. GitHub Pages vẫn tự triển khai website.


## 28/12/2026 — Chốt lại kiến trúc dữ liệu và tài liệu Repair Handbook

- GitHub là nguồn chính thức lưu mã nguồn và dữ liệu kỹ thuật dạng chữ (máy, module, pan bệnh, manual tiếng Việt, datasheet và metadata).
- Không lưu PDF manual/catalogue/datasheet gốc của nhà sản xuất trong repository; nút tài liệu gốc mở trang tài liệu chính hãng ở tab mới.
- Chỉ giữ PDF tiếng Việt do dự án biên soạn hoặc có quyền lưu trữ. PDF Mitsubishi MR-J4 tiếng Việt hiện tại được giữ lại.
- Supabase tiếp tục phục vụ đăng nhập và dữ liệu nghiệp vụ cần thiết, không làm kho kiến thức kỹ thuật chính.
- Xóa workflow build APK theo yêu cầu chỉ duy trì website; giữ workflow triển khai website/PWA.
- Đã thay các tham chiếu PDF gốc trong index bằng trang hãng tương ứng; tiếp tục kiểm tra đường dẫn và triển khai website.


## 2026-12-28 – Bổ sung 6 dòng máy Bullmer

- Thêm Bullmer W1800, G7, KW2000E, PROCUT F80, PROCUT E80 và S80 vào danh mục máy.
- Bổ sung pan bệnh dựa trên các mục troubleshooting/fault/FAQ trong manual tương ứng; giữ mã trạng thái `manual` khi manual nêu trực tiếp.
- Manual gốc để link mở ngoài, không tải PDF gốc về GitHub. Nguồn gồm website Bullmer Đức, kho manual Silmaq và bản xem manual trên ManualsLib.
- Với W1800/G7/KW2000E, ghi rõ các lỗi liên quan cảm biến gốc, công tắc an toàn, relay, cầu chì, motor dao, bàn canh biên, mài dao, nâng hạ và thanh ép vải theo từng manual.
- Với F80/E80/S80, ghi lỗi CNC/driver mất truyền thông, phần mềm crash, file CAD không mở và liên động E-stop theo manual.
- Lưu ý model/đời máy và cấu hình điện có thể khác nhau; trước khi đo hoặc thay linh kiện phải đối chiếu tem máy, sơ đồ điện và revision manual. Các hướng dẫn đo điện áp sống chỉ dành cho kỹ thuật viên đủ chuyên môn.


## 28/12/2026 — Rà soát toàn bộ pan bệnh bằng AI và đối chiếu manual

- Rà 418 pan bệnh (máy và module). 318 pan được bổ sung bộ bước xử lý mới trong `AI_FIX_OVERRIDES` (index.html), gồm: 40 pan servo/biến tần trước đây để trống gợi ý (Omron 1S, SINAMICS V90, Fuji ALPHA7, LS L7NH, SANMOTION R 3E, Delta MS300, FR-D700, ATV320, G120C, INVT GD10/GD20/GD200A/GD350); 90 pan Bullmer W1800/G7/KW2000E; 45 pan Bullmer F80/E80/S80; các pan PLC, pan điện PLC/biến tần/servo và Panasonic A5/A6/A7B còn quá ngắn hoặc thiếu dấu.
- Gợi ý mới bám theo mã lỗi, causes/checks và mục manual ghi trong từng pan. Pan không có mã alarm OEM được giữ trạng thái THAM KHẢO; không tự đặt mã lỗi hay thông số đo mới.
- 94 pan còn lại đã có 3–4 bước riêng theo pan, có dấu tiếng Việt; đã đối chiếu nội dung và giữ nguyên.
- Bỏ pan trùng id (f80-cad, f80-start, e80-comms, e80-unlock, inv-input-phase-loss, inv-output-phase-loss): giữ bản manual/mô tả đầy đủ hơn.
- Kiểm tra: cả hai khối script trong index.html phân tích cú pháp thành công; không còn pan nào dùng bước chung chung kiểu 1–2 dòng.

## 28/12/2026 — Rà soát kỹ thuật website và gia cố liên kết đóng góp

- Rà soát source index.html, pwa.js, sw.js, manifest, trang OAuth callback và workflow GitHub Pages.
- Kiểm tra cú pháp thành công cho cả 3 thẻ script trong index, pwa.js và sw.js; không phát hiện ID HTML tĩnh bị trùng hoặc tham chiếu getElementById không tồn tại.
- Kiểm tra 14 đường dẫn manual tiếng Việt khai báo trong dữ liệu; tất cả đều có tệp tương ứng trong repository.
- Kiểm tra dữ liệu: 15 nhóm máy, 55 nhóm module và 15 nhóm linh kiện dùng chung; các bản ghi pan bệnh kiểm tra đều có trường mô tả, nguyên nhân, bước kiểm tra, an toàn và nguồn.
- Phát hiện đường dẫn tài liệu do người dùng đóng góp được đưa vào liên kết HTML mà chưa giới hạn giao thức. Đã bổ sung safeExternalUrl và externalDocLink: chỉ cho phép HTTP/HTTPS, từ chối URL có thông tin đăng nhập nhúng, kiểm tra khi gửi và lọc lại khi hiển thị ở hàng chờ / nội dung đã duyệt.
- Đã kiểm tra thử bộ lọc URL với HTTPS/HTTP hợp lệ và các giao thức javascript, data, ftp cùng URL chứa credentials; chỉ URL HTTP/HTTPS hợp lệ được chấp nhận.
- Supabase Edge Function repair-feedback đang ở trạng thái ACTIVE. Các cảnh báo advisor khác thuộc bảng/chức năng LotoLab hoặc cấu hình Auth dùng chung; không tự ý sửa để tránh ảnh hưởng các dịch vụ khác.
- Commit sửa bảo vệ URL: 894c6d615d04e77be47104af6b5c2bc586593614.
- Đã kiểm tra cú pháp sau sửa; cần xác nhận workflow GitHub Pages triển khai commit mới thành công. Chưa thực hiện kiểm thử tương tác thực tế trên điện thoại trong phiên rà soát này.


## 30/12/2026 — Mở rộng toàn bộ nhóm PLC theo manual hãng

- Kiểm kê lại repo: 12 nền tảng PLC; 11 nền tảng ban đầu chỉ có 2 pan bệnh mỗi nhóm, pan điện PLC tổng quát có 9 pan.
- Bổ sung 9 pan mới cho từng nền tảng PLC, nâng mỗi nhóm lên tối thiểu 11 pan: Siemens S7, Mitsubishi MELSEC, Omron SYSMAC, Delta DVP/AS/AH, Schneider Modicon, LS XGB/XGT, Rockwell Logix, KEYENCE KV, Panasonic FP, ABB AC500, Beckhoff TwinCAT và WAGO PFC.
- Pan mới tập trung vào nguồn CPU/reset, STOP/watchdog, DI, DO, expansion/I/O bus, analog, Ethernet, serial/fieldbus và memory/firmware.
- Tất cả pan mới giữ trạng thái giả thuyết/tick vàng vì là hướng dẫn khoanh vùng theo triệu chứng; không tự gán mã alarm OEM. Mỗi pan có summary, causes, checks, fixes, safe và source.
- Bổ sung các chi tiết có manual xác nhận trong đúng phạm vi: Mitsubishi FX5U Module Diagnostics/PWR/BAT; Delta DVP scan error và special device chỉ áp dòng được manual hỗ trợ; Schneider M221 %SW118/%SW120 cho TM3; Siemens S7-1200 diagnostic instructions; Panasonic FP0H operation error; ABB AC500 error classes; Beckhoff EtherCAT WcState; Rockwell Logix I/O connection/RPI.
- Cập nhật liên kết manual gốc theo hãng trong dữ liệu PLC. Tạo 6 tài liệu tiếng Việt riêng cho Rockwell, KEYENCE, Panasonic FP, ABB AC500, Beckhoff TwinCAT và WAGO PFC; 6 nhóm PLC còn lại tiếp tục dùng manual tiếng Việt riêng hiện có.
- Không tải PDF manual gốc vào GitHub. Không thay đổi Supabase, BAOTRImini hoặc MyFinance. Không build APK.


## 8. Mở rộng PLC theo model cụ thể (30/12/2026)

Đã rà danh mục PLC hiện có và bổ sung 7 series/model cụ thể thuộc các hãng đang có, không tạo thêm hãng mới:

1. Siemens S7-200 SMART / SMART G2.
2. Mitsubishi MELSEC-F FX3U / FX3UC.
3. Omron SYSMAC CP1E (E/N/NA).
4. Delta DVP-ES2 / EX2 / SS2 / SA2 / SX2.
5. Panasonic FP-XH.
6. KEYENCE KV Nano.
7. LS ELECTRIC XGB XBC / XEC / XBM.

Mỗi series có 11 pan bệnh theo triệu chứng (77 pan mới), gồm nguồn/khởi động, CPU STOP/error, DI, DO, expansion, analog, truyền thông, HSC/pulse, memory/backup, project compatibility và scan/task. Tất cả để `state: hypothesis` (tick vàng), không tự tạo mã alarm OEM.

Đã tạo 7 hướng dẫn tiếng Việt riêng tương ứng trong `manuals/`. Các manual gốc tiếp tục dẫn tới trang PDF/cổng tài liệu chính hãng theo quy ước, không lưu PDF OEM trong repo.

Căn cứ OEM đã đối chiếu gồm Siemens S7-200 SMART System Manual; Mitsubishi FX3U Hardware Manual JY997D16501; Omron CP1E W479/W480 manuals; Delta DVP-PLC Application Manual; Panasonic FP-XH manual catalog; KEYENCE KV Nano User Manuals; LS ELECTRIC XGB Main Units. Các hướng dẫn biên soạn không được gọi là bản dịch toàn văn.

Tổng danh mục hiện có 20 nhóm PLC (12 nền tảng trước đó + 7 series model cụ thể + module điện PLC dùng chung). Không sửa Baotrimini, MyFinance hoặc cấu hình Supabase; không build APK.


## 9. Bổ sung máy nén khí Đài Loan theo series (30/12/2026)

Đã rà các dòng máy nén khí Đài Loan có sản phẩm/hiện diện trên thị trường Việt Nam và bổ sung 7 series/model cụ thể, tổng cộng 77 pan chẩn đoán mới (11 pan/series):

1. SWAN TS-AD – trục vít direct-drive fixed-speed.
2. SWAN TMV – trục vít biến tần nam châm vĩnh cửu.
3. SWAN SN/N-Type – piston bôi trơn cưỡng bức.
4. Fusheng GW – scroll không dầu.
5. Fusheng Piston – piston một/hai/ba cấp.
6. DYNA B-Series – trục vít B40–B400.
7. PUMA PK – piston truyền động dây đai.

Đã tạo 7 hướng dẫn tiếng Việt riêng trong `manuals/`; tất cả ghi rõ là hướng dẫn tra cứu biên soạn, không phải bản dịch đầy đủ/service manual OEM. Mỗi pan mới có nguyên nhân, trình tự đo kiểm, hướng xử lý, an toàn và nguồn tham chiếu; tất cả để `state: hypothesis` (tick vàng), không tự tạo alarm code.

Nguồn model: trang sản phẩm chính hãng SWAN (TS-AD/TMV/SN) và Fusheng Việt Nam (GW/Piston); DYNA manufacturer listing trên Taiwantrade; PUMA PK catalogue nhà phân phối. Với DYNA/PUMA, đã ghi rõ giới hạn tài liệu: chưa xác minh service manual OEM công khai; PUMA catalogue không chứng minh xuất xứ toàn bộ máy, cần kiểm tra nameplate/nhà nhập khẩu. Không lấy catalogue thay manual sửa chữa.

Không lưu PDF/catalogue OEM vào repository; chỉ dẫn link nguồn theo quy ước. Không sửa Baotrimini, MyFinance hoặc Supabase; không build APK.


## 10. Sửa lỗi nạp danh mục máy nén khí (30/12/2026)

Phát hiện 7 series mới (SWAN TS-AD, SWAN TMV, SWAN SN/N-Type, Fusheng GW, Fusheng Piston, DYNA B-Series, PUMA PK) bị lồng trong một mảng con của `COMPRESSOR_MODULES`, khiến bộ lọc danh mục chỉ nhận 9 nhóm cũ (21 pan). Đã sửa điểm nạp thành `MODULES.push(...COMPRESSOR_MODULES.flat())` để bung mảng con một cấp và đưa đủ 7 series vào danh mục. Tổng dự kiến sau sửa: 16 nhóm máy nén khí, 98 pan (21 cũ + 77 mới). Không thay đổi nội dung pan, không đụng dữ liệu tài khoản hoặc dự án khác.


## 2026-12-31 – Sơ đồ terminal cho 12 dòng biến tần

- Mở tab Sơ đồ chân cho 12 dòng biến tần thực tế; loại trừ module tổng hợp pan điện vì không phải model drive.
- Thêm `assets/diagrams/inverter-pinouts.js`: dữ liệu SVG terminal riêng theo dòng, chia mạch động lực/điều khiển và thể hiện jack/vít.
- Ghi rõ nguồn manual, vị trí tham chiếu và giới hạn frame/công suất/điện áp/kiểu vỏ. Không coi một layout áp dụng cho mọi biến thể.
- Nguồn tham chiếu: Delta MS300; Mitsubishi FR-D700; Schneider ATV320 NVE41289; Siemens G120C Operating Instructions 02/2026; INVT GD20 V2.1, GD10 V2.9, GD200A V2.8, GD350 V2.0, GD27 V1.4; LS SV-iG5A; Fuji FRENIC-Mini C2; Yaskawa GA500 Technical Manual.
- Không thay đổi pan lỗi, PLC, servo, Supabase hoặc workflow APK.


## Hiệu chỉnh terminal GD200A và GD27 – 31/12/2026

- GD200A 015G/018P-and-lower: sửa main circuit theo Figure 4-6; không đưa P1/DC− vào sơ đồ của nhóm công suất thấp. P1/DC reactor thuộc nhóm frame cao hơn.
- GD27: chuyển sang Quick Start Guide V1.4 chính hãng, Table 2-1 p.3; bổ sung đúng input 1/3 pha, DC bus/braking, U/V/W/PE, AI1/AI2/AO1, S1–S4/HDIA, Y1, relay, RS485 và STO H1/H2.


## Cập nhật chú thích chân biến tần dạng gọn – 31/12/2026

- Thay các ô vít/jack phóng đại bằng bảng terminal tĩnh dạng chân nhỏ bên trái, chú thích chức năng bên phải; tách mạch động lực và mạch điều khiển.
- Rà soát và sửa các điểm không đúng manual: GD10 dùng ROA/ROC, S5/Y và AI/AO; Siemens G120C FSAA–FSC dùng X136 cho analog input, X137 analog/digital output & motor temperature, X138 digital input, X139 digital output; GD200A phân biệt mạch lực 030G/037P trở xuống và 037G/045P trở lên; GD350 cập nhật manual V2.1 2026.
- Chú thích chỉ nêu chức năng được manual xác nhận; ghi rõ chân lập trình được, phụ thuộc jumper, frame/công suất hoặc option. Không tự gán điện áp nguồn 220V cho mọi model.
- Tài liệu nguồn được liên kết ngay trong mỗi sơ đồ; chưa đủ thông tin biến thể thì ghi giới hạn phạm vi, không suy diễn layout vật lý.


## Sơ đồ chân thiết bị – mở rộng theo manual (31/12/2026)

Đã bổ sung renderer dùng chung tại `assets/diagrams/device-pinouts.js`, theo cùng giao diện terminal nhỏ bên trái – chức năng bên phải như sơ đồ biến tần. Dữ liệu hiện chỉ bật cho các model đã tìm được tài liệu phù hợp và có thể xác định đúng phạm vi:

- Delta ASDA-B2: mạch lực, CN2/CN3/CN5 và lưu ý CN1 thay đổi theo mode/parameter. Nguồn manual ASDA-B2, Chapter 3 Wiring.
- Mitsubishi MELSERVO-J4 MR-J4-A / 03A6: TE1/TE2, CN1/CN2/CN2L/CN3/CN4/CN5/CN6/CN8; CN1 được ghi rõ phụ thuộc control mode. Manual SH030107.
- Panasonic MINAS A6: các cổng X1–X6, nhóm nguồn theo frame và các tín hiệu X4 có pin được tài liệu hãng xác nhận. Không khẳng định một pinout chung cho mọi frame/loại SE-SG-SF.
- Siemens S7-1200 CPU 1212C AC/DC/Relay, mã 6ES7212-1BE40-0XB0: X10/X11/X12 theo System Manual; không áp cho CPU khác kiểu nguồn/output.
- Omron E5CC: terminal cơ bản và option, có cảnh báo phụ thuộc mã suffix.
- Omron E3Z DC: dây màu/pin M8; phải xác định suffix NPN/PNP và connector variant.

Không tạo sơ đồ cho model chỉ vì cùng hãng hoặc cùng họ sản phẩm. Các nhóm đang chờ manual/sơ đồ đúng mã: servo còn lại (ASDA-A2, MR-JE, Sigma-7, SV660N, Leadshine EL7, Lexium 28E, MINAS A5/A7); PLC ngoài đúng CPU 1212C AC/DC/Relay; các AVR/đầu phát, máy nén khí và máy Bullmer cần đúng wiring diagram theo alternator/model/controller/frame/serial. DSE6110 không dùng sơ đồ DSE6120 vì tài liệu hãng nêu các terminal 33–36 không lắp trên DSE6110. SX460 manual hiện có yêu cầu tham chiếu alternator wiring diagram cho kết nối thực tế, nên chưa suy ra pin terminal từ tài liệu đó.

Kiểm tra kỹ thuật: file renderer được chạy thử với 4 model module và 2 linh kiện; tất cả đều sinh bảng terminal và link manual. Main inline script của website qua kiểm tra cú pháp. Cần chờ Pages deploy và kiểm tra giao diện sau deploy trước khi xác nhận người dùng đã thấy.


## Tiếp tục rà soát sơ đồ chân – servo và cảm biến (31/12/2026)

Bổ sung các model đã có tài liệu manual/datasheet đủ để mô tả đúng phạm vi:

- Delta ASDA-A2: manual hãng DELTA_IA-ASD_ASDA-A2_UM_SC_20240510. Đã bổ sung mạch lực, CN1 50-pin, tín hiệu encoder A/B/Z, pulse/sign, V_REF/T_REF, DI/DO và các cổng CN2–CN7. Ghi rõ A2-XN có CN-STO và có cấu hình CN1 khác; không áp bảng 50-pin cho toàn bộ biến thể. CN1 DI/DO programmable nên không gán tên chức năng cố định cho từng input.
- Mitsubishi MR-JE-A: manual hãng SH030128. Bổ sung các pin CN1 có thể xác định; ghi rõ các chân 2, 19, 27, 41 phụ thuộc mode P/S/T; DOCOM/Plate không được short; CN1 nhìn từ phía đấu dây cable connector.
- Leadshine EL7 AC Servo: manual hãng, Tables 4.3–4.7. Bổ sung CN1 DB44, CN2 encoder, CN3 USB, CN4/CN5 chỉ trên EL7-RS***Z; tách pulse 5V/24V và encoder differential/open-collector đúng ghi chú manual.
- Omron E2E: datasheet D11E-EN-02A. Bổ sung DC 3-wire Brown/Black/Blue, NPN suffix C / PNP suffix B; ghi chú riêng pin 2 NC và biến thể M8/prewired.

Kiểm tra chéo ASDA-A2 CN1: manual section 3.4.1, pp.3-33–3-35; mapping encoder: OA pin21, /OA pin22, /OB pin23, /OZ pin24, OB pin25, OCZ pin48, OZ pin50; pulse/sign và analog V_REF pin42, T_REF pin18. Chú ý bản A2-XN có section 3.14 riêng, CN1 50-pin và 26-pin tùy công suất/suffix.


## Tiếp tục sơ đồ chân – Lexium 28E và Panasonic CX-400 (31/12/2026)

- Schneider Electric Lexium 28E: bổ sung sơ đồ connector CN1–CN9 và bảng CN1 Sub-D 50-pin theo User Guide EIO0000002454.04 (09/2025), trang 99–101; bổ sung CN2 encoder 6-pin theo trang 107. Phạm vi chỉ LXM28E EtherCAT, không áp sang Lexium 28A/28S. CN1 Reserved/NC không đấu; VDD là nguồn 24 V nội bộ cho I/O, không cấp thêm nguồn 24 V ngoài; CN9 STO không jumper tùy tiện. Vị trí connector vật lý phụ thuộc frame/công suất.
- Panasonic CX-400 / CX-400 Ver.2: bổ sung pin M8 plug-in và M12, dây màu Brown/Blue/Black/Pink theo trang kỹ thuật chính hãng. Ghi rõ pin 2 M8 chỉ là BGS/FGS trên CX-44□; pin 2 M12 NC; emitter through-beam không có dây output black; NPN/PNP phải chọn theo suffix.
- Rà soát Leadshine EL7 CN1: AI1− pin 40 được giữ trong nhóm analog input, không còn liệt kê nhầm là NC. NC chỉ liệt kê pin 15/22/38/42 theo bảng hiện hành.
- Kiểm tra renderer assets/diagrams/device-pinouts.js: JavaScript syntax pass; model keys lexium-28e và panasonic-cx400 khớp với ID dữ liệu hiện có trong index.html. Không thêm pinout cho SV660N hoặc Sigma-7 khi chưa có manual OEM đủ bảng chức năng/pin assignment.

Nguồn OEM: [Schneider Lexium 28E User Guide EIO0000002454](https://download.se.com/files?p_Doc_Ref=EIO0000002454); [Panasonic CX-400 Ver.2](https://industry.panasonic.com/ap/en/products/fasys/sensor/photoelectric/cx-400).


## Mở rộng Servo máy may HIKARI và JUKI (31/12/2026)

Đã rà soát tài liệu hãng và thêm vào category **Servo** (không đưa nhầm vào Biến tần):

### HIKARI – 6 module / 7 series máy
- H9VI – Electrical Control System manual chính hãng.
- H9VIA – Electrical Control Box manual chính hãng.
- H9VII – Electrical Control System manual V1.01.
- H9VIIA – Electrical Control Instruction Manual V1.00 riêng; không gộp với H9VII.
- H99V – Parts Book chính hãng có bảng lỗi và mục socket definitions.
- H9VIII / H9VIIC – đăng ký tra cứu theo series; chưa bật fault/pinout vì chưa xác minh được manual điều khiển riêng cho từng dòng.
- Với H9VI, H9VIA, H9VII, H9VIIA và H99V, thêm các nhóm lỗi manual: E011/E012 motor signal; E021/E023 overload; E101 driver; E111/E112 overvoltage; E121/E122 undervoltage; E134 braking resistor/DBFLT; E301–E304 panel/HMI; E402/E403 pedal; E601–E612 STEP1/STEP2; E501/E502 safety/oil. Các bước đo/kiểm tra được viết lại theo đúng manual, không gán pin connector khi chưa có bảng pinout.

### JUKI – 8 module, bao quát 18 mã/nhánh control box
- SC-500 / M50.
- SC-800 / SC-804 / SC-810 / SC-900 / SC-901 / SC-910 (đăng ký theo nhóm; phải xác định đúng motor/head compatibility).
- SC-920 / M92; SC-921 / M51N; SC-922 / M51N.
- SC-923 (đã thêm 5 nhóm pan theo manual: E007, E071, E072/E079, E303 và pedal neutral).
- SC-950 / SC-951 (DDL-9000C).
- SC-952.
- SC-955 / SC-956A / SC-957.
- LIMISERVO X G: XC-GMF*-10-05 / -20-05 / -20-07 và motor XL-G554-10Y / XL-G554-20Y / XL-G754-20Y.
- Các nhóm JUKI chưa có manual service đủ rõ được đăng ký model và link tài liệu hãng, nhưng để trống fault/pinout thay vì áp mã lỗi của SC-923 hoặc drive khác.

### Phân loại
- Các dòng HIKARI nêu trên là máy may direct-drive/digital servo control system; hộp điều khiển tích hợp servo, không phải biến tần VFD đa dụng.
- Các JUKI SC-series và LIMISERVO X G được tài liệu hãng mô tả là control box/AC servomotor/servo system. Chưa tìm thấy bằng chứng đủ tin cậy để đăng ký model nào trong danh sách này thành biến tần độc lập; vì vậy chưa thêm vào category Biến tần.
- Chưa bật sơ đồ chân cho các hộp máy may chỉ có manual vận hành/mã lỗi mà chưa có pin assignment rõ ràng. SC-923 có connector references CN30/CN37/CN39/CN51 trong manual; chỉ CN51 có bảng chân I/O được trích riêng khi triển khai pinout sau.

Nguồn OEM:
- HIKARI: [H9VII Electrical Control Manual](https://en.chinahikari.com/uploads/upload/files/20250530/b2905c1b6326f827373a26e0ab6d3e3c.pdf), [H9VIA Electrical Control Manual](https://en.chinahikari.com/uploads/upload/files/20260304/910424216eef5743ef1f0b3ec72a8fbe.pdf), [H9VIIA Electrical Control Manual](https://en.chinahikari.com/uploads/upload/files/20261013/f9ecaac29f2926cc255abb95f679978e.pdf), [H9VI manual](https://www.chinahikari.com/uploads/upload/files/20251104/6abcfbf9c47876c87a56b2a4f03d3fe6.pdf), [H99V Parts Book](https://www.chinahikari.com/uploads/upload/files/20251120/8f5351efd1346014fe3b01e07f09971d.pdf), [HIKARI Download Center](https://en.chinahikari.com/download).
- JUKI: [SC-923 Instruction Manual](https://www.juki.co.jp/industrial_j/download_j/manual_j/sc920_921_922_923/menu/sc923/pdf/instruction_eg.pdf), [SC-921/922/M51N catalog](https://www.juki.co.jp/industrial_e/products_e/related_e/controlbox_motor_panel_e/detail.php?cd=SC-921_SC-922_M51N_CP-18_180_E), [LIMISERVO X G catalog](https://www.juki.co.jp/industrial_e/admin/pdata/filedata/524/LimiServoXG.pdf), [DDL-9000C manual (SC-950/951)](https://juki.com/pub/media/wysiwyg/products/DDL9000CSeries_manual.pdf), [JUKI WebPartsList](https://www.juki.co.jp/partslist/?language=en).

Kiểm tra code: 14 module mới có category servo; các script classic của index.html qua kiểm tra cú pháp. Cần chờ GitHub Pages deployment và kiểm tra dữ liệu live sau deploy.


### Mở rộng thêm HIKARI direct-drive sewing servo

Bổ sung thêm 4 module model family vào category Servo:
- H8V / H8VF / H8VH: HIKARI Europe mô tả direct-drive single-feed lockstitch.
- HT92V1 / HT92V2 / HT92V5 / HT92V6: double-needle digital-drive, HT92V2 có automatic corner sewing.
- HW78V: direct-drive interlock family; manual máy chính hãng có sẵn.
- HW76V / HW72V: digital-drive coverstitch/interlock family.
Các module này hiện là model registry + tài liệu sản phẩm/manual máy; để trống fault cases/pinout do chưa xác minh được electrical-control manual/pin assignment đúng từng series. Không sao chép fault codes H9VI/H9VII sang chúng.

Không đưa HX8V vào Servo: HIKARI service page mô tả HX8V là overlock dùng stepper motor. Đây là nhóm stepper control, không phải servo drive hoặc VFD; chờ khi có mục stepper riêng để phân loại chính xác.

Nguồn: [HIKARI H8V](https://hikarisewing.eu/en/hikari-h8v-lockstitch/), [HT92V1/HT92V2](https://hikarisewing.eu/en/hikari-ht92v-lockstitch/), [HW78V manual](https://www.chinahikari.com/uploads/upload/files/20250530/43f42cf0fae89027134771d4dcd7d632.pdf), [HW76V/HW72V](https://hikarisewing.eu/en/coverstitch-interlock-machines/), [HIKARI HX8V service manual index](https://www.hikarisewingmachine.com/service.html).


### Rà soát bổ sung JUKI servo model families

Bổ sung thêm:
- SC-510 / M51: tài liệu JUKI xác nhận M51 là AC servomotor 750 W; tách khỏi SC-500/M50 vì khác model/motor.
- SC-810: control box dành riêng cho DDL-9000A direct-drive, nguồn single-phase 220–240 V theo catalog.
- SC-910 / SC-910N / M-91: control box có thể chạy direct-drive head hoặc ghép M91 compact motor unit cho belt-drive head; manual yêu cầu kiểm tra revision và đúng cấu hình.
- SV-520 / SV-71 / SV-72 / SV-82: JUKI Europe liệt kê trong nhóm Control Box / Servomotor.
Các mục trên hiện được đăng ký trong category Servo với tài liệu hãng; chưa gán mã lỗi/pinout chung nếu manual chưa đủ bảng terminal cho đúng model.

Nguồn: [SC-510/M51](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc510.pdf), [SC-810](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc810.pdf), [SC-910N](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc910n.pdf), [SC-910/M91 instruction](https://www.juki.co.jp/industrial_j/download_j/manual_j/dlu5494nip100c/2_EG-INSTRUCTION.pdf), [JUKI Control Box/Servomotor list](https://jukieurope.com/en/ism/products/control-box-servomotor).


### Bổ sung JUKI SC-380

Đã thêm SC-380 vào category Servo. JUKI OEM catalog mô tả đây là AC servomotor/controller, dùng trên một số máy như DU-141H-7 và các máy MO-3900 family. Catalog có các mã cấu hình nguồn và control panel XC-E500; không dùng chung sơ đồ/pinout với SC-800 hoặc SC-923. SC-920C/M92 cũng đã được ghi nhận trong nhóm SC-920/921/922 theo catalog riêng.

Nguồn: [JUKI DU-140/DU-141H-7 catalog – SC-380](https://www.juki.co.jp/industrial_e/download_e/catalog_e/du140.pdf), [JUKI SC-920C/M92 catalog](https://www.juki.co.jp/industrial_e/download_e/catalog_e/sc920c_m92_cp18_cp180.pdf).


## 14. Rà soát kỹ thuật và nguồn tài liệu – 31/12/2026

### Các vấn đề đã phát hiện và xử lý trong đợt đầu

1. **Hướng xử lý Servo bị lặp:** phát hiện 48 pan Servo dùng cùng một bộ sáu bước xử lý chung, không phân biệt loại alarm. Đã chặn bộ bước lặp này khỏi giao diện; các pan chỉ còn hiển thị trình tự kiểm tra có nội dung riêng. Tiếp tục thay thế bằng hướng xử lý theo manual đúng model khi có căn cứ.
2. **HIKARI H9:** không dùng chung một bảng mã cho H9VI/H9VIA/H9VII/H9VIIA/H99V. H9VIA/H9VII giữ phạm vi mã trong manual tương ứng; H9VIIA/H99V có thêm E131, E607–E612 và E703 theo tài liệu riêng. H9VI tạm để trống fault list chờ đối chiếu độc lập.
3. **JUKI SC-923:** mở rộng dữ liệu từ bảng lỗi OEM, bổ sung E008/E009, E499, E703/E704, E730/E731, E733, E799, E808, E811, E900/E902/E906/E912/E922/E924/E942/E955/E963/E977, E220/E221 và nhóm mã IT panel. E703 đã được ghi đúng là lỗi operation panel không khớp model đầu máy; E000/E053 và E204/E205 được phân biệt là trạng thái/thông báo, không gom thành fault drive.
4. **Pan điện biến tần đa hãng:** thay bảng mã trộn giữa các hãng bằng hướng dẫn khoanh vùng theo triệu chứng. Không dùng mã OC/OV/UV/OL/PHF/OPF/SCF như mã chung; mã OEM phải nằm ở đúng model và manual.
5. **Đường dẫn PDF gốc:** rà soát các tài liệu có đường dẫn local tới PDF gốc không còn trong repository. Đã thay bằng link tải/cổng tài liệu chính hãng hoặc bỏ tham chiếu local. Repository hiện chỉ giữ PDF tiếng Việt MELSERVO-J4 được dự án lưu lại; không lưu PDF OEM.

### Kiểm tra cấu trúc repository

- Lần kiểm tra GitHub tree ngày 31/12/2026: 93 file, gồm 74 Markdown và 1 PDF.
- File PDF duy nhất: `manuals/original/MITSUBISHI_MR-J4_Troubleshooting_VI.pdf`.
- Các manual OEM như INVT GD20, Omron 1S, SANYO DENKI R 3E, Siemens V90, Schneider ATV320 và Delta MS300 được dẫn qua link/cổng chính hãng, không tải vào repo.
- Kiểm tra cú pháp inline JavaScript sau các chỉnh sửa: không có lỗi cú pháp ở script classic; script module dùng import ES module và cần được kiểm tra trong trình duyệt thực tế.

### Việc còn phải làm – không được coi là đã hoàn tất

- Đối chiếu riêng bảng lỗi HIKARI H9VI; không sao chép bảng H9VII/H9VIA.
- Rà từng mã lỗi trong các module servo/biến tần theo đúng model, voltage class, frame và revision; catalogue không thay thế troubleshooting manual.
- Rà các tài liệu dịch dài (đặc biệt Inovance SV660N) từng bảng mã, mã phụ, giá trị hex và số trang với PDF OEM; bản dịch chưa được kiểm định không được giới thiệu là bản dịch hoàn tất.
- Kiểm tra các sơ đồ chân theo từng connector, revision và biến thể; không tạo pinout cho model chỉ có catalogue.
- Kiểm tra các link OEM và kết quả triển khai Pages sau mỗi commit.


## 15. Rà soát bổ sung các bảng lỗi OEM – 31/12/2026

### INVT Goodrive20 V2.1
- Đã đối chiếu manual OEM V2.1 và mở rộng bảng pan từ 3 nhóm lên 25 nhóm, gồm OUt1–3, OC1–3, OV1–3, UV, OL1/OL2, SPI/SPO, OH1/OH2, EF, CE, ItE, tE, EEP, PIDE, bCE, END, OL3, PCE, UPE/DNE, ETH1/ETH2, dEu, STo, LL và trạng thái PoFF.
- Đã tách PoFF thành trạng thái mất nguồn (mục Other states), không gọi là fault thông thường.
- Đã sửa lịch sử lỗi: P07.27 là fault hiện tại; P07.28–P07.32 là năm fault trước đó; P07.33–P07.56 là dữ liệu trạng thái của ba lần lỗi.
- Link manual hiện mở trực tiếp PDF OEM V2.1. GD20 không gộp với GD20-EU/GD200A.

### Inovance SV660N
- Chỉ áp bảng lỗi đã nhập cho Troubleshooting Guide Data Code 19011908 revision B00 (04/2023).
- Đã thêm E108.3 và E108.4; E108.4 được tách thành cảnh báo ghi EEPROM quá thường xuyên.
- Đã tách E920.0 (điện trở tái sinh quá tải) và E922.0 (điện trở ngoài thấp hơn giới hạn tối thiểu).
- E902.3 được ghi rõ B00-only; không áp cho B01/revision khác nếu chưa đối chiếu.
- Module liên kết bản tóm tắt tiếng Việt đã kiểm soát. Bản dịch dài `INOVANCE-SV660N-TROUBLESHOOTING-VI.md` được đánh dấu là bản dịch làm việc chưa phê duyệt và không còn là link manualVi chính trên module.

### JUKI SC-923
- Mở rộng lên 30 nhóm mã/trạng thái trong module, gồm lỗi motor, encoder, nguồn, solenoid, IPM, EEPROM, grease-up và IT panel.
- E730 encoder và E731 motor hole sensor được tách riêng; manual không có bước kiểm tra chi tiết cho E731 nên không sao chép quy trình E730 sang E731.
- E703/E704 là lỗi không tương thích panel/model hoặc version khi có IT panel; không nhầm với E703 của HIKARI.
- E053 và E000 là thông báo/trạng thái, E204/E205 là thông báo USB/buffer; không xếp vào fault drive.

### HIKARI và Servo tổng quát
- Tách bảng mã H9VIA/H9VII/H9VIIA/H99V theo manual/parts book đúng đời; H9VI để trống mã lỗi cho đến khi bảng mã riêng được đối chiếu.
- E601/E602/E603 và E607/E608/E609 được tách thành từng mã riêng.
- Các terminal L1c/L2c, CN1, CN2 và P-D-C trong phần Servo tổng quát được ghi là ví dụ theo model, không phải chuẩn chung.
- 48 bộ “Hướng xử lý” Servo trùng lặp đã bị chặn khỏi giao diện để tránh hiển thị hướng dẫn không liên quan.

### Kiểm tra sau chỉnh sửa
- Classic inline JavaScript và hai renderer sơ đồ chân đều qua kiểm tra cú pháp.
- 65 đường dẫn Markdown từ `index.html` đều trỏ tới file tồn tại.
- Repository hiện có 93 file, 74 Markdown và 1 PDF (bản tiếng Việt MELSERVO-J4).

**Trạng thái:** đây là đợt rà soát ưu tiên các nhóm có nguy cơ nhầm mã/nhầm manual. Chưa coi toàn bộ mọi alarm ở mọi hãng/model là đã xác minh; các module còn lại phải tiếp tục đối chiếu từng manual, frame, voltage class và revision.


## 15. Quy ước version ứng dụng – bắt đầu 1.0.0

Version được hiển thị ở dòng cuối giao diện website, theo định dạng `MAJOR.MINOR.PATCH`:

- **MAJOR (số thứ nhất):** tăng 1 khi thay đổi giao diện/luồng sử dụng tổng thể. Ví dụ `1.0.0 → 2.0.0`.
- **MINOR (số thứ hai):** tăng 1 khi thêm hoặc thay đổi nhóm máy, model máy hoặc module máy. Ví dụ `1.0.0 → 1.1.0`.
- **PATCH (số thứ ba):** tăng 1 khi bổ sung/cập nhật linh kiện, biến tần, servo, PLC, pinout, manual hoặc pan bệnh ở cấp thiết bị/module mà không tạo nhóm máy/module mới. Ví dụ `1.0.0 → 1.0.1`.
- Khi tăng MAJOR thì đặt MINOR và PATCH về 0; khi tăng MINOR thì đặt PATCH về 0.
- Một đợt phát hành có nhiều loại thay đổi thì chỉ tăng cấp cao nhất bị tác động, không cộng dồn cả ba số.
- Mỗi lần cập nhật version phải sửa cả dòng Version ở cuối `index.html` và ghi nội dung/phiên bản mới vào nhật ký này.
- Không tự tăng version chỉ vì sửa lỗi nội bộ không làm thay đổi giao diện hoặc dữ liệu người dùng nhìn thấy; nếu bản sửa ảnh hưởng pan bệnh/manual/linh kiện thì tăng PATCH.

**Version khởi tạo:** `1.0.0`.


## 16. Rà soát Servo / Biến tần – 31/12/2026 · Version 1.1.0

### Phát hiện lỗi nạp dữ liệu (đã sửa)

- Các hàm mở rộng lỗi OEM của JUKI và Panasonic được gọi trước khi các mảng module tương ứng được đưa vào `MODULES`. Do đó `MODULES.find(...)` trả về rỗng và các pan mở rộng không được nạp dù mã nguồn vẫn có mặt.
- Đã sửa bằng hàng đợi `pendingJukiOEM` và `pendingPanasonicOEM`, phát lại các bộ lỗi sau khi đăng ký mảng module. Đây là lỗi logic dữ liệu, không phải lỗi cú pháp.
- Đã chuyển SC-500 E924 vào cùng cơ chế hàng đợi để không bị bỏ sót.
- Kiểm tra cú pháp sau chỉnh sửa: các script classic không có lỗi cú pháp.

### JUKI – bổ sung theo manual đúng model

- Tạo module riêng **SC-800** vì Engineer's Manual SC-800 có bảng lỗi riêng; không gộp alarm này sang SC-804/900/901.
- Tách **SC-956A** khỏi SC-955/SC-957; manual LZ-2290C-S/SC-956A có bảng lỗi riêng.
- Tách **SV-520/550** khỏi SV-71/SV-72/SV-82; manual Rev 6B có mã Er-1…Er-12 riêng.
- Bổ sung fault table cho **SC-380**, **SC-950/951**, **SC-952**, **SC-800**, **SC-956A**, **SV-520/550**.
- SC-952 chỉ được gắn phạm vi manual LU-2828V-7/LU-2860V-7; các mã E967/E979/E980/E986/E987 liên quan các trục phụ/option, không áp sang mọi đầu máy dùng SC-952.
- SC-956A chỉ theo LZ-2290C-S/SC-956A manual. Sau khi kiểm tra bảng lỗi pp.100–102, đã loại E967/E979/E980/E986/E987 khỏi SC-956A; các mã E986/E987 và E967/E979/E980 thuộc bảng LU-2828V-7/SC-952, không được chép sang SC-956A. SC-956A giữ E985/E988 cho return-to-origin. SC-950/951 vẫn theo DDL-9000C Engineer's Manual. Không dùng chung pinout hoặc voltage class giữa các dòng.
- SC-380, SC-800 và SV-520/550 hiện liên kết bản manual OEM lưu trữ ở website bên thứ ba; ghi rõ là bản archive, không giả là link JUKI-hosted.

### Panasonic MINAS – lỗi hàng đợi đã khắc phục

- Các mở rộng MINAS A5/A6S/A7B/A7N trước đây không được áp dụng do lỗi thứ tự đăng ký module; nay được nạp sau khi module list được khởi tạo.
- MINAS A6 có bộ alarm riêng được khai báo sau mảng module. Không áp mã A0–A6 của A6 sang A5/A7 nếu manual không xác nhận.

### HIKARI – giữ ranh giới model

- H9VIA, H9VII, H9VIIA và H99V giữ bộ mã theo manual/parts book tương ứng; không gộp H9VIIA/H99V với H9VII.
- H9VI vẫn để trống fault list vì link OEM đã xác định nhưng bảng lỗi của đúng manual chưa được đọc/đối chiếu đủ. Không lấy mã của H9VIA/H9VII thay thế.
- H9VIII/H9VIIC, H8V, HT92V, HW78V và HW76V/HW72V vẫn là registry model; chưa có bảng lỗi điều khiển đúng model/revision để nhập.
- Không tạo pinout cho các hộp HIKARI/JUKI khi thiếu pin assignment đúng board/revision.

### Biến tần – kết quả kiểm tra dữ liệu

- 12 dòng biến tần OEM và 1 module chẩn đoán theo triệu chứng đều có nội dung pan bệnh.
- Các bộ mở rộng OEM của Mitsubishi FR-D700, Siemens G120C, Schneider ATV320, INVT GD10/GD20/GD200A/GD350/GD27, Delta MS300, LS iG5A, Fuji FRENIC-Mini C2 và Yaskawa GA500 được giữ đúng model/manual.
- Pan điện tổng quát không gán mã OC/OV/UV/OL/PHF/OPF/SCF thành mã chung; chỉ hướng dẫn khoanh vùng theo triệu chứng.
- GD20 V2.1 được kiểm soát riêng; không áp sang GD20-EU hoặc model INVT khác.

### Các nhóm Servo vẫn chờ manual lỗi đúng model

- HIKARI H9VI, H9VIII/H9VIIC, H8V, HT92V, HW78V, HW76V/HW72V.
- JUKI SC-804/SC-900/SC-901, SC-955/SC-957 và SV-71/SV-72/SV-82.
- Các nhóm trên vẫn có model registry/đường dẫn tra cứu; không hiển thị alarm giả định. Khi có manual điều khiển đúng model hoặc ảnh tem hộp, bổ sung theo từng biến thể.

### Quy ước version áp dụng

- Release này thêm module/model độc lập nên tăng MINOR từ `1.0.0` lên `1.1.0`.
- Các lần bổ sung pan/manual cho module đã tồn tại sẽ tăng PATCH; thay đổi giao diện tổng thể tăng MAJOR.
