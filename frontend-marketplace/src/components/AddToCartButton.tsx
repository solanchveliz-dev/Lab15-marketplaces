'use client';

import { useState } from 'react';
import { useCart } from '@/lib/cart';
import type { Product } from '@/types/product';
import { CartIcon, MinusIcon, PlusIcon } from '@/components/Icons';

type Variant = 'icon' | 'full';

export default function AddToCartButton({ product, variant = 'icon' }: { product: Product; variant?: Variant }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(
      { id: product.id, nombre: product.nombre, precio: product.precio, imageUrl: product.imageUrl },
      variant === 'full' ? qty : 1
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (variant === 'icon') {
    return (
      <button
        onClick={handleAdd}
        aria-label="Agregar al carrito"
        className={`flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors ${
          added ? 'bg-emerald-500' : 'bg-violet-600 hover:bg-violet-500'
        }`}
      >
        <CartIcon className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-xl border border-white/10 bg-ink-800">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Disminuir"
          className="p-3 text-gray-300 hover:text-white"
        >
          <MinusIcon className="h-4 w-4" />
        </button>
        <span className="w-8 text-center font-semibold">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          aria-label="Aumentar"
          className="p-3 text-gray-300 hover:text-white"
        >
          <PlusIcon className="h-4 w-4" />
        </button>
      </div>
      <button
        onClick={handleAdd}
        className={`flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white shadow-lg transition-colors ${
          added
            ? 'bg-emerald-500 shadow-emerald-500/30'
            : 'bg-violet-600 shadow-violet-600/30 hover:bg-violet-500'
        }`}
      >
        <CartIcon className="h-5 w-5" />
        {added ? '¡Agregado!' : 'Agregar al carrito'}
      </button>
    </div>
  );
}
