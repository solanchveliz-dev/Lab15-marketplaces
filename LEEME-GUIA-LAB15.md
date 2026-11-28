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

## PARTE B – TAREA

Todo lo de la tarea (cumplimiento de cada requerimiento, despliegue en Render y Vercel,
CORS, lista de capturas, datos para el informe y conclusiones) está en **`ENTREGA-TAREA.md`**.

```bash
git checkout main
cd backend-marketplace && npm install && npm run dev
cd frontend-marketplace && npm install && npm run dev
```

En el `.env` del backend agregar:

```
DB_SSL=true
JWT_SECRET=una_frase_secreta_larga
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:3000
```

> En la red de Tecsup el puerto de Aiven está bloqueado: usar datos del celular u otra red.

---

## Conclusiones

Ver `ENTREGA-TAREA.md`.
