import Link from 'next/link';
import { CartIcon } from '@/components/Icons';

export default function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const text = size === 'lg' ? 'text-2xl' : 'text-xl';
  return (
    <Link href="/" className={`flex items-center gap-2 font-extrabold tracking-tight ${text}`}>
      <span className="text-violet-400">
        <CartIcon className={size === 'lg' ? 'h-7 w-7' : 'h-6 w-6'} />
      </span>
      <span className="text-white">
        Tech<span className="text-violet-400">Market</span>
      </span>
    </Link>
  );
}
