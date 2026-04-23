<?php

declare(strict_types=1);

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\PaymentAccount
 */
final class PaymentAccountResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        $isAdmin = $request->user()?->tokenCan('admin') ?? false;

        return [
            'id'             => $this->uuid,
            'type'           => $this->type,
            'label'          => $this->label,
            'account_name'   => $this->account_name,
            'account_number' => $this->account_number,

            // Bank-specific — shown when relevant
            'bank_name'      => $this->bank_name,
            'branch'         => $this->when($isAdmin, $this->branch),
            'iban'           => $this->when($isAdmin, $this->iban),

            'instructions'   => [
                'ar' => $this->instructions_ar,
                'en' => $this->instructions_en,
            ],
            'qr_code_url'    => $this->qr_code_url,

            // Admin-only fields
            'is_active'      => $this->when($isAdmin, $this->is_active),
            'sort_order'     => $this->when($isAdmin, $this->sort_order),
            'created_at'     => $this->when($isAdmin, $this->created_at?->toDateTimeString()),
        ];
    }
}
