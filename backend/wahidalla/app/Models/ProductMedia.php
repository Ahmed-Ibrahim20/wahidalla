<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

/**
 * جدول ميديا المنتجات
 *
 * @property string $uuid
 * @property int    $product_id
 * @property string $type        image | video
 * @property string $url
 * @property bool   $is_primary
 * @property int    $sort_order
 */
final class ProductMedia extends Model
{
    protected $table = 'product_media';

    /** @var list<string> */
    protected $fillable = [
        'uuid',
        'product_id',
        'type',
        'url',
        'webp_url',
        'avif_url',
        'poster_url',
        'disk',
        'path',
        'mime_type',
        'file_size',
        'alt_text',
        'width',
        'height',
        'sort_order',
        'is_primary',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'is_primary' => 'boolean',
        'sort_order' => 'integer',
        'file_size'  => 'integer',
        'width'      => 'integer',
        'height'     => 'integer',
    ];

    /**
     * المسار الداخلي والـ disk مش بيتعرضوش للـ frontend.
     * @var list<string>
     */
    protected $hidden = ['id', 'path', 'disk'];

    protected static function booted(): void
    {
        static::creating(static function (self $media): void {
            $media->uuid = (string) Str::uuid();
        });
    }

    // ─── Relationships ─────────────────────────────────────────────────────

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    // ─── Scopes ────────────────────────────────────────────────────────────

    public function scopePrimary(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->where('is_primary', true);
    }

    public function scopeImages(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->where('type', 'image');
    }

    public function scopeVideos(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->where('type', 'video');
    }

    public function scopeOrdered(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->orderBy('sort_order');
    }
}
