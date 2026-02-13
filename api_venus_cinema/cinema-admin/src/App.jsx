// src/App.jsx

import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MovieManagement from "./pages/MovieManagement";
import ShowtimeManagement from "./pages/ShowtimeManagement";
import PromotionManagement from "./pages/PromotionManagement";
import PriceListManagement from "./pages/PriceListManagement";
import CinemaSystemManagement from "./pages/CinemaSystemManagement";
import UserManagement from "./pages/UserManagement";

// 👇 1. Import App từ thư viện antd
import { App } from "antd";

function Application() {
  // Đổi tên component để tránh trùng với App của antd
  return (
    <AuthProvider>
      {/* 👇 2. Bao bọc toàn bộ ứng dụng bằng <App> */}
      <App>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/movies" element={<MovieManagement />} />
                    {/* --- THÊM DÒNG NÀY --- */}
                    <Route path="/showtimes" element={<ShowtimeManagement />} />
                    <Route
                      path="/promotions"
                      element={<PromotionManagement />}
                    />
                    <Route
                      path="/pricelists"
                      element={<PriceListManagement />}
                    />
                    <Route
                      path="/cinema-system"
                      element={<CinemaSystemManagement />}
                    />
                    <Route path="/users" element={<UserManagement />} />
                    {/* Thêm các route cho các trang quản lý khác ở đây */}
                  </Routes>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </App>
    </AuthProvider>
  );
}

export default Application;
