<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

final class OrderItem extends Model
{
    /** @var list<string> */
    protected $fillable = [
        'order_id',
        'product_id',
        'qty',
        'price_at_purchase',
        'cost_at_purchase',
        'product_name_snapshot',
        'product_sku_snapshot',
        'options',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'price_at_purchase' => 'decimal:2',
        'cost_at_purchase'  => 'decimal:2',
        'qty'               => 'integer',
        'options'           => 'array',
    ];

    /** @var list<string> */
    protected $hidden = ['cost_at_purchase'];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    /**
     * Line total at time of purchase.
     */
    public function getLineTotalAttribute(): string
    {
        return number_format((float) $this->price_at_purchase * $this->qty, 2, '.', '');
    }
}
