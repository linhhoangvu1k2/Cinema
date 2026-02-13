import React, { useState } from 'react';
import styles from './Contact.module.scss';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
// import Header from '~/Components/Layout/DefaultLayout/Header';
import { sendContactForm } from '~/pages/services/api'; // Import API

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        email: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ message: '', type: '' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ message: '', type: '' });

        try {
            await sendContactForm(formData);
            setSubmitStatus({ message: 'Thông tin của bạn đã được gửi thành công!', type: 'success' });
            // Reset form
            setFormData({
                name: '',
                phone: '',
                address: '',
                email: '',
                message: '',
            });
        } catch (error) {
            setSubmitStatus({ message: error.message || 'Gửi liên hệ thất bại, vui lòng thử lại.', type: 'error' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            <div className={styles.contactContainer}>
                <div className={styles.infoSection}>
                    <h2 className={styles.title}>LIÊN HỆ</h2>
                    {/* Phần thông tin rạp giữ nguyên hoặc có thể fetch từ API khác nếu cần */}
                    <div className={styles.location}>
                        <h3 className={styles.locationTitle}>VENUS CINEMA HÒA BÌNH</h3>
                        <p><strong>Địa chỉ:</strong> Tầng 4, TTTM Vincom, Phường Đồng Tiến, TP Hòa Bình</p>
                        <p><strong>Điện thoại:</strong> 0788.425.435</p>
                    </div>
                    <div className={styles.location}>
                        <h3 className={styles.locationTitle}>VENUS CINEMA HẢI DƯƠNG</h3>
                        <p><strong>Địa chỉ:</strong> 363 Nguyễn Văn Linh, Phường Phạm Ngũ Lão, TP Hải Dương</p>
                        <p><strong>Điện thoại:</strong> 0904.425.435</p>
                    </div>
                    <div className={styles.map}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.097009490158!2d105.84279611488897!3d21.02882778600024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab9b381e018d%3A0x8f4f60d7b049e37a!2zSOG7kyBIb8OgbiBLaeG6v20!5e0!3m2!1svi!2s!4v1670000000000!5m2!1svi!2s"
                            width="100%"
                            height="350"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>

                <div className={styles.formSection}>
                    <p className={styles.requiredNote}>Các trường được đánh dấu * là bắt buộc</p>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <input type="text" name="name" placeholder="Họ tên *" value={formData.name} onChange={handleInputChange} required />
                        </div>
                        <div className={styles.formGroup}>
                            <input type="tel" name="phone" placeholder="Điện thoại *" value={formData.phone} onChange={handleInputChange} required />
                        </div>
                        <div className={styles.formGroup}>
                            <input type="text" name="address" placeholder="Địa chỉ" value={formData.address} onChange={handleInputChange} />
                        </div>
                        <div className={styles.formGroup}>
                            <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleInputChange} required />
                        </div>
                        <div className={styles.formGroup}>
                            <textarea name="message" placeholder="Nội dung *" rows="5" value={formData.message} onChange={handleInputChange} required></textarea>
                        </div>
                        
                        {/* Hiển thị thông báo sau khi submit */}
                        {submitStatus.message && (
                            <p className={submitStatus.type === 'success' ? styles.successMessage : styles.errorMessage}>
                                {submitStatus.message}
                            </p>
                        )}

                        <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                            {isSubmitting ? 'ĐANG GỬI...' : 'GỬI LIÊN HỆ'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

export default Contact;