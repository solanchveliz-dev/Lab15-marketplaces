import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatPrice, isNew } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import AddToCartButton from '@/components/AddToCartButton';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200">
      <Link href={`/products/${product.id}`} className="relative block overflow-hidden rounded-xl">
        <ProductImage
          src={product.imageUrl}
          alt={product.nombre}
          category={product.category?.nombre}
          className="h-44 w-full transition group-hover:scale-105"
        />
        {isNew(product.createdAt) && (
          <span className="absolute left-2 top-2 rounded-full bg-brand-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
            Nuevo
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col px-1 pt-3">
        <Link href={`/products/${product.id}`} className="text-sm font-semibold text-slate-900 hover:text-brand-600 line-clamp-1">
          {product.nombre}
        </Link>
        <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
          {product.descripcion || product.category?.nombre || 'Tecnología'}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-bold text-slate-900">{formatPrice(product.precio)}</span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
