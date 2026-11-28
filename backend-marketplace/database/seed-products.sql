-- Datos de prueba para el laboratorio (ejecutar en Railway > MySQL > Query
-- DESPUÉS de correr "npm run dev" una vez, para que exista la tabla products)
INSERT INTO products (nombre, precio, descripcion, createdAt, updatedAt) VALUES
('Laptop Lenovo IdeaPad 3', 2499.90, 'Laptop 15.6" Ryzen 5, 8GB RAM, 512GB SSD', NOW(), NOW()),
('Mouse Logitech M185', 49.90, 'Mouse inalámbrico compacto', NOW(), NOW()),
('Teclado Redragon Kumara', 159.90, 'Teclado mecánico TKL retroiluminado', NOW(), NOW()),
('Monitor LG 24"', 599.00, 'Monitor IPS Full HD 75Hz', NOW(), NOW()),
('Audífonos Sony WH-CH520', 229.00, 'Audífonos Bluetooth con 50h de batería', NOW(), NOW()),
('Smartphone Samsung Galaxy A15', 749.00, 'Pantalla 6.5", 128GB', NOW(), NOW()),
('Smartwatch Xiaomi Mi Band 8', 179.90, 'Pulsera inteligente con monitoreo de salud', NOW(), NOW()),
('Disco SSD Kingston 1TB', 289.90, 'SSD NVMe M.2 PCIe 4.0', NOW(), NOW()),
('Webcam Logitech C920', 329.00, 'Cámara web Full HD 1080p', NOW(), NOW()),
('Parlante JBL Flip 6', 499.00, 'Parlante portátil resistente al agua', NOW(), NOW());
