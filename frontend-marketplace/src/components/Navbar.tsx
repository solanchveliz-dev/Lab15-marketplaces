import Link from 'next/link';
import { getServerSession } from '@/lib/server-session';
import Logo from '@/components/Logo';
import NavLinks from '@/components/NavLinks';
import CartLink from '@/components/CartLink';
import LogoutButton from '@/components/LogoutButton';
import { SearchIcon, UserIcon } from '@/components/Icons';

export default async function Navbar() {
  const { user } = await getServerSession();

  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="ml-6">
          <NavLinks isAdmin={user?.role === 'ADMIN'} />
        </div>

        <form action="/products" className="ml-auto hidden lg:block">
          <label className="flex w-72 items-center gap-2 rounded-xl border border-white/10 bg-ink-800 px-3 py-2 text-sm text-gray-400 focus-within:border-violet-500">
            <SearchIcon className="h-4 w-4" />
            <input
              name="q"
              placeholder="Buscar productos..."
              className="w-full bg-transparent text-gray-100 placeholder:text-gray-500 focus:outline-none"
            />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <CartLink />
          {user ? (
            <>
              <div className="hidden sm:flex items-center gap-2 rounded-xl px-2 py-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-500/20 text-sm font-bold text-violet-300">
                  {user.nombre.charAt(0).toUpperCase()}
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-white">{user.nombre}</p>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-violet-300">
                    {user.role}
                  </p>
                </div>
              </div>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/register"
                aria-label="Registrarse"
                className="rounded-lg p-2 text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
              >
                <UserIcon className="h-6 w-6" />
              </Link>
              <Link
                href="/login"
                className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 hover:bg-violet-500 transition-colors"
              >
                Iniciar sesión
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
