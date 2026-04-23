import { apiClient } from '@/lib/api-client';

export interface Product {
  uuid: string;
  name_ar: string;
  name_en: string;
  slug: string;
  sku: string;
  base_price: string;
  sale_price: string | null;
  stock_qty: number;
  is_active: boolean;
  category_id: number;
  // Category object may come with it if eager loaded
  category?: {
    id: number;
    name_ar: string;
  };
  primary_media?: {
    url: string;
  }[];
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    total: number;
    per_page: number;
  };
}

export interface Category {
  id: number;
  name_ar: string;
  name_en: string;
  slug: string;
}

export interface ProductFormData {
  name_ar: string;
  name_en: string;
  slug: string;
  sku: string;
  category_id: number;
  base_price: number;
  cost_price: number;
  stock_qty: number;
  is_active: boolean;
  is_limited_edition: boolean;
  description_ar?: string;
  description_en?: string;
}

export const ProductService = {
  async getCategories(): Promise<{ data: Category[] }> {
    return apiClient<{ data: Category[] }>('/categories');
  },

  async getAdminProducts(page = 1, search = ''): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams({
      page: page.toString(),
      ...(search && { search }),
    });
    return apiClient<PaginatedResponse<Product>>(`/admin/products?${params.toString()}`);
  },

  async createProduct(data: ProductFormData): Promise<{ data: Product }> {
    return apiClient<{ data: Product }>('/admin/products', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async deleteProduct(uuid: string): Promise<void> {
    return apiClient(`/admin/products/${uuid}`, {
      method: 'DELETE',
    });
  },
};
