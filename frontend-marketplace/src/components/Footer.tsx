import Logo from '@/components/Logo';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-ink-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Logo />
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} TechMarket. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
