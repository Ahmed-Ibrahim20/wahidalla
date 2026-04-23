import { apiClient } from '@/lib/api-client';

export interface AnalyticsSummary {
  period: { from: string; to: string };
  revenue: number;
  cogs: number;
  gross_profit: number;
  opex: number;
  net_profit: number;
  'gross_margin_%': number;
  order_count: number;
  avg_order_value: number;
  top_products: {
    uuid: string;
    name_ar: string;
    sku: string;
    units_sold: number;
    revenue: number;
    gross_profit: number;
  }[];
}

export interface AnalyticsFunnel {
  views: number;
  add_to_cart: number;
  checkout_initiated: number;
  orders_placed: number;
}

function toDateStr(date: Date) {
  return date.toISOString().split('T')[0];
}

export const AnalyticsService = {
  /** Get current month summary */
  async getMonthlySummary(): Promise<{ data: AnalyticsSummary }> {
    const now = new Date();
    const from = toDateStr(new Date(now.getFullYear(), now.getMonth(), 1));
    const to = toDateStr(now);
    const params = new URLSearchParams({ from, to });
    return apiClient<{ data: AnalyticsSummary }>(`/admin/analytics?${params.toString()}`);
  },

  /** Get funnel for current month */
  async getMonthlyFunnel(): Promise<{ data: AnalyticsFunnel }> {
    const now = new Date();
    const from = toDateStr(new Date(now.getFullYear(), now.getMonth(), 1));
    const to = toDateStr(now);
    const params = new URLSearchParams({ from, to });
    return apiClient<{ data: AnalyticsFunnel }>(`/admin/analytics/funnel?${params.toString()}`);
  },
};
