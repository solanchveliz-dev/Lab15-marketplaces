# Tarea – Lab 15: Mini Marketplace TechMarket

## ✅ Cumplimiento de requerimientos

| # | Requerimiento | Dónde está |
|---|---|---|
| 1 | **Tabla de usuarios y roles** (backend) | `backend-marketplace/src/models/User.js`, `Role.js` → tablas `users` y `roles` |
| 1 | **Validación de rutas según rol** (backend) | `src/middlewares/auth.js` (`verifyToken`, `authorizeRoles`). Productos: lectura CUSTOMER/ADMIN, escritura solo ADMIN |
| 1 | **Páginas de inicio de sesión y registro** (frontend) | `/login` y `/register` (`src/components/AuthForm.tsx`) |
| 1 | **Middleware de rutas según la matriz** (frontend) | `src/proxy.ts` (en Next.js 16 el middleware se llama *proxy*) |
| 2 | **Tabla Categories** (backend) | `src/models/Category.js` → tabla `categories` |
| 2 | **Campos CategoryId e ImageUrl en Products** | `src/models/Product.js` (`categoryId`, `imageUrl`) |
| 2 | **Filtro por categorías** (frontend) | Inicio `/` (círculos de categorías) y `/products` (filtros) |
| 3 | **Backend en Render** | `render.yaml` + pasos abajo |
| 3 | **Frontend en Vercel** | pasos abajo (Root Directory `frontend-marketplace`) |
| 4 | **CORS con dominio de Vercel** | `src/app.js` → variable `FRONTEND_URL` |

### Matriz de rutas (frontend – `src/proxy.ts`)

| Rol | Páginas |
|---|---|
| CUSTOMER | `/`, `/products/[id]` |
| ADMIN | `/`, `/products/[id]`, `/admin` |

- Visitante sin sesión: puede ver la landing `/` (productos y categorías); `/products/[id]`, `/products`, `/cart` y `/admin` redirigen a `/login`.
- CUSTOMER que entra a `/admin` → redirige a `/` con aviso "No tienes permisos".
- `/products` (catálogo) y `/cart` (carrito) son páginas complementarias para CUSTOMER y ADMIN.
- Backend: `GET /api/products` es público (landing); `GET /api/products/:id` requiere CUSTOMER o ADMIN; crear, editar y eliminar requiere ADMIN.

---

## 🚀 Despliegue

### 1) Backend en Render
1. https://render.com → entrar con GitHub.
2. **New → Web Service** → elegir el repo `Lab15-marketplaces`.
3. Configurar:
   - **Root Directory:** `backend-marketplace`
   - **Runtime:** Node · **Build Command:** `npm install` · **Start Command:** `npm start`
   - **Instance type:** Free
4. **Environment Variables:**
   ```
   DB_HOST=mysql-xxxx.aivencloud.com
   DB_PORT=20431
   DB_NAME=defaultdb
   DB_USER=avnadmin
   DB_PASSWORD=(contraseña de Aiven)
   DB_SSL=true
   JWT_SECRET=(una frase larga cualquiera)
   JWT_EXPIRES_IN=1d
   FRONTEND_URL=http://localhost:3000
   ```
5. **Create Web Service** y esperar el estado **Live**.
6. Probar en el navegador: `https://TU-BACKEND.onrender.com/` → `{"message":"API E-commerce funcionando"}`

> Alternativa: **New → Blueprint** usa el archivo `render.yaml` de la raíz.

### 2) Frontend en Vercel
1. https://vercel.com → entrar con GitHub → **Add New → Project** → importar `Lab15-marketplaces`.
2. **Root Directory:** `frontend-marketplace` (Framework: Next.js, se detecta solo).
3. **Environment Variables:**
   ```
   NEXT_PUBLIC_API_URL=https://TU-BACKEND.onrender.com/api
   ```
4. **Deploy** → copiar el dominio, ej. `https://lab15-marketplaces.vercel.app`

### 3) CORS
1. En Render → servicio → **Environment** → editar:
   ```
   FRONTEND_URL=https://lab15-marketplaces.vercel.app,http://localhost:3000
   ```
   (sin `/` al final; varios dominios separados por coma)
2. **Save Changes** (Render redepliega solo).

> El plan gratis de Render "duerme" el servicio: la primera carga tarda ~50 s.

---

## 📸 Capturas de la tarea

- **Figura 19.** Backend de la tarea ejecutándose (`npm run dev`) – datos iniciales verificados
- **Figura 20.** Tablas `users`, `roles` y `categories` (y columnas `categoryId`, `imageUrl` en `products`)
- **Figura 21.** Página de registro (/register)
- **Figura 22.** Página de inicio de sesión (/login)
- **Figura 23.** Landing (/) para visitante y como CUSTOMER: hero, categorías y productos en tendencia
- **Figura 24.** Filtro por categoría aplicado en el inicio
- **Figura 25.** Catálogo /products con filtros por categoría, precio y orden
- **Figura 26.** Detalle de producto (/products/[id])
- **Figura 27.** CUSTOMER intentando entrar a /admin → redirigido con aviso
- **Figura 28.** Visitante sin sesión que abre un producto (/products/[id]) → redirigido a /login
- **Figura 29.** Panel /admin como ADMIN (tabla de productos)
- **Figura 30.** Modal "Nuevo producto" con categoría y URL de imagen
- **Figura 31.** Gestión de categorías en el panel admin
- **Figura 32.** Postman: GET /api/products/1 sin token → 401; POST con token de CUSTOMER → 403
- **Figura 33.** Backend desplegado en Render (Live) y variables de entorno
- **Figura 34.** Frontend desplegado en Vercel
- **Figura 35.** Variable `FRONTEND_URL` (CORS) en Render con el dominio de Vercel
- **Figura 36.** Aplicación funcionando en producción (dominio vercel.app)

---

## 🔗 Datos para el informe

- **Repositorio (backend y frontend):** https://github.com/solanchveliz-dev/Lab15-marketplaces
  - Backend: https://github.com/solanchveliz-dev/Lab15-marketplaces/tree/main/backend-marketplace
  - Frontend: https://github.com/solanchveliz-dev/Lab15-marketplaces/tree/main/frontend-marketplace
- **Aplicación en Vercel:** https://________.vercel.app
- **Credenciales CUSTOMER:** `cliente@marketplace.com` / `Cliente123*`
- **Credenciales ADMIN:** `admin@marketplace.com` / `Admin123*`

---

## 📝 Conclusiones

1. Integrar un backend en Node.js/Express con un frontend en Next.js mediante una API REST con respuestas uniformes (`success`, `message`, `data`) permitió desarrollar, probar con Postman y desplegar cada capa de forma independiente.
2. La seguridad se implementó en dos niveles: el backend valida el JWT y el rol en cada endpoint (`verifyToken`, `authorizeRoles`) y el *proxy* de Next.js redirige según la matriz de roles; la protección real está en el backend, porque el frontend puede ser manipulado.
3. Sequelize con `sync({ alter: true })` facilitó crear las tablas `users`, `roles` y `categories` y agregar `categoryId` e `imageUrl` a `products` sin perder los datos del laboratorio; sin embargo, en un proyecto real convendría usar migraciones para controlar los cambios del esquema.
4. Hubo problemas de infraestructura: Railway bloqueó la cuenta gratuita y la red del instituto bloqueaba el puerto de MySQL (`ETIMEDOUT`). Se resolvió migrando la base de datos a Aiven con conexión SSL (`DB_SSL`) y probando desde otra red, lo que mostró la importancia de las variables de entorno.
5. El despliegue en Render y Vercel exigió configurar correctamente `NEXT_PUBLIC_API_URL` y la lista blanca de CORS (`FRONTEND_URL`); como mejora quedaría implementar pagos reales, subida de imágenes a un almacenamiento propio y pruebas automatizadas.
