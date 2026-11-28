import Link from 'next/link';
import type { Category } from '@/types/product';

interface Props {
  categories: Category[];
  selected?: string;
}

export default function CategoryFilter({ categories, selected }: Props) {
  const base = 'px-4 py-1.5 rounded-full text-sm border transition-colors';
  const active = 'bg-gray-900 text-white border-gray-900';
  const inactive = 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50';

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      <Link href="/" className={`${base} ${!selected ? active : inactive}`}>
        Todas
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={`/?category=${category.id}`}
          className={`${base} ${selected === String(category.id) ? active : inactive}`}
        >
          {category.nombre}
        </Link>
      ))}
    </div>
  );
}
