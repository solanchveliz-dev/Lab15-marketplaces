const bcrypt = require('bcryptjs');
const { Role, User, Category, Product } = require('../models');
const { imageFor } = require('./productImages');

const CATEGORIES = [
  { nombre: 'Laptops', descripcion: 'Portátiles para estudio, trabajo y gaming' },
  { nombre: 'Audio', descripcion: 'Audífonos y parlantes' },
  { nombre: 'Wearables', descripcion: 'Smartwatches y pulseras inteligentes' },
  { nombre: 'Accesorios', descripcion: 'Mouse, monitores, webcams y almacenamiento' },
  { nombre: 'Gaming', descripcion: 'Teclados, mandos y periféricos gamer' },
  { nombre: 'Celulares', descripcion: 'Smartphones' }
];

// Asigna categoría según palabras del nombre (sirve para los productos del laboratorio)
const KEYWORDS = [
  ['Laptops', /laptop|notebook|ideapad|macbook/i],
  ['Wearables', /smartwatch|band|watch|reloj/i],
  ['Audio', /aud[ií]fono|parlante|headphone|jbl|sony wh|buds/i],
  ['Gaming', /gamer|gaming|mando|control|redragon|teclado mec/i],
  ['Celulares', /smartphone|celular|galaxy|iphone|redmi/i],
  ['Accesorios', /mouse|monitor|webcam|ssd|disco|teclado|cable|hub/i]
];

// Placeholders antiguos que se reemplazan por la imagen real del producto
const OLD_PLACEHOLDER = 'placehold.co/';

const PRODUCTS = [
  ['Laptop Lenovo IdeaPad 3', 2499.90, 'Laptop 15.6" Ryzen 5, 8GB RAM, 512GB SSD'],
  ['Mouse Logitech M185', 49.90, 'Mouse inalámbrico compacto'],
  ['Teclado Redragon Kumara', 159.90, 'Teclado mecánico TKL retroiluminado'],
  ['Monitor LG 24"', 599.00, 'Monitor IPS Full HD 75Hz'],
  ['Audífonos Sony WH-CH520', 229.00, 'Audífonos Bluetooth con 50h de batería'],
  ['Smartphone Samsung Galaxy A15', 749.00, 'Pantalla 6.5", 128GB'],
  ['Disco SSD Kingston 1TB', 289.90, 'SSD NVMe M.2 PCIe 4.0'],
  ['Webcam Logitech C920', 329.00, 'Cámara web Full HD 1080p'],
  ['Parlante JBL Flip 6', 499.00, 'Parlante portátil resistente al agua'],
  ['JBL Tune 720BT', 299.90, 'Audífonos inalámbricos con sonido JBL Pure Bass'],
  ['Mando inalámbrico Xbox', 259.90, 'Control inalámbrico compatible con PC y consolas'],
  ['Mouse gamer Logitech G203', 99.90, 'Mouse gamer RGB de 8000 DPI']
];

const categoryFor = (nombre, ids) => {
  const match = KEYWORDS.find(([, regex]) => regex.test(nombre));
  return match ? ids[match[0]] : null;
};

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

  const ids = {};
  for (const c of CATEGORIES) {
    const [category] = await Category.findOrCreate({ where: { nombre: c.nombre }, defaults: c });
    ids[c.nombre] = category.id;
  }

  // Productos de ejemplo (solo los que no existan por nombre)
  for (const [nombre, precio, descripcion] of PRODUCTS) {
    const exists = await Product.findOne({ where: { nombre } });
    if (!exists) {
      await Product.create({
        nombre,
        precio,
        descripcion,
        categoryId: categoryFor(nombre, ids),
        imageUrl: imageFor(nombre)
      });
    }
  }

  // Completa categoría e imagen real de productos antiguos (p. ej. los del laboratorio)
  const products = await Product.findAll();
  for (const product of products) {
    const changes = {};
    if (!product.categoryId) changes.categoryId = categoryFor(product.nombre, ids);
    if (!product.imageUrl || product.imageUrl.includes(OLD_PLACEHOLDER)) {
      const url = imageFor(product.nombre);
      if (url) changes.imageUrl = url;
      else if (product.imageUrl) changes.imageUrl = null;
    }
    if (Object.keys(changes).length) await product.update(changes);
  }

  console.log('Datos iniciales verificados (roles, usuarios, categorías)');
};

module.exports = seedInitialData;
