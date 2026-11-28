'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import { BagIcon, MinusIcon, PlusIcon, TrashIcon } from '@/components/Icons';

export default function CartPage() {
  const { items, total, setQty, remove, clear } = useCart();
  const [done, setDone] = useState(false);

  const handleCheckout = () => {
    clear();
    setDone(true);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <BagIcon className="mx-auto h-16 w-16 text-violet-400" />
        <h1 className="mt-6 text-3xl font-extrabold text-white">
          {done ? '¡Gracias por tu compra!' : 'Tu carrito está vacío'}
        </h1>
        <p className="mt-2 text-gray-400">
          {done ? 'Tu pedido fue registrado (demostración).' : 'Agrega productos desde el catálogo.'}
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white hover:bg-violet-500 transition-colors"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-white">Carrito</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900 p-4">
              <ProductImage src={item.imageUrl} alt={item.nombre} className="h-20 w-24 rounded-xl" iconClassName="h-8 w-8" />
              <div className="flex-1">
                <Link href={`/products/${item.id}`} className="font-semibold text-white hover:text-violet-300">
                  {item.nombre}
                </Link>
                <p className="text-sm text-violet-300">{formatPrice(item.precio)}</p>
              </div>
              <div className="flex items-center rounded-xl border border-white/10 bg-ink-800">
                <button onClick={() => setQty(item.id, item.qty - 1)} aria-label="Disminuir" className="p-2 text-gray-300 hover:text-white">
                  <MinusIcon className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                <button onClick={() => setQty(item.id, item.qty + 1)} aria-label="Aumentar" className="p-2 text-gray-300 hover:text-white">
                  <PlusIcon className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => remove(item.id)}
                aria-label="Quitar"
                className="rounded-lg bg-red-600/20 p-2 text-red-400 hover:bg-red-600/30"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-white/10 bg-ink-900 p-6">
          <h2 className="text-lg font-bold text-white">Resumen</h2>
          <div className="mt-4 flex justify-between text-gray-300">
            <span>Total</span>
            <span className="text-xl font-bold text-violet-300">{formatPrice(total)}</span>
          </div>
          <button
            onClick={handleCheckout}
            className="mt-6 w-full rounded-xl bg-violet-600 py-3 font-semibold text-white shadow-lg shadow-violet-600/30 hover:bg-violet-500 transition-colors"
          >
            Finalizar compra
          </button>
          <button onClick={clear} className="mt-3 w-full text-sm text-gray-400 hover:text-white">
            Vaciar carrito
          </button>
        </aside>
      </div>
    </div>
  );
}
