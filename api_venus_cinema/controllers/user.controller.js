// controllers/user.controller.js
const db = require('../config/db')
const User = require('../models/user.model');
const bcrypt = require('bcryptjs');

exports.getUserProfile = (req, res) => {
    // req.user.id được lấy từ token sau khi qua middleware
    User.getProfile(req.user.id, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        if (results.length === 0) return res.status(404).json({ message: "User not found" });
        res.json(results[0]);
    });
};

exports.getUserBookings = (req, res) => {
    User.getBookings(req.user.id, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
};

// 📌 Đổi mật khẩu người dùng
exports.changePassword = (req, res) => {
    const userId = req.user.id;
    const { currentPassword, newPassword, confirmPassword } = req.body;

    // 1️⃣ Kiểm tra input
    if (!currentPassword || !newPassword || !confirmPassword) {
        return res.status(400).json({ message: "Vui lòng điền đầy đủ các trường." });
    }
    if (newPassword !== confirmPassword) {
        return res.status(400).json({ message: "Mật khẩu mới và xác nhận mật khẩu không khớp." });
    }
    if (newPassword.length < 6) {
        return res.status(400).json({ message: "Mật khẩu mới phải có ít nhất 6 ký tự." });
    }

    // 2️⃣ Lấy mật khẩu hiện tại trong DB
    User.getPasswordById(userId, (err, storedPasswordHash) => {
        if (err) return res.status(500).json({ message: "Lỗi máy chủ." });
        if (!storedPasswordHash) {
            return res.status(404).json({ message: "Không tìm thấy người dùng." });
        }

        // 3️⃣ So sánh mật khẩu cũ
        bcrypt.compare(currentPassword, storedPasswordHash, (err, isMatch) => {
            if (err) return res.status(500).json({ message: "Lỗi khi so sánh mật khẩu." });
            if (!isMatch) {
                return res.status(401).json({ message: "Mật khẩu hiện tại không chính xác." });
            }

            // 4️⃣ Mã hóa mật khẩu mới
            bcrypt.hash(newPassword, 10, (err, hashedPassword) => {
                if (err) return res.status(500).json({ message: "Lỗi khi mã hóa mật khẩu mới." });

                // 5️⃣ Cập nhật mật khẩu đã mã hóa vào DB
                User.updatePassword(userId, hashedPassword, (err, result) => {
                    if (err) return res.status(500).json({ message: "Không thể cập nhật mật khẩu mới." });
                    res.status(200).json({ message: "Đổi mật khẩu thành công!" });
                });
            });
        });
    });
};

exports.updateUserProfile = (req, res) => {
  const id = req.user.id;
  const { full_name, phone_number, address, date_of_birth, gender } = req.body;

  if (!full_name) {
    return res.status(400).json({ message: "Họ tên không được để trống." });
  }

  // ⚠️ Kiểm tra trùng số điện thoại trước khi update
  const checkDuplicateQuery = "SELECT id FROM Users WHERE phone_number = ? AND id != ?";
  const userData = { full_name, phone_number, address, date_of_birth, gender };

  const db = require('../config/db');

  db.query(checkDuplicateQuery, [phone_number, id], (err, results) => {
    if (err) return res.status(500).json({ message: "Lỗi kiểm tra trùng số điện thoại." });

    if (results.length > 0) {
      return res.status(400).json({ message: "Số điện thoại này đã được sử dụng bởi tài khoản khác." });
    }

    // Nếu không trùng, mới update
    User.updateById(id, userData, (err, data) => {
      if (err) {
        if (err.kind === "not_found") {
          return res.status(404).json({ message: `Không tìm thấy người dùng với ID ${id}.` });
        }
        return res.status(500).json({ message: "Lỗi khi cập nhật thông tin." });
      }
      res.status(200).json({ message: "Cập nhật hồ sơ thành công!", data });
    });
  });
};


// --- CÁC HÀM MỚI DÀNH CHO ADMIN ---

// Lấy danh sách tất cả người dùng ( khớp với router.get('/users',...) )
exports.getAllUsers = (req, res) => {
    User.getAllUsers((err, data) => {
        if (err) return res.status(500).json({ message: "Lỗi khi lấy danh sách người dùng." });
        res.json(data);
    });
};

// Lấy chi tiết user theo ID ( khớp với router.get('/users/:id',...) )
exports.getUserByIdByAdmin = (req, res) => {
    const userId = req.params.id;
    User.getProfile(userId, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!results || results.length === 0) return res.status(404).json({ message: "User not found" });
        
        // Lấy thêm role_id để điền vào form chỉnh sửa
        db.query("SELECT role_id FROM User_Roles WHERE user_id = ?", [userId], (roleErr, roleResults) => {
            if (roleErr) return res.status(500).json({ error: roleErr.message });
            
            const userProfile = results[0];
            if(roleResults.length > 0) {
                userProfile.role_id = roleResults[0].role_id;
            } else {
                // Mặc định là Customer nếu không có vai trò
                userProfile.role_id = 2; 
            }
            res.json(userProfile);
        });
    });
};

// Cập nhật thông tin và quyền của người dùng ( khớp với router.put('/users/:id',...) )
exports.updateUserByAdmin = (req, res) => {
    // --- BƯỚC DEBUG: In nội dung của request body ra console ---
    console.log("Dữ liệu nhận được từ client:", req.body); 

    const userId = req.params.id;
    const { full_name, phone_number, address, date_of_birth, gender, role_id } = req.body;
    
    if (!full_name || !role_id) {
        console.error("Kiểm tra thất bại: full_name =", full_name, ", role_id =", role_id);
        return res.status(400).json({ message: "Họ tên và Vai trò không được để trống." });
    }
    
    const userData = { full_name, phone_number, address, date_of_birth, gender };

    // --- BỔ SUNG KIỂM TRA TRÙNG SĐT ---
    const checkDuplicateQuery = "SELECT id FROM Users WHERE phone_number = ? AND id != ?";
    db.query(checkDuplicateQuery, [phone_number, userId], (err, results) => {
        if (err) return res.status(500).json({ message: "Lỗi máy chủ khi kiểm tra SĐT." });
        if (results.length > 0) {
            return res.status(400).json({ message: "Số điện thoại này đã được sử dụng bởi tài khoản khác." });
        }

        // Nếu SĐT hợp lệ, tiếp tục cập nhật
        db.beginTransaction(err => {
            if (err) return res.status(500).json({ message: "Lỗi server." });

            User.updateById(userId, userData, (err, updatedUser) => {
                if (err) {
                    return db.rollback(() => res.status(500).json({ message: "Lỗi khi cập nhật thông tin."}));
                }
                
                User.updateUserRole(userId, role_id, (err, result) => {
                    if (err) {
                         return db.rollback(() => res.status(500).json({ message: "Lỗi khi cập nhật quyền."}));
                    }
                    
                    db.commit(commitErr => {
                        if (commitErr) {
                             return db.rollback(() => res.status(500).json({ message: "Lỗi khi lưu thay đổi."}));
                        }
                        res.status(200).json({ message: "Cập nhật người dùng thành công!" });
                    });
                });
            });
        });
    });
};

// Xóa một người dùng ( khớp với router.delete('/users/:id',...) )
exports.deleteUser = (req, res) => {
    User.deleteById(req.params.id, (err, data) => {
        if (err) {
            return res.status(500).send({ message: "Không thể xóa người dùng." });
        }
        if (data.affectedRows === 0) {
             return res.status(404).send({ message: `Không tìm thấy người dùng.` });
        }
        res.send({ message: `Người dùng đã được xóa thành công!` });
    });
};

// (Admin) Thêm người dùng mới
exports.createUserByAdmin = (req, res) => {
    const { full_name, email, password, phone_number, role_id, address, date_of_birth, gender } = req.body;

    // 1. Kiểm tra dữ liệu đầu vào
    if (!full_name || !email || !password || !role_id) {
        return res.status(400).json({ message: "Vui lòng điền đầy đủ thông tin bắt buộc (Họ tên, Email, Mật khẩu, Vai trò)." });
    }
    if (password.length < 6) {
        return res.status(400).json({ message: "Mật khẩu phải có ít nhất 6 ký tự." });
    }

    // 2. Kiểm tra trùng lặp email hoặc SĐT
    const checkQuery = "SELECT email, phone_number FROM Users WHERE email = ? OR (phone_number = ? AND phone_number IS NOT NULL AND phone_number != '')";
    db.query(checkQuery, [email, phone_number], (err, results) => {
        if (err) return res.status(500).json({ message: "Lỗi máy chủ khi kiểm tra trùng lặp." });
        if (results.length > 0) {
            if (results[0].email === email) {
                return res.status(400).json({ message: "Email này đã được sử dụng." });
            }
            if (phone_number && results[0].phone_number === phone_number) {
                return res.status(400).json({ message: "Số điện thoại này đã được sử dụng." });
            }
        }

        // 3. Mã hóa mật khẩu
        bcrypt.hash(password, 10, (err, hashedPassword) => {
            if (err) return res.status(500).json({ message: "Lỗi khi mã hóa mật khẩu." });

            const userData = { full_name, email, phone_number, address, date_of_birth, gender };

            // 4. Gọi model để tạo user
            User.createUserWithRole(userData, hashedPassword, role_id, (err, result) => {
                if (err) {
                    return res.status(500).json({ message: "Lỗi khi tạo người dùng trong CSDL.", error: err.message });
                }
                res.status(201).json({ message: "Tạo người dùng mới thành công!", userId: result.insertId });
            });
        });
    });
};
