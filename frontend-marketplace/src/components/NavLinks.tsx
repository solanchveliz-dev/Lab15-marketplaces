'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface Props {
  isAdmin: boolean;
}

export default function NavLinks({ isAdmin }: Props) {
  const pathname = usePathname();
  const links = [
    { href: '/', label: 'Inicio', active: pathname === '/' },
    { href: '/products', label: 'Productos', active: pathname.startsWith('/products') },
    ...(isAdmin ? [{ href: '/admin', label: 'Admin', active: pathname.startsWith('/admin') }] : []),
  ];

  return (
    <div className="hidden md:flex items-center gap-8">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`relative py-5 text-sm font-medium transition-colors ${
            link.active ? 'text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          {link.label}
          {link.active && (
            <span className="absolute inset-x-0 bottom-3 h-0.5 rounded-full bg-violet-500" />
          )}
        </Link>
      ))}
    </div>
  );
}
