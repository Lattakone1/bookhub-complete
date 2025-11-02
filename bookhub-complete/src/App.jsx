import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Heart, Menu, X, Phone, Mail, Facebook, Instagram, Twitter, Star, ChevronDown, Clock, BookOpen } from 'lucide-react';
import { useCart } from './context/CartContext';
import { booksData, authors, publishers, blogPosts } from './data/booksData';

// ============== COMPONENTS ==============

const Header = () => {
  const { cartCount } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/all-books?search=${searchQuery}`);
    }
  };

  return (
    <>
      <div className="bg-primary text-white py-2 text-sm">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> 1900-xxxx</span>
            <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> support@bookhub.vn</span>
          </div>
          <div className="flex items-center gap-3">
            <Facebook className="w-4 h-4 cursor-pointer hover:opacity-80" />
            <Instagram className="w-4 h-4 cursor-pointer hover:opacity-80" />
            <Twitter className="w-4 h-4 cursor-pointer hover:opacity-80" />
          </div>
        </div>
      </div>

      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
              <BookOpen className="w-8 h-8" />
              <span>Book<span className="text-dark">Hub</span></span>
            </Link>

            <form onSubmit={handleSearch} className="flex-1 max-w-2xl hidden md:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Tìm kiếm sách, tác giả, nhà xuất bản..."
                  className="w-full px-4 py-2 pr-10 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                  <Search className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </form>

            <div className="flex items-center gap-4">
              <Link to="/login" className="hidden md:flex items-center gap-1 text-gray-700 hover:text-primary">
                <User className="w-5 h-5" />
                <span className="text-sm">Đăng nhập</span>
              </Link>
              <Link to="/cart" className="relative">
                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-primary" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <nav className="bg-gray-50 border-t">
          <div className="container">
            <ul className="hidden md:flex items-center justify-center gap-6 py-3 text-sm font-medium">
              <li><Link to="/" className="hover:text-primary transition-colors">Trang chủ</Link></li>
              <li><Link to="/all-books" className="hover:text-primary transition-colors">Tất cả sách</Link></li>
              <li><Link to="/new-books" className="hover:text-primary transition-colors">Sách mới</Link></li>
              <li><Link to="/bestsellers" className="hover:text-primary transition-colors">Bán chạy</Link></li>
              <li><Link to="/categories" className="hover:text-primary transition-colors">Danh mục</Link></li>
              <li><Link to="/authors" className="hover:text-primary transition-colors">Tác giả</Link></li>
              <li><Link to="/publishers" className="hover:text-primary transition-colors">Nhà xuất bản</Link></li>
              <li><Link to="/promotions" className="hover:text-primary transition-colors">Khuyến mãi</Link></li>
              <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Giới thiệu</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Liên hệ</Link></li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
};

const Footer = () => (
  <footer className="bg-dark text-gray-300 mt-16">
    <div className="container py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            BookHub
          </h3>
          <p className="text-sm mb-4">Nhà sách trực tuyến hàng đầu Việt Nam với hàng ngàn đầu sách chất lượng</p>
          <div className="flex gap-3">
            <Facebook className="w-5 h-5 cursor-pointer hover:text-primary" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-primary" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-primary" />
          </div>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Về BookHub</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">Giới thiệu</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Liên hệ</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog sách</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Danh mục</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/all-books" className="hover:text-primary">Tất cả sách</Link></li>
            <li><Link to="/new-books" className="hover:text-primary">Sách mới</Link></li>
            <li><Link to="/bestsellers" className="hover:text-primary">Bán chạy</Link></li>
            <li><Link to="/promotions" className="hover:text-primary">Khuyến mãi</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Hỗ trợ</h4>
          <ul className="space-y-2 text-sm">
            <li>Hotline: 1900-xxxx</li>
            <li>Email: support@bookhub.vn</li>
            <li>Thứ 2 - CN: 8:00 - 22:00</li>
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-gray-700 py-4">
      <div className="container text-center text-sm">
        <p>© 2025 BookHub. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all group overflow-hidden">
      <div className="relative overflow-hidden cursor-pointer" onClick={() => navigate(`/book/${book.id}`)}>
        {book.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold z-10">
            -{book.discount}%
          </div>
        )}
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-1 line-clamp-2 h-12">{book.title}</h3>
        <p className="text-sm text-gray-500 mb-2">{book.author}</p>
        <div className="flex items-center mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({book.rating})</span>
        </div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-primary">{book.price.toLocaleString()}đ</span>
          {book.originalPrice && (
            <span className="text-sm text-gray-400 line-through">{book.originalPrice.toLocaleString()}đ</span>
          )}
        </div>
        <button
          onClick={() => addToCart(book)}
          className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-orange-500 transition-colors"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
};

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;
      
      if (distance > 0) {
        setTimeLeft({
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex items-center gap-2 text-white">
      <Clock className="w-5 h-5" />
      <div className="flex gap-2">
        <div className="bg-white bg-opacity-20 px-3 py-1 rounded">
          <span className="font-bold text-lg">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-xs block">Giờ</span>
        </div>
        <div className="bg-white bg-opacity-20 px-3 py-1 rounded">
          <span className="font-bold text-lg">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-xs block">Phút</span>
        </div>
        <div className="bg-white bg-opacity-20 px-3 py-1 rounded">
          <span className="font-bold text-lg">{String(timeLeft.seconds).padStart(2, '0')}</span>
          <span className="text-xs block">Giây</span>
        </div>
      </div>
    </div>
  );
};

// ============== PAGES ==============

const Home = () => {
  const newBooks = booksData.filter(book => book.isNew).slice(0, 5);
  const bestSellers = booksData.filter(book => book.isBestSeller).slice(0, 5);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-primary to-orange-400 py-20 text-white">
        <div className="container text-center">
          <h1 className="text-5xl font-bold mb-4">Chào mừng đến với BookHub</h1>
          <p className="text-xl mb-8">Khám phá thế giới tri thức qua hàng ngàn cuốn sách</p>
          <Link to="/all-books" className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 inline-block">
            Khám phá ngay
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Sách Bán Chạy</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {bestSellers.map(book => <BookCard key={book.id} book={book} />)}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Sách Mới</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {newBooks.map(book => <BookCard key={book.id} book={book} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

const AllBooks = () => {
  const [sortBy, setSortBy] = useState('default');
  let displayBooks = [...booksData];

  if (sortBy === 'price-asc') displayBooks.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') displayBooks.sort((a, b) => b.price - a.price);
  if (sortBy === 'rating') displayBooks.sort((a, b) => b.rating - a.rating);

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Tất Cả Sách</h1>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-4 py-2 border rounded-lg"
        >
          <option value="default">Sắp xếp mặc định</option>
          <option value="price-asc">Giá: Thấp đến cao</option>
          <option value="price-desc">Giá: Cao đến thấp</option>
          <option value="rating">Đánh giá cao nhất</option>
        </select>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {displayBooks.map(book => <BookCard key={book.id} book={book} />)}
      </div>
    </div>
  );
};

const NewBooks = () => {
  const newBooks = booksData.filter(book => book.isNew);
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Sách Mới</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {newBooks.map(book => <BookCard key={book.id} book={book} />)}
      </div>
    </div>
  );
};

const BestSellers = () => {
  const bestSellers = booksData.filter(book => book.isBestSeller);
  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Sách Bán Chạy</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {bestSellers.map(book => <BookCard key={book.id} book={book} />)}
      </div>
    </div>
  );
};

const Categories = () => {
  const categories = [
    { name: 'Văn học', count: booksData.filter(b => b.category === 'Văn học').length },
    { name: 'Kinh tế - Kinh doanh', count: booksData.filter(b => b.category === 'Kinh tế - Kinh doanh').length },
    { name: 'Kỹ năng sống', count: booksData.filter(b => b.category === 'Kỹ năng sống').length },
    { name: 'Sách thiếu nhi', count: booksData.filter(b => b.category === 'Sách thiếu nhi').length },
    { name: 'Sách học ngoại ngữ', count: booksData.filter(b => b.category === 'Sách học ngoại ngữ').length }
  ];

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Danh Mục Sách</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map(cat => (
          <div key={cat.name} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center">
            <h3 className="font-bold text-lg mb-2">{cat.name}</h3>
            <p className="text-gray-500">{cat.count} cuốn sách</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Promotions = () => {
  const promotionBooks = booksData.filter(book => book.discount > 0);
  const flashSaleEnd = new Date();
  flashSaleEnd.setHours(flashSaleEnd.getHours() + 5);

  return (
    <div className="container py-8">
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-lg p-6 text-white mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">🔥 Flash Sale</h1>
            <p className="text-lg">Giảm giá sốc - Số lượng có hạn!</p>
          </div>
          <Countdown targetDate={flashSaleEnd.toISOString()} />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {promotionBooks.map(book => <BookCard key={book.id} book={book} />)}
      </div>
    </div>
  );
};

const Blog = () => (
  <div className="container py-8">
    <h1 className="text-3xl font-bold mb-8">Blog Sách</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {blogPosts.map(post => (
        <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
          <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
          <div className="p-6">
            <h2 className="font-bold text-xl mb-2">{post.title}</h2>
            <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{post.author}</span>
              <span>{post.date}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Authors = () => (
  <div className="container py-8">
    <h1 className="text-3xl font-bold mb-8">Tác Giả Nổi Bật</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {authors.map(author => (
        <div key={author.id} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-shadow">
          <img src={author.avatar} alt={author.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
          <h3 className="font-bold text-lg mb-2">{author.name}</h3>
          <p className="text-gray-600 text-sm mb-3">{author.bio}</p>
          <p className="text-primary font-semibold">{author.booksCount} cuốn sách</p>
        </div>
      ))}
    </div>
  </div>
);

const Publishers = () => (
  <div className="container py-8">
    <h1 className="text-3xl font-bold mb-8">Nhà Xuất Bản</h1>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {publishers.map(pub => (
        <div key={pub.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
          <div className="h-20 flex items-center justify-center mb-4">
            <img src={pub.logo} alt={pub.name} className="max-h-full" />
          </div>
          <h3 className="font-bold text-lg mb-2 text-center">{pub.name}</h3>
          <p className="text-gray-600 text-sm text-center mb-3">{pub.description}</p>
          <p className="text-primary font-semibold text-center">{pub.booksCount} đầu sách</p>
        </div>
      ))}
    </div>
  </div>
);

const About = () => (
  <div className="container py-8">
    <h1 className="text-3xl font-bold mb-8">Về BookHub</h1>
    <div className="bg-white rounded-lg shadow-md p-8">
      <h2 className="text-2xl font-bold mb-4">Giới thiệu</h2>
      <p className="text-gray-700 mb-6">
        BookHub là nền tảng mua sắm sách trực tuyến hàng đầu tại Việt Nam, cung cấp hàng ngàn đầu sách chất lượng từ các nhà xuất bản uy tín trong và ngoài nước.
      </p>
      <h2 className="text-2xl font-bold mb-4">Sứ mệnh</h2>
      <p className="text-gray-700 mb-6">
        Chúng tôi cam kết mang đến cho độc giả những trải nghiệm mua sắm tốt nhất với giá cả cạnh tranh, dịch vụ chuyên nghiệp và giao hàng nhanh chóng.
      </p>
      <h2 className="text-2xl font-bold mb-4">Giá trị cốt lõi</h2>
      <ul className="list-disc list-inside text-gray-700 space-y-2">
        <li>Chất lượng sản phẩm đảm bảo</li>
        <li>Giá cả cạnh tranh</li>
        <li>Dịch vụ khách hàng tận tâm</li>
        <li>Giao hàng nhanh chóng</li>
      </ul>
    </div>
  </div>
);

const Contact = () => (
  <div className="container py-8">
    <h1 className="text-3xl font-bold mb-8">Liên Hệ</h1>
    <div className="grid md:grid-cols-2 gap-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-bold mb-4">Gửi tin nhắn</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Họ và tên</label>
            <input type="text" className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input type="email" className="w-full px-4 py-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Nội dung</label>
            <textarea rows={5} className="w-full px-4 py-2 border rounded-lg"></textarea>
          </div>
          <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-orange-500">
            Gửi phản hồi
          </button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-xl font-bold mb-4">Thông tin liên hệ</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-1">Địa chỉ</h3>
            <p className="text-gray-600">123 Đường ABC, Quận 1, TP.HCM</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Điện thoại</h3>
            <p className="text-gray-600">1900-xxxx</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-gray-600">support@bookhub.vn</p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Giờ làm việc</h3>
            <p className="text-gray-600">Thứ 2 - Chủ nhật: 8:00 - 22:00</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container py-16 text-center">
        <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-600 mb-4">Giỏ hàng trống</h2>
        <Link to="/all-books" className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-500 inline-block">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">Giỏ Hàng</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow-md p-6 flex gap-4">
              <img src={item.image} alt={item.title} className="w-24 h-32 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-2">{item.author}</p>
                <p className="text-primary font-bold text-lg mb-3">{item.price.toLocaleString()}đ</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded border flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="w-12 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded border flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-auto text-red-500 hover:text-red-700 text-sm"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h3 className="font-bold text-lg mb-4">Tóm tắt đơn hàng</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span>Tạm tính:</span>
                <span className="font-semibold">{cartTotal.toLocaleString()}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển:</span>
                <span className="font-semibold">Miễn phí</span>
              </div>
              <div className="border-t pt-3 flex justify-between text-lg">
                <span className="font-bold">Tổng cộng:</span>
                <span className="font-bold text-primary">{cartTotal.toLocaleString()}đ</span>
              </div>
            </div>
            <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-orange-500">
              Thanh toán
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Login = () => (
  <div className="container py-16">
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Đăng nhập</h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input type="email" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Mật khẩu</label>
          <input type="password" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-orange-500">
          Đăng nhập
        </button>
      </form>
      <p className="text-center mt-4 text-sm">
        Chưa có tài khoản? <Link to="/register" className="text-primary font-semibold">Đăng ký ngay</Link>
      </p>
    </div>
  </div>
);

const Register = () => (
  <div className="container py-16">
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Đăng ký</h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Họ và tên</label>
          <input type="text" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <input type="email" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Mật khẩu</label>
          <input type="password" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Xác nhận mật khẩu</label>
          <input type="password" className="w-full px-4 py-2 border rounded-lg" />
        </div>
        <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-orange-500">
          Đăng ký
        </button>
      </form>
      <p className="text-center mt-4 text-sm">
        Đã có tài khoản? <Link to="/login" className="text-primary font-semibold">Đăng nhập</Link>
      </p>
    </div>
  </div>
);

// ============== MAIN APP ==============

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/all-books" element={<AllBooks />} />
            <Route path="/new-books" element={<NewBooks />} />
            <Route path="/bestsellers" element={<BestSellers />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/promotions" element={<Promotions />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/authors" element={<Authors />} />
            <Route path="/publishers" element={<Publishers />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
