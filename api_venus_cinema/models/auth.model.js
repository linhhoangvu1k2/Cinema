// models/auth.model.js
const db = require('../config/db');
const bcrypt = require('bcryptjs');

const Auth = {
  register: (userData, callback) => {
    bcrypt.hash(userData.password, 10, (err, hash) => {
      if (err) return callback(err);
      userData.password = hash;
      db.query('INSERT INTO Users SET ?', userData, callback);
    });
  },

  findByEmail: (email, callback) => {
    db.query('SELECT * FROM Users WHERE email = ?', [email], callback);
  }
};

module.exports = Auth;