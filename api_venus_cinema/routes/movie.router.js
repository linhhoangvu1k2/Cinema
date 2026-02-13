const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movie.controller');

// 👇 SỬA LẠI Ở ĐÂY: Dùng {} để import đúng các hàm middleware
const { authenticateToken, isAdmin } = require('../middlewares/auth.middleware');

// --- CÁC ROUTE CÔNG KHAI (PUBLIC) ---
// Bất kỳ ai cũng có thể xem danh sách phim và chi tiết phim
router.get('/', movieController.getAllMovies);
router.get('/:id', movieController.getMovieById);

// --- CÁC ROUTE BẢO MẬT (DÀNH CHO ADMIN) ---
// Chỉ có admin mới có thể thêm, sửa, xóa phim.
// Middleware sẽ chạy theo thứ tự: xác thực token -> kiểm tra có phải admin không.
router.post('/', authenticateToken, isAdmin, movieController.createMovie);
router.put('/:id', authenticateToken, isAdmin, movieController.updateMovie);
router.delete('/:id', authenticateToken, isAdmin, movieController.deleteMovie);

module.exports = router;
