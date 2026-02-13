import React, { useState, useEffect } from 'react';
import styles from './CinemaSystem.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getCinemaSystem } from '~/pages/services/api';
import { Link } from 'react-router-dom'; // ✅ Dùng Link cho điều hướng

const CinemaSystem = () => {
   const [cinemaData, setCinemaData] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   // 🧩 Gọi API khi component mount
   useEffect(() => {
      const fetchCinemaData = async () => {
         try {
            const data = await getCinemaSystem();
            console.log('📦 API data:', data); // ✅ Kiểm tra cấu trúc dữ liệu trả về
            setCinemaData(data);
         } catch (err) {
            setError(err.message);
         } finally {
            setLoading(false);
         }
      };

      fetchCinemaData();
   }, []);

   // ⚙️ Hiển thị trạng thái tải hoặc lỗi
   if (loading) return <div className={styles.status}>Đang tải dữ liệu...</div>;
   if (error) return <div className={styles.status}>Lỗi: {error}</div>;

   return (
      <>
         <div className={styles.container}>
            <h4 className={styles.pageTitle}>HỆ THỐNG RẠP</h4>

            <div className={styles.cinemaList}>
               {cinemaData.map((cinema) => {
                  // ✅ In ra console để xem mỗi phần tử có gì
                  console.log('🎬 cinema:', cinema);

                  return (
                     <div key={cinema.id} className={styles.cinemaItem}>
                        {/* ✅ Dẫn tới trang chi tiết của rạp */}
                        <Link to={`/cinemasystem/${cinema.id}`}>
                           <div className={styles.imageWrapper}>
                              <img src={cinema.image_url} alt={cinema.title_item} className={styles.cinemaImage} />
                           </div>
                        </Link>

                        <div className={styles.cinemaInfo}>
                           <Link to={`/cinemasystem/${cinema.id}`}>
                              <p className={styles.title_content}>{cinema.title_item}</p>
                           </Link>
                           <p>Địa chỉ : {cinema.address ? cinema.address.split(/\.?\s*Venus\s+Cinema/i)[0] : 'Đang cập nhật'}</p>
                           <p>Số điện thoại : {cinema.phone_number || 'Đang cập nhật'}</p>
                        </div>
                     </div>
                  );
               })}
            </div>
         </div>
      </>
   );
};

export default CinemaSystem;
