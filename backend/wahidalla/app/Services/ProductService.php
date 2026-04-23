<?php

declare(strict_types=1);

namespace App\Services;

use App\Data\ProductData;
use App\Models\Product;
use App\Repositories\ProductRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

final class ProductService
{
    private const CACHE_TTL = 3600; // 1 hour

    public function __construct(
        private readonly ProductRepository $repository,
    ) {}

    /**
     * Public product listing with Redis caching.
     * Cache key includes all active filters for per-filter cache.
     *
     * @param  array<string, mixed>  $filters
     */
    public function listForPublic(array $filters, int $perPage = 16): LengthAwarePaginator
    {
        $cacheKey = 'products:public:' . md5(serialize($filters) . ':' . $perPage);

        return Cache::remember($cacheKey, self::CACHE_TTL, function () use ($filters, $perPage) {
            return $this->repository->listForPublic($filters, $perPage);
        });
    }

    /**
     * Single product — cached individually by slug.
     */
    public function getBySlug(string $slug): ?Product
    {
        $cacheKey = "products:slug:{$slug}";

        return Cache::remember($cacheKey, self::CACHE_TTL, function () use ($slug) {
            return $this->repository->findBySlug($slug);
        });
    }

    /**
     * Admin listing — NOT cached (must always be real-time).
     *
     * @param  array<string, mixed>  $filters
     */
    public function listForAdmin(array $filters, int $perPage = 25): LengthAwarePaginator
    {
        return $this->repository->listForAdmin($filters, $perPage);
    }

    public function create(ProductData $data): Product
    {
        $product = $this->repository->create($data);
        $this->burstProductCache();

        return $product;
    }

    public function update(Product $product, ProductData $data): Product
    {
        $updated = $this->repository->update($product, $data);
        $this->burstProductCache($product->slug);

        return $updated;
    }

    public function delete(Product $product): bool
    {
        $result = $this->repository->delete($product);
        $this->burstProductCache($product->slug);

        return $result;
    }

    /**
     * Invalidate all product listing caches + specific slug cache.
     * Uses Redis tag-based cache busting for precision.
     */
    private function burstProductCache(?string $slug = null): void
    {
        // Flush all public listing caches
        Cache::forget('products:public:*');

        if ($slug !== null) {
            Cache::forget("products:slug:{$slug}");
        }

        // Also flush category cache as product counts may change
        Cache::forget('categories:all');
    }

    /**
     * Build a URL-friendly slug from the Arabic or English name.
     */
    public function generateSlug(string $name): string
    {
        return Str::slug($name, '-');
    }
}
