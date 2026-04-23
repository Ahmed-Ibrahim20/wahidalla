<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\OrderData;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

final class OrderRepository
{
    /**
     * Create a new order with its items in a single atomic transaction.
     * Decrements stock, snapshots price/cost, validates stock availability.
     *
     * @throws RuntimeException when a product is out of stock
     */
    public function create(OrderData $data): Order
    {
        return DB::transaction(function () use ($data): Order {
            $productUuids = collect($data->items)->pluck('product_uuid')->all();

            // Load all products in ONE query — zero N+1
            $products = Product::query()
                ->select(['id', 'uuid', 'base_price', 'sale_price', 'cost_price', 'stock_qty', 'name_ar', 'sku'])
                ->whereIn('uuid', $productUuids)
                ->where('is_active', true)
                ->lockForUpdate()
                ->get()
                ->keyBy('uuid');

            $subtotal = 0.0;
            $itemsPayload = [];

            foreach ($data->items as $item) {
                $product = $products->get($item['product_uuid'])
                    ?? throw new RuntimeException("Product not found: {$item['product_uuid']}");

                if ($product->stock_qty < $item['qty']) {
                    throw new RuntimeException("Insufficient stock for: {$product->name_ar}");
                }

                $price = (float) ($product->sale_price ?? $product->base_price);
                $cost  = (float) $product->cost_price;

                $subtotal += $price * $item['qty'];

                $itemsPayload[] = [
                    'product_id'             => $product->id,
                    'qty'                    => $item['qty'],
                    'price_at_purchase'      => $price,
                    'cost_at_purchase'       => $cost,
                    'product_name_snapshot'  => $product->name_ar,
                    'product_sku_snapshot'   => $product->sku,
                    'options'                => json_encode($item['options'] ?? null),
                    'created_at'             => now(),
                    'updated_at'             => now(),
                ];

                // Decrement stock
                $product->decrement('stock_qty', $item['qty']);
            }

            $shippingCost = $this->calculateShipping($data);
            $total = $subtotal + $shippingCost;

            $status = $data->payment_method === 'cod' ? 'pending' : 'awaiting_receipt';

            $order = Order::create([
                'user_id'         => auth()->id(),
                'customer_name'   => $data->customer_name,
                'customer_phone'  => $data->customer_phone,
                'customer_email'  => $data->customer_email,
                'governorate'     => $data->governorate,
                'city'            => $data->city,
                'address_details' => $data->address_details,
                'subtotal'        => $subtotal,
                'shipping_cost'   => $shippingCost,
                'discount_amount' => 0,
                'total_amount'    => $total,
                'payment_method'  => $data->payment_method,
                'status'          => $status,
                'utm_source'      => $data->utm_source,
                'utm_medium'      => $data->utm_medium,
                'utm_campaign'    => $data->utm_campaign,
                'utm_data'        => $data->utm_data,
                'notes'           => $data->notes,
            ]);

            // Bulk insert order items
            $order->items()->insert(
                collect($itemsPayload)->map(fn (array $i) => array_merge($i, ['order_id' => $order->id]))->all()
            );

            return $order->load('items');
        });
    }

    /**
     * Admin: paginated order list with eager-loaded relationships.
     *
     * @param  array<string, mixed>  $filters
     */
    public function listForAdmin(array $filters, int $perPage = 20): LengthAwarePaginator
    {
        return Order::query()
            ->select([
                'id', 'uuid', 'customer_name', 'customer_phone', 'customer_email',
                'governorate', 'city', 'total_amount', 'payment_method',
                'status', 'receipt_url', 'utm_source', 'created_at',
            ])
            ->with([
                'items' => fn (Builder $q) => $q->select([
                    'id', 'order_id', 'product_id', 'qty',
                    'price_at_purchase', 'product_name_snapshot',
                ]),
            ])
            ->when(isset($filters['status']), fn (Builder $q) => $q->where('status', $filters['status']))
            ->when(isset($filters['payment_method']), fn (Builder $q) => $q->where('payment_method', $filters['payment_method']))
            ->when(isset($filters['date']), fn (Builder $q) => $q->whereDate('created_at', $filters['date']))
            ->when(isset($filters['search']), fn (Builder $q) => $q->where(function (Builder $inner) use ($filters): void {
                $inner->where('customer_name', 'like', "%{$filters['search']}%")
                    ->orWhere('customer_phone', 'like', "%{$filters['search']}%")
                    ->orWhere('uuid', $filters['search']);
            }))
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function findByUuid(string $uuid): ?Order
    {
        return Order::query()
            ->with([
                'items.product:id,uuid,name_ar,name_en,slug',
                'items' => fn (Builder $q) => $q->select([
                    'id', 'order_id', 'product_id', 'qty',
                    'price_at_purchase', 'product_name_snapshot', 'product_sku_snapshot', 'options',
                ]),
            ])
            ->where('uuid', $uuid)
            ->first();
    }

    public function updateStatus(Order $order, string $status): Order
    {
        $order->update(['status' => $status]);

        return $order;
    }

    public function attachReceipt(Order $order, string $url, string $disk, string $path): Order
    {
        $order->update([
            'receipt_url'  => $url,
            'receipt_disk' => $disk,
            'receipt_path' => $path,
            'status'       => 'awaiting_receipt',
        ]);

        return $order;
    }

    public function verifyReceipt(Order $order): Order
    {
        $order->update([
            'status'      => 'processing',
            'verified_at' => now(),
            'verified_by' => auth()->id(),
        ]);

        return $order;
    }

    /**
     * Simple flat-rate shipping — extend as needed.
     */
    private function calculateShipping(OrderData $data): float
    {
        return 50.00; // EGP flat rate; override with per-governorate logic as needed
    }
}
