// routes/user.router.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

// Áp dụng middleware cho tất cả các route trong file này
// router.use(authenticateToken);

router.use(authenticateToken);

// Lấy thông tin cá nhân
router.get('/profile', userController.getUserProfile);

// Lấy lịch sử đặt vé
router.get('/bookings', userController.getUserBookings);

router.post('/change-password', authenticateToken, userController.changePassword);

router.put('/profile', authenticateToken, userController.updateUserProfile);

module.exports = router;