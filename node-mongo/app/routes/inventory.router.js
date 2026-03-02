module.exports = function(app) {
  const inventoryController = require('../controllers/inventory.controller.js');

  app.post('/api/inventory', inventoryController.createInventory);
  app.get('/api/inventory/:id', inventoryController.getInventory);
  app.get('/api/inventories', inventoryController.listInventories);
  app.put('/api/inventory', inventoryController.updateInventory);
  app.delete('/api/inventory/:id', inventoryController.deleteInventory);
};
