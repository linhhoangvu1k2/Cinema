const express = require('express');
const router = express.Router();
const theaterController = require('../controllers/theater.controller');

// Route để lấy danh sách tất cả phòng chiếu
router.get('/', theaterController.getAllTheaters);

module.exports = router;
