import { apiClient } from '@/lib/api-client';

export interface Order {
  uuid: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  total_amount: string;
  status: string;
  payment_method: string;
  created_at: string;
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

export const OrderService = {
  async getAdminOrders(page = 1, search = ''): Promise<PaginatedResponse<Order>> {
    const params = new URLSearchParams({
      page: page.toString(),
      ...(search && { search }),
    });
    return apiClient<PaginatedResponse<Order>>(`/admin/orders?${params.toString()}`);
  },

  async updateOrderStatus(uuid: string, status: string): Promise<{ data: Order }> {
    return apiClient<{ data: Order }>(`/admin/orders/${uuid}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
};
