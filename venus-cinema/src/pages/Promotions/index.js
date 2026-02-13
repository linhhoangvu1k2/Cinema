import React, { useState, useEffect } from 'react';
import styles from './Promotions.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getPromotions } from '~/pages/services/api'; // Import API
import { Link } from 'react-router-dom';

const Promotions = () => {
   const [promotionData, setPromotionData] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchPromotions = async () => {
         try {
            const data = await getPromotions();
            setPromotionData(data);
         } catch (err) {
            setError(err.message);
         } finally {
            setLoading(false);
         }
      };

      fetchPromotions();
   }, []);

   if (loading) return <div>Đang tải dữ liệu...</div>;
   if (error) return <div>Lỗi: {error}</div>;
   if (!promotionData) return <div>Không có dữ liệu.</div>;

   return (
      <>
         <div className={styles.promoContainer}>
            {/* Phần tiêu đề */}
            <div className={styles.headerSection}>
               <h2 className={styles.sectionTitle}>ƯU ĐÃI-KHUYẾN MÃI</h2>
               <div className={styles.promoNotes}>
                  <p>{promotionData.title_content}</p>
                  <p className={styles.note}>Không áp dụng chồng các khuyến mại</p>
                  <p className={styles.note}>Lưu ý: Suất Chiếu Sớm, Suất Chiếu Đặc Biệt, Sneak Show - không áp dụng các KM, Ưu đãi đi kèm.</p>
               </div>
            </div>

            {/* Danh sách khuyến mãi */}
            <div className={styles.promoList}>
               {promotionData.details.map((promo) => (
                  <div key={promo.id} className={styles.promoItem}>
                     <div className={styles.imageWrapper}>
                        <Link to={`/promotions/${promo.id}`}>
                           <img src={promo.image_url} alt={promo.title_item} className={styles.promoImage} />
                        </Link>
                     </div>
                     <div className={styles.promoContent}>
                        <h3 className={styles.promoTitle}>{promo.title_item}</h3>
                        <p className={styles.promoDescription}>{promo.content_item}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </>
   );
};

export default Promotions;
