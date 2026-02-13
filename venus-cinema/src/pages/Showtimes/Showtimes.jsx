import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import styles from './Showtimes1.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getShowtimes, getCinemaById } from '~/pages/services/api';

const ShowtimesList = () => {
   const { cinemaId } = useParams();
   const [dates, setDates] = useState([]);
   const [selectedDate, setSelectedDate] = useState('');
   const [showtimes, setShowtimes] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const [cinemaName, setCinemaName] = useState('');

   // Tạo danh sách 7 ngày (từ hôm nay)
   useEffect(() => {
      const today = new Date();
      const nextSevenDays = [];

      for (let i = 0; i < 7; i++) {
         const date = new Date(today);
         date.setDate(today.getDate() + i);
         nextSevenDays.push(date);
      }

      setDates(nextSevenDays);

      // Mặc định chọn ngày hôm nay (định dạng 'YYYY-MM-DD')
      const todayFormatted = today.toISOString().split('T')[0];
      setSelectedDate(todayFormatted);
   }, []);

   // ✅ THÊM: useEffect mới để lấy tên rạp
   useEffect(() => {
      if (!cinemaId) return; // Không làm gì nếu không có ID rạp

      const fetchCinemaName = async () => {
         try {
            // Gọi API mới để lấy chi tiết rạp
            const cinemaData = await getCinemaById(cinemaId); // Giả sử API trả về đối tượng có trường 'name'
            setCinemaName(cinemaData.name);
         } catch (err) {
            console.error('Lỗi tải tên rạp:', err); // Nếu lỗi, tạm thời hiển thị ID
            setCinemaName(`RẠP ID: ${cinemaId}`);
         }
      };

      fetchCinemaName();
   }, [cinemaId]); // Chỉ chạy lại khi cinemaId trên URL thay đổi

   // Gọi API mỗi khi `selectedDate` thay đổi
   useEffect(() => {
      if (!selectedDate || !cinemaId) return;

      const fetchShowtimes = async () => {
         setLoading(true);
         setError(null);

         try {
            const data = await getShowtimes(selectedDate, cinemaId);
            console.log(`🎬 Lịch chiếu rạp ${cinemaId} ngày ${selectedDate}:`, data);

            // Gom nhóm lịch chiếu theo phim
            const groupedByMovie = data.reduce((acc, showtime) => {
               const { movie_id, movie_title, poster_url, classification, duration_minutes, ...rest } = showtime;

               if (!acc[movie_id]) {
                  acc[movie_id] = {
                     id: movie_id,
                     title: movie_title,
                     poster_url,
                     classification,
                     duration_minutes,
                     showtimes: [],
                  };
               }

               acc[movie_id].showtimes.push(rest);
               return acc;
            }, {});

            setShowtimes(Object.values(groupedByMovie));
         } catch (err) {
            console.error(err);
            setError('Không thể tải lịch chiếu. Vui lòng thử lại.');
         } finally {
            setLoading(false);
         }
      };

      fetchShowtimes();
   }, [selectedDate, cinemaId]);

   // Định dạng ngày hiển thị cho người dùng
   const formatDateForDisplay = (dateObj) => {
      const day = dateObj.getDate().toString().padStart(2, '0');
      const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
      const dayOfWeek = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][dateObj.getDay()];

      return { day, month, dayOfWeek };
   };

   return (
      <>
         <div className={styles.showtimesPage}>
            {/* Chọn ngày */}
            <div className={styles.dateSelector}>
               <h2>LỊCH CHIẾU {cinemaName || '...'}</h2>
               <div className={styles.datesContainer}>
                  {dates.map((date) => {
                     const { day, month, dayOfWeek } = formatDateForDisplay(date);
                     const dateString = date.toISOString().split('T')[0];

                     return (
                        <div key={dateString} className={`${styles.dateItem} ${selectedDate === dateString ? styles.active : ''}`} onClick={() => setSelectedDate(dateString)}>
                           <div className={styles.dayOfWeek}>{dayOfWeek}</div>
                           <div className={`${styles.day} ${styles.month}`}>
                              {day}/{month}
                           </div>
                        </div>
                     );
                  })}
               </div>
            </div>

            {/* Danh sách phim */}
            <div className={styles.movieList}>
               {loading ? (
                  <p className={styles.statusMessage}>Đang tải lịch chiếu...</p>
               ) : error ? (
                  <p className={`${styles.statusMessage} ${styles.error}`}>{error}</p>
               ) : showtimes.length > 0 ? (
                  showtimes.map((movie) => (
                     <div key={movie.id} className={styles.movieItem}>
                        <div className={styles.movieInfo}>
                           <div className={styles.details}>
                              <Link to={`/movie/${movie.id}`}>
                                 <img src={movie.poster_url} alt={movie.title} className={styles.poster} />                             {' '}
                              </Link>
                              <h3>{movie.title}</h3>
                           </div>
                        </div>

                        <div className={styles.showtimeSlots}>
                           <div className={styles.slots}>
                              <div className="">
                                 <div className={styles.movieClassfication}>{movie.classification}</div>
                                 <div className={styles.movie_style_time_classfacation}>
                                    <i className="fa-regular fa-clock"></i>
                                    <div className={styles.movie_time}>{movie.duration_minutes}'</div>
                                 </div>
                              </div>
                              {movie.showtimes.map((st, index) => (
                                 <div key={`${st.showtime_id}-${index}`} className={styles.item_slot}>
                                    <Link to={`/showtimes/${st.showtime_id}`} className={styles.slot}>
                                       {new Date(st.start_time).toLocaleTimeString('vi-VN', {
                                          hour: '2-digit',
                                          minute: '2-digit',
                                          hour12: false,
                                          timeZone: 'Asia/Ho_Chi_Minh', // ✅ hiển thị đúng giờ VN
                                       })}
                                    </Link>
                                    <p>2D Phụ đề</p>
                                 </div>
                              ))}
                           </div>
                        </div>
                     </div>
                  ))
               ) : (
                  <p className={styles.statusMessage}>Không có lịch chiếu cho ngày đã chọn.</p>
               )}
            </div>
         </div>
      </>
   );
};

export default ShowtimesList;
