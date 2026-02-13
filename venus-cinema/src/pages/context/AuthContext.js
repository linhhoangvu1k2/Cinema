import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios'; // Cần: npm install axios

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);

   // 🧠 Hàm lấy thông tin chi tiết user từ API profile
   const fetchUserProfile = async (token) => {
      try {
         const res = await axios.get('http://localhost:8001/api/user/profile', {
            headers: {
               Authorization: `Bearer ${token}`,
            },
         });
         // res.data có thể chứa: { id, email, full_name, avatar, ... }
         setUser(res.data);
      } catch (err) {
         console.error('Lỗi lấy profile:', err);
      }
   };

   // 🚀 Khi app khởi chạy, kiểm tra token
   useEffect(() => {
      const token = localStorage.getItem('token');
      if (token) {
         try {
            const decodedUser = jwtDecode(token);

            // Kiểm tra hạn token
            if (decodedUser.exp * 1000 > Date.now()) {
               // 🔹 Gọi thêm API lấy thông tin chi tiết
               fetchUserProfile(token);
            } else {
               localStorage.removeItem('token');
            }
         } catch (error) {
            console.error('Lỗi giải mã token:', error);
            localStorage.removeItem('token');
         }
      }
   }, []);

   // 🪪 Khi login thành công
   const login = async (token) => {
      localStorage.setItem('token', token);
      try {
         await fetchUserProfile(token);
      } catch (err) {
         console.error('Lỗi khi lấy profile sau đăng nhập:', err);
      }
   };

   // 🚪 Khi logout
   const logout = () => {
      localStorage.removeItem('token');
      setUser(null);
   };

   return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};
