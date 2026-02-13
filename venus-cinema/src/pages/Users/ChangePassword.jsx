import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './ChangePassword.module.scss'; // Dùng SCSS Modules
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { changePassword } from '~/pages/services/api'; // Import API

const ChangePassword = () => {
    // Quản lý state của các input bằng một object
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    // Hàm xử lý chung cho tất cả các input
    const handleChange = (e) => {
        const { id, value } = e.target;
        setPasswords(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        // Validation phía client
        if (passwords.newPassword !== passwords.confirmPassword) {
            setError('Mật khẩu mới và xác nhận mật khẩu không khớp.');
            return;
        }

        setIsLoading(true);
        try {
            const data = await changePassword(passwords);
            setSuccess(data.message);
            // Xóa các trường input sau khi thành công
            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>

            <div className={styles.pageWrapper}> {/* Đổi tên class cho nhất quán */}
                <div className={styles.mainContent}>
                    {/* Phần form (trái) */}
                    <div className={styles.formSection}>
                        <h2>ĐỔI MẬT KHẨU</h2>
                        <form onSubmit={handleSubmit} className={styles.passwordForm}>
                            <div className={styles.formGroup}>
                                <label htmlFor="currentPassword">Mật khẩu hiện tại <span className={styles.required}>*</span></label>
                                <input type="password" id="currentPassword" value={passwords.currentPassword} onChange={handleChange} required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="newPassword">Mật khẩu mới <span className={styles.required}>*</span></label>
                                <input type="password" id="newPassword" value={passwords.newPassword} onChange={handleChange} required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="confirmPassword">Nhập lại mật khẩu mới <span className={styles.required}>*</span></label>
                                <input type="password" id="confirmPassword" value={passwords.confirmPassword} onChange={handleChange} required />
                            </div>
                            
                            {/* Hiển thị thông báo */}
                            {error && <p className={styles.errorMessage}>{error}</p>}
                            {success && <p className={styles.successMessage}>{success}</p>}

                            <button type="submit" className={styles.saveButton} disabled={isLoading}>
                                {isLoading ? 'Đang lưu...' : 'LƯU THAY ĐỔI'}
                            </button>
                        </form>
                    </div>

                    {/* Phần menu (phải) */}
                    <div className={styles.sidebar}>
                        <h2>THÀNH VIÊN</h2>
                        <ul className={styles.memberMenu}>
                            <li><Link to="/userprofile">Hồ sơ cá nhân</Link></li>
                            <li><Link to="/changepassword" className={styles.active}>Đổi mật khẩu</Link></li>
                            <li><Link to="/updateprofile">Cập nhật hồ sơ</Link></li>
                            <li><a href="/login" onClick={() => localStorage.removeItem('token')}>Đăng xuất</a></li>
                        </ul>
                    </div>
                </div>
            </div>

        </>
    );
};

export default ChangePassword;