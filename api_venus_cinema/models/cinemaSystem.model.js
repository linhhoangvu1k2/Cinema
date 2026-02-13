const db = require('../config/db');

const CinemaSystem = {};

// Lấy tất cả chi tiết hệ thống rạp
CinemaSystem.getAll = (result) => {
    const query = 'SELECT * FROM Cinema_System_Details';
    
    db.query(query, (err, res) => {
        if (err) {
            console.log('error: ', err);
            result(err, null);
            return;
        }
        result(null, res);
    });
};

// --- HÀM MỚI ĐƯỢC THÊM VÀO ---
/**
 * Lấy một chi tiết rạp theo ID
 * @param {number} id - ID của chi tiết rạp
 * @param {function} result - Callback function
 */
CinemaSystem.getById = (id, result) => {
    const query = `SELECT * FROM Cinema_System_Details WHERE id = ?`;

    db.query(query, id, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }

        // Nếu tìm thấy kết quả
        if (res.length) {
            result(null, res[0]);
            return;
        }

        // Không tìm thấy rạp với ID tương ứng
        result({ kind: "not_found" }, null);
    });
};


// --- HÀM MỚI ---
CinemaSystem.create = (newCinema, result) => {
    // Giả định cinema_system_id luôn là 1 dựa trên cấu trúc hiện tại của bạn
    const cinemaData = { cinema_system_id: 1, ...newCinema };
    db.query("INSERT INTO Cinema_System_Details SET ?", cinemaData, (err, res) => {
        if (err) return result(err, null);
        result(null, { id: res.insertId, ...cinemaData });
    });
};

CinemaSystem.updateById = (id, cinema, result) => {
    db.query(
        "UPDATE Cinema_System_Details SET title_item = ?, content_item = ?, image_url = ?, address = ?, phone_number = ? WHERE id = ?",
        [cinema.title_item, cinema.content_item, cinema.image_url, cinema.address, cinema.phone_number, id],
        (err, res) => {
            if (err) return result(err, null);
            if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
            result(null, { id: id, ...cinema });
        }
    );
};

CinemaSystem.remove = (id, result) => {
    db.query("DELETE FROM Cinema_System_Details WHERE id = ?", id, (err, res) => {
        if (err) return result(err, null);
        if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
        result(null, res);
    });
};


module.exports = CinemaSystem;