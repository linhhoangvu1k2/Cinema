// controllers/movie.controller.js
const Movie = require('../models/movie.model');

// === CÁC HÀM CÔNG KHAI (PUBLIC) ===
exports.getAllMovies = (req, res) => {
    Movie.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

exports.getMovieById = (req, res) => {
    const id = req.params.id;
    Movie.getById(id, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ message: "Movie not found" });
        res.json(results[0]);
    });
};

// === CÁC HÀM CHO ADMIN ===

exports.createMovie = (req, res) => {
    // Lấy tất cả dữ liệu từ body, bao gồm cả classification
    const newMovieData = req.body;
    Movie.create(newMovieData, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Movie created successfully", movieId: result.insertId });
    });
};

exports.updateMovie = (req, res) => {
    const id = req.params.id;
    // Lấy tất cả dữ liệu từ body, bao gồm cả classification
    const updateData = req.body;
    Movie.update(id, updateData, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Movie not found" });
        res.json({ message: "Movie updated successfully" });
    });
};

exports.deleteMovie = (req, res) => {
    const id = req.params.id;
    Movie.remove(id, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0) return res.status(404).json({ message: "Movie not found" });
        res.json({ message: "Movie deleted successfully" });
    });
};