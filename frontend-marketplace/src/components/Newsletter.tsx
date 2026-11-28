'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-night-900 px-8 py-10 md:flex-row">
        <div>
          <h2 className="text-2xl font-extrabold text-white">
            Únete a <span className="text-brand-500">TechMarket+</span>
          </h2>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Recibe ofertas exclusivas, lanzamientos y recomendaciones personalizadas.
          </p>
        </div>
        {sent ? (
          <p className="rounded-xl bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-300">
            ¡Gracias por suscribirte!
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="flex w-full max-w-md overflow-hidden rounded-xl bg-white"
          >
            <input
              type="email"
              required
              placeholder="Ingresa tu correo electrónico"
              className="flex-1 px-4 py-3 text-sm text-slate-900 focus:outline-none"
            />
            <button type="submit" className="bg-brand-600 px-6 text-sm font-semibold text-white hover:bg-brand-700">
              Suscribirme
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
