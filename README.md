# ULIS LEGACY

Landing page một trang cho ULIS LEGACY: kho tài liệu và kinh nghiệm học tập giữa các thế hệ sinh viên ULIS.
Dựng bằng Vite, HTML, CSS, JavaScript thuần và GSAP (ScrollTrigger, SplitText, Flip, DrawSVG). Kết quả build là web tĩnh.

## Chạy trên máy

Cần Node.js 18 trở lên.

```bash
npm install
npm run dev       # xem khi đang sửa, mở http://localhost:5173
npm run build     # build ra thư mục dist/
npm run preview   # xem bản build, mở http://localhost:4173
```

## Sửa nội dung mà không cần đụng vào code

| Muốn đổi | Sửa file |
|---|---|
| Video quảng bá, 3 link Google Form, link Facebook và Threads, link kho Drive | `src/config.js` |
| Danh sách khoa, học phần, link Drive từng khoa, review học phần | `src/data/kho.json` |

- Ô nào để trống thì trang tự hiện "Sắp cập nhật" hoặc "Biểu mẫu sắp mở".
- Video nhận link YouTube, hoặc file `.mp4` đặt trong thư mục `public/` (ghi đường dẫn dạng `/video.mp4`).
- Trong `kho.json`, mỗi học phần có dạng `{ "name": "...", "drive": "https://...", "reviews": [{ "author": "Ẩn danh", "term": "K57", "text": "..." }] }`. Có mẫu ở cuối file.

Sửa xong thì chạy lại `npm run build` rồi đưa thư mục `dist/` lên mạng.

## Đưa lên mạng

Thư mục `dist/` là web tĩnh, đặt được ở bất kỳ dịch vụ nào.

- **Netlify:** kéo thả thư mục `dist/` vào https://app.netlify.com/drop.
- **Vercel hoặc Netlify nối với GitHub:** chọn repo này, lệnh build `npm run build`, thư mục xuất bản `dist`.
- **GitHub Pages:** build xong, đẩy nội dung `dist/` lên nhánh `gh-pages`, rồi bật Pages cho nhánh đó trong Settings. Trang dùng đường dẫn tương đối nên chạy được cả ở dạng `ten.github.io/landingpage/`.

## Kiểm tra

Khi đang chạy `npm run preview`:

```bash
node scripts/qa.mjs        # chụp từng mục ở 1440, 768, 360px, thử tìm kiếm, lọc, bảng khoa, FAQ, nút form
node scripts/a11y.mjs      # chế độ giảm chuyển động và điều hướng bằng bàn phím
```

Ảnh chụp nằm trong `shots/`.

## Cấu trúc

```
index.html                 toàn bộ nội dung trang
src/config.js              link có thể thay sau
src/data/kho.json          dữ liệu kho tài liệu
src/css/                   main.css (nền, nav, hero), sections.css (các mục còn lại)
src/js/                    mỗi file một phần: nav, hero, canvas trang giấy, kho, FAQ, đường bay
public/img/                logo (bản gốc đã cắt sát, và hai lớp sách + chim tách từ chính ảnh logo)
scripts/split-logo.cjs     tách logo thành hai lớp cho cảnh kết trang
```
