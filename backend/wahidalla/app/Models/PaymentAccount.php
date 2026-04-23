<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

final class PaymentAccount extends Model
{
    use HasFactory;
    use SoftDeletes;

    /** @var list<string> */
    protected $fillable = [
        'uuid',
        'type',
        'label',
        'account_name',
        'account_number',
        'bank_name',
        'branch',
        'iban',
        'instructions_ar',
        'instructions_en',
        'qr_code_url',
        'is_active',
        'sort_order',
        'created_by',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'is_active'  => 'boolean',
        'sort_order' => 'integer',
    ];

    /**
     * Never expose the internal integer ID.
     * @var list<string>
     */
    protected $hidden = ['id'];

    protected static function booted(): void
    {
        static::creating(static function (self $account): void {
            $account->uuid = (string) Str::uuid();
        });
    }

    public function getRouteKeyName(): string
    {
        return 'uuid';
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    // ─── Scopes ────────────────────────────────────────────────────────────

    public function scopeActive(\Illuminate\Database\Eloquent\Builder $q): \Illuminate\Database\Eloquent\Builder
    {
        return $q->where('is_active', true);
    }

    public function scopeOfType(\Illuminate\Database\Eloquent\Builder $q, string $type): \Illuminate\Database\Eloquent\Builder
    {
        return $q->where('type', $type);
    }
}
