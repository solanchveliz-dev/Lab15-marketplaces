import Link from 'next/link';
import { Product, Category, ApiResponse } from '@/types/product';
import { API_URL, authHeaders } from '@/lib/api';
import { getServerSession } from '@/lib/server-session';
import CategoryFilter from '@/components/CategoryFilter';

async function getProducts(token: string | null, categoryId?: string): Promise<Product[]> {
  try {
    const query = categoryId ? `?categoryId=${encodeURIComponent(categoryId)}` : '';
    const res = await fetch(`${API_URL}/products${query}`, {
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

async function getCategories(token: string | null): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URL}/categories`, {
      cache: 'no-store',
      headers: authHeaders(token),
    });
    if (!res.ok) return [];
    const data: ApiResponse<Category[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; denied?: string }>;
}) {
  const { category, denied } = await searchParams;
  const { token } = await getServerSession();
  const [products, categories] = await Promise.all([
    getProducts(token, category),
    getCategories(token),
  ]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {denied && (
        <div className="mb-6 rounded-md bg-yellow-50 border border-yellow-200 px-4 py-3 text-sm text-yellow-800">
          No tienes permisos para acceder a esa página.
        </div>
      )}

      <h1 className="text-3xl font-bold text-gray-900 mb-6">Productos</h1>

      <CategoryFilter categories={categories} selected={category} />

      {products.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No hay productos disponibles</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
            >
              {product.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={product.imageUrl}
                  alt={product.nombre}
                  className="w-full h-48 object-cover bg-gray-100"
                />
              ) : (
                <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                  Sin imagen
                </div>
              )}
              <div className="p-6">
                {product.category && (
                  <span className="inline-block mb-2 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                    {product.category.nombre}
                  </span>
                )}
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.nombre}
                </h2>
                <p className="text-2xl font-bold text-gray-900 mb-3">
                  S/ {Number(product.precio).toFixed(2)}
                </p>
                {product.descripcion && (
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {product.descripcion}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
