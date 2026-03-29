const pool = require('../database/connection');

async function getVehicleById(id) {
  const sql = 'SELECT * FROM inventory WHERE inv_id = ?';
  const [rows] = await pool.execute(sql, [id]);
  return rows[0];
}

async function getVehiclesBySearch(searchTerm) {
  const sql = 'SELECT * FROM inventory WHERE inv_make LIKE ? OR inv_model LIKE ? OR inv_year LIKE ?';
  const [rows] = await pool.execute(sql, [`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`]);
  return rows;
}

module.exports = { getVehicleById, getVehiclesBySearch };