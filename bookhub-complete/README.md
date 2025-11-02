# 📚 BookHub - Nhà sách trực tuyến

Website bán sách trực tuyến được xây dựng với **Vite + React + TailwindCSS**

## 🚀 Cài đặt

```bash
# Clone hoặc giải nén project
cd bookhub-complete

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Mở trình duyệt tại: `http://localhost:5178`

## ✨ Tính năng

### Trang chủ
- Hero section với call-to-action
- Hiển thị sách bán chạy
- Hiển thị sách mới

### Danh sách sách
- **Tất cả sách**: 30 cuốn (6 dòng x 5 sách)
- **Sách mới**: Sách mới phát hành
- **Sách bán chạy**: Top sách bán chạy
- Sắp xếp theo giá, đánh giá
- Tìm kiếm sách

### Danh mục
- Văn học (Tiểu thuyết VN, nước ngoài, truyện ngắn, thơ ca)
- Kinh tế - Kinh doanh (Quản trị, Marketing, Khởi nghiệp)
- Kỹ năng sống
- Sách thiếu nhi
- Sách học ngoại ngữ

### Flash Sale
- Countdown đếm ngược
- Sản phẩm giảm giá mạnh
- Nhãn giảm giá (%) trên mỗi sản phẩm

### Blog
- 3 bài blog về sách
- SEO-friendly
- Hình ảnh minh họa

### Tác giả & Nhà xuất bản
- Danh sách tác giả nổi bật
- Danh sách nhà xuất bản
- Thông tin chi tiết

### Giỏ hàng
- Thêm/xóa sản phẩm
- Cập nhật số lượng
- Tính tổng tiền tự động
- Lưu trữ local storage

### Khác
- Trang giới thiệu
- Trang liên hệ (form)
- Đăng nhập / Đăng ký
- Responsive design

## 🎨 Thiết kế

- **Màu chủ đạo**: #F5A623 (Cam)
- **Màu phụ**: #1C1C1E (Đen nhạt)
- **Font**: Inter, Poppins
- **UI**: Hiện đại, thân thiện, dễ sử dụng

## 📁 Cấu trúc

```
src/
├── components/       # Header, Footer, BookCard, Countdown
├── pages/           # Home, AllBooks, Cart, Blog, etc.
├── data/            # booksData.js
├── context/         # CartContext.jsx
├── App.jsx          # Main app with routing
├── main.jsx         # Entry point
└── index.css        # Tailwind CSS
```

## 🛠️ Công nghệ

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: Context API

## 📦 Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

## 🌟 Features

✅ Responsive design (mobile, tablet, desktop)
✅ Shopping cart với local storage
✅ Tìm kiếm và sắp xếp sách
✅ Flash sale với countdown
✅ Blog SEO-friendly
✅ Form liên hệ
✅ Clean code, dễ mở rộng

## 📝 License

MIT License - Free to use

---

**Developed with ❤️ for book lovers**
