<?php

declare(strict_types=1);

namespace App\Data;

/**
 * Data Transfer Object for creating/updating a Product.
 * Validated data passes through here before touching business logic.
 */
final readonly class ProductData
{
    public function __construct(
        public string $name_ar,
        public string $name_en,
        public string $slug,
        public ?string $description_ar,
        public ?string $description_en,
        public string $sku,
        public int $category_id,
        public float $base_price,
        public ?float $sale_price,
        public float $cost_price,
        public int $stock_qty,
        public bool $is_limited_edition,
        public bool $is_active,
        public ?array $meta,
        public ?array $specifications,
        public int $sort_order,
    ) {}

    /**
     * Construct from a validated Laravel Form Request.
     *
     * @param  array<string, mixed>  $validated
     */
    public static function fromRequest(array $validated): self
    {
        return new self(
            name_ar:            $validated['name_ar'],
            name_en:            $validated['name_en'],
            slug:               $validated['slug'],
            description_ar:     $validated['description_ar'] ?? null,
            description_en:     $validated['description_en'] ?? null,
            sku:                $validated['sku'],
            category_id:        (int) $validated['category_id'],
            base_price:         (float) $validated['base_price'],
            sale_price:         isset($validated['sale_price']) ? (float) $validated['sale_price'] : null,
            cost_price:         (float) $validated['cost_price'],
            stock_qty:          (int) $validated['stock_qty'],
            is_limited_edition: (bool) ($validated['is_limited_edition'] ?? false),
            is_active:          (bool) ($validated['is_active'] ?? true),
            meta:               $validated['meta'] ?? null,
            specifications:     $validated['specifications'] ?? null,
            sort_order:         (int) ($validated['sort_order'] ?? 0),
        );
    }

    /**
     * Cast to plain array for Eloquent mass-assignment.
     *
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'name_ar'            => $this->name_ar,
            'name_en'            => $this->name_en,
            'slug'               => $this->slug,
            'description_ar'     => $this->description_ar,
            'description_en'     => $this->description_en,
            'sku'                => $this->sku,
            'category_id'        => $this->category_id,
            'base_price'         => $this->base_price,
            'sale_price'         => $this->sale_price,
            'cost_price'         => $this->cost_price,
            'stock_qty'          => $this->stock_qty,
            'is_limited_edition' => $this->is_limited_edition,
            'is_active'          => $this->is_active,
            'meta'               => $this->meta,
            'specifications'     => $this->specifications,
            'sort_order'         => $this->sort_order,
        ];
    }
}
