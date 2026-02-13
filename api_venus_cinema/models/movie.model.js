// models/movie.model.js
const db = require('../config/db');

const Movie = {
    getAll: (callback) => {
        db.query('SELECT * FROM Movies', callback);
    },

    getById: (id, callback) => {
        db.query('SELECT * FROM Movies WHERE id = ?', [id], callback);
    },

    create: (data, callback) => {
        db.query('INSERT INTO Movies SET ?', data, callback);
    },

    // Sửa lại hàm update để chỉ định rõ các trường, bao gồm cả classification
    update: (id, data, callback) => {
        const fields = [
            data.title, data.description, data.director, data.cast,
            data.duration_minutes, data.release_date, data.poster_url,
            data.trailer_url, data.language, data.genre,
            data.classification, // Thêm trường mới
            id
        ];
        const query = `UPDATE Movies SET 
            title = ?, description = ?, director = ?, cast = ?, 
            duration_minutes = ?, release_date = ?, poster_url = ?, 
            trailer_url = ?, language = ?, genre = ?, 
            classification = ? 
            WHERE id = ?`;
        db.query(query, fields, callback);
    },

    remove: (id, callback) => {
        db.query('DELETE FROM Movies WHERE id = ?', [id], callback);
    }
};

module.exports = Movie;