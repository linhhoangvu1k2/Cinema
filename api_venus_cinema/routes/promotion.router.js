const express = require('express');
const router = express.Router();
const promotionController = require('../controllers/promotion.controller.js');

// Định tuyến cho việc lấy tất cả khuyến mãi
router.get('/', promotionController.getAllPromotions);

// ROUTE MỚI: GET /api/promotions/:id
router.get('/:id', promotionController.getPromotionById);

// --- CÁC ROUTE MỚI ---
// POST: Tạo một khuyến mãi mới
router.post('/', promotionController.createPromotion);

// PUT: Cập nhật một khuyến mãi theo ID
router.put('/:id', promotionController.updatePromotion);

// DELETE: Xóa một khuyến mãi theo ID
router.delete('/:id', promotionController.deletePromotion);


module.exports = router;