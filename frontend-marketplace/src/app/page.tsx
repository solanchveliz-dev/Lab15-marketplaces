import Link from 'next/link';
import type { Category, ApiResponse } from '@/types/product';
import { API_URL } from '@/lib/api';
import { getServerSession } from '@/lib/server-session';
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CartIcon,
  CategoryIcon,
  GamepadIcon,
  HeadphonesIcon,
  LaptopIcon,
  ShieldCheckIcon,
  TruckIcon,
  WatchIcon,
} from '@/components/Icons';

async function getCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URL}/categories`, { cache: 'no-store' });
    if (!res.ok) return [];
    const data: ApiResponse<Category[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

const FEATURES = [
  { icon: TruckIcon, title: 'Envío rápido', text: 'a todo el Perú' },
  { icon: ShieldCheckIcon, title: 'Compra segura', text: 'tus datos protegidos' },
  { icon: BadgeCheckIcon, title: 'Productos originales', text: 'con garantía' },
  { icon: HeadphonesIcon, title: 'Soporte 24/7', text: 'siempre contigo' },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string }>;
}) {
  const { denied } = await searchParams;
  const [{ user }, categories] = await Promise.all([getServerSession(), getCategories()]);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 right-0 h-[32rem] w-[32rem] rounded-full bg-violet-700/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-indigo-700/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            {denied && (
              <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                No tienes permisos para acceder a esa página.
              </div>
            )}
            <span className="inline-block rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-200">
              Mini Marketplace
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
              Tecnología a tu{' '}
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                alcance
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-gray-400">
              Encuentra los mejores dispositivos, accesorios y más al mejor precio.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-600/30 hover:bg-violet-500 transition-colors"
              >
                <CartIcon className="h-5 w-5" />
                Ver productos
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              {user ? (
                user.role === 'ADMIN' && (
                  <Link
                    href="/admin"
                    className="rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/5 transition-colors"
                  >
                    Panel de administración
                  </Link>
                )
              ) : (
                <Link
                  href="/register"
                  className="rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/5 transition-colors"
                >
                  Registrarse
                </Link>
              )}
            </div>
          </div>

          {/* Composición visual */}
          <div className="relative mx-auto hidden h-[26rem] w-full max-w-lg lg:block">
            <div className="absolute inset-x-6 top-1/2 h-48 -translate-y-1/2 rounded-[50%] border-2 border-violet-500/60 shadow-[0_0_60px_rgba(139,92,246,0.45)]" />
            <div className="absolute left-4 top-6 rotate-[-8deg] rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 p-10 shadow-2xl shadow-violet-900/50">
              <LaptopIcon className="h-28 w-28 text-violet-300" />
            </div>
            <div className="absolute right-6 top-0 rotate-[10deg] rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 p-8 shadow-2xl shadow-violet-900/50">
              <HeadphonesIcon className="h-24 w-24 text-indigo-300" />
            </div>
            <div className="absolute bottom-4 left-1/3 rotate-[-4deg] rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 p-8 shadow-2xl shadow-violet-900/50">
              <WatchIcon className="h-24 w-24 text-fuchsia-300" />
            </div>
            <div className="absolute bottom-16 right-2 rotate-[12deg] rounded-3xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900 p-7 shadow-2xl shadow-violet-900/50">
              <GamepadIcon className="h-20 w-20 text-violet-200" />
            </div>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="border-y border-white/10 bg-ink-900/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <Icon className="h-8 w-8 shrink-0 text-violet-300" />
              <div>
                <p className="font-semibold text-white">{title}</p>
                <p className="text-sm text-gray-400">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white">
          Explora por <span className="text-violet-400">categoría</span>
        </h2>

        {categories.length === 0 ? (
          <p className="mt-6 text-gray-500">No se pudieron cargar las categorías.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
                className="group flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-gradient-to-b from-ink-800 to-ink-900 px-4 py-8 transition hover:-translate-y-1 hover:border-violet-500/60 hover:shadow-xl hover:shadow-violet-900/40"
              >
                <CategoryIcon
                  name={category.nombre}
                  className="h-14 w-14 text-violet-300 transition group-hover:scale-110"
                />
                <span className="flex items-center gap-2 font-semibold text-white">
                  {category.nombre}
                  <ArrowRightIcon className="h-4 w-4 text-violet-400" />
                </span>
                {typeof category.productCount === 'number' && (
                  <span className="text-xs text-gray-500">{category.productCount} productos</span>
                )}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
