// src/api/index.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8001/api', // Thay port 8001 bằng port server của bạn
});

// Interceptor để tự động thêm token vào header
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;