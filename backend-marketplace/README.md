# backend-marketplace

API REST del **Mini Marketplace TechMarket** (Laboratorio 15 + Tarea) — Node.js, Express 5, Sequelize, MySQL (Aiven, SSL), JWT.

## Ejecutar en local

```bash
npm install
cp .env.example .env     # completar credenciales de MySQL (Aiven) y JWT_SECRET
npm run dev              # http://localhost:3001
```

Al arrancar se sincronizan las tablas (`products`, `roles`, `users`, `categories`) y se crean
automáticamente los roles, las categorías y dos usuarios de prueba:

| Rol | Email | Contraseña |
|---|---|---|
| ADMIN | admin@marketplace.com | Admin123* |
| CUSTOMER | cliente@marketplace.com | Cliente123* |

(Se pueden cambiar con `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CUSTOMER_EMAIL`, `CUSTOMER_PASSWORD`.)

## Endpoints

| Método | Ruta | Acceso |
|---|---|---|
| POST | /api/auth/register | Público (crea CUSTOMER) |
| POST | /api/auth/login | Público |
| GET | /api/auth/me | Autenticado |
| GET | /api/products?categoryId=1,2&q=&minPrice=&maxPrice=&sort=recent\|price_asc\|price_desc\|name | CUSTOMER, ADMIN |
| GET | /api/products/:id | CUSTOMER, ADMIN |
| POST / PUT / DELETE | /api/products(/:id) | ADMIN |
| GET | /api/categories (incluye productCount) | Público |
| POST / PUT / DELETE | /api/categories(/:id) | ADMIN |

Header requerido: `Authorization: Bearer <token>`

## Despliegue en Render

1. New → Web Service → conectar este repositorio.
2. Runtime **Node**, Build Command `npm install`, Start Command `npm start`.
3. Environment: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` (los de Aiven) + `DB_SSL=true`,
   `JWT_SECRET`, `JWT_EXPIRES_IN=1d`, `FRONTEND_URL=https://<tu-app>.vercel.app`.
4. Render asigna el puerto en `PORT` automáticamente.

## CORS

Se permiten `http://localhost:3000` y los dominios de `FRONTEND_URL` (separados por coma, sin `/` final).
