import { TOKEN_COOKIE } from '@/lib/api';
import { decodeToken } from '@/lib/jwt';

// Helpers de sesión para componentes de cliente ('use client')

export function setSession(token: string) {
  const payload = decodeToken(token);
  const maxAge = payload ? Math.max(0, payload.exp - Math.floor(Date.now() / 1000)) : 86400;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${TOKEN_COOKIE}=${token}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

export function clearSession() {
  document.cookie = `${TOKEN_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function getClientToken(): string | null {
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${TOKEN_COOKIE}=`));
  return match ? match.split('=')[1] : null;
}
