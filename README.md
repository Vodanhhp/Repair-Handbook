# Repair Handbook 247

Demo sổ tay sửa chữa thiết bị và điện tử công nghiệp.

## Chạy thử
Mở `index.html` hoặc bật GitHub Pages: Settings → Pages → Deploy from a branch → chọn `main` và thư mục `/ (root)` → Save.

## Bản demo 0.1
- Tổng quan và tìm kiếm tình huống bệnh.
- Thư viện 9 hồ sơ linh kiện / datasheet tham khảo: Festo SME-8M, ADVUL, CPV, GRLA; motor mài; vòng bi 61900; bạc đạn tuyến tính Rexroth; Omron E5CN; đá mài 105821.
- Mỗi hồ sơ có thông số, link tài liệu / nguồn tra cứu, mức độ xác minh và cảnh báo đối chiếu đúng mã biến thể trước khi thay.
- Kho tài liệu dạng demo.
- Ghi nhận ca sửa chữa đã xác nhận.

## Giới hạn
Chưa có đăng nhập, lưu trữ máy chủ, đọc PDF/datasheet tự động hoặc tích hợp AI. File chọn trong giao diện hiện chỉ để thử; thông tin mới thêm chỉ nằm trong bộ nhớ trang và mất khi tải lại. Các tình huống mẫu là giả thuyết kỹ thuật, không phải kết luận chẩn đoán. Bước tiếp theo sẽ bổ sung Supabase Storage/Database và AI phân tích có dẫn nguồn/trang tài liệu.

## Nhật ký và lộ trình
Xem [JOURNAL.md](./JOURNAL.md) để theo dõi định hướng, nguyên tắc biên soạn, tình trạng tài liệu và đầu việc kế tiếp của dự án.


## Kiểm kê tài liệu

Xem [bảng kiểm kê PDF gốc và tài liệu tiếng Việt](./manuals/INVENTORY.md) để biết nguồn nào đã ghép sơ bộ, metadata nào đã xác minh và phần nào còn thiếu.


## Cài đặt như ứng dụng

Trên Android, mở website bằng trình duyệt tương thích và sử dụng một lúc. Sau lần tương tác đầu tiên khoảng 40 giây, trang có thể hiện lời mời cài Repair Handbook ra màn hình chính. Nếu trình duyệt không hiện hộp cài đặt tự động, mở menu trình duyệt (⋮) và chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính” nếu có.

PWA hiện lưu bộ khung trang chính để hỗ trợ mở lại khi mất mạng; nội dung manual/PDF chưa được tải offline toàn bộ.
