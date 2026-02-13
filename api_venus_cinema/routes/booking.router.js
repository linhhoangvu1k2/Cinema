const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

// POST /api/bookings - Tạo một booking mới
// authenticateToken sẽ đảm bảo chỉ người dùng đã đăng nhập mới thực hiện được
router.post('/', authenticateToken, bookingController.createBooking);

module.exports = router;