const express = require('express');
const router = express.Router();
const priceListController = require('../controllers/priceList.controller');

// GET all price lists
router.get('/', priceListController.getAllPriceLists);

// GET a single price list by id
router.get('/:id', priceListController.getPriceListById);

// POST a new price list
router.post('/', priceListController.createPriceList);

// PUT to update a price list
router.put('/:id', priceListController.updatePriceList);

// DELETE a price list
router.delete('/:id', priceListController.deletePriceList);

module.exports = router;
