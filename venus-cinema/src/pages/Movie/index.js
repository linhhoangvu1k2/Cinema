import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Movie.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

// !!! LƯU Ý: Đảm bảo đường dẫn này đúng với cấu trúc dự án của bạn
import { getMovies } from '~/pages/services/api';

const Phim = () => {
   // Đổi tên state để rõ ràng hơn: đây là tất cả phim nhận về từ API
   const [allMovies, setAllMovies] = useState([]);
   const [activeTab, setActiveTab] = useState('now_showing'); // 'now_showing' hoặc 'coming_soon'
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchMoviesData = async () => {
         setLoading(true);
         setError(null);
         try {
            const data = await getMovies();
            setAllMovies(data); // Cập nhật state với dữ liệu từ API
         } catch (err) {
            console.error('Lỗi khi tải dữ liệu phim:', err);
            setError('Không thể tải danh sách phim. Vui lòng thử lại sau.');
         } finally {
            setLoading(false);
         }
      };

      fetchMoviesData();
   }, []); // Mảng rỗng đảm bảo chỉ gọi API một lần

   // --- PHẦN LOGIC ĐÃ SỬA LẠI ---
   const now = new Date();
   const filteredMovies = allMovies.filter((movie) => {
      const releaseDate = new Date(movie.release_date);

      if (activeTab === 'now_showing') {
         // Phim đang chiếu là phim có ngày phát hành <= ngày hiện tại
         return releaseDate <= now;
      }
      if (activeTab === 'coming_soon') {
         // Phim sắp chiếu là phim có ngày phát hành > ngày hiện tại
         return releaseDate > now;
      }
      return false;
   });

   const renderContent = () => {
      if (loading) {
         return <div className={styles['message']}>Đang tải danh sách phim...</div>;
      }
      if (error) {
         return <div className={`${styles['message']} ${styles['error']}`}>{error}</div>;
      }
      if (filteredMovies.length === 0) {
         return <div className={styles['message']}>Chưa có phim nào trong mục này.</div>;
      }
      return (
         <div className={styles['movie-grid']}>
            {filteredMovies.map((movie) => (
               // Sửa lại key và các thuộc tính cho khớp với API mới (id, poster_url)
               <div key={movie.id} className={styles['movie-card']}>
                  <Link to={`/movie/${movie.id}`}>
                     <div className={styles['poster-container']}>
                        <img className={styles.size} src={movie.poster_url} alt={movie.title} />
                     </div>
                     <span className={styles['text-tex']}>{movie.title}</span>
                  </Link>
                  {activeTab === 'now_showing' ? (
                     // Nút "Mua vé" cho phim đang chiếu
                     <Link to={`/movie/${movie.id}`} className={styles.btn}>
                        <i className="fa-solid fa-ticket"></i> Mua vé{' '}
                     </Link>
                  ) : (
                     // Nút "Chi tiết" cho phim sắp chiếu
                     <Link to={`/movie/${movie.id}`} className={styles.btn}>
                        <i className="fa-solid fa-ticket"></i> Chi tiết{' '}
                     </Link>
                  )}
               </div>
            ))}
         </div>
      );
   };
   return (
      <>
         <div className={styles['phim-wrapper']}>
            <div className={styles['movie-page-container']}>
               <div className={styles['tabs-container']}>
                  <button className={`${styles['tab-button']} ${activeTab === 'now_showing' ? styles.active : ''}`} onClick={() => setActiveTab('now_showing')}>
                     PHIM ĐANG CHIẾU
                  </button>
                  <button className={`${styles['tab-button']} ${activeTab === 'coming_soon' ? styles.active : ''}`} onClick={() => setActiveTab('coming_soon')}>
                     PHIM SẮP CHIẾU
                  </button>
               </div>
               {renderContent()}
            </div>
         </div>
      </>
   );
};

export default Phim;
