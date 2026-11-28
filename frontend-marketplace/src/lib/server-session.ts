import { cookies } from 'next/headers';
import { TOKEN_COOKIE } from '@/lib/api';
import { decodeToken } from '@/lib/jwt';

// Sesión para Server Components
export async function getServerSession() {
  const store = await cookies();
  const token = store.get(TOKEN_COOKIE)?.value ?? null;
  const user = decodeToken(token);
  return { token: user ? token : null, user };
}
