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

// Imagen del producto; si no tiene URL (o falla) muestra el ícono de su categoría
export default function ProductImage({ src, alt, category, className = '', iconClassName = 'h-16 w-16' }: Props) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-brand-50 to-violet-100 text-brand-600 ${className}`}>
        <CategoryIcon name={category} className={iconClassName} />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`bg-white object-contain p-2 ${className}`}
    />
  );
}
