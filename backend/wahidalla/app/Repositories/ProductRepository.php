<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Data\ProductData;
use App\Models\Product;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;

final class ProductRepository
{
    /**
     * Paginated product listing for the public frontend.
     * Only selects the columns needed — zero SELECT *.
     *
     * @param  array<string, mixed>  $filters
     */
    public function listForPublic(array $filters, int $perPage = 16): LengthAwarePaginator
    {
        return Product::query()
            ->select([
                'id', 'uuid', 'name_ar', 'name_en', 'slug', 'sku',
                'category_id', 'base_price', 'sale_price',
                'stock_qty', 'is_limited_edition', 'rating', 'reviews_count',
                'sort_order', 'created_at',
            ])
            ->with([
                'category:id,uuid,name_ar,name_en,slug',
                // فقط الصورة الرئيسية في listing لتجنب بيانات زائدة
                'media' => fn (Builder $q) => $q
                    ->select(['id', 'product_id', 'uuid', 'type', 'url', 'webp_url', 'alt_text', 'sort_order', 'is_primary'])
                    ->where('is_primary', true)
                    ->limit(1),
            ])
            ->active()
            ->when(
                isset($filters['category_slug']),
                fn (Builder $q) => $q->whereHas(
                    'category',
                    fn (Builder $cat) => $cat->where('slug', $filters['category_slug'])
                )
            )
            ->when(
                isset($filters['limited']),
                fn (Builder $q) => $q->limitedEdition()
            )
            ->when(
                isset($filters['min_price']),
                fn (Builder $q) => $q->where('base_price', '>=', (float) $filters['min_price'])
            )
            ->when(
                isset($filters['max_price']),
                fn (Builder $q) => $q->where('base_price', '<=', (float) $filters['max_price'])
            )
            ->when(
                isset($filters['in_stock']),
                fn (Builder $q) => $q->inStock()
            )
            ->orderBy('sort_order')
            ->paginate($perPage);
    }

    /**
     * Single product detail — deep data with all media and stories.
     */
    public function findBySlug(string $slug): ?Product
    {
        return Product::query()
            ->select([
                'id', 'uuid', 'name_ar', 'name_en', 'slug', 'sku',
                'category_id', 'base_price', 'sale_price',
                'description_ar', 'description_en',
                'stock_qty', 'is_limited_edition', 'rating', 'reviews_count',
                'meta', 'specifications',
            ])
            ->with([
                'category:id,uuid,name_ar,name_en,slug',
                // كل الميديا في product show — صور + فيديوهات مرتبة حسب sort_order
                'media' => fn (Builder $q) => $q
                    ->select([
                        'id', 'product_id', 'uuid',
                        'type', 'url', 'webp_url', 'avif_url', 'poster_url',
                        'alt_text', 'width', 'height', 'sort_order', 'is_primary',
                    ])
                    ->orderBy('sort_order'),
            ])
            ->active()
            ->where('slug', $slug)
            ->first();
    }

    /**
     * Admin: Full product list with cost data using cursor pagination for large datasets.
     *
     * @param  array<string, mixed>  $filters
     */
    public function listForAdmin(array $filters, int $perPage = 25): LengthAwarePaginator
    {
        return Product::query()
            ->select([
                'id', 'uuid', 'name_ar', 'name_en', 'slug', 'sku',
                'category_id', 'base_price', 'sale_price', 'cost_price',
                'stock_qty', 'is_limited_edition', 'is_active',
                'rating', 'reviews_count', 'sort_order', 'created_at',
            ])
            ->with(['category:id,uuid,name_ar,name_en'])
            ->when(
                isset($filters['search']),
                fn (Builder $q) => $q->where(function (Builder $inner) use ($filters): void {
                    $inner->where('name_ar', 'like', "%{$filters['search']}%")
                        ->orWhere('name_en', 'like', "%{$filters['search']}%")
                        ->orWhere('sku', 'like', "%{$filters['search']}%");
                })
            )
            ->when(isset($filters['category_id']), fn (Builder $q) => $q->where('category_id', $filters['category_id']))
            ->when(isset($filters['is_active']), fn (Builder $q) => $q->where('is_active', (bool) $filters['is_active']))
            ->withTrashed(isset($filters['with_trashed']))
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function create(ProductData $data): Product
    {
        return Product::create($data->toArray());
    }

    public function update(Product $product, ProductData $data): Product
    {
        $product->update($data->toArray());

        return $product->fresh();
    }

    public function delete(Product $product): bool
    {
        return (bool) $product->delete();
    }

    public function restore(string $uuid): bool
    {
        return (bool) Product::withTrashed()->where('uuid', $uuid)->restore();
    }
}
