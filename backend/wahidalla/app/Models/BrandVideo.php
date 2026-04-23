<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

final class BrandVideo extends Model
{
    use HasFactory;
    use SoftDeletes;

    /** @var list<string> */
    protected $fillable = [
        'uuid', 'title_ar', 'title_en',
        'description_ar', 'description_en',
        'video_url', 'thumbnail_url', 'poster_url',
        'duration', 'views_count',
        'is_featured', 'is_active', 'sort_order', 'created_by',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'is_featured'  => 'boolean',
        'is_active'    => 'boolean',
        'views_count'  => 'integer',
        'sort_order'   => 'integer',
    ];

    /** @var list<string> */
    protected $hidden = ['id'];

    protected static function booted(): void
    {
        static::creating(static function (self $v): void {
            $v->uuid = (string) Str::uuid();
        });
    }

    public function getRouteKeyName(): string { return 'uuid'; }

    public function scopeActive(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->where('is_active', true);
    }

    public function scopeOrdered(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->orderByDesc('is_featured')->orderBy('sort_order');
    }
}
