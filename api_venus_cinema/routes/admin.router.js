const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const dashboardController = require('../controllers/dashboard.controller'); // <-- BỔ SUNG DÒNG NÀY

// Import middlewares, sử dụng {} để lấy đúng hàm
const { authenticateToken, isAdmin } = require('../middlewares/auth.middleware');

// Áp dụng middleware xác thực và kiểm tra quyền admin cho TẤT CẢ các route trong file này
router.use(authenticateToken, isAdmin);

// --- CÁC ROUTE QUẢN LÝ NGƯỜI DÙNG ---

// GET /api/admin/users -> Lấy danh sách tất cả người dùng
router.get('/users', userController.getAllUsers);

// GET /api/admin/users/:id -> Lấy thông tin chi tiết của một người dùng
router.get('/users/:id', userController.getUserByIdByAdmin);

// PUT /api/admin/users/:id -> Cập nhật thông tin của một người dùng
router.put('/users/:id', userController.updateUserByAdmin);

// DELETE /api/admin/users/:id -> Xóa một người dùng
router.delete('/users/:id', userController.deleteUser);


// --- ROUTE MỚI ĐỂ TẠO USER ---
router.post('/users', userController.createUserByAdmin);


// ======================================
// routes/admin/dashboard - Thống kê
// ======================================
// --- BỔ SUNG ROUTE MỚI CHO DASHBOARD ---
router.get('/dashboard-stats', dashboardController.getDashboardStats);
// ------------------------------------

module.exports = router;

