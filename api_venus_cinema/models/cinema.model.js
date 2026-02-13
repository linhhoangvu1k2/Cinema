// models/cinema.model.js
const db = require('../config/db');

const Cinema = {
  // Lấy tất cả các rạp
  getAll: (callback) => {
    db.query('SELECT * FROM Cinemas', callback);
  },

  // Lấy thông tin một rạp theo ID
  getById: (id, callback) => {
    db.query('SELECT * FROM Cinemas WHERE id = ?', [id], callback);
  }
};

module.exports = Cinema;