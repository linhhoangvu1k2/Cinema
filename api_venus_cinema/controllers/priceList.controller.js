const PriceList = require('../models/priceList.model');

exports.getAllPriceLists = (req, res) => {
    PriceList.getAll((err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || 'Some error occurred while retrieving price lists.'
            });
        } else {
            res.send(data);
        }
    });
};

// CONTROLLER MỚI: Lấy chi tiết một bảng giá
exports.getPriceListById = (req, res) => {
    PriceList.getById(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === 'not_found') {
                return res.status(404).json({ message: `Không tìm thấy bảng giá với ID ${req.params.id}.` });
            }
            return res.status(500).json({ message: 'Lỗi truy vấn cơ sở dữ liệu.' });
        }
        res.status(200).json(data);
    });
};

// --- HÀM MỚI ---
exports.createPriceList = (req, res) => {
    if (!req.body.location) {
        return res.status(400).send({ message: "Nội dung không được để trống!" });
    }
    const newPriceList = {
        location: req.body.location,
        effective_date: req.body.effective_date,
        image_url: req.body.image_url
    };
    PriceList.create(newPriceList, (err, data) => {
        if (err) return res.status(500).send({ message: err.message });
        res.status(201).send(data);
    });
};

exports.updatePriceList = (req, res) => {
    if (!req.body.location) {
        return res.status(400).send({ message: "Nội dung không được để trống!" });
    }
    PriceList.updateById(req.params.id, req.body, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                return res.status(404).send({ message: `Không tìm thấy bảng giá với id ${req.params.id}.`});
            }
            return res.status(500).send({ message: "Lỗi khi cập nhật bảng giá với id " + req.params.id });
        }
        res.send(data);
    });
};

exports.deletePriceList = (req, res) => {
    PriceList.remove(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                return res.status(404).send({ message: `Không tìm thấy bảng giá với id ${req.params.id}.` });
            }
            return res.status(500).send({ message: "Không thể xóa bảng giá với id " + req.params.id });
        }
        res.send({ message: `Bảng giá đã được xóa thành công!` });
    });
};