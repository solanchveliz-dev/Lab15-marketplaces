# frontend-marketplace

Frontend del **Mini Marketplace TechMarket** (Laboratorio 15 + Tarea) — Next.js 16, TypeScript, Tailwind CSS, App Router. Tema claro, filtro por categorías, catálogo con filtros, carrito local y panel de administración.

## Ejecutar en local

```bash
npm install
cp .env.example .env.local     # NEXT_PUBLIC_API_URL=http://localhost:3001/api
npm run dev                    # http://localhost:3000
```

Requiere el backend (`backend-marketplace`) corriendo.

## Rutas y roles (src/proxy.ts)

| Rol | Páginas |
|---|---|
| CUSTOMER | /, /products/[id] (y complementarias /products, /cart) |
| ADMIN | /, /products/[id], /admin (y complementarias /products, /cart) |

- Visitante sin sesión → puede ver la landing `/`; el resto redirige a `/login`
- CUSTOMER que entra a `/admin` → redirige a `/?denied=1` (aviso de permisos)

El JWT del backend se guarda en la cookie `token`; el proxy lo lee para validar el rol y
todas las peticiones al backend envían `Authorization: Bearer <token>`.

## Credenciales de prueba

| Rol | Email | Contraseña |
|---|---|---|
| ADMIN | admin@marketplace.com | Admin123* |
| CUSTOMER | cliente@marketplace.com | Cliente123* |

## Despliegue en Vercel

1. Add New → Project → importar este repositorio (framework: Next.js).
2. Environment Variables: `NEXT_PUBLIC_API_URL=https://<tu-backend>.onrender.com/api`
3. Deploy. Luego copiar el dominio `https://<tu-app>.vercel.app` a la variable
   `FRONTEND_URL` del backend en Render (CORS) y redeploy del backend.
