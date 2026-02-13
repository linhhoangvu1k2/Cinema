import React from 'react';
import styles from './TicketPrices.module.scss'; // Import SCSS Module
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

const TicketPrices = () => {
   return (
      <>

         <div className={styles['body-fake']}>
            {' '}
            {/* Áp dụng class từ module */}
            <div>
               <h2 className={styles['section-title']}>Bảng giá vé</h2> {/* Áp dụng class từ module */}
            </div>
            <div className={styles['content-khuyenmai']}>
               {' '}
               {/* Áp dụng class từ module */}
               <div>
                  <img
                     src="https://www.venuscinema.vn/temp/-uploaded_bang-gia-ve-rap-phim-venus-cinema-chi-linh-update_cr_320x230.jpg"
                     alt="Bảng giá vé rạp Venus Cinema Chí Linh"
                     className={styles.image} // Áp dụng class từ module
                  />
               </div>
               <div className={styles.noidung}>Bảng giá vé rạp Venus Cinema Chí Linh</div>{' '}
               {/* Áp dụng class từ module */}
            </div>
            <div className={styles['content-khuyenmai']}>
               <div>
                  <img
                     src="https://www.venuscinema.vn/temp/-uploaded_bang%20gia%20ve%20%20venus%20cinema%20ha%20giang-02_cr_320x230.jpg"
                     alt="Bảng giá vé rạp Venus Cinema Hà Giang"
                     className={styles.image}
                  />
               </div>
               <div className={styles.noidung}>Bảng giá vé rạp Venus Cinema Hà Giang</div>
            </div>
            <div className={styles['content-khuyenmai']}>
               <div>
                  <img
                     src="https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_bang%20gia%20ve%20rap%20phim%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg"
                     alt="Bảng Giá Vé Rạp Venus Cinema Hòa Bình"
                     className={styles.image}
                  />
               </div>
               <div className={styles.noidung}>Bảng Giá Vé Rạp Venus Cinema Hòa Bình</div>
            </div>
            <div className={styles['content-khuyenmai']}>
               <div>
                  <img
                     src="https://www.venuscinema.vn/temp/-uploaded-khuyen-mai-uu-dai_bang%20gia%20ve%20rap%20phim%20venus%20cinema%20hoa%20binh-01_cr_320x230.jpg"
                     alt="Bảng Giá Vé Rạp Venus Cinema Hải Dương"
                     className={styles.image}
                  />
               </div>
               <div className={styles.noidung}>Bảng Giá Vé Rạp Venus Cinema Hòa Bình</div>
            </div>
         </div>

      </>
   );
};

export default TicketPrices;
