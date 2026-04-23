<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Order;
use Illuminate\Support\Facades\DB;

final class AnalyticsService
{
    /**
     * Net Profit = Revenue - COGS - Expenses
     * Returns a rich summary for the admin Command Center.
     *
     * @param  string  $from  Y-m-d
     * @param  string  $to    Y-m-d
     * @return array<string, mixed>
     */
    public function summary(string $from, string $to): array
    {
        // Revenue from completed/paid orders
        $revenueRow = DB::selectOne(
            <<<'SQL'
            SELECT
                COALESCE(SUM(o.total_amount), 0)     AS total_revenue,
                COALESCE(SUM(oi.cost_at_purchase * oi.qty), 0) AS cogs,
                COUNT(DISTINCT o.id)                 AS order_count,
                COALESCE(AVG(o.total_amount), 0)     AS avg_order_value
            FROM orders o
            JOIN order_items oi ON oi.order_id = o.id
            WHERE o.status IN ('processing', 'shipping', 'delivered', 'completed')
              AND DATE(o.created_at) BETWEEN ? AND ?
              AND o.deleted_at IS NULL
            SQL,
            [$from, $to]
        );

        // Total operational expenses
        $expensesRow = DB::selectOne(
            'SELECT COALESCE(SUM(amount), 0) AS total_expenses
             FROM expenses
             WHERE DATE(expense_date) BETWEEN ? AND ?
             AND deleted_at IS NULL',
            [$from, $to]
        );

        // Top selling products by revenue
        $topProducts = DB::select(
            <<<'SQL'
            SELECT
                p.uuid, p.name_ar, p.sku,
                SUM(oi.qty)                              AS units_sold,
                SUM(oi.price_at_purchase * oi.qty)       AS revenue,
                SUM((oi.price_at_purchase - oi.cost_at_purchase) * oi.qty) AS gross_profit
            FROM order_items oi
            JOIN products p ON p.id = oi.product_id
            JOIN orders o ON o.id = oi.order_id
            WHERE o.status IN ('processing', 'shipping', 'delivered', 'completed')
              AND DATE(o.created_at) BETWEEN ? AND ?
              AND o.deleted_at IS NULL
            GROUP BY p.id
            ORDER BY revenue DESC
            LIMIT 10
            SQL,
            [$from, $to]
        );

        $revenue       = (float) $revenueRow->total_revenue;
        $cogs          = (float) $revenueRow->cogs;
        $opex          = (float) $expensesRow->total_expenses;
        $grossProfit   = $revenue - $cogs;
        $netProfit     = $grossProfit - $opex;
        $grossMargin   = $revenue > 0 ? round(($grossProfit / $revenue) * 100, 2) : 0.0;

        return [
            'period'         => ['from' => $from, 'to' => $to],
            'revenue'        => $revenue,
            'cogs'           => $cogs,
            'gross_profit'   => $grossProfit,
            'opex'           => $opex,
            'net_profit'     => $netProfit,
            'gross_margin_%' => $grossMargin,
            'order_count'    => (int) $revenueRow->order_count,
            'avg_order_value'=> round((float) $revenueRow->avg_order_value, 2),
            'top_products'   => $topProducts,
        ];
    }

    /**
     * Sales funnel: Views → Adds → Checkout Initiated → Orders.
     *
     * @return array<string, int>
     */
    public function funnel(string $from, string $to): array
    {
        $rows = DB::select(
            <<<'SQL'
            SELECT action, COUNT(*) AS cnt
            FROM cart_tracking
            WHERE DATE(tracked_at) BETWEEN ? AND ?
            GROUP BY action
            SQL,
            [$from, $to]
        );

        $map = collect($rows)->pluck('cnt', 'action')->map(fn ($v) => (int) $v);

        $orders = Order::whereBetween(DB::raw('DATE(created_at)'), [$from, $to])->count();

        return [
            'views'               => $map->get('view', 0),
            'add_to_cart'         => $map->get('add', 0),
            'checkout_initiated'  => $map->get('checkout_initiated', 0),
            'orders_placed'       => $orders,
        ];
    }

    /**
     * Abandoned cart sessions: added but never checked out.
     *
     * @return \Illuminate\Support\Collection<int, object>
     */
    public function abandonedCarts(): \Illuminate\Support\Collection
    {
        return collect(DB::select(
            <<<'SQL'
            SELECT
                ct.session_id,
                ct.user_id,
                u.name AS customer_name,
                u.email AS customer_email,
                p.uuid AS product_uuid,
                p.name_ar AS product_name,
                ct.utm_source,
                MAX(ct.tracked_at) AS last_activity
            FROM cart_tracking ct
            LEFT JOIN users u ON u.id = ct.user_id
            JOIN products p ON p.id = ct.product_id
            WHERE ct.action = 'add'
              AND ct.session_id NOT IN (
                  SELECT DISTINCT session_id FROM cart_tracking WHERE action = 'checkout_initiated'
              )
            GROUP BY ct.session_id, ct.product_id
            ORDER BY last_activity DESC
            LIMIT 200
            SQL
        ));
    }
}
