import Link from 'next/link';
import { getServerSession } from '@/lib/server-session';
import LogoutButton from '@/components/LogoutButton';

export default async function Navbar() {
  const { user } = await getServerSession();

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            ProductStore
          </Link>
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <Link href="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Productos
                </Link>
                {user.role === 'ADMIN' && (
                  <Link href="/admin" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Admin
                  </Link>
                )}
                <span className="hidden sm:flex items-center gap-2 text-sm text-gray-700">
                  {user.nombre}
                  <span className="rounded-full bg-gray-900 px-2 py-0.5 text-xs font-medium text-white">
                    {user.role}
                  </span>
                </span>
                <LogoutButton />
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors">
                  Iniciar sesión
                </Link>
                <Link
                  href="/register"
                  className="text-sm px-3 py-1.5 rounded-md bg-gray-900 text-white hover:bg-gray-800 transition-colors"
                >
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
