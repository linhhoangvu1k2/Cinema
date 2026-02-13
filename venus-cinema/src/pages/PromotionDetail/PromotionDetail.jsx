import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styles from './PromotionDetail.module.scss';
import { getPromotionById } from '~/pages/services/api'; // Giả sử file api của bạn ở đây
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

// Component để hiển thị icon lịch
const CalendarIcon = () => (
   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
      <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
   </svg>
);

const PromotionDetail = () => {
   // Lấy ID từ URL, ví dụ: /promotions/1 -> promotionId là '1'
   const { id } = useParams();
   const [promotion, setPromotion] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchPromotion = async () => {
         try {
            setLoading(true);
            const data = await getPromotionById(id);
            setPromotion(data);
         } catch (err) {
            setError('Không thể tải dữ liệu. Vui lòng thử lại.');
            console.error(err);
         } finally {
            setLoading(false);
         }
      };

      fetchPromotion();
   }, [id]); // useEffect sẽ chạy lại nếu promotionId thay đổi

   // Hàm định dạng ngày tháng
   const formatDate = (dateString) => {
      const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
      return new Date(dateString).toLocaleDateString('vi-VN', options);
   };

   if (loading) {
      return <div className={styles.status}>Đang tải...</div>;
   }

   if (error) {
      return <div className={`${styles.status} ${styles.error}`}>{error}</div>;
   }

   if (!promotion) {
      return <div className={styles.status}>Không tìm thấy khuyến mãi.</div>;
   }

   return (
      <>
         <div className={styles.pageWrapper}>
            <div className={styles.promotionContainer}>
               <h1>{promotion.title_item}</h1>
               <div className={styles.date}>
                  <CalendarIcon />
                  <span>{formatDate(promotion.created_at || '2019-07-23')}</span>
               </div>
               <div className={styles.imageWrapper}>
                  <img src={promotion.image_url} alt={promotion.title_item} />
               </div>
               <p className={styles.content}>{promotion.content_item}</p>
            </div>
         </div>
      </>
   );
};

export default PromotionDetail;
