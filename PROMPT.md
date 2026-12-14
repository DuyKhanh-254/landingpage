# Nhiệm vụ: Làm landing page ULIS LEGACY ở chất lượng cao nhất

Bạn vừa là giám đốc nghệ thuật vừa là lập trình viên front-end. Hãy làm một landing page một trang, đẹp và mượt đến mức đủ sức dự giải thiết kế web, nhưng sinh viên vẫn tìm được tài liệu trong vài giây.

## 0. Đọc trước khi làm
- `noi-dung.pdf` trong thư mục này là **nguồn nội dung duy nhất**. Đọc cả chữ lẫn hình của 6 trang.
- Giữ nguyên tên các đầu mục. Chữ *in nghiêng* trong PDF phải lên web, chép nguyên văn (chữ trên web không cần in nghiêng). Với mục 3, đưa cả nội dung không in nghiêng dành cho người đọc (lời kêu gọi, danh sách đóng góp, lưu ý, quy trình kiểm duyệt).
- Chữ highlight xanh lá là **ghi chú thiết kế**, làm theo nhưng không hiển thị lên web.
- Ảnh và logo nằm trong `assets/` (đặt tên theo dạng "1. LOGO"). Thiếu ảnh nào thì báo mình, không tự vẽ lại logo.
- **Không bịa** số liệu, review, lời nhận xét, link hay tên người. Chỗ chưa có dữ liệu thì để trạng thái "Sắp cập nhật".

## 1. Skill cần dùng
1. `frontend-design`: chốt hướng thiết kế trước khi code.
2. `ui-ux-pro-max`: chỉ để chọn cặp font và kiểm tra quy tắc UX.
3. `gsap-*`: toàn bộ animation.
4. `web-design-guidelines`, `webapp-testing`, `impeccable` (audit rồi polish): kiểm tra ở cuối.
5. `design-taste-frontend`: chỉ để soát dấu hiệu "web do AI làm".

Nếu các skill mâu thuẫn nhau, **prompt này được ưu tiên**, sau đó đến `frontend-design`.

## 2. Nhận diện
- Navy chủ đạo `#052C6C`, xanh sáng `#0C65CA` (lấy từ logo), trắng, và một nền xanh rất nhạt như `#F3F7FD`.
- Tông xanh trắng. Không thêm màu nhấn lạ, không gradient tím.
- Font phải hiển thị tốt tiếng Việt, ví dụ tiêu đề Playfair Display hoặc Lora, nội dung Be Vietnam Pro. Kiểm tra dấu không bị cắt khi tách chữ để animate.
- **Ý tưởng xuyên suốt:** logo là quyển sách mở và cánh chim. Kể câu chuyện "tri thức được truyền từ khóa trước sang khóa sau": trang sách lật, chim cất cánh, một đường bay nét mảnh nối các mục khi cuộn trang.

## 3. Cấu trúc và hiệu ứng từng mục
Thanh điều hướng dính trên cùng: trong suốt ở đầu trang, chuyển nền mờ khi cuộn, tự đánh dấu mục đang xem, có thanh tiến trình. Trên mobile là menu toàn màn hình.

**1. Home**
- Nền navy, logo đặt trên mảng sáng để đủ tương phản, slogan "Your experience, their head start." cỡ rất lớn, hiện từng từ.
- Các trang giấy bay nhẹ bằng canvas, phản ứng theo con trỏ. Màn mở đầu dưới 1,5 giây.
- Nút "Khám phá kho tài liệu" và "Đóng góp ngay" có hiệu ứng hút theo chuột.

**2. About Us**
- Chữ sáng dần theo cuộn.
- Số liệu khảo sát: **82%** khó khăn khi tìm tài liệu, **91%** mong muốn kho tài liệu tập trung, **88%** quan tâm kinh nghiệm học tập. Số đếm tăng dần, biểu đồ tự vẽ (dựng bằng SVG, không chèn ảnh chụp biểu đồ).
- Mục "Lí do ULIS LEGACY ra đời?".

**Video quảng bá và Lợi ích**
- Desktop: video một bên, ba lợi ích một bên, lần lượt nổi lên khi cuộn. Mobile: xếp dọc.
- Video chưa có: làm khung giữ chỗ 16:9. Đặt đường dẫn video trong một file cấu hình để thay sau.

**3. Đóng góp - Chia sẻ từ ULISERS**
- Bố cục tham khảo hình mockup ở trang 3: nền navy, lời kêu gọi bên trái, thẻ ba nút bên phải.
- Ba nút: "⭐ Viết review học phần", "📄 Gửi tài liệu học tập", "💡 Chia sẻ từ sinh viên khóa trước", mỗi nút mở một Google Form.
- Link form chưa có: để trong file cấu hình, bấm vào thì hiện "Biểu mẫu sắp mở".
- "Bạn có thể đóng góp những gì?" là 4 thẻ nghiêng 3D khi rê chuột. Quy trình kiểm duyệt (2-3 ngày làm việc) là timeline tự vẽ.

**Tab nhỏ: Kho tài liệu học tập**
- Lưới thẻ theo khoa như ảnh ở trang 4: Học phần chung và các ngành Ngôn ngữ và văn hoá. Vài tên bị cắt trong ảnh, hỏi mình tên đầy đủ, đừng đoán.
- Có ô tìm kiếm và lọc, chuyển cảnh bằng GSAP Flip.
- Bấm vào khoa thì mở bảng gồm hai tab cạnh nhau: **Tài liệu** (link Drive) và **Review học phần**.
- Link kho: https://drive.google.com/drive/folders/1ph9OYH1RlrbttNdUjLYpH5EeCxFTJxhA
- Dữ liệu khoa, môn, link, review nằm trong một file JSON dễ sửa.

**4. FAQ - Câu hỏi thường gặp**
- 7 câu, mở và thu gọn mượt, dùng được bằng bàn phím.

**5. Liên hệ (Contact)**
- Đơn vị thực hiện, lời cảm ơn, biểu tượng Facebook và Threads (link để trong cấu hình).
- Kết trang: cánh chim bay khỏi quyển sách.

**6. Ý kiến trải nghiệm sử dụng ULIS LEGACY**
- Nhúng đúng đoạn này, giữ nguyên các thuộc tính, chỉ tải khi cuộn gần tới:

```html
<div style='position: relative; padding-bottom: 56.25%; padding-top: 35px; height: 0; overflow: hidden;'><iframe sandbox='allow-popups allow-scripts allow-same-origin allow-presentation' allow='autoplay; fullscreen; encrypted-media; picture-in-picture' allowfullscreen='true' allowtransparency='true' frameborder='0' height='315' src='https://www.mentimeter.com/app/presentation/alao3thtjx4v2k3mv26wecuecfzsv6a7/embed' style='position: absolute; top: 0; left: 0; width: 100%; height: 100%;' width='420'></iframe></div>
```

## 4. Kỹ thuật và tiêu chuẩn
- Vite, HTML, CSS, JavaScript thuần, GSAP (ScrollTrigger, SplitText, Flip). Build ra web tĩnh.
- Hiệu ứng phong phú nhưng có nhịp: mỗi màn hình một điểm nhấn chính. Không chiếm quyền cuộn làm người dùng bị kẹt.
- Con trỏ tùy biến và hiệu ứng theo chuột chỉ bật trên desktop.
- Tôn trọng `prefers-reduced-motion`: tắt chuyển động, giữ đủ nội dung.
- Mượt 60fps, dùng `transform` và `opacity`. Lighthouse mobile từ 90 cho Performance và Accessibility.
- Chạy tốt ở 360px, 768px, 1440px.

## 5. Cách làm việc
1. Đọc PDF và `assets/`, gửi mình kế hoạch ngắn: màu, font, bố cục, và danh sách thứ còn thiếu.
2. Làm xong Home và thanh điều hướng, chụp màn hình desktop và mobile, **dừng lại chờ mình duyệt**.
3. Làm các mục còn lại.
4. Tự chơi thử toàn trang, chụp màn hình, sửa lỗi ít nhất 2 vòng, rồi chạy `impeccable` audit.
5. Báo cáo: đã làm gì, còn thiếu gì, cách chạy và cách đưa lên mạng.
