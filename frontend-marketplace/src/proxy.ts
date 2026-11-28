import { NextResponse, type NextRequest } from 'next/server';
import { decodeToken } from '@/lib/jwt';
import { TOKEN_COOKIE } from '@/lib/api';
import type { Role } from '@/types/auth';

// Matriz de acceso por rol (requerimiento de la tarea)
//  | Rol      | Páginas                              |
//  | CUSTOMER | "/", "/products/[id]"                |
//  | ADMIN    | "/", "/products/[id]", "/admin"      |
// Páginas complementarias (/products, /cart) tienen el mismo acceso que "/".
// Sin sesión solo se puede entrar a /login y /register.
const ROUTE_RULES: { match: (path: string) => boolean; roles: Role[] }[] = [
  { match: (p) => p === '/admin' || p.startsWith('/admin/'), roles: ['ADMIN'] },
  { match: (p) => p === '/', roles: ['CUSTOMER', 'ADMIN'] },
  { match: (p) => p.startsWith('/products/'), roles: ['CUSTOMER', 'ADMIN'] },
  { match: (p) => p === '/products' || p === '/cart', roles: ['CUSTOMER', 'ADMIN'] },
];

const AUTH_PAGES = ['/login', '/register'];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const user = decodeToken(request.cookies.get(TOKEN_COOKIE)?.value);

  // Usuario con sesión que entra a login/registro -> inicio
  if (AUTH_PAGES.includes(pathname)) {
    return user ? NextResponse.redirect(new URL('/', request.url)) : NextResponse.next();
  }

  const rule = ROUTE_RULES.find((r) => r.match(pathname));
  if (!rule) return NextResponse.next();

  // Sin sesión -> login (recordando a dónde quería ir)
  if (!user) {
    const loginUrl = new URL('/login', request.url);
    if (pathname !== '/') loginUrl.searchParams.set('from', pathname + search);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(TOKEN_COOKIE);
    return response;
  }

  // Rol sin permiso (CUSTOMER en /admin) -> inicio con aviso
  if (!rule.roles.includes(user.role)) {
    return NextResponse.redirect(new URL('/?denied=1', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/products/:path*', '/cart', '/admin/:path*', '/login', '/register'],
};
