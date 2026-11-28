'use client';

import { useRouter } from 'next/navigation';

interface Props {
  value: string;
  params: Record<string, string | string[] | undefined>;
}

export default function SortSelect({ value, params }: Props) {
  const router = useRouter();

  const handleChange = (sort: string) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (key === 'sort' || val === undefined) return;
      (Array.isArray(val) ? val : [val]).forEach((v) => query.append(key, v));
    });
    if (sort) query.set('sort', sort);
    router.push(`/products?${query.toString()}`);
  };

  return (
    <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-800 px-3 py-2 text-sm">
      <span className="text-gray-400">Ordenar por:</span>
      <select
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="bg-transparent font-medium text-white focus:outline-none [&>option]:bg-ink-800"
      >
        <option value="recent">Más recientes</option>
        <option value="price_asc">Precio: menor a mayor</option>
        <option value="price_desc">Precio: mayor a menor</option>
        <option value="name">Nombre (A-Z)</option>
      </select>
    </label>
  );
}
