# Nhịp sống

Trang web tĩnh (HTML, CSS, JavaScript thuần) để theo dõi giấc ngủ, ăn uống, thực đơn từ nguyên liệu đang có và thu chi hằng tháng. Không cần cài thư viện, không cần bước build.

## Cấu trúc thư mục

```
nhip-song/
├── index.html        Khung trang và các tab
├── css/style.css     Giao diện. Đổi màu, chữ ở các biến :root đầu file
├── js/
│   ├── utils.js      Hàm dùng chung (ngày, tiền, thoát HTML)
│   ├── store.js      Dữ liệu mẫu, đọc và ghi localStorage
│   ├── charts.js     Biểu đồ cột SVG
│   ├── sleep.js      Giấc ngủ và cách tính điểm
│   ├── food.js       Ăn uống và calo
│   ├── menu-data.js  Nguyên liệu và danh sách món (thêm món mới ở đây)
│   ├── menu.js       Gợi ý thực đơn từ nguyên liệu
│   ├── money.js      Thu chi và kế hoạch 50/30/20
│   ├── overview.js   Tab tổng quan
│   ├── events.js     Gửi form, nút bấm
│   └── app.js        Vẽ lại toàn trang, chuyển tab, khởi động
├── favicon.svg
├── vercel.json       Cấu hình Vercel (URL gọn, header bảo mật)
└── package.json
```

Thứ tự nạp file trong `index.html` quan trọng: các file JS dùng chung biến toàn cục nên phải giữ nguyên thứ tự.

## Chạy thử trên máy

```bash
npx serve .
```

Hoặc mở thẳng `index.html` bằng trình duyệt.

## Đưa lên Vercel

### Cách 1: qua GitHub (nên dùng)

1. Tạo repository mới trên GitHub, rồi chạy trong thư mục này:
   ```bash
   git init
   git add .
   git commit -m "Nhịp sống"
   git branch -M main
   git remote add origin https://github.com/<ten-ban>/nhip-song.git
   git push -u origin main
   ```
2. Vào https://vercel.com/new, chọn **Import** repository vừa tạo.
3. Giữ nguyên cấu hình: Framework Preset là **Other**, để trống Build Command và Output Directory.
4. Bấm **Deploy**. Lần sau chỉ cần `git push`, Vercel tự cập nhật.

### Cách 2: dùng Vercel CLI

```bash
npm i -g vercel
vercel          # lần đầu: đăng nhập và trả lời câu hỏi, chọn mặc định
vercel --prod   # đưa bản chính thức lên
```

## Lưu ý về dữ liệu

Dữ liệu bạn nhập được lưu trong trình duyệt (localStorage), riêng cho từng máy và từng trình duyệt. Đổi máy hoặc xóa dữ liệu trình duyệt thì dữ liệu mất, và hai máy không tự đồng bộ. Muốn đồng bộ nhiều thiết bị cần thêm máy chủ và cơ sở dữ liệu (ví dụ Vercel Functions kết hợp một dịch vụ lưu trữ).

Lần mở đầu tiên trang có dữ liệu mẫu. Bấm **Xóa dữ liệu mẫu** ở đầu trang để bắt đầu ghi dữ liệu thật.
