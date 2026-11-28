'use client';

import Link from 'next/link';
import { CartIcon } from '@/components/Icons';
import { useCart } from '@/lib/cart';

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/cart" className="flex items-center gap-2 text-slate-700 hover:text-brand-600">
      <span className="relative">
        <CartIcon className="h-6 w-6" />
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      </span>
      <span className="hidden text-sm font-medium sm:inline">Carrito</span>
    </Link>
  );
}
