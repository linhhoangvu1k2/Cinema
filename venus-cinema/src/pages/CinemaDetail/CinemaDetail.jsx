import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styles from './CinemaDetail.module.scss';
import { getCinemaSystemById } from '~/pages/services/api';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

const CinemaDetail = () => {
   const { id } = useParams();
   const [cinema, setCinema] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      if (!id) return;

      const fetchCinemaDetail = async () => {
         try {
            setLoading(true);
            const data = await getCinemaSystemById(id);
            setCinema(data);
         } catch (err) {
            setError('Không thể tải dữ liệu.');
            console.error(err);
         } finally {
            setLoading(false);
         }
      };

      fetchCinemaDetail();
   }, [id]);

   // Xử lý nội dung có dấu xuống dòng "\n" từ database
   const renderContent = (content) => {
      if (!content) return null;
      return content.split('\n').map((paragraph, index) => <p key={index}>{paragraph}</p>);
   };

   if (loading) {
      return <div className={styles.status}>Đang tải...</div>;
   }
   if (error) {
      return <div className={`${styles.status} ${styles.error}`}>{error}</div>;
   }
   if (!cinema) {
      return <div className={styles.status}>Không tìm thấy thông tin rạp.</div>;
   }

   return (
      <>
         <div className={styles.pageWrapper}>
            <div className={styles.cinemaContainer}>
               <div className={styles.contentWrapper}>{renderContent(cinema.content_item)}</div>
               <div className={styles.imageWrapper}>
                  <img src={cinema.image_url} alt={cinema.title_item} />
               </div>
            </div>
         </div>

      </>
   );
};

export default CinemaDetail;
