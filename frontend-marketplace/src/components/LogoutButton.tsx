'use client';

import { useRouter } from 'next/navigation';
import { clearSession } from '@/lib/session';
import { LogOutIcon } from '@/components/Icons';

export default function LogoutButton({ withLabel = false }: { withLabel?: boolean }) {
  const router = useRouter();

  const handleLogout = () => {
    clearSession();
    router.replace('/login');
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      aria-label="Cerrar sesión"
      title="Cerrar sesión"
      className="flex items-center gap-3 rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
    >
      <LogOutIcon className="h-5 w-5" />
      {withLabel && <span className="text-sm font-medium">Salir</span>}
    </button>
  );
}
