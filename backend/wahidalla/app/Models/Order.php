<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

final class Order extends Model
{
    use HasFactory;
    use SoftDeletes;

    /** @var list<string> */
    protected $fillable = [
        'uuid',
        'user_id',
        'customer_name',
        'customer_phone',
        'customer_email',
        'governorate',
        'city',
        'address_details',
        'subtotal',
        'shipping_cost',
        'discount_amount',
        'total_amount',
        'payment_method',
        'receipt_url',
        'receipt_disk',
        'receipt_path',
        'status',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_data',
        'notes',
        'verified_at',
        'verified_by',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'subtotal'        => 'decimal:2',
        'shipping_cost'   => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'total_amount'    => 'decimal:2',
        'utm_data'        => 'array',
        'verified_at'     => 'datetime',
    ];

    /** @var list<string> */
    protected $hidden = ['id', 'receipt_path', 'receipt_disk', 'verified_by'];

    protected static function booted(): void
    {
        static::creating(static function (self $order): void {
            $order->uuid = (string) Str::uuid();
        });
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    // ─── Relationships ─────────────────────────────────────────────────────

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function verifiedByUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'verified_by');
    }

    // ─── Scopes ────────────────────────────────────────────────────────────

    public function scopePending(\Illuminate\Database\Eloquent\Builder $query): \Illuminate\Database\Eloquent\Builder
    {
        return $query->where('status', 'pending');
    }

    public function scopeAwaitingReceipt(\Illuminate\Database\Eloquent\Builder $query): \Illuminate\Database\Eloquent\Builder
    {
        return $query->where('status', 'awaiting_receipt');
    }

    // ─── Helpers ───────────────────────────────────────────────────────────

    public function isPaid(): bool
    {
        return in_array($this->status, ['processing', 'shipping', 'delivered', 'completed'], true);
    }

    public function requiresReceipt(): bool
    {
        return in_array($this->payment_method, ['bank_transfer', 'vodafone_cash', 'instapay'], true);
    }
}
