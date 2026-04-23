import { apiClient } from '@/lib/api-client';
import { Order } from './order.service';

export const VerificationService = {
  /** Get all orders awaiting bank receipt verification */
  async getPendingReceipts(): Promise<{ data: Order[] }> {
    const params = new URLSearchParams({ status: 'awaiting_receipt', per_page: '50' });
    return apiClient<{ data: Order[] }>(`/admin/orders?${params.toString()}`);
  },

  /** Admin verifies a bank transfer receipt — moves order to processing */
  async verifyReceipt(orderUuid: string): Promise<{ data: Order }> {
    return apiClient<{ data: Order }>(`/admin/orders/${orderUuid}/verify-receipt`, {
      method: 'POST',
    });
  },

  /** Reject / cancel the order */
  async rejectOrder(orderUuid: string): Promise<{ data: Order }> {
    return apiClient<{ data: Order }>(`/admin/orders/${orderUuid}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'cancelled' }),
    });
  },
};
