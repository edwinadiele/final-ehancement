const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

// Vehicle detail page
router.get('/detail/:id', inventoryController.getVehicleDetail);

// Search page
router.get('/search', inventoryController.searchVehicles);

// Trigger 500 error
router.get('/trigger-error', (req, res, next) => {
  next(new Error('Intentional 500 Error'));
});

module.exports = router;