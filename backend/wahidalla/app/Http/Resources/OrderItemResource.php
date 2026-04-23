<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\OrderItem
 */
final class OrderItemResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'product'        => $this->whenLoaded('product', fn () => [
                'id'   => $this->product->uuid,
                'name' => $this->product->name_ar,
                'slug' => $this->product->slug,
            ], fn () => [
                // Fallback to snapshot if product is deleted
                'name' => $this->product_name_snapshot,
                'sku'  => $this->product_sku_snapshot,
            ]),
            'qty'            => $this->qty,
            'unit_price'     => (float) $this->price_at_purchase,
            'line_total'     => (float) $this->line_total,
            'options'        => $this->options,
        ];
    }
}
