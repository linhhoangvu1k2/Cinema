const express = require('express');
const router = express.Router();
const showtimeController = require('../controllers/showtime.controller');

// GET /api/showtimes -> Tìm kiếm suất chiếu
router.get('/', showtimeController.findShowtimes);

// POST /api/showtimes -> Tạo suất chiếu mới
router.post('/', showtimeController.createShowtime);

// GET /api/showtimes/:id/details -> Lấy chi tiết một suất chiếu
router.get('/:id/details', showtimeController.getShowtimeDetails);

// PUT /api/showtimes/:id -> Cập nhật suất chiếu theo ID
router.put('/:id', showtimeController.updateShowtime);

// DELETE /api/showtimes/:id -> Xóa suất chiếu theo ID
router.delete('/:id', showtimeController.deleteShowtime);

// GET /api/showtimes/:id/seats -> Lấy sơ đồ ghế của suất chiếu
router.get('/:id/seats', showtimeController.getSeatMap);

module.exports = router;

