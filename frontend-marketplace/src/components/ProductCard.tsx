import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatPrice, isNew } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import AddToCartButton from '@/components/AddToCartButton';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900 transition hover:-translate-y-0.5 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-900/30">
      <Link href={`/products/${product.id}`} className="relative block">
        <ProductImage
          src={product.imageUrl}
          alt={product.nombre}
          category={product.category?.nombre}
          className="h-48 w-full"
        />
        {isNew(product.createdAt) && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-bold text-white">
            Nuevo
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link href={`/products/${product.id}`} className="font-semibold text-white hover:text-violet-300 line-clamp-2">
          {product.nombre}
        </Link>
        <p className="mt-1 text-xs text-gray-500">{product.category?.nombre ?? 'Sin categoría'}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-violet-300">{formatPrice(product.precio)}</span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
