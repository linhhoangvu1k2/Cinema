import React, { useState, useEffect } from 'react';
import styles from './ReportAndStatistics.module.scss'; // Import SCSS Module

const ReportAndStatistics = () => {
   // Dữ liệu mẫu cho thống kê (trong thực tế sẽ được tính toán từ backend)
   const [stats, setStats] = useState({
      totalMovies: 150,
      activeShowtimesToday: 65,
      ticketsSoldToday: 1850,
      revenueToday: 35000000, // VNĐ
      ticketsSoldThisMonth: 45000,
      revenueThisMonth: 950000000, // VNĐ
      newUsersThisMonth: 120,
      top5MoviesLastMonth: [
         { title: 'Lật Mặt 7: Một Chuyến Phiêu Lưu', revenue: 120000000 },
         { title: 'MAI', revenue: 100000000 },
         { title: 'ĐÀO PHỞ VÀ PIANO', revenue: 85000000 },
         { title: 'Quỷ Cẩu', revenue: 70000000 },
         { title: 'Gặp Lại Chị Bầu', revenue: 60000000 },
      ],
   });

   // Trong ứng dụng thực tế, bạn sẽ fetch dữ liệu này từ API
   useEffect(() => {
      // Ví dụ: fetchData();
      // const fetchData = async () => {
      //   const response = await fetch('/api/reports');
      //   const data = await response.json();
      //   setStats(data);
      // };
   }, []);

   return (
      <div className={styles.reportAndStatistics}>
         <h2 className={styles.managementTitle}>Báo cáo & Thống kê</h2>

         {/* Tổng quan các chỉ số */}
         <div className={styles.statsOverview}>
            <div className={styles.statCard}>
               <i className="fas fa-film"></i>
               <h3>Tổng số Phim</h3>
               <p>{stats.totalMovies}</p>
            </div>
            <div className={styles.statCard}>
               <i className="fas fa-calendar-check"></i>
               <h3>Lịch chiếu hôm nay</h3>
               <p>{stats.activeShowtimesToday}</p>
            </div>
            <div className={styles.statCard}>
               <i className="fas fa-ticket-alt"></i>
               <h3>Vé đã bán hôm nay</h3>
               <p>{stats.ticketsSoldToday.toLocaleString('vi-VN')}</p>
            </div>
            <div className={styles.statCard}>
               <i className="fas fa-dollar-sign"></i>
               <h3>Doanh thu hôm nay</h3>
               <p>{stats.revenueToday.toLocaleString('vi-VN')} VNĐ</p>
            </div>
            <div className={styles.statCard}>
               <i className="fas fa-users"></i>
               <h3>Người dùng mới tháng này</h3>
               <p>{stats.newUsersThisMonth}</p>
            </div>
         </div>

         {/* Biểu đồ và Báo cáo chi tiết hơn */}
         <div className={styles.chartsSection}>
            <div className={styles.chartCard}>
               <h3>Doanh thu theo tháng</h3>
               <div className={styles.chartPlaceholder}>
                  {/* Đây là nơi bạn sẽ nhúng thư viện biểu đồ, ví dụ: Chart.js, Recharts */}
                  Biểu đồ Doanh thu (Placeholder)
               </div>
            </div>
            <div className={styles.chartCard}>
               <h3>Vé bán theo ngày</h3>
               <div className={styles.chartPlaceholder}>
                  {/* Biểu đồ Vé bán (Placeholder) */}
                  Biểu đồ Vé bán (Placeholder)
               </div>
            </div>
         </div>

         {/* Bảng Top Phim Doanh thu */}
         <div className={styles.topMoviesSection}>
            <h3>Top 5 Phim Doanh thu Tháng trước</h3>
            {stats.top5MoviesLastMonth.length === 0 ? (
               <p>Chưa có dữ liệu phim.</p>
            ) : (
               <table className={styles.topMoviesTable}>
                  <thead>
                     <tr>
                        <th>STT</th>
                        <th>Tên phim</th>
                        <th>Doanh thu</th>
                     </tr>
                  </thead>
                  <tbody>
                     {stats.top5MoviesLastMonth.map((movie, index) => (
                        <tr key={index}>
                           <td>{index + 1}</td>
                           <td>{movie.title}</td>
                           <td>{movie.revenue.toLocaleString('vi-VN')} VNĐ</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            )}
         </div>

         {/* Các phần báo cáo khác có thể thêm vào */}
      </div>
   );
};

export default ReportAndStatistics;
