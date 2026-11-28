import Link from 'next/link';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-xl font-black text-white shadow-md shadow-brand-500/30">
        T
      </span>
      <span className="leading-tight">
        <span className={`block text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
          TechMarket
        </span>
        <span className={`block text-[11px] ${light ? 'text-slate-400' : 'text-slate-500'}`}>
          Tecnología para todos
        </span>
      </span>
    </Link>
  );
}
