// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// 👇 Sửa ở đây: Tên import phải khớp với tên export default
import Application from './App'; 
import 'antd/dist/reset.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 👇 Và dùng đúng tên component ở đây */}
      <Application />
    </BrowserRouter>
  </React.StrictMode>
);