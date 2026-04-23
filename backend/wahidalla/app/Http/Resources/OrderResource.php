<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Order
 */
final class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'             => $this->uuid,
            'customer'       => [
                'name'  => $this->customer_name,
                'phone' => $this->customer_phone,
                'email' => $this->customer_email,
            ],
            'address'        => [
                'governorate' => $this->governorate,
                'city'        => $this->city,
                'details'     => $this->address_details,
            ],
            'items'          => OrderItemResource::collection($this->whenLoaded('items')),
            'pricing'        => [
                'subtotal'  => (float) $this->subtotal,
                'shipping'  => (float) $this->shipping_cost,
                'discount'  => (float) $this->discount_amount,
                'total'     => (float) $this->total_amount,
            ],
            'payment'        => [
                'method'      => $this->payment_method,
                'receipt_url' => $this->receipt_url,
            ],
            'status'         => $this->status,
            'requires_receipt' => $this->requiresReceipt(),
            'verified_at'    => $this->verified_at?->toDateTimeString(),
            'notes'          => $this->notes,
            'attribution'    => $this->when($request->user()?->tokenCan('admin'), fn () => [
                'utm_source'   => $this->utm_source,
                'utm_medium'   => $this->utm_medium,
                'utm_campaign' => $this->utm_campaign,
            ]),
            'created_at'     => $this->created_at?->toDateTimeString(),
        ];
    }
}
