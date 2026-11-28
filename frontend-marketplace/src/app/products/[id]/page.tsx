import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';
import { API_URL, authHeaders } from '@/lib/api';
import { getServerSession } from '@/lib/server-session';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import AddToCartButton from '@/components/AddToCartButton';
import { BadgeCheckIcon, ChevronRightIcon, ShieldCheckIcon, TruckIcon } from '@/components/Icons';

async function getProduct(id: string, token: string | null): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      cache: 'no-store',
      headers: authHeaders(token),
    });

    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { token } = await getServerSession();
  const product = await getProduct(id, token);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-sm text-gray-400">
        <Link href="/" className="hover:text-white">Inicio</Link>
        <ChevronRightIcon className="h-4 w-4" />
        <Link href="/products" className="hover:text-white">Productos</Link>
        <ChevronRightIcon className="h-4 w-4" />
        <span className="text-white">{product.nombre}</span>
      </nav>

      <div className="grid gap-10 rounded-3xl border border-white/10 bg-ink-900 p-6 lg:grid-cols-2 lg:p-10">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-violet-800/40 to-ink-800">
          <ProductImage
            src={product.imageUrl}
            alt={product.nombre}
            category={product.category?.nombre}
            className="h-80 w-full lg:h-[26rem]"
            iconClassName="h-32 w-32"
          />
        </div>

        <div className="flex flex-col">
          {product.category && (
            <Link
              href={`/products?category=${product.category.id}`}
              className="mb-3 w-fit rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-200 hover:bg-violet-500/30"
            >
              {product.category.nombre}
            </Link>
          )}

          <h1 className="text-3xl font-extrabold text-white lg:text-4xl">{product.nombre}</h1>
          <p className="mt-3 text-3xl font-bold text-violet-300">{formatPrice(product.precio)}</p>

          {product.descripcion && (
            <p className="mt-5 leading-relaxed text-gray-300">{product.descripcion}</p>
          )}

          <div className="mt-8">
            <AddToCartButton product={product} variant="full" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 text-sm text-gray-300 sm:grid-cols-3">
            <span className="flex items-center gap-2"><TruckIcon className="h-5 w-5 text-violet-300" /> Envío rápido</span>
            <span className="flex items-center gap-2"><BadgeCheckIcon className="h-5 w-5 text-violet-300" /> Garantía 12 meses</span>
            <span className="flex items-center gap-2"><ShieldCheckIcon className="h-5 w-5 text-violet-300" /> Compra segura</span>
          </div>

          <p className="mt-6 text-xs text-gray-500">ID del producto: {product.id}</p>
        </div>
      </div>
    </div>
  );
}
