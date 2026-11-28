import Link from 'next/link';
import type { Category, Product, ApiResponse } from '@/types/product';
import { API_URL, authHeaders } from '@/lib/api';
import { getServerSession } from '@/lib/server-session';
import ProductCard from '@/components/ProductCard';
import SortSelect from '@/components/SortSelect';
import { FilterIcon } from '@/components/Icons';

type Search = {
  category?: string | string[];
  q?: string;
  min?: string;
  max?: string;
  sort?: string;
};

async function getProducts(token: string | null, query: string): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products?${query}`, {
      cache: 'no-store',
      headers: authHeaders(token),
    });
    if (!res.ok) return [];
    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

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
  const [products, categories] = await Promise.all([
    getProducts(token, query.toString()),
    getCategories(),
  ]);

  const inputClass =
    'w-full rounded-lg border border-white/10 bg-ink-800 px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:border-violet-500 focus:outline-none';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-white">Productos</h1>
      <p className="mt-1 text-gray-400">
        {params.q ? (
          <>
            Resultados para <span className="text-violet-300">&quot;{params.q}&quot;</span>
          </>
        ) : (
          'Encuentra lo último en tecnología'
        )}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[16rem_1fr]">
        {/* FILTROS */}
        <aside>
          <form action="/products" className="rounded-2xl border border-white/10 bg-ink-900 p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-white">Filtros</h2>
            {params.q && <input type="hidden" name="q" value={params.q} />}
            <input type="hidden" name="sort" value={sort} />

            <h3 className="mt-5 mb-3 text-sm font-semibold text-gray-300">Categorías</h3>
            <div className="space-y-2.5">
              {categories.map((category) => (
                <label key={category.id} className="flex cursor-pointer items-center gap-3 text-sm text-gray-300 hover:text-white">
                  <input
                    type="checkbox"
                    name="category"
                    value={category.id}
                    defaultChecked={selected.includes(String(category.id))}
                    className="h-4 w-4 accent-violet-500"
                  />
                  {category.nombre}
                  {typeof category.productCount === 'number' && (
                    <span className="ml-auto text-xs text-gray-500">({category.productCount})</span>
                  )}
                </label>
              ))}
            </div>

            <h3 className="mt-6 mb-3 text-sm font-semibold text-gray-300">Rango de precio (S/)</h3>
            <div className="flex items-center gap-2">
              <input type="number" name="min" min={0} placeholder="Mín." defaultValue={params.min} className={inputClass} />
              <span className="text-gray-500">–</span>
              <input type="number" name="max" min={0} placeholder="Máx." defaultValue={params.max} className={inputClass} />
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
            >
              <FilterIcon className="h-4 w-4" />
              Aplicar filtros
            </button>
            <Link href="/products" className="mt-3 block text-center text-sm text-gray-400 hover:text-white">
              Limpiar filtros
            </Link>
          </form>
        </aside>

        {/* LISTADO */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-400">
              {products.length} {products.length === 1 ? 'producto encontrado' : 'productos encontrados'}
            </p>
            <SortSelect value={sort} params={params} />
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-ink-900 py-16 text-center text-gray-500">
              No hay productos que coincidan con los filtros
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
