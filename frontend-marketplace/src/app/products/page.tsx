import Link from 'next/link';
import { getServerSession } from '@/lib/server-session';
import { getCategories } from '@/lib/categories';
import { getProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import SortSelect from '@/components/SortSelect';
import { ChevronRightIcon, FilterIcon } from '@/components/Icons';

type Search = {
  category?: string | string[];
  q?: string;
  min?: string;
  max?: string;
  sort?: string;
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<Search> }) {
  const params = await searchParams;
  const selected = params.category
    ? (Array.isArray(params.category) ? params.category : [params.category])
    : [];
  const sort = params.sort || 'recent';

  const query = new URLSearchParams();
  if (selected.length) query.set('categoryId', selected.join(','));
  if (params.q) query.set('q', params.q);
  if (params.min) query.set('minPrice', params.min);
  if (params.max) query.set('maxPrice', params.max);
  query.set('sort', sort);

  const { token } = await getServerSession();
  const [products, categories] = await Promise.all([getProducts(token, query.toString()), getCategories()]);

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-4 flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand-600">Inicio</Link>
        <ChevronRightIcon className="h-4 w-4" />
        <span className="text-slate-900">Productos</span>
      </nav>
      <h1 className="text-3xl font-extrabold text-slate-900">Productos</h1>
      <p className="mt-1 text-slate-500">
        {params.q ? (
          <>Resultados para <span className="font-semibold text-brand-600">&quot;{params.q}&quot;</span></>
        ) : (
          'Encuentra lo último en tecnología'
        )}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        <aside>
          <form action="/products" className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-48">
            <h2 className="text-lg font-bold text-slate-900">Filtros</h2>
            {params.q && <input type="hidden" name="q" value={params.q} />}
            <input type="hidden" name="sort" value={sort} />

            <h3 className="mb-3 mt-5 text-sm font-semibold text-slate-700">Categorías</h3>
            <div className="space-y-2.5">
              {categories.map((category) => (
                <label key={category.id} className="flex cursor-pointer items-center gap-3 text-sm text-slate-600 hover:text-slate-900">
                  <input
                    type="checkbox"
                    name="category"
                    value={category.id}
                    defaultChecked={selected.includes(String(category.id))}
                    className="h-4 w-4 accent-brand-600"
                  />
                  {category.nombre}
                  {typeof category.productCount === 'number' && (
                    <span className="ml-auto text-xs text-slate-400">({category.productCount})</span>
                  )}
                </label>
              ))}
            </div>

            <h3 className="mb-3 mt-6 text-sm font-semibold text-slate-700">Rango de precio (S/)</h3>
            <div className="flex items-center gap-2">
              <input type="number" name="min" min={0} placeholder="Mín." defaultValue={params.min} className={inputClass} />
              <span className="text-slate-400">–</span>
              <input type="number" name="max" min={0} placeholder="Máx." defaultValue={params.max} className={inputClass} />
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <FilterIcon className="h-4 w-4" /> Aplicar filtros
            </button>
            <Link href="/products" className="mt-3 block text-center text-sm text-slate-500 hover:text-brand-600">
              Limpiar filtros
            </Link>
          </form>
        </aside>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              {products.length} {products.length === 1 ? 'producto encontrado' : 'productos encontrados'}
            </p>
            <SortSelect value={sort} params={params} />
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 py-16 text-center text-slate-500">
              No hay productos que coincidan con los filtros
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
