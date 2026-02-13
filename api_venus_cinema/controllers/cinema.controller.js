// controllers/cinema.controller.js
const Cinema = require('../models/cinema.model');

exports.getAllCinemas = (req, res) => {
  Cinema.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

exports.getCinemaById = (req, res) => {
  const id = req.params.id;
  Cinema.getById(id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "Cinema not found" });
    res.json(results[0]);
  });
};