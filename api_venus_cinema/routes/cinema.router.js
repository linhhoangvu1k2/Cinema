// routes/cinema.router.js
const express = require('express');
const router = express.Router();
const cinemaController = require('../controllers/cinema.controller');

// GET /api/cinemas
router.get('/', cinemaController.getAllCinemas);

// GET /api/cinemas/:id
router.get('/:id', cinemaController.getCinemaById);

module.exports = router;