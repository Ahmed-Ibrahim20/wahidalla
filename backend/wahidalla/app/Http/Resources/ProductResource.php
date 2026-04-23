<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Product
 */
final class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'              => $this->uuid, // UUID only — never the int ID
            'name'            => [
                'ar' => $this->name_ar,
                'en' => $this->name_en,
            ],
            'slug'            => $this->slug,
            'sku'             => $this->sku,
            'category'        => $this->whenLoaded('category', fn () => [
                'id'   => $this->category->uuid,
                'name' => [
                    'ar' => $this->category->name_ar,
                    'en' => $this->category->name_en,
                ],
                'slug' => $this->category->slug,
            ]),
            'pricing'         => [
                'base'          => (float) $this->base_price,
                'sale'          => $this->sale_price ? (float) $this->sale_price : null,
                'effective'     => (float) $this->effective_price,
                'is_on_sale'    => $this->sale_price !== null,
                'discount_pct'  => $this->sale_price
                    ? round((1 - ((float) $this->sale_price / (float) $this->base_price)) * 100, 0)
                    : 0,
            ],
            'inventory'       => [
                'in_stock'   => $this->isInStock(),
                'qty'        => $this->stock_qty,
                'is_limited' => $this->is_limited_edition,
            ],
            'rating'          => [
                'score' => (float) $this->rating,
                'count' => $this->reviews_count,
            ],
            'description'     => $this->when(
                $request->routeIs('products.show'),
                fn () => ['ar' => $this->description_ar, 'en' => $this->description_en]
            ),
            'specifications'  => $this->when($request->routeIs('products.show'), $this->specifications),
            'meta'            => $this->when($request->routeIs('products.show'), $this->meta),
            // الصورة الرئيسية فقط في listing — كل الميديا في show
            'primary_image'   => $this->when(
                ! $request->routeIs('products.show'),
                fn () => $this->relationLoaded('media')
                    ? ProductMediaResource::make($this->media->firstWhere('is_primary', true) ?? $this->media->first())
                    : null
            ),
            'media'           => $this->when(
                $request->routeIs('products.show'),
                fn () => ProductMediaResource::collection($this->whenLoaded('media'))
            ),
            'created_at'      => $this->created_at?->toDateTimeString(),
        ];
    }
}
