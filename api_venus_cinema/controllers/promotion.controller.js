const Promotion = require('../models/promotion.model.js');

// Lấy tất cả dữ liệu khuyến mãi
exports.getAllPromotions = (req, res) => {
    Promotion.getAll((err, data) => {
        if (err) {
            if (err.kind === 'not_found') {
                res.status(404).send({
                    message: `Not found Promotions.`
                });
            } else {
                res.status(500).send({
                    message: 'Error retrieving Promotions'
                });
            }
        } else {
            res.send(data);
        }
    });
};

// CONTROLLER MỚI: Lấy chi tiết một khuyến mãi
exports.getPromotionById = (req, res) => {
    const id = req.params.id;
    Promotion.getById(id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!result) return res.status(404).json({ message: "Không tìm thấy khuyến mãi." });
        res.status(200).json(result);
    });
};

// --- CÁC HÀM MỚI ---
// Tạo khuyến mãi mới
exports.createPromotion = (req, res) => {
    if (!req.body) return res.status(400).json({ message: "Nội dung không được để trống!" });

    const newPromotion = {
        title_item: req.body.title_item,
        content_item: req.body.content_item,
        image_url: req.body.image_url
    };

    Promotion.create(newPromotion, (err, data) => {
        if (err) return res.status(500).json({ message: err.message || "Đã có lỗi xảy ra khi tạo khuyến mãi." });
        res.status(201).json(data);
    });
};

// Cập nhật khuyến mãi
exports.updatePromotion = (req, res) => {
    if (!req.body) return res.status(400).json({ message: "Nội dung không được để trống!" });

    Promotion.updateById(req.params.id, req.body, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                res.status(404).json({ message: `Không tìm thấy khuyến mãi với id ${req.params.id}.` });
            } else {
                res.status(500).json({ message: "Lỗi khi cập nhật khuyến mãi." });
            }
        } else res.status(200).json(data);
    });
};

// Xóa khuyến mãi
exports.deletePromotion = (req, res) => {
    Promotion.remove(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                res.status(404).json({ message: `Không tìm thấy khuyến mãi với id ${req.params.id}.` });
            } else {
                res.status(500).json({ message: "Không thể xóa khuyến mãi." });
            }
        } else res.status(200).json({ message: `Xóa khuyến mãi thành công!` });
    });
};