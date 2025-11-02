// Dữ liệu sách mẫu cho BookHub (30 sách để hiển thị 5 dòng x 6 sách)
export const booksData = [
  {
    id: 1, title: "Số Đỏ", author: "Vũ Trọng Phụng", category: "Văn học", subcategory: "Tiểu thuyết Việt Nam",
    price: 85000, originalPrice: null, discount: 0, rating: 4.5, reviews: 120,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    description: "Tác phẩm văn học hiện thực phê phán xuất sắc", publisher: "NXB Văn học",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 2, title: "Nhà Giả Kim", author: "Paulo Coelho", category: "Văn học", subcategory: "Tiểu thuyết nước ngoài",
    price: 95000, originalPrice: 120000, discount: 20, rating: 4.8, reviews: 350,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    description: "Hành trình tìm kiếm ước mơ và ý nghĩa cuộc sống", publisher: "NXB Hội Nhà Văn",
    isNew: false, isBestSeller: true, isFlashSale: true
  },
  {
    id: 3, title: "Đắc Nhân Tâm", author: "Dale Carnegie", category: "Kỹ năng sống", subcategory: "Kỹ năng sống",
    price: 108000, originalPrice: 135000, discount: 20, rating: 4.7, reviews: 580,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    description: "Nghệ thuật giao tiếp và ứng xử trong cuộc sống", publisher: "NXB Tổng hợp TP.HCM",
    isNew: false, isBestSeller: true, isFlashSale: true
  },
  {
    id: 4, title: "Sapiens - Lược Sử Loài Người", author: "Yuval Noah Harari", category: "Kinh tế - Kinh doanh", subcategory: "Quản trị - Lãnh đạo",
    price: 198000, originalPrice: 220000, discount: 10, rating: 4.8, reviews: 420,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
    description: "Khám phá lịch sử loài người từ thời tiền sử", publisher: "NXB Thế Giới",
    isNew: true, isBestSeller: true, isFlashSale: false
  },
  {
    id: 5, title: "Cây Cam Ngọt Của Tôi", author: "José Mauro", category: "Văn học", subcategory: "Tiểu thuyết nước ngoài",
    price: 95000, originalPrice: null, discount: 0, rating: 4.9, reviews: 280,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    description: "Câu chuyện cảm động về tuổi thơ", publisher: "NXB Hội Nhà Văn",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 6, title: "Marketing 4.0", author: "Philip Kotler", category: "Kinh tế - Kinh doanh", subcategory: "Marketing - Bán hàng",
    price: 148000, originalPrice: 165000, discount: 10, rating: 4.5, reviews: 190,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Marketing trong thời đại số", publisher: "NXB Trẻ",
    isNew: true, isBestSeller: false, isFlashSale: true
  },
  {
    id: 7, title: "Doraemon Tập 1", author: "Fujiko F. Fujio", category: "Sách thiếu nhi", subcategory: "Truyện tranh",
    price: 25000, originalPrice: null, discount: 0, rating: 4.9, reviews: 650,
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop",
    description: "Truyện tranh thiếu nhi nổi tiếng", publisher: "NXB Kim Đồng",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 8, title: "Grammar in Use", author: "Raymond Murphy", category: "Sách học ngoại ngữ", subcategory: "Tiếng Anh",
    price: 250000, originalPrice: null, discount: 0, rating: 4.7, reviews: 320,
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop",
    description: "Sách học ngữ pháp tiếng Anh tốt nhất", publisher: "Cambridge",
    isNew: false, isBestSeller: false, isFlashSale: false
  },
  {
    id: 9, title: "Khởi Nghiệp Tinh Gọn", author: "Eric Ries", category: "Kinh tế - Kinh doanh", subcategory: "Khởi nghiệp",
    price: 180000, originalPrice: null, discount: 0, rating: 4.6, reviews: 210,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    description: "Phương pháp khởi nghiệp hiện đại", publisher: "NXB Trẻ",
    isNew: true, isBestSeller: false, isFlashSale: false
  },
  {
    id: 10, title: "Truyện Kiều", author: "Nguyễn Du", category: "Văn học", subcategory: "Thơ ca",
    price: 65000, originalPrice: null, discount: 0, rating: 5.0, reviews: 450,
    image: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=400&h=600&fit=crop",
    description: "Kiệt tác thơ Nôm Việt Nam", publisher: "NXB Văn học",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 11, title: "Vợ Nhặt", author: "Kim Lân", category: "Văn học", subcategory: "Truyện ngắn - Tản văn",
    price: 45000, originalPrice: null, discount: 0, rating: 4.8, reviews: 280,
    image: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&h=600&fit=crop",
    description: "Truyện ngắn kinh điển văn học Việt", publisher: "NXB Văn học",
    isNew: false, isBestSeller: false, isFlashSale: false
  },
  {
    id: 12, title: "Tuổi Trẻ Đáng Giá Bao Nhiêu", author: "Rosie Nguyễn", category: "Kỹ năng sống", subcategory: "Kỹ năng sống",
    price: 98000, originalPrice: null, discount: 0, rating: 4.4, reviews: 520,
    image: "https://images.unsplash.com/photo-1491841573634-28140fc7ced7?w=400&h=600&fit=crop",
    description: "Sách dành cho tuổi trẻ", publisher: "NXB Hội Nhà Văn",
    isNew: true, isBestSeller: true, isFlashSale: false
  },
  {
    id: 13, title: "Chiến Tranh Tiền Tệ", author: "Song Hongbing", category: "Kinh tế - Kinh doanh", subcategory: "Quản trị - Lãnh đạo",
    price: 165000, originalPrice: null, discount: 0, rating: 4.6, reviews: 310,
    image: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400&h=600&fit=crop",
    description: "Lịch sử về chiến tranh tài chính", publisher: "NXB Lao Động",
    isNew: false, isBestSeller: false, isFlashSale: false
  },
  {
    id: 14, title: "Bố Già", author: "Mario Puzo", category: "Văn học", subcategory: "Tiểu thuyết nước ngoài",
    price: 135000, originalPrice: 150000, discount: 10, rating: 4.9, reviews: 380,
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=600&fit=crop",
    description: "Tiểu thuyết kinh điển về mafia", publisher: "NXB Văn học",
    isNew: false, isBestSeller: true, isFlashSale: true
  },
  {
    id: 15, title: "Thép Đã Tôi Thế Đấy", author: "Nikolai Ostrovsky", category: "Văn học", subcategory: "Tiểu thuyết nước ngoài",
    price: 75000, originalPrice: null, discount: 0, rating: 4.7, reviews: 220,
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=600&fit=crop",
    description: "Tác phẩm văn học Xô viết nổi tiếng", publisher: "NXB Văn học",
    isNew: false, isBestSeller: false, isFlashSale: false
  },
  {
    id: 16, title: "Conan Tập 1", author: "Aoyama Gosho", category: "Sách thiếu nhi", subcategory: "Truyện tranh",
    price: 22000, originalPrice: null, discount: 0, rating: 4.9, reviews: 780,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
    description: "Thám tử lừng danh Conan", publisher: "NXB Kim Đồng",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 17, title: "Tôi Là Bêtô", author: "Nguyễn Nhật Ánh", category: "Sách thiếu nhi", subcategory: "Văn học thiếu nhi",
    price: 58000, originalPrice: null, discount: 0, rating: 4.8, reviews: 490,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=600&fit=crop",
    description: "Chuyện kể về tuổi thơ dữ dội", publisher: "NXB Trẻ",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 18, title: "Bí Mật Tư Duy Triệu Phú", author: "T. Harv Eker", category: "Kinh tế - Kinh doanh", subcategory: "Quản trị - Lãnh đạo",
    price: 128000, originalPrice: 160000, discount: 20, rating: 4.6, reviews: 340,
    image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=600&fit=crop",
    description: "Bí quyết làm giàu từ tư duy", publisher: "NXB Tổng hợp TP.HCM",
    isNew: false, isBestSeller: false, isFlashSale: true
  },
  {
    id: 19, title: "Toeic 990", author: "David Cho", category: "Sách học ngoại ngữ", subcategory: "Tiếng Anh",
    price: 215000, originalPrice: null, discount: 0, rating: 4.5, reviews: 280,
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=600&fit=crop",
    description: "Luyện thi TOEIC hiệu quả", publisher: "NXB Tổng hợp TP.HCM",
    isNew: true, isBestSeller: false, isFlashSale: false
  },
  {
    id: 20, title: "7 Thói Quen Hiệu Quả", author: "Stephen Covey", category: "Kỹ năng sống", subcategory: "Kỹ năng sống",
    price: 115000, originalPrice: 145000, discount: 20, rating: 4.8, reviews: 620,
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=600&fit=crop",
    description: "Thay đổi cuộc sống với 7 thói quen", publisher: "NXB Trẻ",
    isNew: false, isBestSeller: true, isFlashSale: true
  },
  {
    id: 21, title: "Dám Nghĩ Lớn", author: "David Schwartz", category: "Kỹ năng sống", subcategory: "Kỹ năng sống",
    price: 89000, originalPrice: null, discount: 0, rating: 4.6, reviews: 410,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop",
    description: "Sức mạnh của tư duy tích cực", publisher: "NXB Tổng hợp TP.HCM",
    isNew: true, isBestSeller: false, isFlashSale: false
  },
  {
    id: 22, title: "Nghệ Thuật Bán Hàng", author: "Brian Tracy", category: "Kinh tế - Kinh doanh", subcategory: "Marketing - Bán hàng",
    price: 156000, originalPrice: null, discount: 0, rating: 4.7, reviews: 250,
    image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400&h=600&fit=crop",
    description: "Kỹ năng bán hàng chuyên nghiệp", publisher: "NXB Lao Động",
    isNew: false, isBestSeller: false, isFlashSale: false
  },
  {
    id: 23, title: "Harry Potter Và Hòn Đá Phù Thủy", author: "J.K. Rowling", category: "Văn học", subcategory: "Tiểu thuyết nước ngoài",
    price: 125000, originalPrice: 150000, discount: 16, rating: 5.0, reviews: 920,
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=600&fit=crop",
    description: "Phần đầu tiên của Harry Potter", publisher: "NXB Trẻ",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 24, title: "Tuổi 20 Đang Độ", author: "Meg Jay", category: "Kỹ năng sống", subcategory: "Kỹ năng sống",
    price: 92000, originalPrice: null, discount: 0, rating: 4.5, reviews: 380,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    description: "Tận hưởng tuổi 20 đúng cách", publisher: "NXB Hội Nhà Văn",
    isNew: true, isBestSeller: false, isFlashSale: false
  },
  {
    id: 25, title: "Từ Điển Oxford", author: "Oxford University", category: "Sách học ngoại ngữ", subcategory: "Từ điển",
    price: 385000, originalPrice: null, discount: 0, rating: 4.9, reviews: 560,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=600&fit=crop",
    description: "Từ điển Anh-Việt uy tín nhất", publisher: "Oxford",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 26, title: "Zero to One", author: "Peter Thiel", category: "Kinh tế - Kinh doanh", subcategory: "Khởi nghiệp",
    price: 178000, originalPrice: 210000, discount: 15, rating: 4.7, reviews: 290,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    description: "Bí quyết khởi nghiệp từ con số 0", publisher: "NXB Trẻ",
    isNew: true, isBestSeller: false, isFlashSale: true
  },
  {
    id: 27, title: "Mắt Biếc", author: "Nguyễn Nhật Ánh", category: "Văn học", subcategory: "Tiểu thuyết Việt Nam",
    price: 68000, originalPrice: null, discount: 0, rating: 4.9, reviews: 840,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    description: "Tác phẩm về tình yêu tuổi học trò", publisher: "NXB Trẻ",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 28, title: "Tư Duy Nhanh Và Chậm", author: "Daniel Kahneman", category: "Kỹ năng sống", subcategory: "Kỹ năng sống",
    price: 168000, originalPrice: 200000, discount: 16, rating: 4.8, reviews: 470,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop",
    description: "Khám phá cách não bộ ra quyết định", publisher: "NXB Thế Giới",
    isNew: false, isBestSeller: false, isFlashSale: true
  },
  {
    id: 29, title: "The Art of War", author: "Sun Tzu", category: "Kinh tế - Kinh doanh", subcategory: "Quản trị - Lãnh đạo",
    price: 98000, originalPrice: null, discount: 0, rating: 4.9, reviews: 680,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
    description: "Binh pháp Tôn Tử áp dụng trong kinh doanh", publisher: "NXB Tổng hợp TP.HCM",
    isNew: false, isBestSeller: true, isFlashSale: false
  },
  {
    id: 30, title: "Nhà Lãnh Đạo Không Chức Danh", author: "Robin Sharma", category: "Kinh tế - Kinh doanh", subcategory: "Quản trị - Lãnh đạo",
    price: 138000, originalPrice: 165000, discount: 16, rating: 4.7, reviews: 390,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    description: "Lãnh đạo từ bên trong", publisher: "NXB Trẻ",
    isNew: true, isBestSeller: false, isFlashSale: false
  }
];

// Danh sách tác giả nổi bật
export const authors = [
  {
    id: 1,
    name: "Nguyễn Nhật Ánh",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    bio: "Nhà văn Việt Nam nổi tiếng với các tác phẩm văn học thiếu nhi",
    booksCount: 25
  },
  {
    id: 2,
    name: "Paulo Coelho",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    bio: "Nhà văn người Brazil, tác giả của Nhà Giả Kim",
    booksCount: 18
  },
  {
    id: 3,
    name: "Dale Carnegie",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    bio: "Tác giả sách kỹ năng sống nổi tiếng thế giới",
    booksCount: 12
  },
  {
    id: 4,
    name: "Yuval Noah Harari",
    avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop",
    bio: "Sử gia và tác giả người Israel, nổi tiếng với Sapiens",
    booksCount: 8
  }
];

// Danh sách nhà xuất bản
export const publishers = [
  {
    id: 1,
    name: "NXB Trẻ",
    logo: "https://via.placeholder.com/150x80?text=NXB+Tre",
    description: "Nhà xuất bản Trẻ - Đơn vị xuất bản hàng đầu Việt Nam",
    booksCount: 150
  },
  {
    id: 2,
    name: "NXB Văn học",
    logo: "https://via.placeholder.com/150x80?text=NXB+Van+Hoc",
    description: "Chuyên xuất bản văn học Việt Nam và thế giới",
    booksCount: 200
  },
  {
    id: 3,
    name: "NXB Kim Đồng",
    logo: "https://via.placeholder.com/150x80?text=Kim+Dong",
    description: "Nhà xuất bản sách thiếu nhi hàng đầu",
    booksCount: 180
  },
  {
    id: 4,
    name: "NXB Tổng hợp TP.HCM",
    logo: "https://via.placeholder.com/150x80?text=NXB+TPHCM",
    description: "Xuất bản đa dạng lĩnh vực",
    booksCount: 220
  }
];

// Blog posts
export const blogPosts = [
  {
    id: 1,
    title: "Top 10 cuốn sách thay đổi cuộc đời bạn",
    excerpt: "Những cuốn sách có sức mạnh thay đổi cách suy nghĩ và hành động của bạn...",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&h=400&fit=crop",
    author: "Admin BookHub",
    date: "2025-01-15",
    content: `
      <h2>1. Đắc Nhân Tâm - Dale Carnegie</h2>
      <p>Cuốn sách về nghệ thuật giao tiếp và ứng xử đã thay đổi cuộc đời hàng triệu người...</p>
      
      <h2>2. Nhà Giả Kim - Paulo Coelho</h2>
      <p>Một hành trình tìm kiếm ước mơ đầy cảm hứng...</p>
      
      <h2>3. Sapiens - Yuval Noah Harari</h2>
      <p>Khám phá lịch sử loài người từ góc nhìn hoàn toàn mới...</p>
    `
  },
  {
    id: 2,
    title: "Những tác phẩm kinh điển nên đọc ít nhất một lần",
    excerpt: "Danh sách những cuốn sách kinh điển của văn học thế giới...",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop",
    author: "Biên tập viên",
    date: "2025-01-10",
    content: `
      <p>Văn học kinh điển không bao giờ lỗi thời. Dưới đây là những tác phẩm bạn nên đọc...</p>
    `
  },
  {
    id: 3,
    title: "Cách đọc sách hiệu quả cho người bận rộn",
    excerpt: "Bí quyết đọc nhiều sách hơn khi bạn có ít thời gian...",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&h=400&fit=crop",
    author: "Chuyên gia đọc sách",
    date: "2025-01-05",
    content: `
      <h2>Lập kế hoạch đọc sách</h2>
      <p>Dành 15-30 phút mỗi ngày để đọc sách...</p>
    `
  }
];
