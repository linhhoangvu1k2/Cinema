import React, { useState, useContext } from 'react'; // MỚI: Thêm useContext
import { Link, useNavigate } from 'react-router-dom'; // MỚI: Thêm useNavigate
import { AuthContext } from '~/pages/context/AuthContext'; // MỚI: Import AuthContext
import styles from './Header.scss';

const AuthSection = () => {
   const { user, logout } = useContext(AuthContext); // Lấy user và hàm logout từ loa
   const navigate = useNavigate();

   const handleLogout = () => {
      logout(); // Gọi hàm logout từ loa
      navigate('/login'); // Chuyển về trang đăng nhập
   };

   // Nếu trong sổ ghi danh có tên (user tồn tại)
   if (user) {
      return (
         <div className="auth ms-3">
            <i className="bi bi-person-circle"></i>
            <span>
               Xin chào, <strong>{user.full_name || user.email}</strong>!
            </span>
            <span style={{ margin: '0 8px' }}>|</span>
            <Link to="/userprofile">Tài khoản</Link>
            <span style={{ margin: '0 8px' }}>|</span>
            <a href="#" onClick={handleLogout} style={{ textDecoration: 'none', color: 'white' }}>
               Đăng xuất
            </a>
         </div>
      );
   }

   // Nếu sổ ghi danh trống
   return (
      <div className="auth ms-3">
         <i className="bi bi-person-circle"></i>
         <span>
            <Link to="/register">Đăng ký</Link> | <Link to="/login">Đăng nhập</Link>
         </span>
      </div>
   );
};

function Header() {
   // State vẫn dùng để quản lý đóng/mở menu
   const [isMenuOpen, setIsMenuOpen] = useState(false);

   // 2. Hàm xử lý khi di chuột vào
   const handleMouseEnter = () => {
      setIsMenuOpen(true);
   };

   // 3. Hàm xử lý khi di chuột ra
   const handleMouseLeave = () => {
      setIsMenuOpen(false);
   };

   // Danh sách các mục trong menu
   const menuItems = [
      { name: 'Trang chủ', path: '/' },
      { name: 'Phim', path: '/movie' },
      { name: 'Lịch Chiếu', path: '/cinemalistpage' },
      { name: 'Bảng Giá Vé', path: '/pricelist' },
      { name: 'Ưu Đãi - Khuyến Mại', path: '/promotions' },
      { name: 'Liên Hệ', path: '/contact' },
      { name: 'Hệ Thống Rạp', path: '/cinemasystem' },
      { name: 'Dành cho nhân viên', path: '/login' },
   ];

   return (
      // Chú ý: Cần có thẻ cha bọc ngoài cùng, ở đây tôi dùng thẻ div gốc của bạn
      <div className="header">
         <div className="tab_1">
            {/* 4. Gắn sự kiện onMouseEnter và onMouseLeave vào container của menu */}
            <div className={styles.menuContainer} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
               {/* Bỏ onClick ở icon */}
               <div className="menuIcon">
                  <img src="https://www.venuscinema.vn/images/menu-ico.png" alt="Menu Icon" />
               </div>
               <div className="list_header">
                  {/* Menu dropdown sẽ hiển thị dựa trên state isMenuOpen */}
                  {isMenuOpen && (
                     <ul className={styles.dropdownMenu}>
                        {menuItems.map((item) => (
                           <li key={item.name} className="list_li_header">
                              <Link to={item.path} className="listt_li_header_2" onClick={() => setIsMenuOpen(false)}>
                                 {item.name}
                              </Link>
                           </li>
                        ))}
                     </ul>
                  )}
               </div>
            </div>

            {/* Buttons: Lịch chiếu & Đặt vé ngay */}
            <div className="f_button">
               <Link to="/cinemalistpage" className="btn btn-green">
                  <i className="bi bi-calendar-event"></i> Lịch chiếu
               </Link>
               <Link to="/movie" className="btn btn-green">
                  <i className="bi bi-ticket-perforated"></i> Đặt vé ngay
               </Link>
            </div>
         </div>

         <div className="tab_2">
            {/* Logo */}
            <div className="logo">
               <Link to="/">
                  <img src="https://www.venuscinema.vn/uploaded/logo/logo.png" alt="Venus Cinema Logo" />
               </Link>
            </div>
         </div>

         {/* Language & Auth */}
         <div className="tab_3">
            <div className="tab3">
               <div className="d-flex flex-column align-items-center">
                  <div className="lang-flags">
                     <img src="https://flagcdn.com/w40/vn.png" alt="VN" />
                     <img src="https://flagcdn.com/w40/gb.png" alt="EN" />
                  </div>
                  {/* <div className="auth ms-3">
                     <i className="bi bi-person-circle"></i>
                     <span>
                        <Link to="/register">Đăng ký</Link> | <Link to="/login">Đăng nhập</Link>
                     </span>
                  </div> */}
                  <AuthSection />
               </div>
            </div>
         </div>
      </div>
   );
}

export default Header;
