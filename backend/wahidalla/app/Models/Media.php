<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;
use Illuminate\Support\Str;

final class Media extends Model
{
    /** @var list<string> */
    protected $fillable = [
        'uuid',
        'mediable_id',
        'mediable_type',
        'type',
        'url',
        'poster_url',
        'webp_url',
        'avif_url',
        'disk',
        'path',
        'mime_type',
        'file_size',
        'alt_text',
        'width',
        'height',
        'order_index',
        'is_primary',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'is_primary'  => 'boolean',
        'order_index' => 'integer',
        'file_size'   => 'integer',
        'width'       => 'integer',
        'height'      => 'integer',
    ];

    /** @var list<string> */
    protected $hidden = ['id', 'mediable_id', 'mediable_type', 'path'];

    protected static function booted(): void
    {
        static::creating(static function (self $media): void {
            $media->uuid = (string) Str::uuid();
        });
    }

    public function mediable(): MorphTo
    {
        return $this->morphTo();
    }
}
