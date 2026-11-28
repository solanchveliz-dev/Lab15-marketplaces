const { Op } = require('sequelize');
const { Product, Category } = require('../models');

const includeCategory = [{ model: Category, as: 'category', attributes: ['id', 'nombre'] }];

// Verifica que la categoría exista (si se envió)
const categoryExists = async (categoryId) => {
  if (categoryId === undefined || categoryId === null || categoryId === '') return true;
  return !!(await Category.findByPk(categoryId));
};

exports.getAllProducts = async (req, res) => {
  try {
    const { categoryId, q, minPrice, maxPrice, sort } = req.query;
    const where = {};

    // ?categoryId=1  o  ?categoryId=1,3,5
    if (categoryId) {
      const ids = String(categoryId).split(',').map(Number).filter(Boolean);
      if (ids.length) where.categoryId = { [Op.in]: ids };
    }

    // ?q=texto  (busca en nombre y descripción)
    if (q) {
      where[Op.or] = [
        { nombre: { [Op.like]: `%${q}%` } },
        { descripcion: { [Op.like]: `%${q}%` } }
      ];
    }

    // ?minPrice=100&maxPrice=500
    if (minPrice || maxPrice) {
      where.precio = {};
      if (minPrice) where.precio[Op.gte] = Number(minPrice);
      if (maxPrice) where.precio[Op.lte] = Number(maxPrice);
    }

    // ?sort=recent | price_asc | price_desc | name
    const orders = {
      recent: [['createdAt', 'DESC']],
      price_asc: [['precio', 'ASC']],
      price_desc: [['precio', 'DESC']],
      name: [['nombre', 'ASC']]
    };

    const products = await Product.findAll({
      where,
      include: includeCategory,
      order: orders[sort] || [['id', 'ASC']]
    });
    res.json({
      success: true,
      message: 'Productos obtenidos correctamente',
      data: products
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener productos',
      data: null
    });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: includeCategory });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    res.json({
      success: true,
      message: 'Producto obtenido correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al obtener producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al obtener producto',
      data: null
    });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, categoryId, imageUrl } = req.body || {};

    if (!nombre || !precio) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y precio son requeridos',
        data: null
      });
    }

    if (precio <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor a 0',
        data: null
      });
    }

    if (!(await categoryExists(categoryId))) {
      return res.status(400).json({
        success: false,
        message: 'La categoría no existe',
        data: null
      });
    }

    const created = await Product.create({
      nombre,
      precio,
      descripcion,
      categoryId: categoryId || null,
      imageUrl: imageUrl || null
    });
    const product = await Product.findByPk(created.id, { include: includeCategory });

    res.status(201).json({
      success: true,
      message: 'Producto creado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al crear producto',
      data: null
    });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { nombre, precio, descripcion, categoryId, imageUrl } = req.body || {};
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    if (precio && precio <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El precio debe ser mayor a 0',
        data: null
      });
    }

    if (!(await categoryExists(categoryId))) {
      return res.status(400).json({
        success: false,
        message: 'La categoría no existe',
        data: null
      });
    }

    await product.update({
      nombre,
      precio,
      descripcion,
      categoryId: categoryId === undefined ? product.categoryId : (categoryId || null),
      imageUrl: imageUrl === undefined ? product.imageUrl : (imageUrl || null)
    });
    await product.reload({ include: includeCategory });

    res.json({
      success: true,
      message: 'Producto actualizado correctamente',
      data: product
    });
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar producto',
      data: null
    });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Producto no encontrado',
        data: null
      });
    }

    await product.destroy();

    res.json({
      success: true,
      message: 'Producto eliminado correctamente',
      data: null
    });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar producto',
      data: null
    });
  }
};
