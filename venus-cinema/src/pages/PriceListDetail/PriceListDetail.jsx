import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styles from './PriceListDetail.module.scss';
import { getPriceListById } from '~/pages/services/api';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

const PriceListDetail = () => {
   const { id } = useParams();
   const [priceList, setPriceList] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   useEffect(() => {
      const fetchPriceList = async () => {
         try {
            setLoading(true);
            const data = await getPriceListById(id);
            setPriceList(data);
         } catch (err) {
            setError('Không thể tải dữ liệu bảng giá.');
            console.error(err);
         } finally {
            setLoading(false);
         }
      };
      fetchPriceList();
   }, [id]);

   if (loading) {
      return <div className={styles.status}>Đang tải...</div>;
   }
   if (error) {
      return <div className={`${styles.status} ${styles.error}`}>{error}</div>;
   }
   if (!priceList) {
      return <div className={styles.status}>Không tìm thấy bảng giá.</div>;
   }

   return (
      <>
         <div className={styles.pageWrapper}>
            <div className={styles.container}>
               <h1>BẢNG GIÁ VÉ RẠP {priceList.location.toUpperCase()}</h1>
               <p className={styles.effectiveDate}>(Áp dụng từ: {priceList.effective_date})</p>

               <div className={styles.regulations}>
                  <p>
                     <strong>Tuân thủ quy định độ tuổi theo từng phim của Cục Điện Ảnh:</strong>
                  </p>
                  <ul>
                     <li>
                        <strong>P:</strong> Phim được phổ biến tới mọi lứa tuổi & theo quy định của rạp
                     </li>
                     <li>
                        <strong>K:</strong> Phim được phổ biến tới mọi lứa tuổi, trẻ em cần người giám hộ đi cùng
                     </li>
                     <li>
                        <strong>T13:</strong> Phim được phổ biến tới khán giả từ đủ 13 tuổi trở lên
                     </li>
                     <li>
                        <strong>T16:</strong> Phim được phổ biến tới khán giả từ đủ 16 tuổi trở lên
                     </li>
                     <li>
                        <strong>T18:</strong> Phim được phổ biến tới khán giả từ đủ 18 tuổi trở lên
                     </li>
                  </ul>
                  <p>
                     Trẻ em thấp hơn 0.7 mét không được vào rạp (với phim mác P, K) nếu người lớn vẫn cam kết rằng "trẻ sẽ không làm ảnh hưởng tới phòng phim", nhân viên Rạp sẽ quyết định cho vào hoặc
                     không, nếu được vào xem và làm ảnh hưởng đến chất lượng suất chiếu (khóc, nói, quấy...), Venus sẽ mời ra ngoài mà không hoàn trả tiền vé.
                  </p>
                  <p>Không áp dụng HSSV cho suất chiếu sớm.</p>
                  <p>HSSV cần xuất trình thẻ HSSV mới được hưởng ưu đãi.</p>
                  <p>Giá vé HSSV, Happy day, thẻ tích điểm không áp dụng cho những ngày lễ, tết. Các suất chiếu sẽ thực hiện khi có tối thiểu 2 khách trở lên.</p>
                  <p>Quy định ngày được coi là ngày lễ: 1/1, 14/2, 8/3, 10/3 ÂL, 30/4, 1/5, 2/9, 20/10, 24/12 và Tết Âm Lịch (BAO GỒM CẢ NGÀY NGHỈ BÙ).</p>
               </div>

               {/* <div className={styles.mainImage}>
                  Ảnh nền rạp chiếu phim, có thể là ảnh tĩnh hoặc lấy từ DB nếu có
                  <img src="https://www.cgv.vn/media/wysiwyg/packages/2021/APRIL_2021/U22_web-1.png" alt="Rạp chiếu phim" />
               </div> */}

               <div className={styles.priceTableImage}>
                  <img src={priceList.image_url} alt={`Bảng giá vé ${priceList.location}`} />
               </div>

               <div className={styles.footerNotes}>
                  <p>VÉ HSSV: Áp dụng cho khách hàng xuất trình thẻ SV-HSSV (giá vé người lớn). Áp dụng cho khách hàng trên 55 tuổi và có CCCD.</p>
                  <p>GIÁ VÉ NGÀY LỄ = GIÁ VÉ CUỐI TUẦN - 5K. (Quy định ngày được coi là ngày lễ: 1/1, 14/2, 8/3, 10/3 ÂL, 30/4, 1/5, 2/9, 20/10, 24/12.</p>
                  <p>Sneak Show (Suất Chiếu Sớm) = Giá vé cuối tuần.</p>
               </div>
            </div>
         </div>
      </>
   );
};

export default PriceListDetail;
