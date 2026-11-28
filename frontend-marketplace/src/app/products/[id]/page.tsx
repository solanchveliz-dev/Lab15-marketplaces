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
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-brand-600">Inicio</Link>
        <ChevronRightIcon className="h-4 w-4" />
        <Link href="/products" className="hover:text-brand-600">Productos</Link>
        {product.category && (
          <>
            <ChevronRightIcon className="h-4 w-4" />
            <Link href={`/?category=${product.category.id}`} className="hover:text-brand-600">{product.category.nombre}</Link>
          </>
        )}
        <ChevronRightIcon className="h-4 w-4" />
        <span className="text-slate-900">{product.nombre}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <ProductImage
            src={product.imageUrl}
            alt={product.nombre}
            category={product.category?.nombre}
            className="h-80 w-full lg:h-[28rem]"
            iconClassName="h-36 w-36"
          />
        </div>

        <div className="flex flex-col">
          {product.category && (
            <span className="mb-3 w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {product.category.nombre}
            </span>
          )}
          <h1 className="text-3xl font-extrabold text-slate-900 lg:text-4xl">{product.nombre}</h1>
          <p className="mt-3 text-3xl font-bold text-brand-600">{formatPrice(product.precio)}</p>

          {product.descripcion && (
            <p className="mt-5 leading-relaxed text-slate-600">{product.descripcion}</p>
          )}

          <div className="mt-8">
            <AddToCartButton product={product} variant="full" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 text-sm text-slate-600 sm:grid-cols-3">
            <span className="flex items-center gap-2"><TruckIcon className="h-5 w-5 text-brand-600" /> Envío rápido</span>
            <span className="flex items-center gap-2"><BadgeCheckIcon className="h-5 w-5 text-brand-600" /> Garantía 12 meses</span>
            <span className="flex items-center gap-2"><ShieldCheckIcon className="h-5 w-5 text-brand-600" /> Compra segura</span>
          </div>

          <p className="mt-6 text-xs text-slate-400">ID del producto: {product.id}</p>
        </div>
      </div>
    </div>
  );
}
