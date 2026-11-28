'use client';

import { useState } from 'react';
import { CategoryIcon } from '@/components/Icons';

interface Props {
  src?: string | null;
  alt: string;
  category?: string | null;
  className?: string;
  iconClassName?: string;
}

// Imagen del producto con respaldo (ícono de su categoría) si no hay URL o falla
export default function ProductImage({ src, alt, category, className = '', iconClassName = 'h-16 w-16' }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-ink-700 to-ink-900 text-violet-300/80 ${className}`}
      >
        <CategoryIcon name={category} className={iconClassName} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} onError={() => setFailed(true)} className={`object-cover ${className}`} />
  );
}
