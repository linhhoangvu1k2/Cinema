import React, { useState, useEffect } from 'react';
import styles from './PriceList.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getPriceLists } from '~/pages/services/api'; // Import hàm API
import { Link } from 'react-router-dom';

const PriceList = () => {
   const [priceData, setPriceData] = useState([]);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchPriceLists = async () => {
         try {
            const data = await getPriceLists();
            setPriceData(data);
         } catch (err) {
            setError(err.message);
         } finally {
            setLoading(false);
         }
      };

      fetchPriceLists();
   }, []);

   if (loading) {
      return <div>Đang tải...</div>;
   }

   if (error) {
      return <div>Lỗi: {error}</div>;
   }

   return (
      <>
         <div className={styles.pricePage}>
            <h1 className={styles.pageTitle}>BẢNG GIÁ VÉ</h1>
            <div className={styles.listContainer}>
               {priceData.map((item) => (
                  <div key={item.id} className={styles.priceItem}>
                     <Link to={`/pricelist/${item.id}`}>
                        <div className={styles.imageWrapper}>
                           <img src={item.image_url} alt={`Bảng giá vé ${item.location}`} className={styles.priceImage} />
                        </div>
                     </Link>
                     <div className={styles.priceDetails}>
                        <Link to={`/pricelist/${item.id}`}>
                           <h2 className={styles.locationTitle}>Bảng giá vé rạp {item.location}</h2>
                           <p className={styles.effectiveDate}>(Áp dụng từ {item.effective_date})</p>
                        </Link>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </>
   );
};

export default PriceList;
