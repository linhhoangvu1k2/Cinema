const db = require('../config/db');

const Promotion = {};

// --- CODE CŨ CỦA BẠN (GIỮ NGUYÊN) ---
// Lấy tất cả chi tiết khuyến mãi
Promotion.getAll = (result) => {
    // Sử dụng JOIN để lấy cả thông tin chung và chi tiết
    const query = `
        SELECT 
            p.title_content,
            pd.id,
            pd.title_item,
            pd.content_item,
            pd.image_url,
            pd.created_at
        FROM Promotions p
        JOIN Promotion_Details pd ON p.id = pd.promotion_id;
    `;
    db.query(query, (err, res) => {
        if (err) {
            console.log('error: ', err);
            result(err, null);
            return;
        }

        if (res.length) {
            // Nhóm các chi tiết khuyến mãi theo title_content chung
            const promotionData = {
                title_content: res[0].title_content,
                details: res.map(item => ({
                    id: item.id,
                    title_item: item.title_item,
                    content_item: item.content_item,
                    image_url: item.image_url,
                    created_at: item.created_at
                }))
            };
            result(null, promotionData);
            return;
        }

        // Không tìm thấy kết quả
        result({ kind: 'not_found' }, null);
    });
};


// --- HÀM MỚI ĐƯỢC THÊM VÀO ---
/**
 * Lấy một chi tiết khuyến mãi cụ thể bằng ID
 * @param {number} id - ID của chi tiết khuyến mãi (từ bảng Promotion_Details)
 * @param {function} result - Callback function
 */
Promotion.getById = (id, result) => {
    const query = `
        SELECT id, promotion_id, title_item, content_item, image_url , created_at
        FROM Promotion_Details 
        WHERE id = ?
    `;
    db.query(query, [id], (err, res) => {
        if (err) return result(err, null);
        if (res.length) return result(null, res[0]);
        result({ kind: 'not_found' }, null);
    });
};


// --- CÁC HÀM MỚI ---
// Thêm một chi tiết khuyến mãi mới
Promotion.create = (newPromotion, result) => {
    const query = "INSERT INTO Promotion_Details SET ?";
    // Giả định promotion_id luôn là 1 dựa trên cấu trúc CSDL của bạn
    const promotionData = { promotion_id: 1, ...newPromotion };
    db.query(query, promotionData, (err, res) => {
        if (err) return result(err, null);
        result(null, { id: res.insertId, ...promotionData });
    });
};

// Cập nhật một chi tiết khuyến mãi
Promotion.updateById = (id, promotion, result) => {
    const query = "UPDATE Promotion_Details SET title_item = ?, content_item = ?, image_url = ? WHERE id = ?";
    db.query(query, [promotion.title_item, promotion.content_item, promotion.image_url, id], (err, res) => {
        if (err) return result(err, null);
        if (res.affectedRows === 0) return result({ kind: "not_found" }, null);
        result(null, { id: id, ...promotion });
    });
};

// Xóa một chi tiết khuyến mãi
Promotion.remove = (id, result) => {
    const query = "DELETE FROM Promotion_Details WHERE id = ?";
    db.query(query, [id], (err, res) => {
        if (err) return result(err, null);
        if (res.affectedRows === 0) return result({ kind: "not_found" }, null);
        result(null, res);
    });
};


module.exports = Promotion;