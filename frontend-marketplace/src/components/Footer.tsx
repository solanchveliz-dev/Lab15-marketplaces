import Link from 'next/link';
import Logo from '@/components/Logo';
import { LockIcon } from '@/components/Icons';

const COLUMNS = [
  {
    title: 'Tienda',
    links: [
      { href: '/products', label: 'Todos los productos' },
      { href: '/products?sort=recent', label: 'Novedades' },
      { href: '/products?sort=price_asc', label: 'Ofertas' },
      { href: '/cart', label: 'Carrito' },
    ],
  },
  {
    title: 'Mi cuenta',
    links: [
      { href: '/login', label: 'Iniciar sesión' },
      { href: '/register', label: 'Crear cuenta' },
      { href: '/admin', label: 'Panel de administración' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-slate-500">
            Mini marketplace de tecnología desarrollado con Node.js, Express, MySQL y Next.js.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h3 className="font-semibold text-slate-900">{column.title}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="hover:text-brand-600">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} TechMarket. Todos los derechos reservados.</p>
          <p className="flex items-center gap-2"><LockIcon className="h-4 w-4" /> Compra segura</p>
          <p className="font-medium text-slate-700">La tecnología nos acerca</p>
        </div>
      </div>
    </footer>
  );
}
