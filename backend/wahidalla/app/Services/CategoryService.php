<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Category;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\Cache;

final class CategoryService
{
    private const CACHE_TTL = 7200; // 2 hours

    /**
     * All active categories, cached — with children and product counts.
     */
    public function all(): Collection
    {
        return Cache::remember('categories:all', self::CACHE_TTL, function (): Collection {
            return Category::query()
                ->select(['id', 'uuid', 'name_ar', 'name_en', 'slug', 'parent_id', 'hierarchy_level', 'image_url', 'sort_order'])
                ->with([
                    'children' => fn (Builder $q) => $q
                        ->select(['id', 'uuid', 'name_ar', 'name_en', 'slug', 'parent_id', 'hierarchy_level', 'image_url'])
                        ->active()
                        ->withCount('products'),
                ])
                ->active()
                ->roots()
                ->withCount('products')
                ->orderBy('sort_order')
                ->get();
        });
    }

    public function bustCache(): void
    {
        Cache::forget('categories:all');
    }
}
