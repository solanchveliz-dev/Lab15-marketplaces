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
        <BagIcon className="mx-auto h-16 w-16 text-brand-600" />
        <h1 className="mt-6 text-3xl font-extrabold text-slate-900">
          {done ? '¡Gracias por tu compra!' : 'Tu carrito está vacío'}
        </h1>
        <p className="mt-2 text-slate-500">
          {done ? 'Tu pedido fue registrado (demostración).' : 'Agrega productos desde el catálogo.'}
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 transition-colors"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-slate-900">Carrito</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4">
              <ProductImage src={item.imageUrl} alt={item.nombre} className="h-20 w-24 rounded-xl" iconClassName="h-8 w-8" />
              <div className="flex-1">
                <Link href={`/products/${item.id}`} className="font-semibold text-slate-900 hover:text-brand-600">
                  {item.nombre}
                </Link>
                <p className="text-sm text-brand-600">{formatPrice(item.precio)}</p>
              </div>
              <div className="flex items-center rounded-xl border border-slate-300">
                <button onClick={() => setQty(item.id, item.qty - 1)} aria-label="Disminuir" className="p-2 text-slate-500 hover:text-slate-900">
                  <MinusIcon className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                <button onClick={() => setQty(item.id, item.qty + 1)} aria-label="Aumentar" className="p-2 text-slate-500 hover:text-slate-900">
                  <PlusIcon className="h-4 w-4" />
                </button>
              </div>
              <button
                onClick={() => remove(item.id)}
                aria-label="Quitar"
                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Resumen</h2>
          <div className="mt-4 flex justify-between text-slate-600">
            <span>Total</span>
            <span className="text-xl font-bold text-brand-600">{formatPrice(total)}</span>
          </div>
          <button
            onClick={handleCheckout}
            className="mt-6 w-full rounded-xl bg-brand-600 py-3 font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700 transition-colors"
          >
            Finalizar compra
          </button>
          <button onClick={clear} className="mt-3 w-full text-sm text-slate-500 hover:text-slate-900">
            Vaciar carrito
          </button>
        </aside>
      </div>
    </div>
  );
}
