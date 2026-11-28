-- (Opcional) Referencia SQL de la tarea. El backend ya crea todo esto
-- automáticamente al arrancar (src/seed/initialData.js), incluyendo los
-- usuarios con contraseña cifrada con bcrypt.
INSERT IGNORE INTO roles (nombre, createdAt, updatedAt) VALUES
('ADMIN', NOW(), NOW()), ('CUSTOMER', NOW(), NOW());

INSERT IGNORE INTO categories (nombre, descripcion, createdAt, updatedAt) VALUES
('Computadoras', 'Laptops, monitores y almacenamiento', NOW(), NOW()),
('Periféricos', 'Mouse, teclados y webcams', NOW(), NOW()),
('Audio', 'Audífonos y parlantes', NOW(), NOW()),
('Celulares', 'Smartphones', NOW(), NOW()),
('Wearables', 'Relojes y pulseras inteligentes', NOW(), NOW());
