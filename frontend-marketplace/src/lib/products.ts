import type { Product, ApiResponse } from '@/types/product';
import { API_URL, authHeaders } from '@/lib/api';

// Productos (endpoint protegido: requiere token de CUSTOMER o ADMIN)
export async function getProducts(token: string | null, query = ''): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products${query ? `?${query}` : ''}`, {
      cache: 'no-store',
      headers: authHeaders(token),
    });
    if (!res.ok) return [];
    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}
