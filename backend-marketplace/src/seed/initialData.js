const bcrypt = require('bcryptjs');
const { Role, User, Category, Product } = require('../models');

const CATEGORIES = [
  { nombre: 'Computadoras', descripcion: 'Laptops, monitores y almacenamiento' },
  { nombre: 'Periféricos', descripcion: 'Mouse, teclados y webcams' },
  { nombre: 'Audio', descripcion: 'Audífonos y parlantes' },
  { nombre: 'Celulares', descripcion: 'Smartphones' },
  { nombre: 'Wearables', descripcion: 'Relojes y pulseras inteligentes' }
];

const img = (text) => `https://placehold.co/600x400/e5e7eb/111827?text=${encodeURIComponent(text)}`;

const PRODUCTS = [
  ['Laptop Lenovo IdeaPad 3', 2499.90, 'Laptop 15.6" Ryzen 5, 8GB RAM, 512GB SSD', 'Computadoras'],
  ['Mouse Logitech M185', 49.90, 'Mouse inalámbrico compacto', 'Periféricos'],
  ['Teclado Redragon Kumara', 159.90, 'Teclado mecánico TKL retroiluminado', 'Periféricos'],
  ['Monitor LG 24"', 599.00, 'Monitor IPS Full HD 75Hz', 'Computadoras'],
  ['Audífonos Sony WH-CH520', 229.00, 'Audífonos Bluetooth con 50h de batería', 'Audio'],
  ['Smartphone Samsung Galaxy A15', 749.00, 'Pantalla 6.5", 128GB', 'Celulares'],
  ['Smartwatch Xiaomi Mi Band 8', 179.90, 'Pulsera inteligente con monitoreo de salud', 'Wearables'],
  ['Disco SSD Kingston 1TB', 289.90, 'SSD NVMe M.2 PCIe 4.0', 'Computadoras'],
  ['Webcam Logitech C920', 329.00, 'Cámara web Full HD 1080p', 'Periféricos'],
  ['Parlante JBL Flip 6', 499.00, 'Parlante portátil resistente al agua', 'Audio']
];

// Crea (si no existen) roles, usuarios por defecto, categorías y productos de ejemplo.
// Es idempotente: se puede ejecutar en cada arranque.
const seedInitialData = async () => {
  const [adminRole] = await Role.findOrCreate({ where: { nombre: 'ADMIN' } });
  const [customerRole] = await Role.findOrCreate({ where: { nombre: 'CUSTOMER' } });

  const defaultUsers = [
    {
      nombre: 'Administrador',
      email: process.env.ADMIN_EMAIL || 'admin@marketplace.com',
      password: process.env.ADMIN_PASSWORD || 'Admin123*',
      roleId: adminRole.id
    },
    {
      nombre: 'Cliente Demo',
      email: process.env.CUSTOMER_EMAIL || 'cliente@marketplace.com',
      password: process.env.CUSTOMER_PASSWORD || 'Cliente123*',
      roleId: customerRole.id
    }
  ];

  for (const u of defaultUsers) {
    const exists = await User.findOne({ where: { email: u.email } });
    if (!exists) {
      await User.create({ ...u, password: await bcrypt.hash(u.password, 10) });
    }
  }

  const categoryIds = {};
  for (const c of CATEGORIES) {
    const [category] = await Category.findOrCreate({
      where: { nombre: c.nombre },
      defaults: c
    });
    categoryIds[c.nombre] = category.id;
  }

  for (const [nombre, precio, descripcion, categoria] of PRODUCTS) {
    const product = await Product.findOne({ where: { nombre } });
    if (!product) {
      await Product.create({
        nombre,
        precio,
        descripcion,
        categoryId: categoryIds[categoria],
        imageUrl: img(nombre)
      });
    } else if (!product.categoryId || !product.imageUrl) {
      // Completa los productos que vienen del script SQL del laboratorio
      await product.update({
        categoryId: product.categoryId || categoryIds[categoria],
        imageUrl: product.imageUrl || img(nombre)
      });
    }
  }

  console.log('Datos iniciales verificados (roles, usuarios, categorías)');
};

module.exports = seedInitialData;
