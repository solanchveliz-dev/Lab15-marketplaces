# Lab 15 – Mini Marketplace: guía de pasos, capturas y entrega

## Repositorio

https://github.com/solanchveliz-dev/Lab15-marketplaces  (un solo repo con 2 carpetas)

```bash
git clone https://github.com/solanchveliz-dev/Lab15-marketplaces.git
cd Lab15-marketplaces
```

El tag `laboratorio` marca dónde termina el laboratorio y empieza la tarea.

---|---|
| Backend (Node + Express + Sequelize) | `backend-marketplace` |
| Frontend (Next.js) | `frontend-marketplace` |

Cada carpeta ya es un repositorio git con commits progresivos y un tag `laboratorio`
que marca dónde termina el laboratorio y empieza la tarea.

```bash
# en cada carpeta (crea antes el repo vacío en GitHub, sin README)
git remote add origin https://github.com/TU_USUARIO/backend-marketplace.git
git push -u origin main --tags
```

(Opcional) Los commits están a nombre de "Estudiante". Para ponerlos a tu nombre ANTES del push:

```bash
git filter-branch -f --env-filter '
export GIT_AUTHOR_NAME="Tu Nombre"; export GIT_AUTHOR_EMAIL="tu@correo.com"
export GIT_COMMITTER_NAME="Tu Nombre"; export GIT_COMMITTER_EMAIL="tu@correo.com"
' --tag-name-filter cat -- --all
```

---

## PARTE A – LABORATORIO (usa la versión del tag `laboratorio`)

```bash
git checkout laboratorio      # desde la raíz del repo
```

### Parte 1 – Base de datos
- **Figura 1.** Versión de Node.js y npm instaladas (`node -v`, `npm -v`)
- **Figura 2.** Creación del proyecto de base de datos MySQL en Railway
- **Figura 3.** Credenciales y cadena de conexión de MySQL en Railway

### Parte 2 – Backend
1. Crear `.env` copiando `.env.example` y poner los datos de Railway (pestaña *Variables*, usar host/puerto **públicos**: `MYSQLHOST` público tipo `xxx.proxy.rlwy.net` y su puerto).
2. `npm install`
3. `npm run dev`
4. Ejecutar `database/seed-products.sql` en Railway (Database → Data/Query).

- **Figura 4.** Estructura del proyecto backend-marketplace
- **Figura 5.** Instalación de dependencias del backend (`npm install`)
- **Figura 6. Ejecución del backend con `npm run dev`: conexión a la base de datos, modelos sincronizados y servidor corriendo en http://localhost:3001**  ← 1er `npm run dev`
- **Figura 7.** Tabla `products` en Railway con los datos de prueba insertados
- **Figura 8.** Prueba del endpoint GET /api/products
- **Figura 9.** Prueba del endpoint GET /api/products/5
- **Figura 10.** Prueba del endpoint POST /api/products (crear producto)
- **Figura 11.** Prueba del endpoint PUT /api/products/7 (actualizar producto)
- **Figura 12.** Prueba del endpoint DELETE /api/products/6 (eliminar producto)

### Parte 3 – Frontend (deja el backend corriendo en otra terminal)
1. `npm install`
2. Crear `.env.local` con `NEXT_PUBLIC_API_URL=http://localhost:3001/api`
3. `npm run dev`

- **Figura 13.** Configuración del proyecto con `create-next-app` (TypeScript, ESLint, Tailwind, src/, App Router, Turbopack)
  *(si te piden esta captura, ejecuta `npx create-next-app@latest prueba` en otra carpeta solo para la foto)*
- **Figura 14. Ejecución del frontend con `npm run dev`: servidor Next.js corriendo en http://localhost:3000**  ← 2do `npm run dev`
- **Figura 15.** Página principal con el listado de productos (http://localhost:3000)
- **Figura 16.** Página de detalle de un producto (http://localhost:3000/products/1)
- **Figura 17.** Página de administración de productos (http://localhost:3000/admin)
- **Figura 18.** Creación / edición de un producto desde el panel de administración

---

## PARTE B – TAREA (versión final, diseño TechMarket)

```bash
git checkout main
cd backend-marketplace && npm install
cd ../frontend-marketplace && npm install
```

Base de datos: **MySQL en Aiven** (Railway quedó bloqueado por el plan gratuito).
En el `.env` del backend deben estar además:

```
DB_SSL=true
JWT_SECRET=una_frase_secreta_larga
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:3000
```

> En la red de Tecsup el puerto de Aiven está bloqueado: usar datos del celular u otra red.

Al arrancar, el backend crea las tablas `roles`, `users`, `categories`, las columnas
`categoryId` e `imageUrl` en `products`, 6 categorías y estos usuarios:

| Rol | Email | Contraseña |
|---|---|---|
| ADMIN | admin@marketplace.com | Admin123* |
| CUSTOMER | cliente@marketplace.com | Cliente123* |

### Capturas de la tarea
- **Figura 19.** Backend de la tarea ejecutándose (`npm run dev`) – datos iniciales verificados
- **Figura 20.** Landing pública de TechMarket (hero, beneficios y categorías)
- **Figura 21.** Página de registro de usuario (/register)
- **Figura 22.** Página de inicio de sesión (/login)
- **Figura 23.** Catálogo como CUSTOMER (/products) con filtros por categoría, precio y orden
- **Figura 24.** Filtro aplicado por una categoría (ej. Audio)
- **Figura 25.** Detalle de producto con imagen, categoría y agregar al carrito
- **Figura 26.** Carrito de compras
- **Figura 27.** CUSTOMER intentando entrar a /admin → redirigido con aviso "No tienes permisos"
- **Figura 28.** Usuario sin sesión que entra a /products → redirigido al login
- **Figura 29.** Panel /admin como ADMIN (sidebar y tabla de productos)
- **Figura 30.** Modal "Nuevo producto" con categoría y URL de imagen
- **Figura 31.** Gestión de categorías en el panel admin
- **Figura 32.** Postman: endpoint protegido sin token (401) y POST con token de CUSTOMER (403)
- **Figura 33.** Backend desplegado en Render (estado *Live*) y variables de entorno
- **Figura 34.** Frontend desplegado en Vercel
- **Figura 35.** Aplicación funcionando en producción (dominio vercel.app)

### Despliegue
**Render (backend):** New → Web Service → repo `Lab15-marketplaces` → **Root Directory `backend-marketplace`** →
Build `npm install`, Start `npm start`.
Variables: `DB_HOST DB_PORT DB_NAME DB_USER DB_PASSWORD DB_SSL=true JWT_SECRET JWT_EXPIRES_IN=1d FRONTEND_URL`.

**Vercel (frontend):** Add New → Project → repo `Lab15-marketplaces` → **Root Directory `frontend-marketplace`** →
variable `NEXT_PUBLIC_API_URL=https://TU-BACKEND.onrender.com/api` → Deploy.

**CORS:** copia el dominio `https://TU-APP.vercel.app` (sin `/` final) en `FRONTEND_URL` de Render y
haz *Manual Deploy* del backend.

> Render gratis "duerme" el servicio: la primera carga puede tardar ~50 s.

---

## Conclusiones (sugeridas, adáptalas con tu experiencia)
1. Separar backend (Express + Sequelize) y frontend (Next.js) permitió desarrollar, probar y desplegar cada capa de forma independiente, comunicándolas solo mediante una API REST con un formato de respuesta uniforme (`success`, `message`, `data`).
2. El ORM Sequelize con `sync({ alter: true })` simplificó la creación y evolución de tablas (products, users, roles, categories), aunque en producción conviene reemplazarlo por migraciones para tener control de los cambios.
3. La seguridad debe validarse en el backend: el proxy/middleware de Next.js mejora la experiencia redirigiendo según el rol, pero quien realmente protege los datos es el JWT verificado en cada endpoint con `verifyToken` y `authorizeRoles`.
4. Se presentaron problemas de infraestructura: Railway bloqueó la cuenta gratuita y la red del instituto bloqueaba el puerto de MySQL (ETIMEDOUT). Se resolvió migrando la base a Aiven con conexión SSL (`DB_SSL`) y probando desde otra red; además, CORS se configuró permitiendo solo el dominio de Vercel en `FRONTEND_URL`.
5. Trabajar con commits progresivos y un tag `laboratorio` facilitó volver a una versión estable y documentar la evolución del proyecto; como mejora quedaría agregar paginación, subida real de imágenes y pruebas automatizadas.
