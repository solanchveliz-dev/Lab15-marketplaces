'use client';

import { useRouter } from 'next/navigation';
import { clearSession } from '@/lib/session';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    clearSession();
    router.replace('/login');
    router.refresh();
  };

  return (
    <button
      onClick={handleLogout}
      className="text-sm px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
    >
      Cerrar sesión
    </button>
  );
}
