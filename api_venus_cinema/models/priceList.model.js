const db = require('../config/db');

const PriceList = {};

PriceList.getAll = (result) => {
    db.query('SELECT * FROM Price_List', (err, res) => {
        if (err) {
            console.log('error: ', err);
            result(null, err);
            return;
        }
        result(null, res);
    });
};


/**
 * Lấy một bảng giá theo ID
 * @param {number} id - ID của bảng giá
 * @param {function} result - Callback function
 */
PriceList.getById = (id, result) => {
    db.query(`SELECT * FROM Price_List WHERE id = ?`, id, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }

        // Nếu tìm thấy kết quả (res là một mảng có 1 phần tử)
        if (res.length) {
            result(null, res[0]);
            return;
        }

        // Không tìm thấy bảng giá với ID tương ứng
        result({ kind: "not_found" }, null);
    });
};

// --- HÀM MỚI ---
PriceList.create = (newPriceList, result) => {
    db.query("INSERT INTO Price_List SET ?", newPriceList, (err, res) => {
        if (err) return result(err, null);
        result(null, { id: res.insertId, ...newPriceList });
    });
};

PriceList.updateById = (id, priceList, result) => {
    db.query(
        "UPDATE Price_List SET location = ?, effective_date = ?, image_url = ? WHERE id = ?",
        [priceList.location, priceList.effective_date, priceList.image_url, id],
        (err, res) => {
            if (err) return result(err, null);
            if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
            result(null, { id: id, ...priceList });
        }
    );
};

PriceList.remove = (id, result) => {
    db.query("DELETE FROM Price_List WHERE id = ?", id, (err, res) => {
        if (err) return result(err, null);
        if (res.affectedRows == 0) return result({ kind: "not_found" }, null);
        result(null, res);
    });
};

module.exports = PriceList;