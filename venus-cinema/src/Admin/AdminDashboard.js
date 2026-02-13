import React, { useState } from 'react'; // Import useState để quản lý activeTab
import styles from './AdminDashboard.module.scss';
import MovieManagement from './AdminDashboard/MovieManagement'; // Import MovieManagement component
import ShowtimeManagement from './ShowtimeManagement/ShowtimeManagement';
import PromotionManagement from './PromotionManagement/PromotionManagement';
import UserManagement from './UserManagement/UserManagement';
import ReportAndStatistics from './ReportAndStatistics/ReportAndStatistics';

const AdminDashboard = () => {
   const [activeMenuItem, setActiveMenuItem] = useState('dashboard'); // State để quản lý menu đang active

   return (
      <div className={styles.dashboardWrapper}>
         {/* Admin Header */}
         <header className={styles.adminHeader}>
            <div className={styles.headerLeft}>
               <h1 className={styles.systemTitle}>Venus Cinema Admin</h1>
            </div>
            <div className={styles.headerRight}>
               <span className={styles.adminUser}>Xin chào, Admin!</span>
               <button className={styles.logoutButton}>Đăng xuất</button>
            </div>
         </header>

         {/* Main Content Area */}
         <div className={styles.mainContentArea}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
               <nav className={styles.sidebarNav}>
                  <ul className={styles.navList}>
                     <li className={styles.navItem}>
                        <a href="#dashboard" className={`${styles.navLink} ${activeMenuItem === 'dashboard' ? styles.active : ''}`} onClick={() => setActiveMenuItem('dashboard')}>
                           <i className="fas fa-tachometer-alt"></i> Dashboard
                        </a>
                     </li>
                     <li className={styles.navItem}>
                        <a href="#movies" className={`${styles.navLink} ${activeMenuItem === 'movies' ? styles.active : ''}`} onClick={() => setActiveMenuItem('movies')}>
                           <i className="fas fa-film"></i> Quản lý Phim
                        </a>
                     </li>
                     <li className={styles.navItem}>
                        <a href="#showtimes" className={`${styles.navLink} ${activeMenuItem === 'showtimes' ? styles.active : ''}`} onClick={() => setActiveMenuItem('showtimes')}>
                           <i className="fas fa-calendar-alt"></i> Quản lý Lịch chiếu
                        </a>
                     </li>
                     <li className={styles.navItem}>
                        <a href="#promotions" className={`${styles.navLink} ${activeMenuItem === 'promotions' ? styles.active : ''}`} onClick={() => setActiveMenuItem('promotions')}>
                           <i className="fas fa-tags"></i> Quản lý Khuyến mãi
                        </a>
                     </li>
                     <li className={styles.navItem}>
                        <a href="#users" className={`${styles.navLink} ${activeMenuItem === 'users' ? styles.active : ''}`} onClick={() => setActiveMenuItem('users')}>
                           <i className="fas fa-users"></i> Quản lý Người dùng
                        </a>
                     </li>
                     <li className={styles.navItem}>
                        <a href="#reports" className={`${styles.navLink} ${activeMenuItem === 'reports' ? styles.active : ''}`} onClick={() => setActiveMenuItem('reports')}>
                           <i className="fas fa-chart-bar"></i> Báo cáo & Thống kê
                        </a>
                     </li>
                     <li className={styles.navItem}>
                        <a href="#settings" className={`${styles.navLink} ${activeMenuItem === 'settings' ? styles.active : ''}`} onClick={() => setActiveMenuItem('settings')}>
                           <i className="fas fa-cogs"></i> Cài đặt
                        </a>
                     </li>
                  </ul>
               </nav>
            </aside>

            {/* Content Section (Hiển thị nội dung dựa trên activeMenuItem) */}
            <main className={styles.contentSection}>
               {activeMenuItem === 'dashboard' && (
                  <>
                     <h2 className={styles.contentTitle}>Tổng quan Hệ thống</h2>
                     <div className={styles.dashboardCards}>
                        <div className={styles.card}>
                           <h3>Phim đang chiếu</h3>
                           <p>50</p>
                        </div>
                        <div className={styles.card}>
                           <h3>Vé đã bán hôm nay</h3>
                           <p>1200</p>
                        </div>
                        <div className={styles.card}>
                           <h3>Doanh thu hôm nay</h3>
                           <p>25.000.000 VNĐ</p>
                        </div>
                        <div className={styles.card}>
                           <h3>Người dùng mới</h3>
                           <p>15</p>
                        </div>
                     </div>
                  </>
               )}

               {activeMenuItem === 'movies' && <MovieManagement />}
               {activeMenuItem === 'showtimes' && <ShowtimeManagement />}
               {/* Thêm các component quản lý khác vào đây tương ứng với activeMenuItem */}
               {activeMenuItem === 'promotions' && <PromotionManagement />}
               {activeMenuItem === 'users' && <UserManagement />}
               {activeMenuItem === 'reports' && <ReportAndStatistics />}
               {/* ... */}
            </main>
         </div>
      </div>
   );
};

export default AdminDashboard;
