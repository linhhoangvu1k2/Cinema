const CinemaSystem = require('../models/cinemaSystem.model.js');

// Lấy tất cả thông tin rạp
exports.getAllCinemas = (req, res) => {
    CinemaSystem.getAll((err, data) => {
        if (err) {
            res.status(500).send({
                message: err.message || 'Some error occurred while retrieving cinema systems.'
            });
        } else {
            res.send(data);
        }
    });
};

// CONTROLLER MỚI: Lấy chi tiết một rạp
exports.getDetailById = (req, res) => {
    CinemaSystem.getById(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === 'not_found') {
                return res.status(404).json({ message: `Không tìm thấy rạp với ID ${req.params.id}.` });
            }
            return res.status(500).json({ message: 'Lỗi truy vấn cơ sở dữ liệu.' });
        }
        res.status(200).json(data);
    });
};

// --- HÀM MỚI ---
exports.createCinema = (req, res) => {
    if (!req.body.title_item) {
        return res.status(400).send({ message: "Tên rạp không được để trống!" });
    }
    const newCinema = {
        title_item: req.body.title_item,
        content_item: req.body.content_item,
        image_url: req.body.image_url,
        address: req.body.address,
        phone_number: req.body.phone_number
    };
    CinemaSystem.create(newCinema, (err, data) => {
        if (err) return res.status(500).send({ message: err.message });
        res.status(201).send(data);
    });
};

exports.updateCinema = (req, res) => {
    if (!req.body.title_item) {
        return res.status(400).send({ message: "Tên rạp không được để trống!" });
    }
    CinemaSystem.updateById(req.params.id, req.body, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                return res.status(404).send({ message: `Không tìm thấy rạp với id ${req.params.id}.`});
            }
            return res.status(500).send({ message: "Lỗi khi cập nhật rạp với id " + req.params.id });
        }
        res.send(data);
    });
};

exports.deleteCinema = (req, res) => {
    CinemaSystem.remove(req.params.id, (err, data) => {
        if (err) {
            if (err.kind === "not_found") {
                return res.status(404).send({ message: `Không tìm thấy rạp với id ${req.params.id}.` });
            }
            return res.status(500).send({ message: "Không thể xóa rạp với id " + req.params.id });
        }
        res.send({ message: `Rạp đã được xóa thành công!` });
    });
};