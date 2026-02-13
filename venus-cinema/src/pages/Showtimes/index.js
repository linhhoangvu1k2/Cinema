import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Showtimes.module.scss'; // Giả định file SCSS này chứa style cho cả 2 tab
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

// ✅ THÊM: Import cả 2 hàm API
import { getCinemasList, getMovies } from '~/pages/services/api';

// ✅ SỬA: Đổi tên component cho phù hợp
const ShowtimesPage = () => {
   // State chung cho 2 tab
   const [activeView, setActiveView] = useState('cinema'); // 'cinema' (rạp) hoặc 'movie' (phim)

   // State cho tab Rạp
   const [cinemas, setCinemas] = useState([]);
   const [cinemaLoading, setCinemaLoading] = useState(true);
   const [cinemaError, setCinemaError] = useState(null);

   // State cho tab Phim
   const [allMovies, setAllMovies] = useState([]);
   const [movieLoading, setMovieLoading] = useState(true);
   const [movieError, setMovieError] = useState(null);

   useEffect(() => {
      const fetchData = async () => {
         // Đặt lại state loading
         setCinemaLoading(true);
         setMovieLoading(true);

         // Gọi cả 2 API song song để tải dữ liệu cho cả 2 tab
         const [cinemaResult, movieResult] = await Promise.allSettled([getCinemasList(), getMovies()]);

         // --- Xử lý kết quả Rạp ---
         if (cinemaResult.status === 'fulfilled') {
            const data = cinemaResult.value;
            if (Array.isArray(data)) {
               setCinemas(data);
            } else if (data && Array.isArray(data.cinemas)) {
               setCinemas(data.cinemas); // Fallback
            } else {
               setCinemas([]);
            }
            setCinemaError(null);
         } else {
            setCinemaError('Không thể tải danh sách rạp.');
            console.error('Lỗi tải rạp:', cinemaResult.reason);
         }
         setCinemaLoading(false);

         // --- Xử lý kết quả Phim ---
         if (movieResult.status === 'fulfilled') {
            setAllMovies(movieResult.value || []); // Đảm bảo là mảng
            setMovieError(null);
         } else {
            setMovieError('Không thể tải danh sách phim.');
            console.error('Lỗi tải phim:', movieResult.reason);
         }
         setMovieLoading(false);
      };

      fetchData();
   }, []); // Chỉ chạy 1 lần khi component mount

   // --- HÀM RENDER TAB RẠP ---
   // (Đây là code cũ của bạn, chỉ đổi tên hàm)
   const renderCinemaList = () => {
      if (cinemaLoading) {
         return <div className={`${styles.statusMessage} ${styles.loading}`}>Đang tải danh sách rạp...</div>;
      }

      if (cinemaError) {
         return <div className={`${styles.statusMessage} ${styles.error}`}>{cinemaError}</div>;
      }

      if (!cinemas || cinemas.length === 0) {
         return <div className={styles.statusMessage}>Không có rạp nào được tìm thấy.</div>;
      }

      return cinemas.map((cinema, index) => {
         let khoiClass = '';
         if (index === 0) khoiClass = styles['khoi-1'];
         if (index === cinemas.length - 1) khoiClass = styles['khoi-4'];
         const cinemaName = cinema.name || 'Tên Rạp';
         const cinemaId = cinema.id || cinema.cinema_id || index;
         const linkText = cinemaName.replace('Venus Cinema', '').trim();

         return (
            <div key={cinemaId} className={khoiClass}>
               <div className={styles['content-1']}>{cinemaName}</div>
               <div className={styles['content-2']}>
                  <Link to={`/showtimelist/${cinemaId}`}>
                     <i className="fa-solid fa-calendar-days"></i> Xem lịch chiếu {linkText}
                  </Link>
               </div>
            </div>
         );
      });
   };

   // --- HÀM RENDER TAB PHIM ---
   // (Đây là code logic từ component Phim.js lần trước)
   const renderMovieList = () => {
      if (movieLoading) {
         return <div className={`${styles.statusMessage} ${styles.loading}`}>Đang tải danh sách phim...</div>;
      }

      if (movieError) {
         return <div className={`${styles.statusMessage} ${styles.error}`}>{movieError}</div>;
      }

      // Lọc chỉ phim đang chiếu
      const now = new Date();
      const nowShowingMovies = allMovies.filter((movie) => {
         const releaseDate = new Date(movie.release_date);
         return releaseDate <= now;
      });

      if (nowShowingMovies.length === 0) {
         return <div className={styles.statusMessage}>Chưa có phim nào đang chiếu.</div>;
      }

      // ❗️ Giả định file SCSS của bạn đã có các class này
      return (
         <div className={styles['movie-grid']}>
            {nowShowingMovies.map((movie) => (
               <div key={movie.id} className={styles['movie-card']}>
                  <Link to={`/movie/${movie.id}`}>
                     <div className={styles['poster-container']}>
                        <img className={styles.size} src={movie.poster_url} alt={movie.title} />
                     </div>
                     <span className={styles['text-tex']}>{movie.title}</span>
                  </Link>
                  <Link to={`/movie/${movie.id}`} className={styles.btn}>
                     <i className="fa-solid fa-ticket"></i> Mua vé
                  </Link>
               </div>
            ))}
         </div>
      );
   };

   // --- RENDER CHÍNH ---
   return (
      <>
         {/* ✅ THÊM: Khu vực 2 nút tab */}
         {/* ❗️ Giả định file SCSS của bạn đã có các class này */}
         <div className={styles['tabs-container']}>
            <button className={`${styles['tab-button']} ${activeView === 'cinema' ? styles.active : ''}`} onClick={() => setActiveView('cinema')}>
               LỊCH CHIẾU THEO RẠP
            </button>
            <button className={`${styles['tab-button']} ${activeView === 'movie' ? styles.active : ''}`} onClick={() => setActiveView('movie')}>
               LỊCH CHIẾU THEO PHIM
            </button>
         </div>

         {/* ✅ SỬA: Hiển thị nội dung dựa trên activeView */}
         {/* class container-children của bạn sẽ bao bọc nội dung của tab */}
         <div className={styles['container-children']}>{activeView === 'cinema' ? renderCinemaList() : renderMovieList()}</div>
      </>
   );
};

export default ShowtimesPage;
