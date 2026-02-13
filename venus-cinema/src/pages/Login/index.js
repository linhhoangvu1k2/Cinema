// src/pages/Login/index.js

import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Login.module.scss';

// SỬA 1: Đổi tên hàm login từ API thành 'apiLogin' để tránh trùng tên.
import { login as apiLogin } from '~/pages/services/api';
import { AuthContext } from '~/pages/context/AuthContext';

const Login = () => {
   const [email, setEmail] = useState('');
   const [password, setPassword] = useState('');
   const [error, setError] = useState(null);
   const [isLoading, setIsLoading] = useState(false);
   const navigate = useNavigate();

   // Lấy hàm login từ Context, bây giờ tên này là duy nhất.
   const { login } = useContext(AuthContext);

   const handleSubmit = async (event) => {
      event.preventDefault();
      setError(null);
      setIsLoading(true);

      try {
         // SỬA 2: Gọi đúng hàm 'apiLogin' để gửi yêu cầu đến backend.
         const data = await apiLogin(email, password);
         console.log('Đăng nhập thành công, nhận được token:', data.token);

         // SỬA 3: Sau khi có token từ API, gọi hàm 'login' của Context.
         // Hàm này sẽ tự động giải mã token và lưu vào localStorage cho bạn.
         login(data.token);

         // XÓA: Dòng này bị thừa vì hàm login trong context đã làm việc này rồi.
         // localStorage.setItem('token', data.token);

         alert('Đăng nhập thành công!');
         navigate('/'); // Chuyển về trang chủ
      } catch (err) {
         setError(err.message);
      } finally {
         setIsLoading(false);
      }
   };

   return (
      <main className={styles.loginPage}>
         <div className={styles.loginContainer}>
            <form onSubmit={handleSubmit} className={styles.loginForm}>
               {/* ... JSX của bạn không cần thay đổi ... */}
               <h1 className={styles.title}>ĐĂNG NHẬP</h1>

               <div className={styles.formGroup}>
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" className={styles.inputField} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Nhập email của bạn..." required />
               </div>

               <div className={styles.formGroup}>
                  <label htmlFor="password">Mật khẩu</label>
                  <input
                     type="password"
                     id="password"
                     name="password"
                     className={styles.inputField}
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     placeholder="Nhập mật khẩu..."
                     required
                  />
               </div>

               {error && <p className={styles.error}>{error}</p>}

               <button type="submit" className={styles.submitButton} disabled={isLoading}>
                  {isLoading ? 'Đang xử lý...' : 'ĐĂNG NHẬP'}
               </button>

               <div className={styles.linksContainer}>
                  <a href="/forgot-password" className={styles.link}>
                     Quên mật khẩu?
                  </a>
                  <a href="/register" className={styles.link}>
                     Tạo tài khoản mới
                  </a>
               </div>
            </form>
         </div>
      </main>
   );
};

export default Login;
