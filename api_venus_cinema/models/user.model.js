// models/user.model.js
const db = require("../config/db");
const bcrypt = require("bcryptjs");

const User = {
  getProfile: (id, callback) => {
    // Không trả về password
    db.query(
      "SELECT id, full_name, email, phone_number, date_of_birth, address, gender FROM Users WHERE id = ?",
      [id],
      callback
    );
  },
  getBookings: (userId, callback) => {
    const query = `
            SELECT b.id, b.total_amount, b.status, b.booking_time, m.title as movie_title, c.name as cinema_name
            FROM Bookings b
            JOIN Showtimes s ON b.showtime_id = s.id
            JOIN Movies m ON s.movie_id = m.id
            JOIN Theaters t ON s.theater_id = t.id
            JOIN Cinemas c ON t.cinema_id = c.id
            WHERE b.user_id = ?
            ORDER BY b.booking_time DESC
        `;
    db.query(query, [userId], callback);
  },
  // HÀM MỚI: Chỉ lấy mật khẩu (đã mã hóa) của user theo ID
  getPasswordById: (id, callback) => {
    db.query(
      "SELECT password FROM Users WHERE id = ?",
      [id],
      (err, results) => {
        if (err) return callback(err, null);
        if (results.length) return callback(null, results[0].password);
        callback({ kind: "not_found" }, null);
      }
    );
  },

  // HÀM MỚI: Cập nhật mật khẩu mới cho user
  updatePassword: (id, hashedPassword, callback) => {
    db.query(
      "UPDATE Users SET password = ? WHERE id = ?",
      [hashedPassword, id],
      (err, res) => {
        if (err) return callback(err, null);
        callback(null, res);
      }
    );
  },

  updateById: (id, userData, callback) => {
    // `userData` là một object chứa các trường cần cập nhật
    // Ví dụ: { full_name: '...', address: '...' }
    db.query("UPDATE Users SET ? WHERE id = ?", [userData, id], (err, res) => {
      if (err) return callback(err, null);
      if (res.affectedRows == 0) {
        // Không tìm thấy user với id này
        return callback({ kind: "not_found" }, null);
      }
      callback(null, { id: id, ...userData });
    });
  },
  // --- HÀM MỚI CHO ADMIN ---
  getAllUsers: (callback) => {
    const query = `
        SELECT u.id, u.full_name, u.email, u.phone_number, r.role_name
        FROM Users u
        LEFT JOIN User_Roles ur ON u.id = ur.user_id
        LEFT JOIN Roles r ON ur.role_id = r.id
        ORDER BY u.id DESC
    `;
    db.query(query, callback);
  },

  updateUserRole: (userId, roleId, callback) => {
    // Xóa vai trò cũ và thêm vai trò mới để đảm bảo chỉ có 1 vai trò
    const deleteQuery = "DELETE FROM User_Roles WHERE user_id = ?";
    const insertQuery =
      "INSERT INTO User_Roles (user_id, role_id) VALUES (?, ?)";

    db.beginTransaction((err) => {
      if (err) return callback(err);
      db.query(deleteQuery, [userId], (err, result) => {
        if (err) return db.rollback(() => callback(err));
        db.query(insertQuery, [userId, roleId], (err, result) => {
          if (err) return db.rollback(() => callback(err));
          db.commit((err) => {
            if (err) return db.rollback(() => callback(err));
            callback(null, result);
          });
        });
      });
    });
  },

  deleteById: (id, callback) => {
    db.query("DELETE FROM Users WHERE id = ?", id, (err, res) => {
      if (err) return callback(err, null);
      if (res.affectedRows == 0) return callback({ kind: "not_found" }, null);
      callback(null, res);
    });
  },

  // --- HÀM MỚI ĐỂ TẠO USER VÀ VAI TRÒ ---
  createUserWithRole: (userData, hashedPassword, roleId, callback) => {
    const userQuery =
      "INSERT INTO Users (full_name, email, phone_number, password, address, date_of_birth, gender) VALUES (?, ?, ?, ?, ?, ?, ?)";
    const roleQuery = "INSERT INTO User_Roles (user_id, role_id) VALUES (?, ?)";

    db.beginTransaction((err) => {
      if (err) return callback(err);

      const userParams = [
        userData.full_name,
        userData.email,
        userData.phone_number,
        hashedPassword,
        userData.address,
        userData.date_of_birth,
        userData.gender,
      ];

      // 1. Thêm vào bảng Users
      db.query(userQuery, userParams, (err, userResult) => {
        if (err) return db.rollback(() => callback(err));

        const newUserId = userResult.insertId;

        // 2. Thêm vào bảng User_Roles
        db.query(roleQuery, [newUserId, roleId], (err, roleResult) => {
          if (err) return db.rollback(() => callback(err));

          // 3. Commit transaction
          db.commit((err) => {
            if (err) return db.rollback(() => callback(err));
            callback(null, userResult);
          });
        });
      });
    });
  },
};

module.exports = User;
