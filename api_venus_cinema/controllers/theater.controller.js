const Theater = require('../models/theater.model');

// GET /api/theaters -> Lấy tất cả phòng chiếu
exports.getAllTheaters = (req, res) => {
    Theater.findAll((err, theaters) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(theaters);
    });
};
