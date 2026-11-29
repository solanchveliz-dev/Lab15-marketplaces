const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth');

// Listado público: la página de inicio "/" se muestra a visitantes sin cuenta
router.get('/', productController.getAllProducts);

// Detalle ("/products/[id]" del frontend): solo CUSTOMER y ADMIN
router.get('/:id', verifyToken, authorizeRoles('CUSTOMER', 'ADMIN'), productController.getProductById);

// Escritura ("/admin" del frontend): solo ADMIN
router.post('/', verifyToken, authorizeRoles('ADMIN'), productController.createProduct);
router.put('/:id', verifyToken, authorizeRoles('ADMIN'), productController.updateProduct);
router.delete('/:id', verifyToken, authorizeRoles('ADMIN'), productController.deleteProduct);

module.exports = router;
