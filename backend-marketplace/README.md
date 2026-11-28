# backend-marketplace

API REST (Node.js + Express 5 + Sequelize + MySQL en Railway) del Mini Marketplace — Laboratorio 15.

```bash
npm install
cp .env.example .env   # completar con las credenciales de Railway
npm run dev            # http://localhost:3001
```

Luego ejecutar `database/seed-products.sql` en Railway para cargar datos de prueba.

| Método | Ruta |
|---|---|
| GET | /api/products |
| GET | /api/products/:id |
| POST | /api/products |
| PUT | /api/products/:id |
| DELETE | /api/products/:id |
