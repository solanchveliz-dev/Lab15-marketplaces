import Link from 'next/link';
import { getServerSession } from '@/lib/server-session';
import { getCategories } from '@/lib/categories';
import Logo from '@/components/Logo';
import CartLink from '@/components/CartLink';
import LogoutButton from '@/components/LogoutButton';
import { SearchIcon, TruckIcon, UserIcon } from '@/components/Icons';

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export default async function Navbar() {
  const [{ user }, categories] = await Promise.all([getServerSession(), getCategories()]);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Barra superior */}
      <div className="bg-night-900 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <TruckIcon className="h-3.5 w-3.5" /> Envío gratis en compras desde S/ 200
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:inline">Devoluciones fáciles</span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:inline">Tecnología para un mejor mañana</span>
          </div>
          <div className="flex items-center gap-4">
            <span>PEN (S/)</span>
            <span className="text-slate-600">|</span>
            <Link href="/cart" className="hover:text-white">Mi pedido</Link>
          </div>
        </div>
      </div>

      {/* Logo, buscador y cuenta */}
      <div className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <Logo />

          <form action="/products" className="mx-auto hidden w-full max-w-xl md:flex">
            <label className="flex flex-1 items-center gap-2 rounded-l-xl border border-r-0 border-slate-300 px-4 text-sm text-slate-400 focus-within:border-brand-500">
              <SearchIcon className="h-4 w-4" />
              <input
                name="q"
                placeholder="Buscar productos, marcas y más..."
                className="w-full py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </label>
            <button type="submit" aria-label="Buscar" className="rounded-r-xl bg-brand-600 px-5 text-white hover:bg-brand-700">
              <SearchIcon className="h-5 w-5" />
            </button>
          </form>

          <div className="ml-auto flex items-center gap-5 md:ml-0">
            {user ? (
              <div className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                  {user.nombre.charAt(0).toUpperCase()}
                </span>
                <div className="hidden leading-tight sm:block">
                  <p className="text-xs text-slate-500">Hola,</p>
                  <p className="text-sm font-semibold text-slate-900">
                    {user.nombre}{' '}
                    <span className="ml-1 rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-bold text-brand-700">{user.role}</span>
                  </p>
                </div>
                <LogoutButton />
              </div>
            ) : (
              <Link href="/login" className="flex items-center gap-2 text-slate-700 hover:text-brand-600">
                <UserIcon className="h-6 w-6" />
                <span className="hidden leading-tight sm:block">
                  <span className="block text-xs text-slate-500">Iniciar sesión</span>
                  <span className="block text-sm font-semibold">Mi cuenta</span>
                </span>
              </Link>
            )}
            <CartLink />
          </div>
        </div>
      </div>

      {/* Categorías */}
      <nav className="border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 text-sm font-medium text-slate-700 sm:px-6 lg:px-8">
          <Link href="/products" className="flex shrink-0 items-center gap-2 py-3 font-semibold text-slate-900 hover:text-brand-600">
            <MenuIcon /> Todas las categorías
          </Link>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.id}`}
              className="shrink-0 py-3 hover:text-brand-600"
            >
              {category.nombre}
            </Link>
          ))}
          <Link href="/products?sort=price_asc" className="shrink-0 py-3 font-semibold text-red-500 hover:text-red-600">
            Ofertas
          </Link>
          {user?.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="ml-auto shrink-0 rounded-lg bg-brand-50 px-3 py-1.5 font-semibold text-brand-700 hover:bg-brand-100"
            >
              Panel admin
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
