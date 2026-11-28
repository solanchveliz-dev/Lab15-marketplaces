'use client';

import Link from 'next/link';
import { CartIcon } from '@/components/Icons';
import { useCart } from '@/lib/cart';

export default function CartLink() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      aria-label="Carrito"
      className="relative rounded-lg p-2 text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
    >
      <CartIcon className="h-6 w-6" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1 text-[11px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
