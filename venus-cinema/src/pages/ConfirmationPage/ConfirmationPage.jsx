// --- KHAI BÁO THƯ VIỆN VÀ STYLES ---
// Import các hook cần thiết từ React và React Router
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// Import file SCSS module để tạo kiểu cho component
import styles from './ConfirmationPage.module.scss';
// Import hàm gọi API đã tạo trong file services
import { createBooking } from '~/pages/services/api';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';

// --- KHAI BÁO COMPONENT ---
const ConfirmationPage = () => {
   // --- KHAI BÁO HOOKS ---
   // useNavigate dùng để điều hướng người dùng sang trang khác (ví dụ: trang chủ, trang thành công)
   const navigate = useNavigate();
   // useLocation dùng để truy cập vào dữ liệu được gửi kèm khi điều hướng
   const location = useLocation();

   // --- QUẢN LÝ STATE ---
   // Lấy object `bookingDetails` được truyền từ trang chọn ghế.
   // `location.state || {}` để tránh lỗi nếu người dùng truy cập trực tiếp vào URL này.
   const { bookingDetails } = location.state || {};

   // State để lưu thông tin người dùng nhập vào form (Họ tên, email, ...)
   const [formData, setFormData] = useState({ name: '', email: '', phone: '', notes: '' });

   // State để quản lý trạng thái của nút "Xác nhận" (true khi đang gửi API)
   const [isSubmitting, setIsSubmitting] = useState(false);

   // State để lưu thông báo lỗi nếu API gọi thất bại
   const [error, setError] = useState(null);

   // State cho bộ đếm ngược thời gian, bắt đầu từ 300 giây (5 phút)
   const [timeLeft, setTimeLeft] = useState(300);

   // --- SIDE EFFECTS (useEffect) ---

   // useEffect này kiểm tra xem có `bookingDetails` không.
   // Nếu không, nghĩa là người dùng tự ý vào trang, sẽ bị điều hướng về trang chủ.
   useEffect(() => {
      if (!bookingDetails) {
         console.log('Không có thông tin đặt vé, điều hướng về trang chủ.');
         navigate('/');
      }
   }, [bookingDetails, navigate]); // Phụ thuộc vào bookingDetails và navigate

   // useEffect này tạo ra bộ đếm ngược thời gian.
   useEffect(() => {
      // Nếu hết giờ, thông báo và chuyển về trang chủ
      if (timeLeft <= 0) {
         alert('Đã hết thời gian giữ ghế. Vui lòng thực hiện lại.');
         navigate('/');
         return;
      }
      // Tạo một interval chạy mỗi 1 giây (1000ms) để giảm timeLeft đi 1
      const timer = setInterval(() => {
         setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);

      // Hàm cleanup: sẽ được gọi khi component bị unmount (rời khỏi trang)
      // để dừng bộ đếm, tránh rò rỉ bộ nhớ.
      return () => clearInterval(timer);
   }, [timeLeft, navigate]); // Phụ thuộc vào timeLeft và navigate

   // --- CÁC HÀM XỬ LÝ ---

   // Hàm định dạng thời gian từ tổng số giây sang chuỗi "phút:giây" (VD: 04:31)
   const formatTime = (seconds) => {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
   };

   // Hàm cập nhật state `formData` mỗi khi người dùng gõ chữ vào các ô input
   const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData((prevData) => ({
         ...prevData,
         [name]: value,
      }));
   };

   // Hàm được gọi khi người dùng nhấn nút "Xác nhận" (submit form)
   const handleSubmit = async (e) => {
      e.preventDefault(); // Ngăn trình duyệt tải lại trang khi submit form

      // Kiểm tra các trường bắt buộc
      if (!formData.name || !formData.email || !formData.phone) {
         alert('Vui lòng điền đầy đủ thông tin bắt buộc.');
         return;
      }

      setIsSubmitting(true); // Bắt đầu quá trình gửi, vô hiệu hóa nút bấm
      setError(null); // Xóa lỗi cũ

      // Gom tất cả dữ liệu cần thiết để gửi lên backend
      const finalBookingData = {
         showtimeId: bookingDetails.showtimeId,
         seatIds: bookingDetails.seatIds,
         totalAmount: bookingDetails.totalAmount,
         userInfo: formData, // Thông tin người dùng từ form
      };

      try {
         // Gọi hàm `createBooking` từ file service
         const result = await createBooking(finalBookingData);
         console.log('Đặt vé thành công:', result);
         // Nếu thành công, điều hướng sang trang báo thành công
         navigate('/booking-success', { state: { bookingId: result.bookingId } });
      } catch (err) {
         // Nếu có lỗi, hiển thị thông báo lỗi
         setError(err.message);
         console.error('Lỗi khi đặt vé:', err);
      } finally {
         // Dù thành công hay thất bại, kết thúc quá trình gửi
         setIsSubmitting(false);
      }
   };

   // --- LOGIC RENDER ---

   // Nếu không có `bookingDetails` (đang trong quá trình chuyển hướng), render một thông báo tạm thời
   if (!bookingDetails) {
      return <div style={{ color: 'white', textAlign: 'center', padding: '50px' }}>Đang tải thông tin đặt vé...</div>;
   }

   // Nếu có dữ liệu, render giao diện đầy đủ
   return (
      <>
         <div className={styles.pageContainer}>
            {/* Thanh tiến trình */}
            <div className={styles.progressBar}>
               <div className={styles.step}>
                  <div className={styles.stepNumber}>1</div>
                  <div className={styles.stepLabel}>Chọn ghế</div>
               </div>
               <div className={`${styles.step} ${styles.active}`}>
                  <div className={styles.stepNumber}>2</div>
                  <div className={styles.stepLabel}>Xác nhận</div>
               </div>
               <div className={styles.step}>
                  <div className={styles.stepNumber}>3</div>
                  <div className={styles.stepLabel}>Thành công</div>
               </div>
            </div>

            {/* Đồng hồ đếm ngược */}
            <div className={styles.timer}>
               Thời gian còn lại: <span>{formatTime(timeLeft)}</span>
            </div>

            {/* Form chính chứa toàn bộ nội dung */}
            <form onSubmit={handleSubmit} className={styles.mainContent}>
               {/* Cột trái: Tóm tắt thông tin vé */}
               <div className={styles.leftColumn}>
                  <div className={styles.bookingSummary}>
                     <p>
                        <strong>Phim / Title:</strong> {bookingDetails.movieTitle}
                     </p>
                     <p>
                        <strong>Rạp / Cinema:</strong> {bookingDetails.cinema}
                     </p>
                     <p>
                        <strong>Ngày / Date:</strong> {bookingDetails.date}
                     </p>
                     <p>
                        <strong>Suất / Session:</strong> {bookingDetails.session}
                     </p>
                     <p>
                        <strong>Ghế / Seat:</strong> {bookingDetails.seats}
                     </p>
                     <p className={styles.totalText}>
                        <strong>Thành tiền / Total:</strong>
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(bookingDetails.totalAmount)}
                     </p>
                  </div>
               </div>

               {/* Cột phải: Chi tiết giá, form thông tin và nút xác nhận */}
               <div className={styles.rightColumn}>
                  {/* Bảng chi tiết giá */}
                  <div className={styles.priceTable}>
                     <div className={styles.tableHeader}>
                        <span>Mục</span>
                        <span>Giá</span>
                        <span>Số lượng</span>
                        <span>Thành tiền</span>
                     </div>
                     {bookingDetails.priceBreakdown.map((item, index) => (
                        <div key={index} className={styles.tableRow}>
                           <span>{item.type}</span>
                           <span>{item.price.toLocaleString('vi-VN')}</span>
                           <span>{item.quantity}</span>
                           <span>{item.subtotal.toLocaleString('vi-VN')}</span>
                        </div>
                     ))}
                     <div className={styles.tableTotal}>
                        <strong>Tổng cộng</strong>
                        <strong>{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(bookingDetails.totalAmount)}</strong>
                     </div>
                  </div>

                  {/* Form nhập thông tin người dùng */}
                  <div className={styles.userInfo}>
                     <h3>Thông tin của bạn</h3>
                     <div className={styles.formGroup}>
                        <label htmlFor="name">Họ tên *</label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                     </div>
                     <div className={styles.formGroup}>
                        <label htmlFor="email">Email nhận mã vé *</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
                     </div>
                     <div className={styles.formGroup}>
                        <label htmlFor="phone">Điện thoại *</label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required />
                     </div>
                     <div className={styles.formGroup}>
                        <label htmlFor="notes">Nhận xét</label>
                        <textarea id="notes" name="notes" value={formData.notes} onChange={handleInputChange}></textarea>
                     </div>
                  </div>

                  {/* Hiển thị lỗi nếu có */}
                  {error && <div className={styles.errorText}>{error}</div>}

                  {/* Nút xác nhận, bị vô hiệu hóa khi đang gửi API */}
                  <button type="submit" className={styles.confirmButton} disabled={isSubmitting}>
                     {isSubmitting ? 'Đang xử lý...' : 'Xác nhận'}
                  </button>
               </div>
            </form>
         </div>
      </>
   );
};

// --- EXPORT COMPONENT ---
export default ConfirmationPage;
