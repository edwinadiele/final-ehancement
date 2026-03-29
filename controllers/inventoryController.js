const inventoryModel = require('../models/inventory-model');

// Vehicle detail controller
async function getVehicleDetail(req, res, next) {
  const inv_id = req.params.id;
  try {
    const vehicle = await inventoryModel.getVehicleById(inv_id);
    if (!vehicle) return res.status(404).render('errors/error', { title: 'Not Found', message: 'Vehicle not found' });
    res.render('inventory/vehicle-detail', { title: `${vehicle.inv_make} ${vehicle.inv_model}`, vehicle });
  } catch (error) {
    next(error);
  }
}

// Search controller
async function searchVehicles(req, res, next) {
  const searchTerm = req.query.q || '';
  try {
    const vehicles = await inventoryModel.getVehiclesBySearch(searchTerm);
    res.render('inventory/search-results', { title: `Search Results for "${searchTerm}"`, vehicles, searchTerm });
  } catch (error) {
    next(error);
  }
}

module.exports = { getVehicleDetail, searchVehicles };