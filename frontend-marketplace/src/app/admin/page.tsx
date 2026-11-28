'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Product, Category, ApiResponse } from '@/types/product';
import { API_URL } from '@/lib/api';
import { getClientToken, clearSession } from '@/lib/session';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import LogoutButton from '@/components/LogoutButton';
import { PackageIcon, PencilIcon, PlusIcon, TagIcon, TrashIcon, XIcon } from '@/components/Icons';

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none';

const emptyForm = { nombre: '', precio: '', descripcion: '', categoryId: '', imageUrl: '' };

type View = 'products' | 'categories';

export default function AdminPage() {
  const router = useRouter();
  const [view, setView] = useState<View>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [message, setMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  // fetch con el token del usuario; si expira, vuelve al login
  const apiFetch = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const res = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getClientToken() ?? ''}`,
          ...init.headers,
        },
      });
      if (res.status === 401) {
        clearSession();
        router.replace('/login?from=/admin');
        router.refresh();
      }
      return res;
    },
    [router]
  );

  const fetchProducts = useCallback(async () => {
    try {
      const res = await apiFetch('/products');
      const data: ApiResponse<Product[]> = await res.json();
      if (data.success) setProducts(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }, [apiFetch]);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await apiFetch('/categories');
      const data: ApiResponse<Category[]> = await res.json();
      if (data.success) setCategories(data.data);
    } catch (error) {
      console.error('Error:', error);
    }
  }, [apiFetch]);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  const openCreate = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nombre: product.nombre,
      precio: product.precio.toString(),
      descripcion: product.descripcion || '',
      categoryId: product.categoryId ? String(product.categoryId) : '',
      imageUrl: product.imageUrl || '',
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const path = editingId ? `/products/${editingId}` : '/products';

    try {
      const res = await apiFetch(path, {
        method: editingId ? 'PUT' : 'POST',
        body: JSON.stringify({
          nombre: formData.nombre,
          precio: parseFloat(formData.precio),
          descripcion: formData.descripcion || undefined,
          categoryId: formData.categoryId ? Number(formData.categoryId) : null,
          imageUrl: formData.imageUrl || null,
        }),
      });
      const data: ApiResponse<Product | null> = await res.json();
      setMessage({ type: res.ok ? 'ok' : 'error', text: data.message });
      if (res.ok) {
        closeForm();
        fetchProducts();
        fetchCategories();
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    const res = await apiFetch(`/products/${id}`, { method: 'DELETE' });
    const data: ApiResponse<null> = await res.json();
    setMessage({ type: res.ok ? 'ok' : 'error', text: data.message });
    if (res.ok) {
      fetchProducts();
      fetchCategories();
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    const res = await apiFetch('/categories', {
      method: 'POST',
      body: JSON.stringify({ nombre: newCategory.trim() }),
    });
    const data: ApiResponse<Category | null> = await res.json();
    setMessage({ type: res.ok ? 'ok' : 'error', text: data.message });
    if (res.ok) {
      setNewCategory('');
      fetchCategories();
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (!confirm('¿Eliminar la categoría? Sus productos quedarán sin categoría.')) return;
    const res = await apiFetch(`/categories/${id}`, { method: 'DELETE' });
    const data: ApiResponse<null> = await res.json();
    setMessage({ type: res.ok ? 'ok' : 'error', text: data.message });
    if (res.ok) {
      fetchCategories();
      fetchProducts();
    }
  };

  const navItem = (active: boolean) =>
    `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
      active ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30' : 'text-slate-600 hover:bg-slate-100'
    }`;

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[15rem_1fr] lg:px-8">
      {/* SIDEBAR */}
      <aside className="h-fit space-y-1 rounded-2xl border border-slate-200 bg-white p-3 lg:sticky lg:top-48">
        <p className="px-4 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Admin</p>
        <button onClick={() => setView('products')} className={navItem(view === 'products')}>
          <PackageIcon className="h-5 w-5" /> Productos
        </button>
        <button
          onClick={() => {
            setView('products');
            openCreate();
          }}
          className={navItem(false)}
        >
          <PlusIcon className="h-5 w-5" /> Nuevo producto
        </button>
        <button onClick={() => setView('categories')} className={navItem(view === 'categories')}>
          <TagIcon className="h-5 w-5" /> Categorías
        </button>
        <div className="px-2 pt-2">
          <LogoutButton withLabel />
        </div>
      </aside>

      {/* CONTENIDO */}
      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              {view === 'products' ? 'Gestión de productos' : 'Gestión de categorías'}
            </h1>
            <p className="mt-1 text-slate-500">Administra el catálogo de tu marketplace</p>
          </div>
          {view === 'products' && (
            <button
              onClick={openCreate}
              className="flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/30 hover:bg-brand-700 transition-colors"
            >
              <PlusIcon className="h-4 w-4" /> Nuevo producto
            </button>
          )}
        </div>

        {message && (
          <div
            className={`mb-6 flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
              message.type === 'ok'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {message.text}
            <button onClick={() => setMessage(null)} aria-label="Cerrar">
              <XIcon className="h-4 w-4" />
            </button>
          </div>
        )}

        {view === 'products' ? (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            {loading ? (
              <p className="py-16 text-center text-slate-500">Cargando...</p>
            ) : (
              <table className="w-full text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4">#</th>
                    <th className="px-5 py-4">Imagen</th>
                    <th className="px-5 py-4">Nombre</th>
                    <th className="px-5 py-4">Categoría</th>
                    <th className="px-5 py-4">Precio (S/)</th>
                    <th className="px-5 py-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((product, index) => (
                    <tr key={product.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3 text-slate-400">{index + 1}</td>
                      <td className="px-5 py-3">
                        <ProductImage
                          src={product.imageUrl}
                          alt={product.nombre}
                          category={product.category?.nombre}
                          className="h-12 w-16 rounded-lg"
                          iconClassName="h-6 w-6"
                        />
                      </td>
                      <td className="px-5 py-3 font-medium text-slate-900">{product.nombre}</td>
                      <td className="px-5 py-3 text-slate-600">{product.category?.nombre ?? '—'}</td>
                      <td className="px-5 py-3 text-slate-700">{formatPrice(product.precio).replace('S/ ', '')}</td>
                      <td className="px-5 py-3">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            aria-label="Editar"
                            className="rounded-lg bg-brand-50 p-2 text-brand-600 hover:bg-brand-100"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            aria-label="Eliminar"
                            className="rounded-lg bg-red-600/80 p-2 text-white hover:bg-red-600"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <form onSubmit={handleCreateCategory} className="mb-6 flex gap-3">
              <input
                type="text"
                placeholder="Nueva categoría"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className={inputClass}
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
              >
                <PlusIcon className="h-4 w-4" /> Agregar
              </button>
            </form>
            <ul className="divide-y divide-slate-100">
              {categories.map((category) => (
                <li key={category.id} className="flex items-center justify-between py-3">
                  <span className="text-slate-900">
                    {category.nombre}
                    <span className="ml-2 text-xs text-slate-400">({category.productCount ?? 0} productos)</span>
                  </span>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    aria-label="Eliminar categoría"
                    className="rounded-lg bg-red-600/80 p-2 text-white hover:bg-red-600"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* MODAL CREAR / EDITAR */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">{editingId ? 'Editar producto' : 'Nuevo producto'}</h2>
              <button onClick={closeForm} aria-label="Cerrar" className="text-slate-400 hover:text-slate-700">
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Nombre</label>
                <input
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Precio (S/)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.precio}
                    onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Categoría</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className={inputClass}
                  >
                    <option value="">Sin categoría</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.nombre}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">URL de imagen</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className={inputClass}
                />
                {formData.imageUrl && (
                  <ProductImage
                    src={formData.imageUrl}
                    alt="Vista previa"
                    className="mt-3 h-32 w-full rounded-xl"
                    iconClassName="h-10 w-10"
                  />
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Descripción</label>
                <textarea
                  rows={3}
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-brand-600 py-2.5 font-semibold text-white hover:bg-brand-700 transition-colors"
                >
                  {editingId ? 'Actualizar' : 'Crear'}
                </button>
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
