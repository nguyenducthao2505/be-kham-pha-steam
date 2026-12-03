# Bé Khám Phá STEAM

Ứng dụng Android cho bé 5–6 tuổi: 43 trò chơi theo 5 lĩnh vực STEAM (Khoa học, Công nghệ, Kỹ thuật, Nghệ thuật, Toán) và khu Trí não, chia nhóm 🧩 não trái (logic, số, chữ, trình tự) và 🌈 não phải (hình ảnh, sáng tạo, âm nhạc, không gian).

- **Không dùng giọng nói.** Cách chơi được chỉ bằng hình: bàn tay 👆 tự làm mẫu ở lần chơi đầu, nút 💡 cho xem gợi ý bất cứ lúc nào, chọn sai 2 lần thì bàn tay chỉ đáp án.
- **Hình ảnh Việt Nam:** chú Nghé Tò Mò quàng khăn đỏ, nón lá, áo dài, bánh chưng, đèn ông sao, trống đồng, hoa sen, chùa Một Cột, xe máy, nước mắm, cánh đồng lúa, phố đèn lồng, Trung thu.
- **Chạy offline**, không quảng cáo, không cần mạng.

## Tải APK

Bản mới nhất (đường dẫn không đổi): `https://github.com/<tài-khoản>/be-kham-pha-steam/releases/latest/download/BeKhamPhaSTEAM.apk`

Mỗi lần đẩy thay đổi lên nhánh `main`, GitHub Actions tự dựng APK và tạo bản phát hành mới `v1.N`. Khoá ký được tạo ở lần dựng đầu và lưu vào repository, nên các bản sau cài đè lên bản cũ mà không mất tiến trình của bé.

## Các khu và trò chơi

| Khu | Trò chơi |
|---|---|
| 🔬 Khoa học | Nhà của con vật, Lớn lên thế nào?, Chìm hay nổi?, Nam châm hút gì?, Năm giác quan, Thời tiết hôm nay, Từ đâu mà có?, Ngày và đêm, Ăn gì cho khỏe? |
| 🤖 Công nghệ | Xe chạy ở đâu?, An toàn giao thông, Nghề và dụng cụ, Máy móc trong nhà, Lập trình cho Nghé (12 màn), Thắp sáng bóng đèn |
| 🏗️ Kỹ thuật | Xếp gạch theo mẫu, Ghép tranh quê hương, Bên nào nặng hơn?, Xây tháp cao, Tìm cái bóng, Ghép hình khối |
| 🎨 Nghệ thuật | Bé vẽ tranh (cọ cầu vồng, đóng dấu hình Việt, lưu Phòng tranh), Tô màu tranh Việt (6 tranh), Đàn vui (chơi tự do, 3 bài theo hướng dẫn, trò nhớ giai điệu), Pha màu kỳ diệu, Hình đối xứng |
| 🔢 Toán học | Đếm ở chợ quê, Cho Nghé ăn cỏ, Bên nào nhiều hơn?, Tiếp theo là gì?, Hình gì đây?, Từ nhỏ đến to, Thêm và bớt, Sắp xếp hình (sudoku 4×4) |
| 🧠 Trí não | Lật thẻ trí nhớ, Cái nào khác loại?, Trái hay phải?, Chữ cái đầu tiên, Tìm điểm khác nhau, Bắt đom đóm, Mê cung, Cái gì biến mất?, Thở cùng Nghé |

Thưởng: mỗi câu đúng ngay lần đầu được ⭐; cứ 10 ⭐ mở một hình dán (20 hình dán). Thanh 🧠 ở trang chủ cho thấy bé đã chơi bên nào nhiều hơn.

## Góc bố mẹ

Vào bằng nút 👨‍👩‍👧 (phải giải một phép cộng để bé không tự vào): đặt tên bé, bật/tắt nhạc nền và hiệu ứng, giới hạn thời gian chơi mỗi lượt (hết giờ app hiện màn hình "Nghé đi ngủ"), xem số lượt và tỉ lệ đúng từng trò.

## Cấu trúc mã

| Tệp | Nội dung |
|---|---|
| `index.html`, `style.css` | Khung trang, toàn bộ giao diện và chuyển động |
| `core.js` | Lưu trữ, âm thanh WebAudio, nhạc nền, pháo giấy, linh vật Nghé, bàn tay hướng dẫn, kéo thả |
| `art.js` | Hình vẽ SVG mang nét Việt, danh sách hình dán |
| `engine.js` | Khung trò chơi dùng chung: câu đố chọn hình, kéo thả phân loại, sắp thứ tự |
| `acts-st.js`, `acts-ea.js`, `acts-mb.js` | Các hoạt động S–T, E–A, M–Trí não |
| `app.js` | Trang chủ, danh sách khu, hình dán, phòng tranh, góc bố mẹ, hẹn giờ, điều hướng |
| `android-setup.sh`, `.github/workflows/build-apk.yml` | Dựng APK bằng Capacitor trên GitHub Actions |

Chạy thử trên máy tính: mở `index.html` bằng trình duyệt Chrome.
