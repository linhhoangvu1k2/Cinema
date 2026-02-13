const express = require('express');
const router = express.Router();
const cinemaSystemController = require('../controllers/cinemaSystem.controller.js');

// GET all cinemas
router.get('/', cinemaSystemController.getAllCinemas);

// GET a single cinema by id
router.get('/:id', cinemaSystemController.getDetailById);

// POST a new cinema
router.post('/', cinemaSystemController.createCinema);

// PUT to update a cinema
router.put('/:id', cinemaSystemController.updateCinema);

// DELETE a cinema
router.delete('/:id', cinemaSystemController.deleteCinema);

module.exports = router;
