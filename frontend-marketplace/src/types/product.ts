export interface Category {
  id: number;
  nombre: string;
  descripcion?: string | null;
  productCount?: number;
}

export interface Product {
  id: number;
  nombre: string;
  precio: number;
  descripcion?: string;
  categoryId?: number | null;
  imageUrl?: string | null;
  category?: Pick<Category, 'id' | 'nombre'> | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
