import Link from 'next/link';
import type { Product } from '@/types/product';
import { getServerSession } from '@/lib/server-session';
import { getCategories } from '@/lib/categories';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import FlashCountdown from '@/components/FlashCountdown';
import Newsletter from '@/components/Newsletter';
import ProductImage from '@/components/ProductImage';
import { IMAGES, categoryImage } from '@/lib/images';
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  CategoryIcon,
  HeadphonesIcon,
  ShieldCheckIcon,
  TruckIcon,
} from '@/components/Icons';

const CIRCLE_COLORS = [
  'bg-blue-50 text-blue-600',
  'bg-violet-50 text-violet-600',
  'bg-sky-50 text-sky-600',
  'bg-indigo-50 text-indigo-600',
  'bg-emerald-50 text-emerald-600',
  'bg-fuchsia-50 text-fuchsia-600',
];

const FEATURES = [
  { icon: TruckIcon, title: 'Envío gratis', text: 'En compras desde S/ 200' },
  { icon: ShieldCheckIcon, title: 'Devoluciones fáciles', text: 'Hasta 7 días' },
  { icon: HeadphonesIcon, title: 'Soporte 24/7', text: 'Siempre contigo' },
  { icon: BadgeCheckIcon, title: 'Productos originales', text: '100% garantizados' },
];

function SectionTitle({ title, href }: { title: string; href: string }) {
  return (
    <div className="mb-5 flex items-end justify-between">
      <h2 className="text-2xl font-extrabold text-slate-900">{title}</h2>
      <Link href={href} className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
        Ver todo <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}

function ProductRow({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="rounded-2xl border border-slate-200 py-10 text-center text-slate-500">No hay productos en esta selección</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; denied?: string }>;
}) {
  const { category, denied } = await searchParams;
  const { token, user } = await getServerSession();

  const [categories, trending, byPrice, filtered] = await Promise.all([
    getCategories(),
    getProducts(token, 'sort=recent'),
    getProducts(token, 'sort=price_asc'),
    category ? getProducts(token, `categoryId=${encodeURIComponent(category)}`) : Promise.resolve([]),
  ]);
  const selectedCategory = categories.find((c) => String(c.id) === category);

  return (
    <div className="space-y-14 pb-16">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-night-900 via-night-800 to-indigo-950">
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div>
            {denied && (
              <div className="mb-6 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
                No tienes permisos para acceder a esa página.
              </div>
            )}
            <p className="text-xs font-semibold tracking-[0.3em] text-slate-300">TECNOLOGÍA DE NUEVA GENERACIÓN</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
              Un mañana más inteligente{' '}
              <span className="bg-gradient-to-r from-brand-500 to-violet-500 bg-clip-text text-transparent">
                empieza aquí
              </span>
            </h1>
            <p className="mt-5 text-lg text-slate-300">
              {user ? `Hola ${user.nombre}, d` : 'D'}escubre los últimos dispositivos y mejora tu estilo de vida.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={user ? '/products' : '#tendencia'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/30 hover:opacity-90"
              >
                Ver productos <ArrowRightIcon className="h-4 w-4" />
              </Link>
              {!user && (
                <Link
                  href="/register"
                  className="inline-flex items-center rounded-xl border border-white/25 px-6 py-3.5 font-semibold text-white hover:bg-white/10"
                >
                  Crear cuenta
                </Link>
              )}
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <span className="flex items-center gap-2"><BadgeCheckIcon className="h-5 w-5" /> Productos innovadores</span>
              <span className="flex items-center gap-2"><ShieldCheckIcon className="h-5 w-5" /> Marcas confiables</span>
              <span className="flex items-center gap-2"><TruckIcon className="h-5 w-5" /> Envíos a todo el Perú</span>
            </div>
          </div>

          <div className="relative mx-auto hidden h-96 w-full max-w-xl lg:block">
            <div className="absolute inset-x-10 bottom-4 h-12 rounded-[50%] bg-black/60 blur-xl" />
            <div className="absolute left-0 top-12 h-60 w-80 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/20">
              <ProductImage src={IMAGES.laptop} alt="Laptop" category="Laptops" className="h-full w-full" iconClassName="h-24 w-24" />
            </div>
            <div className="absolute right-24 top-0 h-44 w-36 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/20">
              <ProductImage src={IMAGES.phone} alt="Smartphone" category="Celulares" className="h-full w-full" iconClassName="h-14 w-14" />
            </div>
            <div className="absolute right-0 top-28 h-40 w-36 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/20">
              <ProductImage src={IMAGES.watch} alt="Smartwatch" category="Wearables" className="h-full w-full" iconClassName="h-14 w-14" />
            </div>
            <div className="absolute bottom-6 right-36 h-36 w-40 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/20">
              <ProductImage src={IMAGES.headphones} alt="Audífonos" category="Audio" className="h-full w-full" iconClassName="h-14 w-14" />
            </div>
          </div>
        </div>
      </section>

      {/* FILTRO POR CATEGORÍAS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-6 overflow-x-auto pb-2 lg:justify-between">
          <Link href="/" className="group flex w-24 shrink-0 flex-col items-center gap-2">
            <span className={`flex h-20 w-20 items-center justify-center rounded-full text-sm font-bold transition group-hover:scale-105 ${
              !category ? 'bg-brand-600 text-white ring-4 ring-brand-100' : 'bg-slate-100 text-slate-600'
            }`}>
              Todo
            </span>
            <span className="text-sm font-medium text-slate-700">Todas</span>
          </Link>
          {categories.map((c, i) => {
            const active = String(c.id) === category;
            return (
              <Link key={c.id} href={`/?category=${c.id}#filtro`} className="group flex w-24 shrink-0 flex-col items-center gap-2">
                <span className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-full transition group-hover:scale-105 ${
                  active ? 'ring-4 ring-brand-500' : 'ring-1 ring-slate-200'
                } ${CIRCLE_COLORS[i % CIRCLE_COLORS.length]}`}>
                  {categoryImage(c.nombre) ? (
                    <ProductImage
                      src={categoryImage(c.nombre)}
                      alt={c.nombre}
                      category={c.nombre}
                      className="h-full w-full rounded-full"
                      iconClassName="h-9 w-9"
                    />
                  ) : (
                    <CategoryIcon name={c.nombre} className="h-9 w-9" />
                  )}
                </span>
                <span className={`text-sm font-medium ${active ? 'text-brand-600' : 'text-slate-700'}`}>{c.nombre}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* RESULTADO DEL FILTRO */}
      {category && (
        <section id="filtro" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle title={`Categoría: ${selectedCategory?.nombre ?? ''}`} href={`/products?category=${category}`} />
          <ProductRow products={filtered} />
        </section>
      )}

      {/* EN TENDENCIA */}
      <section id="tendencia" className="mx-auto max-w-7xl scroll-mt-48 px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Productos en tendencia" href="/products?sort=recent" />
        <ProductRow products={trending.slice(0, 5)} />
      </section>

      {/* BANNERS */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-900 via-indigo-900 to-night-900 p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.jblHeadphones} alt="" referrerPolicy="no-referrer" className="pointer-events-none absolute -bottom-4 right-0 h-48 w-48 object-contain opacity-90" />
          <h3 className="text-3xl font-black italic text-violet-200">OFERTAS FLASH</h3>
          <p className="mt-2 text-slate-300">Tecnología top a menor precio. ¡Solo por hoy!</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/products?sort=price_asc" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100">
              Comprar <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <FlashCountdown />
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 to-violet-100 p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMAGES.speaker} alt="" referrerPolicy="no-referrer" className="pointer-events-none absolute -bottom-4 right-2 h-44 w-44 object-contain" />
          <span className="absolute right-6 top-6 rounded-full bg-gradient-to-r from-brand-600 to-violet-600 px-3 py-1 text-xs font-bold text-white">NUEVO</span>
          <h3 className="text-3xl font-extrabold text-slate-900">Novedades</h3>
          <p className="mt-2 text-slate-600">Sé el primero en conocer lo que viene.</p>
          <Link href="/products?sort=recent" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-night-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-night-800">
            Explorar <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* RECOMENDADOS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Recomendados para ti" href="/products?sort=price_asc" />
        <ProductRow products={byPrice.slice(0, 5)} />
      </section>

      {/* BENEFICIOS */}
      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <Icon className="h-7 w-7" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">{title}</p>
              <p className="text-sm text-slate-500">{text}</p>
            </div>
          </div>
        ))}
      </section>

      {!user && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-brand-100 bg-brand-50 px-8 py-8 md:flex-row">
            <p className="text-lg font-semibold text-slate-900">
              Inicia sesión para ver el detalle de los productos y comprar.
            </p>
            <div className="flex gap-3">
              <Link href="/login" className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
                Iniciar sesión
              </Link>
              <Link href="/register" className="rounded-xl border border-brand-600 px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-white">
                Crear cuenta
              </Link>
            </div>
          </div>
        </section>
      )}

      <Newsletter />
    </div>
  );
}
