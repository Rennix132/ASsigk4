const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');
// ВАЖНО: Деструктуризация middleware
const { protect, authorizeAdmin } = require('../middleware/auth'); 

// Публичные маршруты
router.get('/', propertyController.getAllProperties);
router.get('/:id', propertyController.getPropertyById); 

// Защищенные маршруты (без скобок у функций!)
router.post('/', protect, authorizeAdmin, propertyController.createProperty);
router.put('/:id', protect, authorizeAdmin, propertyController.updateProperty);
router.delete('/:id', protect, authorizeAdmin, propertyController.deleteProperty);

module.exports = router;