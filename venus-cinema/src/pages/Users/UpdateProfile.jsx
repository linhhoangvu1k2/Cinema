import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './UpdateProfile.module.scss';
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { getUserProfile, updateUserProfile } from '~/pages/services/api';

const UpdateProfile = () => {
    const [formData, setFormData] = useState({
        email: '',
        phone_number: '',
        full_name: '',
        address: '',
        date_of_birth: '',
        gender: 'Male', // Giả sử giá trị mặc định
    });
    
    const [loading, setLoading] = useState(true); // Loading cho lần tải dữ liệu đầu tiên
    const [isSaving, setIsSaving] = useState(false); // Loading cho nút "Lưu lại"
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    // useEffect để lấy dữ liệu hiện tại của user khi tải trang
    useEffect(() => {
        const fetchCurrentProfile = async () => {
            try {
                const currentUser = await getUserProfile();
                // Format lại date cho thẻ input type="date" (YYYY-MM-DD)
                const formattedDate = currentUser.date_of_birth 
                    ? new Date(currentUser.date_of_birth).toISOString().split('T')[0] 
                    : '';
                setFormData({ ...currentUser, date_of_birth: formattedDate });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchCurrentProfile();
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);
        setIsSaving(true);

        try {
            const result = await updateUserProfile(formData);
            setSuccess(result.message);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) {
        return <div className={styles.statusMessage}>Đang tải hồ sơ...</div>;
    }

    return (
        <>

            <div className={styles.pageWrapper}>
                <div className={styles.mainContent}>
                    <div className={styles.formSection}>
                        <h2>THÔNG TIN CÁ NHÂN</h2>
                        <form onSubmit={handleSubmit} className={styles.profileForm}>
                            <div className={styles.formGrid}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="email">Email <span className={styles.required}>*</span></label>
                                    <input type="email" id="email" value={formData.email} readOnly />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="phone_number">Điện thoại</label>
                                    <input type="tel" id="phone_number" value={formData.phone_number || ''} onChange={handleChange} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="full_name">Họ và Tên <span className={styles.required}>*</span></label>
                                    <input type="text" id="full_name" value={formData.full_name || ''} onChange={handleChange} required />
                                </div>
                                 <div className={styles.formGroup}>
                                    <label htmlFor="gender">Giới tính</label>
                                    <select id="gender" value={formData.gender || 'Male'} onChange={handleChange}>
                                        <option value="Male">Nam</option>
                                        <option value="Female">Nữ</option>
                                        <option value="Other">Khác</option>
                                    </select>
                                </div>
                                <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                    <label htmlFor="address">Địa chỉ</label>
                                    <input type="text" id="address" value={formData.address || ''} onChange={handleChange} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label htmlFor="date_of_birth">Ngày sinh</label>
                                    <input type="date" id="date_of_birth" value={formData.date_of_birth || ''} onChange={handleChange} />
                                </div>
                            </div>
                            
                            {error && <p className={styles.errorMessage}>{error}</p>}
                            {success && <p className={styles.successMessage}>{success}</p>}
                            
                            <div className={styles.formFooter}>
                                <button type="submit" className={styles.saveButton} disabled={isSaving}>
                                    {isSaving ? 'Đang lưu...' : 'LƯU LẠI'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div className={styles.sidebar}>
                        <ul className={styles.memberMenu}>
                            <li><Link to="/userprofile">Hồ sơ cá nhân</Link></li>
                            <li><Link to="/changepassword">Đổi mật khẩu</Link></li>
                            <li><Link to="/updateprofile" className={styles.active}>Cập nhật hồ sơ</Link></li>
                            <li><a href="/login" onClick={() => localStorage.removeItem('token')}>Đăng xuất</a></li>
                        </ul>
                    </div>
                </div>
            </div>

        </>
    );
};

export default UpdateProfile;