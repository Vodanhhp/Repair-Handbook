# -*- coding: utf-8 -*-
"""One-time patch for index.html: fill module/parts pages and add simulated faults from the translated manual."""
import io, sys

PATH = "index.html"
html = io.open(PATH, encoding="utf-8").read()

NEW_FAULTS = r"""    },{
      id:'gantry-skew-parallelogram',code:'GANTRY-SKEW',state:'test',
      title:'Hình vuông cắt thử bị thành hình bình hành – cầu cắt đặt chéo',
      summary:'Cắt mẫu vuông trên giấy, gấp chéo thấy hai đường chéo không trùng; cạnh X và Y không vuông góc 90°.',
      causes:['Cầu cắt lắp hoặc đặt chéo so với bàn, không vuông góc.','Bàn máy hoặc gối đỡ bị xô lệch sau va chạm / vận chuyển.','Một trong hai trục X, Y bị trượt bước hoặc sai hiệu chỉnh làm biến dạng hình học.'],
      checks:['Dùng QUAD.ISO theo manual, cắt trên giấy (có vải phủ hoặc bật hút chân không phụ) theo quy trình an toàn.','Gấp chéo hai hình vuông đã cắt để so hai đường chéo.','Nếu hai đường chéo không trùng, ghi lại hướng lệch và báo người có chuyên môn kiểm tra độ vuông của cầu cắt.','Kiểm tra thêm QUAD400.ISO để tách lỗi độ phân giải X/Y với lỗi đặt chéo cầu.'],
      safe:'Chỉ cắt thử trên giấy ở vùng máy trống; không đưa tay vào vùng dao khi máy chạy.',
      source:'Căn cứ trực tiếp: Manual Chapter VII, mục 1.6 (PDF tr. 202–204): QUAD.ISO kiểm tra độ phân giải X/Y và phát hiện cầu cắt đặt chéo (mẫu thành hình bình hành; gấp chéo để phát hiện).'
    },{
      id:'knife-rotation-center',code:'KNIFE-CENTER-OFFSET',state:'test',
      title:'Hình tròn cắt hai chiều lệch nhau – dao không đúng tâm xoay',
      summary:'Cắt mẫu CTEST.ISO hai lần (một chiều kim đồng hồ, một ngược chiều): hai hình tròn không trùng nhau. Cắt MT.ISO: các chấm đối xứng lệch sang một bên.',
      causes:['Bộ giữ dao không nằm đúng tâm xoay cơ khí của bộ truyền động dao.','Thanh dẫn hướng dao bị lệch hoặc mòn.','Dao lắp chưa đúng vị trí trong bộ giữ dao.'],
      checks:['Dùng CTEST.ISO theo manual: hai hình tròn và hai hình chữ nhật cắt theo hai chiều quay.','So hai hình tròn; nếu không bằng nhau, kiểm tra tâm xoay dao theo quy trình chuẩn chỉnh thanh dẫn hướng dao.','Dùng MT.ISO kiểm tra đối xứng: 4 chấm ở C = 0°/180° và 90°/270° phải nằm trên một đường thẳng.','Chỉ chỉnh cơ cấu giữ dao / thanh dẫn hướng theo hướng dẫn của Bullmer; ghi lại giá trị trước khi chỉnh.'],
      safe:'Cắt thử trên giấy; dao sắc và trục C có thể quay khi kiểm tra. Cô lập nguồn trước khi tháo hoặc chỉnh dao.',
      source:'Căn cứ trực tiếp: Manual Chapter VII, mục 1.6 (PDF tr. 202–204): CTEST.ISO và MT.ISO kiểm tra tâm xoay dao / thanh dẫn hướng dao.'
    },{
      id:'drill-helpdrill-offset',code:'DRILL-HELPDRILL-OFFSET',state:'test',
      title:'Lỗ khoan M43 / Helpdrill không nằm đúng giao điểm đường cắt',
      summary:'Khi khoan hoặc Helpdrill trên mẫu thử, lỗ bị lệch so với giao điểm các đường cắt dù máy vẫn định vị đúng.',
      causes:['Tham số bù trừ mũi khoan X/Y (Personalização304/305) chưa đúng.','Tham số bù trừ Helpdrill X/Y (Personalização306/307) chưa đúng.','Mũi khoan lắp lệch, cong hoặc khác đường kính.','Bàn / cầu cắt bị lệch hình học làm sai vị trí khoan.'],
      checks:['Cắt mẫu KREUZ43.ISO (M43) và KREUZ44.ISO (Helpdrill) trên giấy theo manual.','Đo độ lệch lỗ so với giao điểm đường cắt theo X và Y.','Ghi lại giá trị bù trừ hiện tại rồi chỉnh tham số bù trừ X/Y tương ứng theo hướng dẫn.','Nếu lệch theo cả hai hướng hoặc thay đổi theo vị trí, kiểm tra độ vuông cầu cắt (QUAD.ISO) trước khi chỉnh bù.'],
      safe:'Cô lập nguồn và xả khí trước khi kiểm tra đầu khoan. Cắt thử trên giấy.',
      source:'Căn cứ trực tiếp: Manual Chapter VII, mục 1.6 (PDF tr. 202–204): KREUZ43.ISO kiểm tra bù mũi khoan M43; KREUZ44.ISO kiểm tra bù Helpdrill. Tham số bù trừ: Chapter VI, mục 6 (Personalização304–307).'
    },{
      id:'pen-trace-offset',code:'PEN-TRACE-OFFSET',state:'test',
      title:'Đường vẽ phấn / bút lệch so với đường cắt',
      summary:'Máy có bàn vẽ phấn sáp hoặc bút: đường vẽ lệch khỏi đường cắt dù tham số cắt không đổi.',
      causes:['Tham số bù trừ bút X/Y (Personalização302/303) chưa đúng.','Bút lắp lỏng, lệch hoặc ngòi mòn / chưa chạm vải.','Bù dao X/Y thay đổi mà chưa kiểm tra lại bù bút.','Đường vẽ bị kéo lệch do vật liệu xê dịch.'],
      checks:['Dùng QUADPEN.ISO theo manual (máy có phấn sáp hoặc bút vẽ), cắt trên giấy.','So đường bao cắt với đường vẽ để xác định độ lệch X/Y.','Ghi lại giá trị hiện tại rồi chỉnh tham số Bù trừ bút X/Y.','Kiểm tra lại QUAD200.ISO để chắc bù dao không đổi trong lúc chỉnh.'],
      safe:'Cắt trên giấy; không đưa tay vào vùng dao khi máy chạy.',
      source:'Căn cứ trực tiếp: Manual Chapter VII, mục 1.6 (PDF tr. 202–204): QUADPEN.ISO kiểm tra bù trừ bút (máy có phấn sáp / bút vẽ). Tham số: Chapter VI, mục 6 (Personalização302/303).'
    },{
      id:'feed-step-length-drift',code:'FEED-STEP-LENGTH-DRIFT',state:'test',
      title:'Giác mẫu dài bị trôi dần theo bước cấp vải',
      summary:'Trên giác mẫu dài hoặc nhiều cửa sổ cắt, vị trí đường cắt sau mỗi lần cấp vải lệch dần so với vẽ ban đầu.',
      causes:['Bước cấp vải thực tế không đúng chiều dài đặt (băng tải lông trượt, sai hiệu chỉnh trục Z).','Cấp vải bằng thanh kẹp nhưng chưa bù lỗi thanh kẹp (Personalização68).','Chưa bật sửa toàn bộ cửa sổ đầu hoặc chiến lược tham chiếu chưa đúng.','Vải bị kéo giãn hoặc xê dịch khi cấp (chân không chưa sẵn sàng).'],
      checks:['Dùng QUAD16.ISO theo manual (mẫu dài 16 m gồm các hình vuông cạnh 1 m).','Cắt trên giấy hoặc trên vải phẳng, rồi đo vị trí từng hình vuông so với mốc ban đầu.','Ghi sai lệch sau mỗi lần cấp vải để phân biệt lỗi bước cấp vải với lỗi cấp thanh kẹp.','Kiểm tra chiến lược tham chiếu (Personalização34) và tham số cấp vải (Personalização61/62, 68) trước khi chỉnh cấp vải.'],
      safe:'Cắt thử trên giấy / vải phẳng; không đưa tay vào băng tải lông hoặc vùng dao khi máy chạy.',
      source:'Căn cứ trực tiếp: Manual Chapter VII, mục 1.6 (PDF tr. 202–204): QUAD16.ISO dùng để kiểm tra bước cấp vải. Tham số cấp vải: Chapter VI, mục 3 (Personalização61/62/68).'
    },{
      id:'reference-pattern-shift',code:'REFERENCE-PATTERN-SHIFT',state:'hypothesis',
      title:'Giác mẫu lệch vị trí hoặc xoay sai sau khi tham chiếu',
      summary:'Sau chuỗi tham chiếu, chi tiết cắt bị lệch trên vải hoặc nghiêng so với hoa văn / mép vải dù kích thước mảnh vẫn đúng.',
      causes:['Điểm tham chiếu đầu (Personalização31) hoặc chuỗi tham chiếu (Personalização33) đặt sai so với giác mẫu.','Chiến lược tham chiếu (Personalização34) chưa đúng: chỉ bù cửa sổ đầu hay bù mọi cửa sổ.','Máy không bù chéo lớp vải dù vải lệch; hoặc đèn chỉ điểm được đưa sai điểm.','Tham chiếu tay (Personalização35) chưa xác nhận điểm thứ hai, hoặc Vị trí đầu Y (Personalização36) chưa đúng.'],
      checks:['Ghi lại số điểm tham chiếu đầu, chuỗi tham chiếu và chiến lược tham chiếu trên máy.','Cắt thử QUAD200.ISO trên vải để xem mảnh có lệch / xoay so với vị trí đèn chỉ điểm không.','Kiểm tra đèn chỉ điểm có chiếu đúng điểm đầu đã chọn (thường là điểm 1) và điểm bù chéo.','Đối chiếu tham số 31–37 theo hướng dẫn; chỉ sửa sau khi ghi lại giá trị gốc và có người phụ trách kỹ thuật.'],
      safe:'Không đưa tay vào vùng dao khi tham chiếu. Chỉ chỉnh tham số khi máy đã dừng và có người có thẩm quyền.',
      source:'Căn cứ trực tiếp: Manual Chapter V, mục 4 – Tham chiếu (Personalização30–37: điểm tham chiếu đầu/chuỗi/cuối, chiến lược, tham chiếu tay, vị trí đầu Y, chế độ tham chiếu).'
    },{
      id:'feed-window-margin',code:'FEED-WINDOW-MARGIN',state:'hypothesis',
      title:'Không đủ cửa sổ cấp vải – máy không chia được cửa sổ hoặc dừng báo lỗi',
      summary:'Máy có cấp vải không tạo được cửa sổ cắt hợp lệ, báo giá trị ngoài biên hoặc dừng khi cấp vải dù giác mẫu nằm trong bàn.',
      causes:['Khoảng cấp vải trái / phải (Personalização61/62) lớn quá làm cửa sổ cấp vải tối đa bằng 0 hoặc âm.','Khoảng trái / phải nhỏ hơn bù dụng cụ X nên không có dung sai khi cấp vải.','Vùng làm việc bàn (Personalização335–338) đặt sai so với hành trình thực.','Giác mẫu vượt chiều dài bàn nhưng chưa bật cắt gián đoạn (Personalização50).'],
      checks:['Ghi lại khoảng cấp vải trái / phải, giới hạn bàn và bù dụng cụ X hiện tại.','Tính cửa sổ cấp vải tối đa = (X bàn max − X bàn min) − (khoảng trái + khoảng phải) − bù dụng cụ X.','Kiểm tra khoảng trái / phải có lớn hơn bù dụng cụ X không.','Với giác mẫu dài hơn bàn, kiểm tra tham số Có cắt gián đoạn (Personalização50) và thử lại sau khi ghi lại giá trị gốc.'],
      safe:'Chỉ chỉnh tham số vùng làm việc / cấp vải bởi người có thẩm quyền; sai số có thể làm cầu cắt chạy quá bàn.',
      source:'Căn cứ trực tiếp: Manual Chapter VI, mục 3.1 – Tham số cấp vải (Personalização61/62, bù dụng cụ X); Chapter VI, mục 5 – Vùng làm việc (Personalização335–338); Chapter V, mục 7 (Personalização50 – cắt gián đoạn).'
    },{
      id:'clamp-bar-feed-offset',code:'CLAMP-BAR-FEED-OFFSET',state:'hypothesis',
      title:'Vải cấp thiếu hoặc thừa khi cấp bằng thanh kẹp',
      summary:'Máy lớp đơn cấp vải bằng thanh kẹp: sau mỗi lần cấp, vải bị thiếu hoặc thừa một đoạn đều đặn, làm đường cắt lệch giữa các cửa sổ.',
      causes:['Chưa nhập hoặc nhập sai bù lỗi thanh kẹp (Personalização68) – sai số do đai đàn hồi.','Trục cấp vải chưa đặt sang chế độ thanh kẹp (Ax4ACtrl = 1).','Dây đai thanh kẹp trùng, trượt hoặc lỏng.','Vật liệu bị kéo lệch khi kẹp / nhả thanh kẹp.'],
      checks:['Xác nhận chế độ cấp vải đang dùng trục cấp vải hay thanh kẹp (Ax4ACtrl).','Đánh dấu mốc trên vải, cấp một lần, đo quãng vải thực tế so với chiều dài đặt.','Lặp lại vài lần để xem sai số có đều không; nếu đều, chỉnh bù lỗi thanh kẹp.','Kiểm tra dây đai, thanh kẹp và lực kẹp; cắt lại QUAD16.ISO để xác nhận.'],
      safe:'Không đưa tay vào thanh kẹp hoặc băng tải khi máy chạy. Cô lập nguồn trước khi kiểm tra dây đai.',
      source:'Căn cứ trực tiếp: Manual Chapter VI, mục 3.1 – Tham số cấp vải: Ax4ACtrl (0 = trục cấp vải, 1 = thanh kẹp) và bù lỗi thanh kẹp (Personalização68).'
    },{
      id:'interpolation-error-sharp-corner',code:'INTERPOLATION-ERROR',state:'hypothesis',
      title:'Máy dừng và báo lỗi nội suy khi cắt góc nhọn hoặc tăng tốc',
      summary:'Khi cắt đường gấp khúc gắt hoặc chạy nhanh, máy dừng và báo lỗi nội suy. Khởi động lại thì chạy tiếp được đến chỗ khác.',
      causes:['Thay đổi hành trình tối đa cho phép mỗi Tic (Personalização290) vượt ngưỡng do tốc độ / góc quá gắt.','Giới hạn góc cắt hoặc bán kính đặt cao so với vật liệu và đường cắt.','Cơ khí trục bị kẹt / nặng làm trục không theo kịp lệnh.','Nhiễu hoặc lỗi truyền tín hiệu điều khiển trục.'],
      checks:['Ghi lại đúng đường cắt / góc xảy ra lỗi và thông báo trên màn hình.','Chạy lại với tốc độ thấp hơn ở đoạn đó để xem lỗi còn không (giảm tốc độ cắt TempoMáxV).','Kiểm tra cơ khí trục X/Y và bộ phận dẫn hướng sau khi cô lập nguồn.','Chỉ chỉnh tham số giới hạn hành trình (Personalização290) hoặc giới hạn góc cắt theo hướng dẫn và sau khi ghi lại giá trị gốc.'],
      safe:'Không vô hiệu hóa giới hạn hành trình để cho máy chạy. Chỉ chỉnh tham số ưu tiên cao bởi người có thẩm quyền.',
      source:'Căn cứ trực tiếp: Manual Chapter VI, mục 4 – Hiệu chỉnh trục và bộ khuếch đại: tham số Thay đổi hành trình tối đa cho phép/Tic (Personalização290) – vượt quá thì máy dừng, báo lỗi nội suy.'
    },{
      id:'axis-following-deviation-error',code:'AXIS-DEVIATION-ERROR',state:'hypothesis',
      title:'Máy dừng báo lỗi lệch vị trí trục',
      summary:'Máy dừng giữa lúc định vị hoặc cắt với thông báo lỗi khoảng / lệch vị trí; khởi động lại thì trục chạy tiếp.',
      causes:['Độ lệch vị trí vượt dung sai cho phép (Tolerância de desvio final hoặc Personalização117 cho trục C).','Trục bị kẹt tải nặng, dây đai / khớp nối lỏng hoặc hướng dẫn khô.','Bộ khuếch đại / bộ lọc trục (Ax1FilterTime, Ax2FilterTime) chưa đúng hoặc lệch nhau.','Encoder / phản hồi vị trí chập chờn.'],
      checks:['Ghi lại trục nào báo lỗi (X, Y hay C) và thời điểm (định vị hay đang cắt).','Kiểm tra cơ khí trục, khớp nối, dây đai và bạc đạn dẫn hướng sau khi cô lập nguồn.','So sánh bộ lọc trục X và Y; manual yêu cầu hai giá trị Ax1FilterTime / Ax2FilterTime phải giống nhau.','Kiểm tra tín hiệu encoder / cáp phản hồi theo tài liệu drive; chỉ chỉnh gain hoặc dung sai bởi người có chuyên môn.'],
      safe:'Cô lập nguồn trước khi kiểm tra cơ khí. Không nới dung sai lệch để bỏ qua cảnh báo máy.',
      source:'Căn cứ trực tiếp: Manual Chapter VI, mục 4 – Hiệu chỉnh trục và bộ khuếch đại: dung sai lệch 0 (Tolerância de desvio final), Personalização117 cho trục C, bộ lọc Ax1FilterTime / Ax2FilterTime.'
    },{
      id:'soft-limit-axis-stop',code:'SOFT-LIMIT-STOP',state:'hypothesis',
      title:'Trục dừng giữa đường cắt hoặc không tới vị trí định vị',
      summary:'Trục X, Y hoặc C dừng đột ngột gần mép bàn, hoặc không nhận lệnh định vị dù tọa độ nằm trong vùng cắt thông thường.',
      causes:['Vùng làm việc bàn (Personalização335–338) hoặc giới hạn C (Ax3MinPos / Ax3MaxPos) đặt hẹp hơn vùng cắt thực tế.','Công tắc giới hạn mềm từng trục (Ax1MinSwLimit…) đặt quá sát vị trí làm việc.','Giác mẫu nạp vào có tọa độ nằm ngoài vùng làm việc đặt trong phần mềm.','Bộ đếm vị trí / tham chiếu trục bị lệch sau va chạm.'],
      checks:['Ghi lại tọa độ màn hình tại vị trí trục dừng và so với vùng làm việc đã đặt.','Kiểm tra vùng làm việc min/max của X, Y, C và giới hạn mềm từng trục trong bộ tham số.','Đối chiếu kích thước bàn thực tế; giới hạn mềm phải đặt hơi ngoài vị trí bàn cho phép và khoảng 5 mm bên trong công tắc giới hạn cứng.','Chạy lại tham chiếu trục rồi thử định vị thủ công (Manual Positioning) trong phạm vi an toàn.'],
      safe:'Không nới giới hạn mềm hoặc công tắc giới hạn cứng để trục chạy xa hơn; có thể làm hỏng máy hoặc gây nguy hiểm.',
      source:'Căn cứ trực tiếp: Manual Chapter VI, mục 5 – Định nghĩa vùng làm việc (Personalização335–338, Ax3MinPos/Ax3MaxPos, công tắc giới hạn mềm Ax1MinSwLimit…).'
    },{
      id:'interval-mode-pause',code:'INTERVAL-MODE-PAUSE',state:'hypothesis',
      title:'Máy dừng sau mỗi cửa sổ cấp vải và chờ bấm F9',
      summary:'Máy cắt xong một cửa sổ rồi dừng chờ, cửa sổ trạng thái hiện MODO DE INTERVALO, dù người vận hành không chủ ý dừng.',
      causes:['Chế độ ngắt quãng (interval mode) đang bật do bấm F9 nhầm.','Người vận hành tưởng máy lỗi và khởi động lại, nhưng chế độ vẫn bật.','Không phải lỗi phần cứng; đây là chức năng chờ giữa các cửa sổ.'],
      checks:['Đọc dòng trạng thái: nếu hiện MODO DE INTERVALO thì máy đang ở chế độ ngắt quãng.','Bấm F9 – Ngắt quãng một lần để về chế độ liên tục và chạy tiếp.','Nếu muốn dừng ở cuối cửa sổ kế tiếp thì bấm F9 bật lại.','Kiểm tra hướng dẫn vận hành để thống nhất ai được bấm F9.'],
      safe:'Trước khi xử lý, bảo đảm không ai đang đứng trong vùng máy. Máy có thể chạy tiếp ngay khi về chế độ liên tục.',
      source:'Căn cứ trực tiếp: Manual Chapter IV, mục 7 – Chế độ ngắt quãng (interval mode): bấm F9 để bật/tắt; cửa sổ trạng thái hiện MODO DE INTERVALO; bấm F9 lần nữa để về chế độ liên tục và chạy tiếp.'
    },{
      id:'fabric-end-split',code:'FABRIC-END-SPLIT',state:'hypothesis',
      title:'Hết vải giữa giác mẫu nhưng máy không tách mảnh còn lại',
      summary:'Cảm biến báo hết vải khi đang cấp vải, nhưng các mảnh không còn chỗ vẫn bị cắt tiếp hoặc không được tách thành giác mẫu riêng.',
      causes:['Tham số Có phát hiện hết vải (Personalização180) chưa bật.','Đang dùng chế độ tham chiếu khác chế độ đơn hoặc bước.','Cảm biến phát hiện hết vải (barreira de luz) bẩn, lệch hoặc chưa đấu.','Người vận hành không xác nhận điểm hết vải bằng joystick khi máy hỏi.'],
      checks:['Kiểm tra tham số Có phát hiện hết vải đang bật (Có) cho máy lớp đơn.','Kiểm tra chế độ tham chiếu đang dùng là đơn hoặc bước.','Làm sạch và kiểm tra cảm biến quang ở thiết bị cấp vải; thử che cảm biến khi máy đang cấp vải để xem máy có hỏi không.','Khi máy hỏi, nhập Có và đánh dấu điểm hết vải bằng joystick theo hướng dẫn.'],
      safe:'Không đưa tay vào cảm biến hoặc băng tải khi máy đang chạy; chỉ vệ sinh cảm biến khi máy dừng.',
      source:'Căn cứ trực tiếp: Manual Chapter VI, mục 18.6 – Phát hiện hết vải (Personalização180); Chapter V, mục 12.3; Chapter IV, mục 9 – Tự tách mảnh khi phát hiện hết vải.'
    },{
      id:'correspondence-reject',code:'CORRESPONDENCE-REJECT',state:'hypothesis',
      title:'Khớp hoa văn bị từ chối hoặc mảnh khớp lệch so với hoa văn',
      summary:'Khi khớp lệch (correspondence) bằng đèn chỉ điểm, máy từ chối điểm khớp hoặc mảnh cắt ra lệch so với hoa văn vải.',
      causes:['Tham số Khớp (Correspondência) chưa bật hoặc chọn sai chế độ khớp (đơn / toàn cục / nhóm / lặp).','Bù dải vật liệu X/Y (Personalização262/263) chưa đúng nên điểm khớp bị dịch.','Mảnh sắp cắt chạm mảnh khác nên bị kiểm tra va chạm từ chối.','Xác nhận sai điểm khớp hoặc sai điểm xoay (các điểm khớp sau điểm đầu).'],
      checks:['Kiểm tra giác mẫu có điểm khớp và tham số Khớp đang bật.','Ghi lại chế độ khớp và bù dải vật liệu X/Y hiện tại.','Đưa đèn chỉ điểm đúng điểm khớp trên vải; điểm khớp đầu (màu trắng) dùng để dịch, các điểm khác để xoay.','Nếu máy từ chối, kiểm tra mảnh có chạm mảnh khác không (kiểm tra va chạm tự động) và đổi điểm khớp / chế độ khớp.'],
      safe:'Không tắt kiểm tra va chạm để ép máy nhận khớp. Không đưa tay vào vùng dao khi đèn chỉ điểm đang di chuyển.',
      source:'Căn cứ trực tiếp: Manual Chapter IV, mục 10 – Khớp lệch (correspondence): chế độ khớp 1–4, bù dải vật liệu (Personalização262/263), kiểm tra va chạm tự động và điểm khớp đầu.'
    },{
      id:'zoom-flip-rotate-wrong',code:'ZOOM-FLIP-ROTATE',state:'hypothesis',
      title:'Giác mẫu bị phóng to, lật hoặc xoay sai sau khi nạp',
      summary:'Mảnh cắt ra lớn/nhỏ hơn, bị lật (đối ảnh) hoặc xoay 180° dù file giác mẫu không đổi.',
      causes:['Hệ số zoom tổng / zoom X / zoom Y được đặt trước khi nạp giác mẫu mà không trả về 1.','Bật lật X (Personalização276), lật Y (Personalização277) hoặc xoay 180° (Personalização275) còn sót lại.','Người vận hành đặt tham số sau khi đã nạp giác mẫu nên không có hiệu lực cho giác mẫu hiện tại.'],
      checks:['Trong báo cáo giác mẫu, xem hệ số zoom đã áp (hiện sau kích thước).','Kiểm tra 4 tham số zoom / lật / xoay trước khi nạp lại giác mẫu.','Đặt lại hệ số zoom = 1, tắt lật và xoay nếu không cần, rồi nạp lại giác mẫu.','Cắt thử trên giấy để xác nhận mảnh đúng chiều và đúng kích thước.'],
      safe:'Kiểm tra lại giác mẫu trước khi cắt trên vải thật để tránh cắt hỏng cả lớp vải.',
      source:'Căn cứ trực tiếp: Manual Chapter V, mục 5 – Phóng to / lật / xoay: tham số lấy giá trị tại lúc nạp giác mẫu (Personalização273–277, Fator de contorno).'
"""

MODULES_JS = r"""const MODULES=[
  {name:'Cầu cắt – trục X và Y',role:'Di chuyển đầu cắt trên bàn theo tọa độ; định vị và cắt đường bao. Gồm cơ khí, dẫn hướng, drive và phản hồi vị trí.',faults:['xy-no-move','axis-repeatability','servo-overcurrent','encoder-feedback-intermittent','bearing-guide-friction','gantry-skew-parallelogram','xy-amplifier','xy-scale','cut-path-repeat','interpolation-error-sharp-corner','axis-following-deviation-error','soft-limit-axis-stop'],parts:['linear-bushing','bearing61900']},
  {name:'Đầu cắt – trục C (góc dao)',role:'Xoay dao theo hướng đường cắt; quyết định góc cắt và tâm xoay dao.',faults:['c-axis','c-axis-angle-repeat','knife-size-not-reset','knife-wear-factor-drift','tool-parameter-mismatch','knife-rotation-center','axis-following-deviation-error'],parts:[]},
  {name:'Cụm mài dao (Sharpening)',role:'Đưa đá mài vào mài dao theo chu trình; dùng xy-lanh, cụm van và đá mài.',faults:['sharpen','locked','locked-festo','sharp-motor-no-start','sharp-wheel-uneven','sharp-cylinder-no-return','sharpening-side-position','sharpening-interval-wrong','grinding-belt-counter-not-reset','knife-rotation-center'],parts:['motor','grinding-wheel','cpv','advul','sme8m','grla']},
  {name:'Cụm khí nén (van, xy-lanh)',role:'Cấp khí cho xy-lanh và cơ cấu; van điện từ Y2–Y11 và cảm biến vị trí.',faults:['air','air-cylinder-slow','air-pressure-simultaneous','solenoid-coil-open','do-no-actuation','drill-no-return','sharp-cylinder-no-return','locked-festo'],parts:['cpv','advul','grla','sme8m']},
  {name:'Bàn hút chân không',role:'Giữ vải phẳng trên bàn cắt; điều khiển và chia vùng hút.',faults:['vacuum-no-ready','vacuum-weak','vacuum-zone-leak','vacuum-filter-restriction','vacuum-tolerance-pause','vacuum-zone-width-mismatch','vacuum-calibration-drift','vacuum-open-contour-drop'],parts:[]},
  {name:'Bàn cấp vải – trục Z (băng tải lông)',role:'Đưa vải mới vào bàn cắt sau mỗi cửa sổ cắt; cấp bằng băng tải hoặc thanh kẹp.',faults:['z-brush','z-blocked-vacuum','brush-intermittent','clamp-bar-feed-offset','feed-window-margin','feed-step-length-drift','fabric-end-split'],parts:[]},
  {name:'Đầu khoan M43 và Helpdrill M44',role:'Khoan lỗ và đánh dấu lỗ phụ theo lệnh chương trình.',faults:['drill-m43','helpdrill-m44','drill-no-return','drill-helpdrill-offset'],parts:[]},
  {name:'Tủ điện – nguồn, I/O và điều khiển',role:'Cấp điện cho máy và NextGen; xử lý ngõ vào/ra số, relay, cầu chì và bộ điều khiển nhiệt độ Omron E5CN (nếu có).',faults:['mains','24v-drop','controller-supply-drop','phase-imbalance','loose-electrical-terminal','control-fuse-open','di-wiring-open','di-static','di-noise-chatter','do-no-actuation','do-load-short','relay-contact-burn','e-stop-not-reset','protective-earth-continuity','cabinet-overheat-electrical','auto-not-start','sensor-flicker'],parts:['e5cn']},
  {name:'Đèn chỉ điểm và bù dụng cụ',role:'Đèn laser chỉ vị trí cắt; bù trừ dao, bút, mũi khoan, dụng cụ khía và các file mẫu kiểm tra.',faults:['tool-offset','xy-scale','xy-amplifier','notch-file','cut-path-repeat','pen-trace-offset','gantry-skew-parallelogram','drill-helpdrill-offset','feed-step-length-drift'],parts:[]},
  {name:'Phần mềm NextGen – tham số, tham chiếu, chế độ',role:'Quản lý giác mẫu, hàng đợi, tham chiếu, cấp vải, khớp hoa văn và các chế độ vận hành.',faults:['reference-pattern-shift','zoom-flip-rotate-wrong','interval-mode-pause','fabric-end-split','correspondence-reject','feed-window-margin','auto-not-start','cut-dimension-axis-vs-material','synthetic-fabric-edge-melt','interpolation-error-sharp-corner','soft-limit-axis-stop'],parts:[]}
];

function renderModules(){
 crumb('<a href="#/">Danh sách máy</a> / <b>Danh sách module</b>');
 let h='<a class="back" href="#/">← Về danh sách máy</a><div class="eyebrow">REPAIR HANDBOOK</div><h1>Danh sách module</h1>'+
  '<p class="lead">Các cụm chức năng của máy theo manual. Bấm vào tên pán bệnh để mở chi tiết; bấm vào linh kiện để xem datasheet.</p>';
 MACHINES.forEach(m=>{
  h+='<h3 style="margin:22px 0 10px">'+esc(m.name)+' <span class="muted" style="font-weight:400;font-size:13px">('+MODULES.length+' module)</span></h3>';
  MODULES.forEach(g=>{
   const fs=(g.faults||[]).map(id=>m.faults.find(f=>f.id===id)).filter(Boolean);
   const pp=(g.parts||[]).filter(id=>m.datasheets.some(d=>d.id===id));
   h+='<div class="panel"><h3>'+esc(g.name)+'</h3><p class="muted" style="margin:0 0 10px;font-size:13.5px">'+esc(g.role)+'</p>'+
    (fs.length?'<div class="chips">'+fs.map(f=>'<a href="#/m/'+m.id+'/f/'+f.id+'">'+esc(f.title)+'</a>').join('')+'</div>':'<p class="muted" style="margin:0;font-size:13px">Chưa có pán bệnh ghi cho cụm này.</p>')+
    (pp.length?'<p class="muted" style="margin:12px 0 6px;font-size:12px">Linh kiện / datasheet liên quan</p><div class="chips">'+pp.map(p=>'<a href="#/m/'+m.id+'/datasheets">'+esc(partName(m,p))+'</a>').join('')+'</div>':'')+
   '</div>';
  });
 });
 app.innerHTML=h;
}

function renderParts(){
 crumb('<a href="#/">Danh sách máy</a> / <b>Danh sách linh kiện</b>');
 const total=MACHINES.reduce((n,m)=>n+m.datasheets.length,0);
 let h='<a class="back" href="#/">← Về danh sách máy</a><div class="eyebrow">REPAIR HANDBOOK</div><h1>Danh sách linh kiện</h1>'+
  '<p class="lead">'+total+' linh kiện đã có trong sổ tay. Mã phụ tùng và tài liệu hãng cần xác minh trên tem máy trước khi đặt hàng hoặc thay thế.</p>';
 MACHINES.forEach(m=>{
  if(!m.datasheets.length)return;
  h+='<h3 style="margin:22px 0 10px">'+esc(m.name)+' <span class="muted" style="font-weight:400;font-size:13px">('+m.datasheets.length+' linh kiện)</span></h3><div class="flist">';
  m.datasheets.forEach(d=>{
   h+='<a class="fcard" href="#/m/'+m.id+'/datasheets"><div><b>'+esc(d.name)+'</b><span class="meta">'+esc(d.maker||'')+(d.pn?' · '+esc(d.pn):'')+'</span><p class="muted" style="margin:6px 0 0;font-size:13px">'+esc(d.use||'')+'</p></div><span class="tag dim">Datasheet</span></a>';
  });
  h+='</div>';
 });
 app.innerHTML=h;
}

"""

def must_replace(src, old, new, label):
    if old not in src:
        raise SystemExit("anchor not found: " + label)
    if src.count(old) != 1:
        raise SystemExit("anchor not unique (%d): %s" % (src.count(old), label))
    return src.replace(old, new)

changed = False

# 1) new faults
fault_anchor = "    }\n  ]\n}];\n"
if "id:'gantry-skew-parallelogram'" not in html:
    html = must_replace(html, fault_anchor, NEW_FAULTS + fault_anchor, "faults-array-end")
    changed = True

# 2) modules + render functions
func_anchor = "function renderSimplePage(title,description,backLabel,backHref){"
if "const MODULES=" not in html:
    html = must_replace(html, func_anchor, MODULES_JS + func_anchor, "renderSimplePage")
    changed = True

# 3) routes
old_routes = ("  if(p[0]==='modules'){renderSimplePage('Danh sách module','Danh mục module của các máy sẽ được tổng hợp tại đây.','Về danh sách máy','#/');return}\n"
              "  if(p[0]==='parts'){renderSimplePage('Danh sách linh kiện','Danh mục linh kiện, mã phụ tùng và tài liệu kỹ thuật sẽ được tổng hợp tại đây.','Về danh sách máy','#/');return}")
new_routes = ("  if(p[0]==='modules'){renderModules();return}\n"
              "  if(p[0]==='parts'){renderParts();return}")
if old_routes in html:
    html = html.replace(old_routes, new_routes)
    changed = True
elif "if(p[0]==='modules'){renderModules();return}" not in html:
    raise SystemExit("route anchor not found")

if changed:
    io.open(PATH, "w", encoding="utf-8").write(html)
    print("patched index.html")
else:
    print("index.html already patched")
