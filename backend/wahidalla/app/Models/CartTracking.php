<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class CartTracking extends Model
{
    public $timestamps = false; // tracked_at handles this with useCurrent()

    /** @var list<string> */
    protected $fillable = [
        'session_id',
        'user_id',
        'product_id',
        'action',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'referrer',
        'ip_address',
        'user_agent',
        'device_type',
        'country_code',
        'tracked_at',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'tracked_at' => 'datetime',
    ];

    /** @var list<string> */
    protected $hidden = ['ip_address', 'user_agent']; // PII — hide from default serialization

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
