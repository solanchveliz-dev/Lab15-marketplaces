-- (Opcional) Referencia SQL de la tarea. El backend ya crea todo esto
-- automáticamente al arrancar (src/seed/initialData.js), incluyendo los
-- usuarios con contraseña cifrada con bcrypt.
INSERT IGNORE INTO roles (nombre, createdAt, updatedAt) VALUES
('ADMIN', NOW(), NOW()), ('CUSTOMER', NOW(), NOW());

INSERT IGNORE INTO categories (nombre, descripcion, createdAt, updatedAt) VALUES
('Laptops', 'Portátiles para estudio, trabajo y gaming', NOW(), NOW()),
('Audio', 'Audífonos y parlantes', NOW(), NOW()),
('Wearables', 'Smartwatches y pulseras inteligentes', NOW(), NOW()),
('Accesorios', 'Mouse, monitores, webcams y almacenamiento', NOW(), NOW()),
('Gaming', 'Teclados, mandos y periféricos gamer', NOW(), NOW()),
('Celulares', 'Smartphones', NOW(), NOW());
