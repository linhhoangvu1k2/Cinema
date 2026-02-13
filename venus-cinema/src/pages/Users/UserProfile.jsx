import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './UserProfile.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getUserProfile } from '~/pages/services/api';

const UserProfile = () => {
   const [user, setUser] = useState(null);
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   const navigate = useNavigate();

   useEffect(() => {
      const fetchUserProfile = async () => {
         try {
            const data = await getUserProfile();
            setUser(data);
         } catch (err) {
            console.error('Lỗi khi lấy thông tin người dùng:', err);
            setError(err.message);
            if (err.message.includes('Chưa đăng nhập') || err.message.includes('Invalid token')) {
               navigate('/login');
            }
         } finally {
            setLoading(false);
         }
      };
      fetchUserProfile();
   }, [navigate]);

   const formatDate = (dateString) => {
      // Luôn kiểm tra giá trị đầu vào
      if (!dateString) return '-';
      return new Date(dateString).toLocaleDateString('vi-VN');
   };

   // --- CÁC BƯỚC KIỂM TRA TRẠNG THÁI ---
   if (loading) {
      return <div className={styles.statusMessage}>Đang tải thông tin...</div>;
   }
   if (error) {
      return <div className={`${styles.statusMessage} ${styles.error}`}>Lỗi: {error}. Vui lòng đăng nhập lại.</div>;
   }
   // Quan trọng: Kiểm tra user một lần cuối trước khi render
   if (!user) {
      return <div className={styles.statusMessage}>Không tìm thấy thông tin người dùng.</div>;
   }

   // --- GIAO DIỆN CHÍNH (ĐÃ AN TOÀN) ---
   return (
      <>
         <div className={styles.userProfileContainer}>
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <div className={styles.mainContent}>
               <h2>THÔNG TIN TRUY CẬP</h2>
               <div className={styles.infoContent}>
                  <div className={styles.leftColumn}>
                     <p className={styles.welcomeMessage}>
                        Xin chào <strong>{user?.full_name || 'thành viên'}</strong>!
                     </p>
                     <div className={styles.infoGrid}>
                        <span>Số điểm tích lũy:</span>
                        <strong>{user?.points || 0}</strong>
                        <span>Quà có thể đổi:</span>
                        <Link to="/rewards" className={styles.redeemLink}>
                           NHẤN VÀO ĐÂY
                        </Link>
                        <span>Ngày hết hạn:</span>
                        <strong>-</strong>
                        <span>Số lần đăng nhập:</span>
                        <strong>{user?.login_count || 1}</strong>
                        <span>Lần cuối đăng nhập:</span>
                        <strong>{user.last_login ? new Date(user.last_login).toLocaleString('vi-VN') : '-'}</strong>
                        <span>Email:</span>
                        <strong>{user?.email || '-'}</strong>
                        <span>Điện thoại:</span>
                        <strong>{user?.phone_number || '-'}</strong>
                        <span>CMT/CCCD:</span>
                        <strong>{user?.national_id || '-'}</strong>
                        <span>Địa chỉ:</span>
                        <strong>{user?.address || '-'}</strong>
                        <span>Ngày sinh:</span>
                        <strong>{formatDate(user?.date_of_birth)}</strong>
                        <span>Giới tính:</span>
                        <strong>{user?.gender === 'Male' ? 'Nam' : user?.gender === 'Female' ? 'Nữ' : 'Khác'}</strong>
                        <span>Tỉnh/Thành phố:</span>
                        <strong>{user?.city || '-'}</strong>
                     </div>
                  </div>
                  <div className={styles.rightColumn}>
                     <div className={styles.avatarPlaceholder}>Ảnh đại diện</div>
                  </div>
               </div>
            </div>

            {/* --- CỘT PHẢI: SIDEBAR MENU --- */}
            <div className={styles.sidebar}>
               <h2>THÀNH VIÊN</h2>
               <ul className={styles.memberMenu}>
                  <li>
                     <Link to="/userprofile" className={styles.active}>
                        Hồ sơ cá nhân
                     </Link>
                  </li>
                  <li>
                     <Link to="/changepassword">Đổi mật khẩu</Link>
                  </li>
                  <li>
                     <Link to="/updateprofile">Cập nhật hồ sơ</Link>
                  </li>
                  <li>
                     <a href="/login" onClick={() => localStorage.removeItem('token')}>
                        Đăng xuất
                     </a>
                  </li>
               </ul>
            </div>
         </div>
      </>
   );
};

export default UserProfile;
