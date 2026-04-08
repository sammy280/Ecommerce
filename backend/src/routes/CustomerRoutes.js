const express = require('express');
const router = express.Router();

const CustomerControllers = require('../controllers/CustomerControllers');

router.get('/', CustomerControllers.getAllCustomers);
router.get('/:id/products', CustomerControllers.getCustomerWithProducts);
router.post('/', CustomerControllers.createCustomer);
router.put('/:id', CustomerControllers.updateCustomer);
router.delete('/:id', CustomerControllers.deleteCustomer);

module.exports = router;