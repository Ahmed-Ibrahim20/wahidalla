<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

final class Product extends Model
{
    use HasFactory;
    use SoftDeletes;

    /**
     * @var list<string>
     */
    protected $fillable = [
        'uuid',
        'name_ar',
        'name_en',
        'slug',
        'description_ar',
        'description_en',
        'sku',
        'category_id',
        'base_price',
        'sale_price',
        'cost_price',
        'stock_qty',
        'is_limited_edition',
        'is_active',
        'rating',
        'reviews_count',
        'meta',
        'specifications',
        'sort_order',
    ];

    /**
     * @var array<string, string>
     */
    protected $casts = [
        'base_price'         => 'decimal:2',
        'sale_price'         => 'decimal:2',
        'cost_price'         => 'decimal:2',
        'rating'             => 'decimal:2',
        'is_limited_edition' => 'boolean',
        'is_active'          => 'boolean',
        'meta'               => 'array',
        'specifications'     => 'array',
    ];

    /**
     * Never expose the auto-increment integer ID or cost_price to serialization.
     *
     * @var list<string>
     */
    protected $hidden = ['id', 'cost_price'];

    /**
     * Boot: auto-generate UUID on creation.
     */
    protected static function booted(): void
    {
        static::creating(static function (self $product): void {
            $product->uuid = (string) Str::uuid();
        });
    }

    // ─── Route Model Binding ───────────────────────────────────────────────

    /**
     * Resolve route binding by UUID (slug for public, uuid for admin).
     */
    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    // ─── Relationships ─────────────────────────────────────────────────────

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * كل الميديا (صور + فيديوهات) مرتبة حسب sort_order
     */
    public function media(): HasMany
    {
        return $this->hasMany(ProductMedia::class)->orderBy('sort_order');
    }

    /**
     * الصورة الرئيسية فقط
     */
    public function primaryMedia(): HasMany
    {
        return $this->hasMany(ProductMedia::class)->where('is_primary', true)->limit(1);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function cartEvents(): HasMany
    {
        return $this->hasMany(CartTracking::class);
    }

    // ─── Accessors ─────────────────────────────────────────────────────────

    /**
     * Effective selling price: sale_price if set, otherwise base_price.
     */
    public function getEffectivePriceAttribute(): string
    {
        return $this->sale_price ?? $this->base_price;
    }

    /**
     * Gross margin percentage — internal use only.
     */
    public function getMarginPercentAttribute(): float
    {
        $effective = (float) $this->effective_price;
        if ($effective === 0.0) {
            return 0.0;
        }

        return round((($effective - (float) $this->cost_price) / $effective) * 100, 2);
    }

    public function isInStock(): bool
    {
        return $this->stock_qty > 0;
    }

    // ─── Scopes ────────────────────────────────────────────────────────────

    public function scopeActive(\Illuminate\Database\Eloquent\Builder $query): \Illuminate\Database\Eloquent\Builder
    {
        return $query->where('is_active', true);
    }

    public function scopeLimitedEdition(\Illuminate\Database\Eloquent\Builder $query): \Illuminate\Database\Eloquent\Builder
    {
        return $query->where('is_limited_edition', true);
    }

    public function scopeInStock(\Illuminate\Database\Eloquent\Builder $query): \Illuminate\Database\Eloquent\Builder
    {
        return $query->where('stock_qty', '>', 0);
    }
}
