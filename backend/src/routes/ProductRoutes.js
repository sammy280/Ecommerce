const express = require('express');
const router = express.Router();

const ProductControllers = require('../controllers/ProductControllers');

router.get('/', ProductControllers.getAllProducts);
router.get('/category/:category', ProductControllers.getProductsByCategory);
router.post('/', ProductControllers.createProduct);
router.put('/:id', ProductControllers.updateProduct);
router.delete('/:id', ProductControllers.deleteProduct);

module.exports = router;