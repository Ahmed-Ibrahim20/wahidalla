<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

final class Expense extends Model
{
    use HasFactory;
    use SoftDeletes;

    /** @var list<string> */
    protected $fillable = [
        'uuid',
        'category',
        'amount',
        'expense_date',
        'description',
        'receipt_url',
        'receipt_disk',
        'receipt_path',
        'created_by',
    ];

    /** @var array<string, string> */
    protected $casts = [
        'amount'       => 'decimal:2',
        'expense_date' => 'date',
    ];

    /** @var list<string> */
    protected $hidden = ['id', 'receipt_path', 'receipt_disk'];

    protected static function booted(): void
    {
        static::creating(static function (self $expense): void {
            $expense->uuid = (string) Str::uuid();
        });
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
