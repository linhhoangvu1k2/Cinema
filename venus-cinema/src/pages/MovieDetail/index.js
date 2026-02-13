import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './MovieDetail.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getMovieById } from '~/pages/services/api';

const MovieDetail = () => {
   const { id } = useParams();
   const [movie, setMovie] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchMovieDetail = async () => {
         if (!id) return;
         setLoading(true);
         setError(null);
         try {
            const movieData = await getMovieById(id);
            setMovie(movieData);
         } catch (err) {
            setError(err.message);
            console.error(err);
         } finally {
            setLoading(false);
         }
      };
      fetchMovieDetail();
   }, [id]);

   const formatDate = (dateString) => {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleDateString('vi-VN'); // Format dd/mm/yyyy
   };

   if (loading) {
      // Bạn có thể tạo một class riêng cho status-message nếu muốn style
      return <div style={{ textAlign: 'center', color: 'white', fontSize: '2rem', paddingTop: '100px' }}>Đang tải thông tin phim...</div>;
   }

   if (error) {
      return <div style={{ textAlign: 'center', color: 'red', fontSize: '2rem', paddingTop: '100px' }}>Lỗi: {error}</div>;
   }

   if (!movie) {
      return <div style={{ textAlign: 'center', color: 'white', fontSize: '2rem', paddingTop: '100px' }}>Không tìm thấy phim.</div>;
   }

   return (
      <>
         <div className={styles['body-detail']}>
            <div>
               <img className={styles['img-detail-movie']} src={movie.poster_url} alt={movie.title} />
            </div>
            <div className={styles['info-container']}>
               {/* Container chính cho phần thông tin bên phải */}
               <div className={styles['info-move-1']}>
                  <h1>{movie.title}</h1>

                  {/* --- PHẦN CĂN CHỈNH THẲNG HÀNG --- */}
                  <div className={styles['info-grid']}>
                     <span>Phân loại :</span>
                     <span className={styles['rating-t18']}>{movie.classification}</span>

                     <span>Đạo diễn :</span>
                     <span>{movie.director}</span>

                     <span>Diễn viên :</span>
                     <span>{movie.cast}</span>

                     <span>Thể loại :</span>
                     <span>{movie.genre}</span>

                     <span>Khởi chiếu:</span>
                     <span>{formatDate(movie.release_date)}</span>

                     <span>Thời lượng:</span>
                     <span>{movie.duration_minutes} phút</span>

                     <span>Ngôn ngữ :</span>
                     <span>{movie.language}</span>
                  </div>

                  {/* Phần mô tả phim */}
                  <p className={styles['movie-description']}>{movie.description}</p>
               </div>

               {/* --- PHẦN THÊM NÚT MUA VÉ --- */}
               <div className={styles['info-move-2']}>
                  <a href={movie.trailer_url} target="_blank" rel="noopener noreferrer">
                     <button className={styles['button-movie-1']}>Xem trailer</button>
                  </a>
                  <Link to={`/cinemalistpage`}>
                     <button className={styles['button-movie-1']}>Xem lịch chiếu</button>
                  </Link>
                  {/* Nút mới được thêm vào */}
                  <Link to={`/cinemalistpage`}>
                     <button className={styles['button-movie-2']}>Mua vé ngay (Chọn rạp, click vào ngày, giờ muốn xem)</button>
                  </Link>
               </div>
            </div>
         </div>
      </>
   );
};

export default MovieDetail;
