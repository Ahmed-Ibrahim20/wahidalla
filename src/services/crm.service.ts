import { apiClient } from '@/lib/api-client';

export interface AbandonedCart {
  session_id: string;
  user_id: number | null;
  customer_name: string | null;
  customer_email: string | null;
  product_uuid: string;
  product_name: string;
  utm_source: string | null;
  last_activity: string;
}

export const CRMService = {
  async getAbandonedCarts(): Promise<{ data: AbandonedCart[] }> {
    return apiClient<{ data: AbandonedCart[] }>('/admin/analytics/abandoned-carts');
  },
};
