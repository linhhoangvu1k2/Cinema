import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Register.Module.scss'; // Giữ nguyên import SCSS của bạn
// import Header from '~/Components/Layout/DefaultLayout/Header';
// import Footer from '~/Components/Layout/DefaultLayout/Footer';
import { register } from '~/pages/services/api'; // Đảm bảo bạn đã có file này

const Register = () => {
   // State để quản lý dữ liệu từ các input
   const [formData, setFormData] = useState({
      email: '',
      phone: '',
      password: '',
      passwordConfirm: '',
      lastName: '', // Tên
      firstName: '', // Họ đệm
      idCard: '',
      address: '',
      birthday: '',
      gender: 'male', // Giá trị mặc định cho radio button
      city: '',
   });

   // States để quản lý phản hồi từ API
   const [error, setError] = useState(null);
   const [success, setSuccess] = useState(null);
   const [isLoading, setIsLoading] = useState(false);
   const navigate = useNavigate();

   // Hàm cập nhật state khi người dùng nhập liệu
   const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData((prevData) => ({
         ...prevData,
         [name]: value,
      }));
   };

   // Hàm xử lý khi form được submit
   const handleSubmit = async (e) => {
      e.preventDefault();
      setError(null);
      setSuccess(null);

      // 1. Kiểm tra mật khẩu có khớp không
      if (formData.password !== formData.passwordConfirm) {
         setError('Mật khẩu nhập lại không khớp. Vui lòng thử lại.');
         return;
      }

      setIsLoading(true);

      // 2. Tạo đối tượng dữ liệu đúng với định dạng API yêu cầu
      const userDataToSubmit = {
         full_name: `${formData.firstName} ${formData.lastName}`.trim(),
         email: formData.email,
         password: formData.password,
         phone_number: formData.phone,
         address: formData.address,
         date_of_birth: formData.birthday,
         gender: formData.gender === 'male' ? 'Male' : 'Female',
      };

      try {
         // 3. Gọi API
         const data = await register(userDataToSubmit);
         setSuccess(data.message || 'Đăng ký thành công! Chuyển hướng đến trang đăng nhập...');

         // 4. Chuyển hướng sau khi thành công
         setTimeout(() => {
            navigate('/login');
         }, 3000);
      } catch (err) {
         // 5. Hiển thị lỗi nếu API trả về lỗi
         setError(err.message);
      } finally {
         setIsLoading(false);
      }
   };

   return (
      <>

         <div className="register-container">
            <form className="register-form" onSubmit={handleSubmit}>
               <h1>THÔNG TIN ĐĂNG KÝ</h1>
               <hr className="divider" />
               <p className="form-notice">Những trường có dấu * là trường bắt buộc phải nhập thông tin</p>

               {/* Vùng hiển thị thông báo lỗi và thành công */}
               {error && <p className="error-message">{error}</p>}
               {success && <p className="success-message">{success}</p>}

               <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
               </div>

               <div className="form-group">
                  <label htmlFor="phone">Điện thoại</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
               </div>

               <div className="form-row">
                  <div className="form-group">
                     <label htmlFor="password">Mật khẩu *</label>
                     <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                     <label htmlFor="password-confirm">Nhập lại mật khẩu *</label>
                     <input type="password" id="password-confirm" name="passwordConfirm" value={formData.passwordConfirm} onChange={handleChange} required />
                  </div>
               </div>

               <div className="form-row">
                  <div className="form-group">
                     <label htmlFor="first-name">Họ đệm *</label>
                     <input type="text" id="first-name" name="firstName" value={formData.firstName} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                     <label htmlFor="last-name">Tên bạn *</label>
                     <input type="text" id="last-name" name="lastName" value={formData.lastName} onChange={handleChange} required />
                  </div>
               </div>

               <div className="form-group">
                  <label htmlFor="id-card">Số CMT</label>
                  <input type="text" id="id-card" name="idCard" value={formData.idCard} onChange={handleChange} />
               </div>

               <div className="form-group">
                  <label htmlFor="address">Địa chỉ</label>
                  <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} />
               </div>

               <div className="form-group">
                  <label htmlFor="birthday">Ngày sinh</label>
                  <input type="date" id="birthday" name="birthday" value={formData.birthday} onChange={handleChange} placeholder="DD/MM/YYYY" />
               </div>

               <div className="form-group">
                  <label>Giới tính</label>
                  <div className="radio-group">
                     <label htmlFor="male">
                        <input type="radio" id="male" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange} /> Nam
                     </label>
                     <label htmlFor="female">
                        <input type="radio" id="female" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange} /> Nữ
                     </label>
                  </div>
               </div>

               <div className="form-group">
                  <label htmlFor="city">Tỉnh/Thành phố</label>
                  <select id="city" name="city" value={formData.city} onChange={handleChange}>
                     <option value="">-- Tỉnh/Thành phố --</option>
                     <option value="hanoi">Hà Nội</option>
                     <option value="hcm">TP. Hồ Chí Minh</option>
                     <option value="danang">Đà Nẵng</option>
                     {/* Thêm các tỉnh thành khác ở đây */}
                  </select>
               </div>

               <div className="form-group">
                  <label htmlFor="avatar">Upload ảnh cá nhân</label>
                  <div className="file-upload-wrapper">
                     <label htmlFor="avatar-file" className="file-upload-button">
                        Choose a file
                     </label>
                     <span className="file-name">Không có tệp nào được chọn</span>
                     <input type="file" id="avatar-file" name="avatar" hidden />
                  </div>
               </div>

               <div className="form-group">
                  <label htmlFor="captcha">Captcha</label>
                  <div className="captcha-wrapper">
                     <input type="text" id="captcha" name="captcha" />
                     <div className="captcha-image">FAE0B2</div>
                  </div>
               </div>

               <button type="submit" className="submit-btn" disabled={isLoading}>
                  {isLoading ? 'ĐANG ĐĂNG KÝ...' : 'ĐĂNG KÝ'}
               </button>
            </form>
         </div>
      </>
   );
};

export default Register;
