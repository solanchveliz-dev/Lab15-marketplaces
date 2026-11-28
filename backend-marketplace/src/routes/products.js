const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth');

// Lectura ("/" y "/products/[id]" del frontend): CUSTOMER y ADMIN
router.get('/', verifyToken, authorizeRoles('CUSTOMER', 'ADMIN'), productController.getAllProducts);
router.get('/:id', verifyToken, authorizeRoles('CUSTOMER', 'ADMIN'), productController.getProductById);

// Escritura ("/admin" del frontend): solo ADMIN
router.post('/', verifyToken, authorizeRoles('ADMIN'), productController.createProduct);
router.put('/:id', verifyToken, authorizeRoles('ADMIN'), productController.updateProduct);
router.delete('/:id', verifyToken, authorizeRoles('ADMIN'), productController.deleteProduct);

module.exports = router;
