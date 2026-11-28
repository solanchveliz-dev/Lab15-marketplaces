const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth');

// Lectura: cualquier usuario autenticado (CUSTOMER o ADMIN)
router.get('/', verifyToken, authorizeRoles('CUSTOMER', 'ADMIN'), categoryController.getAllCategories);

// Escritura: solo ADMIN
router.post('/', verifyToken, authorizeRoles('ADMIN'), categoryController.createCategory);
router.put('/:id', verifyToken, authorizeRoles('ADMIN'), categoryController.updateCategory);
router.delete('/:id', verifyToken, authorizeRoles('ADMIN'), categoryController.deleteCategory);

module.exports = router;
