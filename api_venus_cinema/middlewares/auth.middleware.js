const jwt = require('jsonwebtoken');
const db = require('../config/db'); // Cần db cho hàm isAdmin

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
        return res.status(401).json({ message: "Access denied. No token provided." });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Invalid token." });
        }
        req.user = user;
        next();
    });
};

const isAdmin = (req, res, next) => {
    const userId = req.user.id;

    const query = `
        SELECT r.role_name 
        FROM User_Roles ur
        JOIN Roles r ON ur.role_id = r.id
        WHERE ur.user_id = ?
    `;

    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ message: "Lỗi máy chủ khi kiểm tra vai trò." });

        if (results.length > 0 && results[0].role_name === 'Admin') {
            next();
        } else {
            res.status(403).json({ message: "Truy cập bị từ chối. Yêu cầu quyền Admin." });
        }
    });
};

// 👇 Sửa lại phần export ở đây
// Xuất ra một đối tượng chứa cả hai hàm
module.exports = {
    authenticateToken,
    isAdmin
};
