'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { API_URL } from '@/lib/api';
import { setSession } from '@/lib/session';
import type { ApiResponse } from '@/types/product';
import type { AuthData } from '@/types/auth';
import Logo from '@/components/Logo';
import { BagIcon, EyeIcon, EyeOffIcon, HeadphonesIcon, LockIcon, MailIcon, UserIcon } from '@/components/Icons';

interface Props {
  mode: 'login' | 'register';
  from?: string;
}

function Field({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 text-slate-400 focus-within:border-brand-500">
      {icon}
      {children}
    </label>
  );
}

const inputClass = 'w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none';

export default function AuthForm({ mode, from }: Props) {
  const router = useRouter();
  const isLogin = mode === 'login';
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/${isLogin ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isLogin ? { email: form.email, password: form.password } : form),
      });
      const data: ApiResponse<AuthData | null> = await res.json();

      if (!res.ok || !data.success || !data.data) {
        setError(data.message || 'No se pudo completar la operación');
        return;
      }

      setSession(data.data.token);
      const fallback = data.data.user.role === 'ADMIN' ? '/admin' : '/';
      router.replace(from && from.startsWith('/') ? from : fallback);
      router.refresh();
    } catch (err) {
      console.error('Error:', err);
      setError('No se pudo conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  const PanelIcon = isLogin ? HeadphonesIcon : BagIcon;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200 md:grid-cols-2">
        {/* Panel decorativo */}
        <div className="relative hidden items-center justify-center overflow-hidden bg-gradient-to-br from-night-900 via-night-800 to-indigo-950 md:flex">
          <div className="absolute h-72 w-72 rounded-full bg-brand-600/40 blur-3xl" />
          <PanelIcon className="relative h-40 w-40 text-blue-200 drop-shadow-[0_0_30px_rgba(96,165,250,0.8)]" />
        </div>

        {/* Formulario */}
        <div className="p-8 sm:p-12">
          <Logo />
          <h1 className="mt-8 text-3xl font-extrabold text-slate-900">
            {isLogin ? 'Iniciar sesión' : 'Crear cuenta'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {isLogin ? 'Accede a tu cuenta y continúa' : 'Únete a TechMarket y compra tus productos favoritos'}
          </p>

          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {!isLogin && (
              <Field icon={<UserIcon className="h-4 w-4" />}>
                <input
                  type="text"
                  required
                  placeholder="Nombre completo"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className={inputClass}
                />
              </Field>
            )}
            <Field icon={<MailIcon className="h-4 w-4" />}>
              <input
                type="email"
                required
                placeholder="Correo electrónico"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field icon={<LockIcon className="h-4 w-4" />}>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                placeholder="Contraseña"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className={inputClass}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="text-slate-400 hover:text-slate-700"
              >
                {showPassword ? <EyeOffIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
              </button>
            </Field>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-brand-600 py-3 font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700 transition-colors disabled:opacity-60"
            >
              {loading ? 'Procesando...' : isLogin ? 'Iniciar sesión' : 'Registrarme'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            {isLogin ? '¿No tienes una cuenta? ' : '¿Ya tienes una cuenta? '}
            <Link href={isLogin ? '/register' : '/login'} className="font-semibold text-brand-600 hover:text-brand-700">
              {isLogin ? 'Regístrate' : 'Inicia sesión'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
